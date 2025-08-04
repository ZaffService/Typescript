// Exemple Interface

console.warn("Interface");

interface Animal {
    name : string

    makeSound() : void
}

class Chat implements Animal{
    constructor(public name : string){

    }

    makeSound(): void {
        console.log("le chat miaule");
    }
}

const chat = new Chat ("Chat")

console.log(chat.makeSound());

// Exemple Classe Abstraite

console.warn(" Exemple Classe Abstraite");

abstract class Annimal {
    constructor(protected nom : string){

    }

    abstract crie() : void


    deplacer(): void{
        console.log(`${this.nom} se deplace`);
    }


}

class Chatt extends Annimal {
    crie(): void {
        console.log("Miaule");
    }
} 


const cat = new Chatt ("Minou")

console.log(cat.crie());

console.log(cat.deplacer());
