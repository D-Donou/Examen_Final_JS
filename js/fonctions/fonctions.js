export function calculerReduction(prix){
    if(prix > 60){
        prix -= prix * 0.1;
    }
    return prix
}

export function verifierPrix(prix){
    if(prix > 70){
        return "Jeu cher";
    }else{
        return "Prix correct";
    }
};