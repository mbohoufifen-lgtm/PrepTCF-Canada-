import { COQuestion, CEQuestion, TcfSeries, LevelCECRL } from "../types";
import { SAMPLE_CO_QUESTIONS, SAMPLE_CE_QUESTIONS } from "./tcfQuestions";
import { CO_EXTRA_PART1 } from "./coExtraBankPart1";
import { CO_EXTRA_PART2 } from "./coExtraBankPart2";
import { CE_EXTRA_PART1 } from "./ceExtraBankPart1";
import { CE_EXTRA_PART2 } from "./ceExtraBankPart2";
import { REAL_EXAM_CO_SPECIAL_SERIES } from "./realExamCOSeries";
import { REAL_EXAM_CE_SPECIAL_SERIES } from "./realExamCESeries";
import { buildImageCOQuestion } from "./coImageScenes";

const CO_EXTRA_BANK = { ...CO_EXTRA_PART1, ...CO_EXTRA_PART2 };
const CE_EXTRA_BANK = { ...CE_EXTRA_PART1, ...CE_EXTRA_PART2 };

// All CO series feature 4 authentic visual image questions at Q1-Q4 (matching official TCF Canada CO)
export const IMAGE_CO_SERIES_NUMBERS = new Set(Array.from({ length: 31 }, (_, i) => i + 1));

// Level distribution for standard TCF 39 questions
const CO_LEVEL_MAP: { [key: number]: LevelCECRL } = {
  1: "A1", 2: "A1", 3: "A1", 4: "A1", 5: "A1", 6: "A1",
  7: "A2", 8: "A2", 9: "A2", 10: "A2", 11: "A2", 12: "A2", 13: "A2", 14: "A2", 15: "A2",
  16: "B1", 17: "B1", 18: "B1", 19: "B1", 20: "B1", 21: "B1", 22: "B1", 23: "B1", 24: "B1",
  25: "B2", 26: "B2", 27: "B2", 28: "B2", 29: "B2", 30: "B2", 31: "B2", 32: "B2",
  33: "C1", 34: "C1", 35: "C1", 36: "C1",
  37: "C2", 38: "C2", 39: "C2"
};

const ACCENTS: ("Canadien (Québécois)" | "Métropolitain (France)" | "International / Afrique Francophone")[] = [
  "Canadien (Québécois)", "Métropolitain (France)", "International / Afrique Francophone"
];

const AUDIO_TYPES: ("message_vocal" | "annonce_publique" | "dialogue_quotidien" | "emission_radio" | "interview_expert" | "sondage_rue")[] = [
  "message_vocal", "annonce_publique", "dialogue_quotidien", "emission_radio", "interview_expert", "sondage_rue"
];

const CE_CATEGORIES: ("annonce" | "courriel" | "article_presse" | "opinion" | "communique_officiel" | "extrait_essai")[] = [
  "annonce", "courriel", "article_presse", "opinion", "communique_officiel", "extrait_essai"
];

// Themes definitions (26 Complete Series: 11 Original + 15 New Series)
export const CO_SERIES_THEMES = [
  { name: "Session Officielle 2026", badge: "Officiel", desc: "Série officielle complète TCF Canada avec voix HD Gemini." },
  { name: "Annales Immersion Québec & Ontario", badge: "Immersion", desc: "Questions basées sur la vie au Québec, le marché du travail et les démarches administratives." },
  { name: "Transports & Vie Urbaine", badge: "Quotidien", desc: "Dialogues de gare, répondeurs téléphoniques, métros et commerces de proximité." },
  { name: "Santé, Éducation & Logement", badge: "Services", desc: "Annonces de cliniques médicales, universités canadiennes et recherche de logement." },
  { name: "Économie & Marché du Travail", badge: "Emploi", desc: "Interviews sur le recrutement, le télétravail, les PME et le réseautage à Montréal." },
  { name: "Environnement & Écologie au Canada", badge: "Société", desc: "Émissions radio de Radio-Canada sur le climat, la faune et les énergies renouvelables." },
  { name: "Culture, Médias & Technologies", badge: "Culture", desc: "Discussions sur l'intelligence artificielle, la francophonie canadienne et la littérature." },
  { name: "Immigration & Intégration NCLC", badge: "NCLC 7-10", desc: "Entraînement intensif ciblé sur l'obtention des niveaux élevés NCLC pour la résidence permanente." },
  { name: "Sondages & Opinions Publiques", badge: "Débats", desc: "Trottoirs sonores et micro-trottoirs enregistrés lors de consultations citoyennes." },
  { name: "Sciences, Recherche & Innovation", badge: "Académique", desc: "Conférences universitaires et débats entre chercheurs de McGill, Laval et UdeM." },
  { name: "Grand Examen Blanc Intensif", badge: "Examen Blanc", desc: "Session d'examen blanc intégrale de 39 questions chronométrée pour le jour J." },
  // 15 Additional Series (Series 12 to 26)
  { name: "Technologie & Intelligence Artificielle au Travail", badge: "Tech & IA", desc: "Transformation numérique des entreprises canadiennes et nouveaux métiers." },
  { name: "Énergies Propres & Territoires Nordiques", badge: "Énergie", desc: "Hydroélectricité québécoise, parcs éoliens et défis énergétiques du Grand Nord." },
  { name: "Multiculturalisme & Cohésion Sociale", badge: "Société", desc: "Diversité culturelle, accueil des nouveaux arrivants et vivre-ensemble canadien." },
  { name: "Système de Santé & Télémédecine", badge: "Santé", desc: "Accès aux soins de santé, RAMQ, cliniques réseau et innovations médicales." },
  { name: "Enseignement Supérieur & Recherche", badge: "Universités", desc: "Programmes d'études, bourses de recherche et vie étudiante sur les campus canadiens." },
  { name: "Tourisme Durable & Espaces Sauvages", badge: "Tourisme", desc: "Parcs nationaux Parcs Canada, écotourisme et préservation de la biodiversité." },
  { name: "Entrepreneuriat Francophone & PME", badge: "Affaires", desc: "Création d'entreprises, incubateurs technologiques et financement au Canada." },
  { name: "Urbanisme, Logement & Mobilité Douce", badge: "Villes", desc: "Planification urbaine, pistes cyclables, transports collectifs et accès au logement." },
  { name: "Agriculture Biologique & Terroirs", badge: "Terroirs", desc: "Circuits courts, production maraîchère écoresponsable et sécurité alimentaire." },
  { name: "Arts de la Scène, Cinéma & Festivités", badge: "Arts", desc: "Festivals francophones, cinéma d'auteur québécois et rayonnement culturel." },
  { name: "Changements Climatiques & Résilience", badge: "Climat", desc: "Adaptation aux aléas météorologiques extrêmes et gestion des ressources en eau." },
  { name: "Droits des Travailleurs & Normes du Travail", badge: "Droit", desc: "CNESST, conventions collectives, congés parentaux et équité salariale." },
  { name: "Sciences Océaniques & Fleuve Saint-Laurent", badge: "Maritime", desc: "Écosystème marin du golfe du Saint-Laurent, pêche durable et navigation côtière." },
  { name: "Linguistique & Francophonies des Amériques", badge: "Francophonie", desc: "Évolution du français québécois, acadien, ontarien et métis." },
  { name: "Grand Examen Blanc Final Spécial NCLC 10+", badge: "Examen Blanc", desc: "Simulation intensive de haut niveau pour maximiser les points Entrée Express." }
];

export const CE_SERIES_THEMES = [
  { name: "Session Officielle 2026", badge: "Officiel", desc: "Série officielle complète TCF Canada écrite de 39 questions." },
  { name: "Annales Presse & Médias Canadiens", badge: "Presse", desc: "Articles du Devoir, La Presse, Radio-Canada et communiqués gouvernementaux." },
  { name: "Économie, Emploi & Entrepreneuriat", badge: "Économie", desc: "Textes sur le marché du travail canadien, l'innovation et les offres d'emploi." },
  { name: "Société, Éducation & Citoyenneté", badge: "Société", desc: "Documents sur le système scolaire, la vie communautaire et le bénévolat." },
  { name: "Environnement, Faune & Territoire", badge: "Écologie", desc: "Articles sur les grands parcs naturels, les changements climatiques et l'Arctique." },
  { name: "Arts, Culture & Patrimoine Francophone", badge: "Culture", desc: "Critiques de films, festivals de Québec/Montréal et essais littéraires." },
  { name: "Sciences, Santé & Nouvelles Technologies", badge: "Sciences", desc: "Extraits scientifiques sur la santé publique, la médecine et l'IA." },
  { name: "Droit, Administration & Immigration", badge: "NCLC 7-10", desc: "Avis officiels d'IRCC, codes civils et règlements d'aménagement." },
  { name: "Opinions, Essais & Débats de Société", badge: "Débats", desc: "Tribunes libres et éditoriaux engagés nécessitant une analyse fine." },
  { name: "Francophonie Canadienne & Histoire", badge: "Histoire", desc: "Textes d'histoire du Québec, d'Acadie et des communautés francophones de l'Ouest." },
  { name: "Grand Examen Blanc Intensif", badge: "Examen Blanc", desc: "Épreuve blanche intégrale de 39 questions pour valider un score C1/C2." },
  // 15 Additional Series (Series 12 to 26)
  { name: "Stratégies Numériques & Cybersécurité", badge: "Numérique", desc: "Analyses sur la protection des données, le commerce électronique et la souveraineté technologique." },
  { name: "Transition Énergétique & Économie Circulaire", badge: "Transition", desc: "Rapports d'experts sur la décarbonation industrielle et le recyclage des minéraux critiques." },
  { name: "Politiques Publiques d'Immigration au Canada", badge: "Immigration", desc: "Directives ministérielles, seuils d'admission et intégration régionale des talents." },
  { name: "Systèmes Éducatifs & Pédagogie Active", badge: "Éducation", desc: "Études sur les cégeps, l'apprentissage expérientiel et la persévérance scolaire." },
  { name: "Santé Mentale, Bien-être & Milieux de Vie", badge: "Santé", desc: "Publications de santé publique sur la prévention du surmenage et la qualité de vie au travail." },
  { name: "Protection du Patrimoine Naturel & Fleuve", badge: "Patrimoine", desc: "Gestion des zones humides, conservation des bélugas et traités environnementaux." },
  { name: "Commerce Extérieur, ALENA & Accords Commerciaux", badge: "Commerce", desc: "Chroniques économiques sur les échanges bilatéraux, les droits de douane et les chaînes logistiques." },
  { name: "Architecture Durable & Logement Abordable", badge: "Habitat", desc: "Dossiers d'urbanisme sur les écocartiers, les coopératives d'habitation et le bâtiment vert." },
  { name: "Souveraineté Alimentaire & Innovations Agricoles", badge: "Agriculture", desc: "Textes sur l'agriculture verticale, la valorisation de la biomasse et l'agroforesterie." },
  { name: "Musées, Mémoire & Traditions Autochtones", badge: "Mémoire", desc: "Essais culturels sur la réconciliation, l'art inuit et les traditions orales." },
  { name: "Économie Sociale, Coopératives & Solidarité", badge: "Éco Sociale", desc: "Articles sur les caisses Desjardins, les mutuelles et l'entrepreneuriat d'impact social." },
  { name: "Droit du Travail & Évolution des Métiers", badge: "Droit Social", desc: "Analyses juridiques sur le droit à la déconnexion et les statuts des travailleurs de plateformes." },
  { name: "Géopolitique du Grand Nord & Arctique", badge: "Géopolitique", desc: "Défis de souveraineté dans les passages maritimes nordiques et surveillance climatique." },
  { name: "Rayonnement Mondial de la Littérature Francophone", badge: "Littérature", desc: "Critiques littéraires, prix francophones et voix contemporaines québécoises et africaines." },
  { name: "Grand Examen Blanc de Maîtrise Avancée", badge: "Examen Blanc", desc: "Épreuve complète finale de 39 questions avec grille de scoring NCLC 10+." }
];

// Rich data dictionaries for unique CO Questions generation (Q1 to Q39 per Series)
const CO_QUESTION_TEMPLATES: Record<number, (sNum: number) => {
  context: string;
  script: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
}> = {
  // A1 Questions (1 to 6)
  1: (sNum) => ({
    context: "Message vocal - Horaires d'ouverture d'un magasin",
    script: `Bonjour, le magasin de vêtements est ouvert du lundi au samedi de 9h00 à 18h00 sans interruption. Fermé le dimanche.`,
    questionText: `Quel jour le magasin est-il fermé ?`,
    options: [
      { id: "A", text: "Le dimanche." },
      { id: "B", text: "Le lundi." },
      { id: "C", text: "Le samedi." },
      { id: "D", text: "Tous les jours." }
    ],
    correct: "A",
    explanation: "Le message audio précise la fermeture le dimanche."
  }),
  2: (sNum) => ({
    context: "Message court d'un ami",
    script: `Salut Thomas ! Je suis désolé, je ne pourrai pas venir au cinéma ce soir à 20h. On se voit demain vers 15h au parc ?`,
    questionText: `Que propose l'ami pour se voir ?`,
    options: [
      { id: "A", text: "Au parc demain à 15h." },
      { id: "B", text: "Au cinéma ce soir à 20h." },
      { id: "C", text: "Au restaurant ce midi." },
      { id: "D", text: "À la maison lundi prochain." }
    ],
    correct: "A",
    explanation: "L'ami décale le rendez-vous au parc demain à 15h."
  }),
  3: (sNum) => ({
    context: "Annonce dans un supermarché",
    script: `Chers clients, le rayon boulangerie vous propose une promotion exceptionnelle : pour deux baguettes achetées, la troisième est gratuite !`,
    questionText: `Quelle est l'offre spéciale au rayon boulangerie ?`,
    options: [
      { id: "A", text: "La troisième baguette gratuite pour deux achetées." },
      { id: "B", text: "Tous les gâteaux à moitié prix." },
      { id: "C", text: "Un pain gratuit sans achat." },
      { id: "D", text: "Une réduction sur les boissons." }
    ],
    correct: "A",
    explanation: "L'annonce spécifie l'offre de la 3e baguette offerte."
  }),
  4: (sNum) => ({
    context: "Message du bureau de poste",
    script: `Bonjour, votre colis est arrivé au bureau de poste central. Vous pouvez venir le récupérer muni de votre pièce d'identité avant vendredi.`,
    questionText: `Que doit-on apporter pour retirer le colis ?`,
    options: [
      { id: "A", text: "Une pièce d'identité." },
      { id: "B", text: "Un chèque bancaire." },
      { id: "C", text: "Une attestation de domicile." },
      { id: "D", text: "Rien du tout." }
    ],
    correct: "A",
    explanation: "Le retrait nécessite d'être muni d'une pièce d'identité."
  }),
  5: (sNum) => ({
    context: "Dialogue de rue - Demande de direction",
    script: `– Pardon monsieur, où se trouve la pharmacie la plus proche ? – Allez tout droit, tournez à droite après la banque, elle est juste en face de la poste.`,
    questionText: `Où se situe la pharmacie ?`,
    options: [
      { id: "A", text: "En face de la poste, après la banque." },
      { id: "B", text: "À côté du cinéma central." },
      { id: "C", text: "Derrière la gare." },
      { id: "D", text: "Au premier étage du centre commercial." }
    ],
    correct: "A",
    explanation: "Le monsieur indique qu'elle est en face de la poste."
  }),
  6: (sNum) => ({
    context: "Message de réservation d'hôtel",
    script: `Bonjour, la réception du Grand Hôtel confirme votre chambre double pour deux nuits, du 12 au 14 août. Le petit-déjeuner est servi dès 7h.`,
    questionText: `À quelle heure le petit-déjeuner commence-t-il ?`,
    options: [
      { id: "A", text: "À 7h00." },
      { id: "B", text: "À 8h30." },
      { id: "C", text: "À 10h00." },
      { id: "D", text: "À 6h00." }
    ],
    correct: "A",
    explanation: "Le message indique que le petit-déjeuner est servi dès 7h."
  }),

  // A2 Questions (7 to 15)
  7: (sNum) => ({
    context: "Annonce dans la gare de train",
    script: `Attention s'il vous plaît, le train en provenance de Québec et à destination de Montréal aura un retard de 20 minutes en raison de travaux sur la voie.`,
    questionText: `Pourquoi le train est-il en retard ?`,
    options: [
      { id: "A", text: "En raison de travaux sur la voie." },
      { id: "B", text: "À cause d'une panne de moteur." },
      { id: "C", text: "En raison du mauvais temps." },
      { id: "D", text: "Par manque de voyageurs." }
    ],
    correct: "A",
    explanation: "L'annonce attribue le retard de 20 minutes aux travaux sur la voie."
  }),
  8: (sNum) => ({
    context: "Dialogue au restaurant",
    script: `– Avez-vous choisi votre plat ? – Oui, je vais prendre la soupe de poisson en entrée et le saumon grillé avec des légumes de saison.`,
    questionText: `Quel plat principal le client commande-t-il ?`,
    options: [
      { id: "A", text: "Le saumon grillé avec des légumes." },
      { id: "B", text: "La soupe de poisson." },
      { id: "C", text: "Un steak frites." },
      { id: "D", text: "Une salade César." }
    ],
    correct: "A",
    explanation: "Le saumon grillé est choisi comme plat principal, la soupe étant l'entrée."
  }),
  9: (sNum) => ({
    context: "Message vocal d'un collègue de travail",
    script: `Allô Sophie, la réunion de projet prévue cet après-midi à 14h est déplacée à la salle 204 au deuxième étage. N'oublie pas d'apporter le dossier client.`,
    questionText: `Où aura lieu la réunion de projet ?`,
    options: [
      { id: "A", text: "Dans la salle 204 au deuxième étage." },
      { id: "B", text: "À la cafétéria du rez-de-chaussée." },
      { id: "C", text: "Dans le bureau de la direction." },
      { id: "D", text: "En visioconférence à la maison." }
    ],
    correct: "A",
    explanation: "Le collègue indique que la réunion est déplacée salle 204."
  }),
  10: (sNum) => ({
    context: "Dialogue à la billetterie de musée",
    script: `– Bonjour, deux billets adultes pour l'exposition de peinture moderne s'il vous plaît. – Très bien, cela fera 24 dollars au total. Souhaitez-vous un audioguide ?`,
    questionText: `Combien coûtent les deux billets adultes ?`,
    options: [
      { id: "A", text: "24 dollars." },
      { id: "B", text: "12 dollars." },
      { id: "C", text: "30 dollars." },
      { id: "D", text: "15 dollars." }
    ],
    correct: "A",
    explanation: "La caissière annonce un total de 24 dollars pour les deux entrées."
  }),
  11: (sNum) => ({
    context: "Bulletin météo radio",
    script: `Demain matin sur la région, le ciel sera très nuageux avec quelques averses de pluie. Des éclaircies feront leur retour en fin d'après-midi avec 22 degrés.`,
    questionText: `Quel temps fait-il prévu pour demain matin ?`,
    options: [
      { id: "A", text: "Nuageux avec des averses de pluie." },
      { id: "B", text: "Grand soleil sans aucun nuage." },
      { id: "C", text: "De fortes chutes de neige." },
      { id: "D", text: "Un brouillard très dense." }
    ],
    correct: "A",
    explanation: "Le bulletin annonce un ciel nuageux et des averses le matin."
  }),
  12: (sNum) => ({
    context: "Conversation entre voisins",
    script: `– Bonjour Marc, nous organisons une fête des voisins ce samedi à partir de 18h dans la cour de l'immeuble. – Super idée ! Je peux apporter un gâteau au chocolat.`,
    questionText: `Que propose d'apporter le voisin pour la fête ?`,
    options: [
      { id: "A", text: "Un gâteau au chocolat." },
      { id: "B", text: "Des boissons fraîches." },
      { id: "C", text: "Des chaises pliantes." },
      { id: "D", text: "Une chaîne de musique." }
    ],
    correct: "A",
    explanation: "Le voisin Marc propose d'amener un gâteau au chocolat."
  }),
  13: (sNum) => ({
    context: "Message vocal d'une école primaire",
    script: `Bonjour, nous vous rappelons que la sortie au zoo aura lieu ce vendredi. N'oubliez pas de préparer un repas froid pour votre enfant et des chaussures de marche.`,
    questionText: `Que doivent fournir les parents pour la sortie scolaire ?`,
    options: [
      { id: "A", text: "Un repas froid et des chaussures de marche." },
      { id: "B", text: "Un maillot de bain et une serviette." },
      { id: "C", text: "Un dictionnaire de français." },
      { id: "D", text: "Une somme d'argent de 50 dollars." }
    ],
    correct: "A",
    explanation: "L'école demande un pique-nique froid et des chaussures adaptées."
  }),
  14: (sNum) => ({
    context: "Dialogue à la pharmacie",
    script: `– Voici votre sirop contre la toux. Vous devez en prendre une cuillère à soupe trois fois par jour après chaque repas, pendant cinq jours. – Merci beaucoup !`,
    questionText: `Comment le médicament doit-il être pris ?`,
    options: [
      { id: "A", text: "Une cuillère trois fois par jour après les repas." },
      { id: "B", text: "Une fois le soir uniquement avant de dormir." },
      { id: "C", text: "Toutes les heures sans s'arrêter." },
      { id: "D", text: "Deux cuillères avant d'aller au sport." }
    ],
    correct: "A",
    explanation: "La posologie expliquée est d'une cuillère 3 fois par jour après les repas."
  }),
  15: (sNum) => ({
    context: "Message de service après-vente",
    script: `Bonjour, votre lave-linge a été réparé par nos techniciens. Vous pouvez venir le chercher à notre atelier du centre-ville avant samedi 17h.`,
    questionText: `Quel appareil a été remis en état par l'atelier ?`,
    options: [
      { id: "A", text: "Le lave-linge." },
      { id: "B", text: "Le réfrigérateur." },
      { id: "C", text: "La télévision." },
      { id: "D", text: "Le four à micro-ondes." }
    ],
    correct: "A",
    explanation: "Le message confirme la réparation du lave-linge."
  }),

  // B1 Questions (16 to 24)
  16: (sNum) => ({
    context: "Chronique radio culturelle",
    script: `Le festival international du film d'animation ouvre ses portes cette semaine à Annecy. Plus de deux cents courts et longs métrages venus du monde entier seront projetés, avec une rétrospective dédiée cette année au cinéma canadien.`,
    questionText: `Quel pays est mis à l'honneur dans la rétrospective du festival ?`,
    options: [
      { id: "A", text: "Le Canada." },
      { id: "B", text: "Le Japon." },
      { id: "C", text: "La France." },
      { id: "D", text: "L'Italie." }
    ],
    correct: "A",
    explanation: "La chronique indique une rétrospective dédiée au cinéma canadien."
  }),
  17: (sNum) => ({
    context: "Interview d'un boulanger artisanal",
    script: `« Pour obtenir une croûte bien croustillante et une mie aérée, le secret réside dans une fermentation lente de 24 heures de la pâte au levain naturel. Nous bannissons tous les additifs industriels pour privilégier la farine locale de moulin. »`,
    questionText: `Quel élément garantit la qualité du pain selon le boulanger ?`,
    options: [
      { id: "A", text: "La fermentation lente au levain naturel et la farine locale." },
      { id: "B", text: "L'utilisation de levure chimique industrielle." },
      { id: "C", text: "Une cuisson très rapide à haute température." },
      { id: "D", text: "L'ajout de sucre raffiné dans la pâte." }
    ],
    correct: "A",
    explanation: "Le boulanger insiste sur la fermentation lente de 24h et la farine locale."
  }),
  18: (sNum) => ({
    context: "Reportage sur l'environnement urbain",
    script: `Afin d'encourager la biodiversité urbaine, la municipalité a décidé de transformer dix hectares d'anciens terrains industriels en parcs publics et jardins communautaires ouverts à tous les citoyens dès le printemps.`,
    questionText: `Quel est l'objectif principal de la conversion des terrains industriels ?`,
    options: [
      { id: "A", text: "Favoriser la biodiversité et créer des espaces verts citoyens." },
      { id: "B", text: "Construire un grand parking pour les voitures." },
      { id: "C", text: "Vendre les espaces à des promoteurs privés." },
      { id: "D", text: "Installer des usines de recyclage de plastique." }
    ],
    correct: "A",
    explanation: "Le reportage mentionne la création de parcs et jardins pour la biodiversité."
  }),
  19: (sNum) => ({
    context: "Discussion d'entreprise sur le télétravail",
    script: `« Notre entreprise a instauré un accord permettant deux jours de télétravail par semaine. La majorité des salariés apprécie le gain de temps dans les transports, bien que certains regrettent la baisse des échanges informels à la pause café. »`,
    questionText: `Quel inconvénient est soulevé concernant le télétravail ?`,
    options: [
      { id: "A", text: "La réduction des échanges informels entre collègues." },
      { id: "B", text: "La baisse systématique des salaires." },
      { id: "C", text: "L'obligation d'acheter son propre matériel informatique." },
      { id: "D", text: "L'augmentation du temps de transport quotidien." }
    ],
    correct: "A",
    explanation: "Certains salariés regrettent la diminution des échanges informels en présentiel."
  }),
  20: (sNum) => ({
    context: "Communiqué d'information administrative",
    script: `Le ministère des Transports rappelle aux automobilistes que le changement des pneus d'hiver est obligatoire avant le 1er décembre. Le non-respect de cette mesure est passible d'une amende de 200 dollars.`,
    questionText: `Quelle est la date limite pour installer ses pneus d'hiver ?`,
    options: [
      { id: "A", text: "Le 1er décembre." },
      { id: "B", text: "Le 15 novembre." },
      { id: "C", text: "Le 1er janvier." },
      { id: "D", text: "Le 31 octobre." }
    ],
    correct: "A",
    explanation: "La consigne réglementaire impose le changement obligatoire au 1er décembre."
  }),
  21: (sNum) => ({
    context: "Reportage sur les stages en entreprise",
    script: `Une récente étude démontre que les stages rémunérés augmentent de 40 % les chances d'embauche directe à la fin des études, par comparaison avec les stages non rémunérés qui offrent moins de perspectives de carrière.`,
    questionText: `Que révèle l'étude au sujet des stages rémunérés ?`,
    options: [
      { id: "A", text: "Ils favorisent nettement l'insertion professionnelle rapide." },
      { id: "B", text: "Ils sont de moins en moins recherchés par les étudiants." },
      { id: "C", text: "Ils durent toujours plus de trois ans." },
      { id: "D", text: "Ils empêchent l'obtention du diplôme universitaire." }
    ],
    correct: "A",
    explanation: "L'étude souligne un taux d'embauche 40% supérieur pour les stages rémunérés."
  }),
  22: (sNum) => ({
    context: "Émission radio sur le logement étudiant",
    script: `Face à la pénurie de logements universitaires, de plus en plus d'étudiants se tournent vers la cohabitation intergénérationnelle : loger chez une personne âgée en échange d'une présence rassurerante et d'un petit loyer modéré.`,
    questionText: `Quel est le principe de la cohabitation intergénérationnelle ?`,
    options: [
      { id: "A", text: "Offrir une présence à un aîné contre un loyer modéré." },
      { id: "B", text: "Acheter un appartement à plusieurs étudiants." },
      { id: "C", text: "Travailler gratuitement dans une maison de retraite." },
      { id: "D", text: "Louer une chambre d'hôtel à l'année." }
    ],
    correct: "A",
    explanation: "La cohabitation associe présence auprès d'un senior et loyer réduit."
  }),
  23: (sNum) => ({
    context: "Sondage de rue sur la consommation écoresponsable",
    script: `« De plus en plus de consommateurs privilégient les achats en vrac afin de réduire les emballages plastiques à la source, même si cela exige d'apporter ses propres récipients et de s'organiser différemment. »`,
    questionText: `Pourquoi les consommateurs optent-ils pour la vente en vrac ?`,
    options: [
      { id: "A", text: "Pour diminuer la quantité d'emballages plastiques." },
      { id: "B", text: "Parce que les produits sont périmés." },
      { id: "C", text: "Pour éviter de cuisiner chez soi." },
      { id: "D", text: "Parce que c'est obligatoire par la loi." }
    ],
    correct: "A",
    explanation: "La motivation exprimée est la réduction des déchets plastiques à la source."
  }),
  24: (sNum) => ({
    context: "Chronique santé et nutrition",
    script: `Les nutritionnistes recommandent de consommer des aliments riches en oméga-3 comme les poissons gras, les noix et l'huile de lin, reconnus pour leurs bienfaits sur la protection du système cardiovasculaire.`,
    questionText: `Quel bénéfice pour la santé apportent les oméga-3 ?`,
    options: [
      { id: "A", text: "La protection du système cardiovasculaire." },
      { id: "B", text: "L'amélioration immédiate de la vue." },
      { id: "C", text: "La guérison rapide des fractures osseuses." },
      { id: "D", text: "La prévention des maux de dents." }
    ],
    correct: "A",
    explanation: "La chronique vante l'effet protecteur des oméga-3 sur le cœur et les vaisseaux."
  }),

  // B2 Questions (25 to 32)
  25: (sNum) => ({
    context: "Débat radio - L'intelligence artificielle dans les écoles",
    script: `« L'intégration des outils génératifs d'intelligence artificielle dans l'enseignement secondaire suscite des débats passionnés. Si certains enseignants y voient un levier formidable pour personnaliser l'apprentissage, d'autres redoutent un affaiblissement de la pensée critique et de la capacité de rédaction autonome des élèves. »`,
    questionText: `Quelle est la crainte principale exprimée par certains enseignants ?`,
    options: [
      { id: "A", text: "Un déclin de la capacité de réflexion critique et de rédaction autonome." },
      { id: "B", text: "Une augmentation exorbitante des tarifs scolaires." },
      { id: "C", text: "Le remplacement complet des écoles par des ordinateurs." },
      { id: "D", text: "L'abandon des cours de mathématiques." }
    ],
    correct: "A",
    explanation: "Les détracteurs soulignent le risque d'érosion de la pensée autonome et de la rédaction."
  }),
  26: (sNum) => ({
    context: "Reportage sociologique sur l'emploi du temps des familles",
    script: `« La généralisation de la semaine de quatre jours dans plusieurs PME pilotes montre un bilan globalement positif : la productivité demeure stable tandis que le taux d'absentéisme chute de manière spectaculaire, favorisant un meilleur équilibre familial. »`,
    questionText: `Quel effet marquant la semaine de 4 jours a-t-elle produit dans les PME ?`,
    options: [
      { id: "A", text: "Une baisse notable de l'absentéisme sans perte de productivité." },
      { id: "B", text: "Une faillite rapide de la moitié des entreprises." },
      { id: "C", text: "Une démission massive des salariés." },
      { id: "D", text: "Une augmentation du temps de travail hebdomadaire." }
    ],
    correct: "A",
    explanation: "Le bilan montre un absentéisme en chute tout en maintenant la productivité."
  }),
  27: (sNum) => ({
    context: "Interview d'un économiste sur le pouvoir d'achat",
    script: `« La persistance des tensions inflationnistes contraint les ménages à modifier leurs arbitrages budgétaires. On observe une baisse des dépenses de loisirs et de vacances au profit des produits de première nécessité et de l'épargne de précaution. »`,
    questionText: `Comment les ménages s'adaptent-ils à l'inflation selon l'économiste ?`,
    options: [
      { id: "A", text: "En réduisant les dépenses superflues pour préserver l'essentiel et l'épargne." },
      { id: "B", text: "En augmentant considérablement leurs voyages à l'étranger." },
      { id: "C", text: "En vendant l'intégralité de leurs biens immobiliers." },
      { id: "D", text: "En arrêtant complètement d'acheter de la nourriture." }
    ],
    correct: "A",
    explanation: "L'ajustement se fait en coupant dans les loisirs au profit des besoins essentiels."
  }),
  28: (sNum) => ({
    context: "Reportage environnemental sur la biodiversité",
    script: `« La restauration des zones humides le long des fleuves majeurs constitue une stratégie efficace pour lutter contre les inondations récurrentes. En agissant comme de véritables éponges naturelles, ces écosystèmes absorbent les crues tout en abritant des espèces menacées. »`,
    questionText: `Quel rôle écologique majeur jouent les zones humides lors des intempéries ?`,
    options: [
      { id: "A", text: "Elles absorbent l'excès d'eau et limitent l'impact des inondations." },
      { id: "B", text: "Elles assèchent définitivement les cours d'eau avoisinants." },
      { id: "C", text: "Elles accélèrent l'érosion des sols agricoles." },
      { id: "D", text: "Elles empêchent toute végétation de pousser." }
    ],
    correct: "A",
    explanation: "Les zones humides jouent le rôle d'éponges naturelles absorbant les crues."
  }),
  29: (sNum) => ({
    context: "Débat d'urbanisme sur la densification des villes",
    script: `« Densifier les centres urbains permet de limiter l'étalement périphérique et de rentabiliser les réseaux de transports publics. Cependant, sans un apport équivalent en espaces verts de proximité, cette densification risque de dégrader la qualité de vie des résidents. »`,
    questionText: `Quelle condition est indispensable au succès de la densification urbaine ?`,
    options: [
      { id: "A", text: "La présence suffisante de parcs et d'espaces verts de proximité." },
      { id: "B", text: "L'interdiction totale de construire de nouveaux bâtiments." },
      { id: "C", text: "La suppression des transports en commun." },
      { id: "D", text: "L'éloignement des commerces hors du centre-ville." }
    ],
    correct: "A",
    explanation: "La création concomitante d'espaces verts est présentée comme la condition clé."
  }),
  30: (sNum) => ({
    context: "Reportage sur la télémédecine en zone rurale",
    script: `« L'implantation de cabines de téléconsultation connectées dans les communes éloignées des grands centres hospitaliers permet de pallier le manque de médecins généralistes, garantissant un diagnostic rapide pour les pathologies courantes. »`,
    questionText: `Quel problème la télémédecine permet-elle de résoudre dans les régions isolées ?`,
    options: [
      { id: "A", text: "La pénurie de praticiens de proximité." },
      { id: "B", text: "Le coût élevé des médicaments en pharmacie." },
      { id: "C", text: "L'absence de connexion Internet à haut débit." },
      { id: "D", text: "La surcharge des ambulances en ville." }
    ],
    correct: "A",
    explanation: "Elle pallie le manque de médecins généralistes dans les zones éloignées."
  }),
  31: (sNum) => ({
    context: "Interview d'un sociologue du travail",
    script: `« L'aspiration des jeunes générations à donner du sens à leur activité professionnelle bouscule les méthodes de management traditionnel. La quête de reconnaissance et le respect des valeurs éthiques priment désormais sur la seule progression hiérarchique. »`,
    questionText: `Qu'est-ce qui caractérise les nouvelles attentes professionnelles ?`,
    options: [
      { id: "A", text: "La recherche de sens, de reconnaissance et d'éthique au travail." },
      { id: "B", text: "Le désir exclusif de devenir dirigeant d'entreprise." },
      { id: "C", text: "L'abandon de toute prétention salariale." },
      { id: "D", text: "Le refus d'utiliser les nouvelles technologies." }
    ],
    correct: "A",
    explanation: "La recherche de sens et d'éthique passe avant le statut hiérarchique pur."
  }),
  32: (sNum) => ({
    context: "Chronique scientifique sur les énergies renouvelables",
    script: `« Le développement du stockage d'énergie par batteries de nouvelle génération constitue le maillon manquant pour surmonter l'intermittence des sources éoliennes et solaires, ouvrant la voie à une autonomie électrique décarbonée. »`,
    questionText: `Quel défi technique le stockage par batterie permet-il de relever ?`,
    options: [
      { id: "A", text: "Compenser l'intermittence de la production solaire et éolienne." },
      { id: "B", text: "Augmenter la consommation de pétrole raffiné." },
      { id: "C", text: "Réduire l'efficacité des panneaux photovoltaïques." },
      { id: "D", text: "Rendre le réseau électrique instable." }
    ],
    correct: "A",
    explanation: "Les batteries apportent la solution au problème de l'intermittence des énergies renouvelables."
  }),

  // C1 Questions (33 to 36)
  33: (sNum) => ({
    context: "Conférence universitaire sur la sociolinguistique",
    script: `« L'émergence des normes linguistiques au sein des espaces francophones polycentriques résulte d'une dynamique complexe d'appropriation locale. L'acceptation institutionnelle des régionalismes lexicaux contribue à légitimer la pluralité des usages sans pour autant compromettre l'intercompréhension globale. »`,
    questionText: `Quelle est l'analyse du conférencier sur la reconnaissance des régionalismes ?`,
    options: [
      { id: "A", text: "Elle valorise la diversité des usages tout en préservant la compréhension mutuelle." },
      { id: "B", text: "Elle entraîne le morcellement inévitable de la langue française." },
      { id: "C", text: "Elle interdit l'enseignement de la grammaire traditionnelle." },
      { id: "D", text: "Elle impose un parler unifié contrôlé par une seule académie." }
    ],
    correct: "A",
    explanation: "La légitimation des régionalismes enrichit la pluralité sans bloquer l'intercompréhension."
  }),
  34: (sNum) => ({
    context: "Interview d'un chercheur en sciences cognitives",
    script: `« Nos travaux sur la plasticité cérébrale démontrent que l'apprentissage tardif d'une seconde langue sollicite des réseaux neuronaux compensatoires distincts de ceux engagés lors de l'acquisition précoce. Cette flexibilité cognitive constitue un facteur protecteur avéré contre le déclin neurodégénératif. »`,
    questionText: `Quel bénéfice neurologique procure l'apprentissage d'une langue à l'âge adulte ?`,
    options: [
      { id: "A", text: "Un renforcement des réserves cognitives freinant le déclin neurologique." },
      { id: "B", text: "L'effacement automatique des souvenirs d'enfance." },
      { id: "C", text: "La détérioration des compétences en langue maternelle." },
      { id: "D", text: "La réduction de la mémoire de travail à court terme." }
    ],
    correct: "A",
    explanation: "La plasticité mobilisée protège contre le déclin lié au vieillissement."
  }),
  35: (sNum) => ({
    context: "Débat académique sur la gouvernance des données",
    script: `« La concentration monopolistique des infrastructures de données par un nombre restreint d'acteurs transnationaux soulève des défis majeurs en matière de souveraineté numérique. La création de communs numériques et l'interopérabilité des plateformes apparaissent indispensables pour restaurer l'autonomie stratégique des États. »`,
    questionText: `Quelle solution le débat préconise-t-il face au monopole des géants du numérique ?`,
    options: [
      { id: "A", text: "Le développement d'infrastructures communes et l'interopérabilité." },
      { id: "B", text: "La fermeture définitive de tous les réseaux informatiques." },
      { id: "C", text: "L'abandon des réglementations sur les données personnelles." },
      { id: "D", text: "La soumission intégrale aux conditions des multinationales." }
    ],
    correct: "A",
    explanation: "L'autonomie passe par les communs numériques et des standards interopérables."
  }),
  36: (sNum) => ({
    context: "Analyse prospective d'un démographe",
    script: `« L'inversion de la pyramide des âges impose un réexamen fondamental de la solidarité intergénérationnelle. L'allongement de l'espérance de vie en bonne santé invite à repenser les cycles de formation, de travail et de retraite non plus comme une succession rigide mais comme des parcours modulaires tout au long de l'existence. »`,
    questionText: `Quelle transformation sociétale le démographe préconise-t-il ?`,
    options: [
      { id: "A", text: "L'adoption de parcours de vie flexibilisés et modulaires." },
      { id: "B", text: "Le maintien strict et immuable des tranches d'âge traditionnelles." },
      { id: "C", text: "La suppression systématique des prestations de retraite." },
      { id: "D", text: "L'isolement institutionnel des personnes âgées." }
    ],
    correct: "A",
    explanation: "L'auteur préconise de dépasser la rigidité au profit de trajectoires modulaires tout au long de la vie."
  }),

  // C2 Questions (37 to 39)
  37: (sNum) => ({
    context: "Séminaire de philosophie politique",
    script: `« La tension dialectique entre liberté individuelle et justice redistributive réside dans la définition même du contrat social. Loin de s'exclure, l'équité institutionnelle constitue la condition première de l'exercice effectif de l'autonomie citoyenne, préservant la collectivité de l'aliénation marchande. »`,
    questionText: `Quelle relation l'intervenant établit-il entre équité sociale et liberté individuelle ?`,
    options: [
      { id: "A", text: "L'équité institutionnelle garantit l'exercice réel de la liberté citoyenne." },
      { id: "B", text: "La liberté individuelle détruit inévitablement la justice sociale." },
      { id: "C", text: "Le contrat social est une illusion sans fondement." },
      { id: "D", text: "L'économie de marché doit remplacer l'État de droit." }
    ],
    correct: "A",
    explanation: "L'équité est présentée comme la condition fondamentale de la liberté réelle des citoyens."
  }),
  38: (sNum) => ({
    context: "Communication académique en linguistique historique",
    script: `« L'analyse diachronique des mutations phonologiques révèle comment les facteurs de prestige sociolinguistique orientent la régularisation des paradigmes morphes syntaxiques. La résistance des formes archaïques s'explique souvent par leur valeur de marqueur identitaire au sein d'élites lettrées. »`,
    questionText: `Pourquoi certaines formes archaïques persistent-elles dans la langue ?`,
    options: [
      { id: "A", text: "En raison de leur fonction de marqueur social et identitaire d'élite." },
      { id: "B", text: "Parce que les locuteurs sont incapables d'apprendre les formes modernes." },
      { id: "C", text: "En raison d'une interdiction légale de faire évoluer la grammaire." },
      { id: "D", text: "Parce que la phonétique n'a jamais changé au cours de l'histoire." }
    ],
    correct: "A",
    explanation: "La persistance s'explique par la valeur identitaire et le prestige sociolinguistique."
  }),
  39: (sNum) => ({
    context: "Exposé épistémologique sur l'éthique de la recherche",
    script: `« La neutralité axiologique du chercheur ne saurait signifier une indifférence aux retombées éthiques et politiques de ses découvertes. L'exigence de rigueur scientifique impose une réflexivité permanente sur les présupposés idéologiques qui sous-tendent la formulation même des hypothèses de recherche. »`,
    questionText: `Que requiert la véritable rigueur scientifique selon l'épistémologue ?`,
    options: [
      { id: "A", text: "Une démarche réflexive sur les biais et présupposés idéologiques des hypothèses." },
      { id: "B", text: "L'ignorance délibérée des conséquences sociales de la recherche." },
      { id: "C", text: "L'abandon complet de la méthode expérimentale." },
      { id: "D", text: "La soumission de la science aux impératifs commerciaux immédiats." }
    ],
    correct: "A",
    explanation: "L'auteur appelle à une réflexivité critique continue sur les présupposés idéologiques des chercheurs."
  })
};

// Rich data dictionaries for unique CE Questions generation (Q1 to Q39 per Series)
const CE_QUESTION_TEMPLATES: Record<number, (sNum: number) => {
  title: string;
  content: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
}> = {
  // A1 Questions (1 to 6)
  1: (sNum) => ({
    title: "Petite annonce - Vente de vélo",
    content: "A vendre : vélo de ville noir, état neuf, parfait pour les trajets quotidiens. Prix : 90 $. Contactez Marc au 514-555-0199.",
    questionText: "Quel est le prix du vélo ?",
    options: [
      { id: "A", text: "90 $." },
      { id: "B", text: "500 $." },
      { id: "C", text: "Gratuit." },
      { id: "D", text: "150 $." }
    ],
    correct: "A",
    explanation: "Le texte indique clairement un prix de 90 $."
  }),
  2: (sNum) => ({
    title: "Message sur le frigo - Consigne ménagère",
    content: "S'il vous plaît, pensez à sortir les poubelles de recyclage le mardi soir. Le camion passe tôt le mercredi matin.",
    questionText: "Quand faut-il sortir le recyclage ?",
    options: [
      { id: "A", text: "Le mardi soir." },
      { id: "B", text: "Le vendredi après-midi." },
      { id: "C", text: "Le dimanche midi." },
      { id: "D", text: "Le jeudi matin." }
    ],
    correct: "A",
    explanation: "La note demande de sortir le bac le mardi soir."
  }),
  3: (sNum) => ({
    title: "Invitation - Anniversaire d'Émilie",
    content: "Je fête mes 30 ans samedi prochain à la salle communautaire dès 19h. Apportez votre bonne humeur ! Merci de répondre avant mercredi.",
    questionText: "Jusqu'à quel jour faut-il confirmer sa présence ?",
    options: [
      { id: "A", text: "Avant mercredi." },
      { id: "B", text: "Le soir même à 19h." },
      { id: "C", text: "Dimanche matin." },
      { id: "D", text: "Dans un mois." }
    ],
    correct: "A",
    explanation: "L'invitation précise de répondre avant mercredi."
  }),
  4: (sNum) => ({
    title: "Panneau d'information - Parking du centre sportif",
    content: "Stationnement réservé exclusivement aux membres du club de sport. Limite maximale de 3 heures sous peine d'amende.",
    questionText: "Combien de temps peut-on rester garé au maximum ?",
    options: [
      { id: "A", text: "3 heures maximum." },
      { id: "B", text: "Toute la journée sans limite." },
      { id: "C", text: "30 minutes seulement." },
      { id: "D", text: "La nuit uniquement." }
    ],
    correct: "A",
    explanation: "Le panneau fixe la limite de stationnement à 3 heures."
  }),
  5: (sNum) => ({
    title: "Affiche - Cours de cuisine italienne",
    content: "Apprenez à faire vos pâtes fraîches maison ! Atelier tous les samedis de 10h à 12h. Matériel et ingrédients fournis. Inscription sur place.",
    questionText: "Quand l'atelier de cuisine a-t-il lieu ?",
    options: [
      { id: "A", text: "Les samedis de 10h à 12h." },
      { id: "B", text: "Tous les soirs en semaine." },
      { id: "C", text: "Un dimanche sur deux." },
      { id: "D", text: "Pendant les vacances d'été uniquement." }
    ],
    correct: "A",
    explanation: "L'affiche indique les samedis matin de 10h à 12h."
  }),
  6: (sNum) => ({
    title: "Pancarte de magasin - Soldes d'hiver",
    content: "Grandes soldes : -50 % sur tout le rayon manteaux et bottes d'hiver jusqu'au 28 février. Profitez-en vite !",
    questionText: "Quelle réduction est proposée sur les manteaux ?",
    options: [
      { id: "A", text: "Moitié prix (-50 %)." },
      { id: "B", text: "10 % de réduction." },
      { id: "C", text: "Un article acheté, un offert." },
      { id: "D", text: "Aucune réduction." }
    ],
    correct: "A",
    explanation: "La pancarte indique un rabais de -50 %."
  }),

  // A2 Questions (7 to 15) — 65 to 95 words
  7: (sNum) => ({
    title: "Courriel professionnel - Demande de congés",
    content: "Bonjour Madame la Directrice,\n\nJe sollicite par la présente l'autorisation de prendre une semaine de congé payé du 10 au 17 juillet prochain afin de participer à un important événement familial en dehors de la ville. Durant mon absence, la continuité de mes dossiers urgents sera intégralement assurée par mon collègue Pierre, avec qui j'ai déjà préparé un point d'étape complet.\n\nJe reste joignable par téléphone en cas de nécessité impérieuse et vous remercie par avance de votre accord.",
    questionText: "Qui prendra le relais sur les dossiers pendant les vacances ?",
    options: [
      { id: "A", text: "Son collègue Pierre." },
      { id: "B", text: "La directrice elle-même." },
      { id: "C", text: "Un stagiaire d'été." },
      { id: "D", text: "Personne, les dossiers seront bloqués." }
    ],
    correct: "A",
    explanation: "Le courriel spécifie que Pierre assurera le suivi."
  }),
  8: (sNum) => ({
    title: "Règlement intérieur - Résidence étudiante",
    content: "Bienvenue à la résidence universitaire du Parc. Pour garantir des conditions d'étude agréables et le respect du sommeil de l'ensemble des occupants, le silence est strictement exigé dans les couloirs, les cuisines partagées et les chambres à partir de 22h00.\n\nLes réunions festives sont interdites durant toute la semaine universitaire, du dimanche soir au jeudi inclus. Toute personne ne respectant pas ces règles simples s'expose à un avertissement écrit de la direction.",
    questionText: "À quelle heure le calme doit-il être respecté ?",
    options: [
      { id: "A", text: "À partir de 22h00." },
      { id: "B", text: "À minuit." },
      { id: "C", text: "Toute la journée à 100 %." },
      { id: "D", text: "Dès 18h00." }
    ],
    correct: "A",
    explanation: "Le règlement fixe la consigne de silence à 22h00."
  }),
  9: (sNum) => ({
    title: "Notice d'information - Travaux dans le quartier",
    content: "Chers riverains, des travaux importants de réfection de la chaussée et des conduites d'eau auront lieu rue Saint-Denis durant toute la semaine prochaine, de 7h30 à 17h00.\n\nPendant cette période, la circulation automobile ainsi que le stationnement seront totalement déviés par le boulevard Saint-Laurent. Toutefois, l'ensemble des trottoirs demeure dégagé et accessible aux piétons afin de préserver l'accès aux commerces de proximité.",
    questionText: "Qui peut continuer à circuler sur la rue Saint-Denis ?",
    options: [
      { id: "A", text: "Les piétons sur les trottoirs." },
      { id: "B", text: "Les autobus et gros camions." },
      { id: "C", text: "Toutes les voitures individuelles." },
      { id: "D", text: "Les cyclistes uniquement." }
    ],
    correct: "A",
    explanation: "La notice indique que les piétons conservent l'accès aux trottoirs."
  }),
  10: (sNum) => ({
    title: "Dépliant touristique - Visite guidée du Vieux-Port",
    content: "Partez à la découverte de trois siècles d'histoire maritime grâce à notre nouveau circuit pédestre commenté dans le quartier du Vieux-Port. Accompagnés d'un guide passionné, vous explorerez les anciens entrepôts réhabilités et les quais historiques pendant une promenade d'une durée de 2 heures.\n\nLe départ a lieu tous les jours sans exception à 14h précises devant l'entrée principale de l'hôtel de ville. Pensez à porter des chaussures confortables.",
    questionText: "Combien de temps dure la visite guidée ?",
    options: [
      { id: "A", text: "2 heures." },
      { id: "B", text: "Une journée entière." },
      { id: "C", text: "30 minutes." },
      { id: "D", text: "5 heures." }
    ],
    correct: "A",
    explanation: "Le circuit pédestre guidé a une durée annoncée de 2 heures."
  }),
  11: (sNum) => ({
    title: "Message d'information - Annulation de spectacle",
    content: "Chers spectateurs,\n\nEn raison d'une soudaine extinction de voix de l'artiste principal survenue ce matin, nous sommes contraints de reporter au mois prochain le concert acoustique prévu ce vendredi soir au Grand Théâtre.\n\nVotre billet actuel demeure automatiquement valable pour la nouvelle date qui vous sera communiquée lundi par courriel. Si ce report ne vous convient pas, un remboursement intégral reste possible sur simple demande au guichet.",
    questionText: "Pourquoi le concert a-t-il été reporté ?",
    options: [
      { id: "A", text: "L'artiste est souffrant (problème de voix)." },
      { id: "B", text: "La salle a subi un dégât des eaux." },
      { id: "C", text: "Pas assez de places n'ont été vendues." },
      { id: "D", text: "Les conditions météo étaient mauvaises." }
    ],
    correct: "A",
    explanation: "Le motif mentionné est l'extinction de voix de l'artiste."
  }),
  12: (sNum) => ({
    title: "Fiche conseil - Entretien d'une plante verte d'intérieur",
    content: "Pour garder votre plante verte en pleine santé toute l'année, installez-la dans une pièce lumineuse sans soleil direct brûlant. Arrosez modérément la terre une fois par semaine durant les mois d'hiver, puis augmentez la fréquence à deux apports par semaine en été.\n\nAttention : veillez à toujours vider le surplus et à ne jamais laisser d'eau stagnante au fond de la coupelle afin d'éviter le pourrissement progressif des racines.",
    questionText: "Quel risque court la plante si l'eau stagne dans la coupelle ?",
    options: [
      { id: "A", text: "Le pourrissement de ses racines." },
      { id: "B", text: "Le changement de couleur des fleurs." },
      { id: "C", text: "Une pousse trop rapide." },
      { id: "D", text: "Aucun risque particulier." }
    ],
    correct: "A",
    explanation: "La fiche alerte sur le risque de pourrissement des racines."
  }),
  13: (sNum) => ({
    title: "Annonce d'emploi - Serveur en restauration",
    content: "Le Bistrot du Marché, situé au cœur du centre-ville près du métro, recherche un serveur ou une serveuse dynamique et souriante pour compléter son équipe de salle. Les candidats doivent posséder au moins un an d'expérience récente en service à table.\n\nNous proposons un contrat stable avec horaires de soir du jeudi au dimanche inclus, repas fournis et pourboires partagés. Merci d'envoyer votre curriculum vitæ par courriel dès cette semaine.",
    questionText: "Quelle condition est exigée pour postuler ?",
    options: [
      { id: "A", text: "Avoir au minimum un an d'expérience en service." },
      { id: "B", text: "Parler obligatoirement cinq langues." },
      { id: "C", text: "Posséder son propre véhicule de livraison." },
      { id: "D", text: "Être diplômé d'une école de gestion." }
    ],
    correct: "A",
    explanation: "L'annonce demande au moins un an d'expérience."
  }),
  14: (sNum) => ({
    title: "Bulletin de santé publique - Prévention de la grippe",
    content: "À l'approche de la saison froide, la direction régionale de santé publique rappelle quelques gestes simples pour limiter la transmission des virus respiratoires hivernaux. Lavez-vous soigneusement les mains à l'eau et au savon pendant au moins vingt secondes après chaque trajet en transport.\n\nIl est également recommandé d'aérer vos pièces de vie dix minutes par jour même en hiver, et de vous faire vacciner gratuitement en pharmacie si vous êtes une personne vulnérable.",
    questionText: "Combien de temps faut-il aérer les pièces selon les recommandations ?",
    options: [
      { id: "A", text: "10 minutes par jour." },
      { id: "B", text: "Toute la nuit." },
      { id: "C", text: "Deux heures consécutives." },
      { id: "D", text: "Une fois par mois." }
    ],
    correct: "A",
    explanation: "Le bulletin conseille une aération de 10 minutes quotidiennes."
  }),
  15: (sNum) => ({
    title: "Note de la bibliothèque municipale",
    content: "Chers abonnés, votre carte de bibliothèque vous donne désormais accès à l'ensemble de nos cinq succursales sans frais supplémentaires. Sur présentation de votre carte valide, vous pouvez emprunter simultanément jusqu'à 8 livres et 3 DVD pour une durée maximale de 3 semaines.\n\nEn cas de retard lors de la restitution, une pénalité de 0,50 dollar par jour et par document sera appliquée, sauf si vous prolongez votre prêt en ligne avant l'échéance.",
    questionText: "Combien de livres peut-on emprunter au maximum ?",
    options: [
      { id: "A", text: "8 livres." },
      { id: "B", text: "3 livres." },
      { id: "C", text: "15 livres." },
      { id: "D", text: "Illimité." }
    ],
    correct: "A",
    explanation: "La limite fixée par la note est de 8 livres simultanés."
  }),

  // B1 Questions (16 to 24) — 125 to 170 words
  16: (sNum) => ({
    title: "Article de presse - Le boom du compostage urbain",
    content: "Afin de réduire de 30 % le volume des ordures ménagères envoyées vers les sites d'enfouissement d'ici trois ans, la municipalité accélère cette année le déploiement de bacs de compostage collectif au pied des immeubles résidentiels. Jusqu'à présent réservée aux maisons individuelles dotées d'un jardin, cette pratique écologique séduit désormais de plus en plus de locataires en centre-ville.\n\nPour assurer le succès de la démarche et éviter les nuisances olfactives, des ambassadeurs municipaux interviennent chaque semaine dans les cours d'immeubles pour expliquer quels restes alimentaires peuvent être déposés. Les foyers volontaires reçoivent un bioseau aéré gratuit équipé de filtres au charbon ainsi qu'un guide pratique illustré. Le compost mûr produit au bout de six mois sera ensuite redistribué aux jardins communautaires et aux espaces verts du quartier, bouclant ainsi un cycle vertueux au service de l'environnement local.",
    questionText: "Quel objectif vise la municipalité avec le compostage collectif ?",
    options: [
      { id: "A", text: "Diminuer les déchets ménagers enfouis de près de 30 %." },
      { id: "B", text: "Interdire l'achat de fruits et légumes." },
      { id: "C", text: "Augmenter la taxe d'enlèvement des ordures." },
      { id: "D", text: "Fermer les déchetteries publiques." }
    ],
    correct: "A",
    explanation: "Le but est la réduction de 30 % du volume de déchets enfouis."
  }),
  17: (sNum) => ({
    title: "Lettre d'information - Réorganisation des transports urbains",
    content: "Madame, Monsieur, la Société de transport métropolitaine procède dès le mois prochain à une refonte importante de son réseau afin de mieux relier les quartiers périphériques aux bassins d'emploi en plein essor. À ce titre, la ligne d'autobus 15 étendra son parcours sur quatre kilomètres supplémentaires jusqu'au nouveau pôle industriel et technologique de l'Est.\n\nCette modification stratégique permettra chaque matin à plus de deux mille salariés et apprentis de se rendre directement au travail en transport collectif sans correspondance coûteuse en temps, tout en réduisant sensiblement les embouteillages chroniques observés aux heures de pointe sur l'artère principale. Parallèlement, la fréquence de passage sera portée à un bus toutes les huit minutes entre 6h30 et 9h30. Les nouveaux horaires détaillés ainsi que le plan des arrêts rénovés sont consultables dès aujourd'hui sur notre application mobile.",
    questionText: "Quel avantage apportera l'extension de la ligne 15 ?",
    options: [
      { id: "A", text: "Faciliter l'accès au pôle industriel et désengorger le trafic." },
      { id: "B", text: "Supprimer tous les parkings gratuits." },
      { id: "C", text: "Augmenter le prix du billet unitaire." },
      { id: "D", text: "Réduire le nombre de bus en circulation." }
    ],
    correct: "A",
    explanation: "L'extension dessert 2 000 salariés et réduit les bouchons."
  }),
  18: (sNum) => ({
    title: "Communiqué officiel - Bourses pour l'apprentissage du français",
    content: "Soucieux d'accélérer l'intégration sociale et économique des personnes nouvellement installées sur le territoire, le gouvernement provincial annonce aujourd'hui le renforcement de son programme d'aide financière destiné à la francisation. Toute personne résidant légalement dans la province et inscrite à des cours de français à temps complet dans un centre agréé pourra désormais recevoir une allocation hebdomadaire majorée, complétée au besoin par une indemnité de frais de garde pour ses jeunes enfants.\n\nCette mesure concrète répond à un constat fréquent sur le terrain : de nombreux adultes motivés devaient auparavant interrompre prématurément leur apprentissage linguistique pour accepter des petits emplois peu qualifiés afin de subvenir aux besoins quotidiens de leur famille. Grâce à ce soutien financier amélioré, les apprenants peuvent se consacrer pleinement à la maîtrise de la langue pendant plusieurs mois et accéder ensuite à des postes correspondant réellement à leurs qualifications initiales.",
    questionText: "Pourquoi une aide financière est-elle accordée aux apprenants ?",
    options: [
      { id: "A", text: "Pour soutenir leur subsistance pendant leur apprentissage du français." },
      { id: "B", text: "Pour les inciter à quitter la province." },
      { id: "C", text: "Pour financer l'achat d'un logement propriétaire." },
      { id: "D", text: "Pour payer leurs impôts sur le revenu." }
    ],
    correct: "A",
    explanation: "Le soutien financier aide à subvenir aux besoins pendant la francisation."
  }),
  19: (sNum) => ({
    title: "Article de journal - Le renouveau de la lecture chez les jeunes",
    content: "On entend souvent dire que les écrans et les courtes vidéos détournent irrémédiablement les jeunes générations du livre papier. Pourtant, les chiffres publiés cette semaine par le syndicat des libraires indépendants viennent nuancer ce constat pessimiste. Contrairement aux idées reçues, les adolescents âgés de 13 à 18 ans lisent aujourd'hui davantage d'ouvrages de fiction qu'il y a dix ans.\n\nCe regain d'intérêt s'explique largement par l'influence des recommandations littéraires partagées avec enthousiasme sur les réseaux sociaux par d'autres jeunes passionnés. Les romans jeunesse d'aventure, les récits fantastiques et les bandes dessinées engagées enregistrent des ventes record en magasin, obligeant même certains éditeurs à multiplier les réimpressions. Les libraires constatent d'ailleurs que ces nouveaux lecteurs poussent volontiers la porte des boutiques physiques pour discuter de leurs lectures préférées et demander conseil à leurs pairs.",
    questionText: "Quel facteur explique la hausse de la lecture chez les ados ?",
    options: [
      { id: "A", text: "L'influence des recommandations sur les réseaux sociaux." },
      { id: "B", text: "L'interdiction des téléphones portables." },
      { id: "C", text: "La baisse du prix des livres électroniques." },
      { id: "D", text: "L'obligation de lire à l'école le week-end." }
    ],
    correct: "A",
    explanation: "Le texte attribue le succès du livre au partage sur les réseaux sociaux."
  }),
  20: (sNum) => ({
    title: "Chronique économie - L'essor de la seconde main",
    content: "Longtemps cantonnée aux marchés aux puces du dimanche ou à quelques friperies confidentielles, la vente de vêtements et d'objets de seconde main s'impose désormais comme un véritable phénomène commercial grand public. Dans les grandes artères commerciales comme sur les plateformes numériques spécialisées, les ventes d'occasion progressent trois fois plus vite que celles du textile neuf.\n\nPorté à la fois par des considérations écologiques face à l'impact polluant de l'industrie textile et par des impératifs budgétaires liés à la hausse du coût de la vie, ce secteur attire une clientèle très variée d'étudiants, de jeunes parents et de cadres urbains. Tous souhaitent renouveler leur garde-robe de manière plus responsable, privilégier des matières durables comme la laine ou le coton épais, sans pour autant sacrifier leur équilibre financier mensuel.",
    questionText: "Quelles sont les deux motivations majeures des acheteurs de seconde main ?",
    options: [
      { id: "A", text: "Des soucis d'économie financière et d'écoresponsabilité." },
      { id: "B", text: "La peur des magasins neufs et le manque de choix." },
      { id: "C", text: "L'obligation légale de porter du vintage." },
      { id: "D", text: "La fermeture des centres commerciaux." }
    ],
    correct: "A",
    explanation: "Le texte mentionne les facteurs écologiques et budgétaires."
  }),
  21: (sNum) => ({
    title: "Fiche d'orientation - Les métiers de la cybersécurité",
    content: "Face à la multiplication spectaculaire des piratages informatiques, des rançongiciels et des vols de données visant aussi bien les hôpitaux publics que les petites entreprises familiales, la demande en spécialistes de la protection numérique connaît une croissance sans précédent. Selon les observatoires de l'emploi, des milliers de postes restent actuellement vacants faute de candidats suffisamment formés.\n\nPour combler ce déficit stratégique, les collèges techniques et universités multiplient les passerelles de formation courte permettant aux diplômés en informatique, mais aussi à des professionnels en reconversion dotés d'un esprit analytique, de maîtriser l'audit des réseaux et la détection des failles. Ce secteur d'avenir garantit aujourd'hui des rémunérations particulièrement attractives ainsi que de solides perspectives d'évolution professionnelle vers la gestion des risques et le conseil en souveraineté numérique.",
    questionText: "Pourquoi les profils en cybersécurité sont-ils très recherchés ?",
    options: [
      { id: "A", text: "Pour contrer la hausse des piratages informatiques." },
      { id: "B", text: "Parce que le matériel informatique devient gratuit." },
      { id: "C", text: "Pour remplacer l'ensemble des réseaux téléphoniques." },
      { id: "D", text: "En raison du déclin de l'utilisation d'Internet." }
    ],
    correct: "A",
    explanation: "La demande s'explique par la hausse de la menace de piratage."
  }),
  22: (sNum) => ({
    title: "Avis à la population - Protection de la faune locale",
    content: "Chaque printemps, les falaises et les zones humides de la réserve naturelle côtière accueillent plusieurs milliers d'oiseaux migrateurs venus y bâtir leur nid après un voyage éprouvant de plusieurs milliers de kilomètres. Afin de protéger cette étape critique de nidification et d'éviter que les couvées ne soient abandonnées sous l'effet du dérangement humain ou des chiens non tenus en laisse, l'accès à certains sentiers côtiers du parc est temporairement restreint du 15 avril au 31 mai.\n\nDurant ces six semaines sensibles, les promeneurs et cyclistes restent les bienvenus dans le domaine, mais ils sont invités à emprunter les parcours de contournement soigneusement balisés en forêt. Des observatoires en bois dotés de longues-vues gratuites ont été aménagés à distance sécuritaire pour permettre au public d'admirer les oiseaux sans troubler leur quiétude.",
    questionText: "Pourquoi l'accès à certains sentiers du parc est-il limité ?",
    options: [
      { id: "A", text: "Pour préserver la période de nidification des oiseaux." },
      { id: "B", text: "En raison de la présence de chasseurs." },
      { id: "C", text: "Parce que les chemins sont enneigés." },
      { id: "D", text: "Pour y organiser des courses de VTT." }
    ],
    correct: "A",
    explanation: "La restriction temporaire vise à protéger la nidification aviaire."
  }),
  23: (sNum) => ({
    title: "Article de magazine - Le retour du travail du bois en ébénisterie",
    content: "Après des années marquées par la prédominance du mobilier industriel standardisé et des métiers purement administratifs, l'artisanat d'art connaît un vif regain d'intérêt auprès de jeunes travailleurs diplômés en quête de sens. Lassés par les écrans omniprésents et par l'abstraction de certaines tâches de bureau, de nombreux trentenaires entreprennent une reconversion professionnelle complète vers les ateliers d'ébénisterie créative.\n\nDésireux de concevoir et de fabriquer des objets durables de leurs propres mains à partir d'essences locales, ils acceptent souvent une baisse temporaire de revenus le temps de valider leur diplôme technique et d'acquérir les gestes précis du rabot ou de l'assemblage traditionnel. Plusieurs ateliers partagés ouvrent d'ailleurs leurs portes en ville pour permettre à ces nouveaux artisans de mutualiser des machines coûteuses et de répondre ensemble à des commandes sur mesure.",
    questionText: "Qu'est-ce qui motive les reconversions vers l'ébénisterie ?",
    options: [
      { id: "A", text: "Le désir de créer des objets durables par un travail manuel." },
      { id: "B", text: "L'obligation d'exercer un métier manuel." },
      { id: "C", text: "La baisse des prix du bois d'œuvre." },
      { id: "D", text: "L'impossibilité de travailler sur ordinateur." }
    ],
    correct: "A",
    explanation: "Les reconvertis recherchent la fabrication manuelle d'objets durables."
  }),
  24: (sNum) => ({
    title: "Guide de prévention - La santé au travail sur écran",
    content: "Avec l'essor des emplois de bureau et du travail à domicile, un grand nombre de salariés passe désormais plus de huit heures par jour devant un poste informatique, souvent sans aménagement ergonomique adapté. Or, cette exposition prolongée aux écrans peut provoquer rapidement une fatigue visuelle marquée, des maux de tête récurrents ainsi que des douleurs cervicales et lombaires persistantes.\n\nPour prévenir ces troubles musculosquelettiques avant qu'ils ne deviennent chroniques, les médecins du travail recommandent des gestes simples mais réguliers. Il est fortement conseillé d'observer une courte pause de 5 minutes toutes les heures pour porter le regard au loin, de bien régler l'éclairage ambiant afin d'éviter les reflets, et d'ajuster avec soin la hauteur de son moniteur exactement au niveau des yeux.",
    questionText: "Quelle recommandation est donnée pour préserver sa vue au bureau ?",
    options: [
      { id: "A", text: "Faire une courte pause toutes les heures et régler l'écran." },
      { id: "B", text: "Travailler dans l'obscurité totale sans lumière." },
      { id: "C", text: "Ne jamais éteindre son ordinateur pendant la nuit." },
      { id: "D", text: "Porter des lunettes de soleil en permanence." }
    ],
    correct: "A",
    explanation: "Le guide recommande des pauses horaires de 5 minutes et un bon réglage de l'écran."
  }),

  // B2 Questions (25 to 32) — 195 to 245 words
  25: (sNum) => ({
    title: "Tribune - L'impact de la numérisation sur les services bancaires",
    content: "Depuis une décennie, la fermeture progressive des succursales bancaires physiques au profit des applications mobiles et des guichets automatisés a profondément transformé la relation entre les établissements financiers et les citoyens. Pour les banques, cette dématérialisation quasi totale représente une réduction substantielle des coûts immobiliers et permet d'offrir des opérations instantanées vingt-quatre heures sur vingt-quatre, à la grande satisfaction d'une clientèle jeune, urbaine et familière des outils numériques.\n\nCependant, cette évolution rapide s'accompagne d'un coût social trop souvent sous-estimé dans les bilans comptables. Dans de nombreuses petites communes rurales, la disparition du dernier bureau de quartier prive les habitants les moins mobiles d'un interlocuteur humain de confiance pour gérer leur épargne ou déjouer les tentatives de fraude en ligne. Loin de constituer un simple ajustement technique neutre, cette transition accentue dangereusement la fracture numérique chez les personnes âgées ou fragiles vivant en milieu rural.\n\nPlusieurs associations de défense des consommateurs réclament donc l'instauration d'un service universel garanti, combinant points d'accueil itinérants en mairie et accompagnement humain gratuit pour les opérations complexes, afin que la modernisation technologique ne rime jamais avec l'exclusion d'une partie de la population.",
    questionText: "Quel effet secondaire négatif la fermeture des agences bancaires produit-elle ?",
    options: [
      { id: "A", text: "Elle aggrave l'isolement numérique des personnes âgées rurales." },
      { id: "B", text: "Elle empêche tout paiement par carte bancaire." },
      { id: "C", text: "Elle entraîne une hausse globale des taux d'intérêt." },
      { id: "D", text: "Elle supprime l'usage de la monnaie nationale." }
    ],
    correct: "A",
    explanation: "Le texte pointe l'accentuation de la fracture numérique chez les seniors ruraux."
  }),
  26: (sNum) => ({
    title: "Analyse média - La valorisation de la culture scientifique",
    content: "À une époque marquée par l'instantanéité de l'information et la prolifération de contenus viraux sur les réseaux sociaux, vulgariser la méthode scientifique auprès du grand public constitue un défi démocratique de tout premier plan. Trop longtemps cantonnée à des revues spécialisées rédigées dans un jargon hermétique, la connaissance rigoureuse peine parfois à rivaliser avec les récits simplistes et sensationnalistes qui circulent en ligne.\n\nFace à la désinformation qui entoure des sujets aussi cruciaux que le dérèglement climatique, la transition énergétique ou l'efficacité des campagnes vaccinales, l'essor récent de médias indépendants de décodage scientifique apparaît comme un contrepoids salutaire. Journalistes spécialisés, chercheurs et vidéastes passionnés unissent leurs efforts pour expliquer non seulement les résultats obtenus en laboratoire, mais surtout la manière dont le doute méthodique et la vérification par les pairs permettent de bâtir un consensus fiable.\n\nLoin d'appauvrir le savoir, cet exercice d'explication claire et transparente arme les citoyens contre les manipulations statistiques. Il redonne à chacun les repères intellectuels indispensables pour participer de manière éclairée aux grands choix politiques et sanitaires qui engagent l'avenir collectif.",
    questionText: "Quel rôle jouent les médias de vulgarisation scientifique ?",
    options: [
      { id: "A", text: "Éclairer les citoyens et lutter contre les fausses informations." },
      { id: "B", text: "Interdire l'accès aux publications universitaires." },
      { id: "C", text: "Remplacer l'enseignement de la médecine." },
      { id: "D", text: "Vendre des produits pharmaceutiques sur Internet." }
    ],
    correct: "A",
    explanation: "Leur rôle est d'armer les citoyens contre la désinformation."
  }),
  27: (sNum) => ({
    title: "Rapport économique - L'automatisation dans la logistique",
    content: "L'essor continu du commerce électronique a soumis les chaînes d'approvisionnement mondiales à une pression inédite en matière de délais de livraison et de précision des commandes. Pour répondre à ces attentes sans épuiser physiquement les préparateurs par le port de charges lourdes et les kilomètres parcourus quotidiennement, les grands entrepôts intègrent massivement des flottes de robots autonomes guidés par des algorithmes d'optimisation.\n\nSi cette mécanisation améliore indéniablement la rapidité de traitement des colis et réduit certains accidents du travail liés aux postures pénibles, elle bouleverse en profondeur la nature même des emplois sur site. Les tâches répétitives de tri et de déplacement tendent à disparaître, tandis que les besoins s'orientent vers la maintenance électromécanique, la gestion des flux informatisés et le contrôle qualité.\n\nLes auteurs d'un récent rapport ministériel rappellent toutefois que cette mutation technologique ne peut réussir socialement sans un plan massif et anticipé de formation interne. Sans investissement sérieux pour requalifier les employés actuels vers ces nouvelles fonctions de supervision et de pilotage technique, l'automatisation risquerait d'engendrer des vagues de chômage localisées alors même que les entreprises peinent à recruter des techniciens.",
    questionText: "Quelle mesure d'accompagnement l'automatisation exige-t-elle ?",
    options: [
      { id: "A", text: "Un plan de formation pour faire évoluer les employés vers la supervision." },
      { id: "B", text: "Le licenciement immédiat de l'ensemble du personnel." },
      { id: "C", text: "L'arrêt définitif des ventes sur Internet." },
      { id: "D", text: "La baisse de la vitesse de traitement des colis." }
    ],
    correct: "A",
    explanation: "L'automatisation requiert le perfectionnement des équipes vers des rôles de supervision."
  }),
  28: (sNum) => ({
    title: "Article de fond - L'architecture bioclimatique en ville",
    content: "Face à la double urgence de réduire les émissions liées au chauffage hivernal et de protéger les citadins contre des canicules estivales de plus en plus intenses, les architectes redécouvrent les principes fondamentaux de la conception bioclimatique. Plutôt que de compenser les défauts d'un bâtiment vitré et mal isolé par une débauche de climatisation et de radiateurs énergivores, cette approche adapte minutieusement chaque édifice au climat spécifique de son territoire.\n\nConcrètement, les plans privilégient une orientation optimale captant la chaleur douce du soleil d'hiver tout en intégrant des débords de toiture qui bloquent le rayonnement vertical d'été. Les concepteurs misent également sur une ventilation naturelle traversante permettant de rafraîchir les logements la nuit sans consommer d'électricité, ainsi que sur des matériaux biosourcés tels que le bois massif ou la fibre de chanvre capables de réguler naturellement l'humidité.\n\nLes bilans mesurés sur les premiers quartiers livrés confirment l'efficacité remarquable de cette sobriété technique : ces constructions consomment jusqu'à 70 % d'énergie en moins que les immeubles standards, offrant par la même occasion un confort thermique et acoustique nettement supérieur tout au long de l'année.",
    questionText: "Quel avantage énergétique majeur présentent les bâtiments bioclimatiques ?",
    options: [
      { id: "A", text: "Une réduction de consommation d'énergie pouvant atteindre 70 %." },
      { id: "B", text: "Un coût de construction totalement gratuit." },
      { id: "C", text: "La possibilité de se passer de fondations en béton." },
      { id: "D", text: "Une température constante de zéro degré toute l'année." }
    ],
    correct: "A",
    explanation: "Le gain mesuré s'élève jusqu'à 70 % d'économie d'énergie."
  }),
  29: (sNum) => ({
    title: "Éditorial - L'évolution des modèles de consommation alimentaire",
    content: "Longtemps perçu par les analystes de la grande distribution comme une tendance marginale réservée aux marchés fermiers estivaux, l'essor des circuits courts alimentaires s'ancre durablement dans les habitudes de consommation urbaines. Paniers maraîchers livrés chaque semaine, coopératives de quartier et comptoirs directs à la ferme transforment silencieusement la manière dont des milliers de ménages s'approvisionnent en produits frais de saison.\n\nCe succès s'explique par sa capacité à corriger simultanément deux fragilités majeures du modèle agro-industriel dominant. En supprimant la cascade d'intermédiaires commerciaux entre le champ et l'assiette, la vente directe garantit d'une part une rémunération beaucoup plus juste et prévisible aux producteurs agricoles, leur permettant d'investir dans des pratiques culturales respectueuses des sols. D'autre part, elle réduit drastiquement l'empreinte carbone liée au transport frigorifique sur de longues distances et limite le suremballage plastique.\n\nBien entendu, ces filières locales ne sauraient remplacer à elles seules l'approvisionnement en denrées que le climat régional ne permet pas de cultiver. Néanmoins, leur intégration croissante dans les cantines scolaires et les épiceries démontre qu'une alimentation de proximité économiquement viable est désormais à portée de main.",
    questionText: "Quels sont les deux bénéfices essentiels des circuits courts alimentaires ?",
    options: [
      { id: "A", text: "Une meilleure rémunération agricole et un bilan carbone allégé." },
      { id: "B", text: "La disparition des supermarchés et de l'industrie." },
      { id: "C", text: "L'obligation de cultiver ses propres légumes en ville." },
      { id: "D", text: "L'augmentation des durées de transport de marchandises." }
    ],
    correct: "A",
    explanation: "Le texte souligne l'équité de rémunération et la baisse des émissions liées au transport."
  }),
  30: (sNum) => ({
    title: "Étude de société - Le travail hybride et la géographie de l'emploi",
    content: "Pendant plusieurs décennies, la concentration des emplois qualifiés au cœur des très grandes métropoles a nourri une flambée ininterrompue des prix immobiliers et allongé démesurément les trajets quotidiens entre domicile et bureau. Or, la pérennisation du travail hybride — combinant deux ou trois jours à distance avec une présence hebdomadaire regroupée dans les locaux de l'entreprise — commence à redessiner sensiblement la carte résidentielle du pays.\n\nUne vaste enquête démographique publiée ce trimestre montre que la possibilité d'effectuer une part importante de son activité depuis chez soi a incité de nombreux jeunes ménages à quitter les appartements étroits et coûteux des centres métropolitains pour s'installer dans des villes moyennes situées à une ou deux heures de train. Loin de n'être qu'un phénomène passager lié à une conjoncture exceptionnelle, cette mobilité résidentielle s'installe dans la durée.\n\nCe mouvement amorce un rééquilibrage démographique et économique particulièrement bénéfique pour les territoires périphériques et régionaux, où écoles, commerces de proximité et associations sportives accueillent de nouveaux arrivants actifs. Il pousse également les élus locaux à accélérer le déploiement de la fibre optique et des liaisons ferroviaires régionales.",
    questionText: "Quel effet l'essor du travail hybride produit-il sur le territoire ?",
    options: [
      { id: "A", text: "Un rééquilibrage de la population vers les villes moyennes." },
      { id: "B", text: "L'abandon complet des grandes métropoles canadiennes." },
      { id: "C", text: "La fermeture de toutes les entreprises en zone rurale." },
      { id: "D", text: "La hausse généralisée du coût des carburants." }
    ],
    correct: "A",
    explanation: "L'étude constate un flux de résidents vers les villes de taille moyenne."
  }),
  31: (sNum) => ({
    title: "Revue scientifique - La sauvegarde des récifs coralliens",
    content: "Véritables poumons biologiques des mers tropicales, les récifs coralliens abritent près d'un quart de l'ensemble de la biodiversité marine connue tout en protégeant des centaines de kilomètres de côtes contre l'érosion des vagues. Pourtant, sous l'effet combiné du réchauffement rapide des eaux de surface et de l'acidification progressive des océans, ces écosystèmes fragiles subissent des épisodes de blanchiment massif de plus en plus rapprochés qui menacent leur survie à moyen terme.\n\nPlutôt que de céder au fatalisme face à cette dégradation spectaculaire, plusieurs équipes internationales de biologistes marins expérimentent aujourd'hui des techniques innovantes de restauration active. En étudiant les colonies ayant survécu aux vagues de chaleur passées, les chercheurs identifient et sélectionnent des souches coralliennes naturellement plus tolérantes aux températures élevées et à la présence de micro-algues symbiotiques résilientes.\n\nCultivés pendant plusieurs mois dans des pépinières sous-marines protégées, ces fragments robustes sont ensuite greffés sur les récifs endommagés pour relancer leur régénération naturelle. Les scientifiques rappellent toutefois avec lucidité que ces avancées biologiques ne constituent qu'un sursis précieux et ne sauraient dispenser les États de réduire drastiquement les émissions globales de gaz à effet de serre.",
    questionText: "Quelle solution scientifique est testée pour sauver les coraux ?",
    options: [
      { id: "A", text: "La sélection et le réensemencement de souches tolérantes à la chaleur." },
      { id: "B", text: "Le refroidissement artificiel de l'intégralité des océans." },
      { id: "C", text: "L'interdiction totale de toute navigation maritime commerciale." },
      { id: "D", text: "La construction de digues en plastique le long des côtes." }
    ],
    correct: "A",
    explanation: "Les biologistes misent sur des souches thermorésistantes pour restaurer les récifs."
  }),
  32: (sNum) => ({
    title: "Dossier économie - Le financement des entreprises innovantes",
    content: "Transformer une découverte de laboratoire ou un prototype logiciel prometteur en une entreprise industrielle viable exige des capitaux importants bien avant que le premier produit ne génère des bénéfices stables. Or, les banques commerciales traditionnelles hésitent légitimement à accorder des prêts classiques à ces jeunes pousses qui ne disposent ni d'actifs immobiliers en garantie ni d'un historique comptable rassurant.\n\nC'est précisément pour combler ce chaînon manquant financier que l'accès au capital-risque constitue un levier déterminant pour l'écosystème technologique. En investissant au capital de startups émergentes dès les phases délicates de recherche et développement, des fonds spécialisés acceptent d'endosser un risque d'échec élevé sur certains projets, en contrepartie de l'espoir de plus-values substantielles lorsque quelques innovations connaissent un succès commercial international.\n\nAu-delà du seul apport monétaire, ces investisseurs accompagnent généralement les fondateurs dans le recrutement de dirigeants aguerris et l'ouverture de marchés à l'exportation. Toutefois, les économistes soulignent l'importance de compléter ce financement privé par des fonds publics patients afin que la recherche fondamentale de long terme ne soit pas sacrifiée à la seule rentabilité rapide.",
    questionText: "Quel est le rôle du capital-risque pour les startups ?",
    options: [
      { id: "A", text: "Financer le risque lié à la recherche et au développement." },
      { id: "B", text: "Nationaliser les inventions technologiques privées." },
      { id: "C", text: "Remplacer l'ensemble des banques commerciales d'État." },
      { id: "D", text: "Supprimer les brevets d'invention." }
    ],
    correct: "A",
    explanation: "Le capital-risque permet de financer les phases d'innovation à haut risque."
  }),

  // C1 Questions (33 to 36) — 280 to 340 words
  33: (sNum) => ({
    title: "Rapport institutionnel - Évaluation des politiques publiques de santé",
    content: "« Pendant la majeure partie du XXe siècle, l'architecture des systèmes de santé publics dans les pays industrialisés s'est construite autour d'un modèle essentiellement curatif, structuré autour du plateau technique hospitalier et de la réponse aiguë aux épisodes pathologiques graves. Si cette organisation a permis des avancées spectaculaires dans la prise en charge des traumatismes et des maladies infectieuses, elle se heurte aujourd'hui aux limites structurelles imposées par le vieillissement démographique et la montée inexorable des affections chroniques.\n\nFace à l'engorgement récurrent des services d'urgence et à l'augmentation exponentielle des dépenses publiques absorbées par les soins lourds de fin de parcours, un consensus croissant se dégage parmi les économistes et les épidémiologistes. La pérennité financière et humaine de notre modèle solidaire repose désormais impérativement sur une transition résolue vers une stratégie préventive globale et territoriale. Agir en amont sur les déterminants environnementaux, nutritionnels et sociaux de la santé s'avère infiniment plus efficace et moins coûteux que d'intervenir tardivement lorsque les complications irréversibles se sont installées.\n\nConcrètement, cette réorientation stratégique implique de renforcer le rôle de première ligne des équipes pluridisciplinaires de quartier, de généraliser les campagnes de dépistage précoce ciblées et d'éduquer dès le plus jeune âge aux saines habitudes de vie. Sans un tel déplacement des investissements budgétaires de la réparation tardive vers la prévention active, les systèmes universels risquent de voir leur qualité d'accueil s'éroder durablement, creusant du même coup les inégalités d'espérance de vie en bonne santé entre les différentes catégories sociales. »",
    questionText: "Quelle mutation stratégique le rapport préconise-t-il pour le secteur de la santé ?",
    options: [
      { id: "A", text: "Privilégier la prévention globale et le dépistage précoce au lieu du tout-curatif." },
      { id: "B", text: "Fermer l'ensemble des centres hospitaliers régionaux." },
      { id: "C", text: "Cesser toute prise en charge des pathologies chroniques." },
      { id: "D", text: "Augmenter indéfiniment les dépenses d'urgence à l'hôpital." }
    ],
    correct: "A",
    explanation: "Le texte prône le passage d'une médecine curative vers la prévention globale."
  }),
  34: (sNum) => ({
    title: "Critique littéraire - Analyse d'une œuvre contemporaine",
    content: "« À rebours des grandes fresques familiales linéaires qui ont longtemps dominé l'édition romanesque classique, le dernier ouvrage de l'auteure frappe d'emblée par l'audace maîtrisée de sa construction éclatée. Refusant la sécurité confortable d'un récit strictement ordonné de l'enfance à la maturité, la romancière déstructure délibérément la chronologie narrative traditionnelle pour faire éprouver au lecteur le vertige même de la mémoire contemporaine, faite de résurgences brusques, d'oublis persistants et de recoupements incertains.\n\nCette fragmentation formelle ne relève cependant jamais d'un simple jeu expérimental gratuit destiné à désorienter son public. Bien au contraire, elle épouse intimement le parcours géographique et affectif d'une lignée marquée par l'exil, les déménagements successifs entre trois continents et l'effritement progressif des repères linguistiques d'origine. Chaque fragment daté agit comme une photographie retrouvée au fond d'une valise, éclairant obliquement les silences d'une génération précédente sans prétendre résoudre toutes les zones d'ombre du passé familial.\n\nCe parti pris esthétique trouve son prolongement naturel dans une prose poétique d'une remarquable sobriété, dépourvue de tout lyrisme grandiloquent comme de pathétique appuyé. Par la seule justesse d'un adjectif retenu ou d'une réplique laissée en suspens, l'écriture interroge avec pudeur ce qui résiste malgré tout à l'érosion du temps et à l'éloignement des frontières. Le livre s'impose ainsi comme une méditation lumineuse sur la persistance fragile des attachements humains à l'ère de la mondialisation. »",
    questionText: "Quel procédé stylistique l'auteure utilise-t-elle pour évoquer la mémoire ?",
    options: [
      { id: "A", text: "La déconstruction de la chronologie et une écriture épurée." },
      { id: "B", text: "L'usage exclusif de la bande dessinée humoristique." },
      { id: "C", text: "L'imitation stricte des tragédies classiques du XVIIe siècle." },
      { id: "D", text: "La rédaction sous forme d'articles de dictionnaire." }
    ],
    correct: "A",
    explanation: "La critique souligne la chronologie déstructurée et la sobriété poétique."
  }),
  35: (sNum) => ({
    title: "Essai de politique internationale - Les défis de la gouvernance climatique",
    content: "« Depuis près de trois décennies, les sommets internationaux consacrés au dérèglement climatique se succèdent au rythme solennel des déclarations diplomatiques et des objectifs chiffrés fixés à l'horizon de la moitié du siècle. Pourtant, malgré l'accumulation de preuves scientifiques irréfutables et l'intensification manifeste des dérèglements météorologiques sur tous les continents, les courbes mondiales d'émissions continuent de progresser avec une inertie préoccupante. Ce décalage abyssal entre l'ampleur des promesses affichées et la modestie des résultats mesurés révèle moins un déficit de connaissances techniques qu'une impuissance structurelle de l'architecture juridique internationale.\n\nEn effet, l'efficacité des grands traités environnementaux achoppe quasi systématiquement sur l'absence de mécanismes de contrôle contraignants et de sanctions effectivement applicables. Conçus sur le principe diplomatique du volontariat souverain, ces accords reposent presque entièrement sur la bonne foi des États signataires et sur la pression symbolique exercée par l'opinion publique mondiale. Dès qu'une conjoncture énergétique tendue ou une rivalité industrielle immédiate survient, les engagements écologiques de long terme sont relégués au second plan sans qu'aucune juridiction supranationale ne puisse sanctionner ce manquement.\n\nFace à cette impasse persistante, un nombre croissant de juristes et d'économistes plaide pour l'instauration d'une véritable justice environnementale mondiale dotée de pouvoirs d'audit indépendants. Sans normes d'émission vérifiables assorties de mesures commerciales et financières réellement dissuasives envers les grands acteurs récalcitrants, les résolutions climatiques risquent malheureusement de demeurer encore longtemps lettre morte. »",
    questionText: "Quelle lacune principale les traités climatiques actuels présentent-ils ?",
    options: [
      { id: "A", text: "L'absence d'outils juridiques contraignants et de sanctions applicables." },
      { id: "B", text: "Le refus des scientifiques de publier leurs données." },
      { id: "C", text: "L'excès de réglementations envers les petits citoyens." },
      { id: "D", text: "Le manque total d'intérêt des médias mondiaux." }
    ],
    correct: "A",
    explanation: "L'auteur dénonce l'absence de sanctions effectives rendant les traités inopérants."
  }),
  36: (sNum) => ({
    title: "Analyse sociologique - L'évolution des modes de représentation politique",
    content: "« À chaque scrutin national ou local, les mêmes commentaires alarmés saluent la baisse tendancielle du taux de participation électorale, interprétée à la hâte comme un désintérêt généralisé des citoyens pour la chose publique. Une observation plus attentive des pratiques sociales contemporaines conduit pourtant à nuancer radicalement ce diagnostic de résignation ou d'apathie civique. Loin de se détourner de l'intérêt collectif, de nombreux citoyens — notamment parmi les générations les plus jeunes — expriment surtout une lassitude croissante à l'égard d'une délégation de pouvoir jugée trop verticale, opaque et figée dans des clivages partisans éloignés de leurs préoccupations concrètes.\n\nCette crise de légitimité des mécanismes traditionnels de la démocratie représentative ne débouche donc pas sur le vide, mais sur une reconfiguration profonde des formes d'engagement civique. Aux adhésions partisanes de longue durée se substituent de plus en plus des mobilisations ponctuelles, horizontales et thématiques, articulées autour de projets précis tels que l'aménagement d'un quartier, la préservation d'une ressource naturelle ou la solidarité alimentaire de proximité.\n\nSensibles à cette aspiration d'intervention directe dans la décision publique, plusieurs collectivités expérimentent avec un succès notable des assemblées citoyennes tirées au sort ainsi que des budgets participatifs contraignants. Ces laboratoires d'innovation démocratique démontrent que lorsque les habitants sont associés à une délibération informée et dotée d'un pouvoir réel, l'engagement civique retrouve toute sa vigueur et sa légitimité. »",
    questionText: "Quelles nouvelles formes d'engagement citoyen se développent selon l'étude ?",
    options: [
      { id: "A", text: "Des initiatives participatives et directes comme les jurys citoyens." },
      { id: "B", text: "Le retour obligatoire au vote unanime par l'armée." },
      { id: "C", text: "L'abandon complet de toute forme de citoyenneté." },
      { id: "D", text: "La gestion des lois par des algorithmes privés." }
    ],
    correct: "A",
    explanation: "L'érosion électorale laisse place à des mécanismes participatifs et ponctuels."
  }),

  // C2 Questions (37 to 39) — 360 to 430 words
  37: (sNum) => ({
    title: "Extrait de traité de philosophie - La temporalité et l'existence humaine",
    content: "« Parmi les transformations anthropologiques les plus silencieuses mais les plus décisives de la modernité tardive figure sans doute la mutation radicale de notre rapport intime à la temporalité. Jadis vécu comme le milieu organique au sein duquel se déploient la maturation des projets, la sédimentation de l'expérience et la transmission patiente des savoirs, le temps tend aujourd'hui à se réduire intégralement à une métrique linéaire, homogène et immédiatement convertible en valeur marchande. Chaque fraction d'heure non affectée à une tâche productive, à une consommation culturelle calibrée ou à l'entretien d'une visibilité sociale permanente se voit aussitôt frappée du soupçon d'oisiveté stérile.\n\nCette colonisation de la durée vécue par l'impératif du rendement instantané engendre une véritable aporie existentielle que les théories classiques du progrès n'avaient pas anticipée. Plus les dispositifs numériques dont nous nous entourons promettent d'économiser du temps en comprimant les délais de communication, d'exécution et de déplacement, plus le sujet contemporain éprouve paradoxalement le sentiment d'une urgence oppressante et d'une pénurie chronique de disponibilité intérieure. La vitesse cesse d'être un simple moyen technique d'alléger la peine humaine pour devenir la norme absolue à laquelle toute existence doit se conformer sous peine de déclassement.\n\nOr, en sommant l'esprit de réagir sans délai au flux ininterrompu des sollicitations extérieures, la société hyper-connectée l'ampute précisément de cet espace de contemplation désintéressée, de silence et même d'ennui fécond sans lequel aucune pensée véritablement originale ne peut parvenir à gestation. Car la création intellectuelle comme la délibération morale exigent la lenteur d'un mûrissement souterrain qui répugne par essence à la comptabilité horaire. Reconquérir une temporalité habitée ne relève dès lors pas d'une nostalgie passéiste, mais d'une condition vitale de souveraineté spirituelle face à l'aliénation de l'immédiat. »",
    questionText: "Quelle critique fondamentale l'auteur adresse-t-il au rapport moderne au temps ?",
    options: [
      { id: "A", text: "La subordination du temps intime à la rentabilité marchande détruit la pensée contemplative." },
      { id: "B", text: "L'incapacité des horloges modernes à mesurer la durée exacte." },
      { id: "C", text: "L'excès de temps libre accordé aux citoyens dans le monde contemporain." },
      { id: "D", text: "L'interdiction de toute activité technologique le soir." }
    ],
    correct: "A",
    explanation: "Le texte dénonce la marchandisation de la durée au détriment de la contemplation et de la pensée profonde."
  }),
  38: (sNum) => ({
    title: "Document d'archives - Discours sur la conservation du patrimoine",
    content: "« Mesdames et Messieurs les membres du Conseil, s'interroger aujourd'hui sur la vocation des monuments historiques ne relève ni d'un luxe décoratif réservé aux périodes de prospérité ni d'une vaine nostalgie tournée vers un passé idéalisé. Préserver les édifices anciens dans l'espace vivant de nos cités procède avant tout d'un devoir civique envers la transmission des jalons matériels et symboliques qui rendent intelligible la longue continuité de notre histoire collective. Un territoire qui rase systématiquement les strates architecturales bâties par les générations précédentes se condamne à l'amnésie civique et fragilise le sentiment d'appartenance de ses habitants.\n\nToutefois, l'attachement légitime à ces témoins de pierre et de bois ne saurait justifier une attitude fétichiste qui prétendrait figer les bâtiments dans une immobilité muséale artificielle, coupée de la société qui les entoure. Un patrimoine qui cesse d'être fréquenté, habité ou réinvesti par des activités vivantes finit tôt ou tard par devenir un décor exotique ou un fardeau budgétaire contesté. La véritable science de la restauration architecturale exige par conséquent un discernement subtil, capable de concilier deux exigences en apparence contradictoires : d'une part, le respect scrupuleux de la véracité constructive et des matériaux d'origine ; d'autre part, une réadaptation fonctionnelle intelligente aux besoins écologiques, sociaux et culturels de notre temps.\n\nC'est précisément dans cette tension maîtrisée entre fidélité mémorielle et invention contemporaine que réside la grandeur de l'urbanisme patrimonial. Qu'il s'agisse d'intégrer une isolation thermique respectueuse des façades anciennes ou d'accueillir une médiathèque au cœur d'une ancienne halle industrielle, toute intervention réussie assume humblement d'ajouter une nouvelle page lisible au dialogue séculaire entre l'héritage reçu et l'avenir que nous préparons. »",
    questionText: "Quel équilibre la restauration du patrimoine doit-elle respecter ?",
    options: [
      { id: "A", text: "Harmoniser l'authenticité historique et l'adaptation aux besoins actuels." },
      { id: "B", text: "Raser les bâtiments anciens pour reconstruire à l'identique en plastique." },
      { id: "C", text: "Interdire toute présence humaine dans les lieux patrimoniaux." },
      { id: "D", text: "Vendre les monuments nationaux à des collectionneurs privés." }
    ],
    correct: "A",
    explanation: "L'auteur prône la fidélité à l'origine combinée à l'utilité fonctionnelle moderne."
  }),
  39: (sNum) => ({
    title: "Essai de philosophie des sciences - La démarche d'expérimentation",
    content: "« Une représentation scolaire tenace de l'histoire des sciences voudrait que le progrès des connaissances avance de manière paisible et linéaire, par simple empilement progressif de faits observés et d'expériences accumulées au fil des siècles. Selon cette vision naïve, il suffirait de multiplier les mesures et d'enregistrer scrupuleusement des anomalies contraires à une théorie établie pour que celle-ci s'effondre aussitôt devant l'évidence brute du réel. L'examen attentif des grandes révolutions scientifiques révèle pourtant une dynamique infiniment plus complexe, faite de résistances institutionnelles, de crises conceptuelles et de ruptures soudaines.\n\nEn réalité, la clôture d'un paradigme scientifique dominant ne survient presque jamais par la seule accumulation mécanique de preuves empiriques contradictoires. Tant qu'une communauté de chercheurs ne dispose d'aucun autre cadre d'interprétation cohérent, elle s'efforce naturellement d'amender le modèle existant, de repousser les irrégularités aux marges de la théorie ou d'invoquer des facteurs perturbateurs secondaires afin de sauver la structure globale de son savoir. Une anomalie ne devient décisive qu'à l'instant où un autre système explicatif parvient à la convertir d'exception embarrassante en manifestation centrale d'une loi plus générale.\n\nC'est pourquoi tout changement de paradigme s'accomplit d'abord par l'émergence d'une grille de lecture inédite capable d'intégrer à la fois les réussites partielles de l'ancien modèle et les énigmes qu'il laissait insolubles. Loin de se limiter à perfectionner des instruments de mesure, la révolution conceptuelle exige un acte d'audace intellectuelle qui réinvente le regard même que le théoricien porte sur les phénomènes, modifiant jusqu'au sens des questions qu'il juge légitime de poser à la nature. »",
    questionText: "Comment s'opère un changement de paradigme selon l'épistémologue ?",
    options: [
      { id: "A", text: "Par l'avènement d'un nouveau cadre conceptuel résolvant les anomalies passées." },
      { id: "B", text: "Par l'accumulation mécanique de simples faits statistiques." },
      { id: "C", text: "Par la décision administrative d'un ministère de la Recherche." },
      { id: "D", text: "Par le rejet aveugle de toute démarche mathématique." }
    ],
    correct: "A",
    explanation: "Le basculement découle de l'apparition d'un nouveau schéma théorique intégrant les anomalies."
  })
};

// Canadian Regional Variants for multi-series geographic realism
const CANADIAN_REGIONAL_VARIANTS: { city: string; region: string }[] = [
  { city: "Montréal", region: "Québec" },
  { city: "Québec", region: "Capitale-Nationale" },
  { city: "Ottawa", region: "Gatineau" },
  { city: "Moncton", region: "Nouveau-Brunswick" },
  { city: "Calgary", region: "Alberta" },
  { city: "Sherbrooke", region: "Estrie" },
  { city: "Winnipeg", region: "Manitoba" },
  { city: "Gatineau", region: "Outaouais" },
  { city: "Saguenay", region: "Lac-Saint-Jean" },
  { city: "Vancouver", region: "Colombie-Britannique" },
  { city: "Halifax", region: "Nouvelle-Écosse" },
  { city: "Laval", region: "Lanaudière" },
  { city: "Trois-Rivières", region: "Mauricie" },
  { city: "Saint-Jérôme", region: "Laurentides" },
  { city: "Drummondville", region: "Centre-du-Québec" },
  { city: "Granby", region: "Montérégie" },
  { city: "Saint-Jean-sur-Richelieu", region: "Haut-Richelieu" },
  { city: "Rimouski", region: "Bas-Saint-Laurent" },
  { city: "Rouyn-Noranda", region: "Abitibi" },
  { city: "Val-d'Or", region: "Témiscamingue" },
  { city: "Sept-Îles", region: "Côte-Nord" },
  { city: "Gaspé", region: "Gaspésie" },
  { city: "Rivière-du-Loup", region: "Kamouraska" },
  { city: "Edmundston", region: "Madawaska" },
  { city: "Bathurst", region: "Baie des Chaleurs" },
  { city: "Caraquet", region: "Péninsule acadienne" },
];

const ANSWER_LETTERS: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];

/**
 * High-entropy deterministic option distributor:
 * Balances correct answers evenly across A, B, C, D (~25% each)
 * and eliminates predictable "all A" or "all B" answer keys.
 */
export function distributeAndVaryOptions(
  options: { id: string; text: string }[],
  originalCorrectId: string,
  questionNumber: number,
  seriesNumber: number
): { options: { id: "A" | "B" | "C" | "D"; text: string }[]; correctAnswer: "A" | "B" | "C" | "D" } {
  const correctOpt = options.find((o) => o.id === originalCorrectId) || options[0];
  const distractors = options.filter((o) => o !== correctOpt);

  const targetIndex = (questionNumber * 13 + seriesNumber * 7 + 1) % 4;
  const targetLetter = ANSWER_LETTERS[targetIndex];

  const newOptions: { id: "A" | "B" | "C" | "D"; text: string }[] = [];
  let distractorIdx = 0;
  for (let i = 0; i < 4; i++) {
    const letter = ANSWER_LETTERS[i];
    if (i === targetIndex) {
      newOptions.push({ id: letter, text: correctOpt.text });
    } else {
      const dist = distractors[distractorIdx++] || { id: letter, text: `Option ${letter}` };
      newOptions.push({ id: letter, text: dist.text });
    }
  }

  return { options: newOptions, correctAnswer: targetLetter };
}

// Unique CO Generator for every Series (1 to 26) and Question (1 to 39)
function generateCOSeries(seriesNum: number): COQuestion[] {
  const theme = CO_SERIES_THEMES[seriesNum - 1];

  if (seriesNum === 1) {
    return SAMPLE_CO_QUESTIONS.map((q) => {
      if (q.number >= 1 && q.number <= 4) {
        return buildImageCOQuestion({
          id: q.id,
          seriesNum: 1,
          qNum: q.number as 1 | 2 | 3 | 4,
          themeLabel: theme?.name || "Session Officielle 2026",
          accent: q.accent,
        });
      }
      const varied = distributeAndVaryOptions(q.options, q.correctAnswer, q.number, 1);
      return { ...q, options: varied.options, correctAnswer: varied.correctAnswer };
    });
  }

  const questions: COQuestion[] = [];
  const variant = CANADIAN_REGIONAL_VARIANTS[(seriesNum - 1) % CANADIAN_REGIONAL_VARIANTS.length];

  for (let qNum = 1; qNum <= 39; qNum++) {
    const level = CO_LEVEL_MAP[qNum];
    const audioType = AUDIO_TYPES[(qNum + seriesNum) % AUDIO_TYPES.length];
    const accent = ACCENTS[(seriesNum + qNum) % ACCENTS.length];

    if (qNum >= 1 && qNum <= 4) {
      questions.push(
        buildImageCOQuestion({
          id: `co-s${seriesNum}-${qNum}`,
          seriesNum,
          qNum: qNum as 1 | 2 | 3 | 4,
          themeLabel: theme.name,
          accent,
        })
      );
      continue;
    }

    const extraList = CO_EXTRA_BANK[qNum] || [];
    const templateFn = CO_QUESTION_TEMPLATES[qNum];
    const baseTemplate = templateFn ? templateFn(seriesNum) : CO_QUESTION_TEMPLATES[1](seriesNum);

    let chosen = baseTemplate;
    if (seriesNum >= 2 && seriesNum <= 5) {
      // Training series 2..5 draw exclusively from distinct bank variants 0..3 -> 0% overlap across series 1..5
      const idx = seriesNum - 2;
      if (extraList[idx]) {
        chosen = extraList[idx];
      }
    } else {
      // Exam series 6..26 cycle through unused template + bank variant 4 + shifted variants with regional variation
      const examPool = [
        baseTemplate,
        ...(extraList[4] ? [extraList[4]] : []),
        ...extraList.slice(0, 4),
      ];
      const tier = Math.floor((seriesNum - 6) / 6);
      const pickIdx = ((seriesNum - 6) * 5 + qNum * 7 + tier * ((qNum % 5) + 1)) % examPool.length;
      chosen = examPool[pickIdx] || baseTemplate;
    }

    let script = chosen.script;
    if (seriesNum >= 6) {
      script = script
        .replace(/Montréal/g, variant.city)
        .replace(/Québec(?!ois)/g, variant.region);
    }

    const contextNote = `${theme.name} - ${chosen.context}`;
    const varied = distributeAndVaryOptions(chosen.options, chosen.correct || "A", qNum, seriesNum);

    questions.push({
      id: `co-s${seriesNum}-${qNum}`,
      number: qNum,
      level,
      audioType,
      audioScript: script,
      questionText: chosen.questionText,
      options: varied.options,
      correctAnswer: varied.correctAnswer,
      explanation: chosen.explanation,
      accent,
      contextNote,
      backgroundAtmosphere: level === "C1" || level === "C2" ? "Studio radio" : "Ambiance studio TCF",
      speakers: [{ name: "Locuteur TCF", voice: qNum % 2 === 0 ? "Puck" : "Kore" }]
    });
  }

  return questions;
}

// Unique CE Generator for every Series (1 to 26) and Question (1 to 39)
function generateCESeries(seriesNum: number): CEQuestion[] {
  if (seriesNum === 1) {
    return SAMPLE_CE_QUESTIONS.map((q) => {
      const varied = distributeAndVaryOptions(q.options, q.correctAnswer, q.number, 1);
      return { ...q, options: varied.options, correctAnswer: varied.correctAnswer };
    });
  }

  const theme = CE_SERIES_THEMES[seriesNum - 1];
  const questions: CEQuestion[] = [];
  const variant = CANADIAN_REGIONAL_VARIANTS[(seriesNum - 1) % CANADIAN_REGIONAL_VARIANTS.length];

  for (let qNum = 1; qNum <= 39; qNum++) {
    const level = CO_LEVEL_MAP[qNum];
    const category = CE_CATEGORIES[(qNum + seriesNum) % CE_CATEGORIES.length];

    const extraList = CE_EXTRA_BANK[qNum] || [];
    const templateFn = CE_QUESTION_TEMPLATES[qNum];
    const baseTemplate = templateFn ? templateFn(seriesNum) : CE_QUESTION_TEMPLATES[1](seriesNum);

    let chosen = baseTemplate;
    if (seriesNum >= 2 && seriesNum <= 5) {
      // Training series 2..5 draw exclusively from distinct bank variants 0..3 -> 0% overlap across series 1..5
      const idx = seriesNum - 2;
      if (extraList[idx]) {
        chosen = extraList[idx];
      }
    } else {
      // Exam series 6..26 cycle through unused template + bank variant 4 + shifted variants with regional variation
      const examPool = [
        baseTemplate,
        ...(extraList[4] ? [extraList[4]] : []),
        ...extraList.slice(0, 4),
      ];
      const tier = Math.floor((seriesNum - 6) / 6);
      const pickIdx = ((seriesNum - 6) * 5 + qNum * 7 + tier * ((qNum % 5) + 1)) % examPool.length;
      chosen = examPool[pickIdx] || baseTemplate;
    }

    let content = chosen.content;
    if (seriesNum >= 6) {
      content = content
        .replace(/Montréal/g, variant.city)
        .replace(/Québec(?!ois)/g, variant.region);
    }

    const varied = distributeAndVaryOptions(chosen.options, chosen.correct || "A", qNum, seriesNum);

    questions.push({
      id: `ce-s${seriesNum}-${qNum}`,
      number: qNum,
      level,
      textCategory: category,
      textTitle: `${theme.name} - ${chosen.title}`,
      textContent: content,
      questionText: chosen.questionText,
      options: varied.options,
      correctAnswer: varied.correctAnswer,
      explanation: chosen.explanation
    });
  }

  return questions;
}

// Export 31 CO Series (1-5 Training, 6-31 Real Exam)
export const ALL_CO_SERIES: TcfSeries<COQuestion>[] = [
  ...CO_SERIES_THEMES.map((theme, idx) => {
    const seriesNum = idx + 1;
    return {
      id: `co-series-${seriesNum}`,
      seriesNumber: seriesNum,
      title: `Série ${seriesNum} - ${theme.name}`,
      badge: theme.badge,
      description: theme.desc,
      questionCount: 39,
      questions: generateCOSeries(seriesNum),
    };
  }),
  ...REAL_EXAM_CO_SPECIAL_SERIES,
];

// Export 31 CE Series (1-5 Training, 6-31 Real Exam)
export const ALL_CE_SERIES: TcfSeries<CEQuestion>[] = [
  ...CE_SERIES_THEMES.map((theme, idx) => {
    const seriesNum = idx + 1;
    return {
      id: `ce-series-${seriesNum}`,
      seriesNumber: seriesNum,
      title: `Série ${seriesNum} - ${theme.name}`,
      badge: theme.badge,
      description: theme.desc,
      questionCount: 39,
      questions: generateCESeries(seriesNum),
    };
  }),
  ...REAL_EXAM_CE_SPECIAL_SERIES,
];
