(function (MT) {
    "use strict";

    MT.initForm = function () {
        var form = document.querySelector("[data-form]");
        if (!form) {
            return;
        }

        var success = document.querySelector("[data-form-success]");
        var fields = {
            name: {
                el: form.querySelector("#name"),
                test: function (value) {
                    return value.trim().length >= 2;
                },
                message: "Укажите имя — минимум 2 символа."
            },
            email: {
                el: form.querySelector("#email"),
                test: function (value) {
                    return /^[^\s@]+@[^\s@]+\.[a-zа-я]{2,}$/i.test(value.trim());
                },
                message: "Введите корректный адрес электронной почты."
            },
            message: {
                el: form.querySelector("#message"),
                test: function (value) {
                    return value.trim().length >= 10;
                },
                message: "Расскажите о задаче — минимум 10 символов."
            },
            consent: {
                el: form.querySelector("#consent"),
                test: function (_, el) {
                    return el.checked;
                },
                message: "Нужно согласие на обработку данных."
            }
        };

        function showError(key, invalid) {
            var field = fields[key];
            if (!field || !field.el) {
                return;
            }
            var box = document.getElementById("error-" + key);
            field.el.setAttribute("aria-invalid", String(invalid));
            if (box) {
                box.textContent = invalid ? field.message : "";
                box.classList.toggle("is-shown", invalid);
            }
        }

        function validate() {
            var firstInvalid = null;
            Object.keys(fields).forEach(function (key) {
                var field = fields[key];
                if (!field.el) {
                    return;
                }
                var valid = field.test(field.el.value, field.el);
                showError(key, !valid);
                if (!valid && !firstInvalid) {
                    firstInvalid = field.el;
                }
            });
            return firstInvalid;
        }

        Object.keys(fields).forEach(function (key) {
            var field = fields[key];
            if (!field.el) {
                return;
            }
            function revalidate() {
                if (field.el.getAttribute("aria-invalid") === "true") {
                    showError(key, !field.test(field.el.value, field.el));
                }
            }
            field.el.addEventListener("input", revalidate);
            field.el.addEventListener("change", revalidate);
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var invalid = validate();
            if (invalid) {
                invalid.focus();
                return;
            }

            form.hidden = true;
            if (success) {
                success.hidden = false;
                success.setAttribute("tabindex", "-1");
                success.focus();
            }
            MT.toast("Заявка отправлена. Это демонстрационная форма.");
        });

        var reset = document.querySelector("[data-form-reset]");
        if (reset) {
            reset.addEventListener("click", function () {
                form.reset();
                form.hidden = false;
                if (success) {
                    success.hidden = true;
                }
                Object.keys(fields).forEach(function (key) {
                    showError(key, false);
                });
                var first = form.querySelector("input, select, textarea");
                if (first) {
                    first.focus();
                }
            });
        }
    };
})(window.MT);
