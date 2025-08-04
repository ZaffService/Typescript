interface Operation {
  (nombre1 : number, nombre2 : number) : number
}

const addition: Operation = (x, y) => x + y;
const soustraction: Operation = (x, y) => x - y;
const multiplication: Operation = (x, y) => x * y;

console.log(addition(10,5));
console.log(soustraction(10,5));
console.log(multiplication(10,5));
