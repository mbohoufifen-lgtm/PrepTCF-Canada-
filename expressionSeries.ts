import { EETopic, EOTopic, TcfSeries } from "../types";
import { ADDITIONAL_EE_SERIES, ADDITIONAL_EO_SERIES } from "./additionalExpressionSeries";

// ==========================================
// MULTI-SÉRIES EXPRESSION ÉCRITE (EE)
// ==========================================

const INITIAL_EE_SERIES: TcfSeries<EETopic>[] = [
  {
    id: "ee-series-1",
    seriesNumber: 1,
    title: "Série 1 : Session Officielle 2026",
    badge: "Officiel 2026",
    description: "Série d'annales officielles 2026 : Atelier culinaire, bénévolat communautaire et l'IA dans les écoles.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s1-t1",
        year: 2026,
        session: "Session Officielle 1",
        taskNumber: 1,
        title: "Invitation à un atelier de cuisine canadienne",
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
        id: "ee-s1-t2",
        year: 2026,
        session: "Session Officielle 1",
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
        id: "ee-s1-t3",
        year: 2026,
        session: "Session Officielle 1",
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
      }
    ]
  },
  {
    id: "ee-series-2",
    seriesNumber: 2,
    title: "Série 2 : Annales Immersion & Intégration Québec",
    badge: "Immersion Québec",
    description: "Sujets centrés sur la vie au Québec : colocation, intégration hivernale et politique de francisation.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s2-t1",
        year: 2026,
        session: "Session Immersion 2",
        taskNumber: 1,
        title: "Courriel de recherche de colocataire à Montréal",
        theme: "Logement & Vie quotidienne",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous habitez un grand appartement à Montréal et vous cherchez un colocataire pour partager les frais. Écrivez un message sur un groupe de nouveaux arrivants pour décrire l'appartement, le loyer, et vos habitudes de vie.",
        sampleOutline: [
          "Titre et salutations amicales",
          "Description du logement (pièces, quartier, métro)",
          "Conditions financières (loyer, charges, internet)",
          "Profil recherché et appel à me contacter"
        ],
        keyVocabulary: ["colocation", "meublé", "charges incluses", "station de métro", "tranquille", "respectueux"],
        examinerTips: "Soignez la précision des détails pratiques (loyer, localisation) et le ton convivial."
      },
      {
        id: "ee-s2-t2",
        year: 2026,
        session: "Session Immersion 2",
        taskNumber: 2,
        title: "Témoignage : Faire face à son premier hiver canadien",
        theme: "Adaptation & Climat",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Racontez votre expérience du premier hiver au Canada dans une lettre envoyée à vos anciens collègues. Expliquez vos appréhensions initiales, comment vous vous êtes adapté et quelles activités hivernales vous avez découvertes.",
        sampleOutline: [
          "Formule de salutation professionnelle chaleureuse",
          "Récit des premières neiges et préparation matérielle",
          "Découverte des sports d'hiver (patinage, raquette)",
          "Bilan positif et conseils pour ceux qui hésitent"
        ],
        keyVocabulary: ["températures", "équipements grand froid", "dépaysement", "résilience", "activités nordiques"],
        examinerTips: "Assurez la fluidité des connecteurs temporels (au début, ensuite, aujourd'hui)."
      },
      {
        id: "ee-s2-t3",
        year: 2026,
        session: "Session Immersion 2",
        taskNumber: 3,
        title: "La francisation obligatoire dans les entreprises au Québec",
        theme: "Société & Langue",
        targetLevel: "C1",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : La francisation des milieux de travail garantit la pérennité de la langue française et l'équité pour les travailleurs francophones. Doc B : L'obligation stricte du français crée des freins au recrutement de talents internationaux dans les PME technologiques. Synthétisez et donnez votre avis.",
        sampleOutline: [
          "Introduction sur la préservation du français au Québec",
          "Synthèse des arguments de protection linguistique (Doc A)",
          "Synthèse des enjeux de compétitivité économique (Doc B)",
          "Proposition personnelle d'un équilibre pragmatique"
        ],
        keyVocabulary: ["francisation", "attractivité", "compétitivité", "intégration linguistique", "patrimoine culturel"],
        examinerTips: "Utilisez un vocabulaire soutenu et une structure argumentative rigoureuse sans dépasser 180 mots."
      }
    ]
  },
  {
    id: "ee-series-3",
    seriesNumber: 3,
    title: "Série 3 : Monde du Travail & Carrière",
    badge: "Emploi & Carrière",
    description: "Orienté vie professionnelle : message de félicitations, article sur le télétravail et la semaine de 4 jours.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s3-t1",
        year: 2025,
        session: "Session Emploi 3",
        taskNumber: 1,
        title: "Message de félicitations pour une promotion professionnelle",
        theme: "Vie professionnelle",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Votre collègue de travail vient d'obtenir un poste de chef d'équipe. Vous lui écrivez un petit mot pour le féliciter, lui dire pourquoi il mérite ce poste et lui proposer de fêter ça au restaurant.",
        sampleOutline: [
          "Félicitations enthousiastes",
          "Compliments sur ses compétences et son travail",
          "Invitation à déjeuner ou prendre un verre",
          "Formule de politesse professionnelle amicale"
        ],
        keyVocabulary: ["promotion", "mérité", "succès", "fêter", "déjeuner", "équipe"],
        examinerTips: "Gardez une tournure chaleureuse tout en restant professionnel."
      },
      {
        id: "ee-s3-t2",
        year: 2025,
        session: "Session Emploi 3",
        taskNumber: 2,
        title: "Article de blog : Les pièges et avantages du télétravail hybride",
        theme: "Organisation du travail",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur un blog professionnel, vous publiez un article analysant votre mode de travail hybride (2 jours au bureau, 3 jours à la maison). Expliquez comment vous organisez vos journées et quels conseils vous donnez pour éviter le surmenage.",
        sampleOutline: [
          "Introduction du concept de travail hybride",
          "Avantages au quotidien (temps de transport, concentration)",
          "Risques de flou entre vie privée et professionnelle",
          "3 conseils pratiques d'organisation"
        ],
        keyVocabulary: ["conciliation", "flexible", "déconnexion", "discipline", "productivité", "isolement"],
        examinerTips: "Variez la structure de vos phrases et utilisez des connecteurs d'illustration (par exemple, ainsi)."
      },
      {
        id: "ee-s3-t3",
        year: 2025,
        session: "Session Emploi 3",
        taskNumber: 3,
        title: "Faut-il généraliser la semaine de travail de 4 jours ?",
        theme: "Société & Travail",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : La semaine de 4 jours améliore la santé mentale, diminue l'absentéisme et augmente la productivité horaire des employés. Doc B : Elle engendre une surcharge de travail quotidienne difficilement gérable dans les services continus et le commerce. Synthétisez et donnez votre avis.",
        sampleOutline: [
          "Synthèse des arguments de bien-être au travail (Doc A)",
          "Synthèse des limites logistiques et économiques (Doc B)",
          "Prise de position personnelle argumentée"
        ],
        keyVocabulary: ["temps de travail", "épuisement professionnel", "productivité", "flexibilité", "faisabilité"],
        examinerTips: "Veillez à équilibrer le temps consacré à la synthèse des deux avis avant d'exposer votre opinion."
      }
    ]
  },
  {
    id: "ee-series-4",
    seriesNumber: 4,
    title: "Série 4 : Environnement, Transports & Écologie",
    badge: "Écologie & Ville",
    description: "Focus développement durable : remerciements chalet, transports collectifs gratuits et piétonnisation.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s4-t1",
        year: 2025,
        session: "Session Écologie 4",
        taskNumber: 1,
        title: "Message de remerciement après un week-end au chalet",
        theme: "Relations amicales",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous avez passé le week-end dans le chalet d'un ami au bord d'un lac. Écrivez-lui un message pour le remercier, mentionner l'activité que vous avez préférée et l'inviter chez vous en ville.",
        sampleOutline: [
          "Remerciements pour l'accueil",
          "Souvenir marquant (ex: canot, randonnée autour du lac)",
          "Invitation en retour chez vous",
          "Formule amicale"
        ],
        keyVocabulary: ["hospitalité", "chalet", "nature", "magnifique", "inviter", "remercier"],
        examinerTips: "Soignez la conjugaison du passé composé pour évoquer les souvenirs du week-end."
      },
      {
        id: "ee-s4-t2",
        year: 2025,
        session: "Session Écologie 4",
        taskNumber: 2,
        title: "Lettre au journal : Faut-il rendre les transports en commun gratuits ?",
        theme: "Mobilité urbaine",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 150,
        prompt: "Vous écrivez à la rubrique 'Courrier des lecteurs' d'un quotidien local. Exprimez votre point de vue sur la proposition de rendre le bus et le métro entièrement gratuits pour inciter les citoyens à laisser leur voiture.",
        sampleOutline: [
          "Introduction affirmant l'enjeu climatique et social",
          "Arguments économiques pour les ménages et la réduction du trafic",
          "Objections financières quant au financement par l'impôt",
          "Conclusion avec proposition d'étapes progressives"
        ],
        keyVocabulary: ["transports collectifs", "gratuité", "empreinte carbone", "congestion", "financement public"],
        examinerTips: "Adoptez une tonalité citoyenne engagée mais respectueuse des contraintes budgétaires."
      },
      {
        id: "ee-s4-t3",
        year: 2025,
        session: "Session Écologie 4",
        taskNumber: 3,
        title: "L'interdiction totale des voitures essence en centre-ville",
        theme: "Urbanisme & Climat",
        targetLevel: "C1",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : Bannir les voitures thermiques des centres urbains réduit considérablement la pollution de l'air et le niveau sonore. Doc B : Cette politique pénalise injustement les banlieusards et affaiblit le commerce de proximité au profit des géants du web. Synthétisez et donnez votre avis.",
        sampleOutline: [
          "Introduction sur la transition écologique urbaine",
          "Synthèse des bénéfices environnementaux et sanitaires (Doc A)",
          "Synthèse des impacts socio-économiques négatifs (Doc B)",
          "Avis nuancé prônant l'intermodalité"
        ],
        keyVocabulary: ["piétonnisation", "transition énergétique", "fracture territoriale", "mobilités douces"],
        examinerTips: "Faites une transition claire entre la partie synthèse et votre prise de position personnelle."
      }
    ]
  },
  {
    id: "ee-series-5",
    seriesNumber: 5,
    title: "Série 5 : Éducation, Jeunesse & Technologies",
    badge: "Jeunesse & Tech",
    description: "Sujets éducation : invitation révision examen, apprentissage de la musique et interdiction des smartphones.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s5-t1",
        year: 2024,
        session: "Session Éducation 5",
        taskNumber: 1,
        title: "Courriel d'invitation à un groupe d'étude",
        theme: "Études & Entraide",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous préparez un examen de français TCF. Vous écrivez à un camarade de classe pour lui proposer de réviser ensemble à la bibliothèque ce week-end. Proposez une date, un horaire et les sujets à travailler.",
        sampleOutline: [
          "Salutations et nouvelles",
          "Proposition de réviser ensemble pour le TCF",
          "Lieu (bibliothèque), jour et heure",
          "Sujets à travailler (vocabulaire, grammaire)",
          "Attente de sa réponse"
        ],
        keyVocabulary: ["réviser", "examen", "bibliothèque", "s'entraider", "horaire", "disponible"],
        examinerTips: "Posez une question claire à la fin pour inciter le destinataire à répondre."
      },
      {
        id: "ee-s5-t2",
        year: 2024,
        session: "Session Éducation 5",
        taskNumber: 2,
        title: "Article de journal : L'éveil musical dès la petite enfance",
        theme: "Enfance & Culture",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Rédigez un article pour un magazine parental expliquant comment la pratique d'un instrument de musique favorise la concentration, la créativité et la discipline chez les jeunes enfants.",
        sampleOutline: [
          "Titre accrocheur sur la musique et le cerveau",
          "Impact sur le développement cognitif et le langage",
          "Apprentissage de la patience et du travail régulier",
          "Conseils aux parents pour encourager sans forcer"
        ],
        keyVocabulary: ["éveil musical", "sensibilité", "concentration", "persévérance", "épanouissement"],
        examinerTips: "Soignez l'introduction et l'enchaînement logique des paragraphes."
      },
      {
        id: "ee-s5-t3",
        year: 2024,
        session: "Session Éducation 5",
        taskNumber: 3,
        title: "Interdiction stricte des smartphones dans tous les établissements scolaires",
        theme: "Éducation & Société",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : L'interdiction des portables à l'école améliore l'attention en classe et réduit le cyberharcèlement pendant les récréations. Doc B : Interdire la technologie coupe les élèves de la réalité moderne et prive les enseignants d'outils numériques interactifs. Synthétisez et positionnez-vous.",
        sampleOutline: [
          "Introduction sur la place des écrans à l'école",
          "Synthèse du Doc A (climat scolaire, concentration)",
          "Synthèse du Doc B (pédagogie numérique, éducation aux médias)",
          "Avis motivé et mesures d'accompagnement"
        ],
        keyVocabulary: ["distraction", "cyberharcèlement", "pédagogie numérique", "détox digitale", "responsabilisation"],
        examinerTips: "Utilisez des connecteurs logiques de contraste (en revanche, néanmoins, toutefois)."
      }
    ]
  },
  {
    id: "ee-series-6",
    seriesNumber: 6,
    title: "Série 6 : Consommation, Économie & Mode de Vie",
    badge: "Consommation",
    description: "Sujets modes de vie : vente de meuble, achat de seconde main et société sans argent liquide.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s6-t1",
        year: 2024,
        session: "Session Consommation 6",
        taskNumber: 1,
        title: "Petite annonce pour la vente d'un meuble d'occasion",
        theme: "Vie quotidienne",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous déménagez et souhaitez vendre votre bureau en bois en excellent état. Écrivez une petite annonce précisant les dimensions, l'état du meuble, le prix demandé et le mode de retrait.",
        sampleOutline: [
          "Titre explicite de l'annonce",
          "Description détaillée (dimensions, matériau, état)",
          "Prix abordable et conditions d'enlèvement sur place",
          "Coordonnées de contact"
        ],
        keyVocabulary: ["à vendre", "excellent état", "déménagement", "prix négociable", "à chercher sur place"],
        examinerTips: "Formulez des phrases courtes et informatives adaptées à une annonce de vente."
      },
      {
        id: "ee-s6-t2",
        year: 2024,
        session: "Session Consommation 6",
        taskNumber: 2,
        title: "Témoignage sur un forum : Adopter la seconde main au quotidien",
        theme: "Consommation éthique",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Partagez votre expérience sur un forum de consommateurs responsables. Expliquez pourquoi vous achetez désormais vos vêtements et appareils d'occasion, les économies réalisées et l'impact écologique.",
        sampleOutline: [
          "Introduction sur votre changement de mode de consommation",
          "Avantages économiques significatifs",
          "Geste concret contre le gaspillage industriel",
          "Conseils pour dénicher de bonnes affaires"
        ],
        keyVocabulary: ["seconde main", "friperie", "économie circulaire", "gaspillage", "budget maîtrisé"],
        examinerTips: "Adoptez un ton personnel et incitatif pour le lectorat du forum."
      },
      {
        id: "ee-s6-t3",
        year: 2024,
        session: "Session Consommation 6",
        taskNumber: 3,
        title: "La disparition de l'argent comptant : progrès ou exclusion ?",
        theme: "Société & Économie",
        targetLevel: "C1",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : La numérisation des paiements offre une sécurité accrue, réduit la fraude et simplifie les transactions du quotidien. Doc B : La fin du liquide menace les libertés publiques, la confidentialité des données et exclut les populations vulnérables. Synthétisez et concluez.",
        sampleOutline: [
          "Introduction sur l'avènement de la société cashless",
          "Synthèse des arguments d'efficacité et de modernité (Doc A)",
          "Synthèse des risques d'exclusion et de traçabilité (Doc B)",
          "Opinion personnelle équilibrée"
        ],
        keyVocabulary: ["paiement dématérialisé", "traçabilité", "inclusion financière", "données personnelles"],
        examinerTips: "Veillez à reformuler intégralement les idées des deux documents sans plagiat."
      }
    ]
  },
  {
    id: "ee-series-7",
    seriesNumber: 7,
    title: "Série 7 : Cadre de Vie, Logement & Urbanisme",
    badge: "Cadre de Vie",
    description: "Vie en communauté : lettre de réclamation voisin, demande d'espace vert au maire et services administratifs en ligne.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s7-t1",
        year: 2023,
        session: "Session Urbanisme 7",
        taskNumber: 1,
        title: "Mot au voisin concernant des travaux bruyants",
        theme: "Voisinage",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Votre voisin du dessus fait de gros travaux de rénovation tard le soir. Écrivez-lui une lettre courtoise pour lui signaler la gêne occasionnée et lui demander de respecter les horaires de tranquillité.",
        sampleOutline: [
          "Formule de politesse de voisinage",
          "Explication du problème (bruits de marteau/perceuse le soir)",
          "Rappel des horaires de repos et demande de compréhension",
          "Proposition d'en discuter calmement"
        ],
        keyVocabulary: ["voisinage", "bruit", "travaux", "tranquillité", "respecter", "courtois"],
        examinerTips: "Trouvez le bon équilibre entre fermeté sur la gêne et politesse de voisinage."
      },
      {
        id: "ee-s7-t2",
        year: 2023,
        session: "Session Urbanisme 7",
        taskNumber: 2,
        title: "Lettre au Maire : Aménagement d'un parc public dans le quartier",
        theme: "Vie citoyenne",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Écrivez une lettre formelle au Maire de votre ville pour réclamer la création d'un espace vert et d'un terrain de jeux pour enfants sur un terrain vague abandonné dans votre quartier.",
        sampleOutline: [
          "Formule d'en-tête et objet officiel",
          "Constat du manque d'espaces verts dans le secteur",
          "Avantages pour les familles, les aînés et la biodiversité",
          "Formule de salutation distinguée"
        ],
        keyVocabulary: ["espace vert", "biodiversité", "qualité de vie", "aménagement urbain", "rencontre citoyenne"],
        examinerTips: "Respectez impérativement le niveau de langue formel (vousvoiement, formules administratives)."
      },
      {
        id: "ee-s7-t3",
        year: 2023,
        session: "Session Urbanisme 7",
        taskNumber: 3,
        title: "La dématérialisation totale des démarches administratives",
        theme: "Administration & Société",
        targetLevel: "C1",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : Les guichets en ligne accélèrent le traitement des dossiers et réduisent les coûts administratifs pour l'État. Doc B : Le 100% numérique accentue l'illectronisme et isole les citoyens sans accès Internet ou peu familiarisés avec l'informatique. Synthétisez et donnez votre avis.",
        sampleOutline: [
          "Introduction sur la modernisation de l'État",
          "Synthèse des gains de rapidité et d'efficacité (Doc A)",
          "Synthèse de la fracture numérique et humaine (Doc B)",
          "Recommandation personnelle pour un service public accessible"
        ],
        keyVocabulary: ["dématérialisation", "illectronisme", "accessibilité", "service de proximité", "guichet hybride"],
        examinerTips: "Démontrez une grande maîtrise des termes relatifs au débat public."
      }
    ]
  },
  {
    id: "ee-series-8",
    seriesNumber: 8,
    title: "Série 8 : Santé, Sport & Bien-être",
    badge: "Santé & Sport",
    description: "Focus bien-être : report de rendez-vous médical, témoignage activité physique et télémédecine obligatoire.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s8-t1",
        year: 2023,
        session: "Session Santé 8",
        taskNumber: 1,
        title: "Message pour déplacer un rendez-vous chez le médecin",
        theme: "Santé & Prise de RDV",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous avez un rendez-vous médical mardi à 10h, mais un empêchement professionnel survient. Vous écrivez au secrétariat médical pour annuler et solliciter une nouvelle date la semaine suivante.",
        sampleOutline: [
          "Salutations formelles au secrétariat",
          "Explication briève de l'empêchement",
          "Demande de déplacement du rendez-vous",
          "Indication de vos créneaux de disponibilité"
        ],
        keyVocabulary: ["rendez-vous", "empêchement", "déplacer", "créneau", "secrétariat", "disponibilité"],
        examinerTips: "Restez clair et précis sur les dates et heures de disponibilité souhaitées."
      },
      {
        id: "ee-s8-t2",
        year: 2023,
        session: "Session Santé 8",
        taskNumber: 2,
        title: "Article de blog : Comment j'ai intégré le sport dans mon quotidien",
        theme: "Mode de vie sain",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Racontez sur un blog de santé comment la reprise d'une activité physique régulière (course à pied, natation) a transformé votre énergie, votre sommeil et votre gestion du stress professionnel.",
        sampleOutline: [
          "Titre inspirant sur la santé au quotidien",
          "Situation initiale (sédentarité, fatigue)",
          "Déclic et mise en place de la routine sportive",
          "Bienfaits physiques et psychologiques ressentis"
        ],
        keyVocabulary: ["activité physique", "vitalité", "gestion du stress", "discipline", "bien-être général"],
        examinerTips: "Utilisez un vocabulaire varié lié à la santé et au bien-être."
      },
      {
        id: "ee-s8-t3",
        year: 2023,
        session: "Session Santé 8",
        taskNumber: 3,
        title: "La téléconsultation médicale généralisée en zones rurales",
        theme: "Santé publique",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : La télémédecine résout le problème des déserts médicaux en offrant un accès rapide aux spécialistes à distance. Doc B : L'absence d'examen physique réel augmente les risques d'erreur de diagnostic et déshumanise la relation médecin-patient. Synthétisez et positionnez-vous.",
        sampleOutline: [
          "Introduction sur l'accès aux soins en région",
          "Synthèse des arguments de désenclavement médical (Doc A)",
          "Synthèse des limites cliniques et relationnelles (Doc B)",
          "Opinion personnelle sur le rôle complémentaire de la téléconsultation"
        ],
        keyVocabulary: ["télémédecine", "désert médical", "diagnostic", "relation thérapeutique", "soins de proximité"],
        examinerTips: "Maintenez une argumentation neutre et mesurée."
      }
    ]
  },
  {
    id: "ee-series-9",
    seriesNumber: 9,
    title: "Série 9 : Culture, Médias & Loisirs",
    badge: "Culture & Médias",
    description: "Sujets culture : invitation festival, écotourisme au Canada et l'uniforme scolaire obligatoire.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s9-t1",
        year: 2022,
        session: "Session Culture 9",
        taskNumber: 1,
        title: "Invitation à un festival de musique à Québec",
        theme: "Loisirs & Événements",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Le Festival d'Été de Québec a lieu le mois prochain. Vous écrivez à un ami pour lui proposer d'y aller ensemble pendant le week-end. Indiquez les artistes présents et les modalités d'achat des billets.",
        sampleOutline: [
          "Salutations amicales",
          "Annonce de l'événement culturel",
          "Détails sur la programmation et l'ambiance",
          "Proposition d'acheter les billets ensemble"
        ],
        keyVocabulary: ["festival", "concert", "scène", "billetterie", "ambiance", "ambiance festive"],
        examinerTips: "Transmettez votre enthousiasme à travers le choix des adjectifs."
      },
      {
        id: "ee-s9-t2",
        year: 2022,
        session: "Session Culture 9",
        taskNumber: 2,
        title: "Article de magazine : Ma traversée de l'Ouest canadien en écotourisme",
        theme: "Voyage & Nature",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 150,
        prompt: "Vous rédigez un récit pour un magazine de voyage en expliquant votre choix de pratiquer un tourisme respectueux de la faune et des communautés autochtones lors de votre voyage dans les Rocheuses.",
        sampleOutline: [
          "Introduction sur la beauté sauvage des paysages",
          "Choix d'hébergements écologiques et de guides locaux",
          "Sensibilisation à la protection de la faune",
          "Conclusion incitant au voyage éthique"
        ],
        keyVocabulary: ["écotourisme", "préservation", "faune sauvage", "retombées locales", "empreinte écologique"],
        examinerTips: "Rédigez dans un style évocateur et soigné."
      },
      {
        id: "ee-s9-t3",
        year: 2022,
        session: "Session Culture 9",
        taskNumber: 3,
        title: "L'obligation de l'uniforme dans toutes les écoles publiques",
        theme: "Éducation & Égalité",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : L'uniforme réduit la compétition sociale liée aux marques vestimentaires et renforce la cohésion scolaire. Doc B : Il brime la liberté d'expression individuelle et représente un coût financier lourd pour les familles défavorisées. Synthétisez et concluez.",
        sampleOutline: [
          "Introduction sur le débat de la tenue vestimentaire à l'école",
          "Synthèse des arguments d'égalité et de discipline (Doc A)",
          "Synthèse des critiques de conformisme et de liberté (Doc B)",
          "Positionnement personnel motivé"
        ],
        keyVocabulary: ["uniforme scolaire", "cohésion", "inégalités sociales", "liberté d'expression", "conformisme"],
        examinerTips: "Structurez clairement vos paragraphes avec des séparations d'idées distinctes."
      }
    ]
  },
  {
    id: "ee-series-10",
    seriesNumber: 10,
    title: "Série 10 : Citoyenneté, Égalité & Société",
    badge: "NCLC 8-10",
    description: "Sujets de fond : pot de départ d'un collègue, engagement bénévole et instauration du revenu universel.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s10-t1",
        year: 2021,
        session: "Session Société 10",
        taskNumber: 1,
        title: "Mot de départ pour la retraite d'un collègue apprécié",
        theme: "Vie de bureau",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Votre collègue de bureau part à la retraite après 20 ans dans l'entreprise. Vous écrivez un message chaleureux au nom de l'équipe pour le remercier de sa gentillesse et lui souhaiter une belle retraite.",
        sampleOutline: [
          "Mots chaleureux de départ",
          "Hommage à sa carrière et ses qualités professionnelles",
          "Vœux de santé et de bonheur pour ses futurs projets",
          "Signature au nom de toute l'équipe"
        ],
        keyVocabulary: ["retraite", "carrière", "reconnaissance", "projets", "souvenirs", "amitié"],
        examinerTips: "Adoptez une tonalité émouvante et respectueuse."
      },
      {
        id: "ee-s10-t2",
        year: 2021,
        session: "Session Société 10",
        taskNumber: 2,
        title: "Témoignage : S'intégrer dans une nouvelle communauté grâce au sport",
        theme: "Intégration",
        targetLevel: "B1",
        minWords: 120,
        maxWords: 150,
        prompt: "Sur une plateforme d'accueil des immigrants, vous racontez comment votre inscription dans un club sportif local vous a permis de briser l'isolement, de tisser des liens d'amitié et de pratiquer le français.",
        sampleOutline: [
          "Récit de l'arrivée et sentiment de solitude initial",
          "Inscription dans une ligue amicale de hockey/soccer",
          "Rencontres, entraide et amélioration du français parlé",
          "Encouragements pour les nouveaux arrivants"
        ],
        keyVocabulary: ["intégration", "réseau social", "convivialité", "appartenance", "briser l'isolement"],
        examinerTips: "Racontez l'évolution de vos sentiments avec précision."
      },
      {
        id: "ee-s10-t3",
        year: 2021,
        session: "Session Société 10",
        taskNumber: 3,
        title: "L'instauration d'un Revenu de Base Universel inconditionnel",
        theme: "Économie sociale",
        targetLevel: "C2",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : Le revenu universel élimine la grande pauvreté, simplifie l'aide sociale et permet à chacun de choisir un travail porteur de sens. Doc B : Il désincite à l'effort de travail, pèse de manière insoutenable sur la fiscalité et menace la viabilité des services publics. Synthétisez et donnez votre avis.",
        sampleOutline: [
          "Introduction sur la refonte de la protection sociale",
          "Synthèse des arguments d'émancipation et de justice sociale (Doc A)",
          "Synthèse des risques macroéconomiques et d'assistanat (Doc B)",
          "Positionnement philosophique et économique personnel"
        ],
        keyVocabulary: ["revenu de base", "filet de sécurité", "désincitation fiscale", "justice redistributive"],
        examinerTips: "Démontrez un maniement impeccable des formules complexes de concession et d'hypothèse."
      }
    ]
  },
  {
    id: "ee-series-11",
    seriesNumber: 11,
    title: "Série 11 : Grand Examen Blanc Intensif Expression Écrite",
    badge: "Examen Blanc",
    description: "Session d'examen blanc intégrale NCLC 7-10 : inscription sportive, conciliation études-travail et transition énergétique.",
    questionCount: 3,
    questions: [
      {
        id: "ee-s11-t1",
        year: 2026,
        session: "Examen Blanc Intensif",
        taskNumber: 1,
        title: "Message de renseignements pour un club de course à pied",
        theme: "Sport & Santé",
        targetLevel: "A2",
        minWords: 60,
        maxWords: 120,
        prompt: "Vous souhaitez rejoindre un club de course à pied local. Écrivez un courriel au responsable du club pour demander la fréquence des entraînements, les lieux de rassemblement et le coût annuel de l'adhésion.",
        sampleOutline: [
          "Salutations formelles au responsable",
          "Présentation rapide de votre niveau de course",
          "Demandes précises (horaires, lieux, frais d'inscription)",
          "Formule de politesse"
        ],
        keyVocabulary: ["entraînement", "adhésion", "niveau débutant", "rassemblement", "cotisation"],
        examinerTips: "Pensez à inclure toutes les demandes d'information mentionnées dans la consigne."
      },
      {
        id: "ee-s11-t2",
        year: 2026,
        session: "Examen Blanc Intensif",
        taskNumber: 2,
        title: "Témoignage de blog : Relever le défi de la conciliation études-travail",
        theme: "Études & Emploi",
        targetLevel: "B2",
        minWords: 120,
        maxWords: 150,
        prompt: "Vous rédigez un billet de blog destiné aux étudiants immigrants. Expliquez comment vous réussissez à mener de front un emploi à temps partiel et des études à plein temps au Canada sans sacrifier votre santé.",
        sampleOutline: [
          "Titre dynamique et empathique",
          "Organisation du calendrier et gestion des priorités",
          "Conseils pour négocier ses horaires avec son employeur",
          "Importance des moments de repos et du soutien moral"
        ],
        keyVocabulary: ["conciliation", "gestion du temps", "emploi étudiant", "rigueur", "santé mentale"],
        examinerTips: "Soignez particulièrement la cohérence textuelle et la richesse du vocabulaire."
      },
      {
        id: "ee-s11-t3",
        year: 2026,
        session: "Examen Blanc Intensif",
        taskNumber: 3,
        title: "La fermeture précipitée des centrales aux énergies fossiles",
        theme: "Climat & Énergie",
        targetLevel: "C1",
        minWords: 120,
        maxWords: 180,
        prompt: "Doc A : L'arrêt immédiat des hydrocarbures est impératif pour limiter le réchauffement climatique mondial sous le seuil critique de 1,5°C. Doc B : Une transition trop rapide provoque une envolée des prix de l'énergie et fragilise la sécurité industrielle des pays. Synthétisez et donnez votre avis.",
        sampleOutline: [
          "Introduction posant l'urgence écologique face aux réalités économiques",
          "Synthèse des arguments d'urgence environnementale (Doc A)",
          "Synthèse des risques de souveraineté et d'inflation (Doc B)",
          "Recommandation personnelle sur la vitesse de transition énergétique"
        ],
        keyVocabulary: ["énergies fossiles", "urgence climatique", "souveraineté énergétique", "inflation", "sobriété"],
        examinerTips: "Respectez scrupuleusement la fourchette de 120 à 180 mots pour obtenir un score NCLC 9-10."
      }
    ]
  }
];

export const ALL_EE_SERIES: TcfSeries<EETopic>[] = [
  ...INITIAL_EE_SERIES,
  ...ADDITIONAL_EE_SERIES
];

// ==========================================
// MULTI-SÉRIES EXPRESSION ORALE (EO)
// ==========================================

const INITIAL_EO_SERIES: TcfSeries<EOTopic>[] = [
  {
    id: "eo-series-1",
    seriesNumber: 1,
    title: "Série 1 : Session Officielle 2026",
    badge: "Officiel 2026",
    description: "Série d'annales officielles 2026 : Présentation personnelle, abonnement gym Montréal et l'année sabbatique.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s1-t1",
        year: 2026,
        session: "Session Officielle 1",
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
        id: "eo-s1-t2",
        year: 2026,
        session: "Session Officielle 1",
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
        id: "eo-s1-t3",
        year: 2026,
        session: "Session Officielle 1",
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
      }
    ]
  },
  {
    id: "eo-series-2",
    seriesNumber: 2,
    title: "Série 2 : Immersion & Vie Quotidienne au Québec",
    badge: "Immersion Québec",
    description: "Sujets ancrés au Québec : mon quartier, location d'un 3 et demi à Québec et société sans cash.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s2-t1",
        year: 2026,
        session: "Session Immersion 2",
        taskNumber: 1,
        title: "Entretien dirigé : Mon quartier de résidence et mes habitudes",
        theme: "Cadre de vie",
        prompt: "Décrivez à l'examinateur votre quartier de résidence actuel. Ce que vous aimez, les commerces de proximité, les transports et les activités que vous y pratiquez.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["quartier", "commerces de proximité", "calme", "transports en commun", "parc", "voisinage"],
        examinerRelances: [
          "Aimeriez-vous retrouver le même style de quartier au Canada ?",
          "Qu'est-ce qui manque selon vous dans votre secteur actuel ?"
        ],
        sampleStructure: [
          "J'habite actuellement dans un quartier très animé/paisible qui s'appelle...",
          "Ce que j'apprécie le plus, c'est la présence de...",
          "Pour mes déplacements, j'utilise principalement..."
        ]
      },
      {
        id: "eo-s2-t2",
        year: 2026,
        session: "Session Immersion 2",
        taskNumber: 2,
        title: "Jeu de rôle : Louer un logement meublé à Québec",
        theme: "Logement",
        prompt: "Vous avez vu une annonce pour un appartement 3 et demi à louer à Québec. Vous téléphonez au propriétaire (l'examinateur) pour poser toutes les questions utiles (loyer, charges incluses, bail, animaux autorisés, date de disponibilité).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = propriétaire. Candidat = futur locataire interrogatif.",
        keyVocabulary: ["bail", "chauffage inclus", "stationnement", "électroménagers", "enquête de crédit"],
        examinerRelances: [
          "Avez-vous des références d'anciens propriétaires ?",
          "Êtes-vous prêt à signer un bail de 12 mois ?"
        ],
        sampleStructure: [
          "Bonjour, je vous appelle au sujet de l'annonce publiée sur Kijiji pour le 3 et demi.",
          "Est-ce que le chauffage et l'électricité sont compris dans le montant du loyer ?",
          "Quand l'appartement sera-t-il libre pour une visite ?"
        ]
      },
      {
        id: "eo-s2-t3",
        year: 2026,
        session: "Session Immersion 2",
        taskNumber: 3,
        title: "Exposé : La disparition progressive de l'argent liquide au profit du paiement numérique",
        theme: "Société & Économie",
        prompt: "De plus en plus de commerces refusent l'argent comptant pour privilégier la carte sans contact ou le téléphone mobile. Est-ce un progrès incontestable ou un danger pour les libertés individuelles ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["argent comptant", "paiement sans contact", "traçabilité", "exclusion financière", "sécurité bancaire"],
        examinerRelances: [
          "Que faites-vous si une panne de courant ou de réseau survient ?",
          "Comment les personnes âgées s'adaptent-elles à cela ?"
        ],
        sampleStructure: [
          "Introduction sur la société sans argent comptant",
          "Arguments d'efficacité, de rapidité et d'hygiène",
          "Risques de traçabilité et dépendance technologique",
          "Position finale nuancée"
        ]
      }
    ]
  },
  {
    id: "eo-series-3",
    seriesNumber: 3,
    title: "Série 3 : Monde du Travail & Entrepreneuriat",
    badge: "Emploi & Entreprise",
    description: "Sujets carrière : parcours professionnel, renseignements formation pro et semaine de 4 jours.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s3-t1",
        year: 2025,
        session: "Session Emploi 3",
        taskNumber: 1,
        title: "Entretien dirigé : Mon parcours professionnel et mes compétences",
        theme: "Emploi",
        prompt: "Présentez à l'examinateur votre parcours professionnel, vos études, votre métier actuel et les compétences clés que vous souhaitez mettre en valeur au Canada.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["diplôme", "expérience", "compétences", "responsabilités", "secteur d'activité", "adaptabilité"],
        examinerRelances: [
          "Pensez-vous devoir faire une équivalence de diplôme à votre arrivée ?",
          "Quel est votre plus grand défi professionnel passé ?"
        ],
        sampleStructure: [
          "J'ai obtenu mon diplôme en... il y a X ans.",
          "Depuis lors, j'occupe le poste de...",
          "Mes principales compétences sont l'organisation et..."
        ]
      },
      {
        id: "eo-s3-t2",
        year: 2025,
        session: "Session Emploi 3",
        taskNumber: 2,
        title: "Jeu de rôle : Se renseigner sur un programme de formation professionnelle",
        theme: "Formation & Reconversion",
        prompt: "Vous souhaitez suivre une formation continue en informatique à Montréal. Vous rencontrez un conseiller d'orientation (l'examinateur) pour poser des questions sur les prérequis, la durée, le coût et les débouchés.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = conseiller de formation. Candidat = personne en reconversion.",
        keyVocabulary: ["prérequis", "attestation d'études", "stage en entreprise", "financement", "placement professionnel"],
        examinerRelances: [
          "Avez-vous une expérience préalable dans ce domaine ?",
          "Êtes-vous disponible de jour ou de soir ?"
        ],
        sampleStructure: [
          "Bonjour, je souhaiterais obtenir des informations sur le programme de formation.",
          "Quels sont les diplômes exigés pour l'admission ?",
          "Le centre propose-t-il une aide pour trouver un stage ?"
        ]
      },
      {
        id: "eo-s3-t3",
        year: 2025,
        session: "Session Emploi 3",
        taskNumber: 3,
        title: "Exposé : Le travail à 4 jours par semaine sans baisse de salaire",
        theme: "Monde du travail",
        prompt: "Que pensez-vous de la réduction de la semaine de travail à 4 jours (32 heures) sans diminution de salaire ? Donnez votre avis détaillé.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["productivité", "équilibre vie pro/perso", "bien-être", "burnout", "organisation"],
        examinerRelances: [
          "Est-ce réalisable dans le secteur de la santé ou de la restauration ?",
          "Cela ne risque-t-il pas d'augmenter le stress les 4 jours travaillés ?"
        ],
        sampleStructure: [
          "Introduction du sujet et constat du surmenage au travail",
          "Avantages majeurs pour la santé et la fidélisation des salariés",
          "Difficultés d'application selon les secteurs d'activité",
          "Conclusion personnelle"
        ]
      }
    ]
  },
  {
    id: "eo-series-4",
    seriesNumber: 4,
    title: "Série 4 : Loisirs, Culture & Vie de Quartier",
    badge: "Loisirs & Quartier",
    description: "Sujets vie sociale : mes passions, organisation d'une fête de ruelle et impact des réseaux sociaux.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s4-t1",
        year: 2025,
        session: "Session Loisirs 4",
        taskNumber: 1,
        title: "Entretien dirigé : Mes loisirs et activités du week-end",
        theme: "Passions & Détente",
        prompt: "Parlez de ce que vous aimez faire pendant votre temps libre (sports, lecture, sorties, musique, voyages). Comment gérez-vous votre temps entre travail et détentes ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["temps libre", "passion", "se détendre", "plein air", "découverte", "équilibre"],
        examinerRelances: [
          "Préférez-vous les activités en solo ou en groupe ?",
          "Avez-vous une passion que vous souhaitez développer au Canada ?"
        ],
        sampleStructure: [
          "Pendant mon temps libre, je suis quelqu'un de très actif/créatif.",
          "J'aime particulièrement consacrer mes week-ends à...",
          "Cela me permet de recharger mes batteries pour la semaine."
        ]
      },
      {
        id: "eo-s4-t2",
        year: 2025,
        session: "Session Loisirs 4",
        taskNumber: 2,
        title: "Jeu de rôle : Organisation d'une fête des voisins dans la ruelle",
        theme: "Vie de quartier",
        prompt: "Vous souhaitez organiser une fête de quartier dans votre ruelle à Montréal. Interrogez le responsable du comité de quartier (examinateur) sur les démarches, le matériel disponible, le budget et les règles de sécurité.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = responsable du comité citoyen de quartier.",
        keyVocabulary: ["autorisation municipale", "tables et chaises", "sonorisation", "partage", "sécurité", "permis"],
        examinerRelances: [
          "Avez-vous prévu une solution en cas de mauvaise météo ?",
          "Jusqu'à quelle heure comptez-vous diffuser de la musique ?"
        ],
        sampleStructure: [
          "Bonjour, je viens vous voir au nom des résidents de la rue...",
          "Quelles sont les démarches administratives auprès de la ville ?",
          "Pouvez-vous nous prêter du matériel comme des tables ou un barbecue ?"
        ]
      },
      {
        id: "eo-s4-t3",
        year: 2025,
        session: "Session Loisirs 4",
        taskNumber: 3,
        title: "Exposé : L'influence des réseaux sociaux sur les relations humaines",
        theme: "Société & Médias",
        prompt: "Les réseaux sociaux nous rapprochent-ils ou nous isolent-ils en réalité des autres ? Développez un point de vue argumenté et illustré d'exemples.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["réseaux sociaux", "hyperconnexion", "isolement virtuel", "relations authentiques", "communication"],
        examinerRelances: [
          "Ne pensez-vous pas qu'ils sont indispensables pour garder le contact avec sa famille à l'étranger ?",
          "Comment protéger les plus jeunes de la dépendance aux écrans ?"
        ],
        sampleStructure: [
          "Introduction sur le boom des plateformes sociales",
          "Côté positif : maintien des liens à distance et partage d'intérêts",
          "Côté négatif : superficialité des échanges et isolement réel",
          "Conclusion avec recommandation d'un usage modéré"
        ]
      }
    ]
  },
  {
    id: "eo-series-5",
    seriesNumber: 5,
    title: "Série 5 : Transports, Voyages & Mobilité",
    badge: "Voyages & Mobilité",
    description: "Focus découverte : voyage marquant, excursion dans les Laurentides et écotourisme.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s5-t1",
        year: 2024,
        session: "Session Voyage 5",
        taskNumber: 1,
        title: "Entretien dirigé : Raconter un voyage inoubliable",
        theme: "Voyage & Souvenirs",
        prompt: "Racontez à l'examinateur un voyage ou une excursion qui vous a particulièrement marqué. Oû êtes-vous allé, avec qui, et pourquoi ce souvenir reste-t-il gravé ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["destination", "paysage", "rencontres", "dépaysement", "souvenir", "culture"],
        examinerRelances: [
          "Quelle a été la plus grande surprise lors de ce voyage ?",
          "Aimez-vous voyager de manière planifiée ou improvisée ?"
        ],
        sampleStructure: [
          "Le voyage qui m'a le plus marqué est mon séjour à...",
          "J'y suis parti il y a X ans accompagné de...",
          "Ce qui m'a impressionné, c'est la beauté des lieux et la gentillesse des gens."
        ]
      },
      {
        id: "eo-s5-t2",
        year: 2024,
        session: "Session Voyage 5",
        taskNumber: 2,
        title: "Jeu de rôle : Réservation d'un forfait d'excursion dans les Laurentides",
        theme: "Tourisme & Nature",
        prompt: "Vous souhaitez organiser une fin de semaine d'activités dans un parc national des Laurentides avec des amis. Vous appelez un agent touristique (l'examinateur) pour poser des questions (activités guidées, hébergement en prêt-à-camper, prix, équipement fourni).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = agent du parc Sepaq.",
        keyVocabulary: ["prêt-à-camper", "randonnée guidée", "canot", "équipement fourni", "tarif de groupe"],
        examinerRelances: [
          "Combien de personnes serez-vous exactement ?",
          "Avez-vous déjà fait de la randonnée en haute montagne ?"
        ],
        sampleStructure: [
          "Bonjour, je souhaiterais me renseigner sur vos forfaits pour le week-end prochain.",
          "Quels types d'hébergement proposez-vous pour un groupe de 4 personnes ?",
          "Les repas et les équipements sportifs sont-ils inclus ?"
        ]
      },
      {
        id: "eo-s5-t3",
        year: 2024,
        session: "Session Voyage 5",
        taskNumber: 3,
        title: "Exposé : Le développement nécessaire de l'écotourisme face au tourisme de masse",
        theme: "Environnement & Voyage",
        prompt: "Le tourisme de masse abîme les sites naturels et dégrade la qualité de vie des habitants. Faut-il limiter le nombre de touristes et imposer l'écotourisme ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["surtourisme", "écotourisme", "quotas", "préservation", "impact environnemental"],
        examinerRelances: [
          "Limiter les visiteurs ne va-t-il pas priver certains pays de ressources financières cruciales ?",
          "Avez-vous déjà pratiqué l'écotourisme vous-même ?"
        ],
        sampleStructure: [
          "Introduction sur les ravages du surtourisme dans le monde",
          "Les solutions apportées par l'écotourisme (sensibilisation, retombées locales)",
          "Les difficultés de régulation financière et politique",
          "Conclusion personnelle"
        ]
      }
    ]
  },
  {
    id: "eo-series-6",
    seriesNumber: 6,
    title: "Série 6 : Éducation, Famille & Apprentissage",
    badge: "Famille & Éducation",
    description: "Sujets apprentissage : cours de français, inscription garderie/école et enseignement à distance.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s6-t1",
        year: 2024,
        session: "Session Éducation 6",
        taskNumber: 1,
        title: "Entretien dirigé : Mon expérience de l'apprentissage du français",
        theme: "Langue & Parcours",
        prompt: "Expliquez à l'examinateur depuis combien de temps vous apprenez le français, quelles méthodes vous utilisez (cours, applications, films, lectures) et quelles sont vos plus grandes réussites.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["apprentissage", "méthode", "vocabulaire", "prononciation", "confiance", "pratique"],
        examinerRelances: [
          "Qu'est-ce qui est le plus difficile pour vous en français ?",
          "Regardez-vous des séries canadiennes ou des émissions en français ?"
        ],
        sampleStructure: [
          "J'ai commencé à étudier le français il y a...",
          "Pour progresser, j'utilise quotidiennement des applications et...",
          "Je me sens de plus en plus à l'aise pour communiquer au quotidien."
        ]
      },
      {
        id: "eo-s6-t2",
        year: 2024,
        session: "Session Éducation 6",
        taskNumber: 2,
        title: "Jeu de rôle : Inscrire un enfant dans un service de garde / garderie",
        theme: "Services aux familles",
        prompt: "Vous cherchez une place en garderie subventionnée à Montréal pour votre enfant de 3 ans. Vous téléphonez à la directrice du centre (l'examinateur) pour poser au moins 10 questions (horaires, repas, programme éducatif, frais, liste d'attente).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = directrice du Centre de la Petite Enfance (CPE).",
        keyVocabulary: ["service de garde", "liste d'attente", "repas chauds", "programme éducatif", "ratio éducatrice-enfants"],
        examinerRelances: [
          "Votre enfant a-t-il des allergies alimentaires particulières ?",
          "Souhaitez-vous un temps plein ou partiel ?"
        ],
        sampleStructure: [
          "Bonjour Madame, je vous appelle pour savoir si vous avez des places disponibles.",
          "Quels sont vos horaires d'ouverture et de fermeture le soir ?",
          "Comment se déroule une journée type pour un enfant de 3 ans ?"
        ]
      },
      {
        id: "eo-s6-t3",
        year: 2024,
        session: "Session Éducation 6",
        taskNumber: 3,
        title: "Exposé : L'enseignement à distance peut-il remplacer l'école en présentiel ?",
        theme: "Pédagogie & Modernité",
        prompt: "Les cours virtuels et l'école à la maison se multiplient. Pensez-vous que les salles de classe physiques restent indispensables ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["enseignement virtuel", "socialisation", "autonomie", "interactivité", "présentiel"],
        examinerRelances: [
          "Qu'en est-il du rôle de l'école dans la socialisation des enfants ?",
          "La télé-enseignement n'est-elle pas plus adaptée aux adultes qu'aux enfants ?"
        ],
        sampleStructure: [
          "Introduction sur l'essor de la formation à distance",
          "Avantages de souplesse et d'accès géographique élargi",
          "Limites fondamentales : manque de lien social et d'encadrement humain",
          "Conclusion en faveur d'un modèle hybride"
        ]
      }
    ]
  },
  {
    id: "eo-series-7",
    seriesNumber: 7,
    title: "Série 7 : Consommation, Alimentation & Mode de Vie",
    badge: "Consommation & Santé",
    description: "Sujets mode de vie : habitudes alimentaires, questions traiteur événementiel et réduction des déchets.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s7-t1",
        year: 2023,
        session: "Session Consommation 7",
        taskNumber: 1,
        title: "Entretien dirigé : Mes habitudes alimentaires et la découverte de la cuisine canadienne",
        theme: "Alimentation",
        prompt: "Décrivez ce que vous aimez cuisiner ou manger au quotidien. Avez-vous déjà goûté à des plats canadiens (poutine, sirop d'érable, tourtière) et qu'en pensez-vous ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["cuisine maison", "ingrédients frais", "spécialités", "poutine", "sirop d'érable", "découverte"],
        examinerRelances: [
          "Cuisinez-vous souvent chez vous ou préférez-vous le restaurant ?",
          "Est-ce facile de trouver les ingrédients de votre pays d'origine ?"
        ],
        sampleStructure: [
          "Dans ma vie de tous les jours, j'accorde une grande importance à mon alimentation.",
          "J'aime préparer des plats traditionnels de mon pays comme...",
          "J'ai eu l'occasion de goûter à la poutine canadienne et j'ai trouvé ça..."
        ]
      },
      {
        id: "eo-s7-t2",
        year: 2023,
        session: "Session Consommation 7",
        taskNumber: 2,
        title: "Jeu de rôle : Commander auprès d'un traiteur pour une fête d'anniversaire",
        theme: "Restauration & Événementiel",
        prompt: "Vous organisez une fête pour les 30 ans de votre conjoint avec 20 invités. Vous interrogez un traiteur local (l'examinateur) sur les menus bio, les options végétariennes, la livraison et les tarifs.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = chef traiteur local.",
        keyVocabulary: ["menu végétarien", "buffet chaud/froid", "livraison à domicile", "devis", "produits locaux"],
        examinerRelances: [
          "Y a-t-il des invités qui ont des restrictions alimentaires ou allergies ?",
          "Souhaitez-vous le service à table ou un buffet en libre-accès ?"
        ],
        sampleStructure: [
          "Bonjour, j'aimerais obtenir un devis pour un buffet d'anniversaire.",
          "Quelles options végétariennes ou sans gluten proposez-vous ?",
          "Est-ce que la vaisselle et le service sont compris dans la prestation ?"
        ]
      },
      {
        id: "eo-s7-t3",
        year: 2023,
        session: "Session Consommation 7",
        taskNumber: 3,
        title: "Exposé : Faut-il interdire totalement les emballages plastiques à usage unique ?",
        theme: "Écologie & Consommation",
        prompt: "La pollution plastique menace les océans et les écosystèmes. Faut-il bannir par la loi tous les emballages plastiques à jet unique, même si cela augmente les coûts pour les consommateurs ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["plastique à usage unique", "biodégradable", "zero déchet", "coût de transition", "recyclage"],
        examinerRelances: [
          "Par quoi peut-on remplacer efficacement le plastique dans l'industrie médicale ou alimentaire ?",
          "Les citoyens sont-ils prêts à payer leurs courses plus cher ?"
        ],
        sampleStructure: [
          "Introduction sur l'ampleur de la pollution plastique globale",
          "Nécessité de lois contraignantes pour forcer l'innovation industrielle",
          "Impacts financiers et alternatives à développer (verre, vrac)",
          "Conclusion affirmant la priorité écologique"
        ]
      }
    ]
  },
  {
    id: "eo-series-8",
    seriesNumber: 8,
    title: "Série 8 : Technologies & Évolution de la Société",
    badge: "Tech & Société",
    description: "Sujets technologie : mon utilisation d'Internet, achat forfait mobile/Internet et l'IA dans le travail.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s8-t1",
        year: 2023,
        session: "Session Tech 8",
        taskNumber: 1,
        title: "Entretien dirigé : Mon utilisation quotidienne de la technologie",
        theme: "Technologies",
        prompt: "Expliquez à l'examinateur le rôle d'Internet et de votre smartphone dans votre vie de tous les jours (travail, communication, bancaire, divertissement).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["smartphone", "applications", "gagner du temps", "information", "communication", "divertissement"],
        examinerRelances: [
          "Pourriez-vous passer une semaine entière sans votre téléphone ?",
          "Utilisez-vous la technologie pour apprendre le français ?"
        ],
        sampleStructure: [
          "Aujourd'hui, la technologie occupe une place centrale dans mon quotidien.",
          "J'utilise mon smartphone principalement pour...",
          "Cela me permet d'être plus efficace au travail tout en restant proche de ma famille."
        ]
      },
      {
        id: "eo-s8-t2",
        year: 2023,
        session: "Session Tech 8",
        taskNumber: 2,
        title: "Jeu de rôle : Choisir un forfait combiné Internet & Téléphonie à Montréal",
        theme: "Services & Télécoms",
        prompt: "Vous venez d'emménager au Canada et vous cherchez un forfait Internet maison + mobile. Vous vous rendez en boutique chez l'opérateur (l'examinateur) pour comparer les offres, la vitesse haut débit et les données mobiles.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = conseiller de vente chez 'Videotron' ou 'Bell'.",
        keyVocabulary: ["haute vitesse", "données illimitées", "frais d'installation", "routeur Wi-Fi", "sans engagement"],
        examinerRelances: [
          "Faites-vous du télétravail ou du visionnage de séries en 4K ?",
          "Souhaitez-vous ajouter les chaînes de télévision francophones ?"
        ],
        sampleStructure: [
          "Bonjour, je viens de m'installer et je souhaite souscrire un forfait Internet et mobile.",
          "Quelle est la vitesse de téléchargement incluse dans votre offre de base ?",
          "Y a-t-il des frais d'installation ou de prêt de modem ?"
        ]
      },
      {
        id: "eo-s8-t3",
        year: 2023,
        session: "Session Tech 8",
        taskNumber: 3,
        title: "Exposé : L'Intelligence Artificielle va-t-elle détruire ou transformer le travail ?",
        theme: "Intelligence Artificielle",
        prompt: "L'essor de ChatGPT et des algorithmes d'IA inquiète de nombreux professionnels. Faut-il craindre une vague de chômage ou y voir une opportunité d'automatisation des tâches rébarbatives ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["intelligence artificielle", "automatisation", "destructions d'emplois", "nouvelles compétences", "éthique"],
        examinerRelances: [
          "Certains métiers artistiques ou rédactionnels ne sont-ils pas directement menacés ?",
          "Comment les gouvernements doivent-ils encadrer cette transition ?"
        ],
        sampleStructure: [
          "Introduction sur la révolution récente des intelligences artificielles",
          "Risques de disparition de certains postes de bureau et de rédaction",
          "Chances de créer de nouveaux métiers et de libérer du temps créatif",
          "Conclusion prônant la formation continue"
        ]
      }
    ]
  },
  {
    id: "eo-series-9",
    seriesNumber: 9,
    title: "Série 9 : Environnement, Nature & Climat",
    badge: "Climat & Écologie",
    description: "Sujets écologie : mon lien avec la nature, bénévolat parc naturel et obligation des voitures électriques.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s9-t1",
        year: 2022,
        session: "Session Climat 9",
        taskNumber: 1,
        title: "Entretien dirigé : Mon contact avec la nature et la protection de l'environnement",
        theme: "Nature & Planète",
        prompt: "Dites à l'examinateur quel rôle joue la nature dans votre vie et quelles actions simples vous faites au quotidien pour préserver la planète (tri sélectif, économie d'eau, achats écoresponsables).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["nature", "recyclage", "économiser l'énergie", "gestes quotidiens", "biodiversité", "sensibilisation"],
        examinerRelances: [
          "Avez-vous hâte de découvrir la grande nature sauvage du Canada ?",
          "Pensez-vous que les gestes individuels suffisent à sauver le climat ?"
        ],
        sampleStructure: [
          "Pour moi, la nature est une source essentielle de bien-être et de ressourcement.",
          "À mon niveau, je fais attention à trier mes déchets et à éviter le gaspillage.",
          "J'ai vraiment hâte d'explorer les grand parcs nationaux canadiens."
        ]
      },
      {
        id: "eo-s9-t2",
        year: 2022,
        session: "Session Climat 9",
        taskNumber: 2,
        title: "Jeu de rôle : S'engager comme bénévole dans un parc national canadien",
        theme: "Engagement écologique",
        prompt: "Vous voulez donner de votre temps le week-end pour entretenir les sentiers d'un parc national à proximité. Vous rencontrez le responsable du programme de bénévolat (l'examinateur) pour poser toutes vos questions.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = garde-parc responsable du bénévolat.",
        keyVocabulary: ["bénévolat", "entretien des sentiers", "sensibilisation du public", "équipement fourni", "disponibilités"],
        examinerRelances: [
          "Êtes-vous à l'aise pour travailler à l'extérieur par mauvais temps ?",
          "Avez-vous des notions de premiers soins ?"
        ],
        sampleStructure: [
          "Bonjour, je vous contacte car je souhaite m'investir comme bénévole dans le parc.",
          "Quelles sont les tâches concrètes confiées aux volontaires ?",
          "Est-il nécessaire de suivre une journée de formation préalable ?"
        ]
      },
      {
        id: "eo-s9-t3",
        year: 2022,
        session: "Session Climat 9",
        taskNumber: 3,
        title: "Exposé : Faut-il rendre les véhicules électriques obligatoires d'ici 2035 ?",
        theme: "Transition énergétique",
        prompt: "Le Canada envisage d'interdire la vente de voitures à essence neuves d'ici 2035. Est-ce une mesure réaliste et efficace pour lutter contre les émissions de gaz à effet de serre ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["véhicule électrique", "bornes de recharge", "réseau électrique", "métaux rares", "décarbonation"],
        examinerRelances: [
          "Comment recharger des millions de véhicules pendant les grands froids canadiens ?",
          "Les voitures électriques sont-elles vraiment propres si l'on prend en compte la batterie ?"
        ],
        sampleStructure: [
          "Introduction sur le secteur des transports responsable des émissions",
          "Avantages de la mobilité électrique pour l'air et le climat",
          "Défis colossaux de bornes de recharge, de prix et de batteries",
          "Conclusion affirmant la nécessité d'une vision globale"
        ]
      }
    ]
  },
  {
    id: "eo-series-10",
    seriesNumber: 10,
    title: "Série 10 : Santé, Sport & Qualité de Vie",
    badge: "Santé & Qualité de Vie",
    description: "Sujets santé : routine bien-être, inscription cours de yoga/méditation et taxe sur les produits sucrés.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s10-t1",
        year: 2021,
        session: "Session Santé 10",
        taskNumber: 1,
        title: "Entretien dirigé : Ma routine de santé et de gestion du stress",
        theme: "Bien-être",
        prompt: "Expliquez à l'examinateur comment vous prenez soin de votre santé physique et mentale (sommeil, marche, méditation, liens familiaux).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["routine", "sommeil réparateur", "gestion du stress", "équilibre", "santé mentale", "déconnexion"],
        examinerRelances: [
          "Est-ce difficile de maintenir cette routine lors des périodes de travail intenses ?",
          "Pratiquez-vous une activité relaxante le soir ?"
        ],
        sampleStructure: [
          "Pour préserver ma santé, j'essaie d'avoir une routine régulière.",
          "Je veille à dormir au moins 7 heures par nuit et à faire des promenades...",
          "Cela m'aide énormément à gérer le stress au quotidien."
        ]
      },
      {
        id: "eo-s10-t2",
        year: 2021,
        session: "Session Santé 10",
        taskNumber: 2,
        title: "Jeu de rôle : Se renseigner sur un studio de yoga et de méditation",
        theme: "Loisirs & Bien-être",
        prompt: "Vous souhaitez vous inscrire à un cours hebdomadaire de yoga et relaxation. Vous interrogez la gérante du studio (l'examinateur) sur le niveau exigé, le matériel à apporter, la flexibilité des créneaux et les tarifs.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = gérante du studio de yoga 'Espace Zénith'.",
        keyVocabulary: ["tapis de yoga", "séance d'essai", "niveau débutant", "forfait mensuel", "relaxation dirigée"],
        examinerRelances: [
          "Avez-vous des blessures ou douleurs au dos à signaler ?",
          "Préférez-vous les séances tôt le matin ou après le travail ?"
        ],
        sampleStructure: [
          "Bonjour, je voudrais me renseigner sur vos cours pour débutants.",
          "Faut-il apporter son propre tapis ou en prêtez-vous sur place ?",
          "Proposez-vous une séance d'essai gratuite avant de s'engager ?"
        ]
      },
      {
        id: "eo-s10-t3",
        year: 2021,
        session: "Session Santé 10",
        taskNumber: 3,
        title: "Exposé : Instaurer une taxe spéciale sur les sodas et boissons très sucrées",
        theme: "Santé publique",
        prompt: "Pour lasser contre l'obésité et le diabète, plusieurs gouvernements surtaxent les boissons sucrées. Est-ce le rôle de l'État d'orienter nos choix alimentaires par la fiscalité ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["taxe nutritionnelle", "malbouffe", "santé publique", "liberté de choix", "prévention"],
        examinerRelances: [
          "Cette taxe ne touche-t-elle pas davantage les familles à faible revenu ?",
          "La pédagogie à l'école ne serait-elle pas plus efficace que l'impôt ?"
        ],
        sampleStructure: [
          "Introduction sur l'explosion des maladies liées au sucre",
          "Efficacité prouvée des taxes pour faire baisser la consommation des sodas",
          "Critiques d'ingérence de l'État dans la vie privée des citoyens",
          "Conclusion prônant la combinaison taxe + éducation"
        ]
      }
    ]
  },
  {
    id: "eo-series-11",
    seriesNumber: 11,
    title: "Série 11 : Grand Examen Blanc Intensif Expression Orale",
    badge: "Examen Blanc",
    description: "Session complète d'épreuve orale chronométrée : présentation complète, inscription bibliothèque et bénévolat obligatoire.",
    questionCount: 3,
    questions: [
      {
        id: "eo-s11-t1",
        year: 2026,
        session: "Examen Blanc Intensif",
        taskNumber: 1,
        title: "Entretien dirigé : Présentation complète et motivation pour le Canada",
        theme: "Parcours & Immigrations",
        prompt: "Présentez-vous en détail à l'examinateur (identité, parcours, compétences, famille) et expliquez clairement en quoi s'installer au Canada correspond à votre projet de vie.",
        prepTimeSeconds: 0,
        speakTimeSeconds: 120,
        keyVocabulary: ["intégration", "valeurs francophones", "projet familial", "opportunités", "résidence permanente"],
        examinerRelances: [
          "Dans quelle province canadienne souhaitez-vous vous installer prioritairement ?",
          "Quels sont vos atouts principaux pour réussir cette transition ?"
        ],
        sampleStructure: [
          "Bonjour, je m'appelle... et je suis ravi d'être ici pour passer cet entretien.",
          "Professionnellement, je suis diplômé en... et j'exerce depuis...",
          "Mon choix du Canada repose sur la qualité de vie et les opportunités professionnelles."
        ]
      },
      {
        id: "eo-s11-t2",
        year: 2026,
        session: "Examen Blanc Intensif",
        taskNumber: 2,
        title: "Jeu de rôle : Inscription et emprunt de livres à la Grande Bibliothèque de Montréal",
        theme: "Culture & Services",
        prompt: "Vous visitez la Grande Bibliothèque (BAnQ) à Montréal. Vous voulez vous inscrire pour emprunter des livres en français et accéder aux ressources numériques. Posez au moins 10 questions au bibliothécaire (l'examinateur).",
        prepTimeSeconds: 0,
        speakTimeSeconds: 210,
        roleplayContext: "Examinateur = bibliothécaire à l'accueil de la BAnQ.",
        keyVocabulary: ["carte d'abonné", "preuve de résidence", "durée d'emprunt", "livres numériques", "salles d'étude"],
        examinerRelances: [
          "Avez-vous une pièce d'identité avec votre adresse à Montréal ?",
          "Cherchez-vous des ouvrages spécialisés ou des romans ?"
        ],
        sampleStructure: [
          "Bonjour, je souhaiterais m'inscrire pour obtenir une carte de bibliothèque.",
          "Quels documents dois-je vous présenter pour valider mon inscription ?",
          "Combien de livres puis-je emprunter simultanément et pour quelle durée ?"
        ]
      },
      {
        id: "eo-s11-t3",
        year: 2026,
        session: "Examen Blanc Intensif",
        taskNumber: 3,
        title: "Exposé : Faut-il rendre le bénévolat communautaire obligatoire pour l'obtention du diplôme d'études ?",
        theme: "Citoyenneté & Éducation",
        prompt: "Certains établissements exigent que les étudiants effectuent 50 heures de bénévolat pour valider leur diplôme. Est-ce un excellent moyen de former des citoyens engagés ou une contradiction avec l'esprit même du bénévolat ?",
        prepTimeSeconds: 0,
        speakTimeSeconds: 270,
        keyVocabulary: ["bénévolat obligatoire", "engagement citoyen", "altruisme", "contrainte", "expérience de terrain"],
        examinerRelances: [
          "Rendre obligatoire un acte désintéressé ne détruit-il pas son sens profond ?",
          "Comment valoriser cette expérience sur le CV des étudiants ?"
        ],
        sampleStructure: [
          "Introduction sur le concept d'engagement communautaire à l'école",
          "Bénéfices évidents : découverte de la réalité sociale et développement de l'empathie",
          "Paradoxe d'un bénévolat 'forcé' et lourdeur pour l'emploi du temps des élèves",
          "Conclusion personnelle en faveur de la valorisation plutôt que de la contrainte"
        ]
      }
    ]
  }
];

export const ALL_EO_SERIES: TcfSeries<EOTopic>[] = [
  ...INITIAL_EO_SERIES,
  ...ADDITIONAL_EO_SERIES
];
