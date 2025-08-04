class PaiementOrange {
  private numeroOrange: string;

  constructor(numero: string) {
    this.numeroOrange = numero;
  }

  getNumero() {
    return this.numeroOrange;
  }
}

class PaiementWave {
  private numeroWave: string;
  private qrCode: string;

  constructor(numero: string, qrCode: string) {
    this.numeroWave = numero;
    this.qrCode = qrCode;
  }

  getNumero() {
    return this.numeroWave;
  }

  getQRCode() {
    return this.qrCode;
  }
}

function gererPaiement(paiement: PaiementOrange | PaiementWave) {
  if (paiement instanceof PaiementOrange) {
    console.log("Paiement via Orange Money :", paiement.getNumero());
  } else if (paiement instanceof PaiementWave) {
    console.log("Paiement via Wave :", paiement.getNumero(), "avec QR :", paiement.getQRCode());
  }
}



// Création d'un paiement Orange Money avec un numéro
const paiementOrange = new PaiementOrange("776765545");

// Création d'un paiement Wave avec un numéro et un QR code
const paiementWave = new PaiementWave("781234567", "QR_CODE_12345");

// Gestion du paiement Orange
gererPaiement(paiementOrange);
// Affiche : Paiement via Orange Money : 776765545

// Gestion du paiement Wave
gererPaiement(paiementWave);
// Affiche : Paiement via Wave : 781234567 avec QR : QR_CODE_12345
