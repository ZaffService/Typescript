interface CarteIdentite {
 readonly numero : number
 nomProprietaire : string

}

const proprietaire : CarteIdentite = {
  numero : 12344567888,
  nomProprietaire : "Moustapha"

}


console.log(proprietaire.nomProprietaire = "Ousmane"); // On peut changer le nom car c'est pas en readOnly
// console.log(proprietaire.numero = 334456666); // On ne peut pas changer le numero car c'est  en readOnly


