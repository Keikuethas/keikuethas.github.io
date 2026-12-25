// depends on core.js (MT.register, MT.reduceMotion)
(function (MT) {
    "use strict";

    if (!MT) {
        return;
    }

    MT.initSkills = function () {
        var grid = document.querySelector("[data-holo]");
        if (!grid) {
            return;
        }

        grid.classList.add("is-on");

        var items = Array.prototype.slice.call(grid.querySelectorAll(".holo"));
        items.forEach(function (item, index) {
            item.style.setProperty("--i", String(index));
        });

        if (MT.reduceMotion.matches) {
            items.forEach(function (item) {
                item.classList.add("is-lit");
            });
            return;
        }

        function fill(target) {
            target.classList.add("is-lit");
            target.classList.remove("is-charging");
            window.clearTimeout(fill.busy);
            fill.busy = window.setTimeout(function () {
                var next = items[items.indexOf(target) + 1];
                if (next && !next.classList.contains("is-lit")) {
                    next.classList.add("is-charging");
                }
            }, 260);
        }

        if (!("IntersectionObserver" in window)) {
            items.forEach(fill);
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        fill(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.35, rootMargin: "0px 0px -80px 0px" }
        );

        items.forEach(function (item) {
            observer.observe(item);
        });
    };

    MT.initLevels = function () {
        var list = document.querySelector("[data-levels]");
        if (!list) {
            return;
        }

        list.classList.add("is-on");

        var levels = Array.prototype.slice.call(list.querySelectorAll(".level"));
        levels.forEach(function (level, index) {
            level.style.setProperty("--i", String(index));
        });

        function light(index) {
            if (index >= levels.length) {
                return;
            }
            var level = levels[index];
            level.classList.add("is-lit");
            window.setTimeout(function () {
                light(index + 1);
            }, 110);
        }

        if (MT.reduceMotion.matches || !("IntersectionObserver" in window)) {
            levels.forEach(function (level) {
                level.classList.add("is-lit");
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        observer.unobserve(entry.target);
                        light(0);
                    }
                });
            },
            { threshold: 0.45, rootMargin: "0px 0px -20px 0px" }
        );

        observer.observe(list);
    };

    MT.register(MT.initSkills);
    MT.register(MT.initLevels);
})(window.MT);
