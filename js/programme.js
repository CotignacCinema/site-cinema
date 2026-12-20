/* ==========================================================================
   PROGRAMME DU CINÉMA MARCEL PAGNOL
   --------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer le programme.

   Le site trie tout seul : il cache les séances passées, met les
   avant-premières à part et range les films par prochaine séance.

   Pour chaque film :
   - titre, de (réalisation), avec (acteurs), infos (pays | genre | durée), resume
   - resumeEN : (facultatif) le résumé en anglais, affiché quand le visiteur choisit EN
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
   - gratuit: true  → le bouton « Réserver » devient « Entrée libre »
   - une séance peut avoir son propre type : { ..., type: "cine-diner" } ou "cine-debat"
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

   Après chaque modification, lancez :  node outils/seances-jsonld.js
   (il recopie les séances dans index.html pour Google et les assistants IA).

   Pour ajouter un film : copiez un bloc complet { ... }, et changez le texte.
   Le texte se met toujours entre guillemets "comme ceci".
   ========================================================================== */

window.PROGRAMME = {

  periode: "décembre 2026 – 17 janvier 2027",

  // Billetterie en ligne (Cotécine)
  billetterie: "https://www.cotignac-marcel-pagnol.cotecine.fr/reserver/",

  films: [

    /* ----------------------- AVANT-PREMIÈRES ----------------------- */
    {
      titre: "Le Temps des animaux",
      bande: "SGdHmY2xnkA",
      de: "Vincent Chabloz",
      avec: "",
      infos: "Suisse | Documentaire | 1h24 | Tous publics",
      resume: "Depuis l'enfance, le cinéaste animalier Vincent Chabloz arpente Derborence, une vallée sauvage des Alpes suisses. Renards, chamois, chouettes, hermines : il filme au fil des saisons ceux qui y vivent toute l'année. Un documentaire tendre et émerveillé, à voir en famille, avant sa sortie le 20 janvier.",
      resumeEN: "Since childhood, wildlife filmmaker Vincent Chabloz has roamed Derborence, a wild valley in the Swiss Alps. Foxes, chamois, owls, stoats: through the seasons he films the creatures that live there all year round. A tender, wonder-filled documentary for the whole family, ahead of its release on 20 January.",
      type: "avant-premiere", festival: "Locarno", affiche: "affiches/le-temps-des-animaux.jpg", resa: "637001", jeunePublic: true,
      seances: [{ date: "2026-12-27", heure: "16h", version: "VF" }]
    },
    {
      titre: "Film surprise",
      de: "",
      avec: "",
      infos: "Avant-première surprise",
      resume: "Faites confiance à votre programmateur, Rock, avec un film surprise choisi avec amour !",
      resumeEN: "Trust your programmer, Rock, with a surprise film chosen with love!",
      type: "avant-premiere", festival: "", affiche: "affiches/film-surprise.jpg", resa: "381304",
      seances: [{ date: "2027-01-04", heure: "18h", version: "VOSTFR" }]
    },

    /* --------------------------- À L'AFFICHE --------------------------- */
    {
      titre: "Billie, à la croisée des mondes",
      bande: "xR2vXoy5Lu0",
      de: "Jason Hand et Josie Trinidad",
      avec: "",
      infos: "États-Unis | Animation, famille | 1h49",
      resume: "Billie, ado impulsive et anticonformiste, est tout le contraire de sa mère Alice. Quand elle libère sans le vouloir des pouvoirs magiques, elle est propulsée dans Hexe, un royaume de sorcières.",
      resumeEN: "Billie, an impulsive, nonconformist teenager, is the complete opposite of her mother Alice. When she accidentally unleashes magical powers, she is propelled into Hexe, a kingdom of witches.",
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
      resumeEN: "Étienne, a lorry driver, racks up the miles and the one-night stands. Meeting Bartosz, a Polish trucker, changes everything.",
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
      resumeEN: "Carla, a devoted HR manager, has to polish her company's image. Faced with a case of toxic management, compromises become inevitable.",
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
      resumeEN: "In 1949, the writer Thomas Mann and his daughter Erika travel through a Germany in ruins, split in two by the Cold War.",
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
      resumeEN: "On New Year's Eve, Stan meets his girlfriend Cléo's large, well-to-do family. All goes well… until the game of Trivial Pursuit.",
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
      resumeEN: "24 years before Katniss, the 50th Hunger Games double the number of tributes. Drawn by lot, young Haymitch soon realises he has been set up to fail, but he is ready to fight.",
      type: "", festival: "", affiche: "affiches/hunger-games.jpg", resa: "605274",
      seances: [{ date: "2026-12-19", heure: "20h", version: "VF" }]
    },
    {
      titre: "La Bola Negra",
      afcae: "reco inedits",
      bande: "S8UoG0CvTP4",
      de: "Javier Ambrossi et Javier Calvo",
      avec: "Guitarricadelafuente, Penélope Cruz",
      infos: "Espagne | Drame | 2h35",
      resume: "Espagne, 1932, 1937, 2017. Trois hommes, trois époques, reliés par un même fil de désir, de douleur et d'héritage, autour d'une pièce inachevée de Lorca.",
      resumeEN: "Spain, 1932, 1937, 2017. Three men, three eras, bound by the same thread of desire, pain and legacy, around an unfinished play by Lorca.",
      type: "social-club", festival: "Cannes", prix: "Prix de la mise en scène", affiche: "affiches/la-bola-negra.jpg", resa: "627515",
      seances: [{ date: "2027-01-17", heure: "18h", version: "VOSTFR" }]
    },
    {
      titre: "Le Chat chapeauté",
      bande: "kaNKVuBsbIs",
      de: "Alessandro Carloni et Erica Rivinoja",
      avec: "Voix française d'Ahmed Sylla",
      infos: "États-Unis | Animation | 1h22 | Dès 6 ans",
      resume: "Le Chat se voit confier sa mission la plus difficile : aider un frère et une sœur qui peinent à s'installer dans une nouvelle ville. Le héros du Dr Seuss les entraîne dans un voyage fantastique… et un rien chaotique !",
      resumeEN: "The Cat is given his toughest mission yet: helping a brother and sister who are struggling to settle into a new town. Dr Seuss's hero takes them on a fantastic, and slightly chaotic, adventure!",
      type: "", festival: "", affiche: "affiches/le-chat-chapeaute.jpg", resa: "246489", jeunePublic: true,
      seances: [{ date: "2027-01-02", heure: "16h", version: "VF" }]
    },
    {
      titre: "Changer l'eau des fleurs",
      bande: "NR7YRY_gQbQ",
      de: "Jean-Pierre Jeunet",
      avec: "Leïla Bekhti, Matthias Schoenaerts, Melvil Poupaud",
      infos: "France, Italie | Drame | 2h17",
      resume: "Violette, la quarantaine, est garde-cimetière dans une petite ville de Bourgogne. Jean-Pierre Jeunet adapte le best-seller de Valérie Perrin, vendu à plus de trois millions d'exemplaires.",
      resumeEN: "Violette, in her forties, is a cemetery keeper in a small Burgundy town. Jean-Pierre Jeunet adapts Valérie Perrin's bestseller, which has sold more than three million copies.",
      type: "", festival: "", affiche: "affiches/changer-l-eau-des-fleurs.jpg", resa: "623726",
      seances: [
        { date: "2027-01-06", heure: "19h30", version: "VF" },
        { date: "2027-01-10", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Mariage au goût d'orange",
      afcae: "reco inedits",
      bande: "6ENzbJy2qPE",
      de: "Christophe Honoré",
      avec: "Adèle Exarchopoulos, Vincent Lacoste, Paul Kircher, Nadia Tereszkiewicz",
      infos: "France | Comédie dramatique | 1h55",
      resume: "Mars 1978, dans les faubourgs de Nantes : la fratrie Puig, sept enfants, se réunit pour le mariage du petit dernier, Jacques. Le père, banni de la famille, n'est pas invité. Une journée de fête où l'amour des frères et sœurs se heurte aux blessures de l'enfance.",
      resumeEN: "March 1978, on the outskirts of Nantes: the seven Puig siblings gather for the wedding of the youngest, Jacques. Their father, banished from the family, is not invited. A day of celebration where sibling love collides with childhood wounds.",
      type: "", festival: "Cannes", affiche: "affiches/mariage-au-gout-d-orange.jpg", resa: "632891",
      seances: [
        { date: "2026-12-26", heure: "18h", version: "VF" },
        { date: "2026-12-29", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Paper Tiger",
      afcae: "reco",
      bande: { VF: "IXWOWVBUfko", VOSTFR: "g6DqIDw8bvk" },
      de: "James Gray",
      avec: "Adam Driver, Scarlett Johansson, Miles Teller",
      infos: "États-Unis | Thriller | 1h54",
      resume: "Queens, 1986. Deux frères que tout oppose se lancent ensemble dans une affaire louche liée à la mafia russe. L'occasion en or vire au cauchemar et menace leur famille. James Gray renoue avec le grand film noir new-yorkais.",
      resumeEN: "Queens, 1986. Two brothers who couldn't be more different team up on a shady deal tied to the Russian mob. The golden opportunity turns into a nightmare that threatens their family. James Gray returns to the great New York crime drama.",
      type: "", festival: "Cannes", affiche: "affiches/paper-tiger.jpg", resa: "617246",
      seances: [
        { date: "2026-12-26", heure: "20h", version: "VOSTFR" },
        { date: "2026-12-28", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Astérix et le Royaume de Nubie",
      bande: "OoObyOm2rfI",
      de: "Alexandre Heboyan",
      avec: "D'après René Goscinny et Albert Uderzo",
      infos: "France | Animation | 1h26 | Tous publics",
      resume: "Un élixir de jouvence tombé par accident dans la potion magique a transformé tout le village gaulois en enfants ! Pour trouver l'antidote, Astérix et Obélix partent loin, très loin, jusqu'au Royaume de Nubie.",
      resumeEN: "An elixir of youth accidentally spilled into the magic potion has turned the whole Gaulish village into children! To find the antidote, Asterix and Obelix travel far, far away, all the way to the Kingdom of Nubia.",
      type: "", festival: "", affiche: "affiches/asterix-le-royaume-de-nubie.jpg", resa: "585276", jeunePublic: true,
      seances: [
        { date: "2026-12-27", heure: "14h", version: "VF" },
        { date: "2026-12-28", heure: "16h", version: "VF" }
      ]
    },
    {
      titre: "Behemoth!",
      afcae: "reco",
      bande: "TL82Xy9VlH8",
      de: "Tony Gilroy",
      avec: "Pedro Pascal, Olivia Wilde, Eva Victor, Will Arnett",
      infos: "États-Unis | Drame | 2h07",
      resume: "Après vingt ans sur les routes, Alex Serian, violoncelliste de talent, revient à Los Angeles. La musique, qui a toujours guidé sa vie, l'entraîne dans une aventure qui va le bouleverser. Pedro Pascal dans un rôle à contre-emploi.",
      resumeEN: "After twenty years on the road, gifted cellist Alex Serian returns to Los Angeles. Music, which has always guided his life, draws him into an adventure that will change him forever. Pedro Pascal cast against type.",
      type: "", festival: "", affiche: "affiches/behemoth.jpg", resa: "626145",
      seances: [{ date: "2026-12-27", heure: "18h", version: "VOSTFR" }]
    },
    {
      titre: "Le Noël d'Ernest et Célestine",
      afcae: "reco",
      bande: "HuHGcT1eE_o",
      de: "Aurélie Raphaël",
      avec: "",
      infos: "France | Animation | 1h11 | Dès 3 ans",
      resume: "Cuisiner des charabiettes au miel, chercher le cadeau parfait, monter un spectacle de patinage… Ernest et Célestine ne s'ennuient jamais, et à l'approche de Noël, tout devient encore plus palpitant. Un conte doux et poétique pour les plus petits.",
      resumeEN: "Cooking honey treats, hunting for the perfect present, putting on a skating show… Ernest and Celestine are never bored, and as Christmas approaches, everything becomes even more exciting. A gentle, poetic tale for the youngest.",
      type: "", festival: "", affiche: "affiches/le-noel-d-ernest-et-celestine.jpg", resa: "634794", jeunePublic: true,
      seances: [{ date: "2026-12-29", heure: "16h", version: "VF" }]
    },
    {
      titre: "Wildwood, la prophétie de la forêt",
      afcae: "reco jp sjp",
      bande: { VF: "WzV8M8l-JsY", VOSTFR: "Vm1VZKWSqSE" },
      de: "Travis Knight",
      avec: "Studio Laika (Coraline)",
      infos: "États-Unis | Animation | 2h11 | Tous publics",
      resume: "Prue part à la recherche de son petit frère, enlevé et retenu dans la forêt interdite, peuplée de créatures enchantées. Sa quête intime devient une aventure épique dont dépend tout un monde caché. Par le studio Laika, les créateurs de Coraline.",
      resumeEN: "Prue sets out to find her little brother, kidnapped and held in the forbidden forest, home to enchanted creatures. Her personal quest becomes an epic adventure on which a whole hidden world depends. From Laika, the studio behind Coraline.",
      type: "", festival: "", affiche: "affiches/wildwood.jpg", resa: "551416", jeunePublic: true,
      seances: [{ date: "2026-12-30", heure: "16h", version: "VF" }]
    },
    {
      titre: "Je vois des immeubles tomber comme la foudre",
      afcae: "reco inedits",
      bande: "zykVRYgvDiU",
      de: "Clio Barnard",
      avec: "Anthony Boyle, Joe Cole, Lola Petticrew",
      infos: "Royaume-Uni | Drame | 1h49",
      resume: "Patrick, Shiv, Rian, Oli et Conor ont grandi ensemble à Birmingham. À trente ans, le quotidien les a rattrapés, sauf Rian, parti faire fortune à Londres. Son retour fait remonter les secrets enfouis de la bande.",
      resumeEN: "Patrick, Shiv, Rian, Oli and Conor grew up together in Birmingham. At thirty, everyday life has caught up with them, except Rian, who left to make his fortune in London. His return brings the group's buried secrets to the surface.",
      type: "", festival: "Cannes", prix: "Prix du public de la Quinzaine des cinéastes", affiche: "affiches/je-vois-des-immeubles-tomber-comme-la-foudre.jpg", resa: "626542",
      seances: [{ date: "2027-01-10", heure: "16h", version: "VOSTFR" }]
    },
    {
      titre: "Dune : Troisième partie",
      bande: { VF: "-Gbb_JIht8k", VOSTFR: "kGQj0Bq7QJI" },
      de: "Denis Villeneuve",
      avec: "Timothée Chalamet, Zendaya, Florence Pugh, Robert Pattinson",
      infos: "États-Unis | Science-fiction | 2h30",
      resume: "Près de vingt ans après avoir conquis l'Empire, Paul Atréides règne en empereur impitoyable. Anciens alliés, nouvelles menaces et trahisons se multiplient, tandis que des visions lui annoncent la chute. La conclusion de la saga de Denis Villeneuve.",
      resumeEN: "Nearly twenty years after seizing the Empire, Paul Atreides rules as a ruthless emperor. Old allies, new threats and betrayals multiply, as visions foretell his downfall. The conclusion of Denis Villeneuve's saga.",
      type: "", festival: "", affiche: "affiches/dune-troisieme-partie.jpg", resa: "594668",
      seances: [
        { date: "2026-12-30", heure: "19h", version: "VF" },
        { date: "2027-01-02", heure: "18h", version: "VOSTFR" },
        { date: "2027-01-03", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Carmen, l'oiseau rebelle",
      afcae: "reco jp sjp",
      bande: "ESeCaB0FtT0",
      de: "Sébastien Laudenbach",
      avec: "Voix de Camélia Jordana",
      infos: "France | Animation | 1h30 | Dès 8 ans",
      resume: "Dans les ruelles de Séville, Salva, Belén et leur bande de gamins des rues bravent tous les dangers pour protéger Carmen, jeune femme libre et flamboyante. Une relecture lumineuse de l'opéra de Bizet, en dessin animé.",
      resumeEN: "In the alleys of Seville, Salva, Belén and their gang of street kids brave every danger to protect Carmen, a free and flamboyant young woman. A luminous animated reimagining of Bizet's opera.",
      type: "", festival: "Cannes", affiche: "affiches/carmen-l-oiseau-rebelle.jpg", resa: "592172", jeunePublic: true,
      seances: [{ date: "2027-01-03", heure: "14h", version: "VF" }]
    },
    {
      titre: "Claude",
      bande: "aZPlw_ywJec",
      de: "Clément Michel",
      avec: "André Dussollier, Valérie Donzelli, Kyan Khojandi",
      infos: "France | Comédie | 1h31",
      resume: "À 76 ans, Claude, aussi charmant qu'irresponsable, est mis à la porte par sa quatrième femme. Le voilà en garde alternée chez ses enfants, qu'il a soigneusement évités toute sa vie. Une cohabitation explosive qui pourrait bien recoller les morceaux.",
      resumeEN: "At 76, Claude, as charming as he is irresponsible, is thrown out by his fourth wife. He ends up in shared custody with his children, whom he has carefully avoided all his life. An explosive cohabitation that might just patch the family back together.",
      type: "", festival: "", affiche: "affiches/claude.jpg", resa: "637973",
      seances: [{ date: "2027-01-03", heure: "16h", version: "VF" }]
    },
    {
      titre: "Un peu avant minuit",
      afcae: "reco",
      bande: "3f1uE9c97KY",
      de: "Nicolas Pariser",
      avec: "Melvil Poupaud, Chiara Mastroianni, Golshifteh Farahani",
      infos: "France | Drame | 1h47",
      resume: "Sur le point de se séparer, Léo, 49 ans, apprend la mort d'un père biologique qu'il n'a jamais connu. En attendant un rendez-vous chez le notaire, il passe quelques jours à Paris, entre sa fille militante et les fantômes de son passé. Le réalisateur d'Alice et le maire.",
      resumeEN: "About to split up with his partner, 49-year-old Léo learns of the death of a biological father he never knew. While waiting to see a notary, he spends a few days in Paris, between his activist daughter and the ghosts of his past. From the director of Alice and the Mayor.",
      type: "", festival: "Venise", affiche: "affiches/un-peu-avant-minuit.jpg", resa: "630059",
      seances: [{ date: "2027-01-06", heure: "17h30", version: "VF" }]
    },
    {
      titre: "Le Procès",
      afcae: "reco",
      bande: "mGN4OItSfiM",
      de: "Kai Stänicke",
      avec: "Paul Boche, Philip Froissant, Emilia Schüle",
      infos: "Allemagne | Drame | 2h02",
      resume: "Après quatorze ans d'absence, Hein revient sur son île natale. Mais la communauté refuse de le reconnaître et exige un procès pour qu'il prouve son identité. Un drame âpre et très beau, découvert à la Berlinale.",
      resumeEN: "After fourteen years away, Hein returns to the island where he was born. But the community refuses to recognise him and demands a trial so he can prove who he is. A stark, beautiful drama discovered at the Berlinale.",
      type: "", festival: "Berlin", affiche: "affiches/le-proces.jpg", resa: "633720",
      seances: [{ date: "2027-01-07", heure: "17h30", version: "VOSTFR" }]
    },
    {
      titre: "Naza",
      bande: "YIBRLEEaueo",
      de: "Yuval Abraham, Rachel Szor",
      avec: "",
      infos: "Royaume-Uni | Documentaire | 1h20 | Avertissement",
      resume: "Filmé de nuit sur les toits de Tel Aviv, loin du front, ce documentaire recueille la parole de militaires israéliens et décortique les mécanismes qui ont conduit au massacre de civils palestiniens à Gaza. Par les réalisateurs de No Other Land, Oscar du meilleur documentaire. Séance gratuite, suivie d'un débat.",
      resumeEN: "Filmed at night on the rooftops of Tel Aviv, far from the front line, this documentary gathers the words of Israeli soldiers and dissects the systems behind the mass killing of Palestinian civilians in Gaza. From the directors of the Oscar-winning No Other Land. Free screening, followed by a discussion.",
      type: "", festival: "Venise", affiche: "affiches/naza.jpg?v=2", resa: "", gratuit: true,
      seances: [{ date: "2027-01-07", heure: "19h30", version: "VOSTFR", type: "cine-debat" }]
    },
    {
      titre: "The Education of Jane Cumming",
      afcae: "reco",
      bande: "k9RwVe3cg_U",
      de: "Sophie Heldman",
      avec: "Claire Dunne, Fiona Shaw, Flora Nicholson",
      infos: "Royaume-Uni, Allemagne | Drame historique | 1h54",
      resume: "Édimbourg, 1810. Deux enseignantes voient leur vie basculer quand une de leurs élèves les accuse d'avoir une liaison. Inspiré d'une histoire vraie, un drame sur les préjugés, le courage et le prix de la vérité.",
      resumeEN: "Edinburgh, 1810. Two teachers see their lives turned upside down when one of their pupils accuses them of having an affair. Based on a true story, a drama about prejudice, courage and the price of truth.",
      type: "", festival: "Berlin", affiche: "affiches/the-education-of-jane-cumming.jpg", resa: "633983",
      seances: [{ date: "2027-01-08", heure: "17h30", version: "VOSTFR" }]
    },
    {
      titre: "Avengers : Doomsday",
      bande: { VF: "9bvOzCl3kXg", VOSTFR: "RnewXTiCuFM" },
      de: "Anthony et Joe Russo",
      avec: "Robert Downey Jr., Chris Hemsworth, Vanessa Kirby, Florence Pugh",
      infos: "États-Unis | Action | 2h30",
      resume: "Dans ce nouveau chapitre de la saga, des héros venus de différents univers s'unissent face à une menace sans précédent : le redoutable Docteur Fatalis, incarné par Robert Downey Jr.",
      resumeEN: "In this new chapter of the saga, heroes from different universes join forces against an unprecedented threat: the fearsome Doctor Doom, played by Robert Downey Jr.",
      type: "", festival: "", affiche: "affiches/avengers-doomsday.jpg", resa: "563668",
      seances: [
        { date: "2027-01-08", heure: "19h30", version: "VOSTFR" },
        { date: "2027-01-09", heure: "18h", version: "VF" }
      ]
    },
    {
      titre: "Les Filles d'Abraham",
      bande: "faxW5H6BhSg",
      de: "Hanaël El Yousfi",
      avec: "Mélissa Guers, Ava Baya, Gabrielle Cohen",
      infos: "France | Drame | 1h33",
      resume: "À Marseille, le temps d'un été, Myriam, de culture musulmane, renoue avec Eva, issue d'une famille juive, après des années de brouille. Elles vivent leur jeunesse loin des cadres imposés, jusqu'à ce qu'un drame bouleverse leurs familles et leurs destins.",
      resumeEN: "In Marseille, over one summer, Myriam, from a Muslim background, reconnects with Eva, from a Jewish family, after years apart. They live their youth free of imposed boundaries, until a tragedy upends their families and their futures.",
      type: "", festival: "Angoulême", prix: "Valois du public", affiche: "affiches/les-filles-d-abraham.jpg", resa: "637276",
      seances: [{ date: "2027-01-13", heure: "17h30", version: "VF" }]
    },
    {
      titre: "I Play Rocky",
      bande: { VF: "H7R0djDxm-8", VOSTFR: "SfVGf1pzCBU" },
      de: "Peter Farrelly",
      avec: "Anthony Ippolito, Matt Dillon, AnnaSophia Robb",
      infos: "États-Unis | Biopic | 2h08",
      resume: "L'histoire vraie d'un acteur inconnu qui écrit le scénario de Rocky et refuse de le vendre si on ne lui confie pas le rôle principal. Sylvester Stallone mise tout sur lui-même, et donne naissance à une légende du cinéma.",
      resumeEN: "The true story of an unknown actor who writes the script for Rocky and refuses to sell it unless he gets the lead role. Sylvester Stallone bets everything on himself, and gives birth to a movie legend.",
      type: "", festival: "", affiche: "affiches/i-play-rocky.jpg", resa: "604438",
      seances: [
        { date: "2027-01-13", heure: "19h30", version: "VOSTFR" },
        { date: "2027-01-15", heure: "19h30", version: "VF" }
      ]
    },
    {
      titre: "The Last Pickpocket in New York",
      bande: "xU-kqjiLUPk",
      de: "Noah Segan",
      avec: "John Turturro, Giancarlo Esposito, Tatiana Maslany, Steve Buscemi",
      infos: "États-Unis | Thriller | 1h28",
      resume: "Harry est le dernier pickpocket de New York. Un jour, il dérobe une mystérieuse clé USB qu'il revend à prix d'or. Mais elle appartient à une organisation criminelle sans pitié, et Harry n'a que quelques heures pour la récupérer.",
      resumeEN: "Harry is the last pickpocket in New York. One day he steals a mysterious USB stick and sells it for a fortune. But it belongs to a ruthless criminal organisation, and Harry has only a few hours to get it back.",
      type: "", festival: "Berlin", affiche: "affiches/the-last-pickpocket-in-new-york.jpg", resa: "626660",
      seances: [{ date: "2027-01-15", heure: "17h30", version: "VOSTFR" }]
    },
    {
      titre: "Un monde entre nous",
      bande: "QqDGQlSBaBY",
      de: "Kohei Kadowaki",
      avec: "",
      infos: "Japon | Animation | 1h57",
      resume: "Tsubasa et Gyotaro, 8 ans, sont inséparables. En grandissant, leur amitié se fissure jusqu'à un incident qui les sépare brutalement. Sur vingt-cinq ans, le récit délicat d'un lien qui résiste au temps.",
      resumeEN: "Tsubasa and Gyotaro, both eight, are inseparable. As they grow up, their friendship cracks until an incident tears them apart. Spanning twenty-five years, the delicate story of a bond that endures over time.",
      type: "", festival: "Cannes", affiche: "affiches/un-monde-entre-nous.jpg", resa: "632629",
      seances: [{ date: "2027-01-16", heure: "16h", version: "VF" }]
    },
    {
      titre: "Les Cœurs affamés",
      bande: "RbqESB3ObvI",
      de: "Nanni Moretti",
      avec: "Louis Garrel, Jasmine Trinca",
      infos: "Italie | Comédie romantique | 1h43",
      resume: "En plein match de tennis, Matteo voit surgir une inconnue en robe de mariée, qui échange quelques balles puis disparaît. Pendant sept ans, leurs vies se frôlent sans jamais se rejoindre, jusqu'au jour où le destin les réunit.",
      resumeEN: "In the middle of a tennis match, Matteo sees a stranger in a wedding dress appear, hit a few balls, then vanish. For seven years their lives brush past each other without meeting, until the day fate brings them together.",
      type: "", festival: "Venise", affiche: "affiches/les-coeurs-affames.jpg", resa: "628101",
      seances: [
        { date: "2027-01-16", heure: "18h30", version: "VOSTFR", type: "cine-diner" },
        { date: "2027-01-17", heure: "16h", version: "VF" }
      ]
    }

  ]
};
