

document.addEventListener("DOMContentLoaded", function () {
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
