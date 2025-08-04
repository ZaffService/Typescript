// Déclaration de tableau en lecture seule
const readonlyNumbers: readonly number[] = [1, 2, 3, 4, 5];
const readonlyStrings: ReadonlyArray<string> = ["a", "b", "c"];

// Opérations autorisées (lecture)
console.log(readonlyNumbers[0]);        // 1
console.log(readonlyNumbers.length);    // 5
const doubled = readonlyNumbers.map(x => x * 2); // Crée un nouveau tableau

// Opérations interdites (modification)
// readonlyNumbers.push(6);             //  Erreur
// readonlyNumbers[0] = 10;             //  Erreur
// readonlyNumbers.sort();              //  Erreur

function processItems(items: readonly string[]) {
  // La fonction garantit qu'elle ne modifiera pas le tableau
  return items.filter(item => item.length > 2);
}