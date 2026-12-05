/* Affichage de la page Les Toiles du Sud — pas besoin de modifier ce fichier. */
(function () {
  var F = window.FESTIVAL || {};
  var J = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  var M = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function d(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var now = new Date();
  var today = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  var all = (F.soirees || []).concat(F.horsLesMurs || []).map(function (x) { return x.date; }).sort();
  var finReelle = all.length ? all[all.length - 1] : F.fin;
  var termine = finReelle < today;
  var avant = F.debut > today;

  var FORTS = ["Ouverture", "Clôture", "Avant-première", "Palme d'Or", "Ciné-concert"];
  function tags(x) {
    return (x.etiquettes || []).map(function (t) {
      return '<span class="tds-tag' + (FORTS.indexOf(t) > -1 ? " tds-tag-fort" : "") + '">' + esc(t) + "</span>";
    }).join("");
  }
  // Soirées au Théâtre du Rocher : lignes comme les horaires des séances
  function row(x) {
    var dt = d(x.date), passe = x.date < today, tg = tags(x);
    var time = '<span class="h">' + esc(x.heure) + "</span>" + (passe ? "" : '<span class="r">Réserver</span>');
    return '<article class="tds-row">' +
      '<div class="tds-day"><span class="j">' + J[dt.getDay()] + '</span><span class="n">' + pad(dt.getDate()) + '</span><span class="m">' + M[dt.getMonth()] + "</span></div>" +
      "<div><h3>" + esc(x.titre) + "</h3>" + (tg ? '<div class="tds-tags">' + tg + "</div>" : "") + "</div>" +
      (passe || !F.billetterie ? '<div class="tds-time">' + time + "</div>"
        : '<a class="tds-time" href="' + esc(F.billetterie) + '" target="_blank" rel="noopener">' + time + "</a>") +
      "</article>";
  }
  // Hors les murs : cartes comme les évènements du cinéma
  function card(x) {
    var dt = d(x.date), tg = tags(x);
    return '<article class="event">' +
      '<p class="kicker">' + J[dt.getDay()] + " " + dt.getDate() + " " + ML[dt.getMonth()] + " · " + esc(x.heure) + "</p>" +
      "<h3>" + esc(x.titre) + "</h3><p>" + esc(x.lieu || "") + "</p>" +
      (tg ? '<div class="tds-tags">' + tg + "</div>" : "") + "</article>";
  }
  function render(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  render("tds-soirees", (F.soirees || []).map(row).join(""));
  render("tds-hlm", (F.horsLesMurs || []).map(card).join(""));

  var t = document.getElementById("tds-prog-titre");
  if (t) t.textContent = (termine ? "L'édition " : "Programme ") + (F.edition || "") + (termine && F.anniversaire ? " · " + F.anniversaire : "");
  var deb = d(F.debut), fin = d(F.fin);
  render("tds-prog-intro", termine
    ? "Merci d'avoir partagé ces soirées avec nous ! Voici ce que vous avez vu au Théâtre du Rocher cet été."
    : "Toutes les soirées ont lieu au " + esc(F.lieu) + ", du " + deb.getDate() + " " + ML[deb.getMonth()] + " au " + fin.getDate() + " " + ML[fin.getMonth()] + ".");
  render("tds-statut", termine
    ? '<span class="tds-pill">Édition ' + esc(F.edition) + ' terminée · rendez-vous l\'été prochain&nbsp;!</span>'
    : '<span class="tds-pill">' + (avant ? "Du " : "En ce moment · jusqu'au ") + (avant ? deb.getDate() + " " + ML[deb.getMonth()] + " au " : "") + fin.getDate() + " " + ML[fin.getMonth()] + " " + fin.getFullYear() + '</span><a class="tds-btn" href="' + esc(F.billetterie) + '" target="_blank" rel="noopener">Billetterie</a>');
  
  render("tds-tarifs", (F.tarifs || []).map(function (p) {
    return "<li><span>" + esc(p[0]) + (p[2] ? "<small>" + esc(p[2]) + "</small>" : "") + "</span><b>" + esc(p[1]).replace(" ", "&nbsp;") + "</b></li>";
  }).join(""));
  [["tds-billet", F.billetterie], ["tds-fb", F.facebook], ["tds-hs", F.horsSerie]].forEach(function (x) {
    var el = document.getElementById(x[0]);
    if (el) { if (x[1]) el.href = x[1]; else el.hidden = true; }
  });
})();
