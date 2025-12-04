const KuantumNesnesi = require("./KuantumNesnesi");

class AntiMadde extends KuantumNesnesi {
  constructor(id, stabilite, tehlike) {
    super(id, stabilite, tehlike);
  }

  analizEt() {
    console.log("Evrenin dokusu titriyor... Anti madde analiz ediliyor!");

    this.stabilite -= 25;
    if (this.stabilite < 0) {
      this.stabilite = 0;
    }

    this.tehlikeSeviyesi += 5;
    if (this.tehlikeSeviyesi > 100) {
      this.tehlikeSeviyesi = 100;
    }
  }

  acilDurumSogutmasi() {
    this.stabilite += 50;
    if (this.stabilite > 100) {
      this.stabilite = 100;
    }

    this.tehlikeSeviyesi -= 10;
    if (this.tehlikeSeviyesi < 0) {
      this.tehlikeSeviyesi = 0;
    }

    console.log("Anti maddeye acil durum sogutmasi uygulandi!");
  }

  durumBilgisi() {
    return (
      "[Anti Madde] ID: " +
      this.id +
      " | Stabilite: " +
      this.stabilite +
      " | Tehlike: " +
      this.tehlikeSeviyesi
    );
  }
}

module.exports = AntiMadde;
