(function (MT) {
    "use strict";

    function boot() {
        MT.initChrome();
        MT.initTheme();
        MT.initNav();
        MT.initReveal();
        MT.initGames();
        MT.initTeams();
        MT.initTags();
        MT.initStats();
        MT.initSkills();
        MT.initLevels();
        MT.initForm();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})(window.MT);
