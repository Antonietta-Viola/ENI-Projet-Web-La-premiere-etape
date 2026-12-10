function enregistrerPreferences() {
    let selectTheme = document.getElementById("theme");
    let radioListe = document.getElementById("affichage-liste");

    if (!selectTheme) {
        return;
    }

    let theme = selectTheme.value;
    let affichageSite;

    if (radioListe && radioListe.checked) {
        affichageSite = "liste";
    } else {
        affichageSite = "cartes";
    }

    localStorage.setItem("theme", theme);
    localStorage.setItem("affichage-site", affichageSite);

    if (theme === "sombre") {
        document.documentElement.classList.add("sombre");
        document.documentElement.classList.remove("clair");
    } else {
        document.documentElement.classList.add("clair");
        document.documentElement.classList.remove("sombre");
    }
}

let bouton = document.getElementById("btn-enregistrer");

if (bouton) {
    bouton.addEventListener("click", enregistrerPreferences);
}

function chargerPreferences() {
    let theme = localStorage.getItem("theme");
    let affichageSite = localStorage.getItem("affichage-site");

    let selectTheme = document.getElementById("theme");
    let radioListe = document.getElementById("affichage-liste");
    let radioCartes = document.getElementById("affichage-cartes");

    if (selectTheme && theme) {
        selectTheme.value = theme;
    }

    if (radioListe && affichageSite === "liste") {
        radioListe.checked = true;
    }

    if (radioCartes && affichageSite === "cartes") {
        radioCartes.checked = true;
    }
}

chargerPreferences();

/* ======
   THEME
   ====== */

let themeActuel = localStorage.getItem("theme");

if (themeActuel === "sombre") {
    document.documentElement.classList.add("sombre");
    document.documentElement.classList.remove("clair");
}

if (themeActuel === "clair") {
    document.documentElement.classList.add("clair");
    document.documentElement.classList.remove("sombre");
}

