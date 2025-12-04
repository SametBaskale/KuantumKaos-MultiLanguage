class KuantumCokusuException extends Error {
  constructor(nesneId) {
    super("Kuantum cokusu meydana geldi! Nesne ID: " + nesneId);
    this.name = "KuantumCokusuException";
    this.nesneId = nesneId;
  }
}

module.exports = KuantumCokusuException;
