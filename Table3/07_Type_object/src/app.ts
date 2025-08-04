// Déclaration d'une variable de type 'object'
let maValeur: object;

maValeur = { nom: 'Alice' }; // Objet
maValeur = [1, 2, 3];       // Tableau
maValeur = () => console.log('Fonction'); // Fonction
maValeur = new Date();      // Instance de classe



// Fonction acceptant un 'object'
function traiterObjet(obj: object): void {
  console.log(`Type de l'argument: ${typeof obj}`);
 
}

traiterObjet({ a: 1, b: 2 });
