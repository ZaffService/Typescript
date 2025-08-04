const notes : { [key : string] : number} = {}

notes["Moustapha"] = 18
notes["Zafe"] = 16

console.warn("key: string → les clés de l’objet seront des chaînes de caractères ");
console.log(notes);

//exemple 2 : 

const etudiant : {[key : string] : string } = {}

etudiant["nom"] = "Abdoulaye"

console.warn("Exemple numero 2");
console.log(etudiant);

//combiner plusieurs types de clés

const data : {[key : string | number ] : string | number} = {}

data["nom"] = "Paul"
data[30] = 10

console.warn("combiner plusieurs types de clés");

console.log(data);

