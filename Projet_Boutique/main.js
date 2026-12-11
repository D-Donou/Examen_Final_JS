import Boutique from "./js/classes/Boutique.js";
import { Jeu } from "./js/classes/Jeu.js";
import { jeux } from "./js/data/jeux.js";
import {calculerReduction, verifierPrix} from "./js/fonctions/fonctions.js"

const boutique = new Boutique();
jeux.forEach(jeu => {
    let nouveauJeu = new Jeu (jeu.nom, jeu.prix, jeu.categorie)
    Boutique.ajouterJeu(nouveauJeu)
})

const liste = document.getElementById("liste-jeux");

function afficherListe(listeFilm){
    liste.innerHTML = "";
    listeFilm.forEach((film) => {
        liste.innerHTML += "<div class='carte-film'>" +
        "<h2>" + film.titre + "</h2>" +
        "<p>Duree : " + film.duree + " min</p>"+
        "<p>Prix : " + film.prix +"€ → "+ calculerPromo(film.prix) + "€</p>"+
        "<p>Genre : " + film.genre + "</p>" +
        "<p class='badge'>" + verifierDuree(film.duree) + "</p>" +
        "<button class='supprimer'>Supprimer</button>" +
        "</div>"; 
    });

    // Compteur de films
    const compteur = document.getElementById("chiffre");
    compteur.textContent = cinema.nombreFilms();

    // Bouton Supprimer
    const btnSupprimer = document.querySelectorAll(".supprimer");
    btnSupprimer.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            cinema.supprimerFilm(index)
            afficherListe(cinema.afficherFilms())
        });
    });
}
