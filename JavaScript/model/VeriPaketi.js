const KuantumNesnesi = require("./KuantumNesnesi");

class VeriPaketi extends KuantumNesnesi {
  constructor(id, stabilite, tehlike) {
    super(id, stabilite, tehlike);
    this.icerik = "Standart Veri Icerigi";
  }

  analizEt() {
    this.stabilite -= 5;
    if (this.stabilite < 0) {
      this.stabilite = 0;
    }
    console.log("Veri icerigi okundu.");
  }

  durumBilgisi() {
    return (
      "[Veri Paketi] ID: " +
      this.id +
      " | Stabilite: " +
      this.stabilite +
      " | Tehlike: " +
      this.tehlikeSeviyesi +
      " | Icerik: " +
      this.icerik
    );
  }
}

module.exports = VeriPaketi;
