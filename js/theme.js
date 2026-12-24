/* ==========================================================================
   Dynamic Light / Dark Mode Theme Controller
   - Respects system prefers-color-scheme on first visit
   - Persists explicit user choice in localStorage
   - Runs before paint (loaded in <head>) to prevent flash of wrong theme
   - Keeps accessible button state (aria-pressed + aria-label) in sync
   ========================================================================== */

(function () {
    "use strict";

    var STORAGE_KEY = "portfolio-theme";
    var root = document.documentElement;
    var mediaQuery = window.matchMedia
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;

    function getSavedTheme() {
        try {
            var value = window.localStorage.getItem(STORAGE_KEY);
            return value === "light" || value === "dark" ? value : null;
        } catch (err) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (err) {
            /* Ignore storage errors in restricted contexts */
        }
    }

    function getEffectiveTheme() {
        var explicit = root.getAttribute("data-theme");
        if (explicit === "light" || explicit === "dark") {
            return explicit;
        }
        return mediaQuery && mediaQuery.matches ? "dark" : "light";
    }

    function applyTheme(theme) {
        if (theme === "light" || theme === "dark") {
            root.setAttribute("data-theme", theme);
        } else {
            root.removeAttribute("data-theme");
        }
        updateMetaThemeColor();
        updateToggleUI();
    }

    function updateMetaThemeColor() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            return;
        }
        meta.setAttribute(
            "content",
            getEffectiveTheme() === "dark" ? "#0b1120" : "#1e40af"
        );
    }

    function updateToggleUI() {
        var button = document.getElementById("theme-toggle");
        if (!button) {
            return;
        }
        var isDark = getEffectiveTheme() === "dark";
        button.setAttribute("aria-pressed", String(isDark));
        button.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
        var label = button.querySelector(".theme-label");
        if (label) {
            label.textContent = isDark ? "Light" : "Dark";
        }
    }

    /* Apply saved preference immediately before first paint */
    var initial = getSavedTheme();
    if (initial) {
        root.setAttribute("data-theme", initial);
    }

    document.addEventListener("DOMContentLoaded", function () {
        updateMetaThemeColor();
        updateToggleUI();

        var button = document.getElementById("theme-toggle");
        if (button) {
            button.addEventListener("click", function () {
                var nextTheme = getEffectiveTheme() === "dark" ? "light" : "dark";
                saveTheme(nextTheme);
                applyTheme(nextTheme);
            });
        }

        if (mediaQuery) {
            var onSystemChange = function () {
                if (!getSavedTheme()) {
                    updateMetaThemeColor();
                    updateToggleUI();
                }
            };
            if (typeof mediaQuery.addEventListener === "function") {
                mediaQuery.addEventListener("change", onSystemChange);
            } else if (typeof mediaQuery.addListener === "function") {
                mediaQuery.addListener(onSystemChange);
            }
        }
    });
})();
