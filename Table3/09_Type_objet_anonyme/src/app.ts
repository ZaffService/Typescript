//Exemple simple 

const utilisateur: { nom: string; age: number } = {  // Ici, { nom: string; age: number } est un type objet anonyme.
  nom: "Zafe",
  age: 23
};

console.log(utilisateur);
//Exemple dans une fonction

function afficherUtilisateur(user: { nom: string; actif: boolean }) {
  console.log(`${user.nom} est ${user.actif ? "actif" : "inactif"}`);
}

console.log(afficherUtilisateur({ nom: "Awa", actif: true }));

