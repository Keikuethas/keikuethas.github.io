// depends on core.js (MT.register)
(function (MT) {
    "use strict";

    if (!MT) {
        return;
    }

    var TAGS = [
        "Unity",
        "C#",
        "гейм-джемы",
        "2D",
        "Kotlin",
        "Jetpack Compose",
        "Пиксель-арт",
        "Aseprite"
    ];

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    MT.initTags = function () {
        var list = document.querySelector("[data-bubbles]");
        if (!list) {
            return;
        }

        list.innerHTML = TAGS.map(function (label, index) {
            var duration = (7.4 + (index % 3) * 0.9).toFixed(1);
            return (
                '<li style="--dur: ' + duration + 's">' + escapeHtml(label) + "</li>"
            );
        }).join("");
    };

    MT.register(MT.initTags);
})(window.MT);
