// Formulaire de contact : messages d'erreur intégrés et envoi sans quitter la page
(function () {
  var form = document.querySelector("form[action*='formsubmit']");
  if (!form) return;

  var statut = form.querySelector(".statut");
  var bouton = form.querySelector("button[type='submit']");
  var champs = form.querySelectorAll("input[required], textarea[required]");

  function messagePour(champ) {
    if (champ.validity.valueMissing) {
      var noms = { prenom: "votre prénom", nom: "votre nom", email: "votre email", sujet: "un sujet", message: "votre message" };
      return "Merci d'indiquer " + (noms[champ.name] || "ce champ") + ".";
    }
    if (champ.validity.typeMismatch) return "Cette adresse email ne semble pas valide.";
    return "";
  }

  function erreurDe(champ) {
    var id = "erreur-" + champ.id;
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement("span");
      el.id = id;
      el.className = "erreur";
      champ.insertAdjacentElement("afterend", el);
    }
    return el;
  }

  function verifier(champ) {
    var msg = messagePour(champ);
    var el = erreurDe(champ);
    el.textContent = msg;
    champ.toggleAttribute("aria-invalid", !!msg);
    if (msg) champ.setAttribute("aria-describedby", el.id);
    else champ.removeAttribute("aria-describedby");
    return !msg;
  }

  champs.forEach(function (champ) {
    champ.addEventListener("blur", function () { if (champ.value) verifier(champ); });
    champ.addEventListener("input", function () {
      if (champ.hasAttribute("aria-invalid")) verifier(champ);
    });
  });

  function afficher(type, texte) {
    statut.hidden = false;
    statut.className = "statut " + type;
    statut.textContent = texte;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var premier = null;
    champs.forEach(function (champ) {
      if (!verifier(champ) && !premier) premier = champ;
    });
    if (premier) { premier.focus(); return; }

    bouton.disabled = true;
    bouton.textContent = "Envoi en cours…";
    statut.hidden = true;

    fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || d.success === "false") throw d; }); })
      .then(function () {
        form.reset();
        afficher("succes", "Merci ! Votre message a bien été envoyé, je vous réponds rapidement.");
      })
      .catch(function () {
        afficher("echec", "L'envoi n'a pas abouti. Réessayez, ou écrivez-moi directement par email.");
      })
      .finally(function () {
        bouton.disabled = false;
        bouton.textContent = "Envoyer le message";
      });
  });
})();
