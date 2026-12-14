/* Version anglaise du site — bouton FR / EN dans le bandeau.
   Le choix est mémorisé dans le navigateur du visiteur (ou forcé avec ?lang=en / ?lang=fr).
   Seule l'interface est traduite : les titres et résumés des films restent en français.
   Pour traduire une nouvelle phrase fixe du site, ajoutez une ligne « "texte français": "English text" » dans T. */
(function () {
  var q = (location.search.match(/[?&]lang=(fr|en)\b/) || [])[1], LANG = q || "fr";
  try {
    if (q) localStorage.setItem("langue", q);
    else LANG = localStorage.getItem("langue") || "fr";
  } catch (e) {}
  window.LANGUE = LANG;
  document.documentElement.lang = LANG;

  var T = {
    // Bandeau, menu, pied de page
    "Horaires": "Showtimes", "Évènements": "Events", "Toiles du Sud": "Toiles du Sud", "Le cinéma": "The cinema",
    "Partenaires": "Partners", "Infos": "Info", "Ouvrir le menu": "Open menu", "Cinéma Marcel Pagnol, accueil": "Cinéma Marcel Pagnol, home",
    "Revenir en haut de la page": "Back to top", "Liens utiles": "Useful links",
    "Le cinéma · Nous soutenir": "The cinema · Support us", "Nos partenaires": "Our partners", "Mentions légales": "Legal notice",
    "Confidentialité": "Privacy", "Programme à imprimer": "Printable programme",
    "Facebook du Cinéma Marcel Pagnol": "Cinéma Marcel Pagnol on Facebook", "Instagram du Cinéma Marcel Pagnol": "Cinéma Marcel Pagnol on Instagram",

    // Accueil
    "Séances aujourd'hui": "Today's screenings", "Séances demain": "Tomorrow's screenings", "Prochaines séances": "Upcoming screenings",
    "À l'affiche": "Now showing", "Avant-premières": "Previews", "Avant-première": "Preview", "Avant-première surprise": "Surprise preview",
    "Film surprise": "Surprise film", "Coup de cœur": "Staff pick",
    "Des films en exclusivité, avant leur sortie. Séances uniques, places limitées : pensez à réserver !":
      "Exclusive screenings of films before their release. One-off shows with limited seats: book ahead!",
    "Film Social Club, ciné-dîners, séances enfants : tous nos rendez-vous →": "Film Social Club, dinner screenings, kids' screenings: all our events →",
    "Les films": "The films", "Horaires des séances": "Showtimes", "Réserver": "Book", "Entrée libre": "Free entry", "Infos →": "Details →",
    "Voir la": "Watch the", "bande-annonce": "trailer", "Bande-annonce": "Trailer", "Voir la bande-annonce": "Watch the trailer",
    "Jours précédents": "Previous days", "Choisir un jour": "Choose a day", "Jours suivants": "Next days",
    "Aucune séance ce jour-là.": "No screenings on this day.", "Aucune séance programmée pour le moment.": "No screenings scheduled yet.",
    "Le prochain programme arrive bientôt.": "The next programme is coming soon.",
    "Pas d'avant-première annoncée pour le moment. Inscrivez-vous à la newsletter pour être prévenu.":
      "No previews announced yet. Sign up to the newsletter to hear about them first.",
    "Fiche du film": "Film details", "Fermer": "Close", "Séances": "Screenings",
    "Les Toiles du Sud, 20 ans": "Les Toiles du Sud, 20 years",
    "Chaque été depuis 2006, le Théâtre du Rocher de Cotignac devient un cinéma en plein air : avant-premières, films grand public et ciné-concerts sous les étoiles du Haut-Var.":
      "Every summer since 2006, Cotignac's Théâtre du Rocher becomes an open-air cinema: previews, crowd-pleasers and live-music screenings under the stars of the Haut-Var.",
    "Découvrir le festival →": "Discover the festival →",

    // Infos pratiques
    "Infos pratiques": "Practical information", "Adresse": "Address", "Ouvrir le plan": "Open the map",
    "Itinéraire avec Google Maps →": "Directions with Google Maps →", "Plan d'accès au Cinéma Marcel Pagnol": "Map to the Cinéma Marcel Pagnol",
    "Accessibilité": "Accessibility", "Salle accessible aux personnes à mobilité réduite, avec ascenseur.": "Wheelchair accessible, with a lift.",
    "Tarifs": "Prices", "Plein tarif": "Full price", "Tarif réduit": "Reduced price", "Tarif réduit pour :": "Reduced price for:",
    "Les moins de 25 ans": "Under 25s", "Les plus de 60 ans": "Over 60s", "Les demandeur·euses d’emploi": "Jobseekers",
    "Les intermittent·es du spectacle": "Performing arts workers (intermittents)", "Les bénéficiaires du RSA": "RSA benefit recipients",
    "Moins de 14 ans": "Under 14s", "Réserver →": "Book →", "Prochains rendez-vous": "Upcoming events", "Film Social Club, ciné-dîners et ciné-débats : les prochaines dates.": "Film Social Club, dinner screenings and film discussions: the next dates.", "Les prochains rendez-vous seront bientôt annoncés.": "The next events will be announced soon.", "Ciné-débat": "Film & discussion", "Rencontre": "Talk", "Un film suivi d'une discussion avec un ou une invité·e.": "A film followed by a discussion with a guest.", "Nouveaux tarifs au 1er janvier 2027": "New prices from 1 January 2027", "Plein tarif 8 € · Tarif réduit 7 €": "Full price €8 · Reduced price €7", "Avec la carte d'abonnement, la place reste à 6 €.": "With the season card, a ticket stays at €6.", "Carte abonnement": "Season card", "Création de la carte": "Card fee", "Puis rechargez-la :": "Then top it up:",
    "6 places": "6 tickets", "10 places": "10 tickets", "Acheter ses places en ligne →": "Buy tickets online →",
    "Contact": "Contact", "Téléphone :": "Phone:", "E-mail :": "Email:", "S'abonner à notre newsletter": "Subscribe to our newsletter",
    "Une suggestion, une question, n'hésitez pas à nous contacter": "A suggestion or a question? Get in touch",
    "E-mail": "Email", "Nom": "Name", "Message": "Message", "Envoyer le message": "Send message",
    "Vos informations servent uniquement à répondre à votre demande.": "Your details are only used to reply to your request.",
    "En savoir plus sur vos données": "More about your data",
    "Pour tout savoir sur la programmation, les avant-premières et les évènements spéciaux, abonnez-vous à notre newsletter.":
      "Subscribe to our newsletter to hear about the programme, previews and special events.",
    "Votre adresse e-mail": "Your email address", "S'abonner": "Subscribe", "Gratuit, désinscription en un clic.": "Free, unsubscribe in one click.",
    "Vos données": "Your data", "Envoi en cours…": "Sending…",
    "Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement.": "Thank you! Your message has been sent, we'll get back to you soon.",
    "Merci d'indiquer une adresse e-mail valide.": "Please enter a valid email address.",
    "Dernière étape : confirmez votre inscription sur la page qui vient de s'ouvrir.": "Last step: confirm your subscription on the page that just opened.",

    // Labels et festivals
    "Recommandé Art et Essai": "Recommended Art et Essai (arthouse)", "Label Recherche & Découverte": "Research & Discovery label",
    "Label Jeune Public": "Young Audiences label", "Label Patrimoine & Répertoire": "Heritage & Repertory label",
    "Soutien AFCAE Inédits": "AFCAE support: Unreleased films", "Soutien AFCAE Coup de cœur 15-25": "AFCAE support: 15-25 pick",
    "Soutien AFCAE Jeune Public": "AFCAE support: Young Audiences", "Soutien AFCAE Répertoire": "AFCAE support: Repertory",
    "Festival de Cannes": "Cannes Film Festival", "Festival de Locarno": "Locarno Film Festival", "Festival du film francophone d'Angoulême": "Angoulême Francophone Film Festival", "Mostra de Venise": "Venice Film Festival", "Festival de Toronto": "Toronto Film Festival",

    // Évènements
    "Nos rendez-vous": "Our events", "Tarif 10 € (Film & apéritif)": "€10 (film & drinks)", "Prochaine séance :": "Next screening:",
    "1 fois par mois, on se retrouve pour voir un film autour d'un thème, puis on en discute ensemble, avec un ou une invité·e qui connaît bien le sujet.":
      "Once a month, we meet to watch a film around a theme, then talk about it together with a guest who knows the subject well.",
    "Pas besoin d'être cinéphile, que vous ayez 18 ou 80 ans, l'idée est d'échanger, de débattre, et d'apprendre de nouvelles choses !":
      "No need to be a film buff: whether you're 18 or 80, the idea is to share, debate and learn something new!",
    "On finit en beauté sur un petit apéro pour prolonger la discussion, rencontrer du monde et partager son avis.":
      "We round things off with drinks, to carry on the conversation, meet people and share our thoughts.",
    "Soirée spéciale": "Special evening", "Ciné-dîner": "Dinner & a film", "Ciné-débat · gratuit": "Film & discussion · free",
    "Un film et un repas à thème, pour prolonger la séance autour d'une table.": "A film and a themed meal, to carry on the evening around the table.",
    "Voir les dates →": "See the dates →", "Jeune public": "Young audiences", "Séances enfants": "Kids' screenings",
    "Des films adaptés aux plus jeunes, et des animations pendant les vacances.": "Films for younger viewers, with activities during the school holidays.",
    "Programme →": "Programme →", "Écoles, centres de loisirs, associations, groupes": "Schools, youth centres, associations, groups",
    "Scolaires et groupes": "Schools and groups",
    "Le cinéma accueille les classes et les groupes, jusqu'à 54 personnes, pour des séances sur réservation, en journée. On choisit ensemble le film, la date et l'horaire, et la séance peut être suivie d'un échange autour du film.":
      "The cinema welcomes classes and groups of up to 54 people for daytime screenings by reservation. We choose the film, date and time together, and the screening can be followed by a discussion.",
    "Salle partenaire des dispositifs": "Partner venue of the", "et": "and",
    "École et cinéma": "École et cinéma", "Collège au cinéma": "Collège au cinéma",
    "Écoles, collèges et lycées": "Primary and secondary schools", "Centres de loisirs et périscolaire": "Youth and after-school centres",
    "Associations, clubs, maisons de retraite": "Associations, clubs, care homes", "Comités d'entreprise et groupes d'amis": "Works councils and groups of friends",
    "Organiser une séance": "Arrange a screening", "Établissement / structure": "School / organisation", "Type de groupe": "Type of group",
    "Choisir…": "Choose…", "École maternelle / élémentaire": "Nursery / primary school", "Collège": "Middle school (collège)", "Lycée": "High school (lycée)",
    "Centre de loisirs / périscolaire": "Youth / after-school centre", "Association, club, maison de retraite": "Association, club, care home",
    "Autre groupe": "Other group", "Nom du contact": "Contact name", "Téléphone": "Phone", "Nombre de participants": "Number of participants",
    "Période souhaitée": "Preferred dates", "ex. semaine du 12 janvier": "e.g. week of 12 January", "Votre projet": "Your project",
    "Âge ou niveau des participants, film souhaité ou thème, dispositif (École et cinéma, Collège au cinéma), besoin d'un échange après la séance…":
      "Age or level of participants, preferred film or theme, scheme (École et cinéma, Collège au cinéma), discussion after the screening…",
    "Envoyer la demande": "Send request",
    "Merci ! Votre demande a bien été envoyée, nous revenons vers vous très vite pour organiser la séance.": "Thank you! Your request has been sent, we'll be in touch very soon to arrange the screening.",
    "Merci ! Votre demande a bien été envoyée, nous revenons vers vous très vite.": "Thank you! Your request has been sent, we'll be in touch very soon.",

    // Le cinéma
    "Installé au Grainage, en plein cœur de Cotignac, le Cinéma Marcel Pagnol est le cinéma du village. Avec sa salle de 54 places, classée Art et Essai, il propose toute l'année des films récents, des avant-premières, des séances pour le jeune public, un ciné-club — The Film Social Club — et des soirées spéciales.":
      "Housed in Le Grainage, right in the heart of Cotignac, the Cinéma Marcel Pagnol is the village cinema. Its 54-seat auditorium, classified Art et Essai (arthouse), offers new releases, previews, screenings for young audiences, a film club — The Film Social Club — and special evenings all year round.",
    "Cinéma Art et Essai": "Arthouse cinema", "Une programmation exigeante": "A carefully chosen programme",
    "Des films d'auteur et des propositions pour tous les publics, choisis avec soin, et régulièrement des rencontres et des soirées spéciales.":
      "Auteur films and choices for every audience, carefully selected, with regular talks and special evenings.",
    "Voir l'affiche →": "See what's on →", "Une association": "A non-profit", "Association Cotignac Cinéma": "Association Cotignac Cinéma",
    "Le cinéma est porté par une association et par une équipe de bénévoles passionnés, qui font vivre la salle au quotidien. Ils sont soutenus par nos partenaires, les institutions et le public du village et des alentours.":
      "The cinema is run by a non-profit association and a team of passionate volunteers who keep it going day to day, supported by our partners, public institutions and audiences from the village and beyond.",
    "Nos partenaires →": "Our partners →", "Chaque été": "Every summer",
    "Depuis 2006, l'association organise un festival de cinéma en plein air au Théâtre du Rocher de Cotignac.": "Since 2006, the association has run an open-air film festival at Cotignac's Théâtre du Rocher.",
    "Le festival →": "The festival →", "Nous soutenir": "Support us",
    "Un cinéma de village vit grâce à celles et ceux qui le font vivre. Il y a plusieurs façons de nous donner un coup de main.":
      "A village cinema lives thanks to the people who keep it alive. There are several ways to lend us a hand.",
    "Particuliers et entreprises": "Individuals and businesses", "Faire un don": "Make a donation",
    "Chaque don aide le cinéma à proposer une programmation riche et des évènements tout au long de l'année. Écrivez-nous et nous vous expliquerons comment faire.":
      "Every donation helps the cinema offer a rich programme and events all year round. Write to us and we'll explain how.",
    "Nous écrire →": "Write to us →", "Commerçants, artisans, entreprises": "Shops, craftspeople, businesses", "Devenir partenaire": "Become a partner",
    "Associez votre nom au cinéma de Cotignac et au festival Les Toiles du Sud, et rejoignez les partenaires qui nous soutiennent.":
      "Link your name to Cotignac's cinema and the Les Toiles du Sud festival, and join the partners who support us.",
    "Devenir partenaire →": "Become a partner →", "Donner un peu de temps": "Give a little time", "Devenir bénévole": "Volunteer",
    "Accueil du public, communication, organisation des soirées ou du festival l'été : envie de vous impliquer ? Faites-nous signe.":
      "Welcoming audiences, communication, organising evenings or the summer festival: want to get involved? Let us know.",
    "Spectateurs fidèles": "Regular filmgoers", "Prendre la carte d'abonnement": "Get a season card",
    "La façon la plus simple de soutenir le cinéma : venir souvent ! Avec la carte d'abonnement, vos places reviennent moins cher.":
      "The simplest way to support the cinema: come often! With the season card, your tickets cost less.",
    "Voir les tarifs →": "See prices →",

    // Partenaires
    "Les acteurs économiques qui soutiennent Cotignac Cinéma. Grâce à eux, le Cinéma Marcel Pagnol et le festival Les Toiles du Sud font vivre le cinéma au cœur du village toute l'année. Merci à eux !":
      "The local businesses that support Cotignac Cinéma. Thanks to them, the Cinéma Marcel Pagnol and the Les Toiles du Sud festival keep cinema alive in the heart of the village all year round. Thank you!",
    "Vous êtes commerçant, artisan ou entreprise du territoire et vous souhaitez soutenir le cinéma de Cotignac ? Laissez-nous un message, nous vous recontacterons pour en parler.":
      "Are you a local shop, craftsperson or business wishing to support Cotignac's cinema? Leave us a message and we'll get back to you.",
    "Entreprise / structure": "Business / organisation", "Nom et prénom": "Full name", "Votre message": "Your message",
    "Présentez-nous votre activité et ce que vous aimeriez faire avec le cinéma (soutien au Cinéma Marcel Pagnol, aux Toiles du Sud…)":
      "Tell us about your business and what you'd like to do with the cinema (supporting the Cinéma Marcel Pagnol, Les Toiles du Sud…)",
    "Cinéma classé Art et Essai, le Cinéma Marcel Pagnol est accompagné par les institutions et les réseaux professionnels du cinéma.":
      "As a classified arthouse (Art et Essai) cinema, the Cinéma Marcel Pagnol is supported by public institutions and professional film networks.",
    "Avec le soutien de": "With the support of", "Ils travaillent avec nous": "They work with us",

    // Toiles du Sud
    "Festival de cinéma en plein air · depuis 2006": "Open-air film festival · since 2006",
    "Chaque été, le Théâtre du Rocher de Cotignac devient une salle de cinéma à ciel ouvert. Avant-premières, films grand public et ciné-concerts, à partager en famille ou entre amis.":
      "Every summer, Cotignac's Théâtre du Rocher becomes an open-air cinema. Previews, crowd-pleasers and live-music screenings to enjoy with family and friends.",
    "Merci d'avoir partagé ces soirées avec nous ! Voici ce que vous avez vu au Théâtre du Rocher cet été.": "Thank you for sharing these evenings with us! Here's what you saw at the Théâtre du Rocher this summer.",
    "Ouverture": "Opening night", "Clôture": "Closing night", "Grand public": "For everyone", "Ciné-concert": "Live-music screening", "Palme d'Or": "Palme d'Or",
    "Les Toiles du Sud, 20 ans : illustration du village de Cotignac en fête, cinéma en plein air au Théâtre du Rocher":
      "Les Toiles du Sud, 20 years: illustration of Cotignac celebrating, open-air cinema at the Théâtre du Rocher",

    // Titres d'onglet
    "Cinéma Marcel Pagnol · Cotignac": "Cinéma Marcel Pagnol · Cotignac, Provence",
    "Évènements · Cinéma Marcel Pagnol · Cotignac": "Events · Cinéma Marcel Pagnol · Cotignac",
    "Le cinéma · Nous soutenir · Cinéma Marcel Pagnol · Cotignac": "The cinema · Support us · Cinéma Marcel Pagnol · Cotignac",
    "Nos partenaires · Cinéma Marcel Pagnol · Cotignac": "Our partners · Cinéma Marcel Pagnol · Cotignac",
    "Les Toiles du Sud · Festival de cinéma en plein air · Cotignac": "Les Toiles du Sud · Open-air film festival · Cotignac"
  };

  var JOURS = { "dimanche": "Sunday", "lundi": "Monday", "mardi": "Tuesday", "mercredi": "Wednesday", "jeudi": "Thursday", "vendredi": "Friday", "samedi": "Saturday",
    "dim": "Sun", "lun": "Mon", "mar": "Tue", "mer": "Wed", "jeu": "Thu", "ven": "Fri", "sam": "Sat" };
  var MOIS = { "janvier": "January", "février": "February", "mars": "March", "avril": "April", "mai": "May", "juin": "June", "juillet": "July",
    "août": "August", "septembre": "September", "octobre": "October", "novembre": "November", "décembre": "December",
    "janv": "Jan", "févr": "Feb", "avr": "Apr", "juil": "Jul", "sept": "Sep", "oct": "Oct", "nov": "Nov", "déc": "Dec" };
  var GENRES = { "drame": "Drama", "comédie": "Comedy", "comédie dramatique": "Comedy-drama", "documentaire": "Documentary", "animation": "Animation",
    "famille": "Family", "aventure": "Adventure", "action": "Action", "thriller": "Thriller", "science-fiction": "Science fiction", "horreur": "Horror",
    "fantastique": "Fantasy", "policier": "Crime", "historique": "Historical", "romance": "Romance", "biopic": "Biopic", "guerre": "War",
    "western": "Western", "musical": "Musical", "comédie musicale": "Musical", "espionnage": "Spy", "épouvante": "Horror", "jeunesse": "Children's", "amitié": "Friendship", "comédie romantique": "Romantic comedy", "comédie noire": "Black comedy", "drame historique": "Historical drama", "amour": "Love", "famille ": "Family" };
  var PAYS = { "france": "France", "italie": "Italy", "belgique": "Belgium", "états-unis": "USA", "royaume-uni": "UK", "allemagne": "Germany",
    "pologne": "Poland", "espagne": "Spain", "japon": "Japan", "suisse": "Switzerland", "canada": "Canada", "corée du sud": "South Korea",
    "chine": "China", "irlande": "Ireland", "danemark": "Denmark", "norvège": "Norway", "suède": "Sweden", "pays-bas": "Netherlands",
    "autriche": "Austria", "portugal": "Portugal", "brésil": "Brazil", "argentine": "Argentina", "mexique": "Mexico", "maroc": "Morocco",
    "tunisie": "Tunisia", "algérie": "Algeria", "iran": "Iran", "inde": "India", "australie": "Australia", "grèce": "Greece", "turquie": "Turkey",
    "luxembourg": "Luxembourg", "finlande": "Finland", "islande": "Iceland", "roumanie": "Romania", "hongrie": "Hungary", "taïwan": "Taiwan",
    "liban": "Lebanon", "sénégal": "Senegal", "ukraine": "Ukraine", "russie": "Russia", "israël": "Israel", "palestine": "Palestine",
    "république tchèque": "Czech Republic", "nouvelle-zélande": "New Zealand", "chili": "Chile", "colombie": "Colombia", "tchéquie": "Czech Republic", "centrafrique": "Central African Republic" };

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function mot(dico, m) { var k = m.toLowerCase().replace(/\.$/, ""), v = dico[k]; return v ? (/[A-ZÀ-Ý]/.test(m.charAt(0)) ? cap(v) : v) : null; }
  function liste(dico, s) { return s.split(/\s*,\s*/).map(function (x) { return mot(dico, x) || x; }).join(", "); }
  var J = "(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)", M = "(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)";
  function dateLongue(s) {
    return s.replace(new RegExp(J + " (\\d{1,2}) " + M, "gi"), function (x, j, n, m) { return mot(JOURS, j) + " " + n + " " + mot(MOIS, m); });
  }

  // Phrases construites par le site (dates, préfixes…)
  var REGLES = [
    [/^(Lun|Mar|Mer|Jeu|Ven|Sam|Dim) (\d\d\/\d\d)(.*)$/, function (m) { return mot(JOURS, m[1]) + " " + m[2] + m[3]; }],
    [/^(lun|mar|mer|jeu|ven|sam|dim|janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)\.?$/i, function (m) { return mot(JOURS, m[1]) || mot(MOIS, m[1]); }],
    [new RegExp("^" + J + " \\d{1,2} " + M, "i"), function (m) { return dateLongue(m.input); }],
    [/^Aujourd'hui · (.+)$/, function (m) { return "Today · " + dateLongue(m[1]); }],
    [/^Prochaines séances · (.+)$/, function (m) { return "Upcoming screenings · " + dateLongue(m[1]); }],
    [new RegExp("^, " + J + " (\\d{1,2}) " + M + " à (.+)$", "i"), function (m) { return ", " + mot(JOURS, m[1]) + " " + m[2] + " " + mot(MOIS, m[3]) + " at " + m[4]; }],
    [/^Indice : (.+)$/, function (m) { return "Clue: " + (tr(m[1]) || m[1]); }],
    [/^[A-Za-zÀ-ÿ -]+$/, function (m, el) { return el && el.closest(".sj-tag, .sj-tags") ? mot(GENRES, m[0]) : null; }],
    [/^Fiche du film (.+)$/, function (m) { return "Film details: " + m[1]; }],
    [/^(.*?) \| (.*?)( \| .*)?$/, function (m) {
      var reste = (m[3] || "").replace(/-(\d+) ans/, "$1+").replace(/Dès (\d+) ans/, "Ages $1+").replace("Tous publics", "All ages")
        .split(" | ").map(function (x) { return mot(GENRES, x) || x; }).join(" | ");
      return liste(PAYS, m[1]) + " | " + liste(GENRES, m[2]) + reste;
    }],
    [/^Sélection · (.+)$/, function (m) { return "Selection · " + (T[m[1]] || m[1]); }],
    [/^De (.+)$/, function (m, el) { return el && el.matches(".sj-de, .credits") ? "By " + m[1] : null; }],
    [/^Avec (.+)$/, function (m, el) { return el && el.matches(".sj-avec, .credits") ? "With " + m[1] : null; }],
    [/^Voir la fiche du film (.+)$/, function (m) { return "See details for " + m[1]; }],
    [/^Affiche : (.+)$/, function (m) { return "Poster: " + m[1]; }],
    [/^Réserver (.+) à (\S+)$/, function (m) { return "Book " + m[1] + " at " + m[2]; }],
    [/^(Voir la bande-annonce|Bande-annonce)( .+)?$/, function (m) { return T[m[1]] + (m[2] || ""); }],
    [/^Édition (\d+) terminée · rendez-vous l'été prochain !$/, function (m) { return m[1] + " edition over · see you next summer!"; }],
    [/^Merci d'indiquer (.+)\.$/, function (m) {
      var d = { "une adresse e-mail valide": "a valid email address", "votre nom": "your name", "un message": "a message",
        "le nom de votre entreprise": "your business name", "quelques mots sur votre projet": "a few words about your project" };
      return "Please enter " + m[1].split(", ").map(function (x) { return d[x] || x; }).join(", ") + ".";
    }],
    [/^Votre messagerie s'ouvre .*?(\S+@\S+?)\.?$/, function (m) { return "Your email app is opening with the message ready to send. If nothing opens, write to us at " + m[1] + "."; }],
    [/^L'envoi n'a pas abouti\. .*?(\S+@\S+?)\.?$/, function (m) { return "Sending failed. Please try again, or write to us directly at " + m[1] + "."; }]
  ];

  function tr(s, el) {
    if (T.hasOwnProperty(s)) return T[s];
    for (var i = 0; i < REGLES.length; i++) { var m = s.match(REGLES[i][0]); if (m) { var r = REGLES[i][1](m, el); if (r) return r; } }
    return null;
  }
  var ORIG = [], OBS = null;
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  function traduireTexte(n) {
    var v = n.nodeValue, t = v.replace(/\s+/g, " ").trim();
    if (!t || !/[A-Za-zÀ-ÿ]/.test(t)) return;
    var p = n.parentElement;
    if (p && p.closest("script,style,[data-sans-trad]")) return;
    var r = tr(t, p);
    if (r != null && r !== t) ORIG.push([n, null, v]), n.nodeValue = v.replace(/^(\s*)[\s\S]*?(\s*)$/, "$1" + r.replace(/\$/g, "$$$$") + "$2");
  }
  function traduireEl(el) {
    ATTRS.forEach(function (a) { var v = el.getAttribute && el.getAttribute(a); if (v) { var r = tr(v.trim()); if (r != null && r !== v.trim()) { ORIG.push([el, a, v]); el.setAttribute(a, r); } } });
  }
  function traduire(racine) {
    if (racine.nodeType === 3) return traduireTexte(racine);
    if (racine.nodeType !== 1) return;
    traduireEl(racine);
    racine.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(traduireEl);
    var w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), n, l = [];
    while ((n = w.nextNode())) l.push(n);
    l.forEach(traduireTexte);
  }

  // Bouton FR / EN dans le bandeau : la langue change sur place, sans recharger la page
  var DRAPEAUX = {
    en: '<svg viewBox="0 0 60 40" aria-hidden="true"><clipPath id="dr-uk"><path d="M0 0h60v40H0z"/></clipPath><g clip-path="url(#dr-uk)">' +
      '<path d="M0 0h60v40H0z" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/>' +
      '<path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/>' +
      '<path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></g></svg>',
    fr: '<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M0 0h20v40H0z" fill="#002395"/><path d="M20 0h20v40H20z" fill="#fff"/><path d="M40 0h20v40H40z" fill="#ED2939"/></svg>'
  };
  function majBouton(b) {
    var cible = LANG === "en" ? "fr" : "en";
    b.lang = cible;
    b.innerHTML = DRAPEAUX[cible];
    b.title = LANG === "en" ? "Version française" : "English version";
    b.setAttribute("aria-label", LANG === "en" ? "Version française" : "English version");
  }
  function bouton() {
    var h = document.querySelector(".header-inner");
    if (!h || h.querySelector(".langue")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "langue";
    b.setAttribute("data-sans-trad", "");
    majBouton(b);
    b.addEventListener("click", function () {
      LANG = LANG === "en" ? "fr" : "en";
      window.LANGUE = LANG;
      try { localStorage.setItem("langue", LANG); } catch (e) {}
      try {
        var u = location.href.replace(/([?&])lang=(fr|en)&?/, "$1").replace(/[?&](#|$)/, "$1");
        history.replaceState(null, "", u);
      } catch (e) {}
      appliquer();
      majBouton(b);
    });
    h.appendChild(b);
  }

  var TITRE = document.title;
  function anglais() {
    document.documentElement.lang = "en";
    var tt = tr(TITRE); if (tt) document.title = tt;
    traduire(document.body);
    // Petite aide pour les versions des films
    var h = document.querySelector("#horaires .title-row");
    if (h && !document.querySelector(".note-vo")) {
      var p = document.createElement("p"); p.className = "note-vo"; p.setAttribute("data-sans-trad", "");
      p.textContent = "VOSTFR = original language with French subtitles · VF = French-dubbed version. Film titles are given in French.";
      h.insertAdjacentElement("afterend", p);
    }
    OBS = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") traduireTexte(m.target);
        else if (m.type === "attributes") traduireEl(m.target);
        else m.addedNodes.forEach(traduire);
      });
    });
    OBS.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function francais() {
    if (OBS) { OBS.disconnect(); OBS = null; }
    for (var i = ORIG.length - 1; i >= 0; i--) {
      var o = ORIG[i];
      if (o[1]) o[0].setAttribute(o[1], o[2]); else o[0].nodeValue = o[2];
    }
    ORIG = [];
    var n = document.querySelector(".note-vo"); if (n) n.remove();
    document.documentElement.lang = "fr";
    document.title = TITRE;
  }
  function appliquer() { if (LANG === "en") anglais(); else francais(); }

  function demarrer() {
    bouton();
    // garder l'anglais d'une page à l'autre, même si le navigateur bloque la mémorisation
    document.addEventListener("click", function (e) {
      if (LANG !== "en") return;
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank") return;
      var h = a.getAttribute("href");
      if (/^[\w-]+\.html/.test(h) && !/[?&]lang=/.test(h)) a.setAttribute("href", h.replace(/^([^#?]+)(\?[^#]*)?/, function (x, f, q) { return f + (q ? q + "&" : "?") + "lang=en"; }));
    }, true);
    if (LANG === "en") anglais();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})();
