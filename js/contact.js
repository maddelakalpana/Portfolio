/* ==========================================================================
   Accessible Contact Form Validation
   Progressive enhancement: updates aria-invalid, inline error alerts,
   focus management, and live-region status announcements.
   ========================================================================== */

(function () {
    "use strict";

    var form = document.getElementById("contact-form");
    if (!form) {
        return;
    }

    form.noValidate = true;

    var statusRegion = document.getElementById("form-status");
    var fields = [
        {
            id: "name",
            errorId: "name-error",
            validate: function (value) {
                if (!value) {
                    return "Please enter your name.";
                }
                if (value.length < 2) {
                    return "Name must be at least 2 characters long.";
                }
                return "";
            }
        },
        {
            id: "email",
            errorId: "email-error",
            validate: function (value) {
                if (!value) {
                    return "Please enter your email address.";
                }
                var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
                if (!emailPattern.test(value)) {
                    return "Please enter a valid email address (for example, name@example.com).";
                }
                return "";
            }
        },
        {
            id: "subject",
            errorId: "subject-error",
            validate: function (value) {
                if (!value) {
                    return "Please enter a subject for your message.";
                }
                return "";
            }
        },
        {
            id: "message",
            errorId: "message-error",
            validate: function (value) {
                if (!value) {
                    return "Please write your message.";
                }
                if (value.length < 10) {
                    return "Your message must be at least 10 characters long.";
                }
                return "";
            }
        }
    ];

    function setFieldError(input, errorEl, message) {
        if (message) {
            input.setAttribute("aria-invalid", "true");
            errorEl.textContent = message;
        } else {
            input.removeAttribute("aria-invalid");
            errorEl.textContent = "";
        }
    }

    function setStatus(message, type) {
        if (!statusRegion) {
            return;
        }
        statusRegion.className = "form-status" + (type ? " is-" + type : "");
        statusRegion.textContent = message;
    }

    fields.forEach(function (field) {
        var input = document.getElementById(field.id);
        var errorEl = document.getElementById(field.errorId);
        if (!input || !errorEl) {
            return;
        }

        input.addEventListener("blur", function () {
            if (input.value.trim() !== "") {
                setFieldError(input, errorEl, field.validate(input.value.trim()));
            }
        });

        input.addEventListener("input", function () {
            if (input.getAttribute("aria-invalid") === "true") {
                setFieldError(input, errorEl, field.validate(input.value.trim()));
            }
        });
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var firstInvalid = null;
        var errorCount = 0;

        fields.forEach(function (field) {
            var input = document.getElementById(field.id);
            var errorEl = document.getElementById(field.errorId);
            if (!input || !errorEl) {
                return;
            }
            var message = field.validate(input.value.trim());
            setFieldError(input, errorEl, message);
            if (message) {
                errorCount += 1;
                if (!firstInvalid) {
                    firstInvalid = input;
                }
            }
        });

        if (firstInvalid) {
            setStatus(
                "Please fix " +
                    errorCount +
                    (errorCount === 1 ? " highlighted field" : " highlighted fields") +
                    " before submitting.",
                "error"
            );
            firstInvalid.focus();
            return;
        }

        var senderName = document.getElementById("name").value.trim();
        form.reset();
        fields.forEach(function (field) {
            var input = document.getElementById(field.id);
            var errorEl = document.getElementById(field.errorId);
            if (input && errorEl) {
                setFieldError(input, errorEl, "");
            }
        });

        setStatus(
            "Thank you, " +
                senderName +
                "! Your message has been validated. Because this is a static portfolio demo, no email was sent automatically — please reach out directly at maddelakalpana1@gmail.com.",
            "success"
        );
    });

    form.addEventListener("reset", function () {
        fields.forEach(function (field) {
            var input = document.getElementById(field.id);
            var errorEl = document.getElementById(field.errorId);
            if (input && errorEl) {
                setFieldError(input, errorEl, "");
            }
        });
        setStatus("", "");
    });
})();
