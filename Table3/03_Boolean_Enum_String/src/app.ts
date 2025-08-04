//1. boolean
console.warn("1. boolean");

let isConnected: boolean = true;

if (isConnected) {
  console.log("Utilisateur connecté");
} else {
  console.log("Utilisateur non connecté");
}


//2. string
console.warn("2. string");


let nom: string = "Zafé";
let message: string = `Bienvenue, ${nom} !`;

console.log(message); // Bienvenue, Zafé !

// enum (énumération)
console.warn(" enum (énumération)");


enum Couleur {
  Rouge,   // 0
  Vert,    // 1
  Bleu     // 2
}

let maCouleur: Couleur = Couleur.Vert;
console.log(maCouleur); // 1

console.error("Exemple avec des valeurs personnalisées (string) :");

enum Direction {
  Haut = "HAUT",
  Bas = "BAS",
  Gauche = "GAUCHE",
  Droite = "DROITE"
}

let maDirection: Direction = Direction.Haut;
console.log(maDirection); // "HAUT"





