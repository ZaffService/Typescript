// Sans initialisation courte (longue version classique) :

console.warn(" Sans initialisation courte (longue version classique) :");

class User {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}





console.warn(" avec initialisation courte :");

class User1 {
  constructor(public name: string, private age: number) {}
}



const u = new User("Zafe", 23);
console.log(u.name); 
