//Exemple 1

let user: [string, number];

user = ["Zafe", 23]; //  OK
// user = [23, "Zafe"]; //  Erreur : l'ordre et les types ne correspondent pas

console.log(user);

// Exemple plus concret (ex : coordonnées)

type Point2D = [number , number]

const pointA : Point2D = [10, 23]

console.log(pointA);

//Tuple avec plus d’éléments

type Article = [string, number, boolean];

const article1: Article = ["Chaussures", 39.99, true];

console.log(article1);

//Accès aux éléments d’un tuple

const produit : [number, string] = [400000, "Ordinateur"]

const prix = produit[0]
const nomProduit = produit[1]

console.log(prix, nomProduit);

//Une fonction qui retournes des valeurs de type different

function infoUtilisateur() : [string, number] {

  return ["Moustapha", 23]
  
}

const [nom , age] = infoUtilisateur()

console.log(nom, age);