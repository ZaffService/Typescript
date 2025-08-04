// le Constructor

console.warn("Le constructeur");

class Personne {
    nom : string

    constructor(nom : string){
        this.nom = nom
    }
}

const personne1 = new Personne("Moustapha")

console.log(personne1.nom);

// Une methode

console.warn("Une methode");

class Person {
    name : string

    constructor(name : string){
        this.name = name
    }

    salutation(){
        console.log(`Salut ${this.name} bienvenue`);
    }
}

const person1 = new Person('Fatou');

person1.salutation();

// Le this

console.warn("Le this");

class Rectangle {
    largeur : number
    longueur : number
    constructor(largeur : number, longueur : number){
        this.largeur = largeur
        this.longueur = longueur
    }

    calculSurface() : number{
        return this.largeur * this.longueur
    }
}

const resultat = new Rectangle(10, 5)


console.log("La surface est de:",resultat.calculSurface());

console.error("La valeur de this peut changer selon la manière dont la fonction est appelée :");

//Exemple 1 — Contexte d’une méthode de classe

console.warn("Exemple 1 — Contexte d’une méthode de classe");

class User {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet() {
    console.log("Hello, I am " + this.name);
  }
}

const u = new User("Zafe");
u.greet(); // this = u (l'objet User)


//Exemple 2 — Fonction détachée (contexte perdu)

// console.warn("Exemple 2 — Fonction détachée (contexte perdu)");
// const u1 = new User("Zafé");
// const greetFunction = u1.greet;
// greetFunction(); 
// this = undefined (en strict mode), ou global object en JS normal

//Comment fixer le this ? Solution : utiliser une fonction fléchée Les fonctions fléchées ne lient pas leur propre this. Elles héritent du this de leur contexte parent.


console.warn("Fixer le this avec une fonction fléchée");

class User2 {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet1 = () => {
    console.log("Hello, I am " + this.name);
  };
}

const u3 = new User2("Aly");
const greetFunction1 = u3.greet1;
greetFunction1(); // <- affiche bien "Hello, I am Aly"

