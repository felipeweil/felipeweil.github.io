// Traducción ES/EN. Desconectada de momento: no se carga desde el HTML.
// Para reconectarla: incluir este script en la página, volver a poner
// los botones #lang-es y #lang-en, y mantener los atributos data-i18n.

document.addEventListener("DOMContentLoaded", function () {
    const stored = localStorage.getItem("lang") || "EN";
    loadLanguage(stored);

    const langEs = document.getElementById("lang-es");
    const langEn = document.getElementById("lang-en");
    if (langEs) langEs.onclick = () => loadLanguage("ES");
    if (langEn) langEn.onclick = () => loadLanguage("EN");

    async function loadLanguage(lang) {
        const langPath = window.location.pathname.includes("/html/")
            ? "../resources/lang.json"
            : "resources/lang.json";
        const res = await fetch(langPath);
        const data = await res.json();

        const dictionary = {};
        data.forEach(entry => {
            if (entry.Key) dictionary[entry.Key] = entry;
        });

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.dataset.i18n;

            if (dictionary[key] && dictionary[key][lang]) {
                el.innerHTML = dictionary[key][lang];
            }
        });

        localStorage.setItem("lang", lang);
    }
});
