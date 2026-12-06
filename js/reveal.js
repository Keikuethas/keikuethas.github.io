(function (MT) {
    "use strict";

    MT.initReveal = function () {
        var items = document.querySelectorAll(".reveal");
        if (!items.length) {
            return;
        }
        if (!("IntersectionObserver" in window) || MT.reduceMotion.matches) {
            items.forEach(function (item) {
                item.classList.add("is-visible");
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );

        items.forEach(function (item) {
            observer.observe(item);
        });

        window.setTimeout(function () {
            if (!document.querySelector(".reveal.is-visible")) {
                items.forEach(function (item) {
                    item.classList.add("is-visible");
                });
            }
        }, 1500);
    };

    MT.initCounters = function () {
        var counters = document.querySelectorAll("[data-count]");
        if (!counters.length) {
            return;
        }

        function format(el, value) {
            var forms = el.dataset.forms;
            if (!forms) {
                return value + (el.dataset.suffix || "");
            }
            var list = forms.split("|");
            var abs = Math.abs(value) % 100;
            var last = abs % 10;
            var form = list[2];
            if (abs < 11 || abs > 19) {
                if (last === 1) {
                    form = list[0];
                } else if (last >= 2 && last <= 4) {
                    form = list[1];
                }
            }
            return value + " " + form;
        }

        function run(el) {
            var target = Number(el.dataset.count) || 0;
            if (MT.reduceMotion.matches) {
                el.textContent = format(el, target);
                return;
            }
            var start = performance.now();
            var duration = 1400;

            function frame(now) {
                var progress = Math.min((now - start) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = format(el, Math.round(target * eased));
                if (progress < 1) {
                    window.requestAnimationFrame(frame);
                }
            }

            window.requestAnimationFrame(frame);
        }

        if (!("IntersectionObserver" in window)) {
            counters.forEach(run);
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        run(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.6 }
        );

        counters.forEach(function (el) {
            observer.observe(el);
        });
    };

})(window.MT);
