function identity<T>(arg: T): T {
  return arg;
}

const stringResult = identity<string>("hello");    // Type: string
const numberResult = identity<number>(42);         // Type: number
const boolResult = identity(true);                 // Type inféré: boolean

// Fonction générique plus complexe
function getFirstElement<T>(array: T[]): T | undefined {
  return array[0];
}

const firstNumber = getFirstElement([1, 2, 3]);     // Type: number | undefined
const firstString = getFirstElement(["a", "b"]);   // Type: string | undefined

console.log(firstNumber);
console.log(firstString);