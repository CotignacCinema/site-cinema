/* ==========================================================================
   PROGRAMME DU CINÉMA MARCEL PAGNOL
   --------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer le programme.

   Le site trie tout seul : il cache les séances passées, met les
   avant-premières à part et range les films par prochaine séance.

   Pour chaque film :
   - titre, de (réalisation), avec (acteurs), infos (pays | genre | durée), resume
   - bande : (facultatif) identifiant YouTube de la bande-annonce, ex. "S8UoG0CvTP4"
     (la partie après « watch?v= » dans le lien YouTube). Un bouton « Bande-annonce » apparaît alors.
     Prendre la bande-annonce dans la langue de la séance (VF ou VOST). Si le film passe
     dans les deux versions : bande: { VF: "…", VOSTFR: "…" }
   - afcae : (facultatif) statut et labels AFCAE du film, codes séparés par des espaces.
     À vérifier sur l'Agenda Dynamic (pictos sous l'affiche) ou art-et-essai.org/films :
       reco    = Recommandé Art et Essai
       rd      = Label Recherche & Découverte
       jp      = Label Jeune Public
       pr      = Label Patrimoine & Répertoire
       inedits = Soutien AFCAE Inédits
       1525    = Soutien AFCAE Coup de cœur 15-25
       sjp     = Soutien AFCAE Jeune Public
       rep     = Soutien AFCAE Répertoire
     ex. afcae: "reco rd inedits"
   - type : "avant-premiere", "social-club", "coup-de-coeur" ou "" (séance normale)
   - festival : "Cannes", "Venise", "Berlin", "Toronto" ou ""
   - prix : le prix reçu au festival, ex. "Prix d'interprétation masculine"
            (laisser vide ou ne pas mettre la ligne si le film est seulement sélectionné)
   - resa : numéro du film dans la billetterie Cotécine (dans l'adresse de la page
            de réservation du film, après le F : .../reserver/F626758/ → "626758").
            Laissez "" si le film n'est pas encore en vente : le bouton mènera
            à la billetterie générale.
   - affiche : nom de l'image déposée dans le dossier "affiches"
               (ex. "affiches/jupiter.jpg"), ou "" s'il n'y en a pas encore
   - seances : une ligne par séance → { date: "AAAA-MM-JJ", heure: "18h", version: "VF" }
               version : toujours "VF" ou "VOSTFR"

   Pour ajouter un film : copiez un bloc complet { ... }, et changez le texte.
   Le texte se met toujours entre guillemets "comme ceci".
   ========================================================================== */

window.PROGRAMME = {

  periode: "25 novembre – 20 décembre 2026",

  // Billetterie en ligne (Cotécine)
  billetterie: "https://www.cotignac-marcel-pagnol.cotecine.fr/reserver/",

  films: [

    /* ----------------------- AVANT-PREMIÈRES ----------------------- */
    {
      titre: "La Bola Negra",
      afcae: "reco inedits",
      bande: "S8UoG0CvTP4",
      de: "Javier Ambrossi et Javier Calvo",
      avec: "Guitarricadelafuente, Penélope Cruz",
      infos: "Espagne | Drame | 2h35",
      resume: "Espagne, 1932, 1937, 2017. Trois hommes, trois époques, reliés par un même fil de désir, de douleur et d'héritage, autour d'une pièce inachevée de Lorca.",
      type: "avant-premiere", festival: "Cannes", prix: "Prix de la mise en scène", affiche: "affiches/la-bola-negra.jpg", resa: "627515",
      seances: [{ date: "2026-12-04", heure: "20h", version: "VOSTFR" }]
    },
    {
      titre: "Le Chat chapeauté",
      bande: "kaNKVuBsbIs",
      de: "Alessandro Carloni et Erica Rivinoja",
      avec: "Voix française d'Ahmed Sylla",
      infos: "États-Unis | Animation | 1h22 | Dès 6 ans",
      resume: "Le Chat se voit confier sa mission la plus difficile : aider un frère et une sœur qui peinent à s'installer dans une nouvelle ville. Le héros du Dr Seuss les entraîne dans un voyage fantastique… et un rien chaotique !",
      type: "avant-premiere", festival: "", affiche: "affiches/le-chat-chapeaute.jpg", resa: "246489", jeunePublic: true,
      seances: [{ date: "2026-12-06", heure: "16h", version: "VF" }]
    },
    {
      titre: "Film surprise",
      de: "Indice : Royaume-Uni | Drame | 1h49 | Amitié",
      avec: "",
      infos: "Avant-première surprise",
      resume: "Faites confiance à votre programmateur, Rock, avec un film surprise choisi avec amour !",
      type: "avant-premiere", festival: "Cannes", affiche: "affiches/film-surprise.jpg", resa: "381302",
      seances: [{ date: "2026-12-07", heure: "18h", version: "VOSTFR" }]
    },
    {
      titre: "Changer l'eau des fleurs",
      bande: "NR7YRY_gQbQ",
      de: "Jean-Pierre Jeunet",
      avec: "Leïla Bekhti, Matthias Schoenaerts, Melvil Poupaud",
      infos: "France, Italie | Drame | 2h17",
      resume: "Violette, la quarantaine, est garde-cimetière dans une petite ville de Bourgogne. Jean-Pierre Jeunet adapte le best-seller de Valérie Perrin, vendu à plus de trois millions d'exemplaires.",
      type: "avant-premiere", festival: "", affiche: "affiches/changer-l-eau-des-fleurs.jpg", resa: "623726",
      seances: [{ date: "2026-12-08", heure: "18h", version: "VF" }]
    },

    /* --------------------------- À L'AFFICHE --------------------------- */
    {
      titre: "Louve, une vie dans les Alpes",
      bande: "J_eB-ZIQIho",
      de: "Baptiste Deturche et Corentin Esmieu",
      avec: "Narration : Françoise Cadol",
      infos: "France | Documentaire | 1h10",
      resume: "Dans les Hautes-Alpes, une jeune louve s'installe dans une vallée préservée du massif des Écrins. Le film retrace son histoire vraie et celle de sa meute, sur un territoire partagé avec l'homme.",
      type: "", festival: "", affiche: "",
      seances: [{ date: "2026-11-25", heure: "16h", version: "VF" }]
    },
    {
      titre: "L'Âge d'or",
      afcae: "reco rd",
      bande: "SyRKg_jaJoc",
      de: "Bérenger Thouin",
      avec: "Souheila Yacoub, Vassili Schneider",
      infos: "France, Italie | Drame | 1h53",
      resume: "Fille de bouchers née au début du siècle, Jeanne Lavaur rêve de devenir comtesse. Mêlant images d'archives et fiction, le film suit sa vie hors norme à travers tout le XXe siècle.",
      type: "", festival: "Cannes", affiche: "",
      seances: [{ date: "2026-11-25", heure: "18h", version: "VF" }]
    },
    {
      titre: "The Good Boy",
      afcae: "reco",
      bande: "gpZd_cczTrE",
      de: "Jan Komasa",
      avec: "Stephen Graham, Andrea Riseborough",
      infos: "Pologne, Royaume-Uni | Thriller | 1h50 | -12 ans",
      resume: "Enchaîné dans une cave, Tommy, 19 ans, jeune délinquant violent, est à la merci d'un couple étrange décidé à le remettre dans le droit chemin, coûte que coûte.",
      type: "", festival: "", affiche: "",
      seances: [{ date: "2026-11-26", heure: "18h", version: "VOSTFR" }]
    },
    {
      titre: "Congo Boy",
      afcae: "reco rd inedits",
      bande: "iouD_haaynk",
      de: "Rafiki Fariala",
      avec: "Bradley Fiomona, Gloria Ambacko",
      infos: "Centrafrique, France | Drame | 1h31",
      resume: "Bangui. Robert, 17 ans, réfugié congolais, rêve de musique. Quand ses parents sont emprisonnés, il doit s'occuper seul de ses quatre cadets. Un concours musical devient son seul espoir.",
      type: "", festival: "Cannes", affiche: "",
      seances: [{ date: "2026-11-26", heure: "20h", version: "VOSTFR" }]
    },
    {
      titre: "Wild Horse Nine",
      afcae: "reco inedits",
      bande: { VF: "UuSVHYjtkcs", VOSTFR: "q8XdB1IPmNo" },
      de: "Martin McDonagh",
      avec: "John Malkovich, Sam Rockwell",
      infos: "Royaume-Uni | Comédie noire | 1h58",
      resume: "Chili, 1973, peu avant le coup d'État. Deux agents de la CIA, Chris et Lee, sont envoyés de Santiago jusqu'à l'île de Pâques par leur chef. Un voyage au bout du monde qui ne va pas du tout se passer comme prévu.",
      type: "", festival: "", affiche: "",
      seances: [
        { date: "2026-11-27", heure: "18h", version: "VOSTFR" },
        { date: "2026-11-29", heure: "16h", version: "VF" }
      ]
    },
    {
      titre: "Club Kid",
      afcae: "reco",
      bande: { VF: "QMMqcIhfa54", VOSTFR: "uD5JAfk0o1Q" },
      de: "Jordan Firstman",
      avec: "Jordan Firstman, Cara Delevingne",
      infos: "États-Unis | Comédie dramatique | 2h06 | -12 ans",
      resume: "Peter, organisateur de soirées new-yorkais sur le déclin, voit sa vie basculée le jour où Arlo, 10 ans, le fils dont il ignorait l'existence, débarque chez lui. Un premier film tendre et drôle, révélé à Cannes.",
      type: "coup-de-coeur", festival: "Cannes", affiche: "",
      seances: [
        { date: "2026-11-27", heure: "20h", version: "VOSTFR" },
        { date: "2026-11-29", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Avril",
      de: "Josie Cronk et Mihai Feflea",
      avec: "",
      infos: "France | Documentaire",
      resume: "Projection dans le cadre de la journée « Hommage à Avril – 100 ans ».",
      type: "", festival: "", affiche: "",
      seances: [{ date: "2026-11-28", heure: "16h", version: "VF" }]
    },
    {
      titre: "Irish Travellers",
      afcae: "reco inedits",
      bande: "yFNGxro6I9A",
      de: "Alexander Murphy",
      avec: "",
      infos: "France, Irlande | Documentaire | 1h45",
      resume: "Le long d'une route oubliée, Pa', Lisa et leurs dix enfants vivent dans une vieille caravane échouée au milieu des champs. Menacée d'expulsion, la famille O'Reilly résiste, fidèle à ses traditions.",
      type: "", festival: "Cannes", affiche: "",
      seances: [{ date: "2026-12-02", heure: "18h", version: "VOSTFR" }]
    },
    {
      titre: "Il faut brûler maman",
      bande: "jeRIT4Eve5o",
      de: "Albert Dupontel",
      avec: "Louise Coldefy, Julia Piaton, Artus",
      infos: "France | Comédie | 1h21",
      resume: "Dans une famille de croque-morts, deux sœurs et un frère se retrouvent pour les obsèques de leur mère. Le personnel étant en grève, ils doivent s'en charger eux-mêmes. Comment s'accorder pour brûler maman ?",
      type: "", festival: "", affiche: "affiches/il-faut-bruler-maman.jpg", resa: "633930",
      seances: [
        { date: "2026-12-02", heure: "20h", version: "VF" },
        { date: "2026-12-04", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "15/18",
      afcae: "reco inedits",
      bande: "kQtB9HbYp8c",
      de: "Cédric Kahn",
      avec: "Malou Khebizi, Zoé Monpart, Kenji Peyran",
      infos: "France | Drame | 1h44 | -12 ans",
      resume: "Lucia, 17 ans, est conduite par la police dans une unité de pédopsychiatrie qu'elle connaît bien, où tous les patients ont entre 15 et 18 ans. L'arrivée du mystérieux Enzo menace l'équilibre fragile du service.",
      type: "", festival: "Venise", affiche: "affiches/15-18.jpg", resa: "634374",
      seances: [{ date: "2026-12-05", heure: "18h", version: "VF" }]
    },
    {
      titre: "Godzilla Minus Zero",
      bande: "UrKLwdyAU5Q",
      de: "Takashi Yamazaki",
      avec: "Ryûnosuke Kamiki",
      infos: "Japon | Science-fiction | 1h59 | -12 ans",
      resume: "1949, deux ans après Godzilla Minus One. Le Japon se relève enfin quand une nouvelle calamité frappe la famille Shikishima. La suite très attendue du film oscarisé.",
      type: "", festival: "", affiche: "affiches/godzilla-minus-zero.jpg", resa: "617200",
      seances: [{ date: "2026-12-05", heure: "20h", version: "VOSTFR" }]
    },
    {
      titre: "La Bataille de Gaulle – Partie 2",
      bande: "uVl0ux9ZxpU",
      de: "Antonin Baudry",
      avec: "Simon Abkarian, Simon Russell Beale, Benoît Magimel, Mathieu Kassovitz, Niels Schneider",
      infos: "France, Belgique | Drame historique | 2h40",
      resume: "Partie 2 · J'écris ton nom. De 1942 à la fin de la guerre, la France libre prend forme autour du général : résistants, soldats et civils d'Angleterre, de France et d'Afrique rejoignent la cause.",
      type: "", festival: "", affiche: "affiches/la-bataille-de-gaulle-2.jpg", resa: "378034",
      seances: [{ date: "2026-12-06", heure: "18h", version: "VF" }]
    },
    {
      titre: "Les Yeux verts",
      afcae: "reco",
      bande: "Eb1Ob_Jz8LU",
      de: "Fanny Liatard et Jérémy Trouilh",
      avec: "Anamaria Vartolomei, Sayyid El Alami",
      infos: "France, Belgique | Drame | 1h23",
      resume: "Chaya, 11 ans, vit dans les Landes. Quand la demande d'asile de sa famille est rejetée, son grand frère sombre dans un mystérieux sommeil. Elle va tout faire pour le réveiller.",
      type: "", festival: "", affiche: "affiches/les-yeux-verts.jpg", resa: "620408",
      seances: [{ date: "2026-12-09", heure: "18h", version: "VF" }]
    },
    {
      titre: "Les Braves (Coward)",
      afcae: "reco",
      bande: "f8PDzB_Ssok",
      de: "Lukas Dhont",
      avec: "Emmanuel Macchia, Valentin Campagne",
      infos: "Belgique | Drame | 2h07",
      resume: "1916, front belge. Le jeune soldat Pierre veut faire ses preuves. Derrière les lignes, il rencontre Francis, chargé de remonter le moral des troupes.",
      type: "", festival: "Cannes", prix: "Prix d'interprétation masculine", affiche: "affiches/les-braves.jpg", resa: "622384",
      seances: [{ date: "2026-12-09", heure: "20h", version: "VF" }]
    },
    {
      titre: "Demain je tombe amoureux",
      bande: "730ijaYKF5k",
      de: "Martin Provost",
      avec: "Fabrice Luchini, Emmanuelle Devos, Chiara Mastroianni, Carole Bouquet",
      infos: "France | Comédie | 1h54",
      resume: "Professeur de lettres à Dieppe, Émile prend sa retraite en incitant ses élèves à faire de leur vie un poème. Quitté le soir même par sa femme, il doit s'appliquer ses propres leçons, aidé par trois rencontres.",
      type: "", festival: "", affiche: "affiches/demain-je-tombe-amoureux.jpg", resa: "604944",
      seances: [{ date: "2026-12-11", heure: "18h", version: "VF" }]
    },
    {
      titre: "Jupiter",
      bande: "VF5ztWLfSLE",
      de: "Alexandre Smia",
      avec: "Denis Ménochet, André Dussollier, Reda Kateb",
      infos: "France | Thriller | 1h27",
      resume: "Fraîchement élu, le président Paul Archambault affronte une crise sans précédent : son homologue russe brandit un ultimatum nucléaire. Dans le bunker de l'Élysée, il doit prendre une décision vertigineuse.",
      type: "", festival: "Venise", affiche: "affiches/jupiter.jpg", resa: "626758",
      seances: [
        { date: "2026-12-11", heure: "20h", version: "VF" },
        { date: "2026-12-13", heure: "16h", version: "VF" }
      ]
    },
    {
      titre: "Ce qui nous mène à toi",
      afcae: "reco",
      bande: "euAlFFqoPL8",
      de: "Khalil Cherti",
      avec: "Nina Meurisse, Sofian Khammes",
      infos: "France | Drame | 1h36",
      resume: "Charlie et Hicham, la trentaine, s'aiment mais n'arrivent pas à avoir d'enfant. Pendant trois ans, entre espoirs et déceptions, leur parcours de PMA va mettre leur amour et leurs corps à l'épreuve.",
      type: "social-club", festival: "", affiche: "affiches/ce-qui-nous-mene-a-toi.jpg", resa: "633023",
      seances: [{ date: "2026-12-13", heure: "18h", version: "VF" }]
    },
    {
      titre: "Billie, à la croisée des mondes",
      bande: "xR2vXoy5Lu0",
      de: "Jason Hand et Josie Trinidad",
      avec: "",
      infos: "États-Unis | Animation, famille | 1h49",
      resume: "Billie, ado impulsive et anticonformiste, est tout le contraire de sa mère Alice. Quand elle libère sans le vouloir des pouvoirs magiques, elle est propulsée dans Hexe, un royaume de sorcières.",
      type: "", festival: "", affiche: "affiches/billie.jpg", resa: "629749", jeunePublic: true,
      seances: [
        { date: "2026-12-16", heure: "16h", version: "VF" },
        { date: "2026-12-20", heure: "16h", version: "VF" }
      ]
    },
    {
      titre: "Du fioul dans les artères",
      afcae: "reco inedits 1525",
      bande: "-QFJixGtkLM",
      de: "Pierre Le Gall",
      avec: "Alexis Manenti, Julian Świeżewski",
      infos: "France, Pologne | Drame | 1h30",
      resume: "Étienne, routier, enchaîne les kilomètres et les rencontres sans lendemain. Celle de Bartosz, un routier polonais, bouleverse tout.",
      type: "", festival: "Cannes", affiche: "affiches/du-fioul-dans-les-arteres.jpg", resa: "581186",
      seances: [{ date: "2026-12-16", heure: "18h", version: "VF" }]
    },
    {
      titre: "Un bon petit soldat",
      afcae: "reco",
      bande: "CPZsKIxvaZQ",
      de: "Stéphane Brizé",
      avec: "Alba Rohrwacher, Vincent Lindon",
      infos: "France | Drame | 1h42",
      resume: "Carla, cadre RH très dévouée, doit redorer l'image de son entreprise. Face à un cas de management toxique, les compromis deviennent inévitables.",
      type: "", festival: "Venise", prix: "Prix du scénario", affiche: "affiches/un-bon-petit-soldat.jpg", resa: "636560",
      seances: [{ date: "2026-12-17", heure: "18h", version: "VF" }]
    },
    {
      titre: "Fatherland",
      afcae: "reco rd inedits",
      bande: "kcIwaNOVj-Y",
      de: "Paweł Pawlikowski",
      avec: "Sandra Hüller, Hanns Zischler",
      infos: "Pologne, Allemagne | Drame | 1h22",
      resume: "En 1949, l'écrivain Thomas Mann et sa fille Erika traversent une Allemagne en ruines, coupée en deux par la guerre froide.",
      type: "", festival: "Cannes", prix: "Prix de la mise en scène", affiche: "affiches/fatherland.jpg", resa: "630146",
      seances: [{ date: "2026-12-17", heure: "20h", version: "VOSTFR" }]
    },
    {
      titre: "Camembert",
      bande: "r8UzUDTz8Uo",
      de: "Matthieu Rumani et Nicolas Slomka",
      avec: "Kristin Scott Thomas, Alex Lutz",
      infos: "France | Comédie | 1h32",
      resume: "Lors du réveillon, Stan rencontre la grande famille bourgeoise de sa petite amie Cléo. Tout se passe bien… jusqu'à la partie de Trivial Pursuit.",
      type: "", festival: "", affiche: "affiches/camembert.jpg", resa: "586424",
      seances: [
        { date: "2026-12-19", heure: "18h", version: "VF" },
        { date: "2026-12-20", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Hunger Games : Lever de soleil sur la moisson",
      bande: "2cUPBDzjeDM",
      de: "Francis Lawrence",
      avec: "Joseph Zada, Whitney Peak",
      infos: "États-Unis | Action, aventure | 2h38 | -12 ans",
      resume: "24 ans avant Katniss, les 50e Hunger Games doublent le nombre de tributs. Tiré au sort, le jeune Haymitch comprend vite qu'il a été piégé pour échouer, mais il est prêt à se battre.",
      type: "", festival: "", affiche: "affiches/hunger-games.jpg", resa: "605274",
      seances: [{ date: "2026-12-19", heure: "20h", version: "VF" }]
    }
  ]
};
