function identite<T>(valeur: T): T {
  return valeur;
}

const a = identite<string>("Zafe");     // retourne une string
const b = identite<number>(42);         // retourne un number
const c = identite<boolean>(true);      // retourne un boolean

console.log(a,b,c);