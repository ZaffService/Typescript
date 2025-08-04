//Exemple 1 : Supprimer des éléments

console.warn("Exemple 1 : Supprimer des éléments");
const fruits = ["pomme", "banane", "orange", "mangue"];
fruits.splice(1, 2); //Commence à l’index 1 ("banane") Supprime 2 éléments → "banane", "orange"
console.log(fruits);

//Exemple 2 : Ajouter des éléments

console.warn('Exemple 2 : Ajouter des éléments');
//À l’index 1, ne supprime rien (0) Insère "papaye" et "ananas"

fruits.splice(1,0, "papaye", "ananas")

console.log(fruits);


//Exemple 3 : Remplacer des éléments

console.warn("Exemple 3 : Remplacer des éléments");

//Supprime "banane" Et la remplace par "fraise"

fruits.splice(1,1, "fraise")

console.log(fruits);


// Exemple avec index négatif

console.warn("Exemple avec index négatif");

//-2 → commence à "c" Supprime "c" Remplace par "X"

const lettres = ["a", "b", "c", "d"];

lettres.splice(-2, 1, "X")
console.log(lettres);




