// Tema claro/oscuro. Desconectado de momento: no se carga desde el HTML.
// Para reconectarlo: incluir este script en la página y volver a poner
// el botón #toggle-theme. El CSS de ambas paletas se mantiene en index.css.

document.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem("theme");

    document.documentElement.classList.add("no-color-transition");

    if (savedTheme) {
        document.documentElement.classList.toggle("light", savedTheme === "light");
    } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: light)").matches;
        document.documentElement.classList.toggle("light", prefersDark);
    }

    if (savedTheme === "light") {
        document.documentElement.classList.remove("dark");
    } else if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
    }

    const toggleBtn = document.getElementById("toggle-theme");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.documentElement.classList.toggle("dark");

            const isDark = document.documentElement.classList.contains("dark");
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    requestAnimationFrame(() => {
        document.documentElement.classList.remove("no-color-transition");
    });
});
