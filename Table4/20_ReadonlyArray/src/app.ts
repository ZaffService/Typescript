const fruits: ReadonlyArray<string> = ["pomme", "banane", "orange"];

// fruits.push("ananans"); ERREUR : Property 'push' does not exist
// fruits[0] = "ananas";   ERREUR : Cannot assign to '0' because it is a read-only property

console.log(fruits[1]); // "banane"


//Utiliser des méthodes non destructives : map, filter, slice, includes, indexOf, etc. Exemple avec transformation non destructive :

const notes: ReadonlyArray<number> = [10, 15, 18];

const notesPlusDeux = notes.map(n => n + 2); //  Création d’un nouveau tableau
console.log(notesPlusDeux); // [12, 17, 20]
