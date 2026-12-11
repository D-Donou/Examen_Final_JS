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
        "<p>Prix : " + jeu.prix +"€ → "+ calculerReduction(jeu.prix) + "€</p>"+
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
            afficherJeux(boutique.afficherJeux())
        });
    });
}


// Afficher les cards
afficherJeux(boutique.afficherJeux())


// Récupération des données du formulaire

const formulaire = document.querySelector(".formulaire");

formulaire.addEventListener("submit", (event)=>{
    event.preventDefault();
    const nom = document.getElementById("nom").value;
    const prix = Number(document.getElementById("prix").value);
    const categorie = document.getElementById("categorie").value;
    
    if(boutique.afficherJeux().find(jeu => jeu.nom == nom)){
        alert("Le jeu existe déjà")
    }else{
        let jeu = new Jeu(nom, prix, categorie);
    boutique.ajouterJeu(jeu);
    }
    afficherJeux(boutique.afficherJeux())
})


// Filtre jeux cher

const btnAfficherJeuCher= document.getElementById("filtreJeuCher")
btnAfficherJeuCher.onclick = function(){
    const jeuxCher = boutique.afficherJeux().filter(jeu => jeu.prix > 60);
    afficherJeux(jeuxCher)
}


// Afficher les jeux dont le prix est supérieur à 60 €

const borderCard = document.querySelectorAll(".carte-jeu");
borderCard.forEach( (carte,index) => {
    const jeu = boutique.afficherJeux()[index]
    if(jeu.prix> 60){
        carte.classList.add("jeuCher");
    }
})


// Filtre par genre
const selectFiltreCategorie = document.getElementById("filtreCategorie")
selectFiltreCategorie.addEventListener("change", ()=>{
    const categorie = selectFiltreCategorie.value;
    const filtreParCategorie = boutique.afficherJeux().filter(jeu => jeu.categorie === categorie)
    afficherJeux(filtreParCategorie)
})


// Filtre par titre
const champRecherche = document.getElementById("recherche");
champRecherche.addEventListener("input", () => {
    const texte = champRecherche.value.toLowerCase();
    const resultat = boutique.afficherJeux().filter(jeu => jeu.nom.toLowerCase().includes(texte));
    afficherJeux(resultat);
})


// Filtre croissant
const btnFiltreCroissant = document.getElementById("prixCroissant");
btnFiltreCroissant.onclick =function(){
    console.log("clic");
    const jeuPrix = afficherJeux().forEach(jeu => {
        jeu.prix
    });
    console.log(jeuPrix);
    
    const jeuCroissant = boutique.afficherJeux().sort(function(a, b){return a - b})
    console.log(jeuCroissant);
    
    // const jeu = boutique.afficherJeux()[index]
    // afficherJeux(jeuCroissant)
}



