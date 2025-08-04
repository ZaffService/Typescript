//Exemple simple de décorateur de classe

function decorateur(constructor:Function) {
    console.log(`Classe ${constructor.name} est crée avec succés`);
    
}

@decorateur
class Utilisateur {
  constructor( public nom : string) {
    console.log(`user ${nom} trouvé`);
  }
}
const p = new Utilisateur ("Moustapha");


// Docrateur de proprieté( un décorateur qui force une propriété à toujours être en majuscules)


//Décorateur de propriété
function EnMajuscule(target: any, nomPropriete: string) {
  let valeur: string;

  Object.defineProperty(target, nomPropriete, {
    get() {
      return valeur;
    },
    set(nouvelleValeur: string) {
      valeur = nouvelleValeur.toUpperCase();
    }
  });
}

//  2. Classe utilisant le décorateu/ ➜ "MOUSTAPHA"r
class Utilisateur1 {
  @EnMajuscule
  nom: string;

  constructor(nom: string) {
    this.nom = nom;
  }
}

const user = new Utilisateur1("moustapha");
console.log(user.nom); 

