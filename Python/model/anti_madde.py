from .kuantum_nesnesi import KuantumNesnesi
from .IKritik import IKritik

class AntiMadde(KuantumNesnesi, IKritik):
    def __init__(self, id: str, stabilite: float, tehlike: int):
        super().__init__(id, stabilite, tehlike)

    def analiz_et(self):
        print("Evrenin dokusu titriyor...")
        print("Anti madde analiz ediliyor!")

        self.stabilite -= 25
        if self.stabilite < 0:
            self.stabilite = 0

        self.tehlike += 5
        if self.tehlike > 100:
            self.tehlike = 100

    def acil_durum_sogutmasi(self):
        self.stabilite += 50
        if self.stabilite > 100:
            self.stabilite = 100

        self.tehlike -= 10
        if self.tehlike < 0:
            self.tehlike = 0

        print("Anti madde sogutuldu.")

    def durum_bilgisi(self):
        return (
            f"[Anti Madde] ID: {self.id} | Stabilite: {self.stabilite} | "
            f"Tehlike: {self.tehlike}"
        )
