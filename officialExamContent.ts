import { COQuestion, CEQuestion, EETopic, EOTopic } from "../types";
import { distributeAndVaryOptions } from "./tcfMultiSeries";
import { buildImageCOQuestion, OFFICIAL_EXAM_SCENE_LIST } from "./coImageScenes";

/**
 * ============================================================================
 * SUJETS OFFICIELS EXAMEN RÉEL TCF CANADA (CO, CE, EE, EO)
 * 100% DISTINCTS DES SÉRIES D'ENTRAÎNEMENT & CONFORMES AU FORMAT FEI / IRCC
 * ============================================================================
 */

const RAW_OFFICIAL_EXAM_CO_QUESTIONS: COQuestion[] = [
  // -------------------------------------------------------------
  // NIVEAU A1 (Questions 1 à 6) - 15s de réflexion
  // -------------------------------------------------------------
  {
    id: "exam-co-1",
    number: 1,
    level: "A1",
    accent: "Canadien (Québécois)",
    audioType: "dialogue_quotidien",
    context: "Dans un café du centre-ville de Montréal",
    script: "— Bonjour monsieur, qu'est-ce que je vous sers aujourd'hui ?\n— Bonjour ! Un grand café au lait avec un croissant aux amandes, s'il vous plaît.\n— Très bien, ça fera six dollars cinquante. Sur place ou à emporter ?\n— À emporter, merci !",
    questionText: "Que commande le client ?",
    options: [
      { id: "A", text: "Un thé glacé et un gâteau" },
      { id: "B", text: "Un café au lait et un croissant" },
      { id: "C", text: "Un jus d'orange et un muffin" },
      { id: "D", text: "Un chocolat chaud et un sandwich" }
    ],
    correctAnswer: "B",
    explanation: "Le client demande clairement : « Un grand café au lait avec un croissant aux amandes ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-2",
    number: 2,
    level: "A1",
    accent: "Canadien (Québécois)",
    audioType: "message_vocal",
    context: "Message sur le répondeur téléphonique",
    script: "Allô Sophie ! C'est Maxime. Je t'appelle pour te confirmer notre rendez-vous à la bibliothèque de McGill. On se retrouve demain mercredi à quatorze heures précises devant l'entrée principale. Rappelle-moi si tu as un empêchement !",
    questionText: "À quelle heure est fixé le rendez-vous ?",
    options: [
      { id: "A", text: "À 10 heures" },
      { id: "B", text: "À 12 heures" },
      { id: "C", text: "À 14 heures" },
      { id: "D", text: "À 16 heures" }
    ],
    correctAnswer: "C",
    explanation: "Maxime indique : « On se retrouve demain mercredi à quatorze heures précises ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-3",
    number: 3,
    level: "A1",
    accent: "Canadien (Québécois)",
    audioType: "annonce_publique",
    context: "Annonce dans la station de métro Berri-UQAM",
    script: "Attention chers usagers de la Société de transport de Montréal. En raison de travaux de maintenance sur la voie, la ligne orange est temporairement interrompue entre les stations Henri-Bourassa et Montmorency. Des autobus de navette sont mis à votre disposition à la sortie du quai.",
    questionText: "Quelle est la cause de l'interruption de service ?",
    options: [
      { id: "A", text: "Une panne d'électricité" },
      { id: "B", text: "Des travaux de maintenance" },
      { id: "C", text: "Une tempête de neige" },
      { id: "D", text: "Un incident voyageur" }
    ],
    correctAnswer: "B",
    explanation: "L'annonce précise : « En raison de travaux de maintenance sur la voie ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-4",
    number: 4,
    level: "A1",
    accent: "Métropolitain (France)",
    audioType: "dialogue_quotidien",
    context: "Dans un magasin de vêtements à Québec",
    script: "— Excusez-moi madame, avez-vous ce manteau d'hiver en taille quarante et en bleu foncé ?\n— Laissez-moi vérifier en réserve... Ah, il ne nous reste que la taille quarante-deux en bleu, mais nous l'avons en taille quarante en couleur noire.\n— D'accord, je vais essayer le noir dans la cabine alors.",
    questionText: "Quelle couleur de manteau le client va-t-il essayer ?",
    options: [
      { id: "A", text: "Bleu foncé" },
      { id: "B", text: "Rouge" },
      { id: "C", text: "Noir" },
      { id: "D", text: "Gris" }
    ],
    correctAnswer: "C",
    explanation: "Le client accepte d'essayer le manteau disponible : « Je vais essayer le noir dans la cabine alors ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-5",
    number: 5,
    level: "A1",
    accent: "Canadien (Québécois)",
    audioType: "message_vocal",
    context: "Message d'un cabinet dentaire à Gatineau",
    script: "Bonjour monsieur Tremblay. C'est la clinique dentaire des Collines. Nous vous rappelons votre consultation de contrôle annuel prévue demain jeudi à neuf heures trente avec le docteur Fortin. Merci de vous présenter dix minutes à l'avance avec votre carte d'assurance maladie.",
    questionText: "Quel document le patient doit-il apporter ?",
    options: [
      { id: "A", text: "Son passeport" },
      { id: "B", text: "Sa carte d'assurance maladie" },
      { id: "C", text: "Une ordonnance médicale" },
      { id: "D", text: "Une facture d'électricité" }
    ],
    correctAnswer: "B",
    explanation: "Le message demande d'apporter « votre carte d'assurance maladie ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-6",
    number: 6,
    level: "A1",
    accent: "International / Afrique Francophone",
    audioType: "annonce_publique",
    context: "Annonce dans un centre commercial",
    script: "Chers clients, le centre commercial fermera ses portes exceptionnellement aujourd'hui à dix-neuf heures en raison de la fête nationale. Nous vous prions d'achever vos achats et de vous diriger vers les caisses. Bonne soirée à toutes et à tous.",
    questionText: "Pourquoi le magasin ferme-t-il plus tôt ?",
    options: [
      { id: "A", text: "À cause d'un incendie" },
      { id: "B", text: "En raison de la fête nationale" },
      { id: "C", text: "Pour cause d'inventaire" },
      { id: "D", text: "En raison du mauvais temps" }
    ],
    correctAnswer: "B",
    explanation: "L'annonce indique : « en raison de la fête nationale ».",
    timeLimitSeconds: 15
  },

  // -------------------------------------------------------------
  // NIVEAU A2 (Questions 7 à 15) - 15s de réflexion
  // -------------------------------------------------------------
  {
    id: "exam-co-7",
    number: 7,
    level: "A2",
    accent: "Canadien (Québécois)",
    audioType: "dialogue_quotidien",
    context: "Conversation entre deux collègues à la pause",
    script: "— Tu as vu l'annonce des ressources humaines ce matin ? Ils proposent des ateliers d'anglais des affaires tous les mardis soirs.\n— Oui, j'ai vu ça ! C'est gratuit pour tous les employés permanents. Je pense m'y inscrire pour perfectionner mes présentations avec nos partenaires de Toronto.\n— Très bonne idée, je vais t'accompagner alors !",
    questionText: "Quel est l'avantage principal de ces cours d'anglais ?",
    options: [
      { id: "A", text: "Ils se déroulent en ligne le week-end" },
      { id: "B", text: "Ils sont entièrement gratuits pour le personnel" },
      { id: "C", text: "Ils donnent droit à une promotion immédiate" },
      { id: "D", text: "Ils sont obligatoires pour tous les stagiaires" }
    ],
    correctAnswer: "B",
    explanation: "Le collègue précise que les ateliers sont « gratuits pour tous les employés permanents ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-8",
    number: 8,
    level: "A2",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Bulletin météo sur Radio-Canada Montréal",
    script: "Pour ce vendredi sur la région métropolitaine de Montréal, prévoyez une baisse marquée des températures avec l'arrivée d'un front froid. Les vents du nord-ouest souffleront en rafales jusqu'à cinquante kilomètres à l'heure, et de légères averses de neige mêlée de pluie sont attendues en fin d'après-midi. Prudence sur les routes secondaires.",
    questionText: "Quel temps fera-t-il en fin d'après-midi ?",
    options: [
      { id: "A", text: "Un grand soleil printanier" },
      { id: "B", text: "De la neige mêlée de pluie" },
      { id: "C", text: "Un brouillard épais et sans vent" },
      { id: "D", text: "Une chaleur inhabituelle" }
    ],
    correctAnswer: "B",
    explanation: "Le présentateur mentionne : « des averses de neige mêlée de pluie sont attendues en fin d'après-midi ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-9",
    number: 9,
    level: "A2",
    accent: "Métropolitain (France)",
    audioType: "message_vocal",
    context: "Message d'un propriétaire d'appartement à Sherbrooke",
    script: "Bonjour Nadia, c'est Marc-André votre propriétaire. Le plombier passera finalement demain entre treize heures et quinze heures pour réparer le robinet de la cuisine. Si vous n'êtes pas présente, faites-moi signe pour que j'utilise le passe-partout. Merci et bonne journée.",
    questionText: "Quel est le but de ce message ?",
    options: [
      { id: "A", text: "Demander le paiement du loyer en retard" },
      { id: "B", text: "Confirmer l'horaire de passage d'un artisan" },
      { id: "C", text: "Résilier le contrat de location" },
      { id: "D", text: "Proposer de nouveaux meubles" }
    ],
    correctAnswer: "B",
    explanation: "Le propriétaire prévient de l'horaire du plombier pour réparer le robinet.",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-10",
    number: 10,
    level: "A2",
    accent: "Canadien (Québécois)",
    audioType: "dialogue_quotidien",
    context: "À la gare centrale de VIA Rail",
    script: "— Bonjour, je voudrais réserver un aller simple pour Ottawa ce vendredi soir.\n— Certainement. Il y a un départ à dix-sept heures trente et un autre à dix-neuf heures quinze. Le second est moins cher car c'est en heure creuse.\n— Je vais prendre celui de dix-neuf heures quinze, j'aurai le temps de finir ma journée de travail.",
    questionText: "Pourquoi le client choisit-il le train de dix-neuf heures quinze ?",
    options: [
      { id: "A", text: "Parce qu'il voyage avec un animal" },
      { id: "B", text: "Parce qu'il est direct et plus rapide" },
      { id: "C", text: "Pour avoir le temps de terminer son travail" },
      { id: "D", text: "Parce que le premier train est complet" }
    ],
    correctAnswer: "C",
    explanation: "Le client explique : « j'aurai le temps de finir ma journée de travail ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-11",
    number: 11,
    level: "A2",
    accent: "International / Afrique Francophone",
    audioType: "annonce_publique",
    context: "Dans un centre communautaire pour nouveaux arrivants",
    script: "Bonjour à tous et bienvenue à notre séance d'information sur les démarches d'installation au Canada. La rencontre débutera par la présentation des services de santé et d'inscription scolaire. Vous trouverez dans la pochette remise à l'entrée tous les formulaires utiles ainsi qu'une carte des transports.",
    questionText: "Quels sujets seront abordés en premier ?",
    options: [
      { id: "A", text: "La recherche d'emploi et les impôts" },
      { id: "B", text: "Les services de santé et l'école" },
      { id: "C", text: "L'achat d'un logement" },
      { id: "D", text: "Les permis de conduire provinciaux" }
    ],
    correctAnswer: "B",
    explanation: "L'intervenant précise : « débutera par la présentation des services de santé et d'inscription scolaire ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-12",
    number: 12,
    level: "A2",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Chronique vie pratique à la radio",
    script: "La ville de Lévis inaugure ce week-end son nouveau réseau de pistes cyclables d'hiver. Des équipes municipales déneigeront désormais en priorité plus de trente kilomètres de voies réservées aux vélos. Les citoyens sont invités à tester le parcours lors d'un rassemblement festif samedi matin.",
    questionText: "Quelle nouveauté est annoncée par la municipalité ?",
    options: [
      { id: "A", text: "Des vélos en libre-service gratuits" },
      { id: "B", text: "Le déneigement prioritaire des pistes cyclables" },
      { id: "C", text: "L'interdiction des voitures au centre-ville" },
      { id: "D", text: "La fermeture des ponts pour les cyclistes" }
    ],
    correctAnswer: "B",
    explanation: "La ville déneigera en priorité plus de 30 km de pistes pour l'hiver.",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-13",
    number: 13,
    level: "A2",
    accent: "Métropolitain (France)",
    audioType: "message_vocal",
    context: "Message téléphonique d'un réparateur informatique",
    script: "Bonjour madame Caron. Votre ordinateur portable est réparé. Le disque dur a été remplacé avec succès et vos données ont été sauvegardées. Notre atelier est ouvert jusqu'à dix-huit heures aujourd'hui ou dès neuf heures demain matin.",
    questionText: "Quel est l'état du matériel de la cliente ?",
    options: [
      { id: "A", text: "Il est irréparable" },
      { id: "B", text: "La réparation est terminée avec succès" },
      { id: "C", text: "Le technicien attend une pièce détachée" },
      { id: "D", text: "Toutes les données ont été perdues" }
    ],
    correctAnswer: "B",
    explanation: "Le réparateur confirme : « Votre ordinateur portable est réparé » et les données sont sauvegardées.",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-14",
    number: 14,
    level: "A2",
    accent: "Canadien (Québécois)",
    audioType: "dialogue_quotidien",
    context: "À la pharmacie de quartier",
    script: "— Bonjour, j'ai une toux sèche depuis deux jours et un peu de fièvre le soir.\n— Prenez ce sirop calmant, une cuillère à soupe avant de vous coucher, et du paracétamol toutes les six heures si la fièvre persiste. Si vos symptômes ne diminuent pas d'ici quarante-huit heures, allez consulter un médecin sans attendre.",
    questionText: "Quelle est la recommandation du pharmacien en cas de persistance des symptômes ?",
    options: [
      { id: "A", text: "Doubler la dose de sirop" },
      { id: "B", text: "Consulter un médecin" },
      { id: "C", text: "Faire du sport intensif" },
      { id: "D", text: "Changer de travail" }
    ],
    correctAnswer: "B",
    explanation: "Le pharmacien conseille : « allez consulter un médecin sans attendre ».",
    timeLimitSeconds: 15
  },
  {
    id: "exam-co-15",
    number: 15,
    level: "A2",
    accent: "Canadien (Québécois)",
    audioType: "annonce_publique",
    context: "Annonce à bord d'un vol intérieur Air Canada",
    script: "Mesdames et messieurs, le commandant de bord nous signale que nous traversons une zone de turbulences au-dessus des Grands Lacs. Par mesure de précaution, nous vous demandons de regagner votre siège et d'attacher solidement votre ceinture de sécurité. Le service de boissons est temporairement suspendu.",
    questionText: "Quelle consigne immédiate est donnée aux passagers ?",
    options: [
      { id: "A", text: "Mettre leur masque à oxygène" },
      { id: "B", text: "Gagner leur siège et boucler leur ceinture" },
      { id: "C", text: "Éteindre tous leurs appareils électroniques" },
      { id: "D", text: "Se préparer à un atterrissage d'urgence" }
    ],
    correctAnswer: "B",
    explanation: "L'équipage demande de « regagner votre siège et d'attacher solidement votre ceinture de sécurité ».",
    timeLimitSeconds: 15
  },

  // -------------------------------------------------------------
  // NIVEAU B1 (Questions 16 à 24) - 20s de réflexion
  // -------------------------------------------------------------
  {
    id: "exam-co-16",
    number: 16,
    level: "B1",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Chronique sur l'emploi au Québec sur ICI Première",
    script: "Dans plusieurs régions du Québec, les petites entreprises se tournent de plus en plus vers le mentorat professionnel pour faciliter l'intégration des personnes nouvellement immigrées. En jumelant un professionnel établi avec un nouvel arrivant du même secteur d'activité, le programme permet non seulement de comprendre les codes culturels du milieu de travail québécois, mais aussi d'élargir rapidement un réseau de contacts déterminant pour décrocher un premier emploi qualifié.",
    questionText: "Quel est l'impact principal du mentorat évoqué dans le reportage ?",
    options: [
      { id: "A", text: "Offrir un revenu financier temporaire aux employeurs" },
      { id: "B", text: "Faciliter l'accès aux réseaux professionnels et aux codes locaux" },
      { id: "C", text: "Remplacer les formations universitaires obligatoires" },
      { id: "D", text: "Obliger les candidats à rester dans la même entreprise" }
    ],
    correctAnswer: "B",
    explanation: "Le reportage souligne que le mentorat permet de comprendre les codes culturels et d'élargir son réseau professionnel.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-17",
    number: 17,
    level: "B1",
    accent: "Canadien (Québécois)",
    audioType: "interview_expert",
    context: "Entrevue avec une urbaniste de la Ville de Montréal",
    script: "— Madame Gauthier, la ville investit massivement dans les ruelles vertes. Pourquoi cet engouement ?\n— C'est avant tout une réponse concrète aux îlots de chaleur urbains. En remplaçant l'asphalte par de la végétation et des arbres indigènes, nous parvenons à abaisser la température locale de deux à trois degrés en été. De plus, cela redéfinit le lien social : les résidents s'approprient cet espace pour créer des jardins partagés et laisser les enfants jouer en toute sécurité.",
    questionText: "Selon l'urbaniste, quel bénéfice écologique direct apportent les ruelles vertes ?",
    options: [
      { id: "A", text: "La baisse de la température dans les quartiers en été" },
      { id: "B", text: "La fin de la circulation automobile dans toute la métropole" },
      { id: "C", text: "La production agricole destinée aux supermarchés" },
      { id: "D", text: "L'augmentation des places de stationnement gratuit" }
    ],
    correctAnswer: "A",
    explanation: "L'urbaniste explique que la végétalisation permet d'« abaisser la température locale de deux à trois degrés en été ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-18",
    number: 18,
    level: "B1",
    accent: "Métropolitain (France)",
    audioType: "sondage_rue",
    context: "Micro-trottoir sur la consommation locale",
    script: "— Moi, depuis deux ans, j'achète presque exclusivement des produits maraîchers de saison auprès de coopératives agricoles régionales. Certes, le panier coûte parfois quelques dollars de plus qu'en grande surface, mais la fraîcheur et la saveur n'ont rien à voir. Et surtout, j'ai la satisfaction morale de savoir que mon argent rémunère directement le producteur sans passer par une multitude d'intermédiaires.",
    questionText: "Pourquoi cette consommatrice accepte-t-elle de payer un peu plus cher ?",
    options: [
      { id: "A", text: "Pour soutenir directement les producteurs et avoir des produits plus frais" },
      { id: "B", text: "Parce qu'elle n'a aucun supermarché à proximité de chez elle" },
      { id: "C", text: "Parce que les grandes surfaces refusent ses moyens de paiement" },
      { id: "D", text: "Pour gagner des points de fidélité et des primes de voyage" }
    ],
    correctAnswer: "A",
    explanation: "Elle valorise la fraîcheur et le fait que son argent « rémunère directement le producteur sans intermédiaire ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-19",
    number: 19,
    level: "B1",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Reportage éducation sur la formation professionnelle",
    script: "Face à la pénurie criante de main-d'œuvre qualifiée dans les domaines de la construction et des technologies de l'information, le gouvernement canadien a mis en place des bourses de persévérance incitatives. Les étudiants inscrits dans des programmes techniques prioritaires reçoivent une allocation financière à chaque session réussie, ce qui a permis de réduire le taux d'abandon scolaire de près de vingt pour cent en seulement trois ans.",
    questionText: "Quel a été le résultat mesurable des bourses gouvernementales ?",
    options: [
      { id: "A", text: "La fermeture des filières jugées non rentables" },
      { id: "B", text: "Une baisse notable du taux d'abandon des études" },
      { id: "C", text: "L'augmentation des frais de scolarité universitaires" },
      { id: "D", text: "Le départ des diplômés vers d'autres pays" }
    ],
    correctAnswer: "B",
    explanation: "L'émission précise que les bourses ont permis de « réduire le taux d'abandon scolaire de près de vingt pour cent ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-20",
    number: 20,
    level: "B1",
    accent: "International / Afrique Francophone",
    audioType: "interview_expert",
    context: "Entrevue avec un conseiller en finances personnelles",
    script: "— Beaucoup de nouveaux résidents se demandent comment bâtir leur historique de crédit au Canada. Quelle est la première règle d'or ?\n— La première démarche consiste à obtenir une carte de crédit avec une limite modeste, et surtout de rembourser systématiquement la totalité du solde chaque mois avant la date d'échéance. Ne jamais régler seulement le paiement minimum, car cela génère des intérêts élevés et montre aux institutions bancaires une fragilité budgétaire.",
    questionText: "Quel conseil essentiel donne l'expert pour construire un bon dossier de crédit ?",
    options: [
      { id: "A", text: "Emprunter le montant maximal autorisé dès l'arrivée" },
      { id: "B", text: "Régler l'intégralité du solde chaque mois sans retard" },
      { id: "C", text: "Payer exclusivement en espèces pour éviter les traces" },
      { id: "D", text: "Changer de banque tous les six mois" }
    ],
    correctAnswer: "B",
    explanation: "Le conseiller recommande de « rembourser systématiquement la totalité du solde chaque mois avant la date d'échéance ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-21",
    number: 21,
    level: "B1",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Émission culturelle sur le Festival International de Jazz",
    script: "Le Festival de Jazz de Montréal a su conserver son âme populaire en maintenant plus des deux tiers de sa programmation accessible gratuitement en plein air. Alors que la plupart des grands festivals internationaux réservent leurs têtes d'affiche à des salles payantes fermées, cet événement démocratise la musique en rassemblant des centaines de milliers de spectateurs d'horizons variés au cœur du Quartier des spectacles.",
    questionText: "Quelle particularité distingue le Festival de Jazz de Montréal ?",
    options: [
      { id: "A", text: "Il est uniquement réservé aux musiciens canadiens" },
      { id: "B", text: "La majorité de ses concerts en extérieur sont entièrement gratuits" },
      { id: "C", text: "Il impose une tenue de soirée obligatoire aux festivaliers" },
      { id: "D", text: "Il ne dure qu'une seule journée par an" }
    ],
    correctAnswer: "B",
    explanation: "Le chroniqueur insiste sur le fait que « plus des deux tiers de sa programmation est accessible gratuitement en plein air ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-22",
    number: 22,
    level: "B1",
    accent: "Canadien (Québécois)",
    audioType: "dialogue_quotidien",
    context: "Échange lors d'un entretien d'embauche dans une entreprise de jeux vidéo",
    script: "— Votre profil de programmeur 3D est remarquable, mais notre studio accorde une importance capitale au travail d'équipe pluridisciplinaire. Comment réagissez-vous quand un graphiste critique la fluidité de votre code ?\n— Pour moi, ces retours sont une opportunité d'ajustement. Dans mon précédent projet, nous organisions des revues hebdomadaires conjointes. Cela nous évitait de développer des fonctionnalités déconnectées des impératifs artistiques et garantissait une meilleure cohérence au jeu final.",
    questionText: "Comment le candidat aborde-t-il les remarques formulées par ses collaborateurs ?",
    options: [
      { id: "A", text: "En refusant toute modification technique extérieure" },
      { id: "B", text: "En les considérant comme un dialogue constructif et bénéfique" },
      { id: "C", text: "En demandant l'arbitrage systématique de la direction" },
      { id: "D", text: "En travaillant de manière totalement isolée" }
    ],
    correctAnswer: "B",
    explanation: "Le candidat perçoit ces retours comme « une opportunité d'ajustement » renforçant la cohérence du projet.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-23",
    number: 23,
    level: "B1",
    accent: "Métropolitain (France)",
    audioType: "sondage_rue",
    context: "Avis citoyen sur le télétravail hybride",
    script: "— Deux jours au bureau et trois jours à la maison, c'est pour moi le compromis idéal. Les jours à distance, j'évite deux heures d'embouteillages sur le pont Champlain et je me concentre sur les dossiers de fond sans être interrompu. Et les jours en présentiel, j'en profite pour échanger avec mes collègues, lancer de nouveaux projets et maintenir une véritable dynamique humaine.",
    questionText: "Quel équilibre ce travailleur trouve-t-il dans la formule hybride ?",
    options: [
      { id: "A", text: "Il préfère travailler exclusivement le soir" },
      { id: "B", text: "Il combine concentration à domicile et convivialité au bureau" },
      { id: "C", text: "Il souhaite déménager dans une autre province" },
      { id: "D", text: "Il demande une réduction de ses heures de travail" }
    ],
    correctAnswer: "B",
    explanation: "Il apprécie la concentration et le gain de temps chez lui, tout en maintenant les échanges d'équipe au bureau.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-24",
    number: 24,
    level: "B1",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Chronique environnement sur la préservation du fleuve Saint-Laurent",
    script: "Des biologistes marins de Rimouski constatent une timide reconstitution des populations de bélugas dans l'estuaire du Saint-Laurent. Cette lueur d'espoir découle directement des mesures de limitation de la vitesse des navires marchands instaurées ces dernières années pour atténuer la pollution sonore sous-marine, qui perturbait gravement la communication et la chasse de ces cétacés protégés.",
    questionText: "Quelle mesure a permis d'améliorer la situation des bélugas ?",
    options: [
      { id: "A", text: "La construction de barrières artificielles en béton" },
      { id: "B", text: "La réduction de la vitesse des bateaux de commerce" },
      { id: "C", text: "L'interdiction totale de la pêche au saumon" },
      { id: "D", text: "Le nourrissage artificiel des cétacés par les scientifiques" }
    ],
    correctAnswer: "B",
    explanation: "L'amélioration provient des « mesures de limitation de la vitesse des navires marchands pour atténuer la pollution sonore ».",
    timeLimitSeconds: 20
  },

  // -------------------------------------------------------------
  // NIVEAU B2 (Questions 25 à 32) - 20s de réflexion [Palier NCLC 7]
  // -------------------------------------------------------------
  {
    id: "exam-co-25",
    number: 25,
    level: "B2",
    accent: "Canadien (Québécois)",
    audioType: "interview_expert",
    context: "Débat économique sur l'intelligence artificielle appliquée à la santé",
    script: "— Docteur Lemaire, l'implantation d'algorithmes prédictifs dans les hôpitaux de Québec suscite autant d'enthousiasme que d'inquiétudes. Quels sont les véritables enjeux éthiques ?\n— L'enjeu central n'est pas le remplacement du praticien, mais la transparence du processus décisionnel. Si un modèle d'apprentissage profond suggère un diagnostic sans que le médecin puisse en retracer rigoureusement le raisonnement sous-jacent, nous courons le risque d'une automatisation aveugle. L'intelligence artificielle doit demeurer un outil d'aide à la décision soumis au jugement critique et à la responsabilité ultime du soignant.",
    questionText: "Quelle préoccupation majeure le médecin soulève-t-il vis-à-vis de l'IA en milieu hospitalier ?",
    options: [
      { id: "A", text: "Le coût exorbitant des ordinateurs pour les petites cliniques" },
      { id: "B", text: "L'opacité du raisonnement des algorithmes et le risque de dépendance acritique" },
      { id: "C", text: "Le refus catégorique des patients d'être soignés par des technologies modernes" },
      { id: "D", text: "L'impossibilité technique de stocker les dossiers médicaux numériques" }
    ],
    correctAnswer: "B",
    explanation: "Le docteur insiste sur l'opacité (manque de transparence) et le danger d'une automatisation sans contrôle critique du médecin.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-26",
    number: 26,
    level: "B2",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Analyse sociologique de l'étalement urbain autour de Toronto et Montréal",
    script: "Le mirage de la maison unifamiliale avec cour arrière en grande périphérie se heurte désormais à la réalité des coûts cachés. Les ménages qui s'éloignent des pôles urbains pour trouver des logements abordables découvrent que la facture combinée du transport, de l'entretien de deux véhicules indispensables et du temps perdu dans les embouteillages annule rapidement l'avantage initial sur le prix d'achat. L'urbanisme durable préconise plutôt la densification intelligente des quartiers centraux dotés de transports structurants.",
    questionText: "Quelle est la conclusion économique de cette étude sur la vie en banlieue éloignée ?",
    options: [
      { id: "A", text: "Elle permet toujours d'économiser d'importantes sommes d'argent" },
      { id: "B", text: "Les dépenses annexes liées aux déplacements effacent les économies sur le logement" },
      { id: "C", text: "Elle favorise une plus grande utilisation des transports en commun" },
      { id: "D", text: "Elle élimine totalement le besoin d'acheter une automobile" }
    ],
    correctAnswer: "B",
    explanation: "L'analyse démontre que les frais de transport et de véhicules annulent l'avantage du prix initial du logement.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-27",
    number: 27,
    level: "B2",
    accent: "Métropolitain (France)",
    audioType: "interview_expert",
    context: "Entretien sur la transition énergétique et les énergies renouvelables",
    script: "— L'hydroélectricité constitue l'épine dorsale de la production québécoise, mais est-elle suffisante pour alimenter la future flotte de véhicules électriques et la décarbonation industrielle ?\n— Pas à long terme sans une diversification accélérée. Nous devons impérativement combiner la puissance de nos barrages avec l'éolien et le solaire décentralisé, mais surtout avec une politique rigoureuse d'efficacité énergétique. La transition ne consiste pas uniquement à produire plus d'électrons verts, elle exige une refonte de notre sobriété de consommation globale.",
    questionText: "Quel pilier indispensable l'expert associe-t-il à la réussite de la transition énergétique ?",
    options: [
      { id: "A", text: "L'abandon complet des barrages hydroélectriques" },
      { id: "B", text: "Une discipline rigoureuse de réduction et de sobriété dans la consommation" },
      { id: "C", text: "L'importation massive d'électricité d'origine fossile" },
      { id: "D", text: "L'interdiction de tout nouveau projet éolien en région" }
    ],
    correctAnswer: "B",
    explanation: "L'expert affirme que la transition exige « une refonte de notre sobriété de consommation globale » et pas seulement produire plus.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-28",
    number: 28,
    level: "B2",
    accent: "Canadien (Québécois)",
    audioType: "sondage_rue",
    context: "Micro-trottoir citoyen sur la semaine de quatre jours en entreprise",
    script: "— Notre firme comptable a expérimenté la semaine de quatre jours payée trente-cinq heures sur six mois. Le constat est sans appel : le taux de roulement du personnel s'est effondré et la productivité par heure travaillée a bondi de douze pour cent. Les employés arrivent le lundi reposés et motivés. La clé a été d'éliminer les réunions superflues et de rationaliser les communications internes plutôt que de courir contre la montre.",
    questionText: "Quel changement interne a rendu viable la semaine de quatre jours selon cet employeur ?",
    options: [
      { id: "A", text: "La baisse des salaires proportionnelle aux jours non travaillés" },
      { id: "B", text: "La suppression des réunions inutiles et l'optimisation des échanges" },
      { id: "C", text: "L'obligation de travailler pendant le week-end à domicile" },
      { id: "D", text: "L'embauche d'intérimaires non formés" }
    ],
    correctAnswer: "B",
    explanation: "Le succès repose sur l'élimination des réunions superflues et la rationalisation des communications internes.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-29",
    number: 29,
    level: "B2",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Dossier sur la sécurité alimentaire dans le Grand Nord canadien",
    script: "Dans les communautés inuites du Nunavik, le prix des aliments de base atteint parfois le quadruple des tarifs observés dans le sud de la province en raison de la dépendance quasi totale au fret aérien. Pour contrer cette précarité chronique, plusieurs villages déploient des serres hydroponiques alimentées par énergie solaire et géothermie. Ce projet communautaire garantit un apport continu en légumes frais tout en réhabilitant des savoirs d'autonomie locale.",
    questionText: "Quelle solution novatrice les communautés nordiques mettent-elles en œuvre ?",
    options: [
      { id: "A", text: "Le transport maritime par brise-glaces en plein hiver" },
      { id: "B", text: "L'implantation de serres hydroponiques alimentées par des énergies vertes" },
      { id: "C", text: "Le rationnement strict imposé par les autorités fédérales" },
      { id: "D", text: "L'abandon des cultures au profit de produits surgelés importés" }
    ],
    correctAnswer: "B",
    explanation: "La solution innovante réside dans le déploiement de serres hydroponiques à énergie solaire et géothermique.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-30",
    number: 30,
    level: "B2",
    accent: "International / Afrique Francophone",
    audioType: "interview_expert",
    context: "Entrevue sur la valorisation des compétences des professionnels diplômés à l'étranger",
    script: "— Pourquoi tant d'ingénieurs et de soignants formés hors du Canada peinent-ils encore à exercer leur profession d'origine ?\n— Les ordres professionnels ont longtemps maintenu des critères de reconnaissance corporatistes très rigides, axés sur l'équivalence pointilleuse des cursus plutôt que sur la validation des compétences réelles sur le terrain. Heureusement, nous assistons à une transition vers des stages cliniques d'adaptation et des examens de compétences pratiques qui réduisent considérablement les délais de mise à niveau.",
    questionText: "Quel changement d'approche commence à faciliter l'intégration de ces professionnels ?",
    options: [
      { id: "A", text: "L'obligation de recommencer toutes leurs études depuis le début" },
      { id: "B", text: "L'évaluation de leurs compétences pratiques sur le terrain plutôt que des équivalences théoriques" },
      { id: "C", text: "La suppression définitive de tous les ordres professionnels au Canada" },
      { id: "D", text: "L'interdiction pour les diplômés étrangers de postuler dans le secteur public" }
    ],
    correctAnswer: "B",
    explanation: "L'expert note le passage vers des stages d'adaptation et l'évaluation des compétences pratiques réelles.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-31",
    number: 31,
    level: "B2",
    accent: "Canadien (Québécois)",
    audioType: "dialogue_quotidien",
    context: "Débat lors d'un conseil d'arrondissement à Montréal",
    script: "— Mesdames et messieurs, certains commerçants craignent que la piétonnisation de l'avenue Mont-Royal durant la saison estivale ne nuise à leur chiffre d'affaires en chassant les automobilistes.\n— Toutes les données statistiques des trois dernières saisons démontrent exactement le contraire ! La hausse de la fréquentation piétonne et le temps passé sur place par les familles génèrent une augmentation moyenne de vingt-cinq pour cent des ventes pour les commerces de détail et les terrasses de restaurants. L'espace public apaisé crée de la valeur économique.",
    questionText: "Quel constat économique est avancé pour défendre la piétonnisation ?",
    options: [
      { id: "A", text: "Une baisse d'impôts municipaux accordée aux boutiques" },
      { id: "B", text: "Une hausse marquée des ventes grâce à l'afflux et au séjour prolongé des piétons" },
      { id: "C", text: "La construction de parkings souterrains payants" },
      { id: "D", text: "La fermeture définitive des restaurants bruyants" }
    ],
    correctAnswer: "B",
    explanation: "L'intervenant s'appuie sur la hausse de 25% des ventes causée par la présence et le temps passé par les piétons.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-co-32",
    number: 32,
    level: "B2",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Chronique sur la protection des données personnelles à l'ère du numérique",
    script: "La nouvelle législation québécoise sur la protection des renseignements personnels impose des amendes colossales aux entreprises négligentes. Désormais, le consentement implicite ou dissimulé dans des dizaines de pages de conditions d'utilisation illisibles est juridiquement caduc. L'utilisateur doit pouvoir consentir de manière libre, éclairée et granulaire à chaque usage spécifique de ses données, et dispose d'un droit effectif à l'effacement numérique.",
    questionText: "Quelle transformation majeure la loi impose-t-elle aux entreprises numériques ?",
    options: [
      { id: "A", text: "La gratuité obligatoire de tous les logiciels informatiques" },
      { id: "B", text: "L'obligation d'obtenir un consentement clair, granulaire et distinct pour chaque traitement" },
      { id: "C", text: "L'interdiction totale de collecter des courriels professionnels" },
      { id: "D", text: "Le transfert de tous les serveurs informatiques à l'étranger" }
    ],
    correctAnswer: "B",
    explanation: "La loi rend caduc le consentement implicite et exige un accord libre, éclairé et granulaire pour chaque finalité.",
    timeLimitSeconds: 20
  },

  // -------------------------------------------------------------
  // NIVEAU C1 (Questions 33 à 36) - 25s de réflexion
  // -------------------------------------------------------------
  {
    id: "exam-co-33",
    number: 33,
    level: "C1",
    accent: "Canadien (Québécois)",
    audioType: "interview_expert",
    context: "Conférence académique à l'Université de Montréal sur la sociologie du travail",
    script: "L'avènement du travail algorithmique et des plateformes de travail à la demande ne traduit pas simplement une précarisation matérielle, mais une mutation anthropologique du rapport à la subordination salariale. En troquant la figure visible du supérieur hiérarchique contre des indicateurs d'efficacité quantifiés et des pénalités automatisées, ces dispositifs engendrent chez le travailleur une intériorisation insidieuse de la contrainte, vécue paradoxalement sous les oripeaux trompeurs de l'autonomie et de la flexibilité temporelle.",
    questionText: "Quel paradoxe psychologique l'universitaire met-elle en exergue ?",
    options: [
      { id: "A", text: "Le travailleur bénéficie d'une liberté totale sans aucune contrepartie financière" },
      { id: "B", text: "L'illusion d'une indépendance masque en réalité une intériorisation accrue du contrôle" },
      { id: "C", text: "Les algorithmes favorisent la solidarité syndicale au détriment de l'individualisme" },
      { id: "D", text: "La disparition du travail intellectuel au profit des tâches manuelles non qualifiées" }
    ],
    correctAnswer: "B",
    explanation: "L'intervenante souligne que le travailleur intériorise la contrainte algorithmique tout en croyant jouir d'une autonomie.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-co-34",
    number: 34,
    level: "C1",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Débat sur les politiques linguistiques et l'évolution du français au Canada",
    script: "L'enjeu de la pérennité du français en milieu minoritaire pan-canadien ne saurait être circonscrit à une querelle de chiffres démographiques. Si l'accès à des écoles francophones demeure la pierre angulaire de la transmission, c'est dans la vitalité de l'écosystème culturel numérique et l'attractivité des espaces de socialisation informels que se joue l'adhésion des jeunes générations. Faute d'une offre culturelle moderne capable de rivaliser avec l'hégémonie des contenus anglophones sur les plateformes de diffusion, la langue risque de se confiner à un statut d'outil administratif désincarné.",
    questionText: "Selon l'éditorialiste, quelle condition est indispensable pour préserver la langue chez les jeunes ?",
    options: [
      { id: "A", text: "Interdire formellement l'accès aux réseaux sociaux anglophones" },
      { id: "B", text: "Proposer un univers culturel et numérique dynamique qui dépasse le cadre scolaire" },
      { id: "C", text: "Limiter l'apprentissage du français aux seuls enfants de parents francophones" },
      { id: "D", text: "Remplacer l'enseignement en classe par des logiciels automatisés" }
    ],
    correctAnswer: "B",
    explanation: "L'analyse montre que sans vitalité culturelle numérique et espaces informels attrayants, l'école ne suffit pas.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-co-35",
    number: 35,
    level: "C1",
    accent: "Métropolitain (France)",
    audioType: "interview_expert",
    context: "Entrevue avec un économiste sur la transition industrielle et la réindustrialisation verte",
    script: "Prôner une réindustrialisation verte sans questionner les chaînes d'approvisionnement en métaux stratégiques relève d'une candeur géopolitique inquiétante. Le déploiement des batteries de traction et des réseaux d'énergie éolienne déplace notre dépendance séculaire aux hydrocarbures vers des minéraux critiques dont le raffinage est concentré entre les mains de quelques puissances monopolistiques. L'autonomie stratégique du Canada dépendra de sa capacité à structurer une filière d'extraction responsable couplée à une circularité intégrale du recyclage.",
    questionText: "Quelle mise en garde l'économiste formule-t-il vis-à-vis de l'industrie décarbonée ?",
    options: [
      { id: "A", text: "Elle risque d'échanger une dépendance fossile contre une nouvelle dépendance minière monopolistique" },
      { id: "B", text: "Elle coûte systématiquement plus cher que l'usage perpétuel du charbon et du pétrole" },
      { id: "C", text: "Elle détruit l'ensemble des emplois industriels sans en créer de nouveaux" },
      { id: "D", text: "Elle est techniquement inapplicable dans les climats froids comme le Canada" }
    ],
    correctAnswer: "A",
    explanation: "Il prévient que la transition déplace la dépendance des hydrocarbures vers des minéraux critiques contrôlés par des monopoles.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-co-36",
    number: 36,
    level: "C1",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Analyse des transformations du paysage médiatique et de l'information publique",
    script: "La prolifération des algorithmes de recommandation comportementale a insidieusement substitué la quête de l'attention immédiate à l'exigence de vérification journalistique. Dans cette économie de l'indignation marchande, les faits nuancés s'effacent au profit de récits polarisants conçus pour maximiser l'engagement émotif. Dès lors, le soutien aux médias de service public ne relève plus d'une simple ligne budgétaire corporative, mais d'une mesure de salubrité démocratique face à la fragmentation du consensus civique.",
    questionText: "Quel rôle fondamental l'intervenant assigne-t-il aux médias publics face aux réseaux sociaux ?",
    options: [
      { id: "A", text: "Garantir un socle démocratique partagé contre la dérive de la polarisation algorithmique" },
      { id: "B", text: "Fermer les chaînes de télévision traditionnelles pour créer des blogs rémunérés" },
      { id: "C", text: "Diffuser des contenus courts et sensationnalistes pour concurrencer les créateurs de contenu" },
      { id: "D", text: "Augmenter les espaces publicitaires pour atteindre l'autofinancement intégral" }
    ],
    correctAnswer: "A",
    explanation: "L'intervenant qualifie les médias publics de mesure de « salubrité démocratique » pour préserver le consensus civique.",
    timeLimitSeconds: 25
  },

  // -------------------------------------------------------------
  // NIVEAU C2 (Questions 37 à 39) - 25s de réflexion
  // -------------------------------------------------------------
  {
    id: "exam-co-37",
    number: 37,
    level: "C2",
    accent: "Canadien (Québécois)",
    audioType: "interview_expert",
    context: "Colloque philosophique sur l'accélération sociale et la modernité liquide",
    script: "L'injonction contemporaine à l'agilité permanente et à la réactivité instantanée consacre ce qu'Hartmut Rosa théorise sous le concept d'aliénation temporelle. En compressant le présent sous le flux ininterrompu des sollicitations numériques, l'individu moderne se trouve dépouillé de cette épaisseur méditative où s'enracine la mémoire collective. Nous n'habitons plus le temps comme un continuum signifiant, mais nous nous contentons de gérer une succession frénétique d'urgences éphémères qui consument l'existence sans jamais la rassasier.",
    questionText: "Quelle critique fondamentale de l'immédiateté numérique l'auteur développe-t-il ?",
    options: [
      { id: "A", text: "Elle accroît le rendement des entreprises sans améliorer le bien-être matériel" },
      { id: "B", text: "Elle dissout la continuité du sens et prive l'existence de sa profondeur réflexive" },
      { id: "C", text: "Elle ralentit excessivement les échanges culturels internationaux" },
      { id: "D", text: "Elle incite les individus à abandonner tout engagement professionnel" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur dénonce la disparition de « l'épaisseur méditative » et le remplacement de la continuité du sens par des urgences creuses.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-co-38",
    number: 38,
    level: "C2",
    accent: "Canadien (Québécois)",
    audioType: "emission_radio",
    context: "Chronique littéraire sur l'héritage de l'essai québécois et la dissidence intellectuelle",
    script: "Relire les essayistes québécois de la Révolution tranquille à l'aune de nos contemporaines timidités intellectuelles offre un saisissant contraste. Là où la pensée d'un Hubert Aquin ou d'un Gaston Miron s'élaborait dans une incandescence stylistique assumant le vertige de la contradiction, le discours actuel cède trop souvent aux canons lénifiants du consensus gestionnaire. C'est précisément cette audace de concevoir la langue non comme un réceptacle passif d'évidences, mais comme un laboratoire d'émancipation poétique et politique, qui fait cruellement défaut à notre époque.",
    questionText: "Quel reproche le critique adresse-t-il à la production intellectuelle contemporaine comparée aux maîtres du passé ?",
    options: [
      { id: "A", text: "Son utilisation excessive d'un vocabulaire archaïque et hermétique" },
      { id: "B", text: "Son affadissement consensuel et sa renonciation au courage stylistique et polémique" },
      { id: "C", text: "Son rejet irréfléchi de toute tradition poétique nord-américaine" },
      { id: "D", text: "Son refus catégorique de s'exprimer dans les médias grand public" }
    ],
    correctAnswer: "B",
    explanation: "Le critique déplore le repli sur un « consensus gestionnaire » lénifiant face à l'incandescence et l'audace stylistique du passé.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-co-39",
    number: 39,
    level: "C2",
    accent: "Métropolitain (France)",
    audioType: "interview_expert",
    context: "Séminaire d'épistémologie sur la reproductibilité scientifique et les dérives bibliométriques",
    script: "La fétichisation des métriques d'impact et la tyrannie du « publier ou périr » ont subrepticement perverti l'éthos de la découverte scientifique. En incitant les chercheurs à saucissonner leurs résultats pour multiplier les articles au détriment d'enquêtes longitudinales fouillées, l'académie a favorisé une crise sans précédent de la reproductibilité des protocoles expérimentaux. Restaurer la probité de la recherche commande d'affranchir l'évaluation des pairs des logiques quantitatives marchandes pour réhabiliter la lenteur, l'esprit d'aventure intellectuelle et l'humilité méthodologique du doute fécond.",
    questionText: "Quel levier fondamental permettrait d'enrayer la crise de confiance dans la recherche selon l'épistémologue ?",
    options: [
      { id: "A", text: "Augmenter drastiquement le nombre de revues scientifiques payantes" },
      { id: "B", text: "Subordonner tous les budgets de recherche aux intérêts immédiats des multinationales" },
      { id: "C", text: "Remplacer l'obsession quantitative par la lenteur réflexive et l'évaluation qualitative" },
      { id: "D", text: "Confier la rédaction intégrale des articles scientifiques à des intelligences artificielles" }
    ],
    correctAnswer: "C",
    explanation: "L'épistémologue préconise d'affranchir l'évaluation des logiques quantitatives et de réhabiliter la lenteur et le doute fécond.",
    timeLimitSeconds: 25
  }
];

export const OFFICIAL_EXAM_CO_QUESTIONS: COQuestion[] = RAW_OFFICIAL_EXAM_CO_QUESTIONS.map((q) => {
  if (q.number >= 1 && q.number <= 4) {
    return buildImageCOQuestion({
      id: q.id,
      seriesNum: 99,
      qNum: q.number as 1 | 2 | 3 | 4,
      themeLabel: "Session Officielle TCF Canada",
      sceneKeyOverride: OFFICIAL_EXAM_SCENE_LIST[q.number - 1],
      variantIdxOverride: 2,
      accent: q.accent,
      timeLimitSeconds: 15,
    });
  }
  const varied = distributeAndVaryOptions(q.options, q.correctAnswer, q.number, 99);
  return { ...q, options: varied.options, correctAnswer: varied.correctAnswer };
});

const RAW_OFFICIAL_EXAM_CE_QUESTIONS: CEQuestion[] = [
  // A1 (Q1-Q6)
  {
    id: "exam-ce-1",
    number: 1,
    level: "A1",
    category: "annonce",
    textSnippet: "BIBLIOTHÈQUE MUNICIPALE DE QUÉBEC\nHoraires d'été : du lundi au vendredi de 9h à 18h. Fermé le samedi et le dimanche.\nPrêt de livres et accès Internet sans fil gratuits pour tous les résidents sur présentation d'une pièce d'identité.",
    questionText: "Quand la bibliothèque est-elle fermée ?",
    options: [
      { id: "A", text: "Le lundi matin" },
      { id: "B", text: "Le week-end (samedi et dimanche)" },
      { id: "C", text: "Le vendredi soir" },
      { id: "D", text: "Tous les après-midi" }
    ],
    correctAnswer: "B",
    explanation: "Le texte indique expressément : « Fermé le samedi et le dimanche »."
  },
  {
    id: "exam-ce-2",
    number: 2,
    level: "A1",
    category: "courriel",
    textSnippet: "De : direction@logement-montreal.ca\nÀ : locataires@immeuble.ca\nObjet : Entretien de l'ascenseur\nChers résidents,\nL'ascenseur principal sera arrêté pour inspection annuelle ce jeudi 12 mai entre 10h et 13h. Veuillez emprunter les escaliers de secours pendant cette intervention.\nMerci de votre compréhension.",
    questionText: "Que doivent faire les habitants pendant l'arrêt de l'ascenseur ?",
    options: [
      { id: "A", text: "Rester dans leur appartement" },
      { id: "B", text: "Utiliser les escaliers" },
      { id: "C", text: "Quitter l'immeuble pour la journée" },
      { id: "D", text: "Appeler les pompiers" }
    ],
    correctAnswer: "B",
    explanation: "Le courriel demande : « Veuillez emprunter les escaliers de secours pendant cette intervention »."
  },
  {
    id: "exam-ce-3",
    number: 3,
    level: "A1",
    category: "annonce",
    textSnippet: "OFFRE SPÉCIALE ÉTUDIANTS - GYM ÉNERGIE MONTRÉAL\nInscrivez-vous avant le 30 septembre et bénéficiez de 50% de réduction sur votre abonnement mensuel !\nAccès illimité à la salle de musculation, aux cours de yoga et à la piscine intérieure.\nPrésentez simplement votre carte étudiante valide à l'accueil.",
    questionText: "Quelle condition est exigée pour obtenir la réduction ?",
    options: [
      { id: "A", text: "Avoir plus de 40 ans" },
      { id: "B", text: "Montrer sa carte d'étudiant valide" },
      { id: "C", text: "Venir avec deux amis" },
      { id: "D", text: "Payer un an d'avance en liquide" }
    ],
    correctAnswer: "B",
    explanation: "L'affiche précise : « Présentez simplement votre carte étudiante valide à l'accueil »."
  },
  {
    id: "exam-ce-4",
    number: 4,
    level: "A1",
    category: "courriel",
    textSnippet: "Salut Thomas,\nN'oublie pas notre partie de soccer ce soir au parc Jeanne-Mance à 18h30. Pense à apporter un chandail rouge et un chandail blanc pour qu'on puisse former deux équipes facilement. À tout à l'heure !\n— Karim",
    questionText: "Qu'est-ce que Thomas doit apporter au parc ?",
    options: [
      { id: "A", text: "Un ballon et des gants" },
      { id: "B", text: "Deux chandails de couleurs différentes" },
      { id: "C", text: "De l'argent pour l'arbitre" },
      { id: "D", text: "Un repas pour toute l'équipe" }
    ],
    correctAnswer: "B",
    explanation: "Karim demande : « Pense à apporter un chandail rouge et un chandail blanc »."
  },
  {
    id: "exam-ce-5",
    number: 5,
    level: "A1",
    category: "annonce",
    textSnippet: "PHARMACIE DE GARDE JEAN COUTU\nOuverte 24h/24 tous les jours de l'année au 450 rue Sainte-Catherine Est.\nLivraison de médicaments à domicile disponible pour les personnes à mobilité réduite sur simple appel téléphonique au 514-555-0199.",
    questionText: "Quel service supplémentaire est proposé aux personnes à mobilité réduite ?",
    options: [
      { id: "A", text: "Des consultations médicales gratuites" },
      { id: "B", text: "La livraison de médicaments à domicile" },
      { id: "C", text: "Des réductions sur tous les cosmétiques" },
      { id: "D", text: "Le remboursement immédiat des soins" }
    ],
    correctAnswer: "B",
    explanation: "Le texte annonce : « Livraison de médicaments à domicile disponible pour les personnes à mobilité réduite »."
  },
  {
    id: "exam-ce-6",
    number: 6,
    level: "A1",
    category: "courriel",
    textSnippet: "Chère cliente,\nVotre commande n° 88421 est arrivée à notre point relais de Gatineau. Vous disposez de 10 jours pour venir la retirer muni de ce courriel et d'une pièce d'identité avec photo. Passé ce délai, le colis sera retourné à l'expéditeur.",
    questionText: "Combien de temps le colis reste-t-il disponible au point relais ?",
    options: [
      { id: "A", text: "3 jours" },
      { id: "B", text: "10 jours" },
      { id: "C", text: "1 mois" },
      { id: "D", text: "Indéfiniment" }
    ],
    correctAnswer: "B",
    explanation: "Le message indique : « Vous disposez de 10 jours pour venir la retirer »."
  },

  // A2 (Q7-Q15)
  {
    id: "exam-ce-7",
    number: 7,
    level: "A2",
    category: "article_presse",
    textSnippet: "La ville d'Ottawa annonce le déploiement de cinquante nouvelles bornes de recharge pour véhicules électriques dans les stationnements publics du centre-ville d'ici la fin de l'automne. Les bornes seront accessibles 24 heures sur 24 à tarif réduit la nuit.\n\nCette initiative s'inscrit dans le plan municipal de mobilité durable visant à encourager la transition des automobilistes vers les mobilités douces et à réduire durablement les émissions de gaz à effet de serre produites par le parc automobile urbain.",
    questionText: "Quel est l'objectif premier de cette initiative municipale ?",
    options: [
      { id: "A", text: "Faire payer le stationnement plus cher aux touristes" },
      { id: "B", text: "Encourager l'adoption de véhicules électriques moins polluants" },
      { id: "C", text: "Interdire totalement les voitures thermiques dès demain" },
      { id: "D", text: "Remplacer les lignes de bus existantes" }
    ],
    correctAnswer: "B",
    explanation: "Le texte mentionne : « encourager la transition vers les mobilités douces et à réduire les émissions »."
  },
  {
    id: "exam-ce-8",
    number: 8,
    level: "A2",
    category: "courriel",
    textSnippet: "Objet : Nouvelles mesures écologiques au bureau\n\nBonjour à toute l'équipe,\n\nDans le cadre de notre démarche collective d'éco-responsabilité, notre entreprise supprime dès lundi prochain tous les gobelets en plastique jetables dans l'ensemble des salles de pause et à la cafétéria. Chaque employé recevra demain matin à son poste une tasse réutilisable isotherme personnalisée à son nom, compatible avec les machines à café.\n\nMerci d'avance pour votre collaboration quotidienne à la réduction de nos déchets !\n— La Direction des Ressources Humaines",
    questionText: "Quelle mesure écologique entre en vigueur dans l'entreprise ?",
    options: [
      { id: "A", text: "La fermeture définitive des machines à café" },
      { id: "B", text: "L'arrêt des gobelets jetables au profit de tasses réutilisables" },
      { id: "C", text: "L'obligation d'apporter son propre café de chez soi" },
      { id: "D", text: "Une taxe sur chaque boisson consommée au bureau" }
    ],
    correctAnswer: "B",
    explanation: "L'entreprise supprime les gobelets en plastique et fournit une tasse réutilisable à chacun."
  },
  {
    id: "exam-ce-9",
    number: 9,
    level: "A2",
    category: "communique_officiel",
    textSnippet: "MINISTÈRE DE L'IMMIGRATION DU QUÉBEC (MIFI)\n\nAvis aux candidats à l'immigration : afin d'éviter tout retard dans le traitement de votre dossier, la mise à jour de vos coordonnées personnelles (adresse résidentielle, statut d'emploi, composition familiale ou numéro de téléphone) doit être effectuée directement en ligne dans un délai de trente jours via le portail officiel Arrima.\n\nNous vous rappelons qu'aucun frais n'est exigé pour cette modification administrative simple et qu'un accusé de réception électronique est délivré immédiatement.",
    questionText: "Combien coûte la mise à jour des coordonnées sur le portail Arrima ?",
    options: [
      { id: "A", text: "50 dollars canadiens" },
      { id: "B", text: "Elle est entièrement gratuite" },
      { id: "C", text: "Le tarif dépend du pays d'origine" },
      { id: "D", text: "Le montant est prélevé sur les impôts" }
    ],
    correctAnswer: "B",
    explanation: "Le communiqué précise clairement : « Aucun frais n'est exigé pour cette modification administrative »."
  },
  {
    id: "exam-ce-10",
    number: 10,
    level: "A2",
    category: "annonce",
    textSnippet: "FESTIVAL MONTRÉAL EN LUMIÈRE\n\nVenez découvrir le célèbre sentier de patinage aérien illuminé de la place des Festivals, ouvert tous les soirs jusqu'à 22h00 ! Il s'agit d'une activité entièrement gratuite et ouverte aux patineurs de tous les âges apportant leur équipement.\n\nPour les visiteurs qui ne possèdent pas d'équipement, un comptoir de location de patins est disponible sur place au tarif de 10 $ pour les adultes et 5 $ pour les enfants de moins de 12 ans. Le port du casque est fortement recommandé.",
    questionText: "Pour qui l'accès au sentier de patinage est-il gratuit ?",
    options: [
      { id: "A", text: "Seulement pour les enfants" },
      { id: "B", text: "Pour tous les visiteurs (l'accès est gratuit, seule la location de patins est payante)" },
      { id: "C", text: "Uniquement pour les résidents du quartier" },
      { id: "D", text: "Pour les personnes qui portent un casque" }
    ],
    correctAnswer: "B",
    explanation: "L'annonce indique : « Activité gratuite ouverte à tous les âges. Location de patins disponible sur place au tarif de... »."
  },
  {
    id: "exam-ce-11",
    number: 11,
    level: "A2",
    category: "article_presse",
    textSnippet: "Selon une vaste enquête publiée par Statistique Canada, plus de soixante pour cent des ménages québécois déclarent aujourd'hui composter régulièrement leurs résidus de cuisine et déchets de jardin. Ce geste civique s'est largement généralisé au cours des cinq dernières années dans les zones urbaines comme en banlieue.\n\nLa distribution des bacs bruns municipaux a notamment permis de détourner des centaines de milliers de tonnes de matières organiques putrescibles des sites d'enfouissement, réduisant ainsi sensiblement la production de méthane.",
    questionText: "Quel impact positif a eu la distribution des bacs bruns ?",
    options: [
      { id: "A", text: "L'augmentation des factures d'eau des particuliers" },
      { id: "B", text: "La baisse des déchets envoyés vers les sites d'enfouissement" },
      { id: "C", text: "La suppression du ramassage des ordures ménagères" },
      { id: "D", text: "L'obligation d'acheter des sacs plastiques spéciaux" }
    ],
    correctAnswer: "B",
    explanation: "Le texte note que cela a « permis de détourner des centaines de milliers de tonnes de matières des sites d'enfouissement »."
  },
  {
    id: "exam-ce-12",
    number: 12,
    level: "A2",
    category: "courriel",
    textSnippet: "Objet : Avis de fermeture exceptionnelle — Intempéries\n\nChers parents d'élèves,\n\nEn raison des prévisions de verglas sévère annoncées par Environnement Canada pour demain matin entre 5h00 et 11h00, toutes les écoles primaires ainsi que les services de garde de la commission scolaire fermeront exceptionnellement leurs portes ce mardi afin d'assurer la sécurité des déplacements.\n\nLes enseignants déposeront dès 9h00 des activités pédagogiques optionnelles sur la plateforme numérique pour maintenir le lien scolaire à domicile.\n— La Direction scolaire",
    questionText: "Pourquoi les établissements scolaires n'ouvriront-ils pas demain ?",
    options: [
      { id: "A", text: "Pour cause de grève des transports" },
      { id: "B", text: "En raison d'un épisode météorologique de verglas" },
      { id: "C", text: "Pour une journée de formation pédagogique des enseignants" },
      { id: "D", text: "Pour célébrer le début des vacances de printemps" }
    ],
    correctAnswer: "B",
    explanation: "Le courriel explique que la fermeture est due « aux prévisions de verglas sévère »."
  },
  {
    id: "exam-ce-13",
    number: 13,
    level: "A2",
    category: "annonce",
    textSnippet: "PROGRAMME DE JUMELAGE INTERGÉNÉRATIONNEL À SHERBROOKE\n\nVous êtes étudiant universitaire et cherchez un logement calme, lumineux et abordable près du campus ? Vous êtes une personne aînée autonome disposant d'une chambre libre et appréciez une présence rassurante le soir à la maison ?\n\nNotre association organise des colocations solidaires encadrées par un contrat clair : l'étudiant offre quelques heures d'aide hebdomadaire (courses, cuisine ou accompagnement informatique) en échange d'un loyer mensuel très modique.",
    questionText: "Quel est le principe de cette colocation intergénérationnelle ?",
    options: [
      { id: "A", text: "L'étudiant effectue des soins médicaux professionnels pour l'aîné" },
      { id: "B", text: "L'étudiant apporte une aide quotidienne contre un loyer réduit" },
      { id: "C", text: "L'aîné finance l'intégralité des études universitaires du jeune" },
      { id: "D", text: "La maison est vendue à l'étudiant après un an" }
    ],
    correctAnswer: "B",
    explanation: "Le texte précise que « l'étudiant offre quelques heures d'aide hebdomadaire en échange d'un loyer très modique »."
  },
  {
    id: "exam-ce-14",
    number: 14,
    level: "A2",
    category: "article_presse",
    textSnippet: "Le célèbre marché Jean-Talon célèbre son quatre-vingt-dixième anniversaire cette fin de semaine dans une ambiance festive ouverte à toute la famille. Pour marquer cet événement historique au cœur de la Petite Italie, les maraîchers proposeront gratuitement des dégustations de produits du terroir québécois tout au long de l'allée centrale.\n\nDes ateliers culinaires ludiques pour enfants ainsi que des visites guidées historiques retraçant l'évolution du marché depuis sa création en 1933 rythmeront ces deux journées.",
    questionText: "Quel événement est fêté au marché Jean-Talon ?",
    options: [
      { id: "A", text: "L'inauguration d'un nouveau parking" },
      { id: "B", text: "Son 90e anniversaire avec des activités festives" },
      { id: "C", text: "Sa fermeture temporaire pour travaux de rénovation" },
      { id: "D", text: "L'arrivée exclusive de produits importés d'Europe" }
    ],
    correctAnswer: "B",
    explanation: "L'article annonce la célébration du « quatre-vingt-dixième anniversaire cette fin de semaine »."
  },
  {
    id: "exam-ce-15",
    number: 15,
    level: "A2",
    category: "communique_officiel",
    textSnippet: "SOCIÉTÉ DE L'ASSURANCE AUTOMOBILE DU QUÉBEC (SAAQ)\n\nRappel réglementaire important à l'approche de l'hiver : le remplacement des pneus d'été par des pneus d'hiver certifiés portant le pictogramme officiel d'un flocon dans une montagne est strictement obligatoire sur l'ensemble du réseau routier québécois à partir du 1er décembre jusqu'au 15 mars inclusivement.\n\nCette règle s'applique à tous les véhicules de promenade immatriculés au Québec, et tout contrevenant s'expose à une amende pouvant atteindre 300 $.",
    questionText: "Quelle règle routière est rappelée par la SAAQ ?",
    options: [
      { id: "A", text: "La vitesse maximale sur autoroute est abaissée à 80 km/h" },
      { id: "B", text: "Les pneus d'hiver certifiés sont obligatoires dès le 1er décembre" },
      { id: "C", text: "Le lavage des voitures est interdit pendant tout l'hiver" },
      { id: "D", text: "Le permis de conduire doit être renouvelé chaque année" }
    ],
    correctAnswer: "B",
    explanation: "Le communiqué rappelle l'obligation des « pneus d'hiver certifiés à partir du 1er décembre »."
  },

  // B1 (Q16-Q24)
  {
    id: "exam-ce-16",
    number: 16,
    level: "B1",
    category: "article_presse",
    textSnippet: "Dans de nombreux villages et régions périphériques du Québec, la fermeture progressive des succursales bancaires traditionnelles laisse les citoyens démunis face aux opérations courantes qui ne peuvent pas toutes s'effectuer en ligne. Ce recul des services de proximité frappe particulièrement les personnes âgées et les petits commerçants locaux qui ont besoin de déposer des espèces ou d'obtenir des conseils personnalisés.\n\nPour enrayer ce phénomène de désertification bancaire, un nombre grandissant de municipalités soutiennent activement l'implantation de coopératives de services de proximité en partenariat avec les caisses populaires. Gérées localement au sein de bureaux municipaux ou d'épiceries communautaires, ces structures permettent de maintenir des guichets automatiques sécurisés ainsi qu'un accompagnement financier humain, évitant aux résidents d'avoir à parcourir des dizaines de kilomètres en voiture.",
    questionText: "Quel problème ces coopératives de proximité visent-elles à résoudre ?",
    options: [
      { id: "A", text: "La concurrence déloyale entre banques internationales" },
      { id: "B", text: "La désertification bancaire qui affecte les habitants des zones rurales" },
      { id: "C", text: "L'interdiction des paiements électroniques par carte" },
      { id: "D", text: "L'obligation d'épargner en devises étrangères" }
    ],
    correctAnswer: "B",
    explanation: "Le texte aborde la perte d'agences bancaires dans les villages et la nécessité d'éviter de longs trajets aux résidents."
  },
  {
    id: "exam-ce-17",
    number: 17,
    level: "B1",
    category: "opinion",
    textSnippet: "Tribune libre : « Réinventer la pause-repas au travail »\n\nAu fil des dernières années, la généralisation du sandwich avalé à la hâte d'une main tout en répondant à ses courriels devant un écran lumineux s'est banalisée dans de nombreux bureaux. Présentée à tort comme un gage d'engagement et d'efficacité, cette habitude est en réalité le symptôme d'une culture du présentéisme déguisé qui nuit à la santé des équipes.\n\nPlusieurs études sérieuses en psychologie organisationnelle démontrent pourtant qu'une véritable déconnexion d'au moins quarante-cinq minutes partagée à table avec des collègues favorise la digestion, stimule la créativité intellectuelle l'après-midi et réduit substantiellement les risques de surmenage professionnel. Il est donc grand temps que les gestionnaires donnent l'exemple et réhabilitent ce moment convivial comme un véritable pilier de cohésion collective.",
    questionText: "Quelle thèse défend l'auteur de cette tribune ?",
    options: [
      { id: "A", text: "Manger devant son écran permet de gagner du temps de travail effectif" },
      { id: "B", text: "Prendre un vrai repas partagé renforce la santé mentale et l'esprit d'équipe" },
      { id: "C", text: "Les entreprises devraient supprimer la pause déjeuner pour finir plus tôt" },
      { id: "D", text: "Seuls les repas végétariens devraient être tolérés en entreprise" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur soutient qu'une vraie pause collective réduit le surmenage et renforce la cohésion."
  },
  {
    id: "exam-ce-18",
    number: 18,
    level: "B1",
    category: "article_presse",
    textSnippet: "Face à la saturation chronique des salles d'urgence dans les hôpitaux métropolitains et à la difficulté pour de nombreux citoyens d'obtenir un rendez-vous rapide avec un médecin de famille, les autorités sanitaires élargissent progressivement le champ de pratique des infirmières praticiennes spécialisées (IPS). Grâce à une formation universitaire avancée, ces professionnelles de santé assument désormais un rôle clinique élargi.\n\nElles peuvent dorénavant évaluer et diagnostiquer de nombreuses maladies chroniques courantes, prescrire certains examens d'imagerie médicale ou bilans sanguins et ajuster les traitements médicamenteux en première ligne. Cette réforme pragmatique a pour vocation principale de désengorger le système hospitalier en offrant aux patients une prise en charge rapide, humaine et compétente des cas bénins directement en clinique communautaire.",
    questionText: "Quel est l'objectif principal de l'élargissement du rôle des infirmières spécialisées ?",
    options: [
      { id: "A", text: "Remplacer entièrement les chirurgiens dans les hôpitaux" },
      { id: "B", text: "Alléger la pression sur les urgences en améliorant les soins de première ligne" },
      { id: "C", text: "Réduire les salaires du personnel médical dans tout le Québec" },
      { id: "D", text: "Fermer les cliniques médicales privées non rentables" }
    ],
    correctAnswer: "B",
    explanation: "La réforme vise à désengorger les urgences en permettant une prise en charge rapide des cas courants par les infirmières."
  },
  {
    id: "exam-ce-19",
    number: 19,
    level: "B1",
    category: "communique_officiel",
    textSnippet: "SERVICES QUÉBEC — PROGRAMME D'INTÉGRATION ET D'AIDE À L'EMPLOI\n\nS'intégrer professionnellement dans un nouveau pays représente un défi de taille, même lorsque l'on possède déjà une solide expérience dans son domaine. Afin de soutenir concrètement cette transition, tous les chercheurs d'emploi résidant au Québec depuis moins de cinq ans peuvent bénéficier gratuitement d'un bilan de compétences approfondi et d'un accompagnement personnalisé.\n\nConcrètement, ce service assuré par des conseillers d'orientation qualifiés comprend l'adaptation du curriculum vitæ selon les standards et codes implicites du marché canadien, des simulations réalistes d'entretiens d'embauche, ainsi que la mise en relation directe avec des employeurs régionaux actuellement en période de recrutement actif.",
    questionText: "Quels services concrets sont proposés aux participants du programme ?",
    options: [
      { id: "A", text: "Un prêt financier sans intérêt pour acheter une voiture" },
      { id: "B", text: "L'adaptation du CV, la préparation aux entretiens et le réseautage avec des recruteurs" },
      { id: "C", text: "Une bourse d'études pour s'inscrire dans une université américaine" },
      { id: "D", text: "L'obtention automatique d'un poste de fonctionnaire fédéral" }
    ],
    correctAnswer: "B",
    explanation: "Le texte énumère : révision du CV aux normes canadiennes, simulations d'entretiens et mise en relation directe."
  },
  {
    id: "exam-ce-20",
    number: 20,
    level: "B1",
    category: "article_presse",
    textSnippet: "Chaque année au Canada, des tonnes de textiles techniques et de vêtements professionnels usagés finissent dans les sites d'enfouissement alors que leurs fibres conservent souvent une grande robustesse. Pour contrer ce gaspillage industriel, l'essor de l'économie circulaire transforme progressivement les pratiques de l'industrie textile locale.\n\nÀ Montréal, plusieurs ateliers de surcyclage (upcycling) nouent désormais des partenariats avec des municipalités et des entreprises de transport pour récupérer leurs anciens uniformes ainsi que des chutes de tissus propres d'usines locales. Ces matériaux revalorisés servent à concevoir des sacs à dos imperméables et des accessoires écoresponsables. Ce modèle original démontre brillamment qu'il est possible de concilier rentabilité économique, création d'emplois locaux d'insertion et réduction drastique des déchets.",
    questionText: "Comment ces ateliers montréalais réduisent-ils l'empreinte environnementale du textile ?",
    options: [
      { id: "A", text: "En brûlant les vêtements usagés pour chauffer les bâtiments publics" },
      { id: "B", text: "En transformant les déchets textiles industriels en nouveaux produits durables" },
      { id: "C", text: "En délocalisant la production textile en Asie du Sud-Est" },
      { id: "D", text: "En interdisant la vente de vêtements neufs aux particuliers" }
    ],
    correctAnswer: "B",
    explanation: "Le surcyclage consiste à fabriquer de nouveaux produits utiles à partir de chutes et d'uniformes industriels destinés au rebut."
  },
  {
    id: "exam-ce-21",
    number: 21,
    level: "B1",
    category: "opinion",
    textSnippet: "Éditorial : « Préservons la nuit étoilée dans nos parcs nationaux »\n\nOn oublie trop souvent que l'obscurité nocturne constitue une ressource naturelle tout aussi vitale que l'eau pure ou l'air sain. Or, la prolifération anarchique de l'éclairage artificiel mal orienté dans les zones périurbaines ne trouble pas seulement le plaisir contemplatif des astronomes amateurs : ce halo permanent perturbe gravement les cycles migratoires de milliers d'oiseaux et désoriente la faune nocturne.\n\nPourtant, protéger le ciel ne signifie pas plonger nos villes dans le noir. L'exemple pionnier de la réserve internationale de ciel étoilé du Mont-Mégantic, au Québec, démontre brillamment qu'une adaptation ciblée des lampadaires publics — dirigés vers le sol avec une lumière ambrée — permet de concilier pleinement la sécurité urbaine des citoyens avec la protection de l'obscurité biologique.",
    questionText: "Quel équilibre la réserve de ciel étoilé du Mont-Mégantic a-t-elle réussi à instaurer ?",
    options: [
      { id: "A", text: "Éteindre totalement l'électricité dans toutes les habitations de la région" },
      { id: "B", text: "Assurer la sécurité des résidents tout en réduisant la pollution lumineuse nocive pour la faune" },
      { id: "C", text: "Transformer le parc national en aéroport international" },
      { id: "D", text: "Remplacer les étoiles par des projections lumineuses artificielles" }
    ],
    correctAnswer: "B",
    explanation: "Le texte souligne que l'adaptation de l'éclairage concilie « sécurité urbaine et protection de l'obscurité naturelle »."
  },
  {
    id: "exam-ce-22",
    number: 22,
    level: "B1",
    category: "article_presse",
    textSnippet: "Lors des orages estivaux de plus en plus intenses, les immenses toitures plates goudronnées des bâtiments publics contribuent massivement au ruissellement rapide qui sature les égouts municipaux. Une récente étude menée par des chercheurs de l'Université Laval met aujourd'hui en lumière les vertus techniques et éducatives insoupçonnées des toits végétalisés aménagés sur les écoles publiques.\n\nD'un point de vue hydraulique, ces couvertures végétales capturent et absorbent jusqu'à soixante-dix pour cent des eaux de pluie lors d'averses violentes, allégeant considérablement la pression sur les réseaux souterrains. De surcroît, loin d'être de simples toitures techniques, ces espaces verts suspendus servent de véritables laboratoires vivants permettant aux enseignants de sensibiliser concrètement les élèves à la biodiversité, à la pollinisation et au cycle des plantes dès le primaire.",
    questionText: "Quel double avantage les toits verts apportent-ils aux écoles selon l'étude ?",
    options: [
      { id: "A", text: "Remplacer les repas de la cantine et faire baisser les impôts" },
      { id: "B", text: "Gérer durablement les eaux de pluie et offrir un support pédagogique aux élèves" },
      { id: "C", text: "Créer des terrains de sport payants pour le grand public" },
      { id: "D", text: "Permettre l'atterrissage d'hélicoptères de secours" }
    ],
    correctAnswer: "B",
    explanation: "Les toits végétalisés retiennent l'eau de pluie et servent de laboratoires pédagogiques vivants pour les élèves."
  },
  {
    id: "exam-ce-23",
    number: 23,
    level: "B1",
    category: "communique_officiel",
    textSnippet: "MINISTÈRE DES TRANSPORTS DU CANADA — CONSIGNES DE SÉCURITÉ AÉRIENNE\n\nAfin d'accélérer le passage aux points de contrôle préembarquement et d'éviter la confiscation de vos effets personnels, veuillez préparer vos bagages à main conformément aux normes en vigueur. Tout liquide, gel, pâte ou aérosol transporté en cabine doit obligatoirement être contenu dans un récipient individuel d'une capacité maximale de 100 ml et placé dans un seul sac en plastique transparent refermable d'un litre maximum.\n\nDes exemptions humanitaires et sanitaires demeurent toutefois prévues : les médicaments d'ordonnance essentiels pour la durée du voyage ainsi que le lait et les aliments pour nourrissons échappent à cette restriction, à condition d'être déclarés aux agents de sûreté et accompagnés d'un justificatif si nécessaire.",
    questionText: "Quels produits échappent à la limite stricte des 100 millilitres en cabine ?",
    options: [
      { id: "A", text: "Toutes les boissons achetées avant le contrôle de sécurité" },
      { id: "B", text: "Les médicaments essentiels prescrits et la nourriture pour bébés avec justificatif" },
      { id: "C", text: "Les parfums de luxe et les bouteilles d'alcool artisanal" },
      { id: "D", text: "Les crèmes solaires de grande contenance" }
    ],
    correctAnswer: "B",
    explanation: "Le règlement indique clairement l'exemption pour les « médicaments d'ordonnance essentiels et les aliments pour nourrissons »."
  },
  {
    id: "exam-ce-24",
    number: 24,
    level: "B1",
    category: "article_presse",
    textSnippet: "Longtemps cantonné aux déplacements quotidiens domicile-travail en banlieue, le covoiturage longue distance connaît depuis deux ans une popularité grandissante sur les corridors reliant Montréal, Québec, Ottawa et Toronto. Grâce à des applications numériques sécurisées mettant en relation conducteurs vérifiés et passagers, des milliers d'étudiants et de professionnels partagent chaque semaine les frais d'essence et de péage tout en diminuant le nombre d'automobiles circulant à vide sur l'autoroute.\n\nSi la recherche d'une économie financière substantielle face à l'inflation des prix du carburant et des billets interurbains constitue le premier facteur explicatif de ce succès, les sondages montrent une autre motivation essentielle : la plupart des utilisateurs réguliers saluent avant tout l'atmosphère conviviale et les rencontres humaines inattendues qu'offrent ces trajets partagés.",
    questionText: "Quelles motivations principales expliquent le succès du covoiturage interurbain ?",
    options: [
      { id: "A", text: "L'obligation légale imposée par le code de la route" },
      { id: "B", text: "L'économie financière face au coût du carburant et l'aspect convivial du voyage" },
      { id: "C", text: "La gratuité totale des péages pour les voitures électriques" },
      { id: "D", text: "L'absence totale de trains entre ces métropoles" }
    ],
    correctAnswer: "B",
    explanation: "Le succès repose sur l'intérêt financier (partage des frais face à l'inflation) et la convivialité des trajets."
  },

  // B2 (Q25-Q32) [Palier NCLC 7]
  {
    id: "exam-ce-25",
    number: 25,
    level: "B2",
    category: "article_presse",
    textSnippet: "Confrontées à une saturation critique de leurs lignes aux heures d'affluence et à des déficits d'exploitation récurrents, plusieurs agences métropolitaines de transport collectif envisagent sérieusement de réformer leur grille tarifaire. Inspiré du modèle aéronautique ou de la gestion des ponts à péage, le projet de tarification dynamique suscite déjà un vif débat public dans les grandes villes canadiennes.\n\nDans son principe, ce mécanisme consisterait à majorer sensiblement le prix du titre de transport lors des plages horaires les plus achalandées, entre 7h30 et 9h00 le matin puis en fin d'après-midi, tout en offrant des rabais incitatifs en milieu de journée. L'objectif affiché par les planificateurs est d'inciter les étudiants et les cadres bénéficiant d'horaires flexibles à décaler volontairement leurs déplacements, étalant ainsi la fréquentation sans devoir investir des milliards dans de nouvelles rames de métro.\n\nToutefois, les associations de défense des usagers et les syndicats rappellent avec insistance les angles morts sociaux d'une telle réforme : les travailleurs précaires, le personnel hospitalier, les caissiers et les employés de première ligne n'ont aucune prise sur leurs horaires de travail et subiraient de plein fouet une hausse tarifaire punitive sans pouvoir modifier leurs heures de trajet.",
    questionText: "Quel écueil social majeur les associations d'usagers dénoncent-elles vis-à-vis de la tarification dynamique ?",
    options: [
      { id: "A", text: "Elle inciterait tous les citoyens à acheter une voiture privée" },
      { id: "B", text: "Elle pénaliserait injustement les travailleurs précaires qui ne choisissent pas leurs horaires" },
      { id: "C", text: "Elle obligerait les compagnies de transport à fermer les métros plus tôt" },
      { id: "D", text: "Elle rendrait les bus totalement gratuits pour les cadres supérieurs" }
    ],
    correctAnswer: "B",
    explanation: "Les associations soulignent que les travailleurs aux horaires imposés subiraient une hausse injuste sans pouvoir s'adapter.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-26",
    number: 26,
    level: "B2",
    category: "opinion",
    textSnippet: "Chronique économique : « L'illusion du consommateur tout-puissant »\n\nOn nous répète à l'envi dans les campagnes institutionnelles que le consommateur détient, grâce à sa carte bancaire, le levier ultime de la transition écologique. En choisissant des produits certifiés durables, en boycottant le suremballage et en calculant l'empreinte de son panier hebdomadaire, chaque citoyen aurait ainsi le pouvoir souverain d'orienter les marchés par la seule force de sa vertu individuelle.\n\nSi les gestes écocitoyens demeurent évidemment louables dans la sphère domestique, cette responsabilisation individuelle exclusive exonère commodément les décideurs publics et les grands conglomérats industriels de leurs devoirs structurels. Elle fait reposer sur les épaules du ménage moyen la responsabilité d'arbitrages complexes alors même que l'offre disponible en rayon reste largement dictée par des logiques de marge à bas coût.\n\nSoyons lucides : sans régulation légale contraignante sur les modes de production, sans interdiction ferme des emballages plastiques superflus et sans investissements publics massifs dans les réseaux ferroviaires et énergétiques décarbonés, exiger du simple citoyen qu'il résolve seul la crise climatique par ses choix de supermarché relève ni plus ni moins de la supercherie politique.",
    questionText: "Quelle critique centrale l'auteur adresse-t-il au discours sur le « consommateur responsable » ?",
    options: [
      { id: "A", text: "Il coûte trop cher aux caisses de l'État canadien" },
      { id: "B", text: "Il culpabilise le citoyen pour masquer l'inaction réglementaire des États et des industriels" },
      { id: "C", text: "Il empêche les supermarchés de vendre des produits frais locaux" },
      { id: "D", text: "Il interdit aux citoyens d'utiliser leur carte bancaire pour payer" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur dénonce une responsabilisation individuelle qui dédouane les gouvernements et les industriels de leurs obligations légales.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-27",
    number: 27,
    level: "B2",
    category: "article_presse",
    textSnippet: "Au cœur des quartiers centraux de Montréal, la prolifération rapide des plateformes numériques de location touristique de courte durée exacerbe une crise du logement sans précédent depuis vingt ans. Conçues à l'origine pour permettre à un particulier de louer une chambre libre durant ses propres congés, ces applications ont largement dévié de leur vocation initiale sous l'impulsion d'opérateurs immobiliers professionnels.\n\nEn retirant plusieurs milliers d'appartements complets du marché locatif résidentiel traditionnel pour les transformer en hôtels déguisés nettement plus lucratifs à la nuitée, ce modèle spéculatif assèche drastiquement l'offre disponible pour les familles, les étudiants et les travailleurs du quartier, tout en tirant inexorablement l'ensemble des loyers voisins vers le haut.\n\nFace à ce constat alarmant et à la colère croissante des comités de locataires, l'administration municipale durcit désormais ses règlements d'urbanisme. Les nouvelles dispositions limitent strictement ce type d'hébergement à la résidence principale dûment déclarée des hôtes et s'accompagnent d'équipes d'inspecteurs multipliant les contrôles inopinés assortis de lourdes sanctions financières contre les logements illégaux.",
    questionText: "Quelle conséquence directe de la location touristique sur le marché locatif est dénoncée ?",
    options: [
      { id: "A", text: "Une baisse générale du nombre de touristes dans la métropole" },
      { id: "B", text: "La raréfaction des logements pour les habitants permanents et l'envolée des loyers" },
      { id: "C", text: "La faillite immédiate de tous les hôtels historiques de la ville" },
      { id: "D", text: "L'obligation pour les propriétaires d'héberger gratuitement les nouveaux arrivants" }
    ],
    correctAnswer: "B",
    explanation: "Le texte montre que transformer des logements en meublés touristiques assèche l'offre et fait flamber les loyers des résidents.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-28",
    number: 28,
    level: "B2",
    category: "communique_officiel",
    textSnippet: "COMMISSION DES NORMES, DE L'ÉQUITÉ, DE LA SANTÉ ET DE LA SÉCURITÉ DU TRAVAIL (CNESST)\n\nAvis réglementaire relatif à la prévention et au traitement du harcèlement psychologique ou sexuel en milieu professionnel : en vertu des modifications récentes apportées à la Loi sur les normes du travail, la responsabilité de l'employeur ne se limite plus à réagir a posteriori lorsque survient un conflit ouvert.\n\nTout employeur a désormais l'obligation légale expresse de prendre les moyens raisonnables pour prévenir les conduites vexatoires, maintenir un milieu de travail exempt de toute forme de harcèlement et adopter une politique écrite claire, accessible et communiquée activement à l'ensemble du personnel, y compris aux personnes travaillant à distance.\n\nLorsqu'une plainte ou un signalement formel est déposé, l'organisation doit impérativement agir avec diligence, rapidité et stricte impartialité. Elle est tenue de diligenter une enquête interne confidentielle protégeant l'identité des témoins et d'appliquer sans délai les mesures correctives ou disciplinaires requises pour assurer la sécurité et la dignité des victimes.",
    questionText: "Quelle obligation légale incombe à l'employeur dès le dépôt d'un signalement de harcèlement ?",
    options: [
      { id: "A", text: "Licencier immédiatement les deux parties sans chercher à comprendre" },
      { id: "B", text: "Mener une enquête interne diligente, impartiale et confidentielle pour protéger la victime" },
      { id: "C", text: "Publier les noms des personnes impliquées sur le tableau d'affichage de l'entreprise" },
      { id: "D", text: "Attendre le renouvellement annuel des contrats pour intervenir" }
    ],
    correctAnswer: "B",
    explanation: "Le texte stipule que l'employeur « doit agir avec diligence et impartialité pour mener une enquête interne confidentielle ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-29",
    number: 29,
    level: "B2",
    category: "article_presse",
    textSnippet: "Alors que le travail hybride s'impose durablement dans le paysage économique nord-américain, l'intégration croissante de capteurs biométriques et d'outils numériques de surveillance algorithmique sur les postes de travail à distance soulève une vive inquiétude chez les juristes spécialisés en droit du travail et en protection des données personnelles.\n\nCommercialisés sous prétexte de prévenir les fraudes horaires et de mesurer objectivement la productivité individuelle, certains logiciels enregistrent l'activité des frappes de clavier, chronomètrent le temps passé sur chaque fenêtre active ou déclenchent l'enregistrement régulier de la webcam sans avertissement sonore. Aux yeux des observateurs syndicaux, ces technologies transfèrent vers le domicile familial une forme de contrôle panoptique bien plus intrusif que la supervision physique dans un bureau ouvert.\n\nPour les magistrats et défenseurs des libertés civiques, cette dérive porte gravement atteinte à l'inviolabilité de la vie privée des salariés dans leur propre espace domestique. Les experts plaident ainsi pour l'inscription législative d'un « droit effectif à la déconnexion » et pour un encadrement strict imposant la proportionnalité et la transparence totale de tout outil de contrôle patronal.",
    questionText: "Quel risque majeur les juristes associent-ils à la surveillance logicielle des télétravailleurs ?",
    options: [
      { id: "A", text: "Une augmentation de la facture d'électricité à la charge exclusive de l'employé" },
      { id: "B", text: "Une intrusion disproportionnée dans la sphère privée du salarié à son domicile" },
      { id: "C", text: "Une baisse de la vitesse de connexion Internet dans les quartiers résidentiels" },
      { id: "D", text: "L'impossibilité d'éteindre son ordinateur pendant les vacances scolaires" }
    ],
    correctAnswer: "B",
    explanation: "Les juristes soulignent que ces outils « attentent gravement à la vie privée des salariés dans leur propre domicile ».",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-30",
    number: 30,
    level: "B2",
    category: "opinion",
    textSnippet: "Tribune libre : « L'enseignement de l'histoire à l'épreuve de la réconciliation »\n\nChaque projet de refonte des programmes scolaires d'histoire suscite légitimement sa part de passions politiques et de controverses médiatiques. Certains commentateurs redoutent qu'un regard plus critique porté sur le passé colonial du pays ne finisse par démoraliser la jeunesse ou par affaiblir le sentiment d'appartenance nationale.\n\nPourtant, la révision approfondie des manuels scolaires au Canada ne constitue ni un exercice stérile de repentance ni une remise en cause dogmatique de notre fierté civique : elle représente tout simplement une exigence élémentaire de vérité et de rigueur scientifique indispensable à une réconciliation nationale crédible. En occultant pendant des décennies le drame humain des pensionnats pour enfants autochtones, l'interdiction des cérémonies culturelles et la dépossession territoriale systématique, l'historiographie officielle a privé plusieurs générations de citoyens d'une compréhension lucide des fractures sociales contemporaines.\n\nIntégrer pleinement la parole, les traités et la mémoire des Premières Nations, des Inuit et des Métis dans le récit historique commun n'est pas diviser la société, mais poser enfin les fondations justes d'un avenir véritablement partagé.",
    questionText: "Quelle justification l'auteur apporte-t-il à la réécriture des programmes d'histoire ?",
    options: [
      { id: "A", text: "Éliminer totalement l'enseignement de l'histoire européenne dans les écoles" },
      { id: "B", text: "Rétablir la vérité historique pour bâtir une réconciliation authentique et éclairée" },
      { id: "C", text: "Remplacer les professeurs d'histoire par des conférences virtuelles" },
      { id: "D", text: "Payer des indemnités financières directes à tous les élèves des écoles" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur affirme que reconnaître les pans occultés du passé est indispensable à une vérité lucide et à la réconciliation.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-31",
    number: 31,
    level: "B2",
    category: "article_presse",
    textSnippet: "Dans les terres fertiles de la vallée du Saint-Laurent, l'avenir de l'agriculture familiale ne se joue pas uniquement sur le terrain des aléas climatiques, mais de plus en plus sur celui de la spéculation foncière. Face à la flambée spectaculaire du prix de l'hectare cultivable — souvent racheté à prix d'or par des fonds d'investissement ou grignoté en périphérie urbaine —, les jeunes diplômés en agronomie non issus du sérail familial peinent énormément à réunir le capital nécessaire pour acquérir leur première ferme.\n\nAfin d'éviter que les exploitations agricoles ne se concentrent exclusivement entre les mains de méga-entreprises industrielles, une innovation juridique gagne du terrain au Québec : les fiducies d'utilité sociale agricoles. Alimentées par l'épargne solidaire citoyenne et des dons fonciers, ces structures à but non lucratif achètent des terres arables dans le but exprès de les soustraire définitivement au marché spéculatif.\n\nCes terres protégées sont ensuite louées par le biais de baux emphytéotiques à très long terme et à des prix accessibles à de jeunes maraîchers ou éleveurs biologiques s'engageant à pratiquer une agriculture durable, garantissant ainsi à la fois la vocation nourricière du territoire et le renouvellement concret de la relève agricole régionale.",
    questionText: "Comment ces fiducies foncières soutiennent-elles la jeune génération d'agriculteurs ?",
    options: [
      { id: "A", text: "En achetant les terres pour les louer à bas coût en les protégeant de la spéculation" },
      { id: "B", text: "En revendant les parcelles à des promoteurs immobiliers de banlieue" },
      { id: "C", text: "En obligeant les agriculteurs à exporter la totalité de leurs récoltes" },
      { id: "D", text: "En finançant l'achat de machines agricoles automatisées très polluantes" }
    ],
    correctAnswer: "A",
    explanation: "Les fiducies achètent les terres grâce à l'épargne collective et les louent à prix modéré aux jeunes agriculteurs.",
    timeLimitSeconds: 20
  },
  {
    id: "exam-ce-32",
    number: 32,
    level: "B2",
    category: "communique_officiel",
    textSnippet: "COMMISSION DU DROIT D'AUTEUR DU CANADA — DIRECTIVES À L'INTENTION DES ÉTABLISSEMENTS SCOLAIRES\n\nÀ l'ère du partage instantané de documents numérisés sur les plateformes pédagogiques, la frontière entre l'aide légitime aux étudiants et la reproduction illicite d'ouvrages protégés donne parfois lieu à des interprétations erronées au sein du corps enseignant. La Commission souhaite donc rappeler clairement l'équilibre instauré par la législation fédérale entre le droit des créateurs et l'accès au savoir.\n\nEn vertu des règles encadrant l'usage des œuvres littéraires, scientifiques et musicales à des fins éducatives, l'exception statutaire dite d'« utilisation équitable » autorise expressément la reproduction ou la mise en ligne restreinte d'un extrait modeste d'une œuvre protégée — n'excédant jamais dix pour cent de l'ouvrage total ou la longueur d'un chapitre unique — exclusivement pour des besoins directs d'enseignement en classe ou d'étude privée.\n\nEn revanche, toute numérisation intégrale d'un manuel, toute distribution sur un site accessible au grand public ou toute diffusion commerciale sans autorisation écrite préalable ni versement de redevance demeure strictement interdite et passible de poursuites civiles pour contrefaçon.",
    questionText: "Quelle condition délimite l'exception pédagogique du droit d'auteur ?",
    options: [
      { id: "A", text: "La gratuité totale de toutes les œuvres pour tous les citoyens sans limite" },
      { id: "B", text: "La reproduction limitée à un extrait court (maximum 10%) à des fins strictement éducatives" },
      { id: "C", text: "L'interdiction formelle de citer le nom de l'auteur original" },
      { id: "D", text: "L'obligation de payer une redevance préalable pour chaque page lue en classe" }
    ],
    correctAnswer: "B",
    explanation: "Le texte limite l'exception à un extrait modeste (maximum 10% ou un chapitre unique) à des fins d'étude privée ou d'enseignement.",
    timeLimitSeconds: 20
  },

  // C1 (Q33-Q36)
  {
    id: "exam-ce-33",
    number: 33,
    level: "C1",
    category: "extrait_essai",
    textSnippet: "Extrait d'un essai sociologique sur la démocratie délibérative :\n\n« L'engouement contemporain pour les outils d'analyse prédictive de l'opinion publique est fréquemment présenté par ses thuriféraires comme un progrès vers une gouvernance enfin rationnelle, débarrassée des passions partisanes et des lenteurs bureaucratiques. Selon cette promesse technocratique, mesurer en continu les requêtes des citoyens et modéliser leurs préférences statistiques permettrait d'ajuster l'action publique avec la précision d'un thermostat.\n\nPourtant, la substitution progressive des algorithmes prédictifs et des sondages instantanés aux délibérations parlementaires et citoyennes patientes trahit une véritable déchéance conceptuelle du politique. Là où la démocratie représentative et délibérative postulait la confrontation argumentée d'intérêts divergents au sein d'un espace public agonal, le solutionnisme technologique prétend calculer le bien commun par simple agrégation mathématique de préférences individuelles atomisées et recueillies à l'état brut.\n\nCe faisant, une telle vision ignore l'essence même du dialogue civique : elle oblitère la dimension proprement transformatrice du compromis politique. Dans une assemblée vivante, l'accord collectif n'est jamais la simple résultante arithmétique de volontés préexistantes et figées dans l'isolement d'un écran ; il est l'enfant fécond de la controverse respectueuse, qui déplace, instruit et métamorphose chacun des interlocuteurs au fil même de la discussion commune. »",
    questionText: "Quelle critique fondamentale l'auteur formule-t-il à l'égard du traitement technologique de la politique ?",
    options: [
      { id: "A", text: "Il coûte trop cher aux finances publiques par rapport aux élections papier traditionnelles" },
      { id: "B", text: "Il réduit la délibération transformatrice à un calcul mathématique d'intérêts individuels figés" },
      { id: "C", text: "Il interdit aux jeunes générations de participer aux consultations numériques" },
      { id: "D", text: "Il favorise les régimes autoritaires en bloquant l'accès à Internet" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur montre que le calcul algorithmique ignore la nature féconde du compromis né de la confrontation patiente des idées.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-ce-34",
    number: 34,
    level: "C1",
    category: "article_presse",
    textSnippet: "Analyse économique : « Les apories de la croissance verte »\n\nDepuis une quinzaine d'années, les bilans environnementaux publiés par plusieurs grandes puissances occidentales affichent une courbe rassurante : tandis que leur produit intérieur brut continue de progresser bon an mal an, leurs émissions intérieures de gaz à effet de serre et leur consommation domestique de matières premières tendent à stagner, voire à fléchir légèrement. Ce phénomène est aussitôt brandi comme la preuve empirique d'une « croissance verte » enfin découplée de l'épuisement planétaire.\n\nToutefois, à l'examen attentif des comptabilités environnementales internationales, l'hypothèse séduisante d'un découplage absolu entre croissance économique et ponction physique sur la biosphère se heurte à l'implacable verdict des flux mondiaux d'extraction. Si les économies postindustrielles orientées vers la finance, le conseil et les services numériques peuvent afficher une baisse apparente de leur intensité matérielle sur leur propre sol, ce bilan flatteur s'obtient en grande partie au prix d'une externalisation massive de leurs secteurs lourds, extractifs et manufacturiers vers les pays du Sud global.\n\nEn intégrant dans l'équation les émissions importées avec chaque téléphone, vêtement ou composant industriel manufacturé outre-mer, ce phénomène de délocalisation écologique révèle crûment que la dématérialisation tant proclamée n'est bien souvent qu'un trompe-l'œil comptable masquant un pillage environnemental simplement déporté hors de nos frontières.",
    questionText: "Selon cette analyse, pourquoi le découplage écologique des pays riches est-il en grande partie illusoire ?",
    options: [
      { id: "A", text: "Parce qu'il repose sur le transfert des activités polluantes et extractives vers d'autres nations" },
      { id: "B", text: "Parce que les énergies renouvelables consomment plus de pétrole que les centrales à charbon" },
      { id: "C", text: "Parce que les citoyens refusent catégoriquement d'acheter des voitures hybrides" },
      { id: "D", text: "Parce que les statistiques économiques internationales sont falsifiées par les banques centrales" }
    ],
    correctAnswer: "A",
    explanation: "L'auteur explique que la baisse apparente de pollution interne résulte de la délocalisation de l'empreinte matérielle vers les pays en développement.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-ce-35",
    number: 35,
    level: "C1",
    category: "opinion",
    textSnippet: "Tribune universitaire : « Pour une écologie de l'attention à l'université »\n\nLongtemps, le débat sur la numérisation des campus universitaires s'est résumé à une question d'équipement matériel et d'équité d'accès aux bases de données documentaires. Équipés d'ordinateurs portables légers et de réseaux sans fil à très haut débit, les étudiants jouissent aujourd'hui d'un confort de prise de notes et de vérification bibliographique dont n'auraient pu rêver les générations précédentes.\n\nPourtant, les professeurs les plus attentifs constatent désormais l'envers cognitif de cette abondance connectée : l'irruption banalisée des écrans multitâches dans les amphithéâtres ne constitue pas un simple ajustement instrumental neutre, mais une altération insidieuse de l'espace pédagogique lui-même. En segmentant continuellement l'attention en micro-unités de réceptivité sans cesse interrompues par des alertes futiles, des messageries instantanées et des flux d'actualités parallèles, ces terminaux privent insensiblement l'auditoire de l'expérience exigeante de la pensée longue et continue.\n\nOr, la formation intellectuelle supérieure ne réside nullement dans la consultation fébrile ou l'accès passif à une masse encyclopédique de savoirs disponibles d'un clic ; elle s'acquiert dans l'ascèse patiente de l'objection suivie, du doute méthodique et de la synthèse critique — des dispositions mentales qui exigent un recueillement profond aujourd'hui directement menacé.",
    questionText: "Quel préjudice cognitif majeur l'universitaire impute-t-il à la présence permanente des écrans en cours ?",
    options: [
      { id: "A", text: "La hausse des pannes de courant dans les bâtiments des facultés" },
      { id: "B", text: "La destruction de la capacité à soutenir une réflexion continue et approfondie" },
      { id: "C", text: "L'impossibilité d'échanger des courriels administratifs avec les professeurs" },
      { id: "D", text: "L'augmentation des frais de scolarité liée aux abonnements logiciels" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur dénonce le morcellement de l'attention qui anéantit l'expérience de la pensée longue et de la synthèse critique.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-ce-36",
    number: 36,
    level: "C1",
    category: "article_presse",
    textSnippet: "Étude géopolitique sur la souveraineté alimentaire et les semences brevetées :\n\nPendant des millénaires, l'amélioration des plantes cultivées a reposé sur un patient travail collectif d'observation et de libre échange entre paysans : chaque récolte fournissait gratuitement les graines adaptées aux microclimats locaux pour la saison suivante. Or, au cours des dernières décennies, l'architecture économique de cette ressource fondamentale a subi une transformation silencieuse mais radicale à l'échelle planétaire.\n\nLa concentration oligopolistique de l'industrie semencière mondiale entre les mains d'une poignée de conglomérats agrochimiques intégrés redéfinit subrepticement les équilibres géostratégiques entre États et producteurs. En verrouillant juridiquement le patrimoine génétique du vivant par le biais de brevets biotechnologiques restrictifs — et techniquement par la diffusion d'hybrides stériles ou dépendants d'intrants spécifiques qui interdisent de fait le réensemencement paysan millénaire —, ces firmes imposent aux exploitants agricoles une dépendance technologique et financière perpétuelle à chaque printemps.\n\nDans un contexte d'instabilité climatique accrue où l'adaptation rapide des cultures devient vitale, la préservation de la diversité biologique des variétés rustiques cesse dès lors d'être une simple préoccupation écologique marginale pour s'imposer comme le pivot stratégique même de la souveraineté alimentaire et de l'indépendance politique des nations.",
    questionText: "Quel enjeu géostratégique majeur soulève la privatisation des semences agricoles ?",
    options: [
      { id: "A", text: "L'assujettissement des agriculteurs et des pays à une dépendance semencière sous contrôle privé" },
      { id: "B", text: "La baisse définitive des prix des aliments pour les consommateurs urbains" },
      { id: "C", text: "L'arrêt total de toute forme d'innovation scientifique dans le domaine de la biologie" },
      { id: "D", text: "Le retour obligatoire à l'agriculture manuelle sans aucun outil moderne" }
    ],
    correctAnswer: "A",
    explanation: "Le texte démontre que le brevetage des semences crée une dépendance technologique et prive les États de leur souveraineté alimentaire.",
    timeLimitSeconds: 25
  },

  // C2 (Q37-Q39)
  {
    id: "exam-ce-37",
    number: 37,
    level: "C2",
    category: "extrait_essai",
    textSnippet: "Extrait de philosophie morale contemporaine :\n\n« Jamais une civilisation n'aura disposé de moyens techniques aussi prodigieux pour accroître le confort matériel, mesurer la performance et rationaliser l'emploi du temps ; et pourtant, rarement le sentiment d'un appauvrissement intime du sens n'aura paru aussi diffus dans les sociétés hypermodernes. Ce paradoxe tient précisément au fait que nous avons peu à peu érigé en critère suprême de légitimité ce qui ne devrait demeurer qu'un simple moyen subordonné au service des fins humaines.\n\nL'hégémonie contemporaine de la rationalité instrumentale, qui jauge impitoyablement toute entreprise humaine — de l'éducation à l'accueil hospitalier en passant par la création artistique — à l'aune exclusive de son utilité marchande immédiate ou de son efficacité technique quantifiable, opère une véritable désubstantialisation du monde vécu. En réduisant les étants, les paysages et jusqu'aux relations interpersonnelles à de simples gisements de ressources disponibles pour une optimisation sans fin, ce paradigme élimine méthodiquement toute expérience authentique de la gratuité, du recueillement, du sacré ou du mystère contemplatif.\n\nFace à cette réduction universelle au calculable, l'exigence éthique contemporaine ne saurait se borner à aménager timidement les marges de cette arithmétique utilitariste par quelques correctifs philanthropiques. Elle requiert un véritable sursaut ontologique : oser reconnaître, défendre et préserver dans la cité ce qui, par essence même, déjoue toute commensurabilité économique, demeure irréductible à la valeur d'échange et refuse avec dignité de se plier au diktat uniformisant de la rentabilité. »",
    questionText: "Quelle rupture radicale l'auteur appelle-t-il de ses vœux face à l'utilitarisme ambiant ?",
    options: [
      { id: "A", text: "Réformer marginalement les impôts sur le revenu sans toucher aux principes de production" },
      { id: "B", text: "Réhabiliter la valeur inestimable de ce qui échappe par nature à toute mesure marchande et utilitaire" },
      { id: "C", text: "Interdire toute forme de recherche scientifique pour revenir au mysticisme médiéval" },
      { id: "D", text: "Accélérer l'automatisation pour maximiser la production industrielle globale" }
    ],
    correctAnswer: "B",
    explanation: "L'auteur appelle à un sursaut ontologique pour reconnaître ce qui déjoue toute commensurabilité économique et refuse la rentabilité marchande.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-ce-38",
    number: 38,
    level: "C2",
    category: "extrait_essai",
    textSnippet: "Analyse d'esthétique littéraire sur le statut de l'ironie dans la modernité tardive :\n\n« Il fut un temps où la pratique incisive de la distance ironique représentait un geste intellectuel périlleux et profondément libérateur. Sous la plume acérée des moralistes et des philosophes des Lumières, l'ironie opérait comme une arme redoutable d'émancipation politique et de perforation corrosive des dogmes institués, des hiérarchies figées et des hypocrisies cléricales ou monarchiques. En dissimulant la flèche critique sous le masque souriant de l'approbation feinte, elle invitait le lecteur averti à déconstruire les évidences complaisantes du pouvoir.\n\nOr, par un renversement historique saisissant qu'il convient d'examiner avec lucidité, ce ressort subversif s'est insidieusement métamorphosé en un tic postural désabusé et conventionnel propre à notre époque postmoderne. Omniprésente dans les médias, la publicité auto-parodique et les conversations numériques, cette ricanerie généralisée a changé de camp et d'office. Loin de libérer la pensée ou d'ouvrir un horizon critique exigeant, elle fonctionne désormais comme une cuirasse immunitaire confortable protégeant l'individu contemporain de tout engagement sincère, de toute naïveté généreuse ou de toute vulnérabilité affective.\n\nEn frappant d'une suspicion préalable de ridicules toute conviction ardente et toute espérance collective, cet humour blasé désamorce préventivement les ressorts mêmes de l'indignation morale et fige finalement la critique dans un cynisme brillant mais impuissant, secrètement complice de l'ordre établi qu'il feint pourtant de tourner en dérision. »",
    questionText: "Quel retournement de fonction le critique décèle-t-il dans l'ironie contemporaine ?",
    options: [
      { id: "A", text: "Elle est devenue une défense cynique qui paralyse l'engagement sincère et neutralise l'indignation" },
      { id: "B", text: "Elle a permis de vaincre définitivement la censure étatique dans les démocraties occidentales" },
      { id: "C", text: "Elle contraint les auteurs littéraires à écrire exclusivement des tragédies funèbres" },
      { id: "D", text: "Elle a disparu du paysage culturel au profit d'un académisme austère et dévot" }
    ],
    correctAnswer: "A",
    explanation: "Le texte démontre que l'ironie contemporaine s'est muée en cuirasse cynique qui neutralise la sincérité et préserve l'ordre établi.",
    timeLimitSeconds: 25
  },
  {
    id: "exam-ce-39",
    number: 39,
    level: "C2",
    category: "extrait_essai",
    textSnippet: "Épistémologie des sciences du vivant et de la complexité :\n\n« Au lendemain du décryptage complet du génome humain, un enthousiasme quelque peu prophétique avait laissé entrevoir l'avènement imminent d'une biologie prédictive quasi mathématique : à lire certaines annonces triomphales, connaître l'intégralité de la séquence nucléotidique aurait bientôt suffi à déduire mécaniquement l'ensemble des prédispositions physiologiques, comportementales et pathologiques d'un individu. C'était céder au charme tenace de l'explication monocausale.\n\nAvec le recul de deux décennies de recherches moléculaires intensives, cette tentation persistante du réductionnisme génétique — qui postulait un déterminisme linéaire rigide reliant univoquement un gène isolé à un trait phénotypique complexe — apparaît désormais aux yeux mêmes des biologistes comme une aporie épistémologique largement dépassée. Le gène n'opère jamais dans un vide théorique souverain.\n\nLa révolution conceptuelle apportée par l'épigénétique contemporaine a en effet définitivement révélé que le génome n'est point un programme informatique figé dictant fatalement, tel un destin écrit d'avance, l'avenir de l'organisme, mais un répertoire dynamique hautement réactif. Son expression sélective s'avère engagée dans une conversation perpétuelle et réversible avec son environnement cellulaire, nutritionnel, écologique et même biographique. Penser rigoureusement le vivant impose dès lors d'abandonner la vieille métaphore mécanique de l'horlogerie cartésienne au profit d'une véritable pensée de la plasticité développementale, de la complexité organisée et de la résonance relationnelle entre l'être et son milieu. »",
    questionText: "Quelle mutation paradigmatique majeure l'épigénétique impose-t-elle à la biologie ?",
    options: [
      { id: "A", text: "La confirmation que l'ADN détermine de manière stricte et inaltérable l'ensemble du destin humain" },
      { id: "B", text: "L'abandon du déterminisme rigide au profit d'une conception dynamique et interactive du génome avec son milieu" },
      { id: "C", text: "L'inutilité de toute recherche génétique dans le traitement des pathologies contemporaines" },
      { id: "D", text: "Le remplacement de l'expérimentation biologique par des algorithmes mathématiques purs" }
    ],
    correctAnswer: "B",
    explanation: "L'épigénétique substitue à la vision mécaniste rigide une compréhension du génome comme système plastique en dialogue perpétuel avec son environnement.",
    timeLimitSeconds: 25
  }
];

export const OFFICIAL_EXAM_CE_QUESTIONS: CEQuestion[] = RAW_OFFICIAL_EXAM_CE_QUESTIONS.map((q) => {
  const varied = distributeAndVaryOptions(q.options, q.correctAnswer, q.number, 99);
  return { ...q, options: varied.options, correctAnswer: varied.correctAnswer };
});

export const OFFICIAL_EXAM_EE_TASKS: EETopic[] = [
  {
    id: "exam-ee-tache-1",
    year: 2026,
    session: "Session Officielle Exclusive",
    taskNumber: 1,
    title: "Tâche 1 : Message d'invitation et description de logement (60 à 120 mots)",
    prompt: "Vous venez d'emménager dans votre nouveau logement au Canada (Montréal ou Québec). Vous écrivez un courriel à un ami québécois pour lui décrire votre appartement (luminosité, pièces, quartier) et l'inviter chaleureusement à votre fête de crémaillère ce samedi soir.\n\nConsignes :\n- Décrivez votre nouveau lieu de vie.\n- Donnez les informations pratiques pour la soirée (heure, adresse, ce qu'il peut apporter).\n- Respectez impérativement la longueur requise : entre 60 et 120 mots.",
    targetLevel: "A2",
    minWords: 60,
    maxWords: 120,
    theme: "Vie quotidienne & Logement au Canada",
    sampleOutline: [
      "Salutation amicale québécoise",
      "Description succincte du nouveau logement",
      "Invitation précise à la crémaillère (date/heure/adresse)",
      "Formule de congé chaleureuse"
    ],
    keyVocabulary: ["crémaillère", "emménagement", "lumineux", "quartier", "convivial", "avec plaisir"],
    examinerTips: "Respectez impérativement la fourchette de 60 à 120 mots. Une pénalité de points est appliquée en cas de dépassement ou de sous-dimensionnement."
  },
  {
    id: "exam-ee-tache-2",
    year: 2026,
    session: "Session Officielle Exclusive",
    taskNumber: 2,
    title: "Tâche 2 : Article ou compte-rendu d'expérience bénévole (120 à 150 mots)",
    prompt: "Vous avez participé bénévolement à une journée citoyenne de corvée de nettoyage et de reboisement dans un parc municipal canadien. Vous rédigez un compte-rendu pour le journal de quartier ou le blog de la communauté locale pour relater cette expérience et inciter vos voisins à participer à la prochaine édition.\n\nConsignes :\n- Racontez le déroulement de la journée et l'ambiance avec les bénévoles.\n- Soulignez les retombées positives pour l'environnement et le vivre-ensemble.\n- Formulez un appel convaincant pour motiver les résidents à s'engager.\n- Longueur obligatoire : entre 120 et 150 mots.",
    targetLevel: "B1",
    minWords: 120,
    maxWords: 150,
    theme: "Engagement citoyen & Environnement",
    sampleOutline: [
      "Titre accrocheur et mise en contexte",
      "Récit chronologique des actions menées au parc",
      "Bilan humain et écologique positif",
      "Appel à l'action enthousiaste pour la prochaine édition"
    ],
    keyVocabulary: ["bénévolat", "corvée citoyenne", "reboisement", "solidarité", "espace vert", "mobilisation"],
    examinerTips: "Veillez à l'alternance passé composé / imparfait pour les récits d'expérience au passé."
  },
  {
    id: "exam-ee-tache-3",
    year: 2026,
    session: "Session Officielle Exclusive",
    taskNumber: 3,
    title: "Tâche 3 : Prise de position argumentée - Débat de société (120 à 180 mots)",
    prompt: "Dans un quotidien canadien, vous lisez la question suivante dans la rubrique Débats de société :\n« Le télétravail généralisé menace-t-il la vitalité économique et sociale de nos centres-villes, ou constitue-t-il au contraire un progrès incontestable pour la qualité de vie des familles ? »\n\nVous rédigez votre point de vue argumenté pour le journal :\n- Présentez synthétiquement les deux thèses opposées.\n- Développez votre position personnelle avec 2 arguments solides et des exemples précis.\n- Respectez impérativement la longueur : entre 120 et 180 mots.",
    targetLevel: "B2",
    minWords: 120,
    maxWords: 180,
    theme: "Monde du travail, Urbanisme & Équilibre de vie",
    sampleOutline: [
      "Introduction posant la problématique du travail hybride",
      "Thèse 1 : Les craintes pour les commerces de centre-ville et le lien social",
      "Thèse 2 : Les gains majeurs de temps de transport et d'épanouissement familial",
      "Prise de position personnelle nuancée et conclusion prospective"
    ],
    keyVocabulary: ["vitalité urbaine", "conciliation travail-famille", "achalandage", "compromis hybride", "télétravail"],
    examinerTips: "Cette tâche est déterminante pour le palier NCLC 7+. Soignez impérativement les connecteurs logiques (certes, néanmoins, par conséquent, d'une part)."
  }
];

export const OFFICIAL_EXAM_EO_TASKS: EOTopic[] = [
  {
    id: "exam-eo-tache-1",
    year: 2026,
    session: "Session Officielle Exclusive",
    taskNumber: 1,
    title: "Tâche 1 : Entretien dirigé sans préparation (2 minutes)",
    prepTimeSeconds: 0,
    speakTimeSeconds: 120,
    prompt: "Parlez-moi de votre parcours, de votre profession ou domaine d'études, et expliquez les motivations personnelles et professionnelles qui soutiennent votre projet de vie et d'immigration au Canada.",
    targetLevel: "A2",
    theme: "Présentation personnelle & Projet d'immigration",
    roleplayContext: "Face à l'examinateur officiel de France Éducation International. Expression spontanée sans temps de préparation.",
    keyVocabulary: ["parcours", "expérience professionnelle", "intégration", "perspectives", "motivation", "Canada"],
    examinerRelances: [
      "Pouvez-vous me décrire une journée type dans votre activité actuelle ?",
      "Quelles démarches concrètes avez-vous déjà entreprises pour préparer votre départ ?",
      "Qu'est-ce qui vous attire le plus dans la province canadienne que vous visez ?"
    ],
    sampleStructure: [
      "Identité et contexte d'origine",
      "Parcours professionnel ou académique récent",
      "Raisons du choix du Canada et adéquation avec votre projet",
      "Vision de votre future intégration"
    ]
  },
  {
    id: "exam-eo-tache-2",
    year: 2026,
    session: "Session Officielle Exclusive",
    taskNumber: 2,
    title: "Tâche 2 : Exercice en interaction avec préparation (2 min prépa + 3 min 30 échange)",
    prepTimeSeconds: 120,
    speakTimeSeconds: 210,
    prompt: "Vous avez vu une annonce pour un programme de formation professionnelle subventionnée à Montréal. Vous téléphonez au conseiller de l'organisme pour obtenir toutes les informations requises avant de vous inscrire.",
    targetLevel: "B1",
    theme: "Recherche d'informations & Démarches professionnelles",
    roleplayContext: "L'examinateur joue le rôle du conseiller de formation. C'est le candidat qui mène le dialogue et pose une dizaine de questions variées.",
    keyVocabulary: ["subvention provinciale", "prérequis", "horaires modulables", "stage en milieu de travail", "critères d'admission"],
    examinerRelances: [
      "Avez-vous déjà fait valider vos diplômes étrangers par le ministère ?",
      "Êtes-vous disponible à temps complet les soirs et fins de semaine ?",
      "Souhaitez-vous suivre les cours en formule présentielle ou hybride ?"
    ],
    sampleStructure: [
      "Salutations formelles et annonce de l'objet de l'appel",
      "Questions sur les conditions d'admission et le niveau de langue requis",
      "Questions sur l'organisation des cours (durée, horaires, en ligne)",
      "Questions sur le financement, bourses et perspectives d'embauche",
      "Remerciements et conclusion cordiale"
    ]
  },
  {
    id: "exam-eo-tache-3",
    year: 2026,
    session: "Session Officielle Exclusive",
    taskNumber: 3,
    title: "Tâche 3 : Expression d'un point de vue sans préparation (4 minutes 30)",
    prepTimeSeconds: 0,
    speakTimeSeconds: 270,
    prompt: "« Certains considèrent que la dépendance croissante aux technologies numériques et à l'intelligence artificielle affaiblit l'esprit critique et l'autonomie des nouvelles générations, alors que d'autres affirment qu'elle décuple leur créativité et leur efficacité. » Quel est votre point de vue ?",
    targetLevel: "B2",
    theme: "Intelligence Artificielle, Éducation & Société numérique",
    roleplayContext: "Monologue argumenté de 4 minutes 30 face à l'examinateur, suivi de questions d'approfondissement.",
    keyVocabulary: ["esprit critique", "discernement", "automatisation", "créativité augmentée", "dépendance cognitive", "complémentarité"],
    examinerRelances: [
      "Ne pensez-vous pas que l'école devrait interdire les outils d'IA pour préserver l'apprentissage fondamental ?",
      "Comment trouver le juste équilibre entre utilisation technologique et réflexion humaine indépendante ?"
    ],
    sampleStructure: [
      "Introduction de la controverse contemporaine",
      "Analyse des opportunités et des gains d'innovation",
      "Examen critique des risques et dérives cognitives",
      "Proposition de recommandations équilibrées",
      "Conclusion personnelle affirmée"
    ]
  }
];
