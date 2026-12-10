let apprenants = [];

fetch('../promo.json')
    .then(response => response.json())
    .then(json => {
        apprenants = json.apprenants;
        afficherApprenants();

    });


function afficherApprenants() {

    let tableau = document.getElementById("tableau-apprenants");
    let cartes = document.getElementById("conteneur-cartes");

    if (!tableau || !cartes) {
        return;
    }

    for (let i = 0; i < apprenants.length; i++) {

        let apprenant = apprenants[i];

        tableau.innerHTML += '<tr>' +
            '<td>' + apprenant.nom + '</td>' +
            '<td>' + apprenant.prenom + '</td>' +
            '<td>' + apprenant.ville + '</td>' +
            '<td class="detail" data-position="' + i + '">Détail</td>' +
            '</tr>';

        cartes.innerHTML += '<div class="carte">' +
            '<p><strong>Nom</strong> : ' + apprenant.nom + '</p>' +
            '<p><strong>Prénom</strong> : ' + apprenant.prenom + '</p>' +
            '<p><strong>Ville</strong> : ' + apprenant.ville + '</p>' +
            '<button class="detail btn-detail" data-position="' + i + '">Détail</button>' +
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
    const inputCartes = document.querySelector('input[name="affichage"][value="cartes"]');
    if (inputCartes) {
        inputCartes.checked = true;
    }
}

changerAffichage();

/* ================
  MODALE
   ================ */
    let details = document.querySelectorAll('.detail');

document.addEventListener('click', function (event) {
    let detail = event.target.closest('.detail');

    if (detail) {
        structureModale(detail.dataset.position);
    }
});

function structureModale(position) {
    let apprenant = apprenants[position];

    document.getElementById('nom-modale').innerHTML = '<strong>Nom</strong>: ' + apprenant.nom;

    document.getElementById('prenom-modale').innerHTML = '<strong>Prénom</strong>: ' + apprenant.prenom;

    document.getElementById('ville-modale').innerHTML = '<strong>Ville</strong>: ' + apprenant.ville;

    document.getElementById('espace-anecdote').textContent = apprenant.anecdotes;

    document.getElementById('photo-apprenant').src = apprenant.avatar;

    document.getElementById('bloc-modale').style.display = 'flex';
}

let boutonFermer = document.getElementById("fermer-modale");

if (boutonFermer) {

    boutonFermer.addEventListener("click", function () {

        document.getElementById("bloc-modale").style.display = "none";

    });

}


