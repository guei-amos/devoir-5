"use strict";
class Voiture {
    marque;
    modele;
    annee;
    constructor(marque, modele, annee) {
        this.marque = marque;
        this.modele = modele;
        this.annee = annee;
    }
    start() {
        console.log("Moteur de voiture voulu");
    }
}
const maVoiture = new Voiture("Toyota", "Corolla", 2022);
maVoiture.start();
