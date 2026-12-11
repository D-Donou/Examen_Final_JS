export class Jeu {
    constructor(nom, prix, categorie){
        this.nom = nom;
        this.prix = prix;
        this.categorie = categorie;
    }
    afficher(){
        return("Nom = " + this.nom + " - Prix : " + this.prix + " - Catégorie : "+this.categorie);
    }
}

