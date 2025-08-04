type StringOrNumber = string | number;

function processValue(value: StringOrNumber) {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); //  Méthodes string disponibles
    console.log(`Length: ${value.length}`);
  } else {
    // TypeScript sait maintenant que value est un number
    console.log(value.toFixed(2)); //  Méthodes number disponibles
    console.log(`Double: ${value * 2}`);
  }
}
