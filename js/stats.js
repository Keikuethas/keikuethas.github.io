// depends on core.js (MT.register, MT.reduceMotion), games.js (MT.gameStats), teams.js (MT.teamCount)
(function (MT) {
    "use strict";

    if (!MT) {
        return;
    }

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
            el.dataset.forms = LABELS.join("|");
            el.textContent = "0";
        });

        var counters = document.querySelectorAll("[data-count]");
        if (!counters.length) {
            return;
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

    MT.register(MT.initStats);
})(window.MT);
