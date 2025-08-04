//Exemple avec void 

function saluer(nom: string): void {
  console.log("Salut, " + nom);
}

saluer("Zafe"); // Affiche "Salut, Zafé"
// Aucun "return" donc le retour est "void"


function chercherNom(id: number): string | undefined {
  if (id === 1) {
    return "Zafe";
  }
  return undefined; // Retour volontaire de undefined
}

console.log(chercherNom(2)); // Affiche undefined

