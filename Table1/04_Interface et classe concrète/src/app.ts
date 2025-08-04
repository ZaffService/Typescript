// Les interfaces 

console.error("Exemple avec les interfaces");

interface person {
  name : string
  age : number
  salutation(): void;
}

//Utilisation avec un objet :

console.warn("Utilisation avec un objet :");

const p1 : person = {
  name : "Moustapha",
  age : 23,
  salutation (){
    console.log("Salut les gens!");
  }
}

console.log(p1);

// Utilisation avec une classe 

console.warn("Utilisation avec une classe ");

class User implements person {
  name : string
  age : number

  constructor(name : string, age : number){
    this.name = name
    this.age = age
  }

  salutation() : void{
    console.log(`Salut ${this.name} vous avez ${this.age} ans`);
  }
}

const pers = new User("Moustapha", 22)

console.log(pers.salutation());


// Les Classe concrète

console.error("Exemple avec les classes concretes");

class Animal {
  species: string;

  constructor(species: string) {
    this.species = species;
  }

  makeSound() {
    console.log("Un son d’animal générique");
  }
}

const cat = new Animal("Chat");
cat.makeSound(); 
