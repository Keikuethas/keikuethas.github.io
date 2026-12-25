// depends on core.js (MT.start)
(function (MT) {
    "use strict";

    if (!MT || !MT.start) {
        return;
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", MT.start);
    } else {
        MT.start();
    }
})(window.MT);
