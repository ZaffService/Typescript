function afficherId(id: string | number) {
  if (typeof id === "string") {
    console.log("ID en texte : " + id.toUpperCase());
  } else {
    console.log("ID en nombre : " + id.toFixed(2));
  }
}

afficherId("abc");  // ID en texte : ABC
afficherId(45.789); // ID en nombre : 45.79
