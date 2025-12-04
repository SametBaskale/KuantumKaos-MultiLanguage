const KuantumNesnesi = require("./KuantumNesnesi");

class KaranlikMadde extends KuantumNesnesi {
  constructor(id, stabilite, tehlike) {
    super(id, stabilite, tehlike);
  }

  analizEt() {
    console.log("[Karanlik Madde Analizi]");
    console.log("ID: " + this.id);
    console.log(
      "Stabilite: " + this.stabilite + " -> " + (this.stabilite - 15)
    );
    console.log(
      "Tehlike: " + this.tehlikeSeviyesi + " -> " + (this.tehlikeSeviyesi + 10)
    );

    this.stabilite -= 15;
    if (this.stabilite < 0) this.stabilite = 0;

    this.tehlikeSeviyesi += 10;
    if (this.tehlikeSeviyesi > 100) this.tehlikeSeviyesi = 100;
  }

  acilDurumSogutmasi() {
    console.log("Karanlik madde sogutuluyor...");

    this.stabilite += 20;
    if (this.stabilite > 100) this.stabilite = 100;

    this.tehlikeSeviyesi -= 15;
    if (this.tehlikeSeviyesi < 0) this.tehlikeSeviyesi = 0;
  }

  durumBilgisi() {
    return (
      "[Karanlik Madde] ID: " +
      this.id +
      " | Stabilite: " +
      this.stabilite +
      " | Tehlike: " +
      this.tehlikeSeviyesi +
      " | Kritik: " +
      (this.stabilite < 30 || this.tehlikeSeviyesi > 80)
    );
  }
}

module.exports = KaranlikMadde;
