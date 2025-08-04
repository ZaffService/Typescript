// Définition de plusieurs types avec une propriété commune : "type"
interface Chat {
  type: "chat";
  miaulement: () => void;
}

interface Chien {
  type: "chien";
  aboiement: () => void;
}

type Animal = Chat | Chien;

// Fonction qui utilise la propriété "type" pour savoir quel animal c’est
function faireDuBruit(animal: Animal) {
  if (animal.type === "chat") {
    animal.miaulement(); //  TypeScript sait que c’est un Chat
  } else if (animal.type === "chien") {
    animal.aboiement(); // TypeScript sait que c’est un Chien
  }
}
