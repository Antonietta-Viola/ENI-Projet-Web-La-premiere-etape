fetch('../promo.json')
    .then(response => response.json())
    .then(json => {

        document.getElementById("nomPromo").textContent =
            json["nom-promo"];

        document.getElementById("debutFormation").textContent =
            json["date-debut"];

        document.getElementById("finFormation").textContent =
            json["date-fin"];

        document.getElementById("nombreApprenants").textContent =
            json["nombre-apprenants"];

        document.getElementById("descriptionFormation").textContent =
            json["description"];

    });