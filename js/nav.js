// depends on core.js (MT.register)
(function (MT) {
    "use strict";

    if (!MT) {
        return;
    }

    MT.initNav = function () {
        var burger = document.querySelector("[data-burger]");
        var nav = document.getElementById("primaryNav");
        if (!burger || !nav) {
            return;
        }

        function setMenu(open) {
            burger.setAttribute("aria-expanded", String(open));
            burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
            nav.classList.toggle("is-open", open);
            document.body.classList.toggle("no-scroll", open);
        }

        burger.addEventListener("click", function () {
            setMenu(burger.getAttribute("aria-expanded") !== "true");
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                setMenu(false);
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("is-open")) {
                setMenu(false);
                burger.focus();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                setMenu(false);
            }
        });
    };

    MT.register(MT.initNav);
})(window.MT);
