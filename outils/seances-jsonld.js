#!/usr/bin/env node
/* Génère le balisage schema.org des séances (ScreeningEvent) à partir de js/programme.js
   et l'écrit dans index.html, entre les deux commentaires SEANCES-LD.

   À lancer après chaque mise à jour du programme :
     node outils/seances-jsonld.js

   Le balisage est écrit en dur dans la page (pas en JavaScript), pour que Google
   et les assistants IA puissent lire les séances sans exécuter de script.
   Seules les séances à venir (à partir d'aujourd'hui) sont incluses. */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const racine = path.join(__dirname, "..");
const SITE = "https://cotignac-cinema.fr/";

// Charge window.PROGRAMME
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(racine, "js/programme.js"), "utf8"), ctx);
const P = ctx.window.PROGRAMME;
const RESA = P.billetterie || "https://www.cotignac-marcel-pagnol.cotecine.fr/reserver/";

// Décalage horaire de Paris pour une date donnée (+01:00 l'hiver, +02:00 l'été)
function decalage(date, hh, mm) {
  const d = new Date(Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10), hh, mm));
  const nom = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Paris", timeZoneName: "shortOffset" })
    .formatToParts(d).find(p => p.type === "timeZoneName").value; // "GMT+1"
  const h = parseInt(nom.replace("GMT", "") || "0", 10);
  return (h >= 0 ? "+" : "-") + String(Math.abs(h)).padStart(2, "0") + ":00";
}

function debut(date, heure) {
  const m = String(heure).match(/(\d{1,2})\s*h\s*(\d{2})?/i);
  const hh = m ? +m[1] : 20, mm = m && m[2] ? +m[2] : 0;
  return `${date}T${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:00${decalage(date, hh, mm)}`;
}

function duree(infos) {
  const m = String(infos || "").match(/(\d+)\s*h\s*(\d{1,2})?/);
  return m ? `PT${m[1]}H${m[2] ? +m[2] + "M" : ""}` : undefined;
}

const LIEU = {
  "@type": "MovieTheater",
  "name": "Cinéma Marcel Pagnol",
  "url": SITE,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Le Grainage, 8 rue Saint-Joseph",
    "postalCode": "83570",
    "addressLocality": "Cotignac",
    "addressCountry": "FR"
  }
};

const aujourdhui = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(new Date());
const evenements = [];

for (const f of P.films) {
  const film = { "@type": "Movie", "name": f.titre };
  if (f.de) film.director = f.de.split(/,\s*|\s+et\s+/).map(n => ({ "@type": "Person", "name": n }));
  if (f.avec) film.actor = f.avec.split(/,\s*|\s+et\s+/).slice(0, 4).map(n => ({ "@type": "Person", "name": n }));
  if (f.affiche) film.image = SITE + f.affiche.replace(/\?.*$/, "");
  const d = duree(f.infos);
  if (d) film.duration = d;

  for (const s of f.seances || []) {
    if (s.date < aujourdhui) continue;
    const e = {
      "@type": "ScreeningEvent",
      "name": f.titre + (s.version === "VOSTFR" ? " (VOSTFR)" : ""),
      "startDate": debut(s.date, s.heure),
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": LIEU,
      "workPresented": film,
      "organizer": { "@type": "Organization", "name": "Association Cotignac Cinéma", "url": SITE }
    };
    if (f.resume) e.description = f.resume;
    if (s.version === "VOSTFR") e.subtitleLanguage = "fr";
    else e.inLanguage = "fr";
    e.offers = f.gratuit
      ? { "@type": "Offer", "price": "0", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": SITE }
      : { "@type": "Offer", "url": RESA + (f.resa ? "F" + f.resa + "/D" + Math.round(Date.parse(e.startDate) / 1000) + "/" : ""), "availability": "https://schema.org/InStock" };
    evenements.push(e);
  }
}

evenements.sort((a, b) => a.startDate.localeCompare(b.startDate));

const json = JSON.stringify({ "@context": "https://schema.org", "@graph": evenements }, null, 1)
  .replace(/<\//g, "<\\/");
const bloc = `<!-- SEANCES-LD:debut (généré par outils/seances-jsonld.js, ne pas modifier à la main) -->\n` +
  `  <script type="application/ld+json">\n${json}\n  </script>\n  <!-- SEANCES-LD:fin -->`;

const fichier = path.join(racine, "index.html");
let html = fs.readFileSync(fichier, "utf8");
const re = /<!-- SEANCES-LD:debut[\s\S]*?<!-- SEANCES-LD:fin -->/;
if (re.test(html)) html = html.replace(re, bloc);
else html = html.replace("</head>", "  " + bloc + "\n</head>");
fs.writeFileSync(fichier, html);

console.log(`${evenements.length} séances à venir écrites dans index.html (à partir du ${aujourdhui}).`);
