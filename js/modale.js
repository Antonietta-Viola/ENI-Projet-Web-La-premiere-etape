
/* Utilisation de l'IA pour `closest('.btn-detail')` et `dataset.position`, car je n'arrivais pas à associer le clic sur « Détail » au profil de chaque apprenant */
document.addEventListener('click', function (event) {
    let detail = event.target.closest('.btn-detail');

    if (detail) {
        fetch('promo.json')
            .then(response => response.json())
            .then(json => afficherModale(json.apprenants[detail.dataset.position]));
    }
});

function afficherModale(apprenant) {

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