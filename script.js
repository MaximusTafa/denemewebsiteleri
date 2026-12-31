const temaKayitAnahtari = "psArchiveTema";

document.addEventListener("DOMContentLoaded", function () {

  const temaToggle = document.querySelector("#tema-toggle");
  const temaToggleIkon = document.querySelector("#tema-toggle-ikon");
  const temaToggleYazi = document.querySelector("#tema-toggle-yazi");

  if (temaToggle && temaToggleIkon && temaToggleYazi) {
    function temaAyarla(acikMi) {
      const tema = acikMi ? "acik" : "koyu";
      document.documentElement.dataset.tema = tema;
      sessionStorage.setItem(temaKayitAnahtari, tema);
      temaToggle.setAttribute("aria-pressed", String(acikMi));
      temaToggle.setAttribute("aria-label", acikMi ? "Koyu temaya geç" : "Açık temaya geç");
      temaToggleIkon.textContent = acikMi ? "☾" : "☀";
      temaToggleYazi.textContent = acikMi ? "Koyu tema" : "Açık tema";
    }

    temaAyarla(document.documentElement.dataset.tema === "acik");
    temaToggle.addEventListener("click", function () {
      temaAyarla(document.documentElement.dataset.tema !== "acik");
    });
  }

  const logoBasaDon = document.querySelector("#logo-basa-don");
  if (logoBasaDon) {
    logoBasaDon.addEventListener("click", function (event) {
      event.preventDefault();
      tumListeleriKapat();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const tetikButonlar = document.querySelectorAll(".acilir-tetik");

  function tumListeleriKapat() {
    tetikButonlar.forEach(function (buton) {
      buton.setAttribute("aria-expanded", "false");
      const hedefId = buton.getAttribute("aria-controls");
      const liste = document.getElementById(hedefId);
      if (liste) {
        liste.classList.remove("acik");
      }
    });
  }

  tetikButonlar.forEach(function (buton) {
    buton.addEventListener("click", function (event) {

      event.stopPropagation();
      const hedefId = buton.getAttribute("aria-controls");
      const liste = document.getElementById(hedefId);
      if (!liste) return;

      const zatenAcik = liste.classList.contains("acik");
      tumListeleriKapat();

      if (!zatenAcik) {
        liste.classList.add("acik");
        buton.setAttribute("aria-expanded", "true");
      }
    });
  });

  const menuOgeleri = document.querySelectorAll(".acilir-liste a");
  menuOgeleri.forEach(function (link) {
    link.addEventListener("click", function () {
      tumListeleriKapat();
    });
  });

  document.addEventListener("click", function () {
    tumListeleriKapat();
  });

  const mobilMenuBtn = document.querySelector("#mobil-menu-btn");
  const anaNav = document.querySelector(".ana-nav");

  if (mobilMenuBtn && anaNav) {
    mobilMenuBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      const acikMi = anaNav.classList.toggle("acik");
      mobilMenuBtn.setAttribute("aria-expanded", String(acikMi));
      mobilMenuBtn.textContent = acikMi ? "Kapat" : "Menü";
    });
  }

  const aramaInput = document.querySelector("#kasa-arama");
  const kodListesi = document.querySelector("#kod-listesi");
  const sonucYok = document.querySelector("#arama-sonuc-yok");
  const btnKasaSec = document.querySelector("#btn-kasa-sec");
  const aramaGirisKapsayici = document.querySelector(".arama-giris-kapsayici");
  const kasaKodOnerileri = document.querySelector("#kasa-kod-onerileri");
  const kasaSecimDurum = document.querySelector("#kasa-secim-durum");
  const kasaSecimButonlari = document.querySelectorAll(".kasa-kod-sec");
  const kasaKodlari = [];
  const sonAratilanKodlar = [];
  let seciliKasaButonu = null;

  kasaSecimButonlari.forEach(function (buton) {
    const grup = buton.closest(".kasa-secim-grup");
    if (grup && buton.dataset.kasaKodu) {
      kasaKodlari.push({
        kod: buton.dataset.kasaKodu,
        nesil: grup.dataset.nesil || "",
        buton: buton
      });
    }
  });

  function kasaKodOnerileriniGizle() {
    if (!kasaKodOnerileri || !aramaInput) return;
    kasaKodOnerileri.classList.add("gizli");
    aramaInput.setAttribute("aria-expanded", "false");
  }

  function kasaKodOnerileriniGuncelle() {
    if (!aramaInput || !kasaKodOnerileri) return;
    const aranan = aramaInput.value.trim().toLocaleLowerCase("tr");
    kasaKodOnerileri.replaceChildren();

    if (!aranan) {
      kasaKodOnerileriniGizle();
      return;
    }

    const tamEslesme = kasaKodlari.some(function (kasa) {
      return kasa.kod.toLocaleLowerCase("tr") === aranan;
    });
    if (tamEslesme) {
      kasaKodOnerileriniGizle();
      return;
    }

    kasaKodlari.forEach(function (kasa) {
      if (!kasa.kod.toLocaleLowerCase("tr").includes(aranan)) return;

      const onerilenSatir = document.createElement("li");
      onerilenSatir.className = "kasa-kod-onerisi";
      const onerilenButon = document.createElement("button");
      onerilenButon.type = "button";
      const kodMetni = document.createElement("span");
      kodMetni.className = "kasa-kod-onerisi-kod";
      kodMetni.textContent = kasa.kod;
      const nesilMetni = document.createElement("span");
      nesilMetni.className = "kasa-kod-onerisi-nesil";
      nesilMetni.textContent = kasa.nesil;

      onerilenButon.append(kodMetni, nesilMetni);
      onerilenButon.addEventListener("mousedown", function (event) {
        event.preventDefault();
      });
      onerilenButon.addEventListener("click", function () {
        kasaKoduSec(kasa.buton);
      });
      onerilenSatir.appendChild(onerilenButon);
      kasaKodOnerileri.appendChild(onerilenSatir);
    });

    const onerisiVar = kasaKodOnerileri.childElementCount > 0;
    kasaKodOnerileri.classList.toggle("gizli", !onerisiVar);
    aramaInput.setAttribute("aria-expanded", String(onerisiVar));
  }

  function kasaKodunuIsaretle(kasa) {
    if (seciliKasaButonu && seciliKasaButonu !== kasa.buton) {
      seciliKasaButonu.setAttribute("aria-pressed", "false");
    }

    kasa.buton.setAttribute("aria-pressed", "true");
    seciliKasaButonu = kasa.buton;
    if (kasaSecimDurum) {
      kasaSecimDurum.textContent = "Seçilen kasa kodu: " + kasa.nesil + " · " + kasa.kod;
    }
  }

  function sonAratilanlariGoster(aranan) {
    if (!kodListesi) return 0;
    kodListesi.replaceChildren();
    let gorunenSayisi = 0;

    sonAratilanKodlar.forEach(function (kasa) {
      const aranabilirMetin = (kasa.kod + " " + kasa.nesil).toLocaleLowerCase("tr");
      if (!aranabilirMetin.includes(aranan)) return;

      const satir = document.createElement("li");
      satir.className = "kod-satir";
      satir.dataset.kod = kasa.kod;
      satir.dataset.ad = kasa.nesil;
      const buton = document.createElement("button");
      buton.type = "button";
      buton.className = "kod-buton";
      const kodMetni = document.createElement("span");
      kodMetni.className = "kod-metin";
      kodMetni.textContent = kasa.kod;
      const nesilMetni = document.createElement("span");
      nesilMetni.className = "kod-model";
      nesilMetni.textContent = kasa.nesil;
      buton.append(kodMetni, nesilMetni);
      buton.addEventListener("click", function () {
        kasaKoduSec(kasa.buton);
      });
      const silButonu = document.createElement("button");
      silButonu.type = "button";
      silButonu.className = "kod-sil-buton";
      silButonu.textContent = "×";
      silButonu.setAttribute("aria-label", kasa.kod + " kodunu son aratılanlardan sil");
      silButonu.addEventListener("click", function () {
        const silinecekIndex = sonAratilanKodlar.findIndex(function (sonAratilan) {
          return sonAratilan.kod === kasa.kod;
        });
        if (silinecekIndex !== -1) {
          sonAratilanKodlar.splice(silinecekIndex, 1);
        }

        const guncelArama = aramaInput ? aramaInput.value.trim().toLocaleLowerCase("tr") : "";
        const kalanSonuclar = sonAratilanlariGoster(guncelArama);
        aramaDurumunuGuncelle(guncelArama, kalanSonuclar);
      });
      const satirIcerik = document.createElement("div");
      satirIcerik.className = "kod-satir-icerik";
      satirIcerik.append(buton, silButonu);
      satir.appendChild(satirIcerik);
      kodListesi.appendChild(satir);
      gorunenSayisi++;
    });

    return gorunenSayisi;
  }

  function aramaDurumunuGuncelle(aranan, gorunenSayisi) {
    const onerisiVar = aranan && kasaKodlari.some(function (kasa) {
      return kasa.kod.toLocaleLowerCase("tr").includes(aranan);
    });

    if (sonucYok) {
      sonucYok.classList.toggle("gizli", !aranan || gorunenSayisi > 0 || onerisiVar);
    }
  }

  function kodlariFiltrele() {
    if (!aramaInput) return;
    let aranan = aramaInput.value.trim().toLocaleLowerCase("tr");
    const tamEslesenKasa = kasaKodlari.find(function (kasa) {
      return kasa.kod.toLocaleLowerCase("tr") === aranan;
    });

    if (tamEslesenKasa) {
      aramaInput.value = tamEslesenKasa.kod;
      aranan = tamEslesenKasa.kod.toLocaleLowerCase("tr");
      const oncekiAramaIndexi = sonAratilanKodlar.findIndex(function (kasa) {
        return kasa.kod === tamEslesenKasa.kod;
      });
      if (oncekiAramaIndexi !== -1) {
        sonAratilanKodlar.splice(oncekiAramaIndexi, 1);
      }
      sonAratilanKodlar.unshift(tamEslesenKasa);
      kasaKodunuIsaretle(tamEslesenKasa);
    }

    const gorunenSayisi = sonAratilanlariGoster(aranan);
    aramaDurumunuGuncelle(aranan, gorunenSayisi);
  }

  function kasaKoduSec(buton) {
    const kasa = kasaKodlari.find(function (oge) {
      return oge.buton === buton;
    });
    if (!kasa || !aramaInput) return;

    kasaKodunuIsaretle(kasa);
    aramaInput.value = kasa.kod;
    kodlariFiltrele();
    kasaKodOnerileriniGizle();

    if (kasa.nesil.startsWith("PS1")) {
      window.location.href = "playstation-1/playstation-1.html";
    } else if (kasa.nesil.startsWith("PS2")) {
      window.location.href = "playstation-2/playstation-2.html";
    } else if (kasa.nesil.startsWith("PS3")) {
      window.location.href = "playstation-3/playstation-3.html";
    } else if (kasa.nesil.startsWith("PS4")) {
      window.location.href = "playstation-4/playstation-4.html";
    } else if (kasa.nesil.startsWith("PS5")) {
      window.location.href = "playstation-5/playstation-5.html";
    }
  }

  if (aramaInput) {
    aramaInput.addEventListener("input", function () {
      kodlariFiltrele();
      kasaKodOnerileriniGuncelle();
    });

    aramaInput.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;

      const aranan = aramaInput.value.trim().toLocaleLowerCase("tr");
      const tamEslesenKasa = kasaKodlari.find(function (kasa) {
        return kasa.kod.toLocaleLowerCase("tr") === aranan;
      });
      if (!tamEslesenKasa) return;

      event.preventDefault();
      kasaKoduSec(tamEslesenKasa.buton);
    });
  }

  if (aramaGirisKapsayici) {
    document.addEventListener("click", function (event) {
      if (!aramaGirisKapsayici.contains(event.target)) {
        kasaKodOnerileriniGizle();
      }
    });
  }

  const btnKasaNerede = document.querySelector("#btn-kasa-nerede");
  const modalKasaNerede = document.querySelector("#modal-kasa-nerede");
  const modalKasaSec = document.querySelector("#modal-kasa-sec");

  const btnHikaye = document.querySelector("#btn-hikaye");
  const modalHikaye = document.querySelector("#modal-hikaye");

  function modalAc(modal) {
    if (!modal) return;
    tumListeleriKapat();
    modal.classList.remove("gizli");
    document.body.classList.add("modal-acik");
    const kapatBtn = modal.querySelector("[data-kapat]");
    if (kapatBtn) {
      kapatBtn.focus();
    }
  }

  function tumModallariKapat() {
    document.querySelectorAll(".modal-perde").forEach(function (modal) {
      modal.classList.add("gizli");
    });
    document.body.classList.remove("modal-acik");
  }

  if (btnKasaSec) {
    btnKasaSec.addEventListener("click", function () {
      modalAc(modalKasaSec);
    });
  }

  kasaSecimButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      kasaKoduSec(buton);
    });
  });

  if (btnKasaNerede) {
    btnKasaNerede.addEventListener("click", function () {
      modalAc(modalKasaNerede);
    });
  }

  if (btnHikaye) {
    btnHikaye.addEventListener("click", function () {
      modalAc(modalHikaye);
    });
  }

  document.querySelectorAll(".modal-perde").forEach(function (modal) {
    const kapatBtn = modal.querySelector("[data-kapat]");
    if (kapatBtn) {
      kapatBtn.addEventListener("click", tumModallariKapat);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        tumModallariKapat();
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      tumListeleriKapat();
      tumModallariKapat();
      kasaKodOnerileriniGizle();
    }
  });

});
