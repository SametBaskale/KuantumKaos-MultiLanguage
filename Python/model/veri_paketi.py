from .kuantum_nesnesi import KuantumNesnesi

class VeriPaketi(KuantumNesnesi):
    def __init__(self, id: str, stabilite: float, tehlike: int):
        super().__init__(id, stabilite, tehlike)
        self.icerik = "Standart Veri Icerigi"

    def analiz_et(self):
        self.stabilite -= 5
        if self.stabilite < 0:
            self.stabilite = 0
        print("Veri icerigi okundu.")

    def durum_bilgisi(self):
        return (
            f"[Veri Paketi] ID: {self.id} | Stabilite: {self.stabilite} | "
            f"Tehlike: {self.tehlike} | Icerik: {self.icerik}"
        )
