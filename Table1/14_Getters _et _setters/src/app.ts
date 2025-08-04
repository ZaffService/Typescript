class verifierSolde {
  private _solde : number = 0


  get solde() : number{
    return this._solde
  }

  set solde (nouvelleValeur : number){
    if (nouvelleValeur < 0) {
      throw new Error("Le solde ne peut pas etre negatif");
    }

    this._solde = nouvelleValeur
  }

}

const newSolde = new verifierSolde()

newSolde.solde = 7000

console.log(newSolde.solde);