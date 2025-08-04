//1. extends avec classe

class Animal {
    nom: string;

    constructor(nom: string) {
        this.nom = nom;
    }

    crier() {
        console.log(`${this.nom} fait du bruit`);
    }
}

class Chien extends Animal {
    aboyer() {
        console.log(`${this.nom} aboie`);
    }
}

const Dof = new Chien("Dof");
Dof.crier(); 


//2. extends avec interface

interface Personne {
    nom: string;
}

interface Etudiant extends Personne {
    niveau: string;
}

const etu: Etudiant = {
    nom: "Aliou",
    niveau: "Licence 3"
};


//3. extends avec types génériques

function afficherNom<T extends { nom: string }>(objet: T) {
    console.log(objet.nom);
}

afficherNom({ nom: "Zafe", age: 23 }); // OK
// afficherNom({ age: 22 }); //  Erreur : nom est requis Ici, T doit obligatoirement avoir une propriété nom.




