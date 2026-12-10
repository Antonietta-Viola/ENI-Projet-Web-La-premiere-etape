
/*Import carte comme par instructions présentes sur le site Leaflet/*/
import { LeafletMap, TileLayer, Marker } from 'leaflet';

/*j'ai modifié les coordonnées indiquées dans Leaflet pour la ville car la carte pointait sur Londres et c'était peu pratique*/
const carte = new LeafletMap('map').setView([48.8566, 2.3522], 13);


new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 6,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(carte);

/*Récupération du fichier json et appel de la fonction ajouterPoints*/
fetch('../promo.json')
    .then(response => response.json())
    .then(json => ajouterPoints(json.apprenants));

/*Utilisation de l'IA pour la partie qui consiste à insérer un pop-up sur la carte avec nom, prénom et ville apprénant*/
function ajouterPoints(apprenants) {
    for (let i = 0; i < apprenants.length; i++) {
        let apprenant = apprenants[i];

        let latitude = Number(apprenant.coordonnees.latitude);
        let longitude = Number(apprenant.coordonnees.longitude);

        let texte = apprenant.prenom + ' ' + apprenant.nom  + ' - ' +  apprenant.ville;

        new Marker([latitude, longitude]).bindPopup(texte).addTo(carte);
    }
}