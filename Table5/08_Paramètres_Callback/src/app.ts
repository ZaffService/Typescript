function traitement(valeur: number, callback: (n: number) => void): void {
  console.log("Valeur reçue :", valeur);
  callback(valeur);
}

traitement(10, (n) => {
  console.log("Callback exécuté avec :", n * 2);
});


