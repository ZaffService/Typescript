// Exemple 1

const nom : string | undefined = undefined;

const user = nom ?? "Moustapha";

console.log(user);

// Exemple avec une chaîne vide

const prenom = ""


const utilisateur = prenom ?? "Inconnu" // Il prends "" car il le considere comme vrai valeur (0, "", false)

console.log(utilisateur);