// Définir un type personnalisé pour un étudiant
type Etudiant = {
  nom: string;
  age: number;
  moyenne: number;
  mention?: string; // optionnel
};

// Déclarer un tableau d'étudiants
let etudiants: Etudiant[] = [
  { nom: "Zafe", age: 21, moyenne: 16 },
  { nom: "Fatou", age: 20, moyenne: 12 },
  { nom: "Issa", age: 22, moyenne: 8 },
];

// Ajouter un nouvel étudiant
etudiants.push({ nom: "Laye", age: 23, moyenne: 18 });

// Afficher tous les étudiants avec mention si moyenne >= 14
etudiants.forEach((etudiant) => {
  if (etudiant.moyenne >= 14) {
    etudiant.mention = "Bien";
  } else if (etudiant.moyenne >= 10) {
    etudiant.mention = "Passable";
  } else {
    etudiant.mention = "Ajourné";
  }

  console.log(`${etudiant.nom}, ${etudiant.age} ans, Moyenne: ${etudiant.moyenne}, Mention: ${etudiant.mention}`);
});

// Filtrer les étudiants admis
const admis = etudiants.filter((e) => e.moyenne >= 10);
console.log("\n Étudiants admis :", admis);

// Trouver un étudiant précis
const recherche = etudiants.find((e) => e.nom === "Fatou");
console.log("\n Étudiant recherché :", recherche);
