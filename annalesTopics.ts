import { EETopic, EOTopic } from "../types";

export const ANNALES_EXPRESSION_ECRITE: EETopic[] = [
  // --- ANNEE 2026 ---
  {
    id: "ee-2026-t1",
    year: 2026,
    session: "Session Janvier 2026",
    taskNumber: 1,
    title: "Invitation à un atelier de cuisine régionale",
    theme: "Loisirs & Rencontres",
    targetLevel: "A2",
    minWords: 60,
    maxWords: 120,
    prompt: "Vous venez de vous inscrire à un atelier de cuisine canadienne le samedi prochain. Vous écrivez un courriel à votre ami francophone pour l'inviter à vous accompagner. Précisez le lieu, la date, l'heure et la raison de votre choix.",
    sampleOutline: [
      "Salutations amicales et formule d'introduction",
      "Annonce de l'activité (Atelier de cuisine canadienne)",
      "Informations pratiques (date, heure, adresse exactes)",
      "Invitation et appel à confirmer rapidement",
      "Formule de politesse amicale"
    ],
    keyVocabulary: ["atelier", "recette", "spécialités", "accompagner", "confirmer", "rendez-vous"],
    examinerTips: "Respectez impérativement le nombre de mots (entre 60 et 120 mots) et utilisez un registre amical (tutoiement)."
  },
  {
    id: "ee-2026-t2",
    year: 2026,
    session: "Session Février 2026",
    taskNumber: 2,
    title: "Article de blog : Mon expérience de bénévolat communautaire",
    theme: "Engagement citoyen",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    prompt: "Sur votre blog, vous racontez votre expérience de bénévolat dans une banque alimentaire au Canada. Décrivez vos activités quotidiennes, exprimez ce que cette expérience vous a apporté sur le plan personnel et incitez vos lecteurs à s'engager.",
    sampleOutline: [
      "Titre accrocheur et contexte de votre bénévolat",
      "Description précise des tâches (distribution, accueil, tri)",
      "Bénéfices personnels et sentiments éprouvés",
      "Appel à l'action pour les lecteurs du blog"
    ],
    keyVocabulary: ["entraide", "solidarité", "enrichissant", "communauté", "donner du temps", "s'investir"],
    examinerTips: "Utilisez les temps du passé pour le récit (passé composé/imparfait) et le conditionnel pour les recommandations."
  },
  {
    id: "ee-2026-t3",
    year: 2026,
    session: "Session Mars 2026",
    taskNumber: 3,
    title: "L'Intelligence Artificielle dans les écoles : opportunité ou menace ?",
    theme: "Éducation & Technologie",
    targetLevel: "B2",
    minWords: 120,
    maxWords: 180,
    prompt: "Vous avez lu deux avis opposés : le document A défend l'intégration de l'IA dès l'école primaire pour développer la pensée critique numérique. Le document B soutient que l'IA affaiblit la mémoire et l'apprentissage de la rédaction chez les jeunes. Synthétisez ces deux opinions puis donnez votre avis personnel argumenté.",
    sampleOutline: [
      "Introduction posant la problématique de l'IA à l'école",
      "Synthèse des arguments favorables (Document A)",
      "Synthèse des inquiétudes (Document B)",
      "Prise de position personnelle nuancée avec exemples concrets",
      "Conclusion synthétique"
    ],
    keyVocabulary: ["outil pédagogique", "pensée critique", "automatisation", "autonomie", "dérive", "encadrement"],
    examinerTips: "Ne faites pas un simple copier-coller des textes de départ. Reformulez les arguments avec vos propres mots."
  },

  // --- ANNEE 2025 ---
  {
    id: "ee-2025-t1",
    year: 2025,
    session: "Session Mai 2025",
    taskNumber: 1,
    title: "Message de remerciement après un séjour chez un collègue",
    theme: "Relations sociales",
    targetLevel: "A2",
    minWords: 60,
    maxWords: 120,
    prompt: "Vous avez passé le week-end dans la maison de campagne d'un collègue canadien. Vous lui écrivez un petit mot pour le remercier de son accueil, décrire ce que vous avez le plus aimé et l'inviter à votre tour chez vous.",
    sampleOutline: [
      "Remerciements chaleureux",
      "Mention d'un moment marquant du séjour",
      "Proposition d'invitation en retour chez vous",
      "Formule de clôture amicale"
    ],
    keyVocabulary: ["hospitalité", "accueil", "délicieux", "séjour", "inviter", "chaleureux"],
    examinerTips: "Veillez à bien structurer votre message avec des connecteurs simples (d'abord, ensuite, merci encore)."
  },
  {
    id: "ee-2025-t2",
    year: 2025,
    session: "Session Septembre 2025",
    taskNumber: 2,
    title: "Lettre au journal : Faut-il rendre les transports en commun gratuits ?",
    theme: "Environnement & Transports",
    targetLevel: "B2",
    minWords: 120,
    maxWords: 150,
    prompt: "Vous écrivez à la rubrique 'Courrier des lecteurs' d'un journal local. Vous exprimez votre opinion sur la décision de la municipalité de rendre les bus et métros totalement gratuits dans votre ville.",
    sampleOutline: [
      "Présentation de l'objet de la lettre",
      "Arguments environnementaux et sociaux en faveur de la gratuité",
      "Nuances sur le financement et la qualité du réseau",
      "Conclusion tranchée et formelle"
    ],
    keyVocabulary: ["mobilité durable", "empreinte carbone", "pouvoir d'achat", "financement public", "fréquentation"],
    examinerTips: "Adoptez un ton formel et poli, adapté au courrier des lecteurs d'un grand journal."
  },
  {
    id: "ee-2025-t3",
    year: 2025,
    session: "Session Novembre 2025",
    taskNumber: 3,
    title: "Le télétravail obligatoire : progrès social ou risque d'isolement ?",
    theme: "Monde du travail",
    targetLevel: "C1",
    minWords: 120,
    maxWords: 180,
    prompt: "Document A : Le télétravail généralisé améliore l'équilibre entre vie privée et vie professionnelle en supprimant les déplacements. Document B : Le travail à distance fragilise la cohésion d'équipe et accroît l'anxiété liée à l'isolement. Synthétisez ces points de vue puis exposez votre propre analyse.",
    sampleOutline: [
      "Introduction sur l'évolution post-pandémie du travail à distance",
      "Synthèse comparative des bénéfices et inconvénients présentés",
      "Argumentation personnelle axée sur le modèle hybride",
      "Conclusion prospective"
    ],
    keyVocabulary: ["flexibilité", "déconnexion", "cohésion", "sédentarité", "hybridation", "productivité"],
    examinerTips: "Employez des connecteurs logiques de niveau B2/C1 (en dépit de, quand bien même, il n'en demeure pas moins que)."
  },

  // --- ANNEE 2024 ---
  {
    id: "ee-2024-t1",
    year: 2024,
    session: "Session Juin 2024",
    taskNumber: 1,
    title: "Annonce d'objet perdu dans un parc",
    theme: "Vie quotidienne",
    targetLevel: "A2",
    minWords: 60,
    maxWords: 120,
    prompt: "Vous avez perdu votre sac à dos lors d'un pique-nique au parc municipal. Rédigez un court avis pour le panneau d'affichage du parc. Décrivez le sac, son contenu et donnez vos coordonnées.",
    sampleOutline: ["Objet perdu", "Description physique du sac", "Contenu", "Coordonnées de contact", "Récompense promise"],
    keyVocabulary: ["sac à dos", "couleur", "portefeuille", "clefs", "joindre", "récompense"],
    examinerTips: "Donnez des détails concrets de description (couleur, marque, objets à l'intérieur)."
  },
  {
    id: "ee-2024-t2",
    year: 2024,
    session: "Session Août 2024",
    taskNumber: 2,
    title: "Raconter votre premier hiver au Canada",
    theme: "Immigration & Climat",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    prompt: "Dans une lettre à un ami resté dans votre pays d'origine, vous racontez comment vous avez vécu votre tout premier hiver canadien (les tempêtes de neige, les activités extérieures, les vêtements).",
    sampleOutline: ["Choc thermique initial", "Préparatifs et équipement", "Activités hivernales découvertes (patin, raquette)", "Ressenti général"],
    keyVocabulary: ["tempête de neige", "manteau thermique", "féerique", "s'adapter", "température glaciale"],
    examinerTips: "Mêlez descriptions vivantes et sentiments personnels."
  },
  {
    id: "ee-2024-t3",
    year: 2024,
    session: "Session Octobre 2024",
    taskNumber: 3,
    title: "La consommation responsable et le zéro déchet",
    theme: "Écologie & Société",
    targetLevel: "C1",
    minWords: 120,
    maxWords: 180,
    prompt: "Document A : Le mode de vie zéro déchet est la seule réponse efficace à la crise environnementale. Document B : La responsabilité écologique incombe aux grandes entreprises et non aux petits gestes individuels. Comparez ces deux opinions puis donnez votre avis.",
    sampleOutline: ["Analyse de l'action individuelle vs industrielle", "Mise en parallèle des documents", "Votre opinion sur la complémentarité des actions", "Synthèse finale"],
    keyVocabulary: ["emballage superflu", "empreinte écologique", "responsabilité sociétale", "sobriété", "filière de recyclage"],
    examinerTips: "Structurez en paragraphes très clairs avec des transitions fluides."
  },

  // --- ANNEE 2023 ---
  {
    id: "ee-2023-t1",
    year: 2023,
    session: "Session Avril 2023",
    taskNumber: 1,
    title: "Changement de date pour une réunion de club",
    theme: "Organisation",
    targetLevel: "A2",
    minWords: 60,
    maxWords: 120,
    prompt: "Vous êtes responsable du club de lecture. Écrivez un courriel aux membres pour déplacer la prochaine séance. Expliquez la raison du changement et proposez une nouvelle date.",
    sampleOutline: ["Motif du déplacement", "Nouvelle date et heure", "Demande de confirmation"],
    keyVocabulary: ["imprévu", "reporter", "disponibilité", "ordre du jour"],
    examinerTips: "Soyez clair et direct dans les informations transmises."
  },
  {
    id: "ee-2023-t2",
    year: 2023,
    session: "Session Juillet 2023",
    taskNumber: 2,
    title: "L'apprentissage des langues par les applications mobiles",
    theme: "Nouvelles Technologies",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    prompt: "Vous rédigez un témoignage pour un forum d'apprenants de langues. Donnez votre avis sur l'efficacité des applications mobiles par rapport aux cours traditionnels avec un professeur.",
    sampleOutline: ["Avantages de la régularité sur smartphone", "Limites pour la pratique orale réelle", "Recommandation d'utilisation combinée"],
    keyVocabulary: ["ludique", "flexibilité", "interaction humaine", "mémorisation", "progression"],
    examinerTips: "Exprimez clairement votre opinion avec des exemples tirés de votre expérience."
  },
  {
    id: "ee-2023-t3",
    year: 2023,
    session: "Session Décembre 2023",
    taskNumber: 3,
    title: "L'interdiction des voitures en centre-ville",
    theme: "Urbanisme",
    targetLevel: "C1",
    minWords: 120,
    maxWords: 180,
    prompt: "Doc A : Interdire les voitures réduit la pollution et rend les centres-villes piétonniers agréables. Doc B : Cette mesure pénalise les résidents périphériques et nuit aux petits commerçants. Synthétisez et positionnez-vous.",
    sampleOutline: ["Bénéfices pour la santé et le cadre de vie", "Conséquences économiques et mobilités subies", "Avis motivé"],
    keyVocabulary: ["piétonnisation", "commerces de proximité", "pollution atmosphérique", "transports intermodaux"],
    examinerTips: "Assurez-vous de bien respecter la limite maximale de 180 mots."
  },

  // --- ANNEE 2022 ---
  {
    id: "ee-2022-t1",
    year: 2022,
    session: "Session Mars 2022",
    taskNumber: 1,
    title: "Message de félicitations pour une promotion",
    theme: "Vie professionnelle",
    targetLevel: "A2",
    minWords: 60,
    maxWords: 120,
    prompt: "Votre collègue vient d'obtenir un nouveau poste important. Écrivez-lui un petit mot pour le féliciter et lui proposer de fêter cet événement autour d'un déjeuner.",
    sampleOutline: ["Félicitations chaleureuses", "Mots d'encouragement", "Proposition de déjeuner"],
    keyVocabulary: ["bravo", "promotion", "mérité", "fêter", "déjeuner"],
    examinerTips: "Soignez les formules de politesse."
  },
  {
    id: "ee-2022-t2",
    year: 2022,
    session: "Session Août 2022",
    taskNumber: 2,
    title: "Le tourisme de masse vs le tourisme vert",
    theme: "Voyage",
    targetLevel: "B2",
    minWords: 120,
    maxWords: 150,
    prompt: "Rédigez un article pour un magazine de voyage en expliquant pourquoi vous avez choisi de pratiquer l'écotourisme lors de vos dernières vacances au Canada.",
    sampleOutline: ["Constat sur le surtourisme", "Expérience personnelle d'écotourisme", "Impact sur la faune et la flore"],
    keyVocabulary: ["écotourisme", "préservation", "locaux", "empreinte", "dépaysement"],
    examinerTips: "Utilisez un vocabulaire varié lié à la nature et au voyage éthique."
  },
  {
    id: "ee-2022-t3",
    year: 2022,
    session: "Session Novembre 2022",
    taskNumber: 3,
    title: "La numérisation complète des services publics",
    theme: "Administration",
    targetLevel: "C1",
    minWords: 120,
    maxWords: 180,
    prompt: "Doc A : Le tout-numérique accélère le traitement des démarches administratives. Doc B : Il crée une fracture numérique pour les personnes âgées et vulnérables. Synthétisez et donnez votre avis.",
    sampleOutline: ["Efficacité administrative", "Inclusion sociale et illectronisme", "Recommandation d'un guichet mixte"],
    keyVocabulary: ["fracture numérique", "dématérialisation", "accessibilité", "illectronisme", "guichet"],
    examinerTips: "Construisez une argumentation logique et bien balancée."
  },

  // --- ANNEE 2021 ---
  {
    id: "ee-2021-t2",
    year: 2021,
    session: "Session Juin 2021",
    taskNumber: 2,
    title: "L'apprentissage de la musique dès le plus jeune âge",
    theme: "Enfance & Culture",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    prompt: "Racontez dans un article comment la pratique d'un instrument de musique durant l'enfance favorise le développement de la créativité et de la discipline chez les enfants.",
    sampleOutline: ["Introduction sur l'éveil musical", "Bienfaits cognitifs et émotionnels", "Recommandations aux parents"],
    keyVocabulary: ["éveil musical", "discipline", "concentration", "épanouissement", "rythme"],
    examinerTips: "Donnez des exemples concrets d'instruments et de comportements."
  },

  // --- ANNEE 2020 ---
  {
    id: "ee-2020-t2",
    year: 2020,
    session: "Session Septembre 2020",
    taskNumber: 2,
    title: "L'achat d'occasion et la seconde main",
    theme: "Consommation",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    prompt: "Vous partagez votre expérience de revente et d'achat de vêtements et meubles d'occasion sur des plateformes en ligne. Expliquez les économies réalisées et l'aspect écologique.",
    sampleOutline: ["Transition vers l'occasion", "Économies financières", "Geste pour la planète"],
    keyVocabulary: ["seconde main", "friperie", "circularité", "bon marché", "recycler"],
    examinerTips: "Faites attention à la cohérence temporelle."
  },

  // --- ANNEE 2019 & 2018 ---
  {
    id: "ee-2019-t3",
    year: 2019,
    session: "Session Octobre 2019",
    taskNumber: 3,
    title: "L'uniforme scolaire à l'école publique",
    theme: "Éducation",
    targetLevel: "B2",
    minWords: 120,
    maxWords: 180,
    prompt: "Doc A : L'uniforme gomme les inégalités sociales et renforce le sentiment d'appartenance. Doc B : L'uniforme freine la liberté d'expression et l'individualité des élèves. Comparez et concluez.",
    sampleOutline: ["Égalité apparente et cohésion", "Liberté d'expression vestimentaire", "Mon opinion"],
    keyVocabulary: ["uniforme", "inégalités sociales", "liberté d'expression", "appartenance"],
    examinerTips: "Nuancez votre réponse."
  },
  {
    id: "ee-2018-t2",
    year: 2018,
    session: "Session Mai 2018",
    taskNumber: 2,
    title: "L'importance des espaces verts en ville",
    theme: "Cadre de vie",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    prompt: "Écrivez une lettre au maire de votre arrondissement pour réclamer l'aménagement d'un nouveau parc public dans votre quartier.",
    sampleOutline: ["Manque d'espaces verts actuel", "Bénéfices pour les familles et la santé", "Proposition d'emplacement"],
    keyVocabulary: ["parc", "espace vert", "biodiversité", "détente", "qualité de vie"],
    examinerTips: "Respectez le format de la lettre formelle."
  }
];

export const ANNALES_EXPRESSION_ORALE: EOTopic[] = [
  // --- 2026 ---
  {
    id: "eo-2026-t1",
    year: 2026,
    session: "Session Janvier 2026",
    taskNumber: 1,
    title: "Entretien dirigé : Présentation personnelle et projet au Canada",
    theme: "Parcours personnel",
    prompt: "Présentez-vous à l'examinateur (nom, origine, profession, centres d'intérêt) et expliquez les raisons principales qui vous motivent à vous installer au Canada.",
    prepTimeSeconds: 0,
    speakTimeSeconds: 120,
    keyVocabulary: ["parcours", "expérience professionnelle", "projet d'immigration", "qualité de vie", "francophonie"],
    examinerRelances: [
      "Qu'est-ce qui vous attire le plus dans la culture canadienne ?",
      "Comment vous préparez-vous sur le plan professionnel ?"
    ],
    sampleStructure: [
      "Bonjour, je m'appelle... j'ai X ans et je travaille dans le domaine de...",
      "Concernant mes loisirs...",
      "Mon projet de m'installer au Canada est né de ma volonté de..."
    ]
  },
  {
    id: "eo-2026-t2",
    year: 2026,
    session: "Session Février 2026",
    taskNumber: 2,
    title: "Jeu de rôle : Se renseigner sur un abonnement à un centre de sport",
    theme: "Vie quotidienne & Loisirs",
    prompt: "Vous souhaitez vous inscrire dans un centre de conditionnement physique à Montréal. L'examinateur joue le rôle du conseiller à l'accueil. Posez-lui au moins 10 questions pour obtenir des informations (tarifs, horaires, cours collectifs, équipements, conditions d'annulation).",
    prepTimeSeconds: 0,
    speakTimeSeconds: 210,
    roleplayContext: "L'examinateur est le réceptionniste du gym 'Nautilus Plus'. Vous devez mener l'interaction en posant des questions variées.",
    keyVocabulary: ["abonnement", "frais d'adhésion", "cours en groupe", "entraîneur privé", "vestiaires", "période d'essai"],
    examinerRelances: [
      "Avez-vous des besoins spécifiques pour la musculation ou le cardio ?",
      "Souhaitez-vous un engagement annuel ou mensuel sans contrat ?"
    ],
    sampleStructure: [
      "Bonjour Monsieur/Madame, je souhaite me renseigner sur vos offres d'abonnement.",
      "Quels sont vos horaires d'ouverture en semaine ?",
      "Avez-vous des réductions pour les nouveaux arrivants ?"
    ]
  },
  {
    id: "eo-2026-t3",
    year: 2026,
    session: "Session Mars 2026",
    taskNumber: 3,
    title: "Exposé d'opinion : Faut-il encourager les jeunes à faire une année sabbatique ?",
    theme: "Jeunesse & Orientations",
    prompt: "Certaines personnes estiment que prendre une année sabbatique après les études secondaires est bénéfique pour mûrir et voyager. D'autres pensent que cela fait perdre du temps et nuit au rythme scolaire. Exprimez votre point de vue argumenté.",
    prepTimeSeconds: 0,
    speakTimeSeconds: 270,
    keyVocabulary: ["année sabbatique", "maturité", "découverte du monde", "interruption", "orientation", "expérience de vie"],
    examinerRelances: [
      "Pensez-vous que tous les jeunes en ont les moyens financiers ?",
      "Est-ce facile de reprendre les études après un an d'arrêt ?"
    ],
    sampleStructure: [
      "Définition du sujet et annonce du plan",
      "Les avantages de l'année de césure (autonomie, expérience)",
      "Les réserves ou dérives potentielles (perte de motivation)",
      "Conclusion personnelle"
    ]
  },

  // --- 2025 ---
  {
    id: "eo-2025-t2",
    year: 2025,
    session: "Session Mai 2025",
    taskNumber: 2,
    title: "Jeu de rôle : Louer un logement meublé à Québec",
    theme: "Logement",
    prompt: "Vous avez vu une annonce pour un appartement 3 et demi à louer. Vous téléphonez au propriétaire (l'examinateur) pour poser toutes les questions utiles (loyer, charges incluses, bail, animaux autorisés, date de disponibilité).",
    prepTimeSeconds: 0,
    speakTimeSeconds: 210,
    roleplayContext: "Examinateur = propriétaire. Candidat = futur locataire interrogatif.",
    keyVocabulary: ["bail", "chauffage inclus", "stationnement", "électroménagers", "enquête de crédit"],
    examinerRelances: [
      "Avez-vous des références d'anciens propriétaires ?",
      "Êtes-vous prêt à signer un bail de 12 mois ?"
    ],
    sampleStructure: [
      "Bonjour, je vous appelle au sujet de l'annonce publiée sur Kijiji.",
      "Est-ce que le chauffage et l'électricité sont compris dans le montant du loyer ?",
      "Est-il possible de visiter ce week-end ?"
    ]
  },
  {
    id: "eo-2025-t3",
    year: 2025,
    session: "Session Octobre 2025",
    taskNumber: 3,
    title: "Exposé : La disparition progressive de l'argent liquide au profit du paiement numérique",
    theme: "Société & Économie",
    prompt: "De plus en plus de commerces refusent l'argent comptant pour privilégier la carte sans contact ou le téléphone mobile. Est-ce un progrès incontestable ou un danger pour les libertés individuelles ?",
    prepTimeSeconds: 0,
    speakTimeSeconds: 270,
    keyVocabulary: ["argent comptant", "paiement sans contact", "traçabilité", "exclusion financière", "sécurité bancaire"],
    examinerRelances: [
      "Que faites-vous si une panne de courant survient ?",
      "Comment les personnes âgées s'adaptent-elles à cela ?"
    ],
    sampleStructure: [
      "Introduction sur la société 'cashless'",
      "Arguments d'efficacité et d'hygiène",
      "Risques de traçabilité et dépendance technologique",
      "Position finale nuancée"
    ]
  },

  // --- 2024 ---
  {
    id: "eo-2024-t3",
    year: 2024,
    session: "Session Juin 2024",
    taskNumber: 3,
    title: "Exposé : Le travail à 4 jours par semaine",
    theme: "Monde du travail",
    prompt: "Que pensez-vous de la réduction de la semaine de travail à 4 jours sans baisse de salaire ? Donnez votre avis détaillé.",
    prepTimeSeconds: 0,
    speakTimeSeconds: 270,
    keyVocabulary: ["productivité", "équilibre vie pro/perso", "bien-être", "burnout", "organisation"],
    examinerRelances: [
      "Est-ce réalisable dans le secteur de la santé ou de la restauration ?"
    ],
    sampleStructure: ["Introduction", "Avantages pour les salariés", "Défis d'organisation pour l'entreprise", "Conclusion"]
  },

  // --- 2023 ---
  {
    id: "eo-2023-t2",
    year: 2023,
    session: "Session Novembre 2023",
    taskNumber: 2,
    title: "Jeu de rôle : Organisation d'une fête de quartier",
    theme: "Vie de quartier",
    prompt: "Vous voulez organiser une fête des voisins dans votre ruelle. Interrogez le responsable du comité de quartier (examinateur) sur les démarches, le matériel disponible et les règles à respecter.",
    prepTimeSeconds: 0,
    speakTimeSeconds: 210,
    keyVocabulary: ["autorisation municipale", "tables et chaises", "sonorisation", "partage", "budget"],
    examinerRelances: ["Avez-vous prévu une solution en cas de pluie ?"],
    sampleStructure: ["Présentation du projet", "Questions logistiques et réglementaires", "Fixation du rendez-vous"]
  }
];
