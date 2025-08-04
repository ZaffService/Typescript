class CompteBancaire {
  // Attributs
  private solde: number;
  public numeroCompte: string;
  
  constructor(numeroCompte: string, soldeInitial: number = 0) {
    this.numeroCompte = numeroCompte;
    this.solde = soldeInitial;
  }
  
  // Méthodes
  deposer(montant: number): void {
    this.solde += montant;
  }
  
  obtenirSolde(): number {
    return this.solde;
  }
}

const monCompte = new CompteBancaire("123456", 1000);
monCompte.deposer(500);
console.log(monCompte.obtenirSolde()); // 1500
