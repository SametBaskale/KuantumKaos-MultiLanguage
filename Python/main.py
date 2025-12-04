import random
from model.veri_paketi import VeriPaketi
from model.karanlik_madde import KaranlikMadde
from model.anti_madde import AntiMadde
from model.kuantum_cokusu_exception import KuantumCokusuException

def yeni_nesne_uret(envanter):
    tip = random.randint(0,2)
    id = str(random.randint(100000, 999999))
    stabilite = random.randint(60, 100)
    tehlike = random.randint(1, 10)

    if tip == 0:
        nesne = VeriPaketi(id, stabilite, tehlike)
        print(f"yeni Veri Paketi Olusturuldu. ID: {id}")
    elif tip ==1:
        nesne = KaranlikMadde(id, stabilite, tehlike)
        print(f"Yeni Karanlık Madde oluşturuldu. ID: {id}")
    else:
        nesne = AntiMadde(id, stabilite, tehlike)
        print(f"Yeni Anti Madde oluşturuldu. ID: {id}")


    envanter.append(nesne)

def envanter_listele(envanter):
    if not envanter:
        print("Envanter boş.")
        return
    
    print("--------ENVANTER--------")

    for nesne in envanter:
        print(nesne.durum_bilgisi())

def nesne_analiz_et(envanter):
    id = input("Analiz edilecek nesnenin ID'si:")

    nesne = next((n for n in envanter if n.id == id),None)

    if nesne is None:
        print(" nesne bulunamadi!")
        return
    
    nesne.analiz_et()

    if nesne.stabilite <=0:
        raise KuantumCokusuException(nesne.id)


def acil_sogutma(envanter):
    id = input("Sogutma uygulanacak nesnenin ID'si")

    nesne = next((n for n in envanter if n.id == id),None)

    if nesne is None:
        print("Nesne bulunamadi!")
        return
    
    #Kritik mi kontrolu yapilir

    if hasattr(nesne, "acil_durum_sogutmasi"):
        nesne.acil_durum_sogutmasi()
        print("Sogutma Islemi Tamamlandi.")
    else:
        print("Bu nesne Sogutulmaz! (tehlikeli degil)")
    


def main():
    envanter = []

    while True:
        print("\n====== KUANTUM AMBARI KONTROL PANELİ ======")
        print("1. Yeni Nesne Ekle")
        print("2. Tüm Envanteri Listele")
        print("3. Nesneyi Analiz Et")
        print("4. Acil Durum Soğutması Yap")
        print("5. Çikiş")

        secim = input("seciminiz: ")

        try:
            if secim == "1":
                yeni_nesne_uret(envanter)
            elif secim == "2":
                envanter_listele(envanter)
            elif secim == "3":
                nesne_analiz_et(envanter)
            elif secim == "4":
                acil_sogutma(envanter)
            elif secim == "5":
                print("Program sonlandirildi")
                break
            else:
                print("Hatali secim yaptiniz.")
        except KuantumCokusuException as ex:
            print("\n***SISTEM COKTU TAHLIYE BASLIYOR....***")
            print(ex)
            break

        except Exception as ex:
            print(f"Beklenmeyen hata: {ex}")
if __name__ =="__main__":
    main()



    
    


