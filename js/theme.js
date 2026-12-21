// Bouton de changement de thème : blanc beige (par défaut) ou marron sombre.
// Le thème initial est posé par le petit script dans le <head> de chaque page.
(function () {
  var racine = document.documentElement;
  var bouton = document.querySelector(".theme-bascule");
  if (!bouton) return;

  function appliquer(theme) {
    racine.dataset.theme = theme;
    var label = theme === "dark" ? "Passer au thème clair" : "Passer au thème sombre";
    bouton.setAttribute("aria-label", label);
    bouton.title = label;
  }

  appliquer(racine.dataset.theme === "dark" ? "dark" : "light");

  bouton.addEventListener("click", function () {
    var nouveau = racine.dataset.theme === "dark" ? "light" : "dark";
    appliquer(nouveau);
    try {
      localStorage.setItem("theme-site", nouveau);
    } catch (e) {}
  });
})();
