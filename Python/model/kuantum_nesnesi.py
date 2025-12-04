from abc import ABC, abstractmethod

class KuantumNesnesi(ABC):
    def __init__(self, id: str, stabilite: float, tehlike: int):
        self._id = id
        self.stabilite = stabilite
        self.tehlike = tehlike

    @property
    def id(self):
        return self._id

    @property
    def stabilite(self):
        return self._stabilite

    @stabilite.setter
    def stabilite(self, value):
        if value < 0:
            self._stabilite = 0
        elif value > 100:
            self._stabilite = 100
        else:
            self._stabilite = value

    @property
    def tehlike(self):
        return self._tehlike

    @tehlike.setter
    def tehlike(self, value):
        if value < 1 or value > 10:
            raise ValueError("Tehlike seviyesi 1 ile 10 arasinda olmalidir.")
        self._tehlike = value

    @abstractmethod
    def analiz_et(self):
        pass

    def durum_bilgisi(self):
        return f"[Nesne] ID: {self.id} | Stabilite: {self.stabilite} | Tehlike: {self.tehlike}"
