package model;

public class KaranlikMadde extends KuantumNesnesi implements IKritik {

    public KaranlikMadde(String id, double stabilite, int tehlike) {
        super(id, stabilite, tehlike);
    }

    @Override
    public void analizEt() {
        stabilite -= 15;
        if (stabilite < 0) {
            stabilite = 0;
        }
        System.out.println("Karanlik madde analizi tamamlandi.");
    }

    @Override
    public void acilDurumSogutmasi() {
        stabilite += 50;
        if (stabilite > 100) {
            stabilite = 100;
        }
        System.out.println("Karanlik madde sogutuldu.");
    }

    @Override
    public String durumBilgisi() {
        return "[Karanlik Madde] ID: " + id
                + " | Stabilite: " + stabilite
                + " | Tehlike: " + tehlike;
    }
}
