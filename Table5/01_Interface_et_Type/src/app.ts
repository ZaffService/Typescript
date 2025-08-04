//Déclaration de base interface

interface Person {
  name: string;
  age: number;
}
//Déclaration de base type

type Personn = {
  name: string;
  age: number;
}
//Même résultat : un type avec name et age.

// Extensibilité (héritage)
//Interface : peut être étendue

interface Animall {
  name: string;
}

interface Dogg extends Animall {
  breed: string;
}
//Type : peut aussi être combiné

type Animal = {
  name: string;
};

type Dog = Animal & {
  breed: string;
};
// Ici, les deux méthodes donnent un résultat similaire, mais :
// interface est plus naturelle pour l’héritage multiple.

//Interface : on peut ajouter des propriétés plus tard

interface Carr {
  brand: string;
}

interface Carr{
  model: string;
}

//Type : on ne peut pas redeclarer un même nom

type Carrrr = {
  brand: string;
};

type Carrr = {
  model: string;
};
// Erreur : "Duplicate identifier 'Car'"
//Avantage pour interface si tu veux fusionner plusieurs définitions.

// type est plus puissant pour : //Créer des unions

type Status = "success" | "error" | "loading";
//Créer des types complexes


