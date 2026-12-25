// base module: creates the MT namespace and the init queue (MT.register / MT.start); all other modules depend on it
window.MT = window.MT || {};

(function (MT) {
    "use strict";

    var inits = [];

    // register an init function to run on page start
    MT.register = function (init) {
        if (typeof init === "function") {
            inits.push(init);
        }
    };

    // run all registered init functions
    MT.start = function () {
        inits.forEach(function (init) {
            init();
        });
    };

    MT.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // save/remove something to/from storage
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

    // load something from storage
    MT.load = function (key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    };

    // init common logic for all pages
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
    };

    MT.register(MT.initChrome);
})(window.MT);
