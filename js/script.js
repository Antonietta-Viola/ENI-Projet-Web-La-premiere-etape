/* ==========================================================
   PAGE D'ACCUEIL
   ========================================================== */

let apprenants = [];

fetch('./promo.json')
    .then(function(response) {
        return response.json();
    })
    .then(function(json) {
        apprenants = json.apprenants;
        chargerApprenants();
    });


/*Affichage apprenants*/

function chargerApprenants() {
    let tableau = document.getElementById("tableau-apprenants");
    let cartes = document.getElementById("conteneur-cartes");

    for (let i = 0; i < apprenants.length; i++) {
        let apprenant = apprenants[i];

        tableau.innerHTML += '<tr>' +
            '<td>' + apprenant.nom + '</td>' +
            '<td>' + apprenant.prenom + '</td>' +
            '<td>' + apprenant.ville + '</td>' +
            '<td class="detail" data-position="' + i + '">Détail</td>' +'</tr>';
        
        cartes.innerHTML += '<div class="carte">' +
            '<p>Nom : ' + apprenant.nom + '</p>' +
            '<p>Prénom : ' + apprenant.prenom + '</p>' +
            '<p>Ville : ' + apprenant.ville + '</p>' +
            '<button class="detail btn-detail" data-position="' + i + '">Détail</button>' +'</div>';
    }

    // mise en place du clic sur chaque "Détail" (tableau et cartes)
    let details = document.querySelectorAll('.detail');

    for (let i = 0; i < details.length; i++) {
        details[i].addEventListener('click', function() {
            ouvrirmodale(this.dataset.position);
        });
    }
}

/*Fenêtre de détail*/

function ouvrirmodale(position) {
    let apprenant = apprenants[position];

    document.getElementById('nom-modale').innerHTML = '<strong>Nom</strong>: ' + apprenant.nom;

    document.getElementById('prenom-modale').innerHTML = '<strong>Prénom</strong>: ' + apprenant.prenom;

    document.getElementById('ville-modale').innerHTML = '<strong>Ville</strong>: ' + apprenant.ville;

    document.getElementById('espace-anecdote').textContent = apprenant.anecdotes;

    document.getElementById('photo-apprenant').src = apprenant.avatar;

    document.getElementById('bloc-modale').style.display = 'flex';
}

document.getElementById("fermer-modale").addEventListener("click", function() {
document.getElementById("bloc-modale").style.display = "none";

});


/*Choix du format : liste ou cartes*/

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

/* changement affichage en cliquant sur un des deux boutons radio*/
let radios = document.querySelectorAll('input[name="affichage"]');

for (let i = 0; i < radios.length; i++) {
    radios[i].addEventListener("change", changerAffichage);
}


/*Au chargement on reprend le choix des préférences*/

let affichageSite = localStorage.getItem("affichage-site");

if (affichageSite === "cartes") {
    document.querySelector('input[name="affichage"][value="cartes"]').checked = true;
}

changerAffichage();
