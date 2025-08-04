//1. Destructuration avec les Tableaux

const fruits : string[] = ["Mangue", "Pomme", "Orange"]

const [f1, f2, f3] = fruits

console.log(f1);
console.log(f2);
console.log(f3);

//Ignorer des éléments :

const nombre : number[] = [12,43,76]

const [,,n3] = nombre

console.log(n3);

//Avec rest ... 

const [premier, ...autres] :[number, ...number[]] = [12, 32, 65, 22, 67]


console.log(premier);
console.log(autres);

//2. Destructuration avec les Objets

const obj = {
    nom : "Seck",
    prenom : "Moustapha",
    age : 23
}

const {nom, prenom, age} = obj

console.log(nom);
console.log(prenom);
console.log(age);

//Destructuration imbriquée (objet dans objet) :

const etudiant = {
  nom1: "Astou",
  adresse: {
    ville: "Saint-Louis",
    pays: "Sénégal"
  }
};

const {
  nom1,
  adresse: { ville, pays }
} = etudiant;

console.log(nom1);   // Astou
console.log(ville); // Saint-Louis
console.log(pays);  // Sénégal


// ignorer des valeurs avec les objet

const obj2 = {a : 10, b : 43, c : 12}

const {c : nbr3} = obj2
console.log(nbr3);

