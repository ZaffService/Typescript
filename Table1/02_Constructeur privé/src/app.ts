// Exemple 1 — Singleton

console.warn(" Exemple 1 — Singleton");

class Configuration {
  private static instance : Configuration

  private constructor(){
    console.log("Nouvelle configuration créée");
  }

  static getInstance() : Configuration{
    if (!Configuration.instance) {
      Configuration.instance = new Configuration()
    }
    return Configuration.instance
  }

  Bonjour(){
    console.log("Bonjour depuis la config");
  }
}

const config1 = Configuration.getInstance()
const config2 = Configuration.getInstance()

console.log(config1 === config2); // true (même instance)


//On ne peux pas faire :

//const test = new Configuration(); car le constructeur est privée

//Exemple 2 — Classe utilitaire statique

console.warn("Exemple 2 — Classe utilitaire statique");

class MathUtil {
  private constructor() {} // empêche de faire `new MathUtil()`

  static add(a: number, b: number): number {
    return a + b;
  }
}

console.log(MathUtil.add(3, 5)); //  8

