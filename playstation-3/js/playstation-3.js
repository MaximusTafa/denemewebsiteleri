
document.addEventListener("DOMContentLoaded", function () {

  const temaToggle = document.querySelector("#tema-toggle");
  const temaToggleIkon = document.querySelector("#tema-toggle-ikon");
  const temaToggleYazi = document.querySelector("#tema-toggle-yazi");

  if (temaToggle && temaToggleIkon && temaToggleYazi) {
    function temaAyarla(acikMi) {
      const tema = acikMi ? "acik" : "koyu";
      document.documentElement.dataset.tema = tema;
      sessionStorage.setItem("psArchiveTema", tema);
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

  document.addEventListener("click", function () {
    tumListeleriKapat();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      tumListeleriKapat();
    }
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

  const konsolGorselleri = document.querySelectorAll(".konsol-gorsel");

  konsolGorselleri.forEach(function (img) {
    const kutu = img.closest(".konsol-gorsel-kutu");
    if (!kutu) return;

    function eksikIsaretle() {
      kutu.classList.add("gorsel-eksik");
    }

    img.addEventListener("error", eksikIsaretle);

    if (img.complete && img.naturalWidth === 0) {
      eksikIsaretle();
    }
  });

});
