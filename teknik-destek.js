document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#teknik-destek-form");
  const durum = document.querySelector("#teknik-destek-durum");

  if (!form || !durum) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    durum.textContent = "Bu demo sitede destek talebi gönderilmedi ve bilgileriniz kaydedilmedi.";
  });
});
