// Type Adresse
type Adresse = {
  rue: string;
  ville: string;
  pays: string;
};

// Type Utilisateur avec un objet Adresse imbriqué
type Utilisateur = {
  nom: string;
  age: number;
  adresse: Adresse; // objet imbriqué
};

// Exemple de variable conforme à ce type
const utilisateur: Utilisateur = {
  nom: "Zafe",
  age: 23,
  adresse: {
    rue: "Avenue Blaise Diagne",
    ville: "Dakar",
    pays: "Sénégal"
  }
};

console.log(utilisateur.adresse.ville); 
