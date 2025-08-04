// Fonction qui calcule la somme d'un nombre variable de nombres

function calculerSomme(...tabNombre: number[]) : number {

    let total = 0

    for (const nombre of tabNombre) {
        total += nombre
    }

    return total;

}


console.log(calculerSomme(1,2,3));

function salutation(nomAnimal : string, ...tabNoms: string[]) {
    if (nomAnimal === "Lapin") {
        console.log("Bravo vous avez deviner le nom de l'animal :", nomAnimal);
    }

    else{
        console.log("Continuer à taper des noms aleatoir.....");
    }
}

console.log(salutation("Lapin", "Chat", "Lion", "Cheval"));