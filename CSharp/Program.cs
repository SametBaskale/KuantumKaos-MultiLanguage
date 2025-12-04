using System;
using System.Collections.Generic;
using KuantumKaos.model;

namespace KuantumKaos
{
    internal class Program
    {
        static void Main(string[] args)
        {
            List<KuantumNesnesi> envanter = new List<KuantumNesnesi>();
            Random rnd = new Random();

            while (true)
            {
                Console.WriteLine("\n================ KUANTUM AMBARI KONTROL PANELI ================");
                Console.WriteLine("1. Yeni Nesne Ekle");
                Console.WriteLine("2. Tum Envanteri Listele");
                Console.WriteLine("3. Nesneyi Analiz Et");
                Console.WriteLine("4. Acil Durum Sogutmasi Yap");
                Console.WriteLine("5. Cikis");
                Console.Write("Seciminiz: ");

                string? secim = Console.ReadLine();
                if (string.IsNullOrWhiteSpace(secim))
                {
                    Console.WriteLine("Hatali secim yaptiniz!");
                    continue;
                }

                Console.WriteLine();

                try
                {
                    switch (secim)
                    {
                        case "1":
                            YeniNesneEkle(envanter, rnd);
                            break;

                        case "2":
                            EnvanteriListele(envanter);
                            break;

                        case "3":
                            NesneAnalizEt(envanter);
                            break;

                        case "4":
                            AcilSogutma(envanter);
                            break;

                        case "5":
                            Console.WriteLine("Program sonlandirildi.");
                            return;

                        default:
                            Console.WriteLine("Hatali secim yaptiniz!");
                            break;
                    }
                }
                catch (KuantumCokusuException ex)
                {
                    Console.WriteLine("\n*** SISTEM COKTU! TAHLIYE BASLIYOR... ***");
                    Console.WriteLine(ex.Message);
                    return;
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Beklenmeyen hata: {ex.Message}");
                }
            }
        }

        static void YeniNesneEkle(List<KuantumNesnesi> envanter, Random rnd)
        {
            int tip = rnd.Next(3);
            string id = Guid.NewGuid().ToString().Substring(0, 8);
            double stabilite = rnd.Next(60, 100);
            int tehlike = rnd.Next(1, 10);

            KuantumNesnesi nesne = tip switch
            {
                0 => new VeriPaketi(id, stabilite, tehlike),
                1 => new KaranlikMadde(id, stabilite, tehlike),
                _ => new AntiMadde(id, stabilite, tehlike),
            };

            Console.WriteLine($"{nesne.GetType().Name} olusturuldu. ID: {id}");
            envanter.Add(nesne);
        }

        static void EnvanteriListele(List<KuantumNesnesi> envanter)
        {
            if (envanter.Count == 0)
            {
                Console.WriteLine("Envanter bos.");
                return;
            }

            Console.WriteLine("---- Envanter ----");
            foreach (var nesne in envanter)
            {
                Console.WriteLine(nesne.DurumBilgisi());
            }
        }

        static void NesneAnalizEt(List<KuantumNesnesi> envanter)
        {
            Console.Write("Analiz edilecek nesnenin ID'si: ");
            string? id = Console.ReadLine();

            if (string.IsNullOrWhiteSpace(id))
            {
                Console.WriteLine("Gecersiz ID!");
                return;
            }

            var nesne = envanter.Find(n => n.ID == id);

            if (nesne == null)
            {
                Console.WriteLine("Nesne bulunamadi!");
                return;
            }

            nesne.AnalizEt();

            if (nesne.Stabilite <= 0)
            {
                throw new KuantumCokusuException(nesne.ID);
            }
        }

        static void AcilSogutma(List<KuantumNesnesi> envanter)
        {
            Console.Write("Sogutma uygulanacak nesnenin ID'si: ");
            string? id = Console.ReadLine();

            if (string.IsNullOrWhiteSpace(id))
            {
                Console.WriteLine("Gecersiz ID!");
                return;
            }

            var nesne = envanter.Find(n => n.ID == id);

            if (nesne == null)
            {
                Console.WriteLine("Nesne bulunamadi!");
                return;
            }

            if (nesne is IKritik kritikNesne)
            {
                kritikNesne.AcilDurumSogutmasi();
                Console.WriteLine("Sogutma islemi tamamlandi.");
            }
            else
            {
                Console.WriteLine("Bu nesne sogutulamaz!");
            }
        }
    }
}
