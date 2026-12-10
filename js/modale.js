let details = document.querySelectorAll('.detail');

/*utilisation de l'IA pour le if detail */
document.addEventListener('click', function (event) {
    let detail = event.target.closest('.btn-detail');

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