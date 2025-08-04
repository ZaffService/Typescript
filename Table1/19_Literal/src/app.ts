//Un type littéral permet de restreindre une variable à une valeur précise (ou un groupe de valeurs précises), plutôt qu'à un type large comme string ou number.

//Exemple 
let direction: "gauche" | "droite";

direction = "gauche";  // OK
// direction = "haut";    //  Erreur : "haut" n’est pas autorisé

// Un exmple un peu plus concret

console.warn("Un exmple un peu plus concret");

type Action = "jouer" | "pause" | "stop";

function controlLecteur(action: Action) {
  if (action === "jouer") {
    console.log("Lecture lancée");
  } else if (action === "pause") {
    console.log("Lecture en pause");
  } else if (action === "stop") {
    console.log("Lecture arrêtée");
  }
}

//  Cas valides
controlLecteur("jouer");
controlLecteur("pause");
controlLecteur("stop");

