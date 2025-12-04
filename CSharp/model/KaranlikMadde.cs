using System;

namespace KuantumKaos.model
{
    public class KaranlikMadde : KuantumNesnesi, IKritik
    {
        public KaranlikMadde(string id, double stabilite, int tehlike)
            : base(id, stabilite, tehlike)
        {
        }

        public override void AnalizEt()
        {
            Stabilite -= 15;
            Console.WriteLine("Karanlık madde analiz edildi. Stabilite düşüyor...");
        }

        public void AcilDurumSogutmasi()
        {
            Stabilite += 50;
            Console.WriteLine("Karanlık maddeye acil durum soğutması uygulandı!");
        }
    }
}
