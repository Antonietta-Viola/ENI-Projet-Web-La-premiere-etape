function enregistrerPreferences() {

     console.log("clic enregistré");
    
    let theme = document.getElementById("theme").value;
    localStorage.setItem("theme", theme);

    let affichageSite = document.querySelector('input[name="affichage-site"]:checked').value;
    localStorage.setItem("affichage-site", affichageSite);

}

    document.getElementById("btn-enregistrer").addEventListener("click", enregistrerPreferences);



    function chargerPreferences () {

        let theme = localStorage.getItem("theme");
        let affichageSite = localStorage.getItem("affichage-site")

        if (theme) {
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