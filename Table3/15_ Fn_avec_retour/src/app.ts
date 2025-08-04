function calculerMoyenne(note1: number, note2: number, note3: number): number {
  const moyenne = (note1 + note2 + note3) / 3;
  return moyenne;
}

// Utilisation
const moyenneFatou = calculerMoyenne(12, 14, 10);
console.log("La moyenne de Fatou est :", moyenneFatou); // La moyenne de Fatou est : 12
