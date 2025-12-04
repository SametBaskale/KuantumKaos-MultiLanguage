using System;

namespace KuantumKaos.model
{
    public class KuantumCokusuException : Exception
    {
        public string NesneID { get; }

        public KuantumCokusuException(string id)
            : base($"KUANTUM ÇÖKÜŞÜ! Patlayan nesne ID: {id}")
        {
            NesneID = id;
        }
    }
}
