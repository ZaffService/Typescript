//Exemple 1 : Somme d’un tableau

const nombres : number[] = [1,2,3,4,5]

const somme = nombres.reduce((acc, val) => acc + val, 0)

console.log(somme);

//Exemple 2 : Créer une seule chaîne de caractères

const mots = ["Bonjour", "à", "tous"];

const phrase = mots.reduce((acc, mot) => acc + " " + mot);

console.log(phrase); // Bonjour à tous


//Exemple 3 : Compter les éléments par catégorie

const fruits = ["pomme", "banane", "pomme", "orange", "banane", "pomme"];

const compteur = fruits.reduce((acc, fruit) => {
  if (acc[fruit]) {
    acc[fruit] += 1; // Si le fruit existe déjà, on incrémente
  } else {
    acc[fruit] = 1; // Sinon on l'ajoute avec une valeur de 1
  }
  return acc;
}, {} as Record<string, number>);

console.log(compteur);
// { pomme: 3, banane: 2, orange: 1 }
