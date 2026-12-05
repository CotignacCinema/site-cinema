/* ==========================================================================
   LES TOILES DU SUD — données du festival
   --------------------------------------------------------------------------
   Seul fichier à modifier chaque année pour la page du festival.
   - edition, debut, fin : l'édition en cours (dates au format AAAA-MM-JJ)
   - Avant le festival, les séances s'affichent avec un bouton « Réserver ».
     Une fois la date de fin passée, la page affiche « Rendez-vous l'été
     prochain » et le programme devient un souvenir de l'édition.
   - etiquettes : "Ouverture", "Clôture", "Avant-première", "Ciné-concert",
                  "Grand public", "VOST", "Palme d'Or"…
   ========================================================================== */

window.FESTIVAL = {
  edition: "2026",
  anniversaire: "20 ans",
  debut: "2026-07-17",
  fin: "2026-08-28",
  lieu: "Théâtre du Rocher, Cotignac",
  billetterie: "https://www.les-toiles-du-sud.cotecine.fr/reserver/",
  facebook: "https://www.facebook.com/lestoilesdusud",
  horsSerie: "https://citedesarts.net/wp-content/uploads/2026/06/HS-Les-Toiles-du-Sud-juillet-26.pdf",

  /* --------------------- Soirées au Théâtre du Rocher --------------------- */
  soirees: [
    { date: "2026-07-17", heure: "21h30", titre: "La Bataille de Gaulle — Partie 1", etiquettes: ["Ouverture"] },
    { date: "2026-07-21", heure: "21h30", titre: "De la Comédie-Française", etiquettes: ["Avant-première"] },
    { date: "2026-07-24", heure: "20h30", titre: "Concert « 4 Saisons » + Vivaldi et moi", etiquettes: ["Ciné-concert", "VOST"] },
    { date: "2026-08-09", heure: "21h30", titre: "L'Odyssée", etiquettes: ["Grand public", "VOST"] },
    { date: "2026-08-11", heure: "21h30", titre: "Quelques mots d'amour", etiquettes: ["Avant-première"] },
    { date: "2026-08-13", heure: "21h30", titre: "La Bataille de Gaulle — Partie 2", etiquettes: [] },
    { date: "2026-08-14", heure: "21h30", titre: "Garance", etiquettes: ["Avant-première"] },
    { date: "2026-08-16", heure: "21h30", titre: "De la Comédie-Française", etiquettes: ["Grand public"] },
    { date: "2026-08-17", heure: "21h30", titre: "Les Caprices de l'Enfant Roi", etiquettes: ["Grand public"] },
    { date: "2026-08-18", heure: "21h30", titre: "Fjord", etiquettes: ["Palme d'Or", "Avant-première", "VOST"] },
    { date: "2026-08-28", heure: "21h30", titre: "Le Roi du Game", etiquettes: ["Avant-première", "Clôture"] }
  ],

  /* ------------------------------ Hors les murs ------------------------------ */
  horsLesMurs: [
    { date: "2026-07-16", heure: "21h30", titre: "Conclave", lieu: "Abbaye du Thoronet · Le Thoronet", etiquettes: ["VOST"] },
    { date: "2026-07-18", heure: "21h30", titre: "Arco", lieu: "Jardin Théâtre du Paradou · Le Val", etiquettes: [] },
    { date: "2026-08-21", heure: "21h30", titre: "Le Bleu du Caftan", lieu: "Centre d'art contemporain · Châteauvert", etiquettes: ["VOST"] },
    { date: "2026-09-04", heure: "21h30", titre: "Monty Python, le sens de la vie", lieu: "Théâtre de verdure · Cotignac", etiquettes: ["VOST", "En présence d'Eric Idle"] }
  ],

  /* --------------------------------- Tarifs --------------------------------- */
  tarifs: [
    ["Plein tarif", "12 €"],
    ["Tarif réduit", "11 €", "Demandeurs d'emploi, + de 60 ans, étudiants"],
    ["Moins de 14 ans", "9 €"],
    ["Soirées spéciales", "25 €", "Tarif unique, ciné-concerts"]
  ]
};
