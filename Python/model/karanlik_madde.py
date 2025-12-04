from .kuantum_nesnesi import KuantumNesnesi
from .IKritik import IKritik

class KaranlikMadde(KuantumNesnesi, IKritik):

    def __init__(self, id: str, stabilite: float, tehlike: int):
        super().__init__(id, stabilite, tehlike)

    def analiz_et(self):
        print("[Karanlik Madde Analizi]")
        print(f"ID: {self.id}")
        print(f"Stabilite: {self.stabilite} -> {self.stabilite - 15}")
        print(f"Tehlike: {self.tehlike} -> {self.tehlike + 10}")

        self.stabilite -= 15
        if self.stabilite < 0:
            self.stabilite = 0

        self.tehlike += 10
        if self.tehlike > 100:
            self.tehlike = 100

    def acil_durum_sogutmasi(self):
        print("Karanlik madde sogutuluyor...")

        self.stabilite += 20
        if self.stabilite > 100:
            self.stabilite = 100

        self.tehlike -= 15
        if self.tehlike < 0:
            self.tehlike = 0

    def durum_bilgisi(self):
        kritik = (self.stabilite < 30 or self.tehlike > 80)
        return (
            f"[Karanlik Madde] ID: {self.id} | Stabilite: {self.stabilite} | "
            f"Tehlike: {self.tehlike} | Kritik: {kritik}"
        )
