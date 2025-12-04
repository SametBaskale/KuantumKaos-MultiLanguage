class IKritik {
  constructor() {
    if (new.target === IKritik) {
      throw new Error(
        "IKritik interface gibi kullanilir, instance olusturulamaz."
      );
    }
  }
}

module.exports = IKritik;
