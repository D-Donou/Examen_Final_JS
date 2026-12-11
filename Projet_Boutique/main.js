import {Boutique} from "./js/classes/Boutique.js";
import { Jeu } from "./js/classes/Jeu.js";
import { jeux } from "./js/data/jeux.js";
import {calculerReduction, verifierPrix} from "./js/fonctions/fonctions.js"

const boutique = new Boutique();
jeux.forEach(jeu => {
    let nouveauJeu = new Jeu(jeu.nom, jeu.prix, jeu.categorie)
    boutique.ajouterJeu(nouveauJeu)
})


//  Création des cards

const liste = document.getElementById("liste-jeux");

function afficherJeux(listeJeu){
    liste.innerHTML = "";
    listeJeu.forEach((jeu) => {
        liste.innerHTML += "<div class='carte-jeu'>" +
        "<h2>" + jeu.nom + "</h2>" +
        "<p>Prix : " + jeu.prix +"€</p>"+
        "<p>Genre : " + jeu.categorie + "</p>" +
        "<p>" + verifierPrix(jeu.prix) + "</p>" +
        "<button class='supprimer'>Supprimer</button>" +
        "</div>";
    });

    // Compteur de films
    const compteur = document.getElementById("chiffre");
    compteur.textContent = boutique.nombreJeux();

    // Bouton Supprimer
    const btnSupprimer = document.querySelectorAll(".supprimer");
    btnSupprimer.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            boutique.supprimerJeu(index)
            afficherListe(boutique.afficherJeux())
        });
    });
}

// Afficher les cards
afficherJeux(boutique.afficherJeux())


