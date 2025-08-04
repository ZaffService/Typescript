interface Animal {
  nom: string;
  age: number;
}

interface Chien extends Animal {
  race: string;
  aboyer(): void;
}

const monChien: Chien = {
  nom: "Bobbie",
  age: 3,
  race: "Golden Retriever",
  aboyer() {
    console.log("Ouaf !");
  }
};

monChien.aboyer(); // Affiche : Ouaf !
