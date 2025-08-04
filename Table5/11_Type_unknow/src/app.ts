let user: unknown = "Ali";

// console.log(user.toUpperCase()); //  ERREUR : on ne peut pas appeler toUpperCase directement

if (typeof user === "string") {
  console.log(user.toUpperCase()); //  TypeScript accepte car on a vérifié que c’est une string
}
