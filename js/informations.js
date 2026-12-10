fetch('../promo.json')
    .then(response => response.json())
    .then(json => {

        if (document.getElementById("nomPromo")) {
            document.getElementById("nomPromo").textContent = json["nom-promo"];
        }

        if (document.getElementById("debutFormation")) {
            document.getElementById("debutFormation").textContent = json["date-debut"];
        }

        if (document.getElementById("finFormation")) {
            document.getElementById("finFormation").textContent = json["date-fin"];
        }

        if (document.getElementById("nombreApprenants")) {
            document.getElementById("nombreApprenants").textContent = json["nombre-apprenants"];
        }

        if (document.getElementById("descriptionFormation")) {
            document.getElementById("descriptionFormation").textContent = json["description"];
        }

    });