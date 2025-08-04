function lancerErreur(message: string): never {
    throw new Error(message);
    // Cette ligne n'est jamais atteinte
    console.log("Je ne s'exécute jamais");
}

// Fonction avec boucle infinie (ne retourne jamais)
function boucleInfinie(): never {
    while (true) {
        console.log("Je tourne à l'infini...");
    }
    // Cette ligne n'est jamais atteinte

    console.log("Je ne s'exécute jamais");

}

