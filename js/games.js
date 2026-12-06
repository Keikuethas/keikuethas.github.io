(function (MT) {
    "use strict";

    var GAMES = [
        {
            id: "ascension",
            title: "Восхождение за кофе",
            meta: "платформер - 2025",
            genre: "Платформер",
            year: "2025",
            status: "dev",
            statusLabel: "В разработке",
            badge: "badge badge--soon",
            role: "Геймдизайн, код, сборка",
            engine: "Unity",
            cover: "img/games.webp",
            link: "https://myindie.net/games/game/voshozhdenie-za-kofe",
            text:
                "Кошка Пена отправляется на вершину Кофейной горы за самым вкусным кофе в мире. " +
                "За ней вдогонку пускается её брат Рыжик. Но они даже не подозревают, "+
                "чем обернётся этот поход..."
        },
        {
            id: "2048KX",
            title: "2048KX",
            meta: "аркада · 2026",
            genre: "Аркада",
            year: "2022",
            status: "released",
            statusLabel: "Выпущена",
            badge: "badge",
            role: "Вся разработка",
            engine: "Unity",
            cover: "img/2048kx.png",
            link: "",
            text:
                "Модификация классической игры 2048 " +
                "с уровнями и эффектами, меняющими геймплей."
        },
        {
            id: "lurk",
            title: "LURK",
            meta: "live-action · 2025",
            genre: "Дополненная реальность",
            year: "2025",
            status: "released",
            statusLabel: "Выпущена",
            badge: "badge",
            role: "Разработка клиентской части",
            engine: "Jetpack Compose",
            cover: "img/lurk.jpg",
            link: "https://github.com/Keikuethas/IRL_Hide_and_Seek",
            text:
                "Приложение для игры в прятки в реальной жизни, " +
                "объединяющее воедино подвижную игру и " +
                "умения и эффекты из видеоигр."
        },
        {
            id: "aspecialplayer",
            title: "A special player",
            meta: "аркада · 2026",
            genre: "аркада",
            year: "2026",
            status: "jam",
            statusLabel: "Джем",
            badge: "badge badge--jam",
            role: "Геймдизайн, программирование",
            engine: "Unity",
            cover: "img/ASP.png",
            link: "https://myindie.net/games/game/a-special-player",
            text:
                "Вы решили принять участие в шоу, в котором нужно проходить испытания, "+
                "чтобы получить приз. Вам очень повезло: у вас особая роль. "+
                "Пока каждый в толпе борется за выживание, вы будете тем, кто дёргает за ниточки..." +
                "\n\nНеудачный, но полезный опыт. Поняли важность чёткого разделения ответственности в команде."
        },
        {
            id: "wireofire",
            title: "Wire o' Fire",
            meta: "аркада · 2026",
            genre: "Аркада",
            year: "2026",
            status: "jam",
            statusLabel: "Джем",
            badge: "badge badge--jam",
            role: "Геймдизайн, программирование",
            engine: "Unity",
            cover: "img/wire o fire.jpg",
            link: "https://myindie.net/games/game/wire-o-fire",
            text:
                "Маленькая игра, созданная в рамках двухдневного джема. Задача игрока - " +
                "управлять фитилём так, чтобы огонь не потух."
        },
        {
            id: "dolphinmemory",
            title: "Dolphin memory",
            meta: "шутер · 2026",
            genre: "Шутер",
            year: "2026",
            status: "dev",
            statusLabel: "В разработке",
            badge: "badge badge--soon",
            role: "Программирование",
            engine: "Unity",
            cover: "img/DM.jpg",
            link: "",
            text:
                "Одиночный 2.5D-шутер от третьего лица с RPG-механиками, исследованием и головоломками."
        }
    ];

    var BY_ID = {};
    GAMES.forEach(function (game) {
        BY_ID[game.id] = game;
    });

    MT.gameStats = function () {
        return {
            games: GAMES.length,
            jams: GAMES.filter(function (game) {
                return game.status === "jam";
            }).length
        };
    };

    function cardMarkup(game) {
        return (
            '<button class="game-card" type="button" data-game="' +
            game.id +
            '" data-status="' +
            game.status +
            '" aria-expanded="false" aria-controls="gameDetail">' +
            '<span class="game-card__media">' +
            '<img src="' +
            game.cover +
            '" alt="" width="640" height="640">' +
            "</span>" +
            '<span class="game-card__body">' +
            '<span class="game-card__title">' +
            game.title +
            "</span>" +
            '<span class="game-card__meta">' +
            game.meta +
            "</span>" +
            "</span>" +
            '<span class="game-card__status">' +
            game.statusLabel +
            "</span>" +
            "</button>"
        );
    }

    function render(detail, cards, id) {
        var game = BY_ID[id];
        if (!game) {
            return;
        }
        detail.innerHTML =
            '<div class="game-detail__media">' +
            '<img src="' +
            game.cover +
            '" alt="Обложка игры «' +
            game.title +
            '»" width="640" height="640" loading="lazy">' +
            "</div>" +
            "<div>" +
            "<h2>" +
            game.title +
            "</h2>" +
            '<ul class="game-detail__meta">' +
            "<li>" +
            game.genre +
            "</li><li>" +
            game.year +
            "</li><li>" +
            game.statusLabel +
            "</li><li>" +
            game.engine +
            "</li>" +
            "</ul>" +
            '<p class="game-detail__text">' +
            game.text +
            "</p>" +
            '<p class="game-detail__text"><strong>Роль в проекте:</strong> ' +
            game.role +
            "</p>" +
            (game.link
                ? '<div class="game-detail__links">' +
                  '<a class="btn btn--small" href="' +
                  game.link +
                  '">Подробнее о проекте</a>' +
                  "</div>"
                : "") +
            "</div>";

        cards.forEach(function (card) {
            var active = card.dataset.game === id;
            card.setAttribute("aria-expanded", String(active));
        });
    }

    function select(detail, panel, cards, id, scroll) {
        render(detail, cards, id);
        if (panel) {
            panel.hidden = false;
        }
        if (scroll && !MT.reduceMotion.matches) {
            panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }

    MT.initGames = function () {
        var strip = document.querySelector("[data-games]");
        var detail = document.querySelector("[data-game-detail]");
        if (!strip || !detail) {
            return;
        }

        strip.innerHTML = GAMES.map(cardMarkup).join("");

        var cards = Array.prototype.slice.call(
            strip.querySelectorAll("[data-game]")
        );
        var chips = Array.prototype.slice.call(
            document.querySelectorAll("[data-filter]")
        );
        var empty = document.querySelector("[data-games-empty]");
        var panel = detail.closest("[data-game-panel]");

        cards.forEach(function (card) {
            card.addEventListener("click", function () {
                select(detail, panel, cards, card.dataset.game, true);
            });
        });

        chips.forEach(function (chip) {
            chip.addEventListener("click", function () {
                var filter = chip.dataset.filter;
                chips.forEach(function (other) {
                    other.setAttribute(
                        "aria-pressed",
                        String(other === chip)
                    );
                });

                var visible = [];
                cards.forEach(function (card) {
                    var show =
                        filter === "all" || card.dataset.status === filter;
                    card.hidden = !show;
                    if (show) {
                        visible.push(card);
                    }
                });

                if (empty) {
                    empty.hidden = visible.length > 0;
                }

                var current = cards.filter(function (card) {
                    return card.getAttribute("aria-expanded") === "true";
                })[0];

                if (!current || current.hidden) {
                    if (visible.length) {
                        select(detail, panel, cards, visible[0].dataset.game, false);
                    } else if (panel) {
                        panel.hidden = true;
                    }
                }
            });
        });

        if (cards.length) {
            select(detail, panel, cards, cards[0].dataset.game, false);
        }
    };
})(window.MT);
