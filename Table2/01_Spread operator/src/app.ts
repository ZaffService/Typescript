// Manipulation des tableaux avec spread operator

const Fruits : string[] = ["Banane", "Pomme", "Orange", "Ananas"];
const Legumes : string[] = ["Carotte", "Tomate", "Concombre"];


console.error("Pratiquer le spread operator avec les tableaux");
//Fusionner des tableaux

const FusionFruitsLegumes : string[] = [...Fruits, ...Legumes];
console.warn("Fusionner des tableaux")
console.log(FusionFruitsLegumes);


// Copier un tableau

const fruitsCopie : string[] = [...Fruits];

console.warn(" Le tableau copié");
console.log(fruitsCopie);

// Manipulation des objets avec spread operator


//indexPropreties
type User = {
    [key : string] : string | number
}

const utilisateur : User = { nom : "Moustapha", prenom: "Seck", age : 23};
const details : User = {ville : "Dakar", adresse : "Mbao"}

console.error("Pratiquer le spread operator avec les objets");


//Fusionner des objets

const infoComplet = {...utilisateur, ...details};

console.warn("Fusionner des objets")
console.log(infoComplet);

// Copier un tableau

//1 Copie Superficielle (shallow copy)

console.warn ("Copie Superficielle (shallow copy)");
const obj1 = {nom : "Seck", age: 23};

const obj2 = {...obj1}

obj2.nom = "taf";

console.log(obj1.nom); //Seck
console.log(obj2.nom); // taf

//objet imbriqué 

console.warn("objet imbriqué ");

const imbrique = {
    prenom : "Moustapha",
    adresse : {ville : "Dakar"}
};



const copiee = {...imbrique};

console.log("objet imbriqué ");
console.log(imbrique.adresse);
console.log(copiee.adresse);


//Copie Profonde (deep copy)

const objj = structuredClone(imbrique);

objj.adresse.ville = "Thies";

console.warn("objet avec structuredClone ");
console.log(imbrique.adresse);
console.log(objj.adresse);


const obt = JSON.parse(JSON.stringify(imbrique));

obt.adresse.ville = "Louga";

console.warn("objet avec json ");
console.log(imbrique.adresse);
console.log(obt.adresse);


















