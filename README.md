<div align="center">

# 🌀 KuantumKaos – MultiLanguage Project

### _NYP – Object Oriented Programming • Çok Dilli Uygulama_

</div>

---

## 🛠 Kullanılan Teknolojiler

<p align="left">
  <img src="https://skillicons.dev/icons?i=cs,java,js,python,git,github,vscode" />
</p>

---

> [!TIP]
> Bu proje, dört farklı programlama dilinde OOP yaklaşımlarını karşılaştırmak için tasarlanmıştır.

> [!NOTE]
> Her dil klasörü kendi bağımsız çalışma ortamına ve kod yapısına sahiptir.

> [!IMPORTANT]
> Tüm sürümler aynı yazılım mantığını uygular; sadece dil sözdizimleri değişir.

> [!WARNING]
> Çalıştırma talimatlarını incelemeden kod değişikliği yapmayınız.

---

## 📁 Proje Klasörleri

```plaintext
KuantumKaos-MultiLanguage/
├── CSharp/       → C# (Console App, .NET 8)
├── Java/         → Java OOP Sürümü
├── JavaScript/   → JS Sürümü (Node.js)
└── Python/       → Python CLI Uygulaması

```

## 🎯 Projenin Amacı

- **Nesne Yönelimli Programlama (OOP)** kavramlarını pekiştirmek
- Aynı yazılımın **4 farklı dilde uygulanmasıyla**:
  - class yapıları
  - inheritance
  - interface kullanımı
  - polimorfizm
  - özel hata sınıfları
  - liste yönetimi  
    gibi kavramların **diller arasındaki farklarını** görmek
- Çok dilli yazılım geliştirme deneyimi kazanmak

---

## 🧪 Uygulama Özeti

Bu proje bir **Kuantum Depolama Ambarı** simülasyonudur.

Tüm nesnelerin:

- ID
- Stabilite
- Tehlike seviyesi
- Analiz fonksiyonu
- Acil durum soğutma (kritik nesnelerde)
- Kritik durumda `KuantumCokusuException` fırlatma mekanizması

gibi özellikleri bulunmaktadır.

### Desteklenen Nesne Türleri

- **VeriPaketi**
- **KaranlikMadde**
- **AntiMadde**

### Özel Hata Sınıfı

- `KuantumCokusuException`

---

## 📘 Class Diagram (OOP Tasarımı)

```mermaid
classDiagram
    direction LR

    class KuantumNesnesi {
        +string ID
        +double Stabilite
        +int Tehlike
        +DurumBilgisi()
        +AnalizEt()
    }

    class IKritik {
        +AcilDurumSogutmasi()
    }

    KuantumNesnesi <|-- VeriPaketi
    KuantumNesnesesi <|-- KaranlikMadde
    KuantumNesnesi <|-- AntiMadde

    IKritik <|.. KaranlikMadde
    IKritik <|.. AntiMadde
```

## ▶ Çalıştırma Talimatları

### **C# (.NET 8)**

```sh
cd CSharp
dotnet run
```

### **java**

```cd Java
javac Main.java
java Main
```

### **JavaScript (Node.js)**

```cd JavaScript
node main.js
```

### **Python**

```cd Python
python main.py
```

### **👨‍💻 Geliştirici**

```Abdulsamet Başkale
Nesne Yönelimli Programlama – 2025

GitHub: (https://github.com/SametBaskale)
LinkedIn: (www.linkedin.com/in/abdulsamet-baskale-537b8723b)
```
