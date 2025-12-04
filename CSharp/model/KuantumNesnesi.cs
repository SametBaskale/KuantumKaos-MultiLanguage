using System;

namespace KuantumKaos.model
{
    public abstract class KuantumNesnesi
    {
        public string ID { get; private set; }

        private double stabilite;
        public double Stabilite
        {
            get => stabilite;
            protected set
            {
                if (value < 0)
                    stabilite = 0;
                else if (value > 100)
                    stabilite = 100;
                else
                    stabilite = value;
            }
        }

        private int tehlikeSeviyesi;
        public int TehlikeSeviyesi
        {
            get => tehlikeSeviyesi;
            protected set
            {
                if (value < 1 || value > 10)
                    throw new ArgumentException("Tehlike seviyesi 1-10 arasında olmalıdır.");
                tehlikeSeviyesi = value;
            }
        }

        protected KuantumNesnesi(string id, double stabilite, int tehlike)
        {
            ID = id;
            Stabilite = stabilite;
            TehlikeSeviyesi = tehlike;
        }

        public abstract void AnalizEt();

        public string DurumBilgisi()
        {
            return $"[{ID}] Stabilite: {Stabilite}  Tehlike: {TehlikeSeviyesi}";
        }
    }
}
