(function (MT) {
    "use strict";

    var LABELS = ["год", "года", "лет"];

    function plural(number, forms) {
        var abs = Math.abs(number) % 100;
        var last = abs % 10;
        if (abs > 10 && abs < 20) {
            return forms[2];
        }
        if (last === 1) {
            return forms[0];
        }
        if (last >= 2 && last <= 4) {
            return forms[1];
        }
        return forms[2];
    }

    function count() {
        var months = 0;
        var since = null;
        document.querySelectorAll("[data-since]").forEach(function (node) {
            var year = Number(node.dataset.since);
            if (year && (!since || year < since)) {
                since = year;
            }
        });

        if (since) {
            var now = new Date();
            months = Math.max(0, (now.getFullYear() - since) * 12 + now.getMonth());
        }

        return {
            years: Math.floor(months / 12),
            months: months,
            games: MT.gameStats ? MT.gameStats().games : 0,
            jams: MT.gameStats ? MT.gameStats().jams : 0,
            teams: MT.teamCount ? MT.teamCount() : 0
        };
    }

    function hold(el, years) {
        el.dataset.count = String(years);
        el.dataset.forms = LABELS.join("|");
        el.textContent = years + " " + plural(years, LABELS);
    }

    MT.initStats = function () {
        var nodes = document.querySelectorAll("[data-stat]");
        if (!nodes.length) {
            return;
        }

        var data = count();

        nodes.forEach(function (el) {
            var kind = el.dataset.stat;
            if (kind === "since") {
                hold(el, data.years);
                return;
            }
            var value = Number(data[kind]) || 0;
            el.dataset.count = String(value);
            el.dataset.final = String(value);
            el.textContent = "0";
        });

        if (MT.initCounters) {
            MT.initCounters();
        }
    };
})(window.MT);
