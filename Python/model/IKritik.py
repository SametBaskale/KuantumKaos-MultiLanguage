from abc import ABC, abstractmethod

class IKritik(ABC):

    @abstractmethod
    def acil_durum_sogutmasi(self):
        """
        Dangerous objects must implement emergency cooling.
        Stabilite must be increased by +50 but cannot exceed 100.
        """
        pass
