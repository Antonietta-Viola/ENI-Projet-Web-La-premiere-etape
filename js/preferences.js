let boutonEnregistrer = document.getElementById("btn-enregistrer");

if (boutonEnregistrer) {
    boutonEnregistrer.addEventListener("click", enregistrerPreferences);
}

function enregistrerPreferences() {
    let themeChoisi = document.getElementById("theme").value;
    let boutonListe = document.getElementById("affichage-liste");

    if (themeChoisi === "sombre") {
        localStorage.setItem("theme", "sombre");
        document.documentElement.classList.add("sombre");
    } else {
        localStorage.setItem("theme", "clair");
        document.documentElement.classList.remove("sombre");
    }

    if (boutonListe.checked) {
        localStorage.setItem("affichage-site", "liste");
    } else {
        localStorage.setItem("affichage-site", "cartes");
    }
}

function chargerPreferences() {
    let themeEnregistre = localStorage.getItem("theme");
    let affichageEnregistre = localStorage.getItem("affichage-site");

    let menuTheme = document.getElementById("theme");
    let boutonListe = document.getElementById("affichage-liste");
    let boutonCartes = document.getElementById("affichage-cartes");

    if (menuTheme && themeEnregistre === "clair") {
        menuTheme.value = "clair";
    }
    if (menuTheme && themeEnregistre === "sombre") {
        menuTheme.value = "sombre";
    }

    if (boutonListe && affichageEnregistre === "liste") {
        boutonListe.checked = true;
    }
    if (boutonCartes && affichageEnregistre === "cartes") {
        boutonCartes.checked = true;
    }
}

chargerPreferences();


/* ======
   THEME
   ====== */

let themeActuel = localStorage.getItem("theme");

if (themeActuel === "sombre") {
    document.documentElement.classList.add("sombre");
}