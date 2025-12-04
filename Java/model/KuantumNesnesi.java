package model;

public abstract class KuantumNesnesi {

    protected String id;
    protected double stabilite;
    protected int tehlike;

    public KuantumNesnesi(String id, double stabilite, int tehlike) {
        this.id = id;
        setStabilite(stabilite);
        this.tehlike = tehlike;
    }

    public String getId() {
        return id;
    }

    public double getStabilite() {
        return stabilite;
    }

    public void setStabilite(double value) {
        if (value < 0) {
            this.stabilite = 0;
        } else if (value > 100) {
            this.stabilite = 100;
        } else {
            this.stabilite = value;
        }
    }

    public int getTehlike() {
        return tehlike;
    }

    public void setTehlike(int tehlike) {
        this.tehlike = tehlike;
    }

    public abstract void analizEt();

    public String durumBilgisi() {
        return "ID: " + id + " | Stabilite: " + stabilite;
    }

    public void durumGoster() {
        System.out.println(durumBilgisi());
    }
}
