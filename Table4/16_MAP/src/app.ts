//Exemple 1 – Doubler les nombres :
const nombres = [1, 2, 3];

const double :number[] = nombres.map((nombre) => nombre *2)

console.log(double);

//Exemple 2 – Transformer des objets :

const users = [
  { nom: "Ali", age: 22 },
  { nom: "Fatou", age: 19 }
];

const noms = users.map(user => user.nom);

console.log(noms); 
// ["Ali", "Fatou"]