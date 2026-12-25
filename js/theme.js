// depends on core.js (MT.register, MT.store)
(function (MT) {
    "use strict";

    if (!MT) {
        return;
    }

    MT.initTheme = function () {
        var root = document.documentElement;
        var toggle = document.querySelector("[data-theme-toggle]");
        if (!toggle) {
            return;
        }

        function apply(theme) {
            root.dataset.theme = theme;
            toggle.setAttribute("aria-pressed", String(theme === "light"));
            toggle.setAttribute(
                "aria-label",
                theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"
            );
        }

        apply(root.dataset.theme || "dark");
        toggle.addEventListener("click", function () {
            var next = root.dataset.theme === "light" ? "dark" : "light";
            apply(next);
            if (MT.store) {
                MT.store("theme", next);
            }
        });
    };

    MT.register(MT.initTheme);
})(window.MT);
