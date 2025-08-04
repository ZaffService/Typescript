// Surcharge de fonction 

console.error("Surcharge de fonction ");

// Signature 1: Ajoute deux nombres
function ajouter(a: number, b: number): number;
// Signature 2: Concatène deux chaînes
function ajouter(a: string, b: string): string;
// Signature 3: Ajoute un nombre et une chaîne (concaténation)
function ajouter(a: number, b: string): string;

// Implémentation de la fonction (doit être compatible avec toutes les signatures)
function ajouter(a: any, b: any): any {
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  if (typeof a === 'string' && typeof b === 'string') {
    return a + b;
  }
  if (typeof a === 'number' && typeof b === 'string') {
    return a.toString() + b;
  }
  throw new Error("Types d'arguments non supportés.");
}

console.log(ajouter(5, 3));       // 8 (utilise la signature 1)
console.log(ajouter('Hello', ' World')); // Hello World (utilise la signature 2)
console.log(ajouter(123, 'abc')); // 123abc (utilise la signature 3)

// Surcharge de méthode dans une classe

console.error('Surcharge de méthode dans une classe');
class Calculatrice {
  // Signature 1
  calculer(a: number, b: number): number;
  // Signature 2
  calculer(a: string, b: string): string;

  // Implémentation de la méthode
  calculer(a: any, b: any): any {
    if (typeof a === 'number' && typeof b === 'number') {
      return a + b;
    }
    if (typeof a === 'string' && typeof b === 'string') {
      return a + b;
    }
    throw new Error('Types d\'arguments non supportés.');
  }
}

const calc = new Calculatrice();
console.log(calc.calculer(10, 20)); // 30
console.log(calc.calculer('Type', 'Script')); // TypeScript