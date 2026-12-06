window.MT = window.MT || {};

(function (MT) {
    "use strict";

    MT.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    MT.store = function (key, value) {
        try {
            if (value === null) {
                localStorage.removeItem(key);
            } else {
                localStorage.setItem(key, value);
            }
        } catch (error) {
            return null;
        }
        return value;
    };

    MT.load = function (key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    };

    var toastTimer = null;

    MT.toast = function (message) {
        var toast = document.querySelector("[data-toast]");
        if (!toast) {
            return;
        }
        toast.textContent = message;
        toast.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () {
            toast.classList.remove("is-visible");
        }, 3800);
    };

    MT.initChrome = function () {
        var header = document.querySelector("[data-header]");
        var toTop = document.querySelector("[data-to-top]");
        var ticking = false;

        function onScroll() {
            var top = window.scrollY;
            if (header) {
                header.classList.toggle("is-scrolled", top > 8);
            }
            if (toTop) {
                toTop.classList.toggle("is-visible", top > 620);
            }
            ticking = false;
        }

        window.addEventListener(
            "scroll",
            function () {
                if (!ticking) {
                    ticking = true;
                    window.requestAnimationFrame(onScroll);
                }
            },
            { passive: true }
        );
        onScroll();

        if (toTop) {
            toTop.addEventListener("click", function () {
                window.scrollTo({
                    top: 0,
                    behavior: MT.reduceMotion.matches ? "auto" : "smooth"
                });
            });
        }

        var year = String(new Date().getFullYear());
        document.querySelectorAll("[data-year]").forEach(function (node) {
            node.textContent = year;
        });

        document.querySelectorAll("[data-copy]").forEach(function (button) {
            button.addEventListener("click", function () {
                var value = button.dataset.copy;

                function done() {
                    MT.toast("Адрес скопирован: " + value);
                }

                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(value).then(done, done);
                } else {
                    done();
                }
            });
        });
    };
})(window.MT);
