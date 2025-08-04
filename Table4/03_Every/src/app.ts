
//Exemple true
const notes = [12, 15, 14, 13];

const tousAdmis = notes.every(note => note >= 10);

console.log(tousAdmis); //  true → car toutes les notes sont ≥ 10

//Exemple où la condition échoue :

const notess = [12, 9, 14, 13];

const tousAdmiss = notess.every(note => note >= 10);

console.log(tousAdmiss); //  false → car 9 < 10

