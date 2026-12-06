import { RawCEItem } from "./realExamCESeriesPart1";

// ============================================================================
// SÉRIE 30 : PRESSE, CULTURE, SCIENCES & NCLC 10+ (39 questions)
// ============================================================================
export const CE_SERIES_30_ITEMS: RawCEItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Cinéma du Quartier",
    textContent:
      "Festival du film francophone\nCe soir à 19 h 30 : « L'Hiver à Gaspé » (comédie).\nTarif unique : 9 $ pour tous les spectateurs.\nBillets en vente uniquement à la caisse à partir de 18 h 30.",
    questionText: "Où faut-il acheter le billet pour voir le film ce soir ?",
    options: [
      "Sur Internet deux jours avant",
      "À la caisse du cinéma dès 18 h 30",
      "Par téléphone le matin",
      "Dans les bureaux de la mairie",
    ],
    correctIndex: 1,
    explanation: "L'affiche précise : « Billets en vente uniquement à la caisse à partir de 18 h 30 ».",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "SMS — Visite de musée",
    textContent:
      "Salut Yasmine ! Je suis devant le Musée des beaux-arts. L'entrée est gratuite ce mercredi soir de 17 h à 21 h pour l'exposition de photos. Tu me rejoins vers 18 h ?",
    questionText: "Pourquoi l'ami propose-t-il d'aller au musée ce mercredi soir ?",
    options: [
      "Parce qu'il y a un concert de piano",
      "Parce que l'accès est gratuit ce soir-là",
      "Parce que le musée ferme demain pour travaux",
      "Parce qu'il veut acheter des livres",
    ],
    correctIndex: 1,
    explanation: "L'entrée est gratuite ce mercredi soir de 17 h à 21 h.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Panneau — Salon du livre",
    textContent:
      "Salon du Livre de Montréal — Stand B14\nSéance de dédicaces de l'auteure Élise Gagné samedi de 14 h à 16 h.\nPhotos autorisées.\nLivres vendus sur place à la librairie centrale.",
    questionText: "Quel jour Élise Gagné signe-t-elle ses livres ?",
    options: [
      "Jeudi matin",
      "Vendredi soir",
      "Samedi après-midi",
      "Dimanche toute la journée",
    ],
    correctIndex: 2,
    explanation: "La séance de dédicaces a lieu samedi de 14 h à 16 h.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Message — Club de lecture",
    textContent:
      "Bonjour à tous !\nPour notre rencontre du mois d'octobre, nous lirons un court roman policier québécois : « Neige sur le fleuve » (110 pages). Rendez-vous le 22 octobre au Café des Arts.",
    questionText: "Quel genre de livre le club va-t-il lire en octobre ?",
    options: [
      "Une bande dessinée japonaise",
      "Un livre de cuisine italienne",
      "Un roman policier québécois",
      "Une biographie historique",
    ],
    correctIndex: 2,
    explanation: "Le message mentionne un court roman policier québécois.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Planétarium Rio Tinto Alcan",
    textContent:
      "Découvrir les étoiles en famille !\nSpectacle jeune public tous les samedis et dimanches à 11 h et 14 h.\nDurée : 45 minutes.\nGratuit pour les enfants de moins de 5 ans.",
    questionText: "Combien de temps dure le spectacle du planétarium ?",
    options: [
      "20 minutes",
      "45 minutes",
      "90 minutes",
      "Deux heures",
    ],
    correctIndex: 1,
    explanation: "L'affiche indique une durée de 45 minutes.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Courriel — Abonnement journal numérique",
    textContent:
      "Bienvenue parmi nos lecteurs !\nVotre abonnement d'essai d'un mois au journal « L'Actualité du Matin » est activé. Vous pouvez lire tous nos articles sans publicité sur ordinateur ou tablette.",
    questionText: "Combien de temps dure l'abonnement d'essai ?",
    options: [
      "Une semaine",
      "Quinze jours",
      "Un mois",
      "Un an",
    ],
    correctIndex: 2,
    explanation: "Le courriel parle d'un « abonnement d'essai d'un mois ».",
  },
  // A2 (7..12)
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Programme — Nuit des Musées à Québec",
    textContent:
      "Ce samedi 18 mai, douze musées et galeries d'art de la ville restent ouverts gratuitement de 18 h à minuit. Des navettes d'autobus électriques circuleront toutes les dix minutes entre les différents lieux d'exposition pour éviter aux visiteurs d'utiliser leur voiture en centre-ville.",
    questionText: "Comment les visiteurs peuvent-ils circuler facilement entre les musées samedi soir ?",
    options: [
      "En louant un bateau sur le fleuve",
      "Grâce à des navettes d'autobus régulières",
      "En empruntant gratuitement des taxis jaunes",
      "En prenant un train spécial vers la banlieue",
    ],
    correctIndex: 1,
    explanation: "Des navettes d'autobus électriques circulent toutes les dix minutes entre les lieux.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Concours de photographie amateur",
    textContent:
      "Chers passionnés de photo,\nLe thème de notre concours annuel est « Lumières d'automne au Canada ». Chaque participant peut envoyer au maximum deux photographies originales non retouchées avant le 30 novembre. Les dix meilleures œuvres seront exposées à la mairie en janvier et le gagnant recevra un bon d'achat de 300 $.",
    questionText: "Quelle règle doivent respecter les photos envoyées au concours ?",
    options: [
      "Elles doivent obligatoirement être en noir et blanc",
      "Elles ne doivent pas avoir été retouchées",
      "Elles doivent être imprimées sur grand format papier",
      "Elles doivent montrer uniquement des monuments historiques",
    ],
    correctIndex: 1,
    explanation: "Le règlement exige deux photographies originales non retouchées.",
  },
  {
    level: "A2",
    textCategory: "article_presse",
    textTitle: "Culture — Succès des balados francophones canadiens",
    textContent:
      "Écoutés dans le métro, en voiture ou en cuisinant, les balados — ou podcasts — connaissent une popularité record au Canada francophone. Histoire locale, enquêtes criminelles, humour ou vulgarisation scientifique : plus de quatre jeunes adultes sur dix déclarent en écouter au moins un par semaine, attirés par ce format gratuit et sans contrainte horaire.",
    questionText: "Pourquoi les jeunes adultes apprécient-ils particulièrement les balados selon ce texte ?",
    options: [
      "Parce qu'ils remplacent totalement les concerts musicaux",
      "Parce qu'ils sont gratuits et écoutables au moment choisi",
      "Parce qu'ils durent toujours moins de deux minutes",
      "Parce qu'ils ne nécessitent aucun téléphone ni ordinateur",
    ],
    correctIndex: 1,
    explanation: "Les auditeurs apprécient ce format gratuit et libre de toute contrainte horaire.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Invitation — Atelier de robotique jeunesse",
    textContent:
      "Bonjour !\nLa médiathèque municipale invite les jeunes de 10 à 14 ans à un atelier d'initiation à la robotique mercredi prochain de 15 h à 17 h. Aucun matériel à apporter : ordinateurs et kits de construction sont prêtés sur place. Inscription obligatoire à l'accueil (12 places seulement).",
    questionText: "Que doivent apporter les enfants inscrits à l'atelier de robotique ?",
    options: [
      "Leur propre ordinateur portable",
      "Une trousse d'outils électriques",
      "Rien, tout le matériel est fourni sur place",
      "Une contribution financière de 15 $",
    ],
    correctIndex: 2,
    explanation: "Il est précisé : « Aucun matériel à apporter : ordinateurs et kits de construction sont prêtés sur place ».",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Radio communautaire — Appel à bénévoles",
    textContent:
      "Radio Quartier 98,5 FM cherche de nouveaux animateurs bénévoles pour sa grille d'hiver ! Vous aimez le cinéma, la musique du monde ou les sports locaux ? Proposez une émission d'une heure par semaine. Formation technique gratuite assurée par notre équipe d'ingénieurs du son dès janvier.",
    questionText: "Que propose la radio aux personnes intéressées sans expérience technique ?",
    options: [
      "De travailler uniquement la nuit pendant un mois",
      "Une formation technique gratuite avant de démarrer",
      "Un salaire mensuel fixe de 1 500 dollars",
      "D'acheter leur propre microphone professionnel",
    ],
    correctIndex: 1,
    explanation: "Une formation technique gratuite est assurée dès janvier.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Report d'un concert symphonique",
    textContent:
      "Chers abonnés,\nEn raison d'une panne électrique affectant le système d'éclairage de la Grande Salle, le concert prévu ce vendredi 8 novembre est reporté au dimanche 17 novembre à 19 h 30. Vos billets actuels restent automatiquement valables. Si la nouvelle date ne vous convient pas, demandez un remboursement intégral avant mardi.",
    questionText: "Que doit faire un spectateur qui souhaite tout de même assister au concert reporté ?",
    options: [
      "Racheter un nouveau billet à moitié prix",
      "Conserver simplement ses billets actuels",
      "Téléphoner obligatoirement avant samedi matin",
      "Changer ses places pour le balcon supérieur",
    ],
    correctIndex: 1,
    explanation: "Les billets initiaux restent automatiquement valables pour le 17 novembre.",
  },
  // B1 (13..19)
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Sciences — Découverte d'une espèce de champignon dévoreuse de plastique",
    textContent:
      "Des biologistes d'une université canadienne viennent d'identifier dans des sols forestiers une souche rare de champignon capable de dégrader partiellement certains emballages de polyuréthane en quelques semaines à température ambiante. Bien que ce procédé soit encore loin d'une application industrielle à grande échelle, il ouvre une piste prometteuse pour compléter le recyclage mécanique classique des plastiques difficiles à traiter.",
    questionText: "Quelle nuance importante les chercheurs rappellent-ils au sujet de cette découverte ?",
    options: [
      "Le champignon est toxique pour toutes les forêts du Nord",
      "Le procédé n'est pas encore prêt pour une utilisation industrielle massive",
      "Cette méthode coûte dix fois plus cher que la fabrication de pétrole",
      "Elle ne fonctionne qu'à une température supérieure à 90 °C",
    ],
    correctIndex: 1,
    explanation: "L'article précise que le procédé reste encore loin d'une application industrielle à grande échelle.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Médias — Pourquoi les journaux locaux jouent un rôle irremplaçable",
    textContent:
      "Lorsque l'hebdomadaire d'une petite ville ferme faute de revenus publicitaires, les habitants perdent bien plus que les annonces culturelles du week-end. Les enquêtes montrent que dans les « déserts médiatiques » dépourvus de journalistes locaux, les réunions du conseil municipal sont moins suivies, la participation électorale diminue sensiblement et les dépenses publiques locales sont moins scrutées par les citoyens.",
    questionText: "Quelle conséquence démocratique entraîne la disparition d'un journal local ?",
    options: [
      "Une augmentation du prix des livres dans les librairies",
      "Une baisse de la participation civique et du contrôle de la vie municipale",
      "La fermeture immédiate des stations de télévision nationales",
      "Une hausse des impôts fonciers dès l'année suivante",
    ],
    correctIndex: 1,
    explanation: "Sans journalisme local, les citoyens suivent moins la mairie et participent moins aux élections.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Patrimoine — Sauver les théâtres historiques grâce aux coopératives citoyennes",
    textContent:
      "Menacées de démolition pour laisser place à des tours d'habitation, plusieurs anciennes salles de spectacle de quartier ont été rachetées par des regroupements de résidents. En diversifiant leur programmation — cinéma indépendant en semaine, spectacles d'humour le week-end et location de salle pour des conférences de quartier le matin — ces coopératives culturelles parviennent à équilibrer leurs comptes sans perdre leur âme patrimoniale.",
    questionText: "Comment ces coopératives réussissent-elles à maintenir l'équilibre financier des théâtres ?",
    options: [
      "En vendant les fauteuils anciens aux collectionneurs privés",
      "En ouvrant le lieu à des usages variés tout au long de la journée et de la semaine",
      "En augmentant fortement le prix des billets pour les étudiants",
      "En supprimant totalement les projections cinématographiques",
    ],
    correctIndex: 1,
    explanation: "Elles combinent cinéma, spectacles et locations matinales de salles pour rentabiliser le bâtiment.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Technologie — Comment la traduction assistée transforme les échanges scientifiques",
    textContent:
      "Pendant longtemps, les chercheurs non anglophones devaient consacrer une énergie considérable à rédiger leurs travaux directement en anglais sous peine de rester invisibles. Aujourd'hui, de grandes revues scientifiques internationales acceptent le dépôt d'articles rédigés en français ou en espagnol accompagnés de traductions techniques vérifiées, favorisant ainsi la circulation mondiale des savoirs tout en préservant la richesse conceptuelle de chaque langue.",
    questionText: "Quel progrès pour les chercheurs francophones cet article met-il en avant ?",
    options: [
      "L'interdiction de publier des articles scientifiques en langue anglaise",
      "La possibilité de publier dans leur langue grâce à des traductions fiables",
      "La gratuité de tous les congrès scientifiques internationaux",
      "La disparition complète des revues imprimées sur papier",
    ],
    correctIndex: 1,
    explanation: "Ils peuvent désormais soumettre leurs travaux en français tout en assurant leur diffusion internationale.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Musée de la civilisation — Numérisation libre des archives anciennes",
    textContent:
      "Bonne nouvelle pour les enseignants, généalogistes et artistes : plus de quatre-vingt mille cartes postales, photographies de rues du début du XXe siècle et affiches historiques viennent d'être numérisées en haute définition et placées dans le domaine public. Tout citoyen peut désormais les télécharger et les réutiliser gratuitement pour des projets éducatifs ou documentaires en mentionnant simplement la source d'archive.",
    questionText: "À quelle condition peut-on réutiliser ces archives numériques gratuites ?",
    options: [
      "Obtenir une autorisation écrite signée par le directeur du musée",
      "Citer simplement l'origine documentaire de l'archive",
      "Payer une redevance de 10 $ par image téléchargée",
      "Ne les diffuser qu'à l'intérieur des universités canadiennes",
    ],
    correctIndex: 1,
    explanation: "Elles sont libres d'usage gratuit sous réserve de mentionner la source d'archive.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Astronomie — Observer les aurores boréales loin de la pollution lumineuse",
    textContent:
      "Sous l'effet d'une activité solaire particulièrement intense cette année, des aurores boréales visibles à l'œil nu descendent parfois jusque dans le sud du Québec et de l'Ontario. Cependant, les halos orangés des autoroutes et des centres commerciaux masquent les lueurs les plus fines. Les clubs d'astronomie recommandent de s'éloigner d'au moins trente kilomètres des grandes agglomérations vers les réserves de ciel étoilé certifiées.",
    questionText: "Que faut-il faire pour observer nettement les aurores boréales faibles ?",
    options: [
      "Utiliser le flash de son téléphone pour éclairer le ciel",
      "S'éloigner de l'éclairage urbain vers des zones sombres protégées",
      "Regarder uniquement depuis le sommet d'un immeuble du centre-ville",
      "Attendre le plein midi par temps très nuageux",
    ],
    correctIndex: 1,
    explanation: "La pollution lumineuse des villes masque les aurores fines ; il faut s'en éloigner d'au moins 30 km.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Jeunesse et lecture — Le phénomène des « clubs de lecture silencieux »",
    textContent:
      "Né de l'envie de lire sans la pression de devoir commenter un livre imposé, le concept des « clubs de lecture silencieux » séduit de nombreux jeunes adultes dans les cafés canadiens. Chacun arrive avec l'ouvrage de son choix — roman, BD ou essai — lit tranquillement durant une heure aux côtés d'autres lecteurs, puis reste libre de discuter ou de repartir sans obligation de prise de parole publique.",
    questionText: "En quoi ces nouveaux clubs se distinguent-ils des cercles littéraires traditionnels ?",
    options: [
      "Les membres doivent résumer un livre obligatoire chaque dimanche matin",
      "Chacun lit son propre livre en silence sans obligation de débat ensuite",
      "Seuls les auteurs publiés sont autorisés à entrer dans le café",
      "Les participants écoutent un livre audio à voix haute en groupe",
    ],
    correctIndex: 1,
    explanation: "Chacun choisit son propre livre et lit en silence sans avoir à commenter ou débattre.",
  },
  // B2 (20..29)
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Médias — Comment l'économie de l'attention fragilise le journalisme d'enquête",
    textContent:
      "Sur Internet, un article bâclé en trente minutes à partir d'un titre provocateur génère souvent dix fois plus de clics immédiats qu'une enquête rigoureuse ayant exigé six mois de vérifications documentaires. Or, les algorithmes publicitaires rémunèrent presque exclusivement le volume instantané d'interactions. Pour sortir de cette impasse qui menace la qualité de l'information démocratique, plusieurs médias indépendants canadiens misent désormais sur l'abonnement des lecteurs et les fondations philanthropiques sans droit de regard éditorial.",
    questionText: "Pourquoi les algorithmes publicitaires pénalisent-ils le journalisme d'investigation ?",
    options: [
      "Parce que les enquêtes longues sont interdites sur les téléphones portables",
      "Parce que le modèle publicitaire récompense la rapidité et le sensationnalisme plutôt que le temps d'enquête",
      "Parce que les lecteurs préfèrent payer uniquement pour des vidéos publicitaires",
      "Parce que les fondations philanthropiques financent la presse à sensation",
    ],
    correctIndex: 1,
    explanation: "La publicité en ligne privilégie les clics rapides des titres accrocheurs au détriment des enquêtes longues et coûteuses.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Sciences — Pourquoi publier aussi les résultats scientifiques « négatifs » ?",
    textContent:
      "Lorsqu'une expérience de laboratoire confirme une hypothèse brillante, les revues prestigieuses s'empressent de la publier. À l'inverse, lorsqu'une molécule testée se révèle sans effet ou qu'une méthode échoue, l'étude finit presque toujours oubliée dans un tiroir. Ce « biais de publication » fait perdre un temps précieux et des millions de dollars à d'autres équipes à travers le monde qui répètent inutilement les mêmes impasses sans savoir qu'elles ont déjà été explorées.",
    questionText: "Quelle conséquence néfaste entraîne l'oubli des études aux résultats négatifs ?",
    options: [
      "Les laboratoires reçoivent trop de subventions publiques",
      "D'autres chercheurs refont inutilement les mêmes expériences infructueuses",
      "Les étudiants en sciences abandonnent les travaux pratiques",
      "Les revues scientifiques deviennent trop volumineuses pour être imprimées",
    ],
    correctIndex: 1,
    explanation: "Ignorant les échecs précédents non publiés, d'autres équipes gaspillent temps et ressources dans les mêmes impasses.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Cinéma — Le rayonnement international des coproductions franco-québécoises",
    textContent:
      "Portés par des accords bilatéraux dynamiques et des crédits d'impôt ciblés, les films d'auteur et documentaires coproduits entre le Québec, la France et la Belgique multiplient les sélections dans les grands festivals. Au-delà de la mise en commun de financements indispensables face aux budgets colossaux des plateformes américaines, ces collaborations croisées enrichissent la langue cinématographique en faisant dialoguer sensibilités, accents et équipes techniques de part et d'autre de l'Atlantique.",
    questionText: "Quel double bénéfice tire le cinéma francophone de ces coproductions internationales ?",
    options: [
      "Supprimer les doublages tout en interdisant les films américains en salle",
      "Réunir des budgets suffisants tout en créant une richesse artistique partagée",
      "Réduire la durée de tous les longs métrages à moins d'une heure",
      "Remplacer les salles de quartier par des plateformes payantes uniques",
    ],
    correctIndex: 1,
    explanation: "Elles permettent de financer des œuvres ambitieuses face aux géants tout en croisant talents et sensibilités.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Technologie — La sobriété numérique face à l'appétit énergétique des centres de données",
    textContent:
      "On imagine volontiers le stockage « dans le nuage » comme une réalité immatérielle et légère. En réalité, l'entraînement de grands modèles d'intelligence artificielle et la diffusion continue de vidéos haute définition mobilisent d'immenses hangars de serveurs gourmands en électricité et en eau douce pour leur refroidissement. Certains chercheurs plaident pour des modèles spécialisés plus frugaux et le réemploi de la chaleur fatale des serveurs pour chauffer des quartiers entiers en hiver.",
    questionText: "Quelle idée reçue cet article cherche-t-il à corriger à propos du numérique ?",
    options: [
      "Le fait que les ordinateurs soient trop chers pour les bibliothèques",
      "L'illusion que le stockage en ligne n'a aucun impact matériel ni énergétique",
      "La croyance que l'électricité hydroélectrique suffit déjà sans limites",
      "L'idée que le refroidissement des serveurs ne fonctionne qu'en été",
    ],
    correctIndex: 1,
    explanation: "L'article démonte l'image « immatérielle » du nuage en rappelant sa lourde empreinte électrique et hydrique.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Culture — Défendre le droit de découvrir sans algorithme de recommandation",
    textContent:
      "En nous proposant sans relâche des chansons, des films ou des romans « similaires à ce que vous avez aimé hier », les algorithmes de recommandation finissent par nous enfermer dans un miroir confortable de nos goûts passés. Or, la culture vivante naît souvent de la surprise, du détour et du choc inattendu avec une œuvre que nous n'aurions jamais songé à chercher — ce hasard heureux que cultivaient autrefois le disquaire indépendant ou la table d'un libraire passionné.",
    questionText: "Que reproche principalement l'auteur aux systèmes automatiques de recommandation culturelle ?",
    options: [
      "De recommander trop souvent des œuvres anciennes gratuites",
      "De restreindre la curiosité en enfermant le public dans ses goûts habituels",
      "D'exiger un abonnement trop coûteux pour écouter de la musique",
      "De favoriser uniquement les librairies indépendantes de quartier",
    ],
    correctIndex: 1,
    explanation: "Les algorithmes enferment dans la répétition du déjà-aimé au détriment de la découverte fortuite et du dépaysement.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Biomimétisme — Quand les ingénieurs canadiens copient la nature hivernale",
    textContent:
      "Pour concevoir des éoliennes ou des pales d'hélicoptère résistant mieux au givre verglaçant, des équipes d'ingénierie s'inspirent aujourd'hui de la structure microscopique des plumes de manchots et des feuilles de lotus. En reproduisant ces micro-reliefs hydrophobes sur des alliages métalliques, l'eau glacée glisse avant de pouvoir geler et former une croûte lourde, économisant ainsi d'importantes quantités d'énergie de dégivrage chimique ou thermique.",
    questionText: "Comment les surfaces inspirées du biomimétisme limitent-elles la formation de glace ?",
    options: [
      "En chauffant en permanence le métal grâce à des résistances internes",
      "En empêchant l'eau d'adhérer grâce à des reliefs microscopiques",
      "En libérant un produit chimique antigel à chaque averse",
      "En vibrant à haute fréquence dès que le vent souffle",
    ],
    correctIndex: 1,
    explanation: "Les micro-reliefs hydrophobes font glisser l'eau avant qu'elle ne gèle sur la surface.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Presse — La vérification des faits à l'ère des vidéos synthétiques",
    textContent:
      "Avec la démocratisation d'outils capables de cloner une voix ou de fabriquer une fausse allocution vidéo hyperréaliste en quelques minutes, le simple réflexe consistant à « croire ce que l'on voit de ses propres yeux » ne suffit plus. Les rédactions canadiennes renforcent leurs cellules de décryptage en croisant métadonnées géographiques, ombres solaires et confirmations multiples de terrain avant de relayer une séquence virale surgie lors d'une crise ou d'une campagne électorale.",
    questionText: "Comment les journalistes vérifient-ils désormais l'authenticité d'une vidéo virale ?",
    options: [
      "En comptant le nombre de partages obtenus sur les réseaux sociaux",
      "En croisant indices techniques, géolocalisation et recoupements sur le terrain",
      "En demandant automatiquement l'avis anonyme des internautes",
      "En refusant définitivement de diffuser toute image filmée par des témoins",
    ],
    correctIndex: 1,
    explanation: "Les cellules de vérification analysent métadonnées, ombres et sources multiples de terrain.",
  },
  {
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Conseil des arts — Soutenir la découvrabilité des contenus francophones en ligne",
    textContent:
      "Face à l'écrasante visibilité des catalogues anglophones sur les pages d'accueil des plateformes mondiales de diffusion, les créateurs de musique et de séries francophones peinent souvent à atteindre leur propre public sans investissements marketing massifs. Le nouveau plan d'action fédéral-provincial oblige les grands diffuseurs à intégrer des paramètres transparents de mise en valeur et d'indexation claire permettant aux utilisateurs de repérer aisément la création originale d'expression française.",
    questionText: "Quel problème ce plan d'action cherche-t-il à corriger sur les plateformes numériques ?",
    options: [
      "La qualité technique médiocre des enregistrements francophones",
      "Le manque de visibilité des œuvres francophones face à la domination des catalogues anglophones",
      "L'impossibilité de sous-titrer les films québécois en espagnol",
      "Le tarif trop bas des abonnements musicaux au Canada",
    ],
    correctIndex: 1,
    explanation: "Il vise à améliorer la « découvrabilité » des contenus francophones souvent noyés sur les interfaces mondiales.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Histoire des sciences — Les femmes pionnières sorties de l'oubli académique",
    textContent:
      "Pendant plus d'un siècle, nombre de chimistes, astronomes et mathématiciennes ayant effectué les calculs décisifs ou découvert des phénomènes majeurs ont été reléguées au rang d'« assistantes » dans les notes de bas de page, tandis que leurs directeurs de laboratoire recevaient les prix prestigieux. Ce biais historique, nommé « effet Matilda », fait aujourd'hui l'objet d'un vaste travail de réhabilitation dans les manuels universitaires et les expositions scientifiques publiques.",
    questionText: "Que désigne « l'effet Matilda » évoqué dans l'article ?",
    options: [
      "La difficulté historique des universités à financer les laboratoires d'astronomie",
      "La minimisation ou l'attribution à des collègues masculins des découvertes de femmes scientifiques",
      "Le retard technologique des instruments optiques au début du XXe siècle",
      "L'obligation pour les chercheuses de publier sous un pseudonyme littéraire",
    ],
    correctIndex: 1,
    explanation: "Il désigne l'invisibilisation des contributions scientifiques féminines souvent attribuées aux hommes dirigeants.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Arts vivants — Pourquoi le spectacle vivant résiste malgré les écrans domestiques",
    textContent:
      "On avait prédit que le cinéma à la demande puis les écrans géants domestiques sonneraient le glas des salles de concert et de théâtre. Il n'en est rien : les scènes canadiennes enregistrent un attachement renouvelé du public. Partager un même souffle, ressentir la fragilité unique d'un acteur ou d'un musicien sans possibilité de rembobiner ni de mettre sur pause répond à un besoin anthropologique profond de présence collective irréductible au visionnement solitaire.",
    questionText: "Comment l'auteur explique-t-il la vitalité actuelle du théâtre et des concerts ?",
    options: [
      "Le prix des billets de spectacle a chuté sous celui du cinéma",
      "Le besoin humain d'une expérience collective vécue en direct et irremplaçable",
      "Les plateformes de vidéo en ligne suppriment de plus en plus de films",
      "La télévision nationale ne diffuse plus aucun concert depuis cinq ans",
    ],
    correctIndex: 1,
    explanation: "L'expérience unique de la présence partagée et du direct répond à un besoin que les écrans solitaires ne comblent pas.",
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Épistémologie — Quand la corrélation statistique se substitue à l'explication causale",
    textContent:
      "Grâce aux masses colossales de données comportementales brassées en quelques millisecondes, certains théoriciens enthousiastes ont proclamé « la fin de la théorie scientifique » : peu importerait de comprendre pourquoi un phénomène se produit si la corrélation suffit à le prédire. Or, confondre corrélation robuste et causalité expose à de graves mécomptes : lorsqu'un contexte social évolue brusquement, un modèle dépourvu de compréhension des mécanismes sous-jacents s'effondre sans avertissement.",
    questionText: "Pourquoi l'auteur rejette-t-il l'idée que les mégadonnées rendent la théorie scientifique obsolète ?",
    options: [
      "Parce que les ordinateurs manquent de mémoire vive pour traiter les grands chiffres",
      "Parce que la simple corrélation sans compréhension des causes échoue dès que le contexte change",
      "Parce que les statistiques démographiques sont interdites dans les sciences dures",
      "Parce que les chercheurs refusent de partager leurs bases de données publiques",
    ],
    correctIndex: 1,
    explanation: "Sans comprendre le lien causal sous-jacent, la prédiction statistique devient aveugle et fragile face aux changements.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Critique culturelle — La muséification comme menace douce contre la culture vivante",
    textContent:
      "Transformer un quartier d'artistes animé ou une fête populaire spontanée en vitrine patrimoniale impeccablement balisée pour le tourisme culturel garantit certes des retombées économiques rapides. Mais à force de figer la tradition sous cloche pour satisfaire l'attente folklorique des visiteurs, on étouffe la part irrévérencieuse, bricolée et évolutive qui faisait précisément la vitalité de cette culture avant qu'elle ne devienne un décor.",
    questionText: "Quel danger l'auteur perçoit-il dans la « muséification » excessive d'une culture locale ?",
    options: [
      "La baisse immédiate du nombre de visiteurs étrangers dans la ville",
      "L'appauvrissement et la rigidification d'une culture vivante réduite à un spectacle figé",
      "La destruction physique des anciens bâtiments par les artistes locaux",
      "L'impossibilité pour les musées nationaux de financer leurs expositions",
    ],
    correctIndex: 1,
    explanation: "En figeant une culture pour l'attrait touristique, on tue sa spontanéité et sa capacité à se réinventer.",
  },
  {
    level: "C1",
    textCategory: "article_presse",
    textTitle: "Information — Le paradoxe du scepticisme généralisé face aux sources fiables",
    textContent:
      "Éduquer l'esprit critique ne consiste pas à enseigner qu'« aucune source ne mérite jamais confiance ». Paradoxalement, un relativisme cynique qui place sur un pied d'égalité le consensus vérifié par des pairs et la rumeur anonyme produit le même aveuglement que la crédulité naïve. Le discernement véritable repose sur l'apprentissage patient des méthodes de preuve : savoir distinguer une erreur honnête rectifiable d'une manipulation délibérée.",
    questionText: "Quel écueil l'auteur relève-t-il dans un doute poussé à l'extrême ?",
    options: [
      "Il décourage les citoyens d'acheter des livres imprimés",
      "Il finit par mettre toutes les affirmations au même niveau de valeur, vérités comme rumeurs",
      "Il oblige les journalistes à publier leurs articles sous anonymat",
      "Il empêche les scientifiques de formuler de nouvelles hypothèses",
    ],
    correctIndex: 1,
    explanation: "Douter indistinctement de tout annule le jugement en confondant savoir méthodique et simple rumeur.",
  },
  {
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Esthétique — La traduction littéraire comme recréation plutôt que décalque",
    textContent:
      "Traduire un roman d'une langue à l'autre ne s'apparente nullement au transcodage mécanique d'un manuel d'assemblage. Chaque langue découpe le réel avec sa propre musique syntaxique, ses sous-entendus historiques et ses registres d'humour. Le traducteur fidèle n'est donc pas celui qui s'asservit littéralement au mot à mot — trahissant ainsi l'effet vivant du texte — mais celui qui invente dans la langue d'arrivée un équivalent rythmique et affectif de même intensité.",
    questionText: "Quelle conception de la fidélité en traduction cet extrait défend-il ?",
    options: [
      "La reproduction exacte de l'ordre des mots du texte original",
      "La restitution de la force esthétique, du rythme et du sens vivant dans la langue cible",
      "La réécriture complète du dénouement du roman pour plaire au public local",
      "L'utilisation prioritaire de dictionnaires automatisés sans intervention humaine",
    ],
    correctIndex: 1,
    explanation: "La vraie fidélité consiste à recréer l'effet rythmique, stylistique et affectif plutôt qu'un calque littéral.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Sciences et société — La vulgarisation comme exigence démocratique",
    textContent:
      "Reléguer la vulgarisation scientifique au rang d'exercice accessoire, voire suspect aux yeux de pairs jaloux de leur jargon disciplinaire, laisse le champ libre aux vendeurs d'illusions simples sur des sujets aussi cruciaux que l'énergie nucléaire, les vaccins ou l'intelligence artificielle. Expliquer avec rigueur les incertitudes d'un savoir en train de se faire — sans caricaturer ni simplifier à outrance — représente aujourd'hui une responsabilité civique majeure des chercheurs.",
    questionText: "Pourquoi est-il si important selon ce texte que les scientifiques communiquent clairement au grand public ?",
    options: [
      "Pour obtenir plus facilement des contrats publicitaires privés",
      "Pour empêcher la désinformation sur des choix collectifs majeurs tout en montrant la rigueur du doute scientifique",
      "Pour dispenser les journalistes de vérifier les études publiées",
      "Pour éviter d'avoir à rédiger des thèses universitaires techniques",
    ],
    correctIndex: 1,
    explanation: "Si les chercheurs s'enferment dans le jargon, les simplificateurs occupent l'espace public sur des enjeux vitaux.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Philosophie de la technique — L'outil qui modèle silencieusement notre pensée",
    textContent:
      "Nous aimons nous figurer nos appareils de communication comme de dociles instruments neutres que nous manions souverainement selon nos intentions préalables. Pourtant, de l'écriture cunéiforme à la messagerie instantanée, chaque technique intellectuelle reconfigure subrepticement ce qu'elle nous rend facile ou pénible de penser : une interface conçue pour la réaction brève et l'indignation immédiate disqualifie presque physiquement la nuance hésitante et la patience du développement argumenté.",
    questionText: "Quelle illusion concernant les médias numériques l'auteur remet-il en cause ?",
    options: [
      "L'idée que leur fabrication consomme peu de métaux rares",
      "La croyance en leur neutralité totale sur la forme et la profondeur de notre pensée",
      "La conviction qu'ils permettent d'apprendre plus vite l'orthographe",
      "L'hypothèse qu'ils remplaceront tous les livres papier d'ici dix ans",
    ],
    correctIndex: 1,
    explanation: "Loin d'être neutres, les interfaces orientent nos modes de pensée en favorisant la réaction courte contre la nuance longue.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Littérature — Le roman comme laboratoire d'empathie face au dogmatisme",
    textContent:
      "À la différence du traité idéologique qui distribue d'emblée les certitudes morales entre coupables et innocents, la grande littérature romanesque installe le lecteur dans la contradiction intime de consciences qui se trompent, doutent et souffrent de leurs propres angles morts. En suspendant provisoirement le tribunal hâtif du jugement sommaire, le récit de fiction ne nous enseigne pas ce qu'il faut penser, mais nous entraîne à habiter la complexité d'autrui.",
    questionText: "En quoi la fiction romanesque se distingue-t-elle d'un discours purement idéologique selon cet extrait ?",
    options: [
      "Elle évite systématiquement d'aborder les sujets sociaux ou politiques",
      "Elle cultive le sens de la nuance et la compréhension de l'altérité au lieu d'imposer des verdicts",
      "Elle repose toujours sur des faits historiques vérifiés par des archives",
      "Elle vise exclusivement à divertir le lecteur sans susciter de réflexion",
    ],
    correctIndex: 1,
    explanation: "Le roman suspend le jugement simpliste et permet d'éprouver l'ambivalence et le point de vue complexe d'autrui.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Éthique scientifique — Les limites de la promesse transhumaniste d'augmentation",
    textContent:
      "À entendre certains promoteurs d'interfaces cerveau-machine, la finitude biologique humaine — fatigue, oubli, vieillissement — ne serait qu'une erreur d'ingénierie provisoire qu'il conviendrait de corriger au plus vite. C'est oublier que notre sensibilité morale, la valeur que nous accordons au courage, à l'engagement ou au soin des plus vulnérables puisent précisément dans notre vulnérabilité partagée. Éradiquer toute limite reviendrait peut-être à dissoudre ce qui fonde notre humanité commune.",
    questionText: "Quelle objection philosophique l'auteur oppose-t-il au projet d'effacer toute fragilité humaine ?",
    options: [
      "Les composants électroniques sont encore trop coûteux pour la sécurité sociale",
      "Notre éthique du soin, du courage et du lien repose justement sur notre finitude commune",
      "Les médecins ne disposent pas d'assez de temps pour installer ces appareils",
      "La mémoire parfaite empêcherait les ordinateurs de conserver leur utilité",
    ],
    correctIndex: 1,
    explanation: "Nos valeurs morales (soin, engagement, solidarité) sont enracinées dans notre vulnérabilité partagée.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Histoire culturelle — La peur récurrente de l'oubli face aux nouveaux supports",
    textContent:
      "Dans un célèbre dialogue de Platon, le roi d'Égypte redoutait déjà que l'invention de l'écriture n'atrophie la mémoire vive des hommes en leur donnant l'illusion du savoir sur des signes extérieurs. Chaque révolution des supports — imprimerie, photographie, moteurs de recherche — ravive cette angoisse légitime d'une perte intérieure. L'enjeu véritable n'est jamais de refuser la mémoire externalisée, mais de continuer d'exercer en parallèle l'esprit capable de l'interroger critiquement.",
    questionText: "Quelle attitude mesurée l'auteur adopte-t-il face aux craintes suscitées par chaque nouvel outil de mémoire ?",
    options: [
      "Rejeter les outils numériques pour revenir uniquement à la tradition orale",
      "Accepter ces supports externes tout en continuant à cultiver le jugement personnel critique",
      "Considérer que l'écriture a effectivement diminué l'intelligence humaine depuis l'Antiquité",
      "Interdire les moteurs de recherche dans les écoles jusqu'à l'âge de dix-huit ans",
    ],
    correctIndex: 1,
    explanation: "L'outil externe est légitime tant que l'individu continue d'exercer sa propre faculté critique pour le questionner.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Réflexion — L'art comme interruption nécessaire de l'utilitarisme ambiant",
    textContent:
      "Justifier le financement public d'une symphonie, d'un poème ou d'un musée uniquement par leurs « retombées touristiques indirectes » sur l'hôtellerie et la restauration revient déjà à céder sur l'essentiel. L'œuvre artistique ne tire pas sa légitimité d'être rentable : sa dignité tient justement à ce qu'elle résiste à la réduction utilitaire, offrant à une communauté l'espace symbolique indispensable pour se représenter elle-même hors de la pure survie marchande.",
    questionText: "Pourquoi l'auteur critique-t-il la défense des arts par les seules retombées économiques ?",
    options: [
      "Parce que les musées attirent finalement très peu de touristes étrangers",
      "Parce que cet argument soumet la valeur intrinsèque de l'art à la logique marchande",
      "Parce que les hôtels devraient financer directement les orchestres symphoniques",
      "Parce que la poésie coûte plus cher à produire que le cinéma commercial",
    ],
    correctIndex: 1,
    explanation: "Défendre l'art uniquement pour son rendement touristique nie sa valeur essentielle hors de toute utilité marchande.",
  },
];

// ============================================================================
// SÉRIE 31 : DROIT, IMMIGRATION & GRANDS DÉBATS (39 questions)
// ============================================================================
export const CE_SERIES_31_ITEMS: RawCEItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Centre d'accueil des nouveaux arrivants",
    textContent:
      "Bienvenue à Moncton !\nAccueil gratuit pour les nouveaux arrivants :\nLundi, mercredi et vendredi de 9 h à 16 h.\nAide pour les formulaires, le logement et la recherche d'emploi.\nSans rendez-vous.",
    questionText: "Quels jours le centre d'accueil est-il ouvert ?",
    options: [
      "Du lundi au vendredi sans interruption",
      "Le lundi, mercredi et vendredi",
      "Uniquement le samedi matin",
      "Le mardi et le jeudi",
    ],
    correctIndex: 1,
    explanation: "L'affiche précise : « Lundi, mercredi et vendredi de 9 h à 16 h ».",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "SMS — Récupération carte d'identité",
    textContent:
      "Service Canada — Bonjour Karim, votre nouveau document officiel est prêt. Vous pouvez passer le chercher au comptoir 3 entre 8 h 30 et 15 h 30 avec votre reçu papier.",
    questionText: "Que doit montrer Karim au comptoir 3 ?",
    options: [
      "Son diplôme universitaire",
      "Son reçu papier",
      "Sa carte de transport",
      "Une facture d'électricité",
    ],
    correctIndex: 1,
    explanation: "Le message demande d'apporter son reçu papier.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Panneau — Poste de police communautaire",
    textContent:
      "En cas d'urgence vitale (accident, incendie, danger immédiat), composez le 911.\nPour les renseignements non urgents ou déclarer un objet perdu, appelez le 514-555-0100.",
    questionText: "Quel numéro faut-il composer pour signaler un simple portefeuille perdu ?",
    options: [
      "Le 911 immédiatement",
      "Le 514-555-0100",
      "Le 811",
      "Le 311",
    ],
    correctIndex: 1,
    explanation: "Pour les cas non urgents ou objets perdus, il faut appeler le 514-555-0100.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Message — Café rencontre francophone",
    textContent:
      "Bonjour à tous les nouveaux voisins !\nCe dimanche à 15 h, nous organisons un café-rencontre amical au centre communautaire pour pratiquer le français et faire connaissance autour d'un thé. Entrée libre !",
    questionText: "Quel est l'objectif de cette rencontre de dimanche ?",
    options: [
      "Passer un examen officiel payant",
      "Pratiquer le français et rencontrer des voisins",
      "Vendre des meubles d'occasion",
      "Nettoyer le jardin du centre",
    ],
    correctIndex: 1,
    explanation: "La rencontre permet de pratiquer le français et de faire connaissance autour d'un thé.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Heures d'ouverture du consulat",
    textContent:
      "Service des passeports et visas\nDépôt des dossiers : de 9 h à 12 h sur rendez-vous.\nRetrait des documents prêts : de 14 h à 16 h sans rendez-vous.\nFermé les jours fériés canadiens.",
    questionText: "À quel moment peut-on venir retirer un passeport prêt sans rendez-vous ?",
    options: [
      "De 9 h à 12 h",
      "De 12 h à 14 h",
      "De 14 h à 16 h",
      "Les jours fériés",
    ],
    correctIndex: 2,
    explanation: "Le retrait des documents sans rendez-vous se fait de 14 h à 16 h.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "SMS — Rappel rendez-vous aide juridique",
    textContent:
      "Bonjour Madame Koné, nous confirmons votre consultation gratuite avec Maître Gagnon demain mardi à 11 h au bureau 12. Pensez à apporter votre contrat de location.",
    questionText: "Quel papier Mme Koné doit-elle apporter demain ?",
    options: [
      "Son contrat de travail",
      "Son contrat de location",
      "Son billet d'avion",
      "Sa fiche de paie",
    ],
    correctIndex: 1,
    explanation: "Le message lui demande d'apporter son contrat de location.",
  },
  // A2 (7..12)
  {
    level: "A2",
    textCategory: "communique_officiel",
    textTitle: "Information citoyenne — Obtenir son numéro d'assurance sociale (NAS)",
    textContent:
      "Le Numéro d'assurance sociale (NAS) à neuf chiffres est indispensable pour travailler légalement au Canada et accéder aux programmes gouvernementaux. La demande est entièrement gratuite : il n'est jamais nécessaire de payer un intermédiaire. Présentez-vous en personne dans un bureau de Service Canada avec votre document d'immigration original valide et une preuve d'adresse.",
    questionText: "Combien coûte la demande officielle d'un Numéro d'assurance sociale ?",
    options: [
      "25 dollars en bureau de poste",
      "C'est entièrement gratuit",
      "50 dollars payés à l'employeur",
      "100 dollars pour les nouveaux arrivants",
    ],
    correctIndex: 1,
    explanation: "Le communiqué souligne que la demande est entièrement gratuite.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Cérémonie de citoyenneté canadienne",
    textContent:
      "Félicitations Monsieur Benali,\nVous êtes invité à prêter le serment de citoyenneté canadienne le vendredi 12 décembre à 10 h à l'hôtel de ville de Laval. Vous pouvez amener deux invités adultes et vos enfants. Veuillez arriver trente minutes à l'avance avec votre carte de résident permanent, qui sera reprise lors de la cérémonie.",
    questionText: "Que deviennent les cartes de résident permanent lors de cette cérémonie ?",
    options: [
      "Elles sont prolongées de cinq années supplémentaires",
      "Elles sont rendues aux agents lors de la cérémonie",
      "Elles doivent être envoyées par la poste le mois suivant",
      "Elles sont conservées comme souvenir personnel",
    ],
    correctIndex: 1,
    explanation: "Le courriel indique : « avec votre carte de résident permanent, qui sera reprise lors de la cérémonie ».",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Clinique juridique mobile — Permanences gratuites",
    textContent:
      "Vous avez une question sur vos droits au logement, un litige avec un employeur ou votre statut migratoire ? Des étudiants en droit supervisés par des avocats offrent des consultations gratuites et confidentielles tous les jeudis soirs de 17 h 30 à 20 h à la maison de quartier Côte-des-Neiges. Prise de rendez-vous recommandée.",
    questionText: "Qui assure les consultations à la clinique juridique du jeudi soir ?",
    options: [
      "Des conseillers municipaux élus",
      "Des étudiants en droit encadrés par des avocats",
      "Des agents immobiliers bénévoles",
      "Des inspecteurs du ministère des Finances",
    ],
    correctIndex: 1,
    explanation: "Elles sont assurées par des étudiants en droit supervisés par des avocats.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Message — Traduction certifiée de documents officiels",
    textContent:
      "Bonjour,\nPour que votre acte de naissance et vos relevés de notes soient acceptés par les services d'immigration canadiens, la traduction doit être réalisée et signée par un traducteur agréé membre d'un ordre professionnel reconnu. Les traductions effectuées par un ami ou via un site Internet gratuit sont systématiquement refusées.",
    questionText: "Pourquoi ne peut-on pas faire traduire ses papiers officiels par un ami bilingue ?",
    options: [
      "Parce que le délai postal est trop long",
      "Parce que les services exigent la signature d'un traducteur agréé",
      "Parce que la traduction doit être manuscrite sur papier bleu",
      "Parce que les amis facturent plus cher qu'un professionnel",
    ],
    correctIndex: 1,
    explanation: "La traduction doit obligatoirement être certifiée par un traducteur agréé membre d'un ordre reconnu.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Guide d'accueil — Inscription scolaire des enfants",
    textContent:
      "Nouveaux arrivants avec enfants de 5 à 16 ans :\nL'instruction est obligatoire et gratuite dans les écoles publiques canadiennes. Pour inscrire votre enfant dès votre arrivée, contactez la commission scolaire ou le centre de services scolaires de votre quartier avec le passeport de l'enfant, son carnet de vaccination et votre bail d'habitation.",
    questionText: "Quel document prouve le quartier de résidence pour l'inscription à l'école ?",
    options: [
      "Le carnet de vaccination",
      "Le bail d'habitation",
      "Le billet d'avion",
      "Le contrat de téléphone",
    ],
    correctIndex: 1,
    explanation: "Le bail d'habitation sert à prouver le domicile dans le secteur scolaire.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Alerte fraude — Protéger ses démarches d'immigration",
    textContent:
      "Attention : seules les autorités gouvernementales officielles (IRCC et ministères provinciaux) décident de l'attribution d'un visa ou d'une résidence permanente. Aucun conseiller privé ni aucune agence ne peut vous garantir un traitement accéléré moyennant un paiement supplémentaire. Méfiez-vous de toute offre d'emploi exigeant de l'argent avant votre arrivée.",
    questionText: "Quel comportement suspect doit immédiatement alerter un candidat à l'immigration ?",
    options: [
      "Un site officiel se terminant par .gc.ca",
      "Une personne promettant un visa accéléré ou un emploi contre de l'argent",
      "Une demande d'attestation de niveau de français TCF",
      "Un entretien vidéo gratuit avec un recruteur d'entreprise",
    ],
    correctIndex: 1,
    explanation: "Personne ne peut vendre une accélération ni exiger d'argent en échange d'une offre d'emploi.",
  },
  // B1 (13..19)
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Régions — Des villes moyennes séduisent de plus en plus les nouveaux arrivants",
    textContent:
      "Si Toronto, Montréal et Vancouver accueillent encore la majorité des immigrants, des villes moyennes comme Sherbrooke, Moncton, Trois-Rivières ou Sudbury attirent aujourd'hui de nombreuses familles. Le coût du logement nettement plus abordable, les trajets quotidiens courts et les programmes locaux d'accueil personnalisé facilitent une intégration rapide et permettent d'accéder plus aisément à la propriété au bout de quelques années.",
    questionText: "Quels atouts poussent de nombreuses familles à choisir les villes moyennes canadiennes ?",
    options: [
      "Des hivers totalement dépourvus de neige et de gel",
      "Des loyers plus accessibles, peu d'embouteillages et un accueil de proximité",
      "L'absence d'impôts provinciaux sur les salaires",
      "L'obligation d'y rester moins de six mois",
    ],
    correctIndex: 1,
    explanation: "L'article cite le logement abordable, les trajets courts et l'accompagnement local personnalisé.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Droits de la personne — Interdiction de discrimination au logement",
    textContent:
      "En vertu des chartes canadiennes et provinciales des droits et libertés, un propriétaire n'a pas le droit de refuser de louer un appartement en raison de l'origine nationale, de la religion, de la langue maternelle, de la présence d'enfants ou de la situation familiale d'un candidat. Il peut uniquement vérifier la capacité financière du locataire à payer le loyer et consulter ses références locatives précédentes.",
    questionText: "Sur quel critère légal un propriétaire a-t-il le droit d'évaluer un dossier de location ?",
    options: [
      "Le pays d'origine ou le nom de famille du demandeur",
      "La solvabilité financière et les références de location antérieures",
      "Le nombre d'enfants scolarisés dans le foyer",
      "La pratique religieuse des futurs occupants",
    ],
    correctIndex: 1,
    explanation: "Seules la capacité de payer le loyer et les références locatives sont légales.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Francophonie — Le rôle clé des communautés francophones hors Québec",
    textContent:
      "Plus d'un million de Canadiens vivent et travaillent en français à l'extérieur du Québec, notamment en Acadie, en Ontario franco-ontarienne et au Manitoba. Pour assurer la vitalité de leurs écoles, hôpitaux et médias locaux, ces communautés mènent d'importantes campagnes de recrutement afin d'accueillir des immigrants francophones dans tous les secteurs économiques et de faciliter leur enracinement durable en français.",
    questionText: "Pourquoi les communautés francophones hors Québec encouragent-elles l'immigration en français ?",
    options: [
      "Pour fermer les écoles anglophones de leurs provinces",
      "Pour soutenir la vitalité démographique de leurs institutions et services en français",
      "Pour limiter les échanges économiques avec les régions voisines",
      "Pour remplacer tous les travailleurs saisonniers agricoles",
    ],
    correctIndex: 1,
    explanation: "Accueillir des francophones renforce leurs écoles, services de santé, médias et vie économique en français.",
  },
  {
    level: "B1",
    textCategory: "courriel",
    textTitle: "Courriel officiel — Préparation à l'évaluation linguistique NCLC",
    textContent:
      "Madame Diop,\nDans le cadre des programmes d'immigration francophone ou d'Entrée Express, vos résultats aux quatre compétences du TCF Canada (compréhensions orale et écrite, expressions orale et écrite) sont convertis selon les Niveaux de compétence linguistique canadiens (NCLC). Obtenir au minimum un niveau NCLC 7 dans chacune des quatre épreuves ouvre droit à des points bonifiés importants dans le bassin de sélection.",
    questionText: "Quelle condition faut-il remplir pour bénéficier des points complets liés au NCLC 7 ?",
    options: [
      "Réussir uniquement l'épreuve de compréhension écrite",
      "Atteindre au moins le niveau NCLC 7 dans chacune des quatre compétences",
      "Passer le test uniquement dans une ville de l'Ouest canadien",
      "Avoir déjà vécu cinq ans au Canada avant l'examen",
    ],
    correctIndex: 1,
    explanation: "Les points bonifiés demandent d'atteindre le NCLC 7 dans les quatre épreuves.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Consommation — Protéger ses informations bancaires lors d'une location en ligne",
    textContent:
      "Face à la forte demande locative, certains escrocs publient de fausses annonces d'appartements impeccables à prix très avantageux sur les réseaux sociaux, en exigeant un virement de caution à l'avance avant même toute visite sous prétexte qu'ils se trouvent temporairement à l'étranger. Les associations de locataires rappellent de ne jamais verser aucune somme avant d'avoir visité physiquement les lieux et vérifié l'identité du bailleur.",
    questionText: "Quel comportement permet d'éviter une arnaque fréquente lors d'une recherche de logement ?",
    options: [
      "Payer deux mois de loyer d'avance pour réserver l'appartement sans le voir",
      "Refuser tout paiement avant une visite réelle et la vérification du propriétaire",
      "Envoyer une copie de son passeport à chaque annonce trouvée en ligne",
      "Choisir uniquement les annonces dont le propriétaire déclare être à l'étranger",
    ],
    correctIndex: 1,
    explanation: "Il ne faut jamais envoyer d'argent avant d'avoir visité physiquement le logement et vérifié le bailleur.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Justice — La médiation citoyenne avant le procès au tribunal",
    textContent:
      "Un conflit de voisinage pour une haie trop haute ou un désaccord avec un artisan pour des travaux inachevés ne nécessite pas toujours une procédure judiciaire longue et coûteuse. Les centres de justice de proximité proposent gratuitement des séances de médiation encadrées par un tiers neutre : les deux parties expriment leurs besoins dans un climat respectueux et parviennent souvent en une seule rencontre à une entente écrite durable.",
    questionText: "Quel avantage offre le recours à la médiation citoyenne pour un litige simple ?",
    options: [
      "Elle inflige automatiquement une amende au voisin dès le premier jour",
      "Elle permet de trouver gratuitement et rapidement un accord amiable",
      "Elle oblige chaque partie à engager deux avocats spécialisés",
      "Elle dure généralement plus de trois ans avant toute solution",
    ],
    correctIndex: 1,
    explanation: "Gratuite et rapide, la médiation aboutit souvent dès la première rencontre à un accord durable.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Culture civique — Le bénévolat comme porte d'entrée dans la société canadienne",
    textContent:
      "Au Canada, s'impliquer quelques heures par mois dans un festival local, une banque alimentaire ou un club sportif est bien plus qu'un simple passe-temps généreux : le bénévolat constitue un véritable levier social. Pour une personne récemment arrivée, il permet de pratiquer la langue dans un cadre bienveillant, de découvrir les valeurs d'entraide de la collectivité et même d'obtenir de précieuses références locales pour son CV.",
    questionText: "En quoi le bénévolat aide-t-il particulièrement un nouvel arrivant ?",
    options: [
      "Il garantit l'obtention automatique d'un passeport en six mois",
      "Il facilite la pratique du français, le lien social et l'obtention de références locales",
      "Il dispense de payer les impôts locaux pendant deux ans",
      "Il remplace les études universitaires dans le domaine médical",
    ],
    correctIndex: 1,
    explanation: "Il aide à pratiquer la langue, à créer du lien et à enrichir son CV de références locales.",
  },
  // B2 (20..29)
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Politique publique — Mieux arrimer seuils d'immigration et capacités d'accueil",
    textContent:
      "Si un large consensus reconnaît que le dynamisme démographique et économique du Canada repose sur l'apport de l'immigration face au vieillissement de la population active, les débats portent désormais sur la planification concrète de l'accueil. Plusieurs économistes et maires soulignent que fixer des cibles nationales ambitieuses suppose simultanément d'investir massivement dans la construction de logements, les transports collectifs, les écoles et la reconnaissance rapide des diplômes étrangers, faute de quoi la pression pèse tant sur les résidents que sur les nouveaux venus.",
    questionText: "Quelle critique constructive les maires et économistes formulent-ils sur la politique d'accueil ?",
    options: [
      "Le pays n'a plus besoin de main-d'œuvre qualifiée dans aucun secteur",
      "L'accueil doit être étroitement coordonné avec le logement, les infrastructures et la reconnaissance des acquis",
      "Les nouveaux arrivants devraient être interdits dans toutes les grandes villes",
      "Il faut supprimer les cours de langue gratuits pour financer les routes",
    ],
    correctIndex: 1,
    explanation: "Les cibles d'immigration doivent s'accompagner d'investissements coordonnés en logement, services et équivalences.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Droit et société — L'importance de la langue française dans la justice accessible",
    textContent:
      "Le droit d'obtenir un procès ou des services judiciaires dans l'une ou l'autre des deux langues officielles du Canada ne représente pas une simple courtoisie symbolique. Lorsqu'un citoyen comparaît comme témoin, prévenu ou demandeur dans une procédure familiale ou commerciale, la moindre nuance de vocabulaire engage sa liberté ou son patrimoine. Pouvoir s'exprimer et comprendre chaque subtilité de la procédure en français constitue une garantie élémentaire d'égalité devant la loi.",
    questionText: "Pourquoi la possibilité d'être entendu en français au tribunal est-elle jugée essentielle ?",
    options: [
      "Parce que les procès en français durent deux fois moins longtemps",
      "Parce que la maîtrise fine de la langue conditionne la compréhension et l'équité de la défense",
      "Parce que les juges canadiens ne comprennent pas les documents traduits",
      "Parce que cela réduit les honoraires facturés par les huissiers",
    ],
    correctIndex: 1,
    explanation: "Chaque nuance linguistique pèse sur les droits ; comprendre et s'exprimer dans sa langue garantit l'équité juridique.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Société — Comprendre la laïcité et la diversité religieuse dans l'espace canadien",
    textContent:
      "Les débats autour du vivre-ensemble révèlent souvent des approches contrastées au sein même du Canada entre le modèle multiculturaliste fédéral et l'interculturalisme québécois axé sur une culture publique commune en français. Au-delà des divergences politiques légitimes sur les symboles religieux dans la fonction publique, les sociologues rappellent que l'intégration réussie passe surtout au quotidien par l'égalité d'accès à l'emploi, le voisinage mixte et l'école publique partagée.",
    questionText: "Sur quel point les sociologues insistent-ils au-delà des débats théoriques sur les modèles ?",
    options: [
      "La suppression complète des cours d'histoire dans les écoles publiques",
      "Le rôle décisif de l'égalité concrète à l'emploi, au logement et à l'école",
      "L'impossibilité pour des cultures différentes de partager un même quartier",
      "Le remplacement des langues officielles par une langue universelle unique",
    ],
    correctIndex: 1,
    explanation: "L'intégration concrète dépend avant tout de l'accès équitable à l'emploi, de la mixité de voisinage et de l'école partagée.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Réconciliation — Vers une meilleure transmission de l'histoire des Premières Nations",
    textContent:
      "Longtemps réduits à quelques paragraphes marginaux dans les manuels scolaires canadiens, l'histoire millénaire, les traités fondateurs et les traumatismes des pensionnats autochtones occupent désormais une place centrale dans les programmes d'histoire et les formations publiques. Aux yeux des éducateurs autochtones et allochtones, cette vérité historique documentée ne vise pas à figer la culpabilité, mais à bâtir une relation adulte fondée sur le respect mutuel des droits reconnus.",
    questionText: "Quel est l'esprit de l'enseignement renouvelé de l'histoire autochtone selon les éducateurs ?",
    options: [
      "Effacer entièrement les autres chapitres de l'histoire canadienne",
      "Établir une connaissance lucide et respectueuse afin de fonder une relation plus juste",
      "Interdire les musées d'histoire dans les capitales provinciales",
      "Limiter ces cours aux seuls étudiants des facultés de droit",
    ],
    correctIndex: 1,
    explanation: "La reconnaissance lucide du passé permet de construire un dialogue respectueux et fondé sur le droit.",
  },
  {
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Éthique administrative — La transparence des délais dans le traitement des visas",
    textContent:
      "Pour un travailleur qualifié ayant démissionné de son poste ou une famille séparée par les frontières, l'attente prolongée sans nouvelle d'un dossier d'immigration génère une insécurité psychologique et financière majeure. Plusieurs rapports du vérificateur général plaident pour des tableaux de bord personnalisés indiquant non plus une moyenne théorique opaque, mais l'étape exacte où se trouve chaque demande individuelle et les motifs de tout retard exceptionnel.",
    questionText: "Quelle amélioration concrète les rapports recommandent-ils pour les demandeurs de visa ?",
    options: [
      "Supprimer la vérification des antécédents judiciaires pour gagner du temps",
      "Offrir un suivi précis en temps réel de l'état exact de chaque dossier individuel",
      "Doubler les frais administratifs pour financer plus d'imprimantes",
      "Limiter le dépôt des demandes à deux semaines par année",
    ],
    correctIndex: 1,
    explanation: "Ils préconisent des outils indiquant précisément l'étape réelle du dossier et les raisons d'éventuels retards.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Démocratie locale — Les budgets participatifs redonnent goût à la politique",
    textContent:
      "Face à l'abstention croissante aux élections municipales, plusieurs arrondissements réservent chaque année une enveloppe budgétaire directe sur laquelle les citoyens proposent puis votent eux-mêmes des projets d'aménagement : plantation d'arbres fruitiers, éclairage de sentiers, terrains de pétanque ou fontaines publiques. Lorsqu'un habitant voit l'idée qu'il a soumise concrétisée au coin de sa rue six mois plus tard, son sentiment d'impuissance civique recule nettement.",
    questionText: "Quel effet démocratique positif produisent les budgets participatifs de quartier ?",
    options: [
      "Ils suppriment la nécessité d'élire un conseil municipal",
      "Ils démontrent concrètement aux citoyens que leur voix peut transformer leur milieu de vie",
      "Ils réduisent de moitié les impôts fonciers de tous les propriétaires",
      "Ils réservent les subventions publiques aux grandes entreprises locales",
    ],
    correctIndex: 1,
    explanation: "Voir un projet citoyen se concrétiser rapidement dans la rue réduit le sentiment d'impuissance politique.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Droit des locataires — Encadrer les locations touristiques de courte durée",
    textContent:
      "Dans les quartiers historiques de Québec et Montréal, la multiplication de logements entiers transformés en hébergements touristiques à la nuitée a retiré des milliers d'appartements du marché locatif résidentiel, tout en générant des nuisances sonores pour les voisins permanents. Les nouveaux règlements exigent désormais un numéro d'enregistrement affiché obligatoirement sur chaque annonce et réservent strictement la location touristique de courte durée à la résidence principale occupée par son habitant.",
    questionText: "Quelle restriction majeure les nouveaux règlements imposent-ils aux locations de courte durée ?",
    options: [
      "Elles sont autorisées uniquement durant les mois d'hiver",
      "Elles sont limitées à la résidence principale de l'hôte avec numéro officiel",
      "Elles doivent être proposées au même prix qu'un loyer mensuel classique",
      "Elles sont interdites même aux propriétaires vivant sur place toute l'année",
    ],
    correctIndex: 1,
    explanation: "La location touristique ponctuelle est restreinte à la résidence principale avec enregistrement obligatoire.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Intégration — Les cours de francisation en milieu de travail gagnent les PME",
    textContent:
      "Suivre des cours de français le soir après une journée fatigante en usine ou dans un entrepôt s'avère souvent difficile pour les travailleurs parents de jeunes enfants. Pour lever cet obstacle, des programmes publics financent désormais des cours de francisation donnés directement sur le lieu de travail pendant les heures rémunérées. Les entreprises participantes observent une meilleure sécurité sur les chaînes de production et une forte hausse de la fidélité de leurs équipes.",
    questionText: "Pourquoi les cours dispensés au travail rencontrent-ils plus de succès que les cours du soir ?",
    options: [
      "Parce qu'ils ne comportent aucun exercice oral ni lecture",
      "Parce qu'ils s'intègrent au temps payé sans s'ajouter à la fatigue familiale du soir",
      "Parce qu'ils garantissent une promotion immédiate au poste de directeur",
      "Parce qu'ils durent seulement cinq minutes par semaine",
    ],
    correctIndex: 1,
    explanation: "Suivre les cours sur les heures rémunérées évite l'obstacle de la fatigue et des contraintes familiales du soir.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Débat juridique — Désengorger les tribunaux grâce à la clarté des amendes",
    textContent:
      "Près de la moitié des audiences des tribunaux municipaux concernent des contestations de contraventions routières ou de stationnement rédigées de façon ambiguë ou perçues comme arbitraires. Plutôt que de multiplier les juges pour traiter ce contentieux routinier, plusieurs juristes suggèrent de rendre la signalisation urbaine limpide et de permettre une contestation photographique en ligne avec réponse rapide, libérant ainsi le temps judiciaire pour les affaires graves exigeant un véritable débat contradictoire.",
    questionText: "Quelle solution est avancée pour alléger l'encombrement des tribunaux municipaux ?",
    options: [
      "Supprimer toutes les règles de stationnement en centre-ville",
      "Clarifier la signalisation et numériser le traitement simple des contestations courantes",
      "Doubler le montant de toutes les amendes pour décourager les recours",
      "Interdire aux citoyens de contester toute contravention devant la justice",
    ],
    correctIndex: 1,
    explanation: "Une signalisation claire et une contestation simple en ligne libèrent les tribunaux pour les dossiers complexes.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Droit du numérique — Encadrer la reconnaissance faciale dans les commerces",
    textContent:
      "Plusieurs chaînes de magasins ont dû interrompre le déploiement secret de caméras à reconnaissance faciale censées repérer d'anciens auteurs de vols à l'étalage. Les commissaires à la vie privée ont rappelé que capter les traits biométriques uniques de milliers de clients innocents à leur insu constitue une atteinte disproportionnée à la vie privée, d'autant que les taux d'erreur de ces systèmes sur certains visages exposent à des interpellations injustifiées.",
    questionText: "Pour quelles raisons les autorités ont-elles freiné la reconnaissance faciale en magasin ?",
    options: [
      "Parce que ces caméras consomment trop d'électricité la nuit",
      "À cause de la collecte biométrique secrète des clients et des risques d'erreur d'identification",
      "Parce que les voleurs changent systématiquement de manteau avant d'entrer",
      "Parce que le coût d'installation dépasse le budget annuel d'un supermarché",
    ],
    correctIndex: 1,
    explanation: "Elle porte une atteinte disproportionnée à la vie privée de clients innocents et comporte des risques d'erreurs.",
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Philosophie du droit — L'esprit de la loi contre l'automatisme bureaucratique",
    textContent:
      "Toute règle administrative générale est conçue pour protéger l'égalité de traitement et prévenir l'arbitraire. Pourtant, appliquée avec une rigidité mécanique aveugle aux circonstances singulières — par exemple rejeter une demande humanitaire pour un timbre manquant malgré l'urgence manifeste —, la norme la plus juste engendre parfois une iniquité flagrante. La véritable sagesse juridique suppose de préserver un pouvoir d'appréciation motivé en équité, seule soupape permettant à la loi de rester au service de la justice.",
    questionText: "Quel équilibre délicat cet essai cherche-t-il à définir en matière administrative ?",
    options: [
      "Supprimer toutes les lois écrites pour juger uniquement au sentiment",
      "Allier l'égalité de la règle commune à une marge d'appréciation humaine face aux cas exceptionnels",
      "Accélérer les procédures en confiant toutes les décisions à des logiciels automatisés",
      "Exiger le paiement d'une caution financière pour chaque dossier exceptionnel",
    ],
    correctIndex: 1,
    explanation: "Sans marge d'équité motivée, l'application aveugle de la règle générale produit parfois une injustice manifeste.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Tribune — Intégration et réciprocité : au-delà de l'injonction unilatérale",
    textContent:
      "Réduire l'intégration des nouveaux arrivants à un examen de conformité dont le candidat porterait seul l'entière responsabilité revient à ignorer qu'une société se transforme toujours à double sens. Apprendre la langue commune et adhérer aux principes démocratiques constitue certes un engagement indispensable de celui qui arrive ; mais cet effort reste vain si la société d'accueil maintient des plafonds de verre informels ou refuse de reconnaître les compétences acquises ailleurs.",
    questionText: "Pourquoi l'auteur parle-t-il de l'intégration comme d'un processus « à double sens » ?",
    options: [
      "Parce que les nouveaux arrivants retournent souvent dans leur pays d'origine",
      "Parce qu'elle exige à la fois l'engagement de l'arrivant et l'ouverture réelle de la société d'accueil",
      "Parce que chaque citoyen doit obligatoirement apprendre deux langues étrangères",
      "Parce que les formalités d'immigration doivent être remplies dans deux pays différents",
    ],
    correctIndex: 1,
    explanation: "L'effort d'apprentissage et d'adhésion du nouvel arrivant doit rencontrer une reconnaissance juste et sans préjugés.",
  },
  {
    level: "C1",
    textCategory: "communique_officiel",
    textTitle: "Rapport parlementaire — La gouvernance des données biométriques aux frontières",
    textContent:
      "Si le recours aux passeports électroniques et aux portiques automatisés accélère indéniablement les contrôles aéroportuaires, l'interconnexion croissante des bases biométriques entre États partenaires soulève des questions constitutionnelles inédites. Faute de délais stricts d'effacement et de mécanismes indépendants permettant à un voyageur injustement fiché d'obtenir rectification, l'efficacité sécuritaire menace d'instaurer une suspicion permanente irrévocable.",
    questionText: "Quelle garantie juridique le rapport juge-t-il indispensable face aux fichiers biométriques partagés ?",
    options: [
      "La suppression immédiate de tous les passeports électroniques",
      "Des durées de conservation limitées et un droit effectif de recours et de correction",
      "La publication en ligne des empreintes digitales des voyageurs fréquents",
      "L'interdiction des vols internationaux de nuit",
    ],
    correctIndex: 1,
    explanation: "Il faut limiter la durée de conservation et garantir au voyageur un recours pour corriger toute erreur.",
  },
  {
    level: "C1",
    textCategory: "article_presse",
    textTitle: "Droit social — La frontière mouvante entre liberté d'expression et discours haineux",
    textContent:
      "Dans la jurisprudence canadienne, la liberté d'expression protège fermement le droit de critiquer vivement les institutions, les idées politiques ou les dogmes religieux, même sur un ton acerbe ou choquant. En revanche, la loi trace une limite nette dès lors que des propos visent délibérément à déshumaniser un groupe protégé et à susciter contre des personnes réelles la haine ou la violence publique. Préserver cette distinction exige des tribunaux une analyse contextuelle constante.",
    questionText: "Quelle ligne de démarcation le droit canadien trace-t-il en matière d'expression publique ?",
    options: [
      "Toute critique envers une institution politique est interdite par la loi",
      "La critique des idées reste libre, mais l'incitation à la haine envers des groupes humains est proscrite",
      "Seuls les journalistes diplômés bénéficient de la protection constitutionnelle",
      "Les propos choquants ne sont sanctionnés que dans les journaux imprimés",
    ],
    correctIndex: 1,
    explanation: "On peut critiquer durement idées et institutions, mais pas attaquer ou inciter à la haine contre des groupes protégés.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Analyse — Le piège de l'hospitalité purement utilitariste",
    textContent:
      "Ne défendre l'accueil de travailleurs étrangers que sur le registre étroit de la rentabilité comptable — parce que nos hôpitaux manquent d'infirmières ou nos fermes de main-d'œuvre — comporte une fragilité éthique profonde : dès lors que la conjoncture économique se retourne, la personne accueillie uniquement comme un « bras utile » risque d'être perçue comme un fardeau jetable. Penser la migration comme un projet civique commun protège la dignité humaine contre les sautes d'humeur du marché.",
    questionText: "Quel danger moral l'auteur décèle-t-il dans un discours ne valorisant l'immigration que par le besoin de main-d'œuvre ?",
    options: [
      "Il décourage les jeunes Canadiens d'aller à l'université",
      "Il réduit les personnes à des instruments économiques menacés de rejet en temps de crise",
      "Il augmente excessivement les salaires dans le secteur agricole",
      "Il interdit aux travailleurs qualifiés de changer d'employeur",
    ],
    correctIndex: 1,
    explanation: "Réduire l'humain à sa seule utilité économique menace sa reconnaissance et ses droits dès qu'une récession survient.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Philosophie politique — Le « voile d'ignorance » comme critère d'une société juste",
    textContent:
      "Pour juger si les lois d'un pays sont véritablement équitables, le philosophe John Rawls proposait une expérience de pensée saisissante : imaginez que vous rédigiez la constitution derrière un « voile d'ignorance », sans savoir à l'avance si vous naîtrez riche ou pauvre, en pleine santé ou vulnérable, issu d'une majorité linguistique ou d'une minorité récente. Dès que l'on ignore quelle place le hasard nous réservera, la prudence rationnelle rejoint naturellement la justice : chacun veille à protéger dignement les situations les plus fragiles.",
    questionText: "Quel est l'enseignement principal de l'expérience de pensée décrite dans ce texte ?",
    options: [
      "Une constitution doit être rédigée exclusivement par des juges anonymes",
      "Ignorer sa propre position sociale future conduit à concevoir des règles protectrices pour les plus vulnérables",
      "Le hasard rend toute planification politique totalement impossible",
      "Les citoyens doivent renoncer à connaître leurs droits linguistiques",
    ],
    correctIndex: 1,
    explanation: "Ne sachant pas si l'on sera favorisé ou vulnérable, on choisit rationnellement des lois équitables protégeant tous les statuts.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Éthique du langage — La langue d'accueil comme demeure plutôt que comme barrière",
    textContent:
      "Apprendre une langue nouvelle à l'âge adulte s'accompagne toujours d'une forme de vulnérabilité intime : on possède dans sa langue maternelle toute la subtilité de l'ironie, du souvenir et de l'autorité professionnelle, puis l'on se retrouve provisoirement réduit à une expression hésitante et simplifiée. Lorsque les locuteurs natifs accueillent cet accent et ces recherches de mots avec patience plutôt qu'avec condescendance, la langue cesse d'être une douane sociale pour devenir un véritable toit partagé.",
    questionText: "Que suggère la métaphore opposant la « douane sociale » au « toit partagé » ?",
    options: [
      "Le prix excessif des cours de langue dans les centres privés",
      "Le choix entre utiliser la langue pour exclure l'autre ou pour l'accueillir dignement",
      "L'obligation juridique de perdre son accent d'origine pour travailler",
      "La difficulté grammaticale particulière du français administratif",
    ],
    correctIndex: 1,
    explanation: "Selon l'attitude des locuteurs, la langue peut servir de barrière humiliante ou d'espace hospitalier commun.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Démocratie — L'illusion de la consultation publique quand tout est déjà tranché",
    textContent:
      "Organiser des soirées d'audience citoyenne après que les contrats industriels ont déjà été signés et que les plans définitifs sont arrêtés ne relève pas de la participation démocratique, mais d'une mise en scène destinée à entériner le fait accompli. La défiance actuelle envers les institutions ne provient pas d'une aversion des citoyens pour le compromis complexe ; elle naît de la répétition de faux dialogues où la parole publique ne pèse sur aucune variante substantielle du projet.",
    questionText: "Quelle est selon l'auteur l'origine véritable du cynisme face aux consultations publiques ?",
    options: [
      "Le manque de connaissances techniques des habitants des quartiers",
      "Le sentiment justifié que les décisions essentielles sont déjà prises avant d'écouter le public",
      "Les horaires trop tardifs des réunions organisées en mairie",
      "L'absence de diffusion en direct sur les chaînes de télévision",
    ],
    correctIndex: 1,
    explanation: "Les citoyens se méfient des simulacres de dialogue organisés alors que les choix décisifs sont déjà figés.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Sociologie politique — La mémoire plurielle contre le roman national figé",
    textContent:
      "Une communauté politique adulte n'a pas besoin de s'inventer une histoire édifiante d'où toute erreur, injustice ou dissidence aurait été gommée. Au contraire, la maturité d'une démocratie se mesure à sa capacité d'assumer ensemble les ombres de son passé autant que ses avancées civiques, permettant ainsi aux héritiers des colonisés, des bâtisseurs et des nouveaux arrivants de reconnaître dans le même récit la vérité complexe de leur présent partagé.",
    questionText: "À quoi reconnaît-on la maturité mémorielle d'une nation selon cet essai ?",
    options: [
      "À l'oubli volontaire des conflits anciens pour éviter les débats",
      "À sa capacité d'intégrer lucidement les réussites comme les fautes de son histoire commune",
      "À l'écriture d'un manuel scolaire unique glorifiant uniquement les fondateurs",
      "À la séparation stricte des archives selon l'origine des citoyens",
    ],
    correctIndex: 1,
    explanation: "Assumer lucidement ombres et lumières permet de bâtir un récit commun honnête et inclusif.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Réflexion — Préserver l'espace du désaccord civilisé dans les sociétés polarisées",
    textContent:
      "Lorsque chaque divergence politique ou culturelle se trouve immédiatement moralisée en combat absolu entre le Bien et le Mal, le compromis parlementaire devient suspect de trahison et l'adversaire démocratique se mue en ennemi irréductible. Réapprendre la civilité démocratique exige une discipline exigeante : défendre ses convictions avec vigueur tout en accordant d'emblée à celui qui pense autrement la présomption de bonne foi et le droit d'appartenir à la même cité.",
    questionText: "Quelle menace pèse sur la démocratie lorsque tout désaccord est transformé en guerre morale ?",
    options: [
      "La baisse de la participation aux festivals culturels d'été",
      "L'impossibilité du compromis et le rejet de l'adversaire hors de la communauté légitime",
      "La disparition des journaux papier dans les grandes métropoles",
      "L'allongement excessif des discours lors des campagnes électorales",
    ],
    correctIndex: 1,
    explanation: "Moraliser chaque désaccord détruit le compromis démocratique en diabolisant l'interlocuteur.",
  },
];
