class Animal {
  parler(): void {
    console.log("L'animal fait un bruit.");
  }
}

class Chien extends Animal {
  override parler(): void {
    console.log("Le chien aboie !");
  }
}

const rex = new Chien();
rex.parler(); //  Le chien aboie !

//Il évite les fautes de frappe ou les fausses redéfinitions. Exemple :
