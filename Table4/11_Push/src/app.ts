const listeCourses: string[] = ['lait', 'pain'];

console.log(`Liste de courses initiale: ${listeCourses}`); 

// Ajouter un élément
const nouvelleLongueur1 = listeCourses.push('œufs');
console.log(`Après push 'œufs': ${listeCourses}, Nouvelle longueur: ${nouvelleLongueur1}`); 

// Ajouter plusieurs éléments
const nouvelleLongueur2 = listeCourses.push('fromage', 'yaourt');
console.log(`Après push 'fromage', 'yaourt': ${listeCourses}, Nouvelle longueur: ${nouvelleLongueur2}`);

// Exemple avec des nombres
const scores: number[] = [10, 20];
console.log(`\nScores initiaux: ${scores}`);
scores.push(30, 40);
console.log(`Scores après push: ${scores}`); 

