(function (MT) {
    "use strict";

    var TEAMS = [
        {
            id: "murcoffe",
            kind: "Инди-команда",
            title: "Муркофе",
            short: "Инди-команда, выросшая из джема",
            years: "С 2025 года",
            people: 5,
            crew: "Программист, 3 художника, СММщик",
            games: ["Восхождение за кофе"],
            role: "Геймдизайн, программирование",
            engine: "Unity",
            text:
                "Собрались для участия в Coffee Jam 2, а затем продолжили полноценную работу над «Восхождением за кофе». По ходу проекта к команде подключились новые участники.\n\n" +
                "В проекте я принимаю решения по геймдизайну и отвечаю за всё, что связано с Unity."
        },
        {
            id: "manika",
            kind: "Джем-команда",
            title: "MaNikaTeam",
            short: "Джем-команда MyIndie",
            years: "С 2025 года",
            people: 6,
            crew: "2 художника, 2 программиста и 2 композитора",
            games: ["A special player", "Wire o' Fire"],
            role: "Геймдизайн, программирование",
            engine: "Unity",
            text:
                "Команда, с которой проходили MyIndie LVL 10 и MyIndie LVL 11. \n\n" +
                "На обоих джемах участвовал в формировании идеи, написании скриптов и сборке проекта."
        },
        {
            id: "escapade",
            kind: "Студия",
            title: "Escapade games studio",
            short: "Небольшая студия",
            years: "С 2026 года",
            people: 6,
            crew: "Геймдизайнер, нарративный дизайнер, программист, художник, 3D-моделлер, композитор",
            games: ["Dolphin memory"],
            role: "Программирование",
            engine: "Unity",
            text:
                "Студия, в которой я работаю программистом.\n\n" +
                "Отвечаю за реализацию механик и сборку проекта."
        },
        {
            id: "keopint",
            kind: "Дуэт",
            title: "Дуэт с Keopint",
            short: "Фуллстек разработка",
            years: "2026",
            people: 2,
            crew: "2 программиста",
            games: ["LURK"],
            role: "Программирование",
            engine: "Kotlin",
            text:
                "Вместе разработали LURK — игру, совмещающую реальные прятки и способности из видеоигр.\n\n" +
                "Учебный проект на двоих: я отвечал за клиентскую часть, Keopint — за серверную."
        }
    ];

    var BY_ID = {};
    TEAMS.forEach(function (team) {
        BY_ID[team.id] = team;
    });

    MT.teamCount = function () {
        return TEAMS.length;
    };

    function escape(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function crewSlots(count) {
        var html = "";
        var i;
        for (i = 0; i < count; i += 1) {
            html += '<span class="crew__slot"></span>';
        }
        return html;
    }

    function cardMarkup(team) {
        return (
            '<article class="team-pass" data-pass-cell="' +
            team.id +
            '">' +
            '<button class="team-card" type="button" data-team="' +
            team.id +
            '" aria-expanded="false" aria-controls="teamPass-' +
            team.id +
            '">' +
            '<span class="team-card__shutter" aria-hidden="true"></span>' +
            '<span class="team-card__label">' +
            '<span class="team-card__tag">' +
            escape(team.kind) +
            "</span>" +
            '<span class="team-card__title">' +
            escape(team.title) +
            "</span>" +
            '<span class="team-card__meta">' +
            escape(team.years) +
            "</span>" +
            '<span class="team-card__crew" aria-hidden="true">' +
            crewSlots(team.people) +
            "</span>" +
            "</span>" +
            "</button>" +
            "</article>"
        );
    }

    function passMarkup(team) {
        var rows = [
            ["Статус", team.kind + " · " + team.years],
            ["Роль", team.role],
            ["Технологии", team.engine],
            ["Состав", team.crew],
            ["Игры", team.games.join(", ")]
        ];

        var rowsHtml = rows
            .map(function (row) {
                return (
                    '<div class="terminal__row"><dt>' +
                    escape(row[0]) +
                    "</dt><dd>" +
                    escape(row[1]) +
                    "</dd></div>"
                );
            })
            .join("");

        return (
            '<article class="terminal" id="teamPass-' +
            team.id +
            '" data-pass="' +
            team.id +
            '" aria-label="' +
            escape(team.title) +
            '">' +
            '<div class="terminal__screen">' +
            '<div class="terminal__load" data-load>' +
            '<div class="terminal__track"><i data-load-fill></i></div>' +
            '<div class="terminal__pct" data-load-pct>0%</div>' +
            "</div>" +
            '<div class="terminal__log" data-pass-log hidden>' +
            '<dl class="terminal__rows">' +
            rowsHtml +
            "</dl>" +
            '<p class="terminal__lead">' +
            escape(team.short) +
            ".</p>" +
            '<div class="terminal__text">' +
            escape(team.text) +
            "</div>" +
            "</div>" +
            '<span class="terminal__caret" aria-hidden="true"></span>' +
            "</div>" +
            '<button class="terminal__close" type="button" data-team-close>' +
            "закрыть</button>" +
            "</article>"
        );
    }

    MT.initTeams = function () {
        var root = document.querySelector("[data-teams]");
        if (!root) {
            return;
        }

        root.innerHTML =
            '<div class="team-lane" data-team-lane>' +
            TEAMS.map(cardMarkup).join("") +
            "</div>" +
            '<div class="team-stage" data-team-stage hidden></div>';

        var lane = root.querySelector("[data-team-lane]");
        var stage = root.querySelector("[data-team-stage]");
        var buttons = Array.prototype.slice.call(
            lane.querySelectorAll("[data-team]")
        );
        var loadTimer = null;
        var reduceMotion =
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function stopLoad() {
            if (loadTimer) {
                window.clearInterval(loadTimer);
                loadTimer = null;
            }
        }

        function finishLoad() {
            lane.classList.remove("is-reading");
            var load = stage.querySelector("[data-load]");
            var log = stage.querySelector("[data-pass-log]");
            if (load) {
                load.hidden = true;
            }
            if (log) {
                log.hidden = false;
            }
        }

        function startLoad() {
            var fill = stage.querySelector("[data-load-fill]");
            var pct = stage.querySelector("[data-load-pct]");
            if (!fill || !pct) {
                finishLoad();
                return;
            }
            if (reduceMotion) {
                fill.style.width = "100%";
                pct.textContent = "100%";
                finishLoad();
                return;
            }
            lane.classList.add("is-reading");
            var value = 0;
            fill.style.width = "0%";
            pct.textContent = "0%";
            loadTimer = window.setInterval(function () {
                value += 8 + Math.round(Math.random() * 10);
                if (value > 100) {
                    value = 100;
                }
                fill.style.width = value + "%";
                pct.textContent = value + "%";
                if (value === 100) {
                    stopLoad();
                    finishLoad();
                }
            }, 65);
        }

        function clear() {
            stopLoad();
            lane.classList.remove("is-reading");
            stage.hidden = true;
            stage.innerHTML = "";
            buttons.forEach(function (button) {
                button.setAttribute("aria-expanded", "false");
                var cell = button.closest(".team-pass");
                if (cell) {
                    cell.classList.remove("is-open");
                }
            });
            MT.store("teamOpen", "");
        }

        function choose(index) {
            var button = buttons[index];
            var team = BY_ID[button.dataset.team];
            if (!team) {
                return;
            }
            stopLoad();

            buttons.forEach(function (other, i) {
                other.setAttribute("aria-expanded", String(i === index));
                var cell = other.closest(".team-pass");
                if (cell) {
                    cell.classList.toggle("is-open", i === index);
                }
            });

            stage.hidden = false;
            stage.innerHTML = passMarkup(team);
            startLoad();
            MT.store("teamOpen", team.id);
        }

        lane.addEventListener("click", function (event) {
            var btn = event.target.closest("[data-team]");
            if (!btn) {
                return;
            }
            var index = buttons.indexOf(btn);
            if (btn.getAttribute("aria-expanded") === "true") {
                clear();
                return;
            }
            choose(index);
        });

        stage.addEventListener("click", function (event) {
            if (!event.target.closest("[data-team-close]")) {
                return;
            }
            var focused = lane.querySelector(".team-pass.is-open [data-team]");
            clear();
            if (focused) {
                focused.focus({ preventScroll: true });
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !stage.hidden) {
                clear();
            }
        });

        MT.initReveal();
    };
})(window.MT);
