// 1. COPIE SUPERFICIELLE (SHALLOW COPY)

// Méthode 1: Spread operator (...)

const original : {nom : string, age : number, ville : string } = {nom : "Moustapha", age : 23, ville : "Dakar"}

const copie = {...original};

copie.ville = "Louga";

console.warn("Apres modification de la copie avec spread operator");
console.log(copie);
console.log(original);

// Méthode 2: Object.assign()

const copie1 = Object.assign({}, original)

copie1.age = 20;

console.warn("Apres modification de la copie avec Object.assign");
console.log(copie1);
console.log(original);

//2. PROBLÈME AVEC LES OBJETS IMBRIQUÉS

const personne = {
    nom : "Moustapha",
    age : 23,
    adresse : {
        ville : "Dakar",
        codePostal : "12000"
    }
}

// Copie superficielle avec objets imbriqués

const personneCopie = {...personne};

personneCopie.adresse.ville = "Thies"

console.warn("Apres modification de la copie avec un objet imbriqué");
console.log(personne);
console.log(personneCopie);

//// 3. COPIE PROFONDE (DEEP COPY)

const personneOriginal = {
    nom : "Moustapha",
    age : 23,
    adresse : {
        ville : "Dakar",
        codePostal : "12000"
    }
}

const copiePersonneOriginal = structuredClone(personneOriginal);

copiePersonneOriginal.adresse.ville = "Matam"

console.warn("L'original reste inchangée");
console.log(personneOriginal);
console.warn("La copie change");
console.log(copiePersonneOriginal);








