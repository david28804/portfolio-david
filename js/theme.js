// Gestion du thème clair / sombre.
// Le thème initial est déjà posé par le petit script dans le <head> de chaque
// page (pour éviter un flash de la mauvaise couleur). Ici on gère le bouton.
(function () {
  var racine = document.documentElement;
  var bouton = document.querySelector(".theme-bascule");
  var systemeClair = window.matchMedia("(prefers-color-scheme: light)");

  function lireChoix() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function appliquer(theme) {
    racine.dataset.theme = theme;
    if (bouton) {
      var versClair = theme === "dark";
      bouton.setAttribute(
        "aria-label",
        versClair ? "Passer au thème clair" : "Passer au thème sombre"
      );
      bouton.title = bouton.getAttribute("aria-label");
    }
  }

  appliquer(racine.dataset.theme || (systemeClair.matches ? "light" : "dark"));

  if (bouton) {
    bouton.addEventListener("click", function () {
      var nouveau = racine.dataset.theme === "light" ? "dark" : "light";
      appliquer(nouveau);
      try {
        localStorage.setItem("theme", nouveau);
      } catch (e) {}
    });
  }

  // Si le visiteur n'a rien choisi, on suit les changements de son appareil.
  systemeClair.addEventListener("change", function (e) {
    if (!lireChoix()) appliquer(e.matches ? "light" : "dark");
  });
})();
