// Syntaxe classique vs arrow function
function add1(a: number, b: number): number {
  return a + b;
}

const add2 = (a: number, b: number): number => a + b;

// Arrow functions dans les callbacks
const numbers = [1, 2, 3, 4, 5];

// Plus concise pour les transformations
const doubled = numbers.map(n => n * 2);  // Type inféré: number[]
const filtered = numbers.filter(n => n > 2); // [3, 4, 5]

// Arrow function avec plusieurs lignes
const processUser = (user: { name: string; age: number }) => {
  const greeting = `Hello, ${user.name}!`;
  const isAdult = user.age >= 18;
  return { greeting, isAdult };
};

// Context `this` préservé (utile dans les classes)
class Counter {
  private count = 0;

  increment = () => {
    console.log(this); //  'this' fait toujours référence à l'instance de Counter
    this.count++;
  }

  getCount = () => this.count;
}

const counter = new Counter();
const inc = counter.increment;
inc(); // fonctionne car arrow function a gardé le 'this' de la classe
