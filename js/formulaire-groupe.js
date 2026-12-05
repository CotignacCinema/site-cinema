/* Formulaire « Scolaires et groupes » (page Évènements) — envoi via Formspree,
   avec repli sur la messagerie du visiteur si l'envoi est impossible. */
(function () {
  var form = document.getElementById("form-groupe");
  if (!form) return;
  var FORMSPREE = "https://formspree.io/f/xkjbwzwz";
  var DEST = "cotignaccinema@gmail.com";
  var statut = form.querySelector(".contact-statut");
  var bouton = form.querySelector("button[type=submit]");
  function dire(classe, texte) { statut.className = "contact-statut " + classe; statut.textContent = texte; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (n) { return (form[n] && form[n].value || "").trim(); };
    var champs = { structure: v("structure"), type: v("type"), nom: v("nom"), email: v("email"), telephone: v("telephone"),
      participants: v("participants"), periode: v("periode"), message: v("message") };
    var manque = [];
    if (!champs.structure) manque.push("le nom de l'établissement ou de la structure");
    if (!champs.nom) manque.push("votre nom");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champs.email)) manque.push("une adresse e-mail valide");
    if (!champs.message) manque.push("quelques mots sur votre projet");
    if (manque.length) { dire("erreur", "Merci d'indiquer " + manque.join(", ") + "."); return; }
    if (champs.participants && +champs.participants > 54) { dire("erreur", "La salle compte 54 places : pour un groupe plus important, précisez-le dans votre message et nous verrons ensemble."); return; }
    if (form._gotcha && form._gotcha.value) return;
    var sujet = "Séance scolaire / groupe — " + champs.structure;
    var data = new FormData();
    data.append("demande", "Séance scolaire / groupe");
    Object.keys(champs).forEach(function (k) { if (champs[k]) data.append(k, champs[k]); });
    data.append("_subject", sujet);
    bouton.disabled = true; dire("", "Envoi en cours…");
    fetch(FORMSPREE, { method: "POST", body: data, headers: { "Accept": "application/json" } })
      .then(function (r) {
        bouton.disabled = false;
        if (r.ok) { form.reset(); dire("ok", "Merci ! Votre demande a bien été envoyée, nous revenons vers vous très vite pour organiser la séance."); }
        else { dire("erreur", "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous directement à " + DEST + "."); }
      })
      .catch(function () {
        bouton.disabled = false;
        var corps = champs.message + "\n\n—\n" + champs.nom + " · " + champs.structure + (champs.type ? " (" + champs.type + ")" : "") +
          "\n" + champs.email + (champs.telephone ? "\n" + champs.telephone : "") +
          (champs.participants ? "\nParticipants : " + champs.participants : "") + (champs.periode ? "\nPériode : " + champs.periode : "");
        try { window.location.href = "mailto:" + DEST + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps); } catch (err) {}
        dire("ok", "Votre messagerie s'ouvre avec la demande prête à envoyer. Si rien ne s'ouvre, écrivez-nous à " + DEST + ".");
      });
  });
})();
