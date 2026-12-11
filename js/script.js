fetch('promo.json')
    .then(response => response.json())
    .then(json => {
        afficherApprenants(json.apprenants);
    });

/*utilisation de l'IA pour la génération du bouton "Détail" avec le data position */
function afficherApprenants(apprenants) {

    let tableau = document.getElementById("tableau-apprenants");
    let cartes = document.getElementById("conteneur-cartes");


    for (let i = 0; i < apprenants.length; i++) {

        let apprenant = apprenants[i];

        tableau.innerHTML += '<tr>' +
            '<td>' + apprenant.nom + '</td>' +
            '<td>' + apprenant.prenom + '</td>' +
            '<td>' + apprenant.ville + '</td>' +
            '<td class="btn-detail" data-position="' + i + '">Détail</td>' +
            '</tr>';

        cartes.innerHTML += '<div class="carte">' +
            '<p><strong>Nom</strong> : ' + apprenant.nom + '</p>' +
            '<p><strong>Prénom</strong> : ' + apprenant.prenom + '</p>' +
            '<p><strong>Ville</strong> : ' + apprenant.ville + '</p>' +
            '<button class="btn-detail" data-position="' + i + '">Détail</button>' +
            '</div>';
    }
}


function changerAffichage() {

    let affichage = document.querySelector('input[name="affichage"]:checked').value;
    let tableau = document.getElementById("conteneur-tableau");
    let cartes = document.getElementById("conteneur-cartes");

    if (affichage === "cartes") {
        tableau.style.display = "none";
        cartes.style.display = "grid";
    } else {
        tableau.style.display = "block";
        cartes.style.display = "none";
    }
}


let radios = document.querySelectorAll('input[name="affichage"]');

for (let i = 0; i < radios.length; i++) {
    radios[i].addEventListener("change", changerAffichage);
}

const affichageSite = localStorage.getItem("affichage-site");

if (affichageSite === "cartes") {
    const radioCartes = document.querySelector('input[name="affichage"][value="cartes"]');

    if (radioCartes) {
        radioCartes.checked = true;
    }
}

changerAffichage();


