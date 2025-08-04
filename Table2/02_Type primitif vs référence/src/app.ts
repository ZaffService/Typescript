// Exemple avec les types primitifs

let a : number = 30

let b : number = a

b = 20

console.warn("La modification de b n'affecte pas a");
console.log(a);
console.log(b);

// Exemple avec les types de référence (objets)

let obj1 : {nom : string} = {nom : "Moustapha"}
let obj2 : {nom : string} = obj1; // obj2 reçoit la RÉFÉRENCE (l'adresse) de obj1

obj2.nom = "Zafe"

console.warn("Le fait de modifier obj2.nom affecte AUSSI obj1.nom car ils pointent vers le même objet");
console.log(obj1);
console.log(obj2);








