using System;

namespace KuantumKaos.model
{
    public class AntiMadde : KuantumNesnesi, IKritik
    {
        public AntiMadde(string id, double stabilite, int tehlike)
            : base(id, stabilite, tehlike)
        {
        }

        public override void AnalizEt()
        {
            Stabilite -= 25;
            Console.WriteLine("Evrenin dokusu titriyor... Anti madde analiz ediliyor!");
        }

        public void AcilDurumSogutmasi()
        {
            Stabilite += 50;
            Console.WriteLine("Anti maddeye acil soğutma uygulandı! Stabilite yükseldi.");
        }
    }
}
