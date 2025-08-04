// Exemple 1 : Attribut optionnel

console.warn("Exemple 1 : Attribut optionnel");

interface Utilisateur {
  nom: string;
  age?: number; // optionnel
}

const u1: Utilisateur = { nom: "Zafe" }; // OK
const u2: Utilisateur = { nom: "tafa", age: 25 }; //  OK

console.log(u1);
console.log(u2);

// Exemple 2 : Méthode optionnelle

console.warn(" Exemple 2 : Méthode optionnelle");

interface Logger {
  log(message: string): void;
  debug?(info: string): void; // méthode optionnelle
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log("Log:", message);
  }

  // debug n'est pas obligée ici
}

const result = new ConsoleLogger()

console.log(result.log("utilisateur connecté"));

