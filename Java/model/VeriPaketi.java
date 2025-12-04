package model;

public class VeriPaketi extends KuantumNesnesi {

    private String icerik;

    public VeriPaketi(String id, double stabilite, int tehlike) {
        super(id, stabilite, tehlike);
        this.icerik = "Standart Veri Icerigi";
    }

    public VeriPaketi(String id, double stabilite, int tehlike, String icerik) {
        super(id, stabilite, tehlike);
        this.icerik = icerik;
    }

    public String getIcerik() {
        return icerik;
    }

    public void setIcerik(String icerik) {
        this.icerik = icerik;
    }

    @Override
    public void analizEt() {
        stabilite -= 5;
        if (stabilite < 0) {
            stabilite = 0;
        }
        System.out.println("Veri icerigi okundu.");
    }

    @Override
    public String durumBilgisi() {
        return "[Veri Paketi] ID: " + id
                + " | Stabilite: " + stabilite
                + " | Tehlike: " + tehlike
                + " | Icerik: " + icerik;
    }
}
