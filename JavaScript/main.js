const readline = require("readline");
const VeriPaketi = require("./model/VeriPaketi");
const KaranlikMadde = require("./model/KaranlikMadde");
const AntiMadde = require("./model/AntiMadde");
const KuantumCokusuException = require("./model/KuantumCokusuException");

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let envanter = [];

// Rastgele nesne uret
function yeniNesneUret() {
  const tip = Math.floor(Math.random() * 3);
  const id = Math.floor(1000000 + Math.random() * 9000000).toString();
  const stabilite = Math.floor(Math.random() * 40) + 60;
  const tehlike = Math.floor(Math.random() * 10) + 1;

  let nesne = null;

  if (tip === 0) {
    nesne = new VeriPaketi(id, stabilite, tehlike);
    console.log("Yeni Veri Paketi olusturuldu. ID: " + id);
  } else if (tip === 1) {
    nesne = new KaranlikMadde(id, stabilite, tehlike);
    console.log("Yeni Karanlik Madde olusturuldu. ID: " + id);
  } else {
    nesne = new AntiMadde(id, stabilite, tehlike);
    console.log("Yeni Anti Madde olusturuldu. ID: " + id);
  }

  envanter.push(nesne);
}

// Envanter listele
function envanterListele() {
  if (envanter.length === 0) {
    console.log("Envanter bos.");
    return;
  }

  console.log("-------- ENVANTER LISTESI --------");
  envanter.forEach((nesne) => {
    console.log(nesne.durumBilgisi());
  });
}

// Nesne analiz et
function nesneAnalizEt() {
  r1.question("Analiz edilecek nesnenin ID'si: ", (id) => {
    const nesne = envanter.find((n) => n.id === id);

    if (!nesne) {
      console.log("Nesne bulunamadi.");
      return mainMenu();
    }

    try {
      nesne.analizEt();

      if (nesne.stabilite <= 0) {
        throw new KuantumCokusuException(nesne.id);
      }
    } catch (err) {
      if (err instanceof KuantumCokusuException) {
        console.log("\n*** SISTEM COKTU! TAHLIVE BASLIYOR... ***");
        console.log(err.message);
        process.exit(0);
      } else {
        console.log("Bilinmeyen hata: " + err.message);
      }
    }

    mainMenu();
  });
}

// Acil sogutma
function acilSogutma() {
  r1.question("Sogutma yapilacak nesnenin ID'si: ", (id) => {
    const nesne = envanter.find((n) => n.id === id);

    if (!nesne) {
      console.log("Nesne bulunamadi.");
      return mainMenu();
    }

    if (typeof nesne.acilDurumSogutmasi === "function") {
      nesne.acilDurumSogutmasi();
      console.log("Sogutma islemi tamamlandi.");
    } else {
      console.log("Bu nesne sogutulamaz.");
    }

    mainMenu();
  });
}

// Menu
function mainMenu() {
  console.log("\n=== KUANTUM AMBARI KONTROL PANELI ===");
  console.log("1. Yeni Nesne Ekle");
  console.log("2. Envanteri Listele");
  console.log("3. Nesne Analiz Et");
  console.log("4. Acil Durum Sogutmasi");
  console.log("5. Cikis");

  r1.question("Seciminiz: ", (answer) => {
    switch (answer) {
      case "1":
        yeniNesneUret();
        return mainMenu();
      case "2":
        envanterListele();
        return mainMenu();
      case "3":
        return nesneAnalizEt();
      case "4":
        return acilSogutma();
      case "5":
        console.log("Program sonlandirildi.");
        r1.close();
        break;
      default:
        console.log("Hatali secim.");
        return mainMenu();
    }
  });
}

mainMenu();
