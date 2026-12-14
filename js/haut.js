/* Flèche « Revenir en haut » en bas à droite */
(function () {
  var b = document.createElement("button");
  b.className = "haut"; b.type = "button";
  b.setAttribute("aria-label", "Revenir en haut de la page");
  b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 5l-7 7m7-7l7 7M12 5v14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(b);
  function maj() { b.classList.toggle("visible", window.scrollY > 500); }
  window.addEventListener("scroll", maj, { passive: true }); maj();
  b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
})();
/* Bandeau qui se réduit quand on descend dans la page */
(function () {
  var h = document.querySelector(".site-header");
  if (!h) return;
  var etat = false;
  function maj() {
    var y = window.scrollY;
    // seuils différents pour éviter le clignotement
    if (!etat && y > 120) { etat = true; h.classList.add("reduit"); }
    else if (etat && y < 40) { etat = false; h.classList.remove("reduit"); }
  }
  window.addEventListener("scroll", maj, { passive: true }); maj();
})();
/* Lien avec ancre (#infos, #horaires…) : on se recale une fois le programme affiché */
window.addEventListener("load", function () {
  if (!location.hash || location.hash.length < 2) return;
  var cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (cible) setTimeout(function () { cible.scrollIntoView(); }, 50);
});
/* Newsletter : l'adresse saisie est transmise à notre page Substack, qui confirme l'inscription */
(function () {
  var f = document.getElementById("form-newsletter");
  if (!f) return;
  var statut = document.querySelector(".nl-statut");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = (f.email.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { if (statut) statut.textContent = "Merci d'indiquer une adresse e-mail valide."; f.email.focus(); return; }
    window.open("https://cinma.substack.com/subscribe?email=" + encodeURIComponent(mail), "_blank", "noopener");
    if (statut) statut.textContent = "Dernière étape : confirmez votre inscription sur la page qui vient de s'ouvrir.";
    f.reset();
  });
})();

/* Tarifs : à partir du 1er janvier 2027, les nouveaux prix remplacent les anciens et l'annonce disparaît */
(function () {
  if (new Date() < new Date(2027, 0, 1)) return;
  document.querySelectorAll("[data-des-2027]").forEach(function (b) { b.innerHTML = b.getAttribute("data-des-2027"); });
  document.querySelectorAll(".tarifs-2027").forEach(function (p) { p.remove(); });
})();

/* Éléments temporaires : data-jusqu-au="AAAA-MM-JJ" → retirés le lendemain de cette date */
(function () {
  var d = new Date(), auj = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  document.querySelectorAll("[data-jusqu-au]").forEach(function (el) { if (auj > el.getAttribute("data-jusqu-au")) el.remove(); });
})();
