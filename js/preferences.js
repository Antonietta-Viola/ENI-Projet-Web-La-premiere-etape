function enregistrerPreferences() {
    let theme = document.getElementById("theme").value;
    let affichageSite = document.querySelector('input[name="affichage-site"]:checked').value;

    localStorage.setItem("theme", theme);
    localStorage.setItem("affichage-site", affichageSite);

    // On applique le thème
    if (theme === "sombre") {
        document.documentElement.classList.add("sombre");
    } else {
        document.documentElement.classList.remove("sombre");
    }
}

document.getElementById("btn-enregistrer").addEventListener("click", enregistrerPreferences);


function chargerPreferences() {
    let theme = localStorage.getItem("theme");
    let affichageSite = localStorage.getItem("affichage-site");

    if (theme !== null) {
        document.getElementById("theme").value = theme;
    }

    if (affichageSite === "liste") {
        document.getElementById("affichage-liste").checked = true;
    }

    if (affichageSite === "cartes") {
        document.getElementById("affichage-cartes").checked = true;
    }
}

chargerPreferences();
