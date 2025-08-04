//Déclaration d’un Map

const notes = new Map<string, number>(); 

//Les clés sont des chaînes de caractères (string).
// Les valeurs sont des nombres (number).

//Ajouter des éléments
notes.set("Maths", 18)
notes.set("Anglais", 16)

console.log(notes);
console.log(notes.size);
//Lire une valeur
console.log(notes.get("Maths"));

// Tester l’existence d’une clé
console.log(notes.has("Maths"));

// Parcourir un Map avec for of

for (const [matiere, note] of notes) {

  console.log(`${matiere} : ${note}`);

}

notes.forEach((note, matiere) => {
  console.log(`Note ${matiere} : ${note}`);
});


notes.delete("Maths")

console.log("Apres suppression", notes.size);