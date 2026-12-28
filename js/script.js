(function () {
    "use strict";

    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    const root = document.documentElement;
    const icon = document.querySelector("#theme-icon use");
    const sound = document.getElementById("theme-sound");
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let preference = storedTheme();

    function storedTheme() {
        try {
            const value = localStorage.getItem("theme");
            return value === "dark" || value === "light" ? value : null;
        } catch (error) {
            return null;
        }
    }

    function applyTheme(theme) {
        const dark = theme === "dark";
        root.dataset.theme = theme;
        toggle.checked = dark;
        toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        if (icon) {
            const path = icon.getAttribute("href").replace(/#.*$/, dark ? "#darkMode" : "#lightMode");
            icon.setAttribute("href", path);
        }
    }

    toggle.addEventListener("change", function () {
        preference = toggle.checked ? "dark" : "light";
        root.classList.add("theme-transition");
        applyTheme(preference);
        try {
            localStorage.setItem("theme", preference);
        } catch (error) {
            /* Keep the visitor's choice for this page view. */
        }
        if (sound) sound.play().catch(function () {});
        window.setTimeout(function () {
            root.classList.remove("theme-transition");
        }, 300);
    });

    applyTheme(preference || (media.matches ? "dark" : "light"));
    media.addEventListener("change", function (event) {
        if (!preference) applyTheme(event.matches ? "dark" : "light");
    });
})();
