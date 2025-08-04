const users = [
  { nom: "Ali", actif: false },
  { nom: "Moussa", actif: false },
  { nom: "Fatou", actif: true },
];


const auMoinsUnActif = users.some((user) => user.actif)

console.log(auMoinsUnActif);