class BankAccount {
  readonly accountNumber: string;  
  readonly createdAt: Date;        
  private balance: number;       
  
  constructor(accountNumber: string, initialBalance: number) {
    this.accountNumber = accountNumber;  // Autorisé ici, car c’est dans le constructeur
    this.createdAt = new Date();         //  On fixe la date au moment de la création du compte
    this.balance = initialBalance;
  }

  updateBalance(amount: number) {
    this.balance += amount;             
    // this.accountNumber = "nouveau";   // Erreur : `accountNumber` est en readonly
    // this.createdAt = new Date();      //  Erreur : `createdAt` est en readonly
  }
}
