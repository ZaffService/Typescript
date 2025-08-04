interface Tuteur{
  nom : string
}

interface Etudiant {
  nom : string
  tuteur? : Tuteur
}

const Etudiant1 : Etudiant = {
  nom : "Moustapha",
  tuteur : {
    nom : "Mr Ndiaye"
  }
}

const Etudiant2 : Etudiant = {
  nom : "Abdoulaye"
}


console.log(Etudiant1.nom + " à pour tuteur " + Etudiant1.tuteur?.nom);
console.log(Etudiant2.nom + " à pour tuteur " + Etudiant2.tuteur?.nom);
