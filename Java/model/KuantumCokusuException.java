package model;

public class KuantumCokusuException extends Exception {

    public KuantumCokusuException(String id) {
        super("Kuantum cokusu meydana geldi! Nesne ID: " + id);
    }
}
