class KuantumNesnesi {
  constructor(id, stabilite, tehlike) {
    if (new.target === KuantumNesnesi) {
      throw new Error(
        "KuantumNesnesi abstract siniftir, dogrudan olusturulamaz."
      );
    }

    this._id = id;
    this.stabilite = stabilite;
    this.tehlikeSeviyesi = tehlike;
  }

  get id() {
    return this._id;
  }

  get stabilite() {
    return this._stabilite;
  }

  set stabilite(value) {
    if (value < 0) {
      this._stabilite = 0;
    } else if (value > 100) {
      this._stabilite = 100;
    } else {
      this._stabilite = value;
    }
  }

  get tehlikeSeviyesi() {
    return this._tehlikeSeviyesi;
  }

  set tehlikeSeviyesi(value) {
    if (value < 1 || value > 10) {
      throw new Error("Tehlike seviyesi 1 ile 10 arasinda olmalidir.");
    }
    this._tehlikeSeviyesi = value;
  }

  analizEt() {
    throw new Error("analizEt() alt siniflar tarafindan uygulanmalidir.");
  }

  durumBilgisi() {
    return (
      "[" +
      this.id +
      "] Stabilite: " +
      this.stabilite +
      " | Tehlike: " +
      this.tehlikeSeviyesi
    );
  }
}

module.exports = KuantumNesnesi;
