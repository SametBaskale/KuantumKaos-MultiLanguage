package model;

public class AntiMadde extends KuantumNesnesi implements IKritik {

    public AntiMadde(String id, double stabilite, int tehlike) {
        super(id, stabilite, tehlike);
    }

    @Override
    public void analizEt() {
        System.out.println("Evrenin dokusu titriyor...");
        stabilite -= 25;
        if (stabilite < 0) {
            stabilite = 0;
        }
    }

    @Override
    public void acilDurumSogutmasi() {
        stabilite += 50;
        if (stabilite > 100) {
            stabilite = 100;
        }
        System.out.println("Anti madde sogutuldu.");
    }

    @Override
    public String durumBilgisi() {
        return "[Anti Madde] ID: " + id
                + " | Stabilite: " + stabilite
                + " | Tehlike: " + tehlike;
    }
}
