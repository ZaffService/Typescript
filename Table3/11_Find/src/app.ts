//Trouver un utilisateur spécifique dans une liste selon un critère (ex: son id).

// Définition du type Utilisateur
type Utilisateur = {
  id: number;
  nom: string;
  actif: boolean;
};

// Liste d'utilisateurs
const utilisateurs: Utilisateur[] = [
  { id: 1, nom: "Ali", actif: true },
  { id: 2, nom: "Fatou", actif: false },
  { id: 3, nom: "Zal", actif: true }
];

// Recherche de l'utilisateur avec id = 2
const utilisateurTrouve = utilisateurs.find(u => u.id === 2);

console.log(utilisateurTrouve);
// Affiche : { id: 2, nom: 'Fatou', actif: false }
