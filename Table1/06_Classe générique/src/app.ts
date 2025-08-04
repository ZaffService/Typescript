//Exemple Liste générique

class Liste<T>{
  private tabElements : T[] = []

  ajouter(elementAAjouter : T) : void {
    this.tabElements.push(elementAAjouter)
  }

  listerTous() : T[] {
    return this.tabElements
  }
}

const listeDeFruits = new Liste()


listeDeFruits.ajouter("Mangue")
listeDeFruits.ajouter("Orange")
listeDeFruits.ajouter("Pomme")
listeDeFruits.ajouter("Ananas")

console.log(listeDeFruits.listerTous());