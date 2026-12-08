fetch('./promo.json')
.then( response => response.json())
.then( json => chargerApprenants (json.apprenants)
)

function chargerApprenants(tabApprenantsJson) {

    let tableau = document.getElementById("tableau-apprenants");

    tabApprenantsJson.forEach(apprenant => {
        tableau.innerHTML += `
            <tr>
                <td>${apprenant.nom}</td>
                <td>${apprenant.prenom}</td>
                <td>${apprenant.ville}</td>
                <td class="detail"
                data-nom="${apprenant.nom}"
                data-prenom="${apprenant.prenom}"
                data-ville="${apprenant.ville}"
                data-anecdote="${apprenant.anecdotes}">
                Détail
        </td>
            </tr>
        `;
    });

    let details = document.querySelectorAll('.detail');

    details.forEach(detail => {
        detail.addEventListener('click', function() {


        document.getElementById('nom-modal').textContent =
            'Nom : ' + this.dataset.nom;

        document.getElementById('prenom-modal').textContent =
            'Prénom : ' + this.dataset.prenom;

        document.getElementById('ville-modal').textContent =
            'Ville : ' + this.dataset.ville;

        document.getElementById('espace-anecdote').textContent =
            this.dataset.anecdote;

        document.getElementById('bloc-modal').style.display = 'flex';
        
        });
    });

}