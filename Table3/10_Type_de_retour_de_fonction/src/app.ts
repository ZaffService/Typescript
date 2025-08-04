// Fonction qui calcule le total d'une commande
function calculerTotal(prix: number, quantite: number): number {
  return prix * quantite; // ← Retourne un nombre
}

// Fonction qui génère un message de confirmation
function confirmationCommande(nomClient: string): string {
  return `Merci pour votre achat, ${nomClient} !`; // ← Retourne une chaîne
}

// Fonction qui affiche un message mais ne retourne rien
function afficherMessage(message: string): void {
  console.log("Message : " + message); // ← Pas de return
}

// Fonction qui stoppe tout si erreur (ne retourne jamais)
function arreterCommande(): never {
  throw new Error("Commande annulée pour cause d'erreur critique.");
}
