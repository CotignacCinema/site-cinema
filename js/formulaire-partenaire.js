/* Formulaire « Devenir partenaire » (page Partenaires) — envoi via Formspree,
   avec repli sur la messagerie du visiteur si l'envoi est impossible. */
(function () {
  var form = document.getElementById("form-partenaire");
  if (!form) return;
  var FORMSPREE = "https://formspree.io/f/xkjbwzwz";
  var DEST = "cotignaccinema@gmail.com";
  var statut = form.querySelector(".contact-statut");
  var bouton = form.querySelector("button[type=submit]");
  function dire(classe, texte) { statut.className = "contact-statut " + classe; statut.textContent = texte; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (n) { return (form[n] && form[n].value || "").trim(); };
    var structure = v("structure"), nom = v("nom"), email = v("email"), tel = v("telephone"), msg = v("message");
    var manque = [];
    if (!structure) manque.push("le nom de votre entreprise");
    if (!nom) manque.push("votre nom");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) manque.push("une adresse e-mail valide");
    if (!msg) manque.push("un message");
    if (manque.length) { dire("erreur", "Merci d'indiquer " + manque.join(", ") + "."); return; }
    if (form._gotcha && form._gotcha.value) return;
    var sujet = "Devenir partenaire — " + structure;
    var data = new FormData();
    data.append("demande", "Devenir partenaire");
    data.append("structure", structure); data.append("nom", nom); data.append("email", email);
    if (tel) data.append("telephone", tel);
    data.append("message", msg); data.append("_subject", sujet);
    bouton.disabled = true; dire("", "Envoi en cours…");
    fetch(FORMSPREE, { method: "POST", body: data, headers: { "Accept": "application/json" } })
      .then(function (r) {
        bouton.disabled = false;
        if (r.ok) { form.reset(); dire("ok", "Merci ! Votre demande a bien été envoyée, nous revenons vers vous très vite."); }
        else { dire("erreur", "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous directement à " + DEST + "."); }
      })
      .catch(function () {
        bouton.disabled = false;
        var corps = msg + "\n\n—\n" + nom + " · " + structure + "\n" + email + (tel ? "\n" + tel : "");
        try { window.location.href = "mailto:" + DEST + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps); } catch (err) {}
        dire("ok", "Votre messagerie s'ouvre avec la demande prête à envoyer. Si rien ne s'ouvre, écrivez-nous à " + DEST + ".");
      });
  });
})();
