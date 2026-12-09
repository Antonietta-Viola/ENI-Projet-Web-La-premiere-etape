/* ==========================================================
   THEME (clair / sombre)
   ========================================================== */

let theme = localStorage.getItem("theme");

// Si le thème est "sombre", on ajoute la classe "sombre" sur <html>
// Le CSS s'en sert pour changer les couleurs
if (theme === "sombre") {
    document.documentElement.classList.add("sombre");
}