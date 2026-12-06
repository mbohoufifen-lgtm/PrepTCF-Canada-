import { EETopic, EOTopic, TcfSeries } from "../types";

// =========================================================================
// 15 SÉRIES SUPPLÉMENTAIRES EXPRESSION ÉCRITE (EE - SÉRIES 12 À 26)
// =========================================================================

export const ADDITIONAL_EE_SERIES: TcfSeries<EETopic>[] = [
  {
    id: "ee-series-12",
    seriesNumber: 12,
    title: "Série 12 : Intelligence Artificielle & Transformation du Travail",
    badge: "Tech & IA",
    description: "Annales : Invitation à une conférence technologique à Montréal, blog sur l'usage des outils d'IA au bureau et essai sur l'automatisation.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s12-t1",
        year: 2026,
        session: "Session Officielle 12",
        taskNumber: 1,
        title: "Invitation à un atelier découverte de l'intelligence artificielle",
        theme: "Technologie & Travail",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous venez de vous inscrire à un atelier pratique sur les outils d'intelligence artificielle organisé à la bibliothèque centrale de Montréal. Vous écrivez à un(e) collègue pour lui proposer de venir avec vous. Indiquez la date, l'heure, le contenu de la séance et les raisons pour lesquelles cet atelier vous sera utile.",
        sampleOutline: [
          "Salutations amicales",
          "Présentation de l'atelier et motivation",
          "Détails pratiques (date, heure, lieu)",
          "Proposition d'inscription conjointe",
          "Formule de clôture"
        ],
        keyVocabulary: ["atelier", "intelligence artificielle", "inscription", "productivité", "gratuit", "rejoindre"],
        examinerTips: "Respectez strictement la fourchette de 60 à 120 mots et adoptez un registre amical."
      },
      {
        id: "ee-s12-t2",
        year: 2026,
        session: "Session Officielle 12",
        taskNumber: 2,
        title: "Article de blog : Comment l'IA transforme notre quotidien professionnel",
        theme: "Marché du travail",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog professionnel, vous racontez comment l'intégration de nouveaux logiciels intelligents a modifié votre façon de travailler dans votre entreprise canadienne. Décrivez vos premières impressions, les bénéfices constatés sur votre efficacité et formulez deux conseils à vos lecteurs.",
        sampleOutline: [
          "Introduction accrocheuse sur la transition technologique",
          "Description concrète des changements apportés",
          "Avantages constatés (gain de temps, précision)",
          "Deux recommandations pratiques pour s'adapter",
          "Appel aux retours des lecteurs"
        ],
        keyVocabulary: ["transition numérique", "automatisation", "gain d'efficacité", "formation continue", "compétences"],
        examinerTips: "Utilisez le passé composé pour décrire les constats et l'impératif ou le conditionnel pour les conseils."
      },
      {
        id: "ee-s12-t3",
        year: 2026,
        session: "Session Officielle 12",
        taskNumber: 3,
        title: "L'IA menace-t-elle l'emploi humain ou stimule-t-elle la créativité ?",
        theme: "Société & Économie",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Document 1 : L'essor des modèles génératifs menace des millions d'emplois administratifs et créatifs, renforçant la précarité des jeunes diplômés. Document 2 : L'automatisation libère les professionnels des tâches répétitives pour se concentrer sur des missions stratégiques à forte valeur ajoutée. Rédigez un texte argumenté résumant ces deux points de vue puis exprimez votre opinion personnelle.",
        sampleOutline: [
          "Introduction posant le dilemme contemporain de l'automatisation",
          "Synthèse des craintes socio-économiques (Doc 1)",
          "Synthèse des opportunités d'émancipation humaine (Doc 2)",
          "Position personnelle nuancée avec exemple canadien",
          "Conclusion prospective"
        ],
        keyVocabulary: ["mutation économique", "obsolescence des compétences", "valeur ajoutée", "reconversion", "complémentarité"],
        examinerTips: "Structurez en trois parties nettes (Synthèse doc 1, Synthèse doc 2, Avis personnel) entre 120 et 180 mots."
      }
    ]
  },
  {
    id: "ee-series-13",
    seriesNumber: 13,
    title: "Série 13 : Énergies Renouvelables & Territoires Nordiques",
    badge: "Énergie & Climat",
    description: "Annales : Courriel pour visiter un parc hydroélectrique, blog sur la réduction des déchets en hiver et essai sur les investissements verts.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s13-t1",
        year: 2026,
        session: "Session Officielle 13",
        taskNumber: 1,
        title: "Invitation à une visite guidée d'un barrage hydroélectrique",
        theme: "Énergie & Environnement",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Hydro-Québec organise des visites guidées gratuites d'une centrale hydroélectrique le week-end prochain. Vous écrivez un courriel à votre ami pour l'inviter à venir avec vous. Précisez la date, le moyen de transport prévu et ce qui rend cette visite passionnante.",
        sampleOutline: ["Salutation", "Annonce de la visite guidée", "Détails pratiques et covoiturage", "Invitation", "Conclusion amicale"],
        keyVocabulary: ["centrale", "hydroélectricité", "visite guidée", "covoiturage", "impressionnant", "gratuit"],
        examinerTips: "Employez des tournures engageantes au présent et au futur proche."
      },
      {
        id: "ee-s13-t2",
        year: 2026,
        session: "Session Officielle 13",
        taskNumber: 2,
        title: "Article de blog : Adopter un mode de vie zéro déchet pendant l'hiver québécois",
        theme: "Écoresponsabilité",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog écologique, vous partagez vos astuces pour limiter le gaspillage et les emballages jetables durant la saison hivernale au Canada. Décrivez les obstacles rencontrés (produits emballés, déneigement) et vos solutions quotidiennes simples pour rester écoresponsable.",
        sampleOutline: ["Titre accrocheur", "Défi de la saison froide", "Trois gestes concrets (vrac, compostage d'appartement)", "Conclusion inspirante"],
        keyVocabulary: ["zéro déchet", "achats en vrac", "saison hivernale", "consommation responsable", "habitudes durables"],
        examinerTips: "Respectez la fourchette de 120 à 150 mots avec des phrases fluides."
      },
      {
        id: "ee-s13-t3",
        year: 2026,
        session: "Session Officielle 13",
        taskNumber: 3,
        title: "Les subventions publiques doivent-elles financer en priorité l'énergie solaire ou hydroélectrique ?",
        theme: "Politique énergétique",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Avis A : Les gouvernements doivent concentrer les fonds publics sur les grands barrages hydroélectriques, source stable et prouvée d'énergie propre. Avis B : Il est impératif de décentraliser la production en subventionnant massivement les panneaux solaires sur les toits des habitations. Synthétisez et donnez votre avis.",
        sampleOutline: ["Problématique du mix énergétique", "Arguments en faveur des grands barrages", "Arguments pour l'énergie solaire citoyenne", "Avis personnel argumenté"],
        keyVocabulary: ["mix énergétique", "fonds publics", "décentralisation", "stabilité du réseau", "transition juste"],
        examinerTips: "Évitez de dépasser 180 mots tout en développant une argumentation percutante."
      }
    ]
  },
  {
    id: "ee-series-14",
    seriesNumber: 14,
    title: "Série 14 : Multiculturalisme & Accueil des Nouveaux Arrivants",
    badge: "Immigration",
    description: "Annales : Proposition de parrainage citoyen, témoignage d'installation au Canada et débat sur l'aide publique à l'établissement.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s14-t1",
        year: 2026,
        session: "Session Officielle 14",
        taskNumber: 1,
        title: "Proposition de sortie culturelle pour accueillir un nouvel arrivant",
        theme: "Accueil & Entraide",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Un nouvel arrivant vient d'emménager dans votre quartier au Canada. Vous lui écrivez un courriel de bienvenue pour l'inviter à participer à un pique-nique interculturel au parc municipal samedi prochain. Présentez l'événement et proposez de lui faire visiter le quartier.",
        sampleOutline: ["Formule de bienvenue", "Invitation au pique-nique", "Détails et heure", "Offre d'aide pratique", "Clôture chaleureuse"],
        keyVocabulary: ["bienvenue", "quartier", "pique-nique", "rencontrer", "installation", "visiter"],
        examinerTips: "Registre poli et convivial, respect du calibrage de mots."
      },
      {
        id: "ee-s14-t2",
        year: 2026,
        session: "Session Officielle 14",
        taskNumber: 2,
        title: "Article de blog : Mes six premiers mois d'adaptation au Canada",
        theme: "Expérience d'immigration",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog, vous partagez le bilan de vos six premiers mois de vie au Canada : la recherche d'appartement, l'ouverture de compte bancaire, l'ambiance au travail et la découverte de l'hiver. Exprimez vos sentiments et conseillez les futurs candidats à l'immigration.",
        sampleOutline: ["Introduction sur l'arrivée", "Récit des démarches et anecdotes", "Sentiments éprouvés (fierté, défis)", "Conseils pour garder le moral"],
        keyVocabulary: ["installation", "adaptation culturelle", "démarches administratives", "réseautage", "persévérance"],
        examinerTips: "Alternez passé composé et imparfait pour structurer le récit de vos débuts."
      },
      {
        id: "ee-s14-t3",
        year: 2026,
        session: "Session Officielle 14",
        taskNumber: 3,
        title: "L'intégration doit-elle reposer sur l'assimilation ou la valorisation des identités d'origine ?",
        theme: "Cohésion sociale",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Texte 1 : Pour garantir l'unité nationale, les nouveaux arrivants doivent adopter promptement les coutumes locales en reléguant leurs spécificités à la sphère privée. Texte 2 : Le modèle de la mosaïque multiculturelle enrichit la société d'accueil en reconnaissant publiquement les diverses identités. Résumez ces thèses et présentez votre propre vision.",
        sampleOutline: ["Introduction du modèle d'intégration", "Synthèse de l'approche assimilationniste", "Synthèse du modèle de la mosaïque", "Prise de position argumentée"],
        keyVocabulary: ["mosaïque culturelle", "assimilation", "vivre-ensemble", "cohésion sociale", "enrichissement réciproque"],
        examinerTips: "Veillez à l'objectivité lors de la synthèse des deux opinions."
      }
    ]
  },
  {
    id: "ee-series-15",
    seriesNumber: 15,
    title: "Série 15 : Santé Publique, RAMQ & Télémédecine",
    badge: "Santé",
    description: "Annales : Inscription à une clinique de quartier, blog sur la prévention du stress professionnel et essai sur la télémédecine.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s15-t1",
        year: 2026,
        session: "Session Officielle 15",
        taskNumber: 1,
        title: "Message à un voisin pour lui recommander une clinique médicale",
        theme: "Services de santé",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Votre voisin cherche un médecin de famille ou une clinique sans rendez-vous. Vous lui envoyez un courriel pour lui recommander le centre médical où vous êtes allé récemment. Indiquez l'adresse, la procédure de prise de rendez-vous en ligne et les points forts du service.",
        sampleOutline: ["Salutation", "Recommandation de la clinique", "Détails pratiques (site web, horaires)", "Remarques sur le personnel", "Formule amicale"],
        keyVocabulary: ["clinique", "sans rendez-vous", "médecin", "prise de rendez-vous", "efficace", "carte d'assurance maladie"],
        examinerTips: "Donnez des consignes claires et structurées (60 à 120 mots)."
      },
      {
        id: "ee-s15-t2",
        year: 2026,
        session: "Session Officielle 15",
        taskNumber: 2,
        title: "Article de blog : Concilier performance au travail et santé mentale",
        theme: "Bien-être au travail",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog, vous écrivez un article consacré à la prévention de l'épuisement professionnel (burn-out). Décrivez les signes avant-coureurs de surmenage que vous avez observés dans votre milieu de travail et proposez trois habitudes concrètes pour préserver son équilibre personnel.",
        sampleOutline: ["Titre stimulant", "Constat du rythme effréné", "Trois conseils (déconnexion, pauses actives, communication)", "Conclusion bienveillante"],
        keyVocabulary: ["surmenage", "santé mentale", "déconnexion", "équilibre de vie", "prévention"],
        examinerTips: "Rédigez avec empathie et clarté, en veillant à la correction des accords."
      },
      {
        id: "ee-s15-t3",
        year: 2026,
        session: "Session Officielle 15",
        taskNumber: 3,
        title: "La télémédecine va-t-elle déshumaniser les soins ou sauver le système de santé ?",
        theme: "Innovation médicale",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : Les consultations virtuelles réduisent l'engorgement des urgences et offrent un accès rapide aux spécialistes en régions éloignées. Doc B : L'absence d'examen physique direct nuit à la précision diagnostique et détériore la relation de confiance entre médecin et soigné. Synthétisez et donnez votre avis.",
        sampleOutline: ["Problématique de l'accès aux soins", "Bénéfices de la télémédecine (Doc A)", "Limites éthiques et cliniques (Doc B)", "Avis personnel argumenté"],
        keyVocabulary: ["télémédecine", "engorgement", "déserts médicaux", "diagnostic à distance", "relation thérapeutique"],
        examinerTips: "Respectez rigoureusement la consigne de synthèse puis prise de position."
      }
    ]
  },
  {
    id: "ee-series-16",
    seriesNumber: 16,
    title: "Série 16 : Cégeps, Universités & Vie Étudiante",
    badge: "Éducation",
    description: "Annales : Organisation d'une séance de révision, blog sur les cours à distance et essai sur la gratuité scolaire.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s16-t1",
        year: 2026,
        session: "Session Officielle 16",
        taskNumber: 1,
        title: "Invitation à un groupe d'étude à la bibliothèque universitaire",
        theme: "Études & Examens",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Les examens de mi-session approchent. Vous écrivez à vos camarades de classe pour organiser une séance de révision collective dans une salle réservée de la bibliothèque universitaire. Précisez le jour, l'heure, les matières à réviser et demandez-leur d'apporter leurs fiches.",
        sampleOutline: ["Salutation aux collègues", "Proposition de révision", "Horaire et salle", "Matériel requis", "Appel à confirmation"],
        keyVocabulary: ["révision", "bibliothèque", "examens", "fiches d'étude", "salle de travail", "entraide"],
        examinerTips: "Précision des informations et respect du nombre de mots."
      },
      {
        id: "ee-s16-t2",
        year: 2026,
        session: "Session Officielle 16",
        taskNumber: 2,
        title: "Article de blog : Étudier entièrement en ligne : liberté ou isolement ?",
        theme: "Pédagogie numérique",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog d'étudiant, vous partagez votre expérience d'une session de cours suivie à distance. Présentez les avantages d'une grande flexibilité d'horaire mais aussi les difficultés de concentration et le manque d'échanges en personne. Concluez par votre recommandation.",
        sampleOutline: ["Introduction sur l'essor des cours en ligne", "Les points forts (autonomie, économie de transport)", "Les défis (solitude, procrastination)", "Votre verdict pour les futurs étudiants"],
        keyVocabulary: ["formation à distance", "autonomie", "flexibilité", "isolement", "rigueur personnelle"],
        examinerTips: "Utilisez des connecteurs logiques d'opposition (néanmoins, en revanche, toutefois)."
      },
      {
        id: "ee-s16-t3",
        year: 2026,
        session: "Session Officielle 16",
        taskNumber: 3,
        title: "L'enseignement supérieur doit-il être entièrement gratuit et financé par l'impôt ?",
        theme: "Politique éducative",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Avis 1 : La gratuité universitaire élimine l'endettement étudiant et assure une égalité des chances réelle pour toute la jeunesse. Avis 2 : Les droits de scolarité garantissent un financement suffisant pour des laboratoires de pointe et responsabilisent les étudiants. Synthétisez et exprimez votre point de vue.",
        sampleOutline: ["Introduction sur l'accessibilité aux études", "Synthèse pour la gratuité", "Synthèse pour la responsabilisation financière", "Position argumentée personnelle"],
        keyVocabulary: ["droits de scolarité", "endettement étudiant", "égalité des chances", "financement public", "justice sociale"],
        examinerTips: "Soignez la transition entre la synthèse neutre et votre conclusion personnelle."
      }
    ]
  },
  {
    id: "ee-series-17",
    seriesNumber: 17,
    title: "Série 17 : Parcs Nationaux, Faune & Écotourisme",
    badge: "Nature",
    description: "Annales : Réservation d'une cabane en forêt, blog sur une randonnée hivernale et débat sur la régulation du tourisme dans les parcs.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s17-t1",
        year: 2026,
        session: "Session Officielle 17",
        taskNumber: 1,
        title: "Invitation à un séjour en chalet dans un parc national canadien",
        theme: "Nature & Loisirs",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous avez réservé un refuge dans le parc national du Mont-Tremblant pour une fin de semaine d'automne. Vous écrivez à un(e) ami(e) pour l'inviter à venir avec vous. Décrivez le lieu, les activités possibles (randonnée, canot) et indiquez ce qu'il faut prévoir dans ses bagages.",
        sampleOutline: ["Salutations amicales", "Annonce de la réservation", "Activités prévues en pleine nature", "Équipements à apporter", "Conclusion amicale"],
        keyVocabulary: ["chalet", "parc national", "randonnée", "paysage d'automne", "sac de couchage", "détente"],
        examinerTips: "Registre familier / amical avec des adjectifs valorisants."
      },
      {
        id: "ee-s17-t2",
        year: 2026,
        session: "Session Officielle 17",
        taskNumber: 2,
        title: "Article de blog : Ma première traversée en raquettes dans la taïga",
        theme: "Aventure & Plein air",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre carnet de voyage en ligne, vous racontez votre première excursion en raquettes à neige dans un parc sauvage canadien. Racontez le déroulement de la journée, la rencontre fortuite avec un orignal ou un chevreuil, et donnez vos conseils de sécurité face au froid extrême.",
        sampleOutline: ["Accroche sur la beauté immaculée de la neige", "Récit chronologique de la marche", "Observation de la faune sauvage", "Conseils essentiels contre l'hypothermie"],
        keyVocabulary: ["raquettes à neige", "faune sauvage", "paysage féerique", "froid glacial", "sécurité en forêt"],
        examinerTips: "Riche vocabulaire descriptif des sensations et de l'environnement."
      },
      {
        id: "ee-s17-t3",
        year: 2026,
        session: "Session Officielle 17",
        taskNumber: 3,
        title: "Faut-il limiter drastiquement l'accès touristique aux grands espaces naturels ?",
        theme: "Protection environnementale",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : L'afflux massif de randonneurs érode les sentiers, effraie la faune protégée et dégrade les sites vierges ; instaurer des quotas stricts est une urgence écologique. Doc B : Limiter l'accès privatise la nature au profit d'une minorité et coupe les citoyens de leur droit fondamental de se ressourcer en plein air. Synthétisez et prenez parti.",
        sampleOutline: ["Introduction sur le surtourisme vert", "Thèse de la préservation stricte par quotas", "Thèse du droit inaliénable à la nature", "Point de vue argumenté"],
        keyVocabulary: ["surtourisme", "capacité de charge", "préservation de la biodiversité", "quotas d'accès", "droit à la nature"],
        examinerTips: "Démontrez votre capacité à nuancer vos arguments."
      }
    ]
  },
  {
    id: "ee-series-18",
    seriesNumber: 18,
    title: "Série 18 : Entrepreneuriat & Financement des PME",
    badge: "Affaires",
    description: "Annales : Appel à candidatures pour un incubateur, blog sur la création d'une micro-entreprise et débat sur les aides aux start-ups.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s18-t1",
        year: 2026,
        session: "Session Officielle 18",
        taskNumber: 1,
        title: "Message à un associé potentiel pour présenter un projet d'entreprise",
        theme: "Création d'entreprise",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous préparez le lancement d'une boutique en ligne de produits artisanaux canadiens. Vous écrivez à une connaissance ayant des compétences en marketing pour lui proposer de s'associer à votre projet. Présentez brièvement l'idée, vos objectifs et demandez un rendez-vous téléphonique.",
        sampleOutline: ["Formule polie", "Présentation de l'idée d'affaires", "Proposition de partenariat", "Demande de disponibilité", "Salutations professionnelles"],
        keyVocabulary: ["projet d'entreprise", "boutique en ligne", "partenariat", "marketing", "opportunité", "discussion"],
        examinerTips: "Clarté de la proposition et respect des 60 à 120 mots."
      },
      {
        id: "ee-s18-t2",
        year: 2026,
        session: "Session Officielle 18",
        taskNumber: 2,
        title: "Article de blog : Mes débuts comme travailleur autonome au Québec",
        theme: "Travail indépendant",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog destiné aux entrepreneurs, vous relatez les étapes clés de votre inscription au registre des entreprises : démarches fiscales, recherche de vos premiers clients et gestion de l'incertitude financière. Transmettez deux conseils d'encouragement aux lecteurs qui hésitent à se lancer.",
        sampleOutline: ["Titre engageant", "Récit des démarches initiales", "Défis de la solitude et de la trésorerie", "Deux conseils clés pour réussir", "Message d'enthousiasme"],
        keyVocabulary: ["travailleur autonome", "registre des entreprises", "prospection de clients", "gestion financière", "persévérance"],
        examinerTips: "Cohérence narrative et emploi judicieux du lexique professionnel."
      },
      {
        id: "ee-s18-t3",
        year: 2026,
        session: "Session Officielle 18",
        taskNumber: 3,
        title: "L'État doit-il financer prioritairement les start-ups technologiques ou les commerces de proximité ?",
        theme: "Politique économique",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Texte A : L'innovation technologique propulse le Canada sur l'échiquier mondial et attire les capitaux étrangers ; c'est là que l'État doit investir ses subventions. Texte B : Les petits commerces de quartier constituent le ciment du tissu social et créent des emplois locaux non délocalisables qui méritent une aide prioritaire. Synthétisez et tranchez.",
        sampleOutline: ["Introduction sur l'allocation des fonds publics", "Synthèse de l'argument technologique", "Synthèse de la défense du commerce local", "Avis personnel argumenté"],
        keyVocabulary: ["subventions publiques", "innovation de rupture", "commerce de proximité", "tissu économique local", "retombées durables"],
        examinerTips: "Respectez l'équilibre de la synthèse avant d'affirmer votre choix."
      }
    ]
  },
  {
    id: "ee-series-19",
    seriesNumber: 19,
    title: "Série 19 : Logement, Urbanisme & Mobilité Douce",
    badge: "Villes & Habitat",
    description: "Annales : Recherche de colocation à Québec, blog sur l'abandon de la voiture personnelle et débat sur l'interdiction des autos en centre-ville.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s19-t1",
        year: 2026,
        session: "Session Officielle 19",
        taskNumber: 1,
        title: "Réponse à une annonce de colocation dans un quartier central",
        theme: "Logement",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous cherchez une chambre à louer à Québec. Vous écrivez aux colocataires actuels pour vous présenter, indiquer votre mode de vie calme et propre, mentionner votre statut d'étudiant ou travailleur et convenir d'une visite de l'appartement.",
        sampleOutline: ["Formule amicale", "Présentation personnelle rapide", "Habitudes de vie en communauté", "Demande de visite", "Conclusion courtoise"],
        keyVocabulary: ["colocation", "chambre meublée", "calme", "respectueux", "loyer", "visiter"],
        examinerTips: "Ton naturel et adapté à un échange entre jeunes colocataires."
      },
      {
        id: "ee-s19-t2",
        year: 2026,
        session: "Session Officielle 19",
        taskNumber: 2,
        title: "Article de blog : Vivre à Montréal sans voiture : mon bilan après 1 an",
        theme: "Transport urbain",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog citoyen, vous partagez votre bilan après un an sans posséder de voiture : utilisation conjointe du métro, du vélo BIXI et de l'autopartage Communauto. Décrivez les économies réalisées, les bienfaits pour votre santé et donnez des astuces pour les courses en hiver.",
        sampleOutline: ["Titre percutant", "Motivations initiales (écologie, budget)", "Combinaison des modes de transport", "Bilan financier et bien-être", "Conseil pour l'hiver"],
        keyVocabulary: ["mobilité active", "autopartage", "transports collectifs", "économies", "désencombrement urbain"],
        examinerTips: "Bon usage des comparatifs (plus économique, moins stressant)."
      },
      {
        id: "ee-s19-t3",
        year: 2026,
        session: "Session Officielle 19",
        taskNumber: 3,
        title: "Faut-il interdire totalement les voitures individuelles dans les centres-villes ?",
        theme: "Urbanisme durable",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc 1 : Piétonniser intégralement les centres urbains assainit l'air, réduit les nuisances sonores et redynamise la convivialité des rues commerçantes. Doc 2 : Bannir l'automobile pénalise les personnes à mobilité réduite, asphyxie les commerces de détail et isole les banlieusards mal desservis par les transports en commun. Synthétisez et prenez position.",
        sampleOutline: ["Introduction sur la place de l'auto en ville", "Synthèse des bienfaits de la piétonnisation", "Synthèse des risques d'exclusion socio-économique", "Avis personnel équilibré"],
        keyVocabulary: ["piétonnisation", "nuisances sonores", "mobilité réduite", "désenclavement", "vitalité commerciale"],
        examinerTips: "Nuancez votre conclusion pour démontrer un niveau B2 solide."
      }
    ]
  },
  {
    id: "ee-series-20",
    seriesNumber: 20,
    title: "Série 20 : Terroirs, Circuits Courts & Alimentation Durable",
    badge: "Terroirs & Goût",
    description: "Annales : Organisation d'une visite dans une cabane à sucre, blog sur les marchés fermiers et débat sur la taxe sur la malbouffe.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s20-t1",
        year: 2026,
        session: "Session Officielle 20",
        taskNumber: 1,
        title: "Invitation à une sortie traditionnelle dans une cabane à sucre québécoise",
        theme: "Traditions culinaires",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Le temps des sucres arrive au printemps. Vous écrivez à un(e) collègue pour l'inviter à partager un repas traditionnel dans une érablière le samedi prochain. Décrivez le menu typique (sirop d'érable, tire sur la neige) et donnez les détails d'organisation pour le trajet en voiture.",
        sampleOutline: ["Salutation", "Explication de la tradition du temps des sucres", "Programme gourmand", "Organisation du trajet", "Clôture amicale"],
        keyVocabulary: ["cabane à sucre", "sirop d'érable", "tradition québécoise", "tire sur la neige", "convivialité"],
        examinerTips: "Ton enthousiaste et respect des consignes de longueur."
      },
      {
        id: "ee-s20-t2",
        year: 2026,
        session: "Session Officielle 20",
        taskNumber: 2,
        title: "Article de blog : Pourquoi j'ai choisi de m'abonner aux paniers bio locaux",
        theme: "Consommation responsable",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog de cuisine saine, vous racontez votre expérience avec le réseau des fermiers de famille : réception hebdomadaire de légumes de saison locaux. Décrivez le plaisir de cuisiner des variétés oubliées, le soutien direct aux producteurs de votre région et encouragez vos lecteurs à franchir le pas.",
        sampleOutline: ["Introduction sur les habitudes alimentaires", "Fonctionnement du panier maraîcher", "Bénéfices gustatifs et écologiques", "Appel à soutenir l'agriculture locale"],
        keyVocabulary: ["circuits courts", "fermiers de famille", "produits de saison", "agriculture biologique", "fraîcheur"],
        examinerTips: "Mettez en valeur les adjectifs sensoriels liés au goût et à la fraîcheur."
      },
      {
        id: "ee-s20-t3",
        year: 2026,
        session: "Session Officielle 20",
        taskNumber: 3,
        title: "Faut-il instaurer une taxe punitive sur les aliments ultra-transformés et sucrés ?",
        theme: "Santé publique & Fiscalité",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Document A : Taxer la malbouffe réduit les maladies chroniques (diabète, obésité) et finance équitablement les coûts colossaux assumés par le système de santé public. Document B : Une telle taxe frappe lourdement les ménages à faibles revenus et s'apparente à une intrusion paternaliste de l'État dans les choix individuels. Synthétisez et concluez avec votre avis.",
        sampleOutline: ["Introduction sur le fléau des maladies métaboliques", "Arguments en faveur de la taxe santé", "Critiques sur l'injustice fiscale et l'infantilisation", "Position personnelle réfléchie"],
        keyVocabulary: ["malbouffe", "maladies chroniques", "taxe incitative", "pouvoir d'achat", "responsabilité individuelle"],
        examinerTips: "Restez rigoureusement dans la fourchette 120-180 mots."
      }
    ]
  },
  {
    id: "ee-series-21",
    seriesNumber: 21,
    title: "Série 21 : Festivals, Cinéma & Rayonnement Francophone",
    badge: "Arts & Culture",
    description: "Annales : Sortie au Festival International de Jazz, blog sur le cinéma québécois et débat sur les quotas de musique francophone à la radio.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s21-t1",
        year: 2026,
        session: "Session Officielle 21",
        taskNumber: 1,
        title: "Invitation à un concert gratuit au Festival de Jazz de Montréal",
        theme: "Spectacles & Musique",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Le Festival International de Jazz bat son plein au Quartier des spectacles. Vous écrivez à votre ami pour lui proposer d'assister à deux concerts extérieurs gratuits vendredi soir. Donnez-lui rendez-vous à la station de métro Place-des-Arts et indiquez l'heure.",
        sampleOutline: ["Salutations amicales", "Proposition des concerts", "Lieu et point de rendez-vous", "Ambiance festive promise", "Conclusion"],
        keyVocabulary: ["festival", "concert gratuit", "Quartier des spectacles", "ambiance", "rendez-vous", "scène extérieure"],
        examinerTips: "Phrase d'invitation claire et conviviale."
      },
      {
        id: "ee-s21-t2",
        year: 2026,
        session: "Session Officielle 21",
        taskNumber: 2,
        title: "Article de blog : Ma découverte du cinéma francophone contemporain",
        theme: "Cinéma & Découverte",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog culturel, vous faites la critique enthousiaste d'un film francophone que vous venez de visionner en salle. Résumez l'intrigue sans dévoiler la fin, exprimez votre émotion face au jeu des acteurs et expliquez pourquoi ce film illustre bien la culture d'ici.",
        sampleOutline: ["Titre avec le nom du film", "Bref résumé de l'histoire", "Appréciation de la mise en scène et des émotions", "Recommandation chaleureuse aux cinéphiles"],
        keyVocabulary: ["long-métrage", "interprétation magistrale", "scénario captivant", "émouvant", "cinéma d'auteur"],
        examinerTips: "Respectez la fourchette de mots et utilisez des adjectifs élogieux précis."
      },
      {
        id: "ee-s21-t3",
        year: 2026,
        session: "Session Officielle 21",
        taskNumber: 3,
        title: "Faut-il imposer des quotas stricts de contenu francophone sur les plateformes de streaming ?",
        theme: "Souveraineté culturelle",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Avis 1 : Face à l'hégémonie des géants américains du streaming, imposer des quotas obligatoires de chansons et séries francophones est le seul moyen de préserver notre langue et nos créateurs. Avis 2 : Les quotas sont dépassés à l'ère numérique et brident la liberté des utilisateurs ; c'est par la qualité et non par la contrainte que la culture francophone doit séduire. Synthétisez et donnez votre avis.",
        sampleOutline: ["Introduction sur l'exception culturelle à l'ère du web", "Arguments pour les quotas protecteurs", "Arguments pour le libre choix de l'auditeur", "Conclusion argumentée personnelle"],
        keyVocabulary: ["quotas de diffusion", "souveraineté culturelle", "plateformes de diffusion", "diversité linguistique", "création locale"],
        examinerTips: "Soignez l'argumentation en montrant que vous saisissez la complexité du débat."
      }
    ]
  },
  {
    id: "ee-series-22",
    seriesNumber: 22,
    title: "Série 22 : Résilience Climatique, Hiver & Adaptation",
    badge: "Climat & Hiver",
    description: "Annales : Préparation d'une tempête de neige, blog sur l'expérience du grand froid et débat sur l'enfouissement des lignes électriques.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s22-t1",
        year: 2026,
        session: "Session Officielle 22",
        taskNumber: 1,
        title: "Courriel d'entraide entre voisins avant une importante tempête hivernale",
        theme: "Entraide & Climat",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "MétéoMédia annonce une tempête de 35 cm de neige demain. Vous écrivez à votre voisin âgé pour lui proposer de faire ses courses d'urgence ce soir et de déneiger son entrée le lendemain matin. Demandez-lui ce dont il a besoin.",
        sampleOutline: ["Formule chaleureuse", "Avertissement météo bienveillant", "Offre de faire des courses d'appoint", "Proposition de déblaiement", "Formule de soutien"],
        keyVocabulary: ["tempête de neige", "déneigement", "courses", "voisinage", "solidarité", "pelleter"],
        examinerTips: "Ton bienveillant et serviable, respect strict des mots."
      },
      {
        id: "ee-s22-t2",
        year: 2026,
        session: "Session Officielle 22",
        taskNumber: 2,
        title: "Article de blog : Survivre et apprécier son premier hiver à -25°C",
        theme: "Mode de vie hivernal",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog d'immigrant, vous racontez votre première vague de froid polaire au Canada. Décrivez comment vous avez appris la technique de l'habillement multicouche (la technique de l'oignon), le plaisir de boire un chocolat chaud après une marche vivifiante et vos conseils pour ne pas redouter l'hiver.",
        sampleOutline: ["Accroche sur le thermomètre en chute libre", "Récit du choc thermique initial", "La méthode des trois couches de vêtements", "La beauté des journées ensoleillées et froides", "Message d'encouragement"],
        keyVocabulary: ["vague de froid", "multicouche", "manteau d'hiver", "bottes thermiques", "luminosité", "apprivoiser l'hiver"],
        examinerTips: "Mêlez humour et informations pratiques pour captiver le lecteur."
      },
      {
        id: "ee-s22-t3",
        year: 2026,
        session: "Session Officielle 22",
        taskNumber: 3,
        title: "Face aux tempêtes répétées, faut-il obliger l'enfouissement de tout le réseau électrique ?",
        theme: "Infrastructures résilientes",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : Les pannes massives causées par le verglas paralysent l'économie et mettent des vies en péril ; enfouir les câbles est un impératif de sécurité nationale face au dérèglement climatique. Doc B : Le coût astronomique de l'enfouissement quadruplerait les tarifs d'électricité des citoyens pour un gain marginal par rapport à un élagage renforcé des arbres. Synthétisez et prenez parti.",
        sampleOutline: ["Introduction sur la fragilité des réseaux aériens", "Synthèse pour l'enfouissement d'urgence", "Synthèse des objections financières et techniques", "Prise de position personnelle argumentée"],
        keyVocabulary: ["enfouissement des lignes", "résilience des infrastructures", "pannes de verglas", "tarifs d'électricité", "rapport coût-bénéfice"],
        examinerTips: "Démontrez votre maîtrise des connecteurs de concession (bien que, certes... mais)."
      }
    ]
  },
  {
    id: "ee-series-23",
    seriesNumber: 23,
    title: "Série 23 : Droit du Travail & Équité Professionnelle",
    badge: "Droit & Travail",
    description: "Annales : Demande de congé parental, blog sur le droit à la déconnexion et débat sur la semaine de travail de 4 jours.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s23-t1",
        year: 2026,
        session: "Session Officielle 23",
        taskNumber: 1,
        title: "Demande de modification d'horaire pour obligations familiales",
        theme: "Gestion du temps au travail",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous écrivez un courriel formel à votre gestionnaire pour demander à décaler vos heures de travail (commencer à 7h30 au lieu de 9h00) afin de pouvoir récupérer vos enfants à la garderie. Précisez la date de début souhaitée et assurez que vos tâches seront scrupuleusement accomplies.",
        sampleOutline: ["Salutation formelle", "Objet de la demande d'aménagement", "Nouvelles plages horaires", "Garantie de productivité", "Remerciements et formule de politesse"],
        keyVocabulary: ["aménagement d'horaire", "obligations familiales", "garderie", "gestionnaire", "disponibilité", "respect des dossiers"],
        examinerTips: "Ton respectueux et professionnel (vouvoiement)."
      },
      {
        id: "ee-s23-t2",
        year: 2026,
        session: "Session Officielle 23",
        taskNumber: 2,
        title: "Article de blog : Le droit à la déconnexion numérique après les heures de bureau",
        theme: "Qualité de vie professionnelle",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog dédié aux ressources humaines, vous traitez de l'importance de ne plus répondre aux courriels professionnels le soir et la fin de semaine. Expliquez les dérives du télétravail permanent, ses conséquences sur le sommeil et proposez une charte d'entreprise respectueuse du repos des salariés.",
        sampleOutline: ["Introduction sur l'hyperconnexion", "Constat des effets néfastes sur la santé", "Solutions d'entreprise (blocage des serveurs le soir)", "Recommandations individuelles"],
        keyVocabulary: ["droit à la déconnexion", "charge mentale", "hyperconnectivité", "frontière vie privée/professionnelle", "repos"],
        examinerTips: "Structure claire en paragraphes thématiques."
      },
      {
        id: "ee-s23-t3",
        year: 2026,
        session: "Session Officielle 23",
        taskNumber: 3,
        title: "La semaine de 4 jours (32h payées 40h) est-elle l'avenir du travail au Canada ?",
        theme: "Organisation du travail",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Document 1 : Les entreprises ayant testé la semaine de 4 jours constatent une baisse historique de l'absentéisme, une hausse de productivité de 15% et une attractivité décuplée pour recruter. Document 2 : Dans les secteurs de services continus (santé, transports, restauration), réduire le temps sans baisser les salaires entraîne une hausse insoutenable des coûts salariaux et aggrave la pénurie de main-d'œuvre. Synthétisez et donnez votre avis.",
        sampleOutline: ["Introduction sur le débat de la réduction du temps de travail", "Arguments en faveur des 4 jours (Doc 1)", "Arguments sur les contraintes sectorielles (Doc 2)", "Prise de position personnelle argumentée"],
        keyVocabulary: ["semaine de 4 jours", "productivité accrue", "attractivité des talents", "coûts salariaux", "pénurie de main-d'œuvre"],
        examinerTips: "Équilibrez parfaitement la synthèse avant d'affirmer votre avis."
      }
    ]
  },
  {
    id: "ee-series-24",
    seriesNumber: 24,
    title: "Série 24 : Océans, Fleuve Saint-Laurent & Pêche Durable",
    badge: "Maritime",
    description: "Annales : Excursion d'observation des baleines à Tadoussac, blog sur la pêche responsable et débat sur l'interdiction du plastique à usage unique.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s24-t1",
        year: 2026,
        session: "Session Officielle 24",
        taskNumber: 1,
        title: "Invitation à une croisière d'observation des bélugas à Tadoussac",
        theme: "Faune marine & Tourisme",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous partez en week-end sur la Côte-Nord du Québec. Vous écrivez à votre ami pour l'inviter à faire une croisière écoresponsable pour observer les baleines et bélugas dans l'estuaire du Saint-Laurent. Indiquez la date, les vêtements chauds indispensables et le tarif du billet.",
        sampleOutline: ["Salutation", "Présentation de la croisière", "Date et heure de départ", "Conseils d'habillement chaud", "Conclusion chaleureuse"],
        keyVocabulary: ["baleines", "bélugas", "Tadoussac", "estuaire du Saint-Laurent", "croisière", "coupe-vent"],
        examinerTips: "Phrases simples et directes au présent et à l'impératif."
      },
      {
        id: "ee-s24-t2",
        year: 2026,
        session: "Session Officielle 24",
        taskNumber: 2,
        title: "Article de blog : Pourquoi il faut privilégier les poissons locaux certifiés durables",
        theme: "Pêche écoresponsable",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog de gastronomie maritime, vous expliquez pourquoi vous avez banni les espèces menacées par la surpêche au profit des prises locales certifiées (omble chevalier, flétan du Groenland, crevettes nordiques). Décrivez la traçabilité des produits et invitez vos lecteurs à cuisiner local.",
        sampleOutline: ["Titre percutant", "Constat de la surpêche mondiale", "Avantages des certifications écologiques locales", "Suggestions culinaires", "Appel à une consommation éthique"],
        keyVocabulary: ["surpêche", "pêche durable", "traçabilité", "ressources halieutiques", "produits locaux"],
        examinerTips: "Respect de la fourchette de mots (120 à 150 mots)."
      },
      {
        id: "ee-s24-t3",
        year: 2026,
        session: "Session Officielle 24",
        taskNumber: 3,
        title: "L'interdiction absolue des plastiques à usage unique est-elle efficace pour dépolluer les cours d'eau ?",
        theme: "Écologie fluviale",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : Les microplastiques asphyxient les écosystèmes fluviaux et marins ; seule l'interdiction totale et immédiate des contenants jetables peut stopper la contamination de la chaîne alimentaire. Doc B : Les substituts en carton ou bioplastique génèrent une empreinte carbone parfois supérieure et nuisent aux PME incapables de s'adapter si rapidement sans soutien financier. Synthétisez et concluez.",
        sampleOutline: ["Problématique de la pollution plastique", "Arguments en faveur de l'interdiction totale", "Limites des substituts et impacts économiques", "Position personnelle argumentée"],
        keyVocabulary: ["plastique à usage unique", "microplastiques", "contamination aquatique", "empreinte carbone", "substituts durables"],
        examinerTips: "Assurez-vous de couvrir tous les points des documents avant de donner votre point de vue."
      }
    ]
  },
  {
    id: "ee-series-25",
    seriesNumber: 25,
    title: "Série 25 : Linguistique & Francophonies Nord-Américaines",
    badge: "Francophonie",
    description: "Annales : Inscription à un atelier de slam en français, blog sur les expressions québécoises et débat sur l'anglicisation dans le milieu des affaires.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s25-t1",
        year: 2026,
        session: "Session Officielle 25",
        taskNumber: 1,
        title: "Invitation à une soirée poésie et slam francophone",
        theme: "Langue & Expression artistique",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Un café culturel de votre ville organise une soirée scène ouverte de poésie et slam en français. Vous écrivez à un(e) ami(e) qui aime écrire pour lui proposer d'y aller ensemble et d'y présenter un court texte. Précisez le lieu, l'heure et l'esprit festif et bienveillant de la soirée.",
        sampleOutline: ["Salutation amicale", "Présentation de la soirée slam", "Incitation à participer", "Détails pratiques (heure, adresse)", "Clôture amicale"],
        keyVocabulary: ["poésie", "slam", "scène ouverte", "créativité", "café culturel", "bienveillance"],
        examinerTips: "Ton encourageant et registre chaleureux."
      },
      {
        id: "ee-s25-t2",
        year: 2026,
        session: "Session Officielle 25",
        taskNumber: 2,
        title: "Article de blog : Mes expressions québécoises préférées et leur sens poétique",
        theme: "Sociolinguistique",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog linguistique, vous partagez avec vos lecteurs francophones trois expressions typiques québécoises que vous adorez ('avoir du pain sur la planche', 'être vite sur ses patins', 'attache ta tuque avec de la broche'). Expliquez leur origine imagée et comment elles traduisent l'ingéniosité et l'humour de la culture d'ici.",
        sampleOutline: ["Titre savoureux", "Introduction sur la richesse des parlers francophones", "Explication de trois expressions choisies", "Ce que cela dit de l'âme du pays", "Invitation aux lecteurs à partager les leurs"],
        keyVocabulary: ["expressions colorées", "parler québécois", "patrimoine linguistique", "imagé", "fierté francophone"],
        examinerTips: "Rédigez avec vivacité et fluidité."
      },
      {
        id: "ee-s25-t3",
        year: 2026,
        session: "Session Officielle 25",
        taskNumber: 3,
        title: "L'anglais comme langue de travail menace-t-il la survie du français dans les entreprises métropolitaines ?",
        theme: "Protection de la langue",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Texte 1 : L'omniprésence de l'anglais dans les réunions et communications internes des grandes entreprises érode inexorablement le statut du français comme langue commune et doit être sanctionnée par la loi. Texte 2 : Dans une économie ouverte et mondialisée, le bilinguisme fonctionnel est une nécessité commerciale incontournable qui ne porte pas atteinte à l'attachement culturel des employés envers leur langue maternelle. Synthétisez et exprimez votre avis.",
        sampleOutline: ["Introduction sur les enjeux linguistiques au travail", "Synthèse pour la protection législative stricte", "Synthèse pour le pragmatisme commercial international", "Avis personnel argumenté"],
        keyVocabulary: ["langue de travail", "bilinguisme institutionnel", "rayonnement linguistique", "loi sur la langue officielle", "contexte mondialisé"],
        examinerTips: "Montrez votre capacité à manier un vocabulaire soutenu et des arguments nuancés."
      }
    ]
  },
  {
    id: "ee-series-26",
    seriesNumber: 26,
    title: "Série 26 : Grand Examen Blanc Final de Maîtrise NCLC 10+",
    badge: "Examen Blanc",
    description: "Épreuve complète simulant les plus hautes exigences de l'évaluation officielle TCF Canada pour décrocher le niveau C1/C2.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s26-t1",
        year: 2026,
        session: "Examen Blanc Final",
        taskNumber: 1,
        title: "Courriel pour réserver une salle de conférence communautaire",
        theme: "Administration citoyenne",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous organisez une réunion d'information pour les résidents de votre immeuble concernant le tri sélectif. Vous écrivez au responsable de la maison de quartier pour réserver une petite salle. Indiquez la date, l'horaire, le nombre approximatif de participants et le matériel souhaité (projecteur, chaises).",
        sampleOutline: ["Formule de politesse", "Objet de la demande de réservation", "Détails de la rencontre", "Matériel requis", "Remerciements"],
        keyVocabulary: ["réservation de salle", "maison de quartier", "réunion de quartier", "projecteur", "participants"],
        examinerTips: "Respect absolu du format de courriel et des limites de mots (60 à 120 mots)."
      },
      {
        id: "ee-s26-t2",
        year: 2026,
        session: "Examen Blanc Final",
        taskNumber: 2,
        title: "Article de blog : L'expérience du bénévolat intergénérationnel en maison de retraite",
        theme: "Solidarité sociale",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur votre blog, vous témoignez de votre engagement bénévole hebdomadaire dans une résidence pour aînés : lecture d'histoires, initiation à la tablette numérique et discussions sur la mémoire locale. Décrivez ce que ces échanges vous ont appris sur le plan humain et incitez vos lecteurs à s'engager.",
        sampleOutline: ["Titre accrocheur", "Contexte de votre engagement", "Activités partagées et émotions vécues", "Ce que les aînés nous transmettent", "Appel à la mobilisation citoyenne"],
        keyVocabulary: ["bénévolat intergénérationnel", "résidence pour aînés", "partage d'expériences", "écoute bienveillante", "liens sociaux"],
        examinerTips: "Soignez les accords des participes passés et la variété du vocabulaire."
      },
      {
        id: "ee-s26-t3",
        year: 2026,
        session: "Examen Blanc Final",
        taskNumber: 3,
        title: "La décroissance économique est-elle l'unique issue pour sauver l'habitabilité de la planète ?",
        theme: "Économie & Prospective écologique",
        targetLevel: "C1",
        minWords: 120,
        maxWords: 180,
        prompt: "Document A : La poursuite d'une croissance perpétuelle dans un monde aux ressources finies est une aberration écologique ; seule une décroissance planifiée de la production matérielle peut stopper l'effondrement des équilibres vivants. Document B : La décroissance conduirait à l'effondrement des systèmes de protection sociale et à un chômage endémique ; c'est par l'innovation verte et le découplage technologique que nous décarbonerons la prospérité. Synthétisez et défendez votre vision.",
        sampleOutline: ["Introduction sur l'impasse du modèle extractiviste", "Synthèse de la thèse de la décroissance nécessaire (Doc A)", "Synthèse de la thèse de la croissance verte innovante (Doc B)", "Avis personnel argumenté et prospectif"],
        keyVocabulary: ["décroissance planifiée", "croissance verte", "découplage technologique", "ressources finies", "habitabilité planétaire"],
        examinerTips: "Utilisez des structures syntaxiques complexes (subjonctif, participiales) et respectez la fourchette stricte de 120 à 180 mots."
      }
    ]
  }
];

// =========================================================================
// 15 SÉRIES SUPPLÉMENTAIRES EXPRESSION ORALE (EO - SÉRIES 12 À 26)
// =========================================================================

export const ADDITIONAL_EO_SERIES: TcfSeries<EOTopic>[] = [
  {
    id: "eo-series-12",
    seriesNumber: 12,
    title: "Série 12 : Intelligence Artificielle & Transformation du Travail",
    badge: "Tech & IA",
    description: "Annales officielles : Présentation de votre rapport aux technologies, questions sur un salon de l'IA et débat sur les robots conversationnels.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s12-t1",
        year: 2026,
        session: "Session 12",
        taskNumber: 1,
        title: "Entretien dirigé : Votre utilisation quotidienne des technologies",
        theme: "Technologies & Quotidien",
        prompt: "Présentez-vous à l'examinateur et expliquez quelle place occupent les nouvelles technologies et internet dans votre vie personnelle et professionnelle au quotidien.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["outils numériques", "applications mobiles", "ordinateur de travail", "connectivité", "productivité"],
        examinerRelances: [
          "Arrivez-vous à vous déconnecter facilement le week-end ?",
          "Quel outil technologique vous est devenu indispensable ?"
        ],
        sampleStructure: [
          "Je m'appelle... et dans mon quotidien, j'utilise beaucoup...",
          "Sur le plan professionnel, les outils collaboratifs me permettent de...",
          "Toutefois, je veille à préserver des moments sans écran..."
        ]
      },
      {
        id: "eo-s12-t2",
        year: 2026,
        session: "Session 12",
        taskNumber: 2,
        title: "Interaction : Se renseigner sur une formation aux logiciels d'intelligence artificielle",
        theme: "Formation professionnelle",
        prompt: "Vous souhaitez vous inscrire à un séminaire pratique d'initiation à l'intelligence artificielle pour votre métier. L'examinateur joue le rôle du responsable pédagogique de l'organisme formateur. Posez-lui au moins 10 questions précises.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le conseiller formation chez 'TechQuébec Formation'. Vous devez poser des questions sur le programme, les prérequis, le coût, les horaires et les certifications.",
        keyVocabulary: ["prérequis", "programme détaillé", "exercices pratiques", "financement par l'employeur", "attestation"],
        examinerRelances: [
          "Avez-vous déjà des bases en programmation ou recherchez-vous une approche utilisateur ?",
          "Préférez-vous une formule intensive sur deux jours ou en cours du soir ?"
        ],
        sampleStructure: [
          "Bonjour, je souhaiterais obtenir des renseignements sur votre formation en intelligence artificielle.",
          "Quels sont les prérequis techniques pour pouvoir suivre ce cursus ?",
          "La formation donne-t-elle lieu à une certification officielle ?"
        ]
      },
      {
        id: "eo-s12-t3",
        year: 2026,
        session: "Session 12",
        taskNumber: 3,
        title: "Exposé : L'IA dans l'enseignement menace-t-elle la capacité de réflexion des élèves ?",
        theme: "Éducation & Éthique",
        prompt: "Certains pédagogues réclament l'interdiction stricte de ChatGPT et des outils d'IA dans les écoles et universités pour éviter la tricherie et la paresse intellectuelle. D'autres soutiennent qu'il faut l'enseigner comme une calculatrice moderne. Exprimez votre avis argumenté.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["esprit critique", "plagiat", "assistant pédagogique", "méthodes d'évaluation", "pensée autonome"],
        examinerRelances: [
          "N'y a-t-il pas un risque que les jeunes ne sachent plus rédiger sans assistance ?",
          "Comment les professeurs peuvent-ils adapter leurs examens face à ces outils ?"
        ],
        sampleStructure: [
          "Introduction posant la controverse de l'IA en milieu scolaire",
          "Arguments sur les dérives possibles (dépendance, baisse de l'effort)",
          "Opportunités d'un apprentissage assisté et personnalisé",
          "Conclusion personnelle en faveur d'une éducation à l'esprit critique"
        ]
      }
    ]
  },
  {
    id: "eo-series-13",
    seriesNumber: 13,
    title: "Série 13 : Énergies Renouvelables & Territoires Nordiques",
    badge: "Énergie",
    description: "Annales : Votre lien avec la nature, questions sur une installation de panneaux solaires et débat sur la taxe carbone.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s13-t1",
        year: 2026,
        session: "Session 13",
        taskNumber: 1,
        title: "Entretien dirigé : Vos gestes écologiques au quotidien",
        theme: "Environnement personnel",
        prompt: "Présentez-vous à l'examinateur et décrivez les habitudes concrètes que vous mettez en place chez vous ou dans vos déplacements pour réduire votre empreinte écologique.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["tri des déchets", "économies d'énergie", "transports en commun", "consommation locale", "gaspillage"],
        examinerRelances: [
          "Trouvez-vous facile d'adopter ces gestes au quotidien ?",
          "Pensez-vous que les efforts individuels suffisent face à la crise climatique ?"
        ],
        sampleStructure: [
          "Bonjour, je m'appelle... Au quotidien, je fais particulièrement attention à...",
          "Par exemple, pour mes déplacements, je privilégie...",
          "À la maison, nous avons aussi réduit nos déchets en..."
        ]
      },
      {
        id: "eo-s13-t2",
        year: 2026,
        session: "Session 13",
        taskNumber: 2,
        title: "Interaction : Se renseigner pour installer des panneaux solaires sur sa maison",
        theme: "Habitat écoénergétique",
        prompt: "Vous souhaitez faire installer des panneaux solaires thermiques ou photovoltaïques sur le toit de votre maison au Canada. L'examinateur joue le rôle du technicien conseil en énergie verte. Posez-lui au moins 10 questions pour évaluer la faisabilité.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un conseiller de l'entreprise 'Énergie Verte Boréale'. Vous devez poser des questions sur le rendement en hiver avec la neige, les subventions provinciales, le coût d'installation et la maintenance.",
        keyVocabulary: ["rendement hivernal", "accumulation de neige", "subventions gouvernementales", "durée de vie", "batteries de stockage"],
        examinerRelances: [
          "Quelle est l'orientation et l'inclinaison de votre toiture ?",
          "Souhaitez-vous être totalement autonome ou connecté au réseau ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur, je m'intéresse à l'énergie solaire pour mon domicile.",
          "Est-ce que les panneaux produisent suffisamment d'électricité durant l'hiver canadien ?",
          "Existe-t-il des crédits d'impôt ou des subventions pour amortir le coût d'achat ?"
        ]
      },
      {
        id: "eo-s13-t3",
        year: 2026,
        session: "Session 13",
        taskNumber: 3,
        title: "Exposé : La taxe carbone est-elle un levier écologique efficace ou une injustice sociale ?",
        theme: "Fiscalité environnementale",
        prompt: "Certains économistes soutiennent que taxer les carburants et les émissions de gaz à effet de serre est le moyen le plus rapide d'inciter aux changements de comportements. D'autres rétorquent que cette taxe frappe injustement les populations rurales dépendantes de la voiture. Quel est votre avis ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["taxe carbone", "signal prix", "injustice sociale", "zones rurales", "redistribution des recettes", "transition écologique"],
        examinerRelances: [
          "Ne risque-t-on pas de provoquer des mouvements de contestation populaire ?",
          "Comment aider les ménages modestes à changer de véhicule ?"
        ],
        sampleStructure: [
          "Introduction posant l'enjeu du signal-prix carbone",
          "Arguments en faveur de la fiscalité incitative",
          "Limites et injustices créées en milieu rural et périurbain",
          "Recommandation personnelle sur un modèle juste et redistributif"
        ]
      }
    ]
  },
  {
    id: "eo-series-14",
    seriesNumber: 14,
    title: "Série 14 : Multiculturalisme & Cohésion Sociale",
    badge: "Société",
    description: "Annales : Vos passions culinaires d'origine, organisation d'une fête de quartier et débat sur les cours d'histoire nationale.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s14-t1",
        year: 2026,
        session: "Session 14",
        taskNumber: 1,
        title: "Entretien dirigé : Les traditions et spécialités de votre pays d'origine",
        theme: "Culture & Identité",
        prompt: "Présentez-vous à l'examinateur et parlez d'une fête, d'une tradition ou d'un plat typique de votre pays d'origine que vous souhaitez faire découvrir à vos futurs voisins au Canada.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["tradition familiale", "spécialité culinaire", "fête populaire", "partage", "convivialité"],
        examinerRelances: [
          "Quels ingrédients sont indispensables pour préparer ce plat ?",
          "Avez-vous retrouvé ces produits facilement dans les épiceries ici ?"
        ],
        sampleStructure: [
          "Je m'appelle... et une tradition qui me tient particulièrement à cœur est...",
          "Lors de cette célébration, nous avons coutume de...",
          "J'aimerais beaucoup partager cela au Canada car..."
        ]
      },
      {
        id: "eo-s14-t2",
        year: 2026,
        session: "Session 14",
        taskNumber: 2,
        title: "Interaction : Organiser une fête de voisins multiculturelle avec la mairie",
        theme: "Vie de quartier",
        prompt: "Vous souhaitez organiser une fête de rue interculturelle pour rapprocher les résidents de différentes origines de votre quartier. L'examinateur joue le rôle de l'agent municipal responsable de la vie associative. Posez-lui au moins 10 questions sur les démarches et le matériel disponible.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un responsable des événements communautaires de la ville. Vous devez poser des questions sur les permis de fermeture de rue, les tentes municipales, l'assurance et les subventions d'animation.",
        keyVocabulary: ["fête de voisins", "fermeture de rue", "permis municipal", "prêt de matériel", "sécurité", "animation interculturelle"],
        examinerRelances: [
          "Combien de participants prévoyez-vous pour cette fête ?",
          "Y aura-t-il de la musique amplifiée ou des spectacles en direct ?"
        ],
        sampleStructure: [
          "Bonjour, j'aimerais organiser une fête de quartier dans notre rue le mois prochain.",
          "Quelles sont les autorisations municipales obligatoires à obtenir ?",
          "La ville met-elle à disposition des tables et des tentes pour les stands associatifs ?"
        ]
      },
      {
        id: "eo-s14-t3",
        year: 2026,
        session: "Session 14",
        taskNumber: 3,
        title: "Exposé : Faut-il rendre obligatoire un examen de citoyenneté plus exigeant sur l'histoire et les valeurs ?",
        theme: "Citoyenneté & Intégration",
        prompt: "Pour obtenir la nationalité canadienne, certains députés préconisent de durcir l'épreuve de connaissances civiques et historiques. D'autres estiment que la citoyenneté se prouve par le travail, la participation communautaire et le respect des lois au quotidien. Donnez votre avis argumenté.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["test de citoyenneté", "valeurs démocratiques", "intégration civique", "sentiment d'appartenance", "critères d'admission"],
        examinerRelances: [
          "La mémorisation de dates historiques prouve-t-elle l'attachement à un pays ?",
          "Comment valoriser l'engagement bénévole dans le processus d'accession à la citoyenneté ?"
        ],
        sampleStructure: [
          "Introduction sur le sens et la portée de la citoyenneté",
          "Arguments pour un socle commun historique et civique solide",
          "Arguments privilégiant l'intégration vécue et la participation concrète",
          "Position personnelle équilibrée et humaniste"
        ]
      }
    ]
  },
  {
    id: "eo-series-15",
    seriesNumber: 15,
    title: "Série 15 : Système de Santé & Télémédecine",
    badge: "Santé",
    description: "Annales : Votre gestion de la forme physique, inscription dans une clinique privée et débat sur la place du secteur privé en santé.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s15-t1",
        year: 2026,
        session: "Session 15",
        taskNumber: 1,
        title: "Entretien dirigé : Votre routine de santé et d'activité physique",
        theme: "Santé & Hygiène de vie",
        prompt: "Présentez-vous à l'examinateur et décrivez ce que vous faites pour rester en bonne santé physique et mentale (alimentation, sommeil, activités sportives).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["activité physique", "sommeil réparateur", "alimentation équilibrée", "marche quotidienne", "vitalité"],
        examinerRelances: [
          "Pratiquez-vous un sport particulier en salle ou à l'extérieur ?",
          "Comment gérez-vous les périodes de fatigue intense ?"
        ],
        sampleStructure: [
          "Bonjour, je m'appelle... Pour me maintenir en bonne santé, j'accorde une grande importance à...",
          "Chaque semaine, j'essaie de pratiquer au moins deux séances de...",
          "Sur le plan alimentaire, je privilégie toujours les produits frais..."
        ]
      },
      {
        id: "eo-s15-t2",
        year: 2026,
        session: "Session 15",
        taskNumber: 2,
        title: "Interaction : Se renseigner sur les forfaits d'une clinique médicale privée",
        theme: "Services médicaux",
        prompt: "N'ayant pas encore de médecin de famille public, vous vous renseignez auprès d'une clinique médicale privée à Montréal. L'examinateur joue le rôle du secrétaire médical. Posez-lui au moins 10 questions sur les bilans de santé, les tarifs et les délais.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le réceptionniste d'une clinique privée. Posez des questions sur le coût de la consultation, le bilan sanguin annuel, la téléconsultation et le remboursement par les assurances privées.",
        keyVocabulary: ["bilan de santé annuel", "délai de rendez-vous", "honoraires médicaux", "remboursement d'assurance", "dossier médical"],
        examinerRelances: [
          "Avez-vous une assurance collective avec votre employeur ?",
          "Souhaitez-vous un bilan complet incluant un électrocardiogramme ?"
        ],
        sampleStructure: [
          "Bonjour, je souhaiterais obtenir des informations sur vos forfaits de santé.",
          "Combien coûte une première consultation avec un médecin généraliste ?",
          "Les frais sont-ils remboursables par les régimes d'assurance privée collectifs ?"
        ]
      },
      {
        id: "eo-s15-t3",
        year: 2026,
        session: "Session 15",
        taskNumber: 3,
        title: "Exposé : Faut-il autoriser un système de santé à deux vitesses (public et privé) ?",
        theme: "Éthique médicale & Société",
        prompt: "Face aux délais d'attente record dans les hôpitaux publics au Canada, certains réclament d'ouvrir largement les soins au secteur privé pour désengorger le réseau. D'autres alertent sur le risque d'une médecine réservée aux riches. Quel est votre point de vue ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["système à deux vitesses", "délais d'attente", "universalisme des soins", "désengorgement", "équité d'accès"],
        examinerRelances: [
          "Le développement du privé ne risque-t-il pas de priver le secteur public de ses meilleurs médecins ?",
          "Quelles autres solutions voyez-vous pour réduire l'attente aux urgences ?"
        ],
        sampleStructure: [
          "Introduction posant la crise de l'accès aux soins",
          "Arguments favorables à l'apport de souplesse du secteur privé",
          "Risques majeurs de rupture du principe d'universalité",
          "Position argumentée proposant un réinvestissement ciblé dans le public"
        ]
      }
    ]
  },
  {
    id: "eo-series-16",
    seriesNumber: 16,
    title: "Série 16 : Cégeps, Universités & Vie Étudiante",
    badge: "Universités",
    description: "Annales : Vos souvenirs d'études, questions sur un programme d'échange et débat sur les stages non rémunérés.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s16-t1",
        year: 2026,
        session: "Session 16",
        taskNumber: 1,
        title: "Entretien dirigé : Vos études et votre formation académique",
        theme: "Parcours scolaire",
        prompt: "Présentez-vous à l'examinateur et retracez votre parcours d'études : les diplômes obtenus, votre matière de prédilection et la manière dont cette formation vous a préparé à votre métier actuel.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["diplôme", "matière préférée", "université", "stage pratique", "compétences acquises"],
        examinerRelances: [
          "Pourquoi aviez-vous choisi cette filière en particulier ?",
          "Avez-vous l'intention de reprendre des études au Canada ?"
        ],
        sampleStructure: [
          "Je m'appelle... et après mes études secondaires, j'ai choisi de m'orienter vers...",
          "Ce qui me passionnait le plus dans cette formation, c'était...",
          "Cela m'a permis d'acquérir des compétences solides pour..."
        ]
      },
      {
        id: "eo-s16-t2",
        year: 2026,
        session: "Session 16",
        taskNumber: 2,
        title: "Interaction : Se renseigner sur un programme d'échange universitaire international",
        theme: "Études à l'étranger",
        prompt: "Vous êtes inscrit dans une université canadienne et souhaitez partir un semestre étudier dans un pays francophone partenaire. L'examinateur joue le rôle du responsable des relations internationales du campus. Posez-lui au moins 10 questions.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le conseiller à la mobilité étudiante de l'Université Laval ou de Montréal. Posez des questions sur les équivalences de crédits, les bourses de mobilité, le logement sur place et la date limite de dépôt de dossier.",
        keyVocabulary: ["semestre d'échange", "équivalence de crédits", "bourse de mobilité", "résidence étudiante", "dossier de candidature"],
        examinerRelances: [
          "Avez-vous une moyenne générale supérieure à la note minimale exigée ?",
          "Dans quel pays ou quelle université partenaire souhaiteriez-vous aller en priorité ?"
        ],
        sampleStructure: [
          "Bonjour Madame/Monsieur, je viens me renseigner pour effectuer un semestre d'études à l'étranger.",
          "Quelles sont les universités partenaires disponibles dans ma filière ?",
          "Comment fonctionne la validation des crédits académiques à notre retour au Canada ?"
        ]
      },
      {
        id: "eo-s16-t3",
        year: 2026,
        session: "Session 16",
        taskNumber: 3,
        title: "Exposé : Faut-il interdire formellement les stages étudiants non rémunérés ?",
        theme: "Justice sociale & Jeunesse",
        prompt: "Dans plusieurs secteurs (culture, politique, communication), de nombreux étudiants effectuent des stages de plusieurs mois sans toucher de salaire, au nom de l'apprentissage. Certains dénoncent une exploitation inacceptable qui favorise les jeunes de familles aisées. D'autres affirment que sans cette gratuité, les petites structures n'accueilleraient plus de stagiaires. Quel est votre avis ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["stages non rémunérés", "précarité étudiante", "expérience professionnelle", "gratification minimale", "injustice sociale"],
        examinerRelances: [
          "Un stage sans salaire ne bloque-t-il pas les étudiants qui doivent payer leur loyer ?",
          "Quel devrait être le montant minimal d'indemnisation d'un stagiaire selon vous ?"
        ],
        sampleStructure: [
          "Introduction sur le dilemme entre insertion professionnelle et précarité",
          "Arguments des partisans du statut actuel (opportunités pour les petites associations)",
          "Arguments dénonçant l'inégalité flagrante d'accès aux carrières",
          "Prise de position personnelle ferme pour l'obligation de rémunération"
        ]
      }
    ]
  },
  {
    id: "eo-series-17",
    seriesNumber: 17,
    title: "Série 17 : Parcs Nationaux, Faune & Plein Air",
    badge: "Nature",
    description: "Annales : Votre rapport à la nature, réservation d'un permis de camping sauvage et débat sur l'exploitation forestière en zone protégée.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s17-t1",
        year: 2026,
        session: "Session 17",
        taskNumber: 1,
        title: "Entretien dirigé : Vos activités de plein air préférées",
        theme: "Loisirs & Nature",
        prompt: "Présentez-vous à l'examinateur et parlez des activités extérieures que vous pratiquez (randonnée, vélo, natation, ski) et des bienfaits que vous ressentez au contact de la nature.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["randonnée en forêt", "air pur", "ressourcement", "paysages grandioses", "dépense physique"],
        examinerRelances: [
          "Préférez-vous faire ces activités seul ou en groupe ?",
          "Quel est le plus bel endroit naturel que vous ayez visité dans votre vie ?"
        ],
        sampleStructure: [
          "Je m'appelle... et le plein air occupe une place essentielle dans mes temps libres...",
          "Ce que j'aime le plus, c'est partir en randonnée le dimanche car...",
          "Cela me permet de recharger mes batteries avant la semaine de travail..."
        ]
      },
      {
        id: "eo-s17-t2",
        year: 2026,
        session: "Session 17",
        taskNumber: 2,
        title: "Interaction : Obtenir un permis pour faire du canot-camping dans un parc national",
        theme: "Aventure & Sécurité",
        prompt: "Vous préparez une expédition de trois jours en canot-camping dans le parc national de la Mauricie. L'examinateur joue le rôle du garde-parc (ranger) au bureau d'accueil. Posez-lui au moins 10 questions sur les parcours, les consignes contre les ours et les emplacements réservés.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un garde de Parcs Canada / Sépaq. Posez des questions sur le portage des canots, les consignes pour la nourriture face aux ours noirs, la météo sur les lacs et le prix du permis.",
        keyVocabulary: ["canot-camping", "garde-parc", "ours noir", "nourriture suspendue", "sentier de portage", "permis de feu"],
        examinerRelances: [
          "Avez-vous de l'expérience en canotage en eau vive ?",
          "Avez-vous des barils étanches et une clochette anti-ours ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur le garde-parc, nous planifions un circuit de trois jours en canot.",
          "Quels sont les lacs les plus calmes recommandés pour des pagayeurs intermédiaires ?",
          "Quelles sont les consignes de sécurité obligatoires concernant le rangement de la nourriture ?"
        ]
      },
      {
        id: "eo-s17-t3",
        year: 2026,
        session: "Session 17",
        taskNumber: 3,
        title: "Exposé : Doit-on interdire définitivement l'exploitation forestière commerciale dans les forêts anciennes ?",
        theme: "Protection de l'environnement",
        prompt: "L'industrie du bois et de la pâte à papier crée des milliers d'emplois vitaux dans les régions éloignées du Canada. Cependant, les biologistes alertent sur la disparition irréversible des forêts primaires indispensables à la sauvegarde du caribou forestier. Quel est votre arbitrage ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["forêt ancienne", "caribou forestier", "exploitation forestière", "biodiversité", "emplois régionaux", "coupe à blanc"],
        examinerRelances: [
          "Que répondez-vous aux familles dont toute l'économie locale dépend des scieries ?",
          "Une gestion durable avec replantation systématique n'est-elle pas suffisante ?"
        ],
        sampleStructure: [
          "Introduction posant le conflit entre survie économique régionale et préservation de la biosphère",
          "Arguments défendant l'emploi et l'importance de la filière bois",
          "Arguments écologiques cruciaux sur le puits de carbone et les espèces menacées",
          "Proposition personnelle d'une transition vers l'écotourisme et la transformation locale à haute valeur"
        ]
      }
    ]
  },
  {
    id: "eo-series-18",
    seriesNumber: 18,
    title: "Série 18 : Entrepreneuriat & Économie d'Innovation",
    badge: "Affaires",
    description: "Annales : Votre intérêt pour l'entrepreneuriat, négociation avec un investisseur et débat sur l'échec entrepreneurial.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s18-t1",
        year: 2026,
        session: "Session 18",
        taskNumber: 1,
        title: "Entretien dirigé : Avez-vous déjà pensé à lancer votre propre entreprise ?",
        theme: "Projets & Carrière",
        prompt: "Présentez-vous à l'examinateur et expliquez si vous préféreriez travailler comme salarié ou créer votre propre entreprise au Canada, et pourquoi.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["esprit d'entreprise", "indépendance", "sécurité de l'emploi", "prise de risque", "vision"],
        examinerRelances: [
          "Dans quel domaine aimeriez-vous entreprendre si vous aviez un capital suffisant ?",
          "Quelles sont selon vous les qualités majeures d'un bon chef d'entreprise ?"
        ],
        sampleStructure: [
          "Je m'appelle... et concernant mon avenir professionnel, je penche plutôt pour...",
          "Ce qui m'attire particulièrement dans l'entrepreneuriat, c'est...",
          "Toutefois, je sais que cela demande beaucoup de sacrifices au début..."
        ]
      },
      {
        id: "eo-s18-t2",
        year: 2026,
        session: "Session 18",
        taskNumber: 2,
        title: "Interaction : Se renseigner sur un prêt d'honneur auprès d'un organisme d'aide aux PME",
        theme: "Financement d'affaires",
        prompt: "Vous souhaitez ouvrir un commerce de quartier ou une start-up technologique. L'examinateur joue le rôle du conseiller en financement chez 'Futurpreneur Canada'. Posez-lui au moins 10 questions sur les critères d'admissibilité et les taux d'intérêt.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un analyste financier d'un organisme d'aide aux entrepreneurs. Posez des questions sur le plan d'affaires requis, le mentorat proposé, le montant maximal du prêt et les délais de déblocage.",
        keyVocabulary: ["prêt de démarrage", "plan d'affaires", "mentor d'affaires", "taux d'intérêt", "fonds de roulement"],
        examinerRelances: [
          "Avez-vous déjà rédigé votre étude de marché prévisionnelle ?",
          "Quel apport personnel en capital pouvez-vous injecter dans le projet ?"
        ],
        sampleStructure: [
          "Bonjour, je viens vous présenter un projet de démarrage d'entreprise.",
          "Quels sont les critères d'éligibilité pour avoir accès à votre prêt sans garantie ?",
          "Fournissez-vous également un accompagnement personnalisé avec un mentor d'expérience ?"
        ]
      },
      {
        id: "eo-s18-t3",
        year: 2026,
        session: "Session 18",
        taskNumber: 3,
        title: "Exposé : La société valorise-t-elle suffisamment l'échec comme étape d'apprentissage ?",
        theme: "Culture du travail & Réussite",
        prompt: "En Amérique du Nord, faire faillite ou échouer dans un premier projet est souvent considéré comme une expérience formatrice précieuse. Dans d'autres cultures, cela reste un stigmate honteux. Quelle est votre vision de l'échec dans la vie professionnelle ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["droit à l'erreur", "culture du rebond", "expérience formatrice", "peur de l'échec", "résilience professionnelle"],
        examinerRelances: [
          "Avez-vous déjà vécu un échec professionnel dont vous avez tiré un grand enseignement ?",
          "Comment les banques et investisseurs devraient-ils traiter un entrepreneur ayant déjà connu une faillite ?"
        ],
        sampleStructure: [
          "Introduction comparant la vision nord-américaine et traditionnelle de l'échec",
          "L'échec comme vecteur irremplaçable d'apprentissage et de maturité",
          "Les dérives possibles d'une idéalisation excessive de la précarité",
          "Conclusion personnelle plaidant pour une culture bienveillante de la seconde chance"
        ]
      }
    ]
  },
  {
    id: "eo-series-19",
    seriesNumber: 19,
    title: "Série 19 : Logement, Urbanisme & Transports Collectifs",
    badge: "Villes",
    description: "Annales : Votre quartier idéal, recherche d'un appartement avec un propriétaire et débat sur la crise du logement abordable.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s19-t1",
        year: 2026,
        session: "Session 19",
        taskNumber: 1,
        title: "Entretien dirigé : Décrivez votre logement idéal au Canada",
        theme: "Habitat & Préférences",
        prompt: "Présentez-vous à l'examinateur et décrivez le quartier et le type de logement (condo moderne, maison avec cour, appartement ancien) dans lequel vous souhaiteriez vivre au Canada.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["condo lumineux", "proximité des transports", "espaces verts", "quartier dynamique", "calme"],
        examinerRelances: [
          "Préférez-vous être au cœur du centre-ville ou dans une banlieue verdoyante ?",
          "Quel critère est non négociable pour vous dans le choix d'un logement ?"
        ],
        sampleStructure: [
          "Bonjour, je m'appelle... Si je devais décrire mon lieu de vie idéal au Canada...",
          "J'aimerais particulièrement vivre dans un quartier où tout est accessible à pied...",
          "Pour ce qui est du logement lui-même, j'ai besoin de beaucoup de clarté..."
        ]
      },
      {
        id: "eo-s19-t2",
        year: 2026,
        session: "Session 19",
        taskNumber: 2,
        title: "Interaction : Visiter un logement et poser des questions au propriétaire",
        theme: "Recherche de logement",
        prompt: "Vous visitez un logement 4 1/2 à louer à Montréal. L'examinateur joue le rôle du propriétaire de l'immeuble. Posez-lui au moins 10 questions indispensables avant de signer le bail.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le propriétaire. Vous devez poser des questions sur le coût du chauffage en hiver (inclus ou non), les voisins, la politique pour les animaux, l'état des électroménagers et le déneigement du stationnement.",
        keyVocabulary: ["bail de location", "chauffage et eau chaude", "hydroélectrique", "électroménagers inclus", "enquête de crédit"],
        examinerRelances: [
          "Avez-vous des animaux de compagnie comme un chat ou un chien ?",
          "Pourriez-vous me fournir des références de vos anciens propriétaires ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur, merci de me recevoir pour cette visite.",
          "Le chauffage et l'électricité sont-ils compris dans le montant du loyer ?",
          "Combien coûtent approximativement les factures d'Hydro-Québec en plein hiver pour ce logement ?"
        ]
      },
      {
        id: "eo-s19-t3",
        year: 2026,
        session: "Session 19",
        taskNumber: 3,
        title: "Exposé : Faut-il geler autoritairement le prix des loyers pour freiner la crise du logement ?",
        theme: "Politique du logement",
        prompt: "Dans plusieurs métropoles canadiennes, la hausse vertigineuse des loyers précarise les étudiants et les classes moyennes. Certains réclament un blocage strict des prix fixé par l'État. D'autres avertissent que cela découragera la construction de nouveaux logements et dégradera le parc immobilier existant. Donnez votre avis argumenté.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["crise du logement", "contrôle des loyers", "pénurie d'habitations", "investissement immobilier", "logement social"],
        examinerRelances: [
          "Si les propriétaires ne peuvent plus augmenter les loyers, comment financeront-ils les rénovations ?",
          "Quelles autres politiques permettraient de stimuler la construction abordable ?"
        ],
        sampleStructure: [
          "Introduction soulignant la gravité de la crise du logement dans les métropoles",
          "Arguments en faveur du plafonnement d'urgence pour protéger les locataires",
          "Risques économiques majeurs sur l'offre globale et l'entretien des immeubles",
          "Avis personnel proposant un plan massif de coopératives et de logements sociaux"
        ]
      }
    ]
  },
  {
    id: "eo-series-20",
    seriesNumber: 20,
    title: "Série 20 : Terroirs, Gastronomie & Alimentation Durable",
    badge: "Terroirs",
    description: "Annales : Vos goûts culinaires, commande chez un traiteur de produits locaux et débat sur le véganisme obligatoire dans les cantines.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s20-t1",
        year: 2026,
        session: "Session 20",
        taskNumber: 1,
        title: "Entretien dirigé : Votre rapport à la cuisine et aux repas en famille",
        theme: "Alimentation & Convivialité",
        prompt: "Présentez-vous à l'examinateur et parlez de votre plaisir de cuisiner, de vos plats fétiches et de l'importance des repas partagés avec vos proches.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["cuisiner soi-même", "recettes de famille", "moment de partage", "saveurs", "convivialité"],
        examinerRelances: [
          "Préférez-vous manger au restaurant ou préparer vos plats à la maison ?",
          "Quel souvenir d'enfance associez-vous à une odeur de cuisine ?"
        ],
        sampleStructure: [
          "Je m'appelle... et pour moi, la cuisine est avant tout un moment de plaisir...",
          "J'aime beaucoup préparer des plats traditionnels car cela me rappelle...",
          "Partager un bon repas autour d'une table reste le meilleur moyen de se retrouver..."
        ]
      },
      {
        id: "eo-s20-t2",
        year: 2026,
        session: "Session 20",
        taskNumber: 2,
        title: "Interaction : Commander un buffet 100% terroir auprès d'un traiteur québécois",
        theme: "Événements & Gastronomie",
        prompt: "Vous organisez une fête de bureau et voulez faire découvrir les produits du terroir canadien à vos collègues. L'examinateur joue le rôle du chef traiteur. Posez-lui au moins 10 questions sur les menus, les options végétariennes, la livraison et les tarifs.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le traiteur de 'Saveurs du Saint-Laurent'. Posez des questions sur les fromages artisanaux du Québec, les charcuteries locales, le saumon fumé, les allergies alimentaires et le service sur place.",
        keyVocabulary: ["fromages artisanaux", "produits du terroir", "options végétariennes", "allergies alimentaires", "devis"],
        examinerRelances: [
          "Combien d'invités attendez-vous et quel est votre budget par personne ?",
          "Désirez-vous un service avec maîtres d'hôtel ou un buffet en libre-service ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur le chef, nous aimerions commander un buffet pour une cinquantaine de collègues.",
          "Quelles spécialités québécoises artisanales proposez-vous dans votre formule terroir ?",
          "Avez-vous des alternatives sans gluten et végétariennes pour les convives allergiques ?"
        ]
      },
      {
        id: "eo-s20-t3",
        year: 2026,
        session: "Session 20",
        taskNumber: 3,
        title: "Exposé : Faut-il imposer des menus 100% végétariens deux jours par semaine dans toutes les cantines scolaires ?",
        theme: "Écologie & Santé alimentaire",
        prompt: "Certains conseillers municipaux veulent instaurer deux journées végétariennes obligatoires chaque semaine dans les écoles pour limiter l'empreinte carbone et éduquer au goût des légumes. D'autres parents d'élèves refusent cette contrainte imposée aux familles. Qu'en pensez-vous ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["alimentation végétale", "empreinte carbone de la viande", "cantines scolaires", "liberté de choix", "diversification alimentaire"],
        examinerRelances: [
          "Les enfants ont-ils des besoins protéiques qui exigent de la viande tous les jours ?",
          "Comment convaincre les enfants réticents à manger des légumineuses ?"
        ],
        sampleStructure: [
          "Introduction sur l'impact environnemental de l'élevage intensif",
          "Arguments écologiques et sanitaires favorables à la réduction de la viande",
          "Respect de la liberté de choix des familles et des habitudes culturelles",
          "Conclusion personnelle en faveur de la pédagogie et d'options végétariennes quotidiennes attrayantes"
        ]
      }
    ]
  },
  {
    id: "eo-series-21",
    seriesNumber: 21,
    title: "Série 21 : Festivals, Musique & Création Culturelle",
    badge: "Arts",
    description: "Annales : Vos goûts musicaux, réservation de billets pour un spectacle d'humour et débat sur le financement public des artistes.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s21-t1",
        year: 2026,
        session: "Session 21",
        taskNumber: 1,
        title: "Entretien dirigé : La place de la musique et des arts dans votre vie",
        theme: "Culture & Sensibilité",
        prompt: "Présentez-vous à l'examinateur et décrivez le style de musique que vous écoutez le plus souvent, votre dernier concert ou votre artiste favori.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["style musical", "concert en direct", "écouteurs", "émotion", "artiste préféré"],
        examinerRelances: [
          "Jouez-vous d'un instrument de musique vous-même ?",
          "La musique vous aide-t-elle à vous concentrer au travail ou à vous détendre ?"
        ],
        sampleStructure: [
          "Je m'appelle... et la musique m'accompagne presque à chaque heure de ma journée...",
          "Le genre que j'écoute le plus souvent est..., particulièrement quand je...",
          "Le dernier concert auquel j'ai assisté m'a vraiment marqué par son énergie..."
        ]
      },
      {
        id: "eo-s21-t2",
        year: 2026,
        session: "Session 21",
        taskNumber: 2,
        title: "Interaction : Acheter des billets pour un gala d'humour québécois",
        theme: "Spectacles vivants",
        prompt: "Vous souhaitez assister à un spectacle d'humour au festival 'Juste pour rire' ou au festival 'ComediHa!'. L'examinateur joue le rôle de l'agent de billetterie au guichet du théâtre. Posez-lui au moins 10 questions précises.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un vendeur à la billetterie de la Place des Arts. Posez des questions sur l'emplacement des sièges, la visibilité de la scène, les tarifs de groupe, les restrictions d'âge et les conditions d'échange.",
        keyVocabulary: ["gala d'humour", "billetterie", "sièges au parterre", "balcon", "tarif réduit", "durée de la représentation"],
        examinerRelances: [
          "Préférez-vous être au premier rang ou un peu plus en retrait pour une vue d'ensemble ?",
          "Avez-vous une carte étudiante ou de membre pour bénéficier d'un rabais ?"
        ],
        sampleStructure: [
          "Bonjour Madame, je souhaiterais réserver des places pour le gala d'humour de vendredi.",
          "Quelles sont les meilleures places encore disponibles au parterre ou au premier balcon ?",
          "Proposez-vous des tarifs avantageux pour un groupe de quatre personnes ?"
        ]
      },
      {
        id: "eo-s21-t3",
        year: 2026,
        session: "Session 21",
        taskNumber: 3,
        title: "Exposé : L'État doit-il financer les artistes avant-gardistes même s'ils n'ont pas de public ?",
        theme: "Politique culturelle",
        prompt: "Certains citoyens estiment que l'argent public des contribuables ne devrait financer que des projets culturels populaires ou rentables. D'autres rappellent que la création artistique expérimentale, non commerciale au départ, est l'âme d'une société et nécessite une aide inconditionnelle. Quel est votre avis ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["subventions aux arts", "création expérimentale", "rentabilité culturelle", "liberté artistique", "patrimoine vivant"],
        examinerRelances: [
          "Sur quels critères une commission d'experts peut-elle juger de la valeur d'une œuvre contemporaine ?",
          "Sans aides publiques, les artistes indépendants peuvent-ils survivre face aux industries du divertissement commercial ?"
        ],
        sampleStructure: [
          "Introduction sur le rôle émancipateur de l'art dans la cité",
          "Arguments en faveur du soutien public sans obligation de rentabilité immédiate",
          "Arguments sur la responsabilité fiscale envers les deniers publics",
          "Position argumentée défendant un équilibre entre soutien aux créateurs émergents et diffusion large"
        ]
      }
    ]
  },
  {
    id: "eo-series-22",
    seriesNumber: 22,
    title: "Série 22 : Résilience Climatique & Vivre avec l'Hiver",
    badge: "Climat",
    description: "Annales : Votre expérience des saisons, achat d'équipements hivernaux et débat sur l'obligation des pneus d'hiver dès novembre.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s22-t1",
        year: 2026,
        session: "Session 22",
        taskNumber: 1,
        title: "Entretien dirigé : Votre saison préférée dans l'année",
        theme: "Climat & Préférences",
        prompt: "Présentez-vous à l'examinateur et expliquez quelle est votre saison préférée (printemps, été, automne ou hiver) et pour quelles raisons précises.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["changement de saison", "couleurs d'automne", "douceur printanière", "chaleur de l'été", "neige étincelante"],
        examinerRelances: [
          "Comment vous préparez-vous mentalement à l'arrivée des mois plus sombres ?",
          "Avez-vous déjà vécu un hiver très rigoureux ?"
        ],
        sampleStructure: [
          "Je m'appelle... et ma saison préférée au cours de l'année est sans hésiter...",
          "Ce qui me charme le plus à cette période, c'est...",
          "C'est aussi l'occasion idéale pour pratiquer des activités comme..."
        ]
      },
      {
        id: "eo-s22-t2",
        year: 2026,
        session: "Session 22",
        taskNumber: 2,
        title: "Interaction : Se faire conseiller pour acheter un vrai manteau d'hiver canadien",
        theme: "Vêtements d'hiver",
        prompt: "C'est votre premier hiver au Canada et vous devez investir dans un manteau grand froid capable de supporter -30°C. L'examinateur joue le rôle du vendeur spécialisé chez 'La Cordée' ou 'MEC'. Posez-lui au moins 10 questions techniques.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un conseiller en vêtements de plein air grand froid. Posez des questions sur le duvet naturel vs synthétique, l'imperméabilité, le coupe-vent, la garantie à vie et les prix.",
        keyVocabulary: ["manteau grand froid", "isolation en duvet", "membrane coupe-vent", "capuchon avec fourrure synthétique", "garantie du fabricant"],
        examinerRelances: [
          "Prévoyez-vous d'utiliser ce manteau pour des activités sportives intenses ou pour attendre le bus en ville ?",
          "Quel budget maximum comptez-vous allouer à cet achat essentiel ?"
        ],
        sampleStructure: [
          "Bonjour, je prépare mon premier hiver ici et je cherche un manteau très chaud.",
          "Jusqu'à quelle température négative ce modèle garantit-il une bonne protection thermique ?",
          "Quelle est la différence d'entretien entre une doublure en plumes naturelles et des fibres synthétiques ?"
        ]
      },
      {
        id: "eo-s22-t3",
        year: 2026,
        session: "Session 22",
        taskNumber: 3,
        title: "Exposé : Faut-il avancer la date obligatoire des pneus d'hiver dès le 1er novembre ?",
        theme: "Sécurité routière & Météo",
        prompt: "Au Québec, les pneus d'hiver sont actuellement obligatoires à partir du 1er décembre. Avec la multiplication des tempêtes précoces en novembre, plusieurs experts réclament d'avancer cette date d'un mois pour éviter les carambolages. Les garagistes craignent un engorgement impossible. Quel est votre avis ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["pneus d'hiver obligatoires", "sécurité routière", "tempêtes précoces", "engorgement des garages", "adhérence sur verglas"],
        examinerRelances: [
          "Ne devrait-on pas plutôt responsabiliser les automobilistes en fonction des prévisions météo ?",
          "Rouler sur de l'asphalte chaud avec des pneus d'hiver ne détériore-t-il pas la chaussée inutilement ?"
        ],
        sampleStructure: [
          "Introduction sur les aléas météorologiques de la fin de l'automne",
          "Arguments en faveur de la sécurité absolue et de l'anticipation du gel",
          "Contraintes logistiques majeures pour les ateliers de mécanique et les usagers",
          "Position argumentée préconisant une période d'avertissement modulable selon les régions"
        ]
      }
    ]
  },
  {
    id: "eo-series-23",
    seriesNumber: 23,
    title: "Série 23 : Droit du Travail, Télétravail & Équité",
    badge: "Droit",
    description: "Annales : Votre journée de travail type, négociation d'une journée de télétravail supplémentaire et débat sur les caméras de surveillance des télétravailleurs.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s23-t1",
        year: 2026,
        session: "Session 23",
        taskNumber: 1,
        title: "Entretien dirigé : Votre journée de travail type",
        theme: "Organisation & Métier",
        prompt: "Présentez-vous à l'examinateur et décrivez le déroulement d'une journée typique dans votre profession (vos horaires, vos tâches prioritaires, vos interactions avec vos collègues).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["journée de travail", "réunion d'équipe", "tâches administratives", "priorités du jour", "collaboration"],
        examinerRelances: [
          "Quel moment de votre journée préférez-vous ?",
          "Comment gérez-vous les urgences imprévues qui perturbent votre planning ?"
        ],
        sampleStructure: [
          "Je m'appelle... et dans mon métier, ma journée commence généralement à...",
          "La matinée est souvent consacrée aux dossiers qui demandent une forte concentration...",
          "Ensuite, l'après-midi, j'échange régulièrement avec mes collègues lors de..."
        ]
      },
      {
        id: "eo-s23-t2",
        year: 2026,
        session: "Session 23",
        taskNumber: 2,
        title: "Interaction : Négocier une journée de télétravail supplémentaire avec son employeur",
        theme: "Négociation professionnelle",
        prompt: "Vous bénéficiez actuellement de deux jours de télétravail par semaine et souhaitez en obtenir un troisième pour mieux concilier votre vie de famille. L'examinateur joue le rôle de votre supérieur hiérarchique. Défendez votre demande en avançant des arguments solides.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est votre patron. Il craint une baisse de productivité et un détachement de l'esprit d'équipe. Vous devez le rassurer, proposer une période d'essai et mettre en avant vos excellents résultats.",
        keyVocabulary: ["télétravail régulier", "productivité prouvée", "période d'essai", "disponibilité sur Teams/Slack", "conciliation travail-famille"],
        examinerRelances: [
          "Comment pourrons-nous tenir nos réunions de département si tout le monde est chez soi le vendredi ?",
          "Ne pensez-vous pas que la présence au bureau est essentielle pour former les nouveaux employés ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur, je souhaitais échanger avec vous au sujet de l'aménagement de mon temps de travail.",
          "J'ai toujours atteint mes objectifs avec rigueur lors de mes journées à domicile.",
          "Pourrions-nous tester cette formule sur une période d'essai de deux mois afin d'en évaluer les bénéfices ?"
        ]
      },
      {
        id: "eo-s23-t3",
        year: 2026,
        session: "Session 23",
        taskNumber: 3,
        title: "Exposé : Les employeurs ont-ils le droit de surveiller l'activité numérique de leurs salariés à domicile ?",
        theme: "Vie privée & Éthique du travail",
        prompt: "Certaines entreprises installent des logiciels qui enregistrent les frappes de clavier ou prennent des captures d'écran des salariés en télétravail pour s'assurer qu'ils ne procrastinent pas. Les syndicats dénoncent une surveillance orwellienne intolérable. Qu'en pensez-vous ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["logiciel espion", "surveillance numérique", "confiance managériale", "atteinte à la vie privée", "évaluation par les résultats"],
        examinerRelances: [
          "Comment un employeur peut-il vérifier le travail effectif sans aucun outil de contrôle ?",
          "Le management moderne ne doit-il pas reposer sur les objectifs atteints plutôt que sur les heures passées devant l'écran ?"
        ],
        sampleStructure: [
          "Introduction posant le choc entre contrôle managérial et intimité du domicile",
          "Arguments sécuritaires invoqués par certaines directions d'entreprise",
          "Impacts destructeurs sur le moral, la confiance et le respect fondamental de la vie privée",
          "Position argumentée rejetant la surveillance intrusive au profit d'un management axé sur les résultats"
        ]
      }
    ]
  },
  {
    id: "eo-series-24",
    seriesNumber: 24,
    title: "Série 24 : Milieu Marin, Fleuve Saint-Laurent & Écosystèmes",
    badge: "Maritime",
    description: "Annales : Vos souvenirs de vacances au bord de l'eau, réservation d'une sortie de plongée ou pêche et débat sur la protection des bélugas.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s24-t1",
        year: 2026,
        session: "Session 24",
        taskNumber: 1,
        title: "Entretien dirigé : Vos souvenirs de séjours au bord de la mer ou d'un lac",
        theme: "Voyages & Eau",
        prompt: "Présentez-vous à l'examinateur et racontez un séjour ou une excursion mémorable que vous avez vécue près d'un grand lac, d'une rivière ou de l'océan.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["bord de mer", "grand lac", "eau scintillante", "baignade", "souvenir inoubliable"],
        examinerRelances: [
          "Pratiquez-vous des sports aquatiques comme la natation ou le kayak ?",
          "Quel sentiment éprouvez-vous lorsque vous contemplez une grande étendue d'eau ?"
        ],
        sampleStructure: [
          "Je m'appelle... et l'un de mes plus beaux souvenirs au bord de l'eau remonte à...",
          "Nous avions loué une petite maison tout près d'un magnifique lac où...",
          "Le calme matinal et le clapotis de l'eau m'avaient apporté une paix incroyable..."
        ]
      },
      {
        id: "eo-s24-t2",
        year: 2026,
        session: "Session 24",
        taskNumber: 2,
        title: "Interaction : Réserver une initiation au kayak de mer dans les fjords du Saguenay",
        theme: "Sports nautiques & Découverte",
        prompt: "Vous souhaitez faire une sortie encadrée en kayak de mer pour admirer les falaises grandioses du fjord du Saguenay. L'examinateur joue le rôle du guide de l'agence d'écotourisme. Posez-lui au moins 10 questions.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est un guide de kayak de mer chez 'Aventure Fjord'. Posez des questions sur le matériel fourni (combinaison isotherme, gilet de sauvetage), les conditions de marée, la durée de la pagaie et l'observation des phoques.",
        keyVocabulary: ["kayak de mer", "fjord du Saguenay", "combinaison étanche", "courants de marée", "colonie de phoques", "guide certifié"],
        examinerRelances: [
          "Avez-vous déjà pagayé en eau libre dans des vagues ?",
          "Savez-vous nager sur au moins 50 mètres sans aide ?"
        ],
        sampleStructure: [
          "Bonjour, j'aimerais réserver une sortie en kayak de mer pour deux personnes dans le fjord.",
          "Fournissez-vous tout l'équipement de sécurité thermique adapté à la température de l'eau ?",
          "Quelles sont les chances réelles d'apercevoir des mammifères marins lors de cette excursion ?"
        ]
      },
      {
        id: "eo-s24-t3",
        year: 2026,
        session: "Session 24",
        taskNumber: 3,
        title: "Exposé : Faut-il réduire la vitesse des cargos commerciaux sur le Saint-Laurent pour sauver les baleines ?",
        theme: "Protection de la faune marine",
        prompt: "Les collisions avec les grands navires marchands et le bruit des moteurs causent des ravages parmi les bélugas et rorquals du Saint-Laurent. Réduire leur vitesse obligatoire de 20 nœuds à 10 nœuds sauverait ces géants, mais ralentirait les chaînes logistiques d'approvisionnement du pays. Quel est votre arbitrage ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["collision avec les navires", "bruit sous-marin", "mammifères marins protégés", "vitesse réduite", "chaîne logistique commerciale"],
        examinerRelances: [
          "Les entreprises maritimes ne risquent-elles pas de répercuter ce retard sur les prix en magasin ?",
          "La survie d'une espèce emblématique n'a-t-elle pas une valeur inestimable supérieure aux gains commerciaux ?"
        ],
        sampleStructure: [
          "Introduction posant le drame des collisions et du bruit pour les cétacés",
          "Arguments écologiques et moraux incontournables pour la limitation stricte de vitesse",
          "Conséquences économiques et logistiques pour le trafic maritime international",
          "Avis argumenté défendant des couloirs de navigation sécurisés et la vitesse réduite obligatoire"
        ]
      }
    ]
  },
  {
    id: "eo-series-25",
    seriesNumber: 25,
    title: "Série 25 : Langue Française & Francophonie",
    badge: "Francophonie",
    description: "Annales : Votre apprentissage du français, inscription à un club de débat francophone et réflexion sur l'avenir de la langue française.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s25-t1",
        year: 2026,
        session: "Session 25",
        taskNumber: 1,
        title: "Entretien dirigé : Votre parcours d'apprentissage de la langue française",
        theme: "Langue & Parcours",
        prompt: "Présentez-vous à l'examinateur et racontez comment vous avez appris le français, les principales difficultés surmontées (la grammaire, les accents, la prononciation) et ce que vous aimez le plus dans cette langue.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["apprentissage du français", "règles de grammaire", "richesse du vocabulaire", "prononciation", "fierté"],
        examinerRelances: [
          "Regardez-vous des films ou des séries en français pour progresser ?",
          "Quel mot ou expression française trouvez-vous particulièrement poétique ?"
        ],
        sampleStructure: [
          "Je m'appelle... et mon apprentissage de la langue française a débuté il y a...",
          "Au départ, ce qui me paraissait le plus complexe, c'était la conjugaison, mais...",
          "Aujourd'hui, je prends un plaisir immense à échanger en français car..."
        ]
      },
      {
        id: "eo-s25-t2",
        year: 2026,
        session: "Session 25",
        taskNumber: 2,
        title: "Interaction : Se renseigner pour rejoindre un club d'éloquence et de débat en français",
        theme: "Expression orale & Éloquence",
        prompt: "Vous souhaitez améliorer votre aisance oratoire en français et vous intéressez à un club Toastmasters francophone. L'examinateur joue le rôle du président du club. Posez-lui au moins 10 questions sur le déroulement des séances.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le responsable du club d'art oratoire 'Les Éloquents de Montréal'. Posez des questions sur la fréquence des réunions, les exercices de prise de parole spontanée, les évaluations bienveillantes et les cotisations.",
        keyVocabulary: ["club d'art oratoire", "discours improvisé", "évaluation constructive", "timidité", "aisance à l'oral"],
        examinerRelances: [
          "Avez-vous le trac lorsque vous devez parler devant un groupe nombreux ?",
          "Souhaitez-vous simplement vous exercer ou participer à des concours de plaidoirie ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur, je souhaiterais en savoir plus sur les activités de votre club d'éloquence.",
          "Comment se déroule typiquement une soirée de débat entre les membres ?",
          "Un candidat qui manque d'assurance au départ est-il bien encadré par des membres plus expérimentés ?"
        ]
      },
      {
        id: "eo-s25-t3",
        year: 2026,
        session: "Session 25",
        taskNumber: 3,
        title: "Exposé : Le français peut-il demeurer une grande langue mondiale d'avenir sans renoncer à ses règles traditionnelles ?",
        theme: "Avenir de la francophonie",
        prompt: "Avec la démographie galopante de la jeunesse africaine francophone, le français comptera plus de 700 millions de locuteurs en 2050. Certains linguistes estiment que la langue doit simplifier d'urgence son orthographe et intégrer les parlers populaires pour rester vivante. D'autres académiciens refusent d'altérer la rigueur de la langue de Molière. Quel est votre regard ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["avenir de la francophonie", "démographie africaine", "simplification de l'orthographe", "rigueur grammaticale", "langue vivante et plurielle"],
        examinerRelances: [
          "La complexité de l'orthographe française ne constitue-t-elle pas un frein à son rayonnement international ?",
          "Comment concilier respect des racines classiques et vitalité des créations lexicales régionales ?"
        ],
        sampleStructure: [
          "Introduction soulignant le dynamisme démographique mondial de la francophonie",
          "Arguments en faveur d'une évolution naturelle et d'un allègement des règles archaïques",
          "Arguments attachés à la précision, à la richesse littéraire et à la beauté classique",
          "Conclusion personnelle célébrant une francophonie polyphonique, ouverte et fière de sa pluralité"
        ]
      }
    ]
  },
  {
    id: "eo-series-26",
    seriesNumber: 26,
    title: "Série 26 : Grand Examen Blanc Final Spécial NCLC 10+",
    badge: "Examen Blanc",
    description: "Épreuve orale complète reproduisant fidèlement les exigences les plus élevées des examinateurs du TCF Canada officiel.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s26-t1",
        year: 2026,
        session: "Examen Blanc Final",
        taskNumber: 1,
        title: "Entretien dirigé : Votre vision de la réussite personnelle et professionnelle",
        theme: "Philosophie de vie & Avenir",
        prompt: "Présentez-vous à l'examinateur et expliquez ce que signifie pour vous 'réussir sa vie' (l'épanouissement personnel, la carrière, la famille, l'impact sur la société).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["accomplissement de soi", "équilibre de vie", "valeurs profondes", "engagement communautaire", "épanouissement"],
        examinerRelances: [
          "Votre définition de la réussite a-t-elle changé au fil des années ?",
          "Quelle réalisation passée vous procure la plus grande fierté ?"
        ],
        sampleStructure: [
          "Je m'appelle... et pour moi, réussir sa vie ne se résume pas à une accumulation matérielle...",
          "La vraie réussite réside d'abord dans l'alignement entre ses valeurs et ses actes...",
          "C'est aussi la capacité de contribuer positivement à la vie de sa communauté..."
        ]
      },
      {
        id: "eo-s26-t2",
        year: 2026,
        session: "Examen Blanc Final",
        taskNumber: 2,
        title: "Interaction : Organiser une campagne de sensibilisation au don de sang en entreprise",
        theme: "Solidarité & Organisation",
        prompt: "Vous souhaitez organiser une collecte de sang mobile avec Héma-Québec ou la Croix-Rouge dans les locaux de votre entreprise. L'examinateur joue le rôle du coordinateur des collectes mobiles. Posez-lui au moins 10 questions précises.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "L'examinateur est le responsable logistique d'Héma-Québec. Posez des questions sur le nombre minimal de donneurs requis, la surface de la salle nécessaire, le matériel médical apporté et la collation offerte.",
        keyVocabulary: ["collecte de sang mobile", "donneurs bénévoles", "espace sanitaire requis", "réservation de date", "sensibilisation des collègues"],
        examinerRelances: [
          "Combien d'employés travaillent dans votre établissement ?",
          "Avez-vous l'accord officiel de la direction pour libérer les employés durant leur temps de travail ?"
        ],
        sampleStructure: [
          "Bonjour Monsieur, je vous contacte pour organiser une collecte de sang dans nos bureaux.",
          "Quel est le nombre minimal de donneurs inscrits nécessaire pour déplacer une équipe médicale ?",
          "Quelles sont les dimensions et les conditions d'aération que notre salle de conférence doit respecter ?"
        ]
      },
      {
        id: "eo-s26-t3",
        year: 2026,
        session: "Examen Blanc Final",
        taskNumber: 3,
        title: "Exposé : Le vote citoyen devrait-il être rendu légalement obligatoire sous peine d'amende ?",
        theme: "Démocratie & Devoir civique",
        prompt: "Face à l'abstention record constatée lors des élections municipales et provinciales (parfois plus de 50% de non-votants), plusieurs politologues préconisent d'adopter le modèle australien ou belge où le vote est une obligation civique légale sanctionnée par une amende. Les opposants estiment que le droit de s'abstenir est une liberté démocratique inaliénable. Quel est votre point de vue argumenté ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["obligation de voter", "taux d'abstention", "légitimité démocratique", "devoir civique", "liberté de conscience", "vote blanc"],
        examinerRelances: [
          "Obliger des citoyens désintéressés à voter ne risque-t-il pas de favoriser les candidats populistes ?",
          "La reconnaissance officielle du vote blanc ne serait-elle pas une alternative plus démocratique ?"
        ],
        sampleStructure: [
          "Introduction posant la crise de représentativité des démocraties contemporaines",
          "Arguments pour le vote obligatoire (légitimité renforcée, éducation civique universelle)",
          "Arguments contre la contrainte pénale et défense de la liberté de refuser de choisir",
          "Position argumentée proposant la reconnaissance du vote blanc et la modernisation du scrutin"
        ]
      }
    ]
  }
];
