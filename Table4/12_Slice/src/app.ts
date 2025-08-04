//Exemple avec un tableau

const fruits = ["pomme", "banane", "orange", "kiwi"];

const partie = fruits.slice(1, 3);

console.log(partie);      // ["banane", "orange"]
console.log(fruits);      // ["pomme", "banane", "orange", "kiwi"] ← intact

// Exemple avec un seul argument

const nombres = [0, 1, 2, 3, 4];

const dernier = nombres.slice(3); // à partir de l'index 3 jusqu'à la fin

console.log(dernier); // [3, 4]

//Exemple avec des index négatifs
const lettres = ["a", "b", "c", "d"];

console.log(lettres.slice(-2)); // ["c", "d"]
console.log(lettres.slice(1, -1)); // ["b", "c"]

