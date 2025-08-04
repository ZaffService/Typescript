//Exemple simple (ordre alphabétique) :
let fruits = ["banane", "pomme", "ananas"];
fruits.sort();

console.log(fruits); // ["ananas", "banane", "pomme"]


//Problème avec les nombres :

let notes = [10, 2, 50, 20];
notes.sort();

console.log(notes); // [10, 2, 20, 50]  (mauvais tri)
//Car JavaScript convertit les nombres en chaînes de caractères.


//Solution avec fonction de comparaison :

let notess = [10, 2, 50, 20];
notes.sort((a, b) => a - b); // Tri croissant

console.log(notess); // [2, 10, 20, 50]

notes.sort((a, b) => b - a); // Tri décroissant

console.log(notess); // [50, 20, 10, 2]


 //Exemple avec objets :

const utilisateurs = [
  { nom: "Alice", age: 30 },
  { nom: "Bob", age: 25 },
  { nom: "Charlie", age: 35 },
];

utilisateurs.sort((a, b) => a.age - b.age);

console.log(utilisateurs);

