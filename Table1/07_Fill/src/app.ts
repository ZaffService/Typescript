// 1. Remplir tout le tableau
const nombres: number[] = [1, 2, 3, 4, 5];
nombres.fill(0);
console.log(nombres); // [0, 0, 0, 0, 0]

const fruits: string[] = ['pomme', 'banane', 'orange'];
fruits.fill('Ananas');
console.log(fruits); // ['Ananas', 'Ananas', 'Ananas']

// 2. Remplir une partie du tableau (avec index de début et de fin)
const donnees: number[] = [10, 20, 30, 40, 50, 60];
// Remplir à partir de l'index 2 (inclus) jusqu'à l'index 4 (exclus)
donnees.fill(99, 2, 4);
console.log(donnees); // [10, 20, 99, 99, 50, 60]

// Remplir à partir de l'index 1 jusqu'à la fin
const lettres: string[] = ['a', 'b', 'c', 'd', 'e'];
lettres.fill('X', 1);
console.log(lettres); // ['a', 'X', 'X', 'X', 'X']

// 3. Créer un tableau et le remplir
const tableauDeZeros = new Array(5).fill(0);
console.log(tableauDeZeros); // [0, 0, 0, 0, 0]
