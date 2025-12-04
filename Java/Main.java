import java.util.ArrayList;
import java.util.Random;
import java.util.Scanner;

import model.*;

public class Main {

    private static ArrayList<KuantumNesnesi> envanter = new ArrayList<>();
    private static Scanner input = new Scanner(System.in);
    private static Random rand = new Random();

    public static void yeniNesne() {
        int tip = rand.nextInt(3);
        String id = String.valueOf(1000000 + rand.nextInt(9000000));
        double stabilite = 60 + rand.nextInt(41);
        int tehlike = 1 + rand.nextInt(10);

        KuantumNesnesi n;

        if (tip == 0) {
            n = new VeriPaketi(id, stabilite, tehlike);
            System.out.println("Yeni veri paketi olusturuldu. ID: " + id);
        } else if (tip == 1) {
            n = new KaranlikMadde(id, stabilite, tehlike);
            System.out.println("Yeni karanlik madde olusturuldu. ID: " + id);
        } else {
            n = new AntiMadde(id, stabilite, tehlike);
            System.out.println("Yeni anti madde olusturuldu. ID: " + id);
        }

        envanter.add(n);
    }

    public static void listele() {
        if (envanter.isEmpty()) {
            System.out.println("Envanter bos.");
            return;
        }

        for (KuantumNesnesi n : envanter) {
            System.out.println(n.durumBilgisi());
        }
    }

    public static void analizEt() {
        System.out.print("ID gir: ");
        String id = input.nextLine();

        KuantumNesnesi n = envanter.stream()
                .filter(x -> x.getId().equals(id))
                .findFirst()
                .orElse(null);

        if (n == null) {
            System.out.println("Nesne bulunamadi.");
            return;
        }

        try {
            n.analizEt();
            if (n.getStabilite() <= 0) {
                throw new KuantumCokusuException(n.getId());
            }
        } catch (KuantumCokusuException e) {
            System.out.println("SISTEM COKTU! TAHLIYE BASLIYOR...");
            System.out.println(e.getMessage());
            System.exit(0);
        }
    }

    public static void sogutma() {
        System.out.print("ID gir: ");
        String id = input.nextLine();

        KuantumNesnesi n = envanter.stream()
                .filter(x -> x.getId().equals(id))
                .findFirst()
                .orElse(null);

        if (n == null) {
            System.out.println("Nesne bulunamadi.");
            return;
        }

        if (n instanceof IKritik k) {
            k.acilDurumSogutmasi();
        } else {
            System.out.println("Bu nesne sogutulamaz.");
        }
    }

    public static void main(String[] args) {

        while (true) {
            System.out.println("\n=== KUANTUM AMBARI KONTROL PANELI ===");
            System.out.println("1. Yeni Nesne Ekle");
            System.out.println("2. Envanteri Listele");
            System.out.println("3. Nesneyi Analiz Et");
            System.out.println("4. Acil Durum Sogutmasi");
            System.out.println("5. Cikis");
            System.out.print("Secim: ");

            String s = input.nextLine();

            switch (s) {
                case "1":
                    yeniNesne();
                    break;
                case "2":
                    listele();
                    break;
                case "3":
                    analizEt();
                    break;
                case "4":
                    sogutma();
                    break;
                case "5":
                    return;
                default:
                    System.out.println("Hatali secim.");
            }
        }
    }
}
