
function logger(message:string) {
    return function (constructor:Function) {
        console.log(message + constructor.name);
    }
}


@logger("Je décore la classe: ")
class decorateur1 {
  constructor() {
    console.log("ya bax");
  }
}


@logger("Je décore la classe: ")
class decorateur2 {
  constructor() {
    console.log("ya bien");
  }
}


//Un exemple concret

//Exemple Vérifier les permissions d’un utilisateur

//1. Décorateur de méthode avec factory

console.error("Décorateur de méthode avec factory");

function verifierPermissions(role: string) {
  return function (constructor: Function) {
    switch (role) {
      case "admin":
        console.log(`[ADMIN] Accès total accordé à ${constructor.name}`);
        break;
      case "moderator":
        console.log(`[MODÉRATEUR] Accès limité accordé à ${constructor.name}`);
        break;
      case "user":
        console.log(`[UTILISATEUR] Accès restreint accordé à ${constructor.name}`);
        break;
      case "guest":
        console.log(`[INVITÉ] Aucun accès spécial pour ${constructor.name}`);
        break;
      default:
        console.log(`[INCONNU] Rôle non reconnu pour ${constructor.name}`);
    }
  };
}

// Classe Admin
@verifierPermissions("admin")
class TableauDeBordAdmin {
  constructor() {
    console.log("Initialisation du tableau de bord Admin pour tous controlé");
  }
}

// Classe Modérateur
@verifierPermissions("moderator")
class ModérationCommentaires {
  constructor() {
    console.log("Initialisation de l’espace de modération");
  }
}

// Classe Utilisateur
@verifierPermissions("user")
class EspacePersonnel {
  constructor() {
    console.log("Initialisation de l’espace personnel de l’utilisateur");
  }
}

// Classe Invité
@verifierPermissions("guest")
class PageAccueil {
  constructor() {
    console.log("Chargement de la page d’accueil publique");
  }
}



//2. Décorateur de méthode avec factory

console.error("Décorateur de méthode avec factory");

//Je crée une fonction appelée autoriserRole qui prend une liste de rôles autorisés (comme ['admin', 'moderator'])
function autoriserRole(roles: string[]) {
//Cette fonction me retourne un décorateur de méthode target : la classe qui contient la méthode ,propertyKey : le nom de la méthode (ex: 'supprimerUtilisateur'),descriptor : les détails de la méthode (sa fonction originale)"
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {

//e sauvegarde la méthode originale avant de la modifier
    const originalMethod = descriptor.value;
//Je remplace la méthode originale par une nouvelle fonction qui va d'abord vérifier les droits
// Je récupère le rôle (premier argument passé à la méthode)
// Je vérifie si ce rôle est dans ma liste des rôles autorisés
// Si OUI : j'affiche un message de succes et j'exécute la vraie méthode
// Si NON : j'affiche un message d'erreur  et je bloque"
    descriptor.value = function (...args: any[]) {
      const role = args[0]; // On suppose que le rôle est passé en premier argument
      if (roles.includes(role)) {
        console.log(`${role} a accès à ${propertyKey}`);
        return originalMethod.apply(this, args);
      } else {
        console.log(`${role} n'a pas accès à ${propertyKey}`);
      }
    };
  };
}

// "J'applique cette protection à ma méthode supprimerUtilisateur. Seuls les 'admin' et 'moderator' peuvent l'utiliser"

class GestionSysteme {
  @autoriserRole(["admin", "moderator"])
  supprimerUtilisateur(role: string, id: number) {
    console.log(`Utilisateur ${id} supprimé`);
  }
}

const gestion = new GestionSysteme();
gestion.supprimerUtilisateur("user", 42);      // Refusé
gestion.supprimerUtilisateur("admin", 42);     // Autorisé


//3. Décorateur de propriété avec factory

console.warn(' Décorateur de propriété avec factory');


//Je crée une fonction appelée lectureSeulePour qui prend un rôle en paramètre. Ce rôle détermine qui peut modifier la propriété
function lectureSeulePour(role: string) {

//Cette fonction me retourne un décorateur de propriété qui reçoit :target : la classe qui contient la propriété propertyKey : le nom de la propriété (ex: 'solde')"
  return function (target: any, propertyKey: string) {
//e sauvegarde la valeur initiale de la propriété dans une variable privée
    let valeur = target[propertyKey];
//Je crée une fonction de lecture qui :Affiche un message informatif Retourne la valeur sauvegardée
    const getter = () => {
      console.log(`[INFO] Lecture de ${propertyKey} par ${role}`);
      return valeur;
    };

//Je crée une fonction d'écriture qui :Vérifie si le rôle est 'admin' Si OUI : autorise la modification et met à jour la valeur Si NON : refuse et affiche un message de refus"

    const setter = (nouvelleValeur: any) => {
      if (role === "admin") {
        console.log(`[MODIF] ${propertyKey} modifié`);
        valeur = nouvelleValeur;
      } else {
        console.log(`[REFUS] ${role} ne peut pas modifier ${propertyKey}`);
      }
    };
//e remplace la propriété normale par une propriété 'intelligente' qui utilise mes fonctions de lecture et d'écriture personnalisées

    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      configurable: true,
      enumerable: true,
    });
  };
}

//"J'applique cette protection à ma propriété solde. Le rôle est défini comme 'user', donc seuls les 'admin' pourront la modifier"

class CompteBancaire {
  @lectureSeulePour("user")
  solde: number = 1000;
}

const compte = new CompteBancaire();

console.log(compte.solde); // [INFO] Lecture...
compte.solde = 2000;       // [REFUS] user ne peut pas modifier...

