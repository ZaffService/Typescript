
const chiffres = [1, 2, 3, 4, 5];
chiffres.reverse();

console.log(chiffres); // [5, 4, 3, 2, 1]
//reverse() modifie le tableau existant. Si on veut garder le tableau original, on doit le cloner :

const original = [1, 2, 3];
const inversé = [...original].reverse();

console.log(original); // [1, 2, 3]
console.log(inversé);  // [3, 2, 1]

const mot = ["s", "a", "l", "u", "t"];
const motInverse = mot.reverse().join(""); // → "tulas"

console.log(motInverse);
