// Exemple 1 : tableau simple

const notes = [12, 14, 15, 12, 17, 12, 12, 13, 12, 16, 14 ,12];

const indexDernier12 = notes.lastIndexOf(12);
console.log(indexDernier12); 

//Exemple 2 : avec un index de départ

const notess = [12, 14, 15, 12, 17, 12, 12, 13, 12, 16, 14, 13, 17, 14, 13 ,12];

const indexAvant4 = notess.lastIndexOf(12, 11);
console.log(indexAvant4); 
