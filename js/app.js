/* Affichage automatique du programme — pas besoin de modifier ce fichier. */
(function () {
  var P = window.PROGRAMME || { films: [] };
  var tones = ["t-red", "t-dark", "t-wine", "t-gold"];
  var JOURS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  var JOURS_LONGS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var LABELS = { "avant-premiere": "Avant-première", "social-club": "Film Social Club", "coup-de-coeur": "Coup de cœur", "cine-diner": "Ciné-dîner", "cine-debat": "Ciné-débat · gratuit" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function toDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var now = new Date();
  var today = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  function court(iso) { var d = toDate(iso); return JOURS[d.getDay()] + " " + pad(d.getDate()) + "/" + pad(d.getMonth() + 1); }
  function long(iso) { var d = toDate(iso); return JOURS_LONGS[d.getDay()] + " " + d.getDate() + " " + MOIS[d.getMonth()]; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // Une séance du jour disparaît dès que son heure de début est passée
  function minutes(h) { var m = /(\d{1,2})\s*h\s*(\d{0,2})/i.exec(h || ""); return m ? (+m[1]) * 60 + (+(m[2] || 0)) : 0; }
  var maintenant = now.getHours() * 60 + now.getMinutes();
  function aVenir(s) { return s.date > today || (s.date === today && minutes(s.heure) > maintenant); }
  function key(s) { return s.date + " " + (s.heure.length < 4 ? "0" + s.heure : s.heure); }

  // Films avec au moins une séance à venir (les séances passées disparaissent toutes seules)
  var films = (P.films || []).map(function (f, i) {
    var a = (f.seances || []).filter(aVenir)
      .sort(function (x, y) { return key(x) < key(y) ? -1 : 1; });
    return Object.assign({}, f, { id: i, avenir: a, prochaine: a[0] });
  }).filter(function (f) { return f.prochaine; })
    .sort(function (a, b) { return key(a.prochaine) < key(b.prochaine) ? -1 : 1; });

  var RESA = P.billetterie || "https://www.cotignac-marcel-pagnol.cotecine.fr/reserver/";
  // Heure exacte d'une séance (heure de Paris) en secondes Unix, comme dans les adresses Cotécine (…/F123/D1798653600/)
  function tsParis(date, heure) {
    var m = /(\d{1,2})\s*h\s*(\d{0,2})/i.exec(heure || ""); if (!m) return 0;
    var p = date.split("-"), utc = Date.UTC(+p[0], +p[1] - 1, +p[2], +m[1], +(m[2] || 0));
    var off = 0;
    try {
      var n = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Paris", timeZoneName: "shortOffset" })
        .formatToParts(new Date(utc)).filter(function (x) { return x.type === "timeZoneName"; })[0].value; // « GMT+1 »
      off = parseInt(n.replace("GMT", "") || "0", 10) || 0;
    } catch (e) { off = (+p[1] >= 4 && +p[1] <= 10) ? 2 : 1; }
    return Math.round(utc / 1000) - off * 3600;
  }
  // Lien de réservation : la séance précise si on la connaît, sinon la page du film
  function resaUrl(f, s) {
    if (!f || !f.resa) return RESA;
    var u = RESA + "F" + encodeURIComponent(f.resa) + "/";
    var t = s ? tsParis(s.date, s.heure) : 0;
    return t ? u + "D" + t + "/" : u;
  }
  function resaBtn(f, cls, s) {
    if (!s && f.avenir && f.avenir.length === 1) s = f.avenir[0];
    if (f.gratuit) return '<span class="' + (cls || "btn-resa") + ' entree-libre">Entrée libre</span>';
    return '<a class="' + (cls || "btn-resa") + '" href="' + esc(resaUrl(f, s)) + '" target="_blank" rel="noopener">Réserver</a>';
  }

  function seanceTxt(s) { return court(s.date) + " · " + s.heure + (s.version ? " · " + s.version : ""); }

  function poster(f, i, labelForce) {
    var label = labelForce || LABELS[f.type];
    if (f.flyer) {
      return '<div class="poster poster-flyer"><img src="' + esc(f.flyer) + '" alt="Affiche de l\'avant-première : ' + esc(f.titre) + '" loading="lazy"></div>';
    }
    var img = f.affiche
      ? '<img src="' + esc(f.affiche) + '" alt="Affiche : ' + esc(f.titre) + '" loading="lazy">'
      : '<span class="poster-title">' + esc(f.titre) + "</span>";
    return '<div class="poster ' + tones[i % tones.length] + '">' +
      (label ? '<span class="badge">' + label + "</span>" : "") +
      img + "</div>";
  }

  // Bandes-annonces : « bande » peut être un identifiant YouTube unique,
  // ou { VF: "…", VOSTFR: "…" } pour avoir la bande-annonce dans la langue de la séance.
  function baDe(f, version) {
    if (!f.bande) return "";
    if (typeof f.bande === "string") return f.bande;
    return f.bande[version] || f.bande.VF || f.bande.VOSTFR || "";
  }
  function baListe(f) { // [[libellé, id], …] pour la fiche
    if (!f.bande) return [];
    if (typeof f.bande === "string") return [["", f.bande]];
    var vus = {}; (f.avenir.length ? f.avenir : f.seances || []).forEach(function (s) { if (s.version) vus[s.version] = 1; });
    var l = Object.keys(f.bande).filter(function (v) { return vus[v]; }).map(function (v) { return [v === "VOSTFR" ? "VOST" : v, f.bande[v]]; });
    if (!l.length) l = [["", baDe(f)]];
    if (l.length === 1) l[0][0] = "";
    return l;
  }
  function boutonBA(f, version) {
    var id = baDe(f, version); if (!id) return "";
    return '<a class="card-ba" href="https://www.youtube.com/watch?v=' + esc(id) + '" target="_blank" rel="noopener" data-film="' + f.id + '" data-ba="1" data-version="' + esc(version || "") + '"><span class="ba-voir">Voir la </span>bande-annonce</a>';
  }

  function card(f, i) {
    var times = f.avenir.map(function (s) {
      return '<span class="time">' + esc(seanceTxt(s)) + "</span>";
    }).join("");
    return '<article class="film-card">' +
      '<button class="card-btn" data-film="' + f.id + '" aria-label="Voir la fiche du film ' + esc(f.titre) + '">' +
      poster(f, i) + "</button>" +
      boutonBA(f, (f.prochaine || {}).version) +
      '<div class="film-body"><h3>' + esc(f.titre) + "</h3>" +
      '<p class="meta">' + esc(f.infos) + "</p>" +
      '<div class="times">' + times + "</div>" +
      '<div class="card-actions">' + resaBtn(f) +
      '<button class="more" data-film="' + f.id + '">Infos →</button>' +
      "</div></div></article>";
  }

  function render(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  var ap = films.filter(function (f) { return f.type === "avant-premiere"; });
  var autres = films.filter(function (f) { return f.type !== "avant-premiere"; });

  render("liste-avant-premieres", ap.map(card).join("") ||
    '<p class="empty">Pas d\'avant-première annoncée pour le moment. Inscrivez-vous à la newsletter pour être prévenu.</p>');
  render("liste-affiche", autres.map(card).join("") ||
    '<p class="empty">Le prochain programme arrive bientôt.</p>');
  if (P.periode) render("periode", esc(P.periode));

  // Horaires des séances : jours cliquables
  var jours = {};
  films.forEach(function (f) {
    f.avenir.forEach(function (s) { (jours[s.date] = jours[s.date] || []).push({ f: f, s: s }); });
  });
  var dates = Object.keys(jours).sort();
  var JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  var MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  render("jours", dates.map(function (d, i) {
    var x = toDate(d);
    return '<button class="jour" role="tab" data-date="' + d + '" aria-selected="' + (i === 0) + '">' +
      '<span class="j-nom">' + (d === today ? "Auj." : JC[x.getDay()]) + "</span>" +
      '<span class="j-num">' + pad(x.getDate()) + "</span>" +
      '<span class="j-mois">' + MC[x.getMonth()] + "</span></button>";
  }).join(""));

  function showDay(d) {
    var parFilm = {};
    (jours[d] || []).forEach(function (x) { (parFilm[x.f.id] = parFilm[x.f.id] || { f: x.f, s: [] }).s.push(x.s); });
    var liste = Object.keys(parFilm).map(function (k) { return parFilm[k]; })
      .sort(function (a, b) { return key(a.s[0]) < key(b.s[0]) ? -1 : 1; });
    var titre = document.getElementById("jour-titre");
    if (titre) titre.textContent = (d === today ? "Aujourd'hui · " : "") + cap(long(d));
    render("seances-jour", liste.map(function (x) {
      var f = x.f, label = LABELS[f.type];
      var parts = (f.infos || "").split("|").map(function (t) { return t.trim(); });
      var genres = (parts[1] || "").split(",").map(function (g) { return g.trim(); }).filter(Boolean);
      // étiquettes propres à une séance (ex. ciné-dîner)
      var extra = x.s.map(function (s) { return LABELS[s.type]; }).filter(function (l2, i, a) { return l2 && l2 !== LABELS[f.type] && a.indexOf(l2) === i; });
      var tags = (label ? '<span class="sj-tag sj-tag-red">' + label + "</span>" : "") +
        extra.map(function (l2) { return '<span class="sj-tag sj-tag-red">' + l2 + "</span>"; }).join("") +
        genres.map(function (g) { return '<span class="sj-tag">' + esc(g) + "</span>"; }).join("");
      var thumb = f.affiche ? '<img src="' + esc(f.affiche) + '" alt="" loading="lazy">' : '<span class="sj-ph ' + tones[f.id % tones.length] + '"></span>';
      var hours = x.s.sort(function (a, b) { return key(a) < key(b) ? -1 : 1; }).map(function (s) {
        if (f.gratuit) return '<span class="sj-time sj-libre"><span class="t-h">' + esc(s.heure) + '</span><span class="t-v">' + esc(s.version || "VF") + '</span><span class="t-r">Entrée libre</span></span>';
        return '<a class="sj-time" href="' + esc(resaUrl(f, s)) + '" target="_blank" rel="noopener" aria-label="Réserver ' + esc(f.titre) + " à " + esc(s.heure) + '">' +
          '<span class="t-h">' + esc(s.heure) + '</span><span class="t-v">' + esc(s.version || "VF") + '</span><span class="t-r">Réserver</span></a>';
      }).join("");
      var meta = [parts[2], parts[3], parts[0]].filter(Boolean).join(" · ");
      return '<article class="sj-film">' +
        '<button class="sj-thumb" data-film="' + f.id + '" aria-label="Fiche du film ' + esc(f.titre) + '">' + thumb + "</button>" +
        '<div class="sj-info"><div class="sj-tags">' + tags + "</div>" +
        '<h3><button class="sj-title" data-film="' + f.id + '">' + esc(f.titre) + "</button></h3>" +
        (f.de && f.titre !== "Film surprise" ? '<p class="sj-de">De ' + esc(f.de) + "</p>" : "") +
        (f.avec ? '<p class="sj-avec">' + (/^(Avec|Voix|Narration)/.test(f.avec) ? "" : "Avec ") + esc(f.avec) + "</p>" : "") +
        '<p class="sj-meta">' + esc(meta) + "</p></div>" +
        '<div class="sj-times">' + hours + "</div></article>";
    }).join("") || '<p class="empty">Aucune séance ce jour-là.</p>');
    [].forEach.call(document.querySelectorAll(".jour"), function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-date") === d);
    });
  }
  var jl = document.getElementById("jours");
  if (jl) {
    jl.addEventListener("click", function (e) {
      var b = e.target.closest(".jour"); if (!b) return;
      var d = b.getAttribute("data-date"); showDay(d);
      // l'adresse garde le jour choisi (horaires.html#2026-12-27), pratique à partager
      try { history.replaceState(null, "", "#" + d); } catch (err) {}
    });
    [].forEach.call(document.querySelectorAll(".jours-nav"), function (btn) {
      btn.addEventListener("click", function () {
        jl.scrollBy({ left: (btn.classList.contains("next") ? 1 : -1) * jl.clientWidth * 0.8, behavior: "smooth" });
      });
    });
  }
  // jour demandé dans l'adresse (horaires.html#2026-12-27), sinon le premier jour
  var jourDemande = decodeURIComponent((location.hash || "").slice(1));
  if (dates.length) {
    var j0 = dates.indexOf(jourDemande) >= 0 ? jourDemande : dates[0];
    showDay(j0);
    var bj = jl && jl.querySelector('.jour[data-date="' + j0 + '"]');
    if (bj && j0 !== dates[0]) bj.scrollIntoView({ block: "nearest", inline: "center" });
  }
  else render("seances-jour", '<p class="empty">Aucune séance programmée pour le moment.</p>');

  // Encart du haut : « Séances aujourd'hui » s'il y en a, sinon « Prochaines séances »
  function carteSeances(f, ss, i, avecDate) {
    var times = ss.map(function (s) {
      return '<span class="time">' + esc((avecDate ? court(s.date) + " · " : "") + s.heure + (s.version ? " · " + s.version : "")) + "</span>";
    }).join("");
    return '<article class="film-card">' +
      '<button class="card-btn" data-film="' + f.id + '" aria-label="Voir la fiche du film ' + esc(f.titre) + '">' +
      poster(f, i) + "</button>" +
      boutonBA(f, (ss[0] || {}).version) +
      '<div class="film-body"><h3>' + esc(f.titre) + "</h3>" +
      '<p class="meta">' + esc(f.infos) + "</p>" +
      '<div class="times">' + times + "</div>" +
      '<div class="card-actions">' + resaBtn(f, null, ss.length === 1 ? ss[0] : null) +
      '<button class="more" data-film="' + f.id + '">Infos →</button>' +
      "</div></div></article>";
  }
  var boxP = document.getElementById("liste-prochaines");
  if (boxP) {
    var titreP = document.getElementById("prochaines-titre");
    if (jours[today]) {
      if (titreP) titreP.textContent = "Séances aujourd'hui";
      var pf = {}, ordre = [];
      jours[today].slice().sort(function (a, b) { return key(a.s) < key(b.s) ? -1 : 1; }).forEach(function (x) {
        if (!pf[x.f.id]) { pf[x.f.id] = { f: x.f, s: [] }; ordre.push(x.f.id); }
        pf[x.f.id].s.push(x.s);
      });
      boxP.innerHTML = ordre.map(function (id, i) { return carteSeances(pf[id].f, pf[id].s, i, false); }).join("");
    } else if (films.length) {
      // le prochain jour de séances, avec toutes ses séances
      var jour = Object.keys(jours).sort()[0];
      var dm = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      var demain = dm.getFullYear() + "-" + pad(dm.getMonth() + 1) + "-" + pad(dm.getDate());
      if (titreP) titreP.textContent = jour === demain ? "Séances demain" : "Prochaines séances · " + cap(long(jour));
      var pj = {}, ordreJ = [];
      jours[jour].slice().sort(function (a, b) { return key(a.s) < key(b.s) ? -1 : 1; }).forEach(function (x) {
        if (!pj[x.f.id]) { pj[x.f.id] = { f: x.f, s: [] }; ordreJ.push(x.f.id); }
        pj[x.f.id].s.push(x.s);
      });
      boxP.innerHTML = ordreJ.map(function (id, i) { return carteSeances(pj[id].f, pj[id].s, i, false); }).join("");
    } else {
      var secP = document.getElementById("prochaines"); if (secP) secP.hidden = true;
    }
  }

  // Actualisation automatique : à l'heure de la prochaine séance du jour, puis à minuit
  (function () {
    var cibles = [];
    films.forEach(function (f) { f.avenir.forEach(function (x) { if (x.date === today) cibles.push(minutes(x.heure)); }); });
    var prochaine = cibles.length ? Math.min.apply(null, cibles) : 24 * 60;
    var attente = (prochaine - maintenant) * 60000 - now.getSeconds() * 1000 + 5000;
    function recharger() {
      var d = document.getElementById("fiche");
      if (d && d.open) { setTimeout(recharger, 60000); return; } // on n'interrompt pas une fiche ouverte
      location.reload();
    }
    setTimeout(recharger, Math.max(attente, 5000));
  })();

  // Prochains rendez-vous (page Évènements) : Film Social Club, ciné-dîners, ciné-débats
  var rdv = [];
  films.forEach(function (f) {
    f.avenir.forEach(function (x) {
      var genre = x.type === "cine-diner" || x.type === "cine-debat" ? x.type : (f.type === "social-club" ? "social-club" : "");
      if (genre) rdv.push({ f: f, s: x, genre: genre });
    });
  });
  rdv.sort(function (a, b) { return key(a.s) < key(b.s) ? -1 : 1; });
  render("liste-rendez-vous", rdv.map(function (r, i) {
    var f = r.f;
    return '<article class="film-card rdv-card">' +
      '<button class="card-btn" data-film="' + f.id + '" aria-label="Voir la fiche du film ' + esc(f.titre) + '">' +
      poster(f, i, LABELS[r.genre]) + "</button>" +
      boutonBA(f, r.s.version) +
      '<div class="film-body"><h3>' + esc(f.titre) + "</h3>" +
      '<p class="rdv-date">' + esc(cap(long(r.s.date))) + " · " + esc(r.s.heure) + (r.s.version ? " · " + esc(r.s.version) : "") + "</p>" +
      '<div class="card-actions">' + resaBtn(f, null, r.s) +
      '<button class="more" data-film="' + f.id + '">Infos →</button>' +
      "</div></div></article>";
  }).join("") || '<p class="empty">Les prochains rendez-vous seront bientôt annoncés.</p>');

  // Prochain Film Social Club
  var fsc = films.filter(function (f) { return f.type === "social-club"; })[0];
  if (fsc) render("fsc-next", 'Prochaine séance : <button class="fsc-lien" data-film="' + fsc.id + '">' + esc(fsc.titre) + "</button>, " + long(fsc.prochaine.date) + " à " + esc(fsc.prochaine.heure) + ".");

  // Festivals : logo officiel s'il est déposé dans img/festivals/, sinon le nom en toutes lettres
  var FESTIVALS = {
    "Cannes": { nom: "Festival de Cannes", logo: "img/festivals/cannes.png" },
    "Venise": { nom: "Mostra de Venise", logo: "img/festivals/venise.png" },
    "Berlin": { nom: "Berlinale", logo: "img/festivals/berlin.png" },
    "Toronto": { nom: "Festival de Toronto", logo: "img/festivals/toronto.png" },
    "Locarno": { nom: "Festival de Locarno", logo: "" },
    "Angoulême": { nom: "Festival du film francophone d'Angoulême", logo: "" }
  };
  function festivalInfo(nom) { return nom ? (FESTIVALS[nom] || { nom: "Festival de " + nom, logo: "" }) : null; }
  // Ligne texte : le prix reçu, ou « Sélection », puis le nom du festival
  // Statut et labels AFCAE (champ « afcae » du programme)
  var AFCAE = {
    reco: ["Recommandé Art et Essai", "afcae-reco"],
    rd: ["Label Recherche & Découverte", "afcae-label"],
    jp: ["Label Jeune Public", "afcae-label"],
    pr: ["Label Patrimoine & Répertoire", "afcae-label"],
    inedits: ["Soutien AFCAE Inédits", "afcae-soutien"],
    "1525": ["Soutien AFCAE Coup de cœur 15-25", "afcae-soutien"],
    sjp: ["Soutien AFCAE Jeune Public", "afcae-soutien"],
    rep: ["Soutien AFCAE Répertoire", "afcae-soutien"]
  };
  function afcaeBadges(codes) {
    if (!codes) return "";
    var html = String(codes).split(/\s+/).map(function (c) {
      var b = AFCAE[c];
      return b ? '<li class="' + b[1] + '"><img src="img/labels/' + c + '.png" alt="' + esc(b[0]) + '" title="' + esc(b[0]) + '" loading="lazy"></li>' : "";
    }).join("");
    return html ? '<ul class="afcae-badges" aria-label="Art et Essai">' + html + "</ul>" : "";
  }
  function festivalTexte(nom, prix) {
    var F = festivalInfo(nom); if (!F) return "";
    return '<p class="fest-nom' + (prix ? " fest-prix" : "") + '">' + (prix ? esc(prix) : "Sélection") + " · " + esc(F.nom) + "</p>";
  }
  // Logo du festival, centré sous l'affiche
  function festivalLogo(nom) {
    var F = festivalInfo(nom); if (!F || !F.logo) return "";
    return '<img class="fest-logo" src="' + esc(F.logo) + '" alt="' + esc(F.nom) + '" onerror="this.remove()">';
  }

  // Fiche film (fenêtre)
  var dlg = document.getElementById("fiche");
  var apercuBA = !/^https?:$/.test(location.protocol) || /claude|anthropic/.test(location.hostname);
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-film]");
    if (!b || !dlg) return;
    var veutBA = b.hasAttribute("data-ba");
    if (veutBA && apercuBA) return; // aperçu : la bande-annonce s'ouvre sur YouTube
    if (veutBA) e.preventDefault();
    var f = films.filter(function (x) { return String(x.id) === b.getAttribute("data-film"); })[0];
    if (!f) return;
    var label = LABELS[f.type];
    dlg.querySelector(".fiche-body").innerHTML =
      ((f.affiche || f.festival) ? '<div class="fiche-aside">' +
        (f.affiche ? '<img class="fiche-poster" src="' + esc(f.affiche) + '" alt="Affiche : ' + esc(f.titre) + '">' : "") +
        (f.affiche ? baListe(f).map(function (x) { return '<a class="fiche-play fiche-ba" href="https://www.youtube.com/watch?v=' + esc(x[1]) + '" target="_blank" rel="noopener" data-bande="' + esc(x[1]) + '">Bande-annonce' + (x[0] ? " " + x[0] : "") + "</a>"; }).join("") : "") +
        festivalLogo(f.festival) + "</div>" : "") +
      (label ? '<p class="kicker">' + label + "</p>" : "") +
      "<h2>" + esc(f.titre) + "</h2>" +
      (f.de ? '<p class="credits">' + (f.titre === "Film surprise" ? "" : "De ") + esc(f.de) + "</p>" : "") +
      (f.avec ? '<p class="credits">' + (/^(Avec|Voix|Narration)/.test(f.avec) ? "" : "Avec ") + esc(f.avec) + "</p>" : "") +
      '<p class="meta">' + esc(f.infos) + "</p>" +
      festivalTexte(f.festival, f.prix) +
      afcaeBadges(f.afcae) +
      "<p>" + esc(window.LANGUE === "en" && f.resumeEN ? f.resumeEN : f.resume) + "</p>" +
      '<h3>Séances</h3><ul class="fiche-seances">' + f.avenir.map(function (s) {
        var txt = cap(long(s.date)) + " · <b>" + esc(s.heure) + "</b>" + (s.version ? " · " + esc(s.version) : "") + (LABELS[s.type] ? " · " + LABELS[s.type] : "");
        if (f.gratuit || !f.resa) return "<li>" + txt + "</li>";
        return '<li><a class="fiche-seance" href="' + esc(resaUrl(f, s)) + '" target="_blank" rel="noopener">' + txt + ' <span class="fiche-seance-r">Réserver →</span></a></li>';
      }).join("") + "</ul>" +
      '<div class="fiche-foot">' + resaBtn(f, "btn btn-red fiche-resa") +
      (!f.affiche ? baListe(f).map(function (x) { return '<a class="btn btn-red fiche-play" href="https://www.youtube.com/watch?v=' + esc(x[1]) + '" target="_blank" rel="noopener" data-bande="' + esc(x[1]) + '">Voir la bande-annonce' + (x[0] ? " " + x[0] : "") + "</a>"; }).join("") : "") +
      "</div>";
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    if (veutBA && baDe(f, b.getAttribute("data-version"))) lancerBA(baDe(f, b.getAttribute("data-version")));
  });
  // Bande-annonce : lecteur YouTube (sans cookie) chargé seulement au clic
  function lancerBA(id) {
    var body = dlg.querySelector(".fiche-body");
    var old = body.querySelector(".bande-player"); if (old) old.remove();
    var box = document.createElement("div");
    box.className = "bande-player";
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0&modestbranding=1" title="Bande-annonce" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    body.insertBefore(box, body.firstChild);
    dlg.scrollTop = 0;
  }
  document.addEventListener("click", function (e) {
    var p = e.target.closest(".fiche-play");
    if (!p || apercuBA || !dlg) return;
    e.preventDefault();
    lancerBA(p.getAttribute("data-bande"));
  });
  if (dlg) {
    dlg.addEventListener("close", function () { var v = dlg.querySelector(".bande-player"); if (v) v.remove(); });
    dlg.querySelector(".fiche-close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  // Menu mobile
  var btn = document.querySelector(".burger");
  var nav = document.getElementById("menu");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); }
    });
  }

  // Aperçu des partenaires sur l'accueil (8 logos tirés au hasard)
  var ap = document.getElementById("apercu-partenaires");
  if (ap && window.PARTENAIRES) {
    var lp = window.PARTENAIRES.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 8);
    ap.innerHTML = lp.map(function (p) {
      return '<a class="logo-mini" href="partenaires.html"><img src="' + esc(p.logo) + '" alt="' + esc(p.nom) + '" loading="lazy"></a>';
    }).join("");
  }

  var y = document.getElementById("annee");
  if (y) y.textContent = now.getFullYear();
})();

/* Mini-carte OpenStreetMap dans « Adresse » : affichée directement (pas de cookie de suivi,
   donc pas besoin de bandeau). Dans l'aperçu, où les cartes externes sont bloquées,
   on garde le dessin de carte, qui ouvre le plan au clic. */
(function () {
  var box = document.querySelector(".mini-map");
  if (!box) return;
  var apercu = !/^https?:$/.test(location.protocol) || /claude|anthropic/.test(location.hostname);
  if (apercu) return;
  var f = document.createElement("iframe");
  f.src = box.getAttribute("data-embed");
  f.title = "Plan d'accès au Cinéma Marcel Pagnol";
  f.loading = "lazy";
  f.referrerPolicy = "no-referrer";
  box.appendChild(f);
})();

/* Formulaire de contact : envoi direct via Formspree (messages reçus par e-mail).
   Si l'envoi est impossible (aperçu, hors connexion…), on bascule sur la messagerie du visiteur. */
(function () {
  var form = document.getElementById("form-contact");
  if (!form) return;
  var FORMSPREE = "https://formspree.io/f/xkjbwzwz";
  var DEST = "cotignaccinema@gmail.com";
  var statut = form.querySelector(".contact-statut");
  var bouton = form.querySelector("button[type=submit]");
  function dire(classe, texte) { statut.className = "contact-statut " + classe; statut.textContent = texte; }
  function viaMessagerie(nom, email, msg) {
    var url = "mailto:" + DEST + "?subject=" + encodeURIComponent("Message du site — " + nom) +
      "&body=" + encodeURIComponent(msg + "\n\n—\n" + nom + "\n" + email);
    try { window.location.href = url; } catch (err) {}
    dire("ok", "Votre messagerie s'ouvre avec le message prêt à envoyer. Si rien ne s'ouvre, écrivez-nous directement à " + DEST + ".");
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = form.email.value.trim(), nom = form.nom.value.trim(), msg = form.message.value.trim();
    var manque = [];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) manque.push("une adresse e-mail valide");
    if (!nom) manque.push("votre nom");
    if (!msg) manque.push("un message");
    if (manque.length) { dire("erreur", "Merci d'indiquer " + manque.join(", ") + "."); return; }
    if (form._gotcha && form._gotcha.value) return;
    var data = new FormData();
    data.append("email", email); data.append("nom", nom); data.append("message", msg);
    data.append("_subject", "Message du site — " + nom);
    bouton.disabled = true; dire("", "Envoi en cours…");
    fetch(FORMSPREE, { method: "POST", body: data, headers: { "Accept": "application/json" } })
      .then(function (r) {
        bouton.disabled = false;
        if (r.ok) { form.reset(); dire("ok", "Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement."); }
        else { dire("erreur", "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous directement à " + DEST + "."); }
      })
      .catch(function () { bouton.disabled = false; viaMessagerie(nom, email, msg); });
  });
})();

