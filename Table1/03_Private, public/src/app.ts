class Person {
  public name: string;
  private age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public introduce() {
    console.log(`Je m'appelle ${this.name} et j'ai ${this.age} ans`);
  }

  private secretMethod() {
    console.log("Ceci est une méthode secrète");
  }
}

//Ce que'on  peux faire :

const p = new Person("Moustapha", 23);
console.log(p.name);      // OK : name est public
p.introduce();            // OK : méthode publique


//Ce qui est interdit :

// console.log(p.age);         //  Erreur : 'age' est privé
// p.secretMethod();           //  Erreur : méthode privée
