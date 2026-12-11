export default class Boutique{
    constructor(){
        this.jeux = [];
    }
    
    ajouterJeu(jeu){
        this.jeux.push(jeu)
    }

    supprimerJeu(index){
        this.jeux.splice(index, 1)
    }

    afficherJeu() {
        return this.jeux
    }

    nombreJeu() {
        return this.jeux.length
    }
}