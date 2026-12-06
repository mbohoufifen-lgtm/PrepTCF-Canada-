import { COQuestion, CEQuestion } from "../types";

export const SAMPLE_CO_QUESTIONS: COQuestion[] = [
  // --- NIVEAU A1 (Questions 1 à 6) ---
  {
    id: "co-1",
    number: 1,
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message laissé sur le répondeur d'un candidat à l'immigration à Montréal.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruit de fond léger d'un café montréalais avec cliquetis de tasses",
    audioScript: "Bonjour Thomas, c'est Sophie. Je t'appelle pour te confirmer notre rendez-vous au café de la gare de Montréal à 14h30 cet après-midi. N'oublie pas d'apporter ton dossier. À tout de suite !",
    questionText: "Quel est l'objectif principal de cet appel téléphonique ?",
    options: [
      { id: "A", text: "Annuler un voyage en train." },
      { id: "B", text: "Confirmer un rendez-vous à 14h30." },
      { id: "C", text: "Commander un repas chaud." },
      { id: "D", text: "Demander une augmentation de salaire." }
    ],
    correctAnswer: "B",
    explanation: "Sophie dit explicitement : 'Je t'appelle pour te confirmer notre rendez-vous au café de la gare de Montréal à 14h30 cet après-midi.'",
    speakers: [{ name: "Sophie", voice: "Kore" }]
  },
  {
    id: "co-2",
    number: 2,
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message du propriétaire d'un appartement loué à Québec.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Silence d'interphone résidentiel",
    audioScript: "Bonjour M. Tremblay, c'est votre propriétaire. Je passe demain matin à 10h00 pour remplacer la poignée de la porte d'entrée. Merci d'être présent.",
    questionText: "Pour quelle raison le propriétaire appelle-t-il ?",
    options: [
      { id: "A", text: "Pour réclamer le loyer du mois prochain." },
      { id: "B", text: "Pour réparer une poignée de porte à 10h00." },
      { id: "C", text: "Pour proposer la vente de l'appartement." },
      { id: "D", text: "Pour organiser une fête dans l'immeuble." }
    ],
    correctAnswer: "B",
    explanation: "Le propriétaire indique qu'il passe 'demain matin à 10h00 pour remplacer la poignée de la porte d'entrée'.",
    speakers: [{ name: "Propriétaire", voice: "Puck" }]
  },
  {
    id: "co-3",
    number: 3,
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message laissé par une boulangerie artisanale à Gatineau.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Ambiance calme d'un commerce de quartier",
    audioScript: "Bonjour Madame Roy, la Boulangerie du Village vous informe que votre commande de pains spéciaux sera prête à partir de 16h00 aujourd'hui.",
    questionText: "À partir de quelle heure la commande sera-t-elle disponible ?",
    options: [
      { id: "A", text: "À 8h00 du matin." },
      { id: "B", text: "À 12h00." },
      { id: "C", text: "À 16h00." },
      { id: "D", text: "À 20h00." }
    ],
    correctAnswer: "C",
    explanation: "Le message indique clairement que la commande est prête à partir de 16h00.",
    speakers: [{ name: "Boulanger", voice: "Zephyr" }]
  },
  {
    id: "co-4",
    number: 4,
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Rappel automatique d'un cabinet dentaire à Sherbrooke.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bip téléphonique de secrétariat",
    audioScript: "Bonjour, ceci est un rappel pour votre nettoyage dentaire prévu jeudi à 9h00 avec le Docteur Martin. En cas d'impossibilité, veuillez composer le 1.",
    questionText: "Quel est le jour de la consultation dentaire ?",
    options: [
      { id: "A", text: "Lundi" },
      { id: "B", text: "Mardi" },
      { id: "C", text: "Jeudi" },
      { id: "D", text: "Samedi" }
    ],
    correctAnswer: "C",
    explanation: "L'automate indique le rendez-vous 'prévu jeudi à 9h00'.",
    speakers: [{ name: "Secrétariat", voice: "Kore" }]
  },
  {
    id: "co-5",
    number: 5,
    level: "A1",
    audioType: "annonce_publique",
    contextNote: "Consigne diffusée à l'accueil du Jardin Botanique de Montréal.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Sonnerie douce de parc public",
    audioScript: "Attention chers visiteurs, les serres tropicales fermeront exceptionnellement aujourd'hui à 17h00. Veuillez vous diriger vers la sortie principale.",
    questionText: "Que doivent faire les visiteurs à 17h00 ?",
    options: [
      { id: "A", text: "Acheter un billet pour le lendemain." },
      { id: "B", text: "Se diriger vers la sortie principale." },
      { id: "C", text: "Commencer la visite guidée des serres." },
      { id: "D", text: "Entrer dans la cafétéria." }
    ],
    correctAnswer: "B",
    explanation: "L'annonce demande aux visiteurs de 'se diriger vers la sortie principale'.",
    speakers: [{ name: "Accueil", voice: "Puck" }]
  },
  {
    id: "co-6",
    number: 6,
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message amical laissé pour une soirée d'anniversaire.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruit d'ambiance amical",
    audioScript: "Salut Nicolas ! C'est Maxime. La fête d'anniversaire aura lieu samedi soir au 450 rue Saint-Denis. Apporte des boissons si tu peux !",
    questionText: "Où a lieu la fête d'anniversaire de Maxime ?",
    options: [
      { id: "A", text: "Au 450 rue Saint-Denis." },
      { id: "B", text: "À la gare centrale." },
      { id: "C", text: "Au parc Mont-Royal." },
      { id: "D", text: "Au cinéma du centre-ville." }
    ],
    correctAnswer: "A",
    explanation: "Maxime précise l'adresse exacte : 'au 450 rue Saint-Denis'.",
    speakers: [{ name: "Maxime", voice: "Zephyr" }]
  },

  // --- NIVEAU A2 (Questions 7 à 12) ---
  {
    id: "co-7",
    number: 7,
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce officielle diffusée dans la station de métro Berri-UQAM à Montréal (STM).",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Acoustique de haut-parleur de station de métro avec résonance de quai",
    audioScript: "Avis aux usagers de la ligne orange. En raison d'une vérification technique à la station Bonaventure, le service de métro est interrompu pour vingt minutes. Des autobus navettes sont mis en service à l'extérieur.",
    questionText: "Quelle mesure est mise en place pendant l'interruption du métro ?",
    options: [
      { id: "A", text: "La gratuité de tous les taxis de la ville." },
      { id: "B", text: "La mise en circulation d'autobus de remplacement." },
      { id: "C", text: "La fermeture définitive de la station Berri-UQAM." },
      { id: "D", text: "L'annulation de tous les vols à l'aéroport." }
    ],
    correctAnswer: "B",
    explanation: "L'annonce indique expressément : 'Des autobus navettes sont mis en service à l'extérieur.'",
    speakers: [{ name: "Annonceur STM", voice: "Zephyr" }]
  },
  {
    id: "co-8",
    number: 8,
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce sonorisée à la gare VIA Rail d'Ottawa.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Sonnerie de hall de gare ferroviaire",
    audioScript: "Attention s'il vous plaît. Le train à destination de Montréal entrera en gare sur la voie numéro trois. Le compostage des billets est obligatoire avant de monter à bord.",
    questionText: "Que doivent obligatoirement faire les passagers avant l'embarquement ?",
    options: [
      { id: "A", text: "Acheter un journal à la boutique de la gare." },
      { id: "B", text: "Faire valider leur titre de transport." },
      { id: "C", text: "Changer la monnaie en dollars canadiens." },
      { id: "D", text: "Présenter leur passeport aux douanes." }
    ],
    correctAnswer: "B",
    explanation: "L'annonce rappelle que 'Le compostage des billets (validation) est obligatoire avant de monter à bord'.",
    speakers: [{ name: "Agent VIA Rail", voice: "Kore" }]
  },
  {
    id: "co-9",
    number: 9,
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce de porte d'embarquement à l'Aéroport Montréal-Trudeau.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruit d'ambiance d'aéroport avec résonance de hall",
    audioScript: "Dernier appel pour le vol Air Canada 870 à destination de Paris. Embarquement immédiat à la porte 52. Les passagers avec enfants mineurs sont invités à se présenter en priorité.",
    questionText: "Qui est invité à embarquer en premier ?",
    options: [
      { id: "A", text: "Les voyageurs en classe affaires seulement." },
      { id: "B", text: "Les passagers accompagnés de jeunes enfants." },
      { id: "C", text: "Les personnes voyageant sans aucun bagage." },
      { id: "D", text: "Les citoyens canadiens uniquement." }
    ],
    correctAnswer: "B",
    explanation: "L'annonce précise : 'Les passagers avec enfants mineurs sont invités à se présenter en priorité.'",
    speakers: [{ name: "Agent de porte", voice: "Puck" }]
  },
  {
    id: "co-10",
    number: 10,
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Message sonore dans un supermarché IGA à Lévis.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Musique de fond de supermarché",
    audioScript: "Chers clients, votre magasin fermera ses portes dans quinze minutes. Nous vous prions de vous diriger vers les caisses automatiques ou traditionnelles.",
    questionText: "Dans combien de temps le supermarché ferme-t-il ?",
    options: [
      { id: "A", text: "Dans 5 minutes." },
      { id: "B", text: "Dans 15 minutes." },
      { id: "C", text: "Dans 1 heure." },
      { id: "D", text: "Demain matin." }
    ],
    correctAnswer: "B",
    explanation: "L'annonce indique : 'votre magasin fermera ses portes dans quinze minutes'.",
    speakers: [{ name: "Annonceur magasin", voice: "Kore" }]
  },
  {
    id: "co-11",
    number: 11,
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce à la Bibliothèque publique de Trois-Rivières.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Chuchotement et calme de bibliothèque",
    audioScript: "Rappel à tous les abonnés : la journée d'échange de livres d'occasion aura lieu ce samedi au rez-de-chaussée. L'entrée est libre pour toute la famille.",
    questionText: "Quel événement est annoncé pour ce samedi ?",
    options: [
      { id: "A", text: "Une bourse d'échange de livres d'occasion." },
      { id: "B", text: "Un concours de poésie payant." },
      { id: "C", text: "Un cours d'informatique pour adultes." },
      { id: "D", text: "La rénovation du bâtiment principal." }
    ],
    correctAnswer: "A",
    explanation: "L'annonce informe sur 'la journée d'échange de livres d'occasion ce samedi'.",
    speakers: [{ name: "Bibliothécaire", voice: "Zephyr" }]
  },
  {
    id: "co-12",
    number: 12,
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Consigne au Musée des Beaux-Arts de Montréal.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Résonance de galerie d'art",
    audioScript: "Nous rappelons aux visiteurs que les photographies avec flash sont strictement interdites dans la salle des expositions temporaires pour protéger les œuvres.",
    questionText: "Que faut-il désactiver lors de la prise de photos dans les salles d'exposition ?",
    options: [
      { id: "A", text: "Le flash de l'appareil." },
      { id: "B", text: "La connexion Wi-Fi." },
      { id: "C", text: "Le son de son téléphone." },
      { id: "D", text: "L'enregistrement vidéo." }
    ],
    correctAnswer: "A",
    explanation: "Le consigne précise que 'les photographies avec flash sont strictly interdites'.",
    speakers: [{ name: "Guide musée", voice: "Kore" }]
  },

  // --- NIVEAU B1 (Questions 13 à 20) ---
  {
    id: "co-13",
    number: 13,
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Conversation entre deux collègues de travail à Ottawa.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruit ambiant feutré d'un espace de travail open-space",
    audioScript: "Marc : Dis-moi Élodie, tu as pu voir la nouvelle politique de télétravail du ministère ?\nÉlodie : Oui ! Nous pouvons travailler deux jours par semaine à domicile, à condition d'avoir l'accord du chef d'équipe le lundi matin.",
    questionText: "Quelle condition est nécessaire pour bénéficier du télétravail ?",
    options: [
      { id: "A", text: "Travailler uniquement le week-end." },
      { id: "B", text: "Avoir l'approbation du responsable le lundi." },
      { id: "C", text: "Acheter son propre matériel informatique." },
      { id: "D", text: "Déménager à moins de 5 km du bureau." }
    ],
    correctAnswer: "B",
    explanation: "Élodie indique la condition explicite : 'à condition d'avoir l'accord préalable du chef d'équipe le lundi matin'.",
    speakers: [
      { name: "Marc", voice: "Puck" },
      { name: "Élodie", voice: "Kore" }
    ]
  },
  {
    id: "co-14",
    number: 14,
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Échange entre un candidat à la recherche d'un logement et un agent immobilier à Québec.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruit léger de rue avec circulation automobile distante",
    audioScript: "Candidat : Le loyer mensuel de 1200 dollars comprend-il les frais d'électricité et d'eau chaude ?\nAgent : Non, les charges d'énergie sont payées à part par le locataire. En revanche, le chauffage central au gaz et la place de stationnement déneigée sont inclus.",
    questionText: "Quels services sont directement inclus dans le loyer de 1200 $ ?",
    options: [
      { id: "A", text: "L'électricité et l'abonnement Internet haut débit." },
      { id: "B", text: "Le chauffage central au gaz et le stationnement." },
      { id: "C", text: "Le ménage hebdomadaire de l'appartement." },
      { id: "D", text: "L'assurance habitation et les meubles." }
    ],
    correctAnswer: "B",
    explanation: "L'agent immobilier précise que 'le chauffage central au gaz et la place de stationnement... sont inclus dans le bail'.",
    speakers: [
      { name: "Candidat", voice: "Fenrir" },
      { name: "Agent", voice: "Zephyr" }
    ]
  },
  {
    id: "co-15",
    number: 15,
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Discussion sur le covoiturage pour un trajet Montréal-Québec.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruit d'habitacle de voiture roulant sur autoroute",
    audioScript: "Julie : On partage les frais d'essence pour le trajet jusqu'à Québec ?\nAntoine : Oui, super ! On utilise l'application de covoiturage et on se sépare le carburant et les péages en trois parts égales.",
    questionText: "Comment les deux voyageurs organisent-ils le paiement du trajet ?",
    options: [
      { id: "A", text: "Antoine paye la totalité du trajet." },
      { id: "B", text: "Ils divisent l'essence et les péages équitablement." },
      { id: "C", text: "L'application prend en charge tous les coûts." },
      { id: "D", text: "Julie échange des services contre le trajet." }
    ],
    correctAnswer: "B",
    explanation: "Antoine propose de 'séparer le carburant et les péages en trois parts égales'.",
    speakers: [
      { name: "Julie", voice: "Kore" },
      { name: "Antoine", voice: "Puck" }
    ]
  },
  {
    id: "co-16",
    number: 16,
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Renseignements sur l'abonnement à un gymnase à Laval.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Musique rythmée et bruits de machines de sport",
    audioScript: "Client : Y a-t-il un engagement sur un an pour la formule d'entraînement ?\nConseiller : Non, vous pouvez résilier votre abonnement à tout moment avec un préavis de 30 jours sans pénalité financière.",
    questionText: "Quelle est la condition de résiliation de l'abonnement sportif ?",
    options: [
      { id: "A", text: "S'engager obligatoirement sur 24 mois." },
      { id: "B", text: "Donner un préavis de 30 jours sans frais." },
      { id: "C", text: "Payer une amende forfaitaire de 200 $." },
      { id: "D", text: "Trouver un remplaçant pour l'abonnement." }
    ],
    correctAnswer: "B",
    explanation: "Le conseiller explique qu'on peut résilier 'à tout moment avec un préavis de 30 jours sans pénalité'.",
    speakers: [
      { name: "Client", voice: "Zephyr" },
      { name: "Conseiller", voice: "Fenrir" }
    ]
  },
  {
    id: "co-17",
    number: 17,
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Chronique environnementale sur ICI Radio-Canada Première.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Indicatif sonore de radio d'information",
    audioScript: "Journaliste : La ville de Sherbrooke lance ce lundi son nouveau programme de compostage obligatoire dans tous les immeubles résidentiels de plus de six logements afin de réduire de 40 % l'enfouissement des déchets organiques d'ici l'an prochain.",
    questionText: "Quel est l'objectif principal du nouveau programme de la ville de Sherbrooke ?",
    options: [
      { id: "A", text: "Construire un incinérateur de plastique." },
      { id: "B", text: "Réduire les déchets organiques enfouis de 40 %." },
      { id: "C", text: "Interdire les sacs en papier dans les épiceries." },
      { id: "D", text: "Augmenter les taxes municipales de ramassage." }
    ],
    correctAnswer: "B",
    explanation: "Le journaliste explique que le but est de 'réduire de 40 % l'enfouissement des déchets organiques'.",
    speakers: [{ name: "Journaliste Radio", voice: "Kore" }]
  },
  {
    id: "co-18",
    number: 18,
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Reportage culturel sur le Carnaval de Québec.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruits de foule joyeuse et fanfares en extérieur sous la neige",
    audioScript: "Reporter : Les festivités hivernales battent leur plein sur les Plaines d'Abraham. Cette année, le festival privilégie les activités familiales gratuites comme la sculpture sur glace et les courses de canot sur le fleuve Saint-Laurent gelé.",
    questionText: "Quelles activités sont particulièrement mises en valeur cette année ?",
    options: [
      { id: "A", text: "Les concerts payants en salle fermée." },
      { id: "B", text: "Les activités familiales gratuites en plein air." },
      { id: "C", text: "Un championnat de jeux vidéo rétros." },
      { id: "D", text: "Des défilés de mode estivale." }
    ],
    correctAnswer: "B",
    explanation: "Le reporter précise que 'le festival privilégie les activités familiales gratuites' en plein air.",
    speakers: [{ name: "Reporter", voice: "Zephyr" }]
  },
  {
    id: "co-19",
    number: 19,
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Conseil en orientation professionnelle à Gatineau.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bureau de conseil individuel",
    audioScript: "Conseillère : Pour réussir votre reconversion vers les métiers du numérique au Québec, je vous conseille de suivre une formation courte certifiante d'environ six mois reconnue par le ministère.",
    questionText: "Que recommande la conseillère pour réussir la reconversion ?",
    options: [
      { id: "A", text: "Repartir pour 5 ans d'études universitaires." },
      { id: "B", text: "Suivre une formation courte certifiante de 6 mois." },
      { id: "C", text: "Travailler immédiatement sans diplôme." },
      { id: "D", text: "Créer une entreprise à l'étranger." }
    ],
    correctAnswer: "B",
    explanation: "La conseillère préconise 'une formation courte certifiante d'environ six mois'.",
    speakers: [
      { name: "Conseillère", voice: "Kore" },
      { name: "Candidat", voice: "Puck" }
    ]
  },
  {
    id: "co-20",
    number: 20,
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Chronique locale à la radio communautaire de Saguenay.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio radio régional",
    audioScript: "Animateur : Un nouveau jardin communautaire biologique ouvre ses portes dans le quartier Chicoutimi. Les habitants intéressés peuvent réserver une parcelle de terre dès mardi matin sur le site de la municipalité.",
    questionText: "Où les citoyens doivent-ils s'inscrire pour obtenir une parcelle de jardin ?",
    options: [
      { id: "A", text: "En se déplaçant directement au jardin." },
      { id: "B", text: "Sur le site Internet officiel de la municipalité." },
      { id: "C", text: "En envoyant une lettre manuscrite." },
      { id: "D", text: "Auprès du marchand de légumes du quartier." }
    ],
    correctAnswer: "B",
    explanation: "L'animateur mentionne que l'inscription se fait 'sur le site de la municipalité'.",
    speakers: [{ name: "Animateur Radio", voice: "Fenrir" }]
  },

  // --- NIVEAU B2 (Questions 21 à 28) ---
  {
    id: "co-21",
    number: 21,
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Interview de recherche économique sur les tendances du marché du travail canadien.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio d'enregistrement d'émissions de radio spécialisée",
    audioScript: "Journaliste : Professeur Gagnon, quel est l'impact réel de l'intelligence artificielle sur l'emploi qualifié au Québec ?\nProfesseur : Nous assistons moins à une destruction massive d'emplois qu'à une restructuration profonde des tâches. L'enjeu majeur réside dans la capacité des entreprises à investir dans la formation continue pour éviter un décrochage des compétences.",
    questionText: "Selon le Professeur Gagnon, quel est le principal défi lié à l'intelligence artificielle ?",
    options: [
      { id: "A", text: "La baisse généralisée des salaires dans le secteur des technologies." },
      { id: "B", text: "L'obligation d'investir dans la formation continue des employés." },
      { id: "C", text: "La fermeture définitive des universités traditionnelles." },
      { id: "D", text: "La fuite des cerveaux vers le marché européen." }
    ],
    correctAnswer: "B",
    explanation: "Le spécialiste souligne que l'enjeu central est de 'former en continu les salariés' pour accompagner l'évolution des compétences.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Professeur Gagnon", voice: "Fenrir" }
    ]
  },
  {
    id: "co-22",
    number: 22,
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur les défis de la transition vers les véhicules électriques au Canada.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio de balado économique",
    audioScript: "Expert : Si l'adoption des véhicules électriques progresse rapidement en milieu urbain, l'autonomie des batteries par grand froid nordique et la densité du réseau de bornes de recharge rapide en région éloignée demeurent des freins psychologiques et techniques majeurs.",
    questionText: "Quels sont les deux obstacles majeurs mentionnés pour les régions éloignées ?",
    options: [
      { id: "A", text: "Le prix de l'électricité et l'absence de routes goudronnées." },
      { id: "B", text: "L'autonomie hivernale des batteries et le manque de bornes de recharge." },
      { id: "C", text: "L'interdiction légale de conduire en hiver." },
      { id: "D", text: "La taxe excessive sur l'achat de véhicules propres." }
    ],
    correctAnswer: "B",
    explanation: "L'expert cite la performance thermique des batteries et la couverture en bornes de recharge en région.",
    speakers: [{ name: "Expert Transport", voice: "Puck" }]
  },
  {
    id: "co-23",
    number: 23,
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Débat radiophonique sur l'organisation des espaces de travail d'entreprise.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio avec plusieurs micros",
    audioScript: "Intervenant : Le retour imposé en présentiel trois jours par semaine suscite des réticences chez les cadres. Ils estiment avoir prouvé leur productivité à distance et redoutent l'allongement des temps de transport quotidiens.",
    questionText: "Pour quelle raison principale les cadres désapprouvent-ils le retour obligatoire au bureau ?",
    options: [
      { id: "A", text: "Ils ne veulent plus travailler du tout." },
      { id: "B", text: "Ils regrettent le temps perdu dans les transports et estiment être efficaces chez eux." },
      { id: "C", text: "Ils refusent de côtoyer leurs collègues." },
      { id: "D", text: "Ils trouvent les locaux d'entreprise trop modernes." }
    ],
    correctAnswer: "B",
    explanation: "L'intervenant explique que les employés valorisent leur efficacité en télétravail et veulent éviter les transports.",
    speakers: [{ name: "Consultant RH", voice: "Zephyr" }]
  },
  {
    id: "co-24",
    number: 24,
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur le tourisme durable en Gaspésie.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bruits de vagues maritimes et de vent littoral",
    audioScript: "Journaliste : Face à l'afflux touristique estival menaçant l'écosystème fragile du rocher Percé, les municipalités gaspésiennes mettent en place des quotas de réservation obligatoire pour limiter la pression environnementale.",
    questionText: "Quelle mesure les municipalités prennent-elles pour protéger le site naturel ?",
    options: [
      { id: "A", text: "Fermer définitivement l'accès à toute la région." },
      { id: "B", text: "Instaurer des quotas de réservation obligatoire." },
      { id: "C", text: "Construire un grand complexe hôtelier sur le rocher." },
      { id: "D", text: "Interdire la vente de souvenirs locaux." }
    ],
    correctAnswer: "B",
    explanation: "Le reportage mentionne la mise en place de 'quotas de réservation obligatoire' pour préserver l'environnement.",
    speakers: [{ name: "Journaliste", voice: "Kore" }]
  },
  {
    id: "co-25",
    number: 25,
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur l'intégration des immigrants francophones en Ontario.",
    accent: "International / Afrique Francophone",
    backgroundAtmosphere: "Ambiance de bureau d'étude sociale",
    audioScript: "Sociologue : L'accès à des services de santé et d'éducation en français est le facteur déterminant de la rétention à long terme des familles immigrantes francophones dans les communautés en situation minoritaire.",
    questionText: "Selon l'étude, quel élément garantit le maintien des familles francophones dans leur région ?",
    options: [
      { id: "A", text: "Le climat estival chaud." },
      { id: "B", text: "La disponibilité de services publics en français (santé et éducation)." },
      { id: "C", text: "La proximité des frontières internationales." },
      { id: "D", text: "L'exemption totale d'impôts fédéraux." }
    ],
    correctAnswer: "B",
    explanation: "La sociologue démontre que la rétention dépend directement de l'accès aux services essentiels dans leur langue.",
    speakers: [{ name: "Sociologue", voice: "Puck" }]
  },
  {
    id: "co-26",
    number: 26,
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur la consommation et la sobriété numérique.",
    accent: "Métropolitain (France)",
    backgroundAtmosphere: "Indicatif radio d'économie contemporaine",
    audioScript: "Chroniqueur : La multiplication des promotions éclair en ligne incite au surachat d'équipements électroniques à faible durée de vie, aggravant le problème du traitement des déchets toxiques mondial.",
    questionText: "Quel impact négatif de la surconsommation d'électronique est dénoncé ?",
    options: [
      { id: "A", text: "L'augmentation des prix de l'alimentation." },
      { id: "B", text: "L'accumulation de déchets toxiques difficiles à traiter." },
      { id: "C", text: "Le manque de modèles de smartphones sur le marché." },
      { id: "D", text: "La hausse du coût des transports maritimes." }
    ],
    correctAnswer: "B",
    explanation: "Le chroniqueur met en garde contre 'l'aggravation du problème du traitement des déchets toxiques'.",
    speakers: [{ name: "Chroniqueur", voice: "Fenrir" }]
  },
  {
    id: "co-27",
    number: 27,
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Interview d'un ingénieur Hydro-Québec sur la modernisation du réseau.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio industriel propre",
    audioScript: "Ingénieur : L'intégration massive de l'énergie éolienne et solaire requiert la numérisation complète du réseau pour gérer l'intermittence sans compromettre la stabilité de l'approvisionnement lors des pics hivernaux.",
    questionText: "Pourquoi la numérisation du réseau électrique est-elle indispensable ?",
    options: [
      { id: "A", text: "Pour supprimer l'utilisation des barrages hydrauliques." },
      { id: "B", text: "Pour gérer la variabilité des énergies renouvelables en hiver." },
      { id: "C", text: "Pour vendre l'énergie uniquement aux États-Unis." },
      { id: "D", text: "Pour réduire le nombre d'abonnés résidentiels." }
    ],
    correctAnswer: "B",
    explanation: "L'ingénieur explique qu'il faut numériser pour 'gérer l'intermittence' des nouvelles sources renouvelables.",
    speakers: [{ name: "Ingénieur", voice: "Zephyr" }]
  },
  {
    id: "co-28",
    number: 28,
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur la santé mentale des jeunes étudiants à Montréal.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio radio d'actualité universitaire",
    audioScript: "Journaliste : Les universités québécoises renforcent leur soutien psychologique sur les campus en déployant des pairs-aidants formés pour intervenir dès la détection des premiers signes d'anxiété ou d'isolement.",
    questionText: "Quelle nouvelle mesure préventive est déployée dans les universités ?",
    options: [
      { id: "A", text: "L'annulation des examens de fin de trimestre." },
      { id: "B", text: "La formation d'étudiants pairs-aidants pour l'écoute précoce." },
      { id: "C", text: "L'interdiction d'étudier en bibliothèque." },
      { id: "D", text: "Le passage obligatoire au statut d'auditeur libre." }
    ],
    correctAnswer: "B",
    explanation: "Le reportage décrit le déploiement de 'pairs-aidants formés' parmi les étudiants.",
    speakers: [{ name: "Journaliste", voice: "Kore" }]
  },

  // --- NIVEAU C1 (Questions 29 à 34) ---
  {
    id: "co-29",
    number: 29,
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Débat environnemental diffusé à la télévision publique à Montréal.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Plateau de télévision avec acoustique contrôlée",
    audioScript: "Animatrice : Dr. Roy, la transition énergétique au Canada peut-elle concilier croissance économique et neutralité carbone ?\nDr. Roy : Cela suppose un changement de paradigme industriel. Les subventions aux énergies propres ne suffiront pas si elles ne s'accompagnent pas d'une réglementation contraignante sur la tarification du carbone et d'un investissement massif dans les réseaux de transport interurbains.",
    questionText: "D'après l'expert, quel levier doit accompagner les aides publiques aux énergies propres ?",
    options: [
      { id: "A", text: "La suppression de la TVA sur les hydrocarbures." },
      { id: "B", text: "Un cadre réglementaire strict sur le carbone et des investissements dans les transports collectifs." },
      { id: "C", text: "Le recours exclusif aux importations d'électricité." },
      { id: "D", text: "La baisse des budgets de la recherche scientifique." }
    ],
    correctAnswer: "B",
    explanation: "Le Dr. Roy exige 'une réglementation contraignante sur la tarification du carbone et un investissement massif dans les réseaux de transport'.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Dr. Roy", voice: "Fenrir" }
    ]
  },
  {
    id: "co-30",
    number: 30,
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Communication universitaire lors du Congrès des sciences humaines à Ottawa.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Amphi universitaire solennel",
    audioScript: "Conférencière : La préservation du patrimoine linguistique en milieu minoritaire exige de dépasser la seule défense institutionnelle pour investir la sphère numérique. Si la langue ne s'incarne pas dans la création culturelle contemporaine et les algorithmes de recommandation, elle s'expose à une marginalisation progressive.",
    questionText: "Quelle condition est jugée indispensable par la conférencière pour maintenir la vitalité de la langue ?",
    options: [
      { id: "A", text: "S'en remettre exclusivement aux traités constitutionnels." },
      { id: "B", text: "Investir la création numérique et les plateformes modernes." },
      { id: "C", text: "Interdire l'apprentissage des langues étrangères." },
      { id: "D", text: "Rendre l'usage d'Internet payant." }
    ],
    correctAnswer: "B",
    explanation: "La conférencière affirme qu'il faut 'investir la sphère numérique' et 'la création contemporaine' sous peine d'effacement.",
    speakers: [{ name: "Conférencière", voice: "Kore" }]
  },
  {
    id: "co-31",
    number: 31,
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien de bioéthique à la Faculté de Médecine de McGill.",
    accent: "Métropolitain (France)",
    backgroundAtmosphere: "Studio universitaire calme",
    audioScript: "Bioéthicien : L'accès généralisé à la thérapie génique pose une question de justice distributive primordiale. Si ces technologies demeurent l'apanage des systèmes de santé aisés, nous risquons de cristalliser biologiquement les inégalités socio-économiques existantes.",
    questionText: "Quel péril éthique majeur le spécialiste met-il en garde concernant la thérapie génique ?",
    options: [
      { id: "A", text: "L'interdiction de toute recherche biologique." },
      { id: "B", text: "L'accentuation biologique des inégalités sociales." },
      { id: "C", text: "Le manque d'intérêt des laboratoires pharmaceutiques." },
      { id: "D", text: "La baisse de l'espérance de vie globale." }
    ],
    correctAnswer: "B",
    explanation: "Le bioéthicien prévient qu'un accès inégalitaire risquerait de 'cristalliser biologiquement les inégalités socio-économiques'.",
    speakers: [{ name: "Bioéthicien", voice: "Puck" }]
  },
  {
    id: "co-32",
    number: 32,
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Symposium d'urbanisme bioclimatique à Québec.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Espace de conférence moderne",
    audioScript: "Architecte : L'adaptation climatique de nos cités nordiques implique de repenser l'imperméabilisation des sols. En remplaçant l'asphalte par des infrastructures végétalisées drainantes, nous prévenons les inondations subites tout en réduisant les îlots de chaleur urbains.",
    questionText: "Quel est l'avantage double des infrastructures végétalisées drainantes ?",
    options: [
      { id: "A", text: "Accélérer la circulation des automobiles et abaisser le coût de l'essence." },
      { id: "B", text: "Prévenir les inondations et atténuer les îlots de chaleur." },
      { id: "C", text: "Éliminer le besoin d'éclairage public la nuit." },
      { id: "D", text: "Supprimer la taxe foncière des résidents." }
    ],
    correctAnswer: "B",
    explanation: "L'architecte cite la double vertu : absorber l'eau pour éviter les inondations et lutter contre les îlots de chaleur.",
    speakers: [{ name: "Architecte", voice: "Zephyr" }]
  },
  {
    id: "co-33",
    number: 33,
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Analyse économique à l'Institut d'Études Politiques d'Ottawa.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Studio de podcasts universitaires",
    audioScript: "Économiste : Le vieillissement démographique de la population canadienne impose une révision structurelle du financement des retraites. Miser uniquement sur l'immigration de remplacement sans réformer l'âge de départ effectif risquerait de déséquilibrer les finances publiques.",
    questionText: "Selon l'économiste, pourquoi l'immigration seule ne suffit-elle pas face au défi démographique ?",
    options: [
      { id: "A", text: "Parce que les immigrants refusent de travailler dans les services." },
      { id: "B", text: "Parce qu'une réforme structurelle de l'âge de retraite reste indispensable." },
      { id: "C", text: "Parce que le taux de natalité est déjà au plus haut." },
      { id: "D", text: "Parce que les caisses de retraite sont fermées aux nouveaux arrivants." }
    ],
    correctAnswer: "B",
    explanation: "L'économiste soutient que l'immigration doit s'accompagner d'une réforme de l'âge de départ pour équilibrer les comptes.",
    speakers: [{ name: "Économiste", voice: "Fenrir" }]
  },
  {
    id: "co-34",
    number: 34,
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Conférence sur l'éthique des algorithmes judiciaires.",
    accent: "International / Afrique Francophone",
    backgroundAtmosphere: "Salle de conférence de la Faculté de Droit",
    audioScript: "Juriste : L'introduction d'algorithmes prédictifs dans l'évaluation du risque de récidive pénale soulève d'immenses réserves éthiques. Un modèle alimenté par des données historiques biaisées ne fait que reproduire et légitimer technologiquement des discriminations systémiques ancrées.",
    questionText: "Quel défaut majeur des algorithmes prédictifs est dénoncé par la juriste ?",
    options: [
      { id: "A", text: "Leur manque de rapidité de calcul informatique." },
      { id: "B", text: "La reproduction de discriminations contenues dans les données passées." },
      { id: "C", text: "Leur coût de maintenance financière excessive." },
      { id: "D", text: "Leur indisponibilité en langue française." }
    ],
    correctAnswer: "B",
    explanation: "La juriste démontre que les algorithmes perpétuent les biais systémiques présents dans leurs données d'apprentissage.",
    speakers: [{ name: "Juriste", voice: "Kore" }]
  },

  // --- NIVEAU C2 (Questions 35 à 39) ---
  {
    id: "co-35",
    number: 35,
    level: "C2",
    audioType: "sondage_rue",
    contextNote: "Conférence d'un sociologue des sciences à l'Université de Montréal.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Grand amphithéâtre universitaire",
    audioScript: "Conférenciers : La crise de la réplicabilité scientifique dans les sciences comportementales ne doit pas être interprétée comme un déni du savoir, mais comme l'émergence d'une exigence de rigueur méthodologique accrue portée par le mouvement de la science ouverte.",
    questionText: "Comment le conférencier qualifie-t-il la crise de réplicabilité ?",
    options: [
      { id: "A", text: "Comme la preuve définitive de l'inutilité de la recherche scientifique." },
      { id: "B", text: "Comme le moteur d'un renouveau méthodologique vers plus de transparence." },
      { id: "C", text: "Comme un complot orchestré par les éditeurs de revues." },
      { id: "D", text: "Comme un phénomène temporaire lié aux pannes d'ordinateurs." }
    ],
    correctAnswer: "B",
    explanation: "Le conférencier y voit un levier positif de rigueur et de transparence grâce à la science ouverte.",
    speakers: [{ name: "Sociologue des sciences", voice: "Fenrir" }]
  },
  {
    id: "co-36",
    number: 36,
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Analyse géopolitique sur l'Arctique au Conseil des relations internationales.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Salon feutré d'institut de recherche",
    audioScript: "Geopolitologue : L'ouverture progressive des voies navigables dans l'Arctique sous l'effet du réchauffement transforme cette zone de marge en un théâtre de rivalités souverainistes intenses où le droit de la mer se heurte aux velléités d'appropriation des ressources maritimes.",
    questionText: "Quel changement fondamental subit le bassin arctique d'après l'analyse ?",
    options: [
      { id: "A", text: "Un désintéressement général des grandes puissances." },
      { id: "B", text: "Le passage d'un espace périphérique à une zone de tensions souverainistes." },
      { id: "C", text: "La transformation immédiate de la zone en parc naturel protégé." },
      { id: "D", text: "La baisse dramatique des transports maritimes mondiaux." }
    ],
    correctAnswer: "B",
    explanation: "La géopolitologue souligne que la région devient un foyer de rivalités stratégiques et juridiques.",
    speakers: [{ name: "Géopolitologue", voice: "Puck" }]
  },
  {
    id: "co-37",
    number: 37,
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Discours inaugural au Congrès international de Philosophie du Cerveau.",
    accent: "Métropolitain (France)",
    backgroundAtmosphere: "Acoustique solennelle de grand palais des congrès",
    audioScript: "Philosophe : Assimiler le fonctionnement de l'esprit humain à l'exécution d'un modèle de langage probabiliste relève d'une illusion réductionniste. L'intentionnalité, le vécu phénoménal et la conscience incarnée ne sauraient se résumer à des calculs matriciels.",
    questionText: "Quelle critique centrale le philosophe adresse-t-il aux conceptions fonctionnalistes de l'IA ?",
    options: [
      { id: "A", text: "Il déplore la lenteur des processeurs informatiques actuels." },
      { id: "B", text: "Il rejette l'assimilation de la conscience humaine à de simples calculs statistiques." },
      { id: "C", text: "Il demande l'interdiction de toute recherche sur les réseaux de neurones." },
      { id: "D", text: "Il prône le remplacement des enseignants par des algorithmes." }
    ],
    correctAnswer: "B",
    explanation: "Le philosophe dénonce l'illusion réductionniste qui confond conscience incarnée et statistiques mathématiques.",
    speakers: [{ name: "Philosophe", voice: "Zephyr" }]
  },
  {
    id: "co-38",
    number: 38,
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Débat académique sur les modèles de décroissance sélective.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Salle de séminaire doctorale",
    audioScript: "Intervenant : Découpler la croissance du PIB de l'empreinte carbone à l'échelle globale relève de la chimère technologique. Une véritable soutenabilité écologique exige d'abandonner l'obsession de la croissance cumulative pour privilégier la sobriété structurelle.",
    questionText: "Quelle thèse défend l'intervenant concernant la transition écologique ?",
    options: [
      { id: "A", text: "Miser exclusivement sur l'innovation technique sans changer les modes de vie." },
      { id: "B", text: "Opter pour une sobriété structurelle en dépassant le paradigme de la croissance." },
      { id: "C", text: "Doubler la consommation d'énergie fossile d'ici 2030." },
      { id: "D", text: "Supprimer toute réglementation environnementale." }
    ],
    correctAnswer: "B",
    explanation: "L'intervenant affirme que l'innovation seule ne suffit pas et appelle à réorienter l'économie vers la sobriété.",
    speakers: [{ name: "Chercheur en Écologie", voice: "Kore" }]
  },
  {
    id: "co-39",
    number: 39,
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Présentation de recherche sur la sémiotique littéraire contemporaine.",
    accent: "Canadien (Québécois)",
    backgroundAtmosphere: "Bibliothèque rare d'archives littéraires",
    audioScript: "Linguiste : La déconstruction du récit traditionnel dans le roman francophone contemporain n'est pas un vain jeu de forme, mais une tentative poétique de rendre compte de l'éclatement des identités à l'ère de la mondialisation hyperconnectée.",
    questionText: "Quelle portée le linguiste attribue-t-il à la déconstruction narrative ?",
    options: [
      { id: "A", text: "Un simple exercice académique dépourvu de sens." },
      { id: "B", text: "Une expression artistique reflétant la complexité des identités modernes." },
      { id: "C", text: "Une erreur de traduction imputable aux éditeurs." },
      { id: "D", text: "Une tentative de simplifier la lecture pour les enfants." }
    ],
    correctAnswer: "B",
    explanation: "Le spécialiste y voit une démarche poétique profonde traduisant l'éclatement identitaire contemporain.",
    speakers: [{ name: "Linguiste", voice: "Puck" }]
  }
];

export const SAMPLE_CE_QUESTIONS: CEQuestion[] = [
  // --- NIVEAU A1 (Questions 1 à 6) ---
  {
    id: "ce-1",
    number: 1,
    level: "A1",
    textCategory: "annonce",
    textTitle: "Bibliothèque de quartier - Horaire d'été",
    textContent: "Pendant les mois de juillet et août, la bibliothèque sera ouverte du mardi au samedi de 9h00 à 13h00. Fermeture hebdomadaire le dimanche et le lundi. Accès libre et gratuit pour tous les résidents.",
    questionText: "Quand la bibliothèque est-elle ouverte en été ?",
    options: [
      { id: "A", text: "Tous les jours toute la journée." },
      { id: "B", text: "Du mardi au samedi le matin seulement." },
      { id: "C", text: "Le dimanche après-midi." },
      { id: "D", text: "Le lundi uniquement pour les étudiants." }
    ],
    correctAnswer: "B",
    explanation: "Le texte indique : 'du mardi au samedi de 9h00 à 13h00' (soit uniquement la matinée).",
  },
  {
    id: "ce-2",
    number: 2,
    level: "A1",
    textCategory: "annonce",
    textTitle: "Boulangerie Artisanale - Promotion du week-end",
    textContent: "Ce samedi, pour deux baguettes achetées, la troisième est offerte ! Profitez également de notre sélection de viennoiseries fraîches à partir de 7h00.",
    questionText: "Quelle est l'offre spéciale du samedi ?",
    options: [
      { id: "A", text: "Toutes les viennoiseries sont gratuites." },
      { id: "B", text: "La troisième baguette est gratuite pour deux achetées." },
      { id: "C", text: "La boulangerie offre un café à chaque client." },
      { id: "D", text: "Une réduction de 50 % sur tout le magasin." }
    ],
    correctAnswer: "B",
    explanation: "Le texte stipule : 'pour deux baguettes achetées, la troisième est offerte !'",
  },
  {
    id: "ce-3",
    number: 3,
    level: "A1",
    textCategory: "annonce",
    textTitle: "Avis aux résidents - Nettoyage de l'immeuble",
    textContent: "Le lavage des vitres de la cage d'escalier aura lieu ce mardi 12 octobre. Merci de ne laisser aucun objet personnel sur les rebords de fenêtres.",
    questionText: "Que demande-t-on aux résidents de l'immeuble ?",
    options: [
      { id: "A", text: "De laver eux-mêmes leurs fenêtres." },
      { id: "B", text: "De libérer les rebords de fenêtres d'objets personnels." },
      { id: "C", text: "De quitter l'immeuble le mardi 12 octobre." },
      { id: "D", text: "De fermer le gaz toute la journée." }
    ],
    correctAnswer: "B",
    explanation: "L'avis indique : 'Merci de ne laisser aucun objet personnel sur les rebords de fenêtres.'",
  },
  {
    id: "ce-4",
    number: 4,
    level: "A1",
    textCategory: "annonce",
    textTitle: "Centre Sportif - Cours d'essai gratuit",
    textContent: "Venez découvrir nos séances d'aquagym chaque mercredi de 18h00 à 19h00. Premier cours gratuit sur présentation de cette carte d'invitation.",
    questionText: "Comment bénéficier de la séance gratuite ?",
    options: [
      { id: "A", text: "En payant un abonnement annuel." },
      { id: "B", text: "En présentant la carte d'invitation le mercredi." },
      { id: "C", text: "En venant le dimanche matin." },
      { id: "D", text: "En réservant trois mois à l'avance." }
    ],
    correctAnswer: "B",
    explanation: "Le texte précise : 'Premier cours gratuit sur présentation de cette carte d'invitation.'",
  },
  {
    id: "ce-5",
    number: 5,
    level: "A1",
    textCategory: "courriel",
    textTitle: "Invitation à dîner",
    textContent: "Salut Éric, je t'invite à dîner chez moi vendredi soir vers 19h30. Je vais préparer des spécialités canadiennes. Dis-moi si tu es libre !",
    questionText: "Quel est le sujet du courriel ?",
    options: [
      { id: "A", text: "Une proposition d'invitation à dîner vendredi." },
      { id: "B", text: "Une demande de prêt de voiture." },
      { id: "C", text: "L'annulation d'un voyage." },
      { id: "D", text: "Une recherche d'emploi." }
    ],
    correctAnswer: "A",
    explanation: "L'auteur écrit : 'je t'invite à dîner chez moi vendredi soir'.",
  },
  {
    id: "ce-6",
    number: 6,
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche - Chat perdu quartier Montcalm",
    textContent: "Perdu chat blanc aux yeux bleus nommé Caramel dans le parc. Si vous le voyez, merci d'appeler d'urgence le 418-555-0199.",
    questionText: "Que devez-vous faire si vous trouvez le chat ?",
    options: [
      { id: "A", text: "L'emmener au vétérinaire sans prévenir." },
      { id: "B", text: "Téléphoner au numéro indiqué sur l'affiche." },
      { id: "C", text: "Lui donner à manger et le garder." },
      { id: "D", text: "Déposer une affiche dans le journal local." }
    ],
    correctAnswer: "B",
    explanation: "L'affiche demande : 'merci d'appeler d'urgence le 418-555-0199'.",
  },

  // --- NIVEAU A2 (Questions 7 à 12) ---
  {
    id: "ce-7",
    number: 7,
    level: "A2",
    textCategory: "courriel",
    textTitle: "Confirmation de consultation médicale",
    textContent: "Objet : Confirmation de votre rendez-vous au Centre médical de la Cité\n\nBonjour M. Dubois,\n\nNous vous confirmons votre rendez-vous de suivi médical avec le Dr Vachon pour le mardi 14 novembre à 10h15, au 3e étage (bureau 308). Nous vous prions de vous présenter quinze minutes avant l'heure prévue afin de valider votre dossier administratif à l'accueil.\n\nMerci d'apporter votre carte d'assurance maladie valide ainsi que votre liste complète de médicaments actuels. En cas d'empêchement, veuillez nous prévenir au moins 24 heures à l'avance.",
    questionText: "Quels documents le patient doit-il apporter lors de sa visite ?",
    options: [
      { id: "A", text: "Son acte de naissance et une photo d'identité." },
      { id: "B", text: "Sa carte d'assurance maladie et la liste de ses médicaments." },
      { id: "C", text: "Un chèque de caution de 500 dollars." },
      { id: "D", text: "Une attestation d'employeur récente." }
    ],
    correctAnswer: "B",
    explanation: "Le courriel indique clairement : 'Merci d'apporter votre carte d'assurance maladie valide et votre liste de médicaments.'",
  },
  {
    id: "ce-8",
    number: 8,
    level: "A2",
    textCategory: "communique_officiel",
    textTitle: "Avis Réseau de Transport - Renouvellement de la carte d'usager",
    textContent: "À l'attention de la clientèle étudiante\n\nLe Réseau de Transport Urbain rappelle que tous les étudiants inscrits à temps plein dans un établissement d'enseignement supérieur doivent renouveler leur carte de transport à tarif réduit avant le 30 septembre. Cette démarche peut être effectuée en ligne sur notre portail client ou directement aux guichets des gares principales sur présentation d'une preuve d'inscription pour l'année en cours.\n\nPassé cette date limite, la réduction sera suspendue et le plein tarif ordinaire sera automatiquement appliqué à chaque trajet effectué.",
    questionText: "Que se passe-t-il si un étudiant ne renouvelle pas sa carte avant le 30 septembre ?",
    options: [
      { id: "A", text: "Son abonnement sera automatiquement annulé." },
      { id: "B", text: "Il devra payer le plein tarif habituel." },
      { id: "C", text: "Il aura une amende de 100 dollars." },
      { id: "D", text: "Il recevra une nouvelle carte par la poste." }
    ],
    correctAnswer: "B",
    explanation: "Le communiqué précise : 'Passé cette date, le plein tarif sera appliqué à chaque trajet.'",
  },
  {
    id: "ce-9",
    number: 9,
    level: "A2",
    textCategory: "annonce",
    textTitle: "Atelier de conversation francophone gratuit",
    textContent: "Le Centre communautaire de Rosemont a le plaisir d'organiser tous les samedis matin, de 10h00 à 12h00, un atelier convivial de discussion en français spécialement conçu pour les nouveaux arrivants. Les séances sont animées par des bénévoles autour de thèmes pratiques de la vie quotidienne : recherche d'emploi, démarches scolaires ou découverte de la culture québécoise.\n\nL'inscription est gratuite sur notre site Internet. De plus, une garderie gratuite encadrée par des éducatrices qualifiées est disponible sur place pour vos enfants âgés de 2 à 8 ans.",
    questionText: "Quel service complémentaire est proposé aux parents pendant l'atelier ?",
    options: [
      { id: "A", text: "Un cours de soutien scolaire gratuit." },
      { id: "B", text: "Un service de garde d'enfants sur place." },
      { id: "C", text: "La distribution de repas chauds." },
      { id: "D", text: "Un atelier de rédaction de CV." }
    ],
    correctAnswer: "B",
    explanation: "Le texte annonce : 'Une garderie gratuite est disponible sur place pour vos enfants.'",
  },
  {
    id: "ce-10",
    number: 10,
    level: "A2",
    textCategory: "annonce",
    textTitle: "Musée d'Art Contemporain - Journée Portes Ouvertes",
    textContent: "À l'occasion des Journées annuelles du Patrimoine, le Musée d'Art Contemporain accueille le public de 9h30 à 18h00 avec une programmation spéciale de visites guidées et de rencontres d'artistes. L'accès à toutes nos galeries permanentes est totalement gratuit ce dimanche pour les étudiants ainsi que pour les jeunes de moins de 26 ans, sur simple présentation d'une pièce justificative officielle à la billetterie.\n\nLes expositions temporaires restent soumises au tarif réduit habituel et le café du musée proposera des menus familiaux toute la journée.",
    questionText: "Qui bénéficie de la gratuité ce dimanche ?",
    options: [
      { id: "A", text: "Tous les visiteurs sans exception." },
      { id: "B", text: "Les étudiants et les jeunes de moins de 26 ans." },
      { id: "C", text: "Les membres du personnel du musée uniquement." },
      { id: "D", text: "Les groupes scolaires du primaire." }
    ],
    correctAnswer: "B",
    explanation: "L'annonce indique l'accès gratuit 'pour les étudiants et les jeunes de moins de 26 ans'.",
  },
  {
    id: "ce-11",
    number: 11,
    level: "A2",
    textCategory: "courriel",
    textTitle: "Confirmation de réservation hôtelière",
    textContent: "Chère cliente,\n\nNous avons le plaisir de vous confirmer votre réservation de deux nuits à l'Hôtel de la Plage, du 15 au 17 juillet, en chambre double avec vue sur le lac. L'arrivée et la remise des clés s'effectuent à partir de 15h00 à la réception ouverte 24 heures sur 24.\n\nLe petit-déjeuner buffet est servi chaque matin de 7h00 à 10h00 au restaurant principal situé au rez-de-chaussée. Si vous arrivez plus tôt dans la journée, notre bagagerie sécurisée pourra conserver vos valises gratuitement.",
    questionText: "À partir de quelle heure pouvez-vous récupérer votre chambre d'hôtel ?",
    options: [
      { id: "A", text: "Dès 7h00 du matin." },
      { id: "B", text: "À partir de 15h00." },
      { id: "C", text: "Uniquement après 20h00." },
      { id: "D", text: "À midi pile." }
    ],
    correctAnswer: "B",
    explanation: "Le courriel précise que 'L'arrivée s'effectue à partir de 15h00'.",
  },
  {
    id: "ce-12",
    number: 12,
    level: "A2",
    textCategory: "annonce",
    textTitle: "Règlement de copropriété - Tri sélectif",
    textContent: "Afin d'assurer la propreté des aires communes et de faciliter le travail des équipes municipales de collecte, le syndicat des copropriétaires rappelle les consignes du tri sélectif. Les bacs bleus destinés au recyclage du papier, du carton propre et des emballages plastiques autorisés doivent être déposés en bordure du trottoir le mardi soir après 20h00, et rentrés dès le mercredi midi.\n\nAttention : aucun sac de plastique noir contenant des ordures mélangées ne sera ramassé par les services municipaux dans ces bacs.",
    questionText: "Quand faut-il sortir les bacs de recyclage sur le trottoir ?",
    options: [
      { id: "A", text: "Le mardi soir après 20h00." },
      { id: "B", text: "Le mercredi matin à 11h00." },
      { id: "C", text: "Tous les jours à n'importe quelle heure." },
      { id: "D", text: "Le dimanche avant midi." }
    ],
    correctAnswer: "A",
    explanation: "La consigne fixe la plage horaire : 'le mardi soir après 20h00'.",
  },

  // --- NIVEAU B1 (Questions 13 à 20) ---
  {
    id: "ce-13",
    number: 13,
    level: "B1",
    textCategory: "article_presse",
    textTitle: "L'essor des voitures électriques au Québec",
    textContent: "Longtemps considérée comme un choix marginal réservé aux passionnés de technologie, la voiture électrique connaît aujourd'hui une progression spectaculaire sur les routes québécoises. Avec l'augmentation rapide des bornes de recharge rapide déployées le long des grands axes routiers, les craintes liées à l'autonomie lors des longs déplacements hivernaux s'estompent progressivement. Parallèlement, les subventions gouvernementales accordées à l'achat permettent de réduire l'écart de prix initial avec les modèles traditionnels à essence.\n\nSelon les derniers bilans publiés par les associations de concessionnaires, le Québec enregistre désormais une part de marché record en Amérique du Nord pour les véhicules zéro émission. Les experts du secteur estiment même que si la capacité des réseaux électriques suit la demande, la grande majorité des automobiles neuves vendues d'ici 2030 seront entièrement électriques ou hybrides rechargeables, transformant durablement les habitudes de mobilité dans la province.",
    questionText: "Quelles sont les deux raisons principales de la hausse des ventes au Québec ?",
    options: [
      { id: "A", text: "La hausse du prix de l'électricité et la fermeture des réseaux de transport." },
      { id: "B", text: "Le réseau étendu de bornes de recharge et les aides financières de l'État." },
      { id: "C", text: "La baisse des impôts fonciers pour les automobilistes." },
      { id: "D", text: "L'interdiction de conduire des voitures essence en centre-ville." }
    ],
    correctAnswer: "B",
    explanation: "Le texte mentionne 'l'augmentation des bornes de recharge rapide... et les subventions gouvernementales'.",
  },
  {
    id: "ce-14",
    number: 14,
    level: "B1",
    textCategory: "courriel",
    textTitle: "Politique interne de télétravail",
    textContent: "À l'attention de l'ensemble du personnel,\n\nAprès une phase pilote de six mois évaluée très positivement par les différents services, la direction générale confirme l'adoption officielle du mode de travail hybride au sein de notre organisation. Afin de favoriser un meilleur équilibre entre vie professionnelle et vie personnelle tout en réduisant le temps passé dans les transports, chaque employé admissible pourra désormais effectuer jusqu'à deux jours de télétravail par semaine.\n\nToutefois, afin de préserver la cohésion des projets collectifs et d'assurer une présence suffisante lors des réunions interservices, une organisation rigoureuse demeure indispensable. Les employés souhaitant bénéficier de cette flexibilité doivent donc soumettre leur calendrier hebdomadaire à leur responsable d'équipe pour validation préalable avant le dernier vendredi de chaque mois. L'équipement ergonomique de base continue d'être pris en charge par l'entreprise.",
    questionText: "Quelle formalité administrative est demandée aux employés ?",
    options: [
      { id: "A", text: "Acheter un nouvel ordinateur de bureau." },
      { id: "B", text: "Soumettre leur planning au responsable pour accord." },
      { id: "C", text: "Signer un nouveau contrat de travail." },
      { id: "D", text: "Justifier d'un certificat médical annuel." }
    ],
    correctAnswer: "B",
    explanation: "Le courriel demande de 'soumettre leur calendrier hebdomadaire au responsable d'équipe pour validation'.",
  },
  {
    id: "ce-15",
    number: 15,
    level: "B1",
    textCategory: "article_presse",
    textTitle: "L'agriculture urbaine séduit les citoyens",
    textContent: "Depuis quelques étés, le paysage des quartiers centraux de Montréal se verdit à vue d'œil grâce à la multiplication des projets d'agriculture urbaine. De plus en plus de toits plats d'immeubles commerciaux, de cours d'écoles et de terrains vagues municipaux se transforment en potagers collectifs soigneusement entretenus par des comités bénévoles ou des coopératives spécialisées. Tomates ancestrales, fines herbes et courges poussent désormais à quelques mètres des grands boulevards.\n\nAu-delà de l'intérêt évident de produire des légumes frais et biologiques en circuit ultracourt, ces initiatives remplissent des fonctions urbaines essentielles. D'un point de vue climatique, la couverture végétale rafraîchit les bâtiments et contribue concrètement à lutter contre les îlots de chaleur estivaux. Sur le plan humain, cultiver côte à côte des bacs de terre permet de briser l'isolement des grandes villes et de créer un véritable lien social entre voisins de générations et d'origines variées.",
    questionText: "Quel est l'un des bénéfices sociaux mentionnés ?",
    options: [
      { id: "A", text: "La réduction du bruit des avions." },
      { id: "B", text: "Le renforcement des liens d'amitié et de voisinage." },
      { id: "C", text: "L'augmentation des loyers dans le quartier." },
      { id: "D", text: "La suppression complète des supermarchés." }
    ],
    correctAnswer: "B",
    explanation: "L'article souligne l'opportunité de 'créer du lien social entre voisins'.",
  },
  {
    id: "ce-16",
    number: 16,
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Numérisation des services de la Bibliothèque Nationale",
    textContent: "Communiqué de presse — Bibliothèque nationale du Canada\n\nÀ l'issue d'un vaste chantier de conservation mené durant quatre années avec des archivistes et des restaurateurs spécialisés, la Bibliothèque nationale du Canada annonce aujourd'hui la mise en ligne gratuite de plus de 50 000 ouvrages historiques, revues anciennes et cartes géographiques entièrement numérisés en haute définition. Les utilisateurs peuvent consulter les documents directement depuis un navigateur sans aucune création de compte payant.\n\nCette initiative majeure d'intérêt public poursuit un double objectif : d'une part, faciliter le travail des chercheurs et étudiants en limitant la manipulation physique d'originaux fragiles ; d'autre part, rompre l'isolement géographique en rendant le patrimoine littéraire et historique national pleinement accessible à tous les citoyens vivant en région éloignée, sur un pied d'égalité avec les résidents des grandes métropoles.",
    questionText: "Quel est l'objectif premier de cette numérisation ?",
    options: [
      { id: "A", text: "Fermer définitivement les bâtiments physiques de la bibliothèque." },
      { id: "B", text: "Rendre le patrimoine littéraire accessible aux habitants des régions éloignées." },
      { id: "C", text: "Vendre des abonnements payants à l'étranger." },
      { id: "D", text: "Remplacer tous les enseignants par des livres numériques." }
    ],
    correctAnswer: "B",
    explanation: "Le texte explique vouloir 'rendre le patrimoine littéraire accessible à tous les citoyens en région éloignée'.",
  },
  {
    id: "ce-17",
    number: 17,
    level: "B1",
    textCategory: "opinion",
    textTitle: "Pour un bilinguisme précoce dès l'école primaire",
    textContent: "Pendant des décennies, certains pédagogues ont redouté que l'exposition simultanée à deux langues dès la petite enfance ne retarde la maîtrise de la langue maternelle ou ne crée un mélange lexical durable chez les élèves. Or, les recherches récentes en psycholinguistique et en neuroéducation viennent balayer ces inquiétudes héritées d'une vision réductrice de l'apprentissage.\n\nL'apprentissage simultané du français et de l'anglais chez les jeunes enfants favorise au contraire la flexibilité cognitive, renforce l'attention sélective et développe très tôt la capacité d'adaptation culturelle face à l'altérité. Loin de provoquer une quelconque confusion mentale, l'immersion linguistique précoce apprend au cerveau à jongler avec différents systèmes symboliques et prépare efficacement les citoyens de demain à évoluer avec aisance dans un monde professionnel et social profondément interconnecté.",
    questionText: "Selon l'auteur, quel avantage apporte l'apprentissage précoce des deux langues ?",
    options: [
      { id: "A", text: "Il provoque une confusion mentale permanente." },
      { id: "B", text: "Il développe la souplesse intellectuelle et l'adaptabilité." },
      { id: "C", text: "Il réduit le nombre d'heures de cours à l'école." },
      { id: "D", text: "Il garantit un salaire élevé à l'âge adulte." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur soutient que le bilinguisme 'favorise la flexibilité cognitive et développe l'adaptation'.",
  },
  {
    id: "ce-18",
    number: 18,
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Appel au bénévolat pour les refuges hivernaux",
    textContent: "Alors que les prévisions météorologiques annoncent déjà une chute marquée des températures nocturnes pour le début du mois de novembre, les organismes communautaires du centre-ville de Montréal se préparent à accueillir un nombre accru de personnes vulnérables. À l'approche des grands froids, la Mission Old Brewery lance donc une campagne d'urgence pour recruter au moins cinquante nouveaux bénévoles réguliers capables de donner quatre heures par semaine.\n\nAucune formation médicale préalable n'est exigée pour rejoindre les équipes de solidarité, chaque participant recevant un accompagnement d'accueil dès son premier quart. Les missions proposées sur place consistent principalement à distribuer des repas chauds préparés en cuisine collective, à trier les dons de vêtements d'hiver par taille et surtout à offrir une présence attentive et une écoute chaleureuse aux personnes sans-abri qui franchissent les portes du refuge.",
    questionText: "Quelles tâches seront confiées aux nouveaux bénévoles ?",
    options: [
      { id: "A", text: "Construire des immeubles de logements." },
      { id: "B", text: "Servir des repas, trier des habits et accueillir les bénéficiaires." },
      { id: "C", text: "Collecter des impôts pour la municipalité." },
      { id: "D", text: "Organiser des voyages à l'étranger." }
    ],
    correctAnswer: "B",
    explanation: "Le texte énumère : 'distribuer des repas chauds, trier des vêtements d'hiver et offrir une écoute'.",
  },
  {
    id: "ce-19",
    number: 19,
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Extension de la ligne de tramway à Québec",
    textContent: "Après plusieurs années de débats publics intenses et d'études techniques complémentaires, le vaste projet de réseau structurant de transport à Québec franchit cette semaine une étape décisive. Le conseil municipal vient en effet d'approuver officiellement le tracé définitif de la nouvelle ligne de tramway électrique reliant les quartiers animés de la haute-ville aux secteurs résidentiels en pleine croissance de la banlieue est.\n\nSelon les projections détaillées des urbanistes chargés du dossier, ce nouveau mode de transport collectif à haute fréquence devrait permettre de réduire le trafic automobile quotidien d'environ 20 % sur les axes saturés aux heures de pointe. De plus, l'aménagement de voies piétonnes élargies et de pistes cyclables sécurisées tout au long du parcours offrira l'occasion unique de revitaliser durablement les artères commerçantes traversées par la ligne.",
    questionText: "Quel est l'impact environnemental et économique attendu ?",
    options: [
      { id: "A", text: "Une augmentation des bouchons de circulation." },
      { id: "B", text: "Une diminution de 20 % du trafic auto et la redynamisation des commerces." },
      { id: "C", text: "La fermeture définitive des commerces du centre-ville." },
      { id: "D", text: "La suppression de toutes les lignes d'autobus." }
    ],
    correctAnswer: "B",
    explanation: "L'article mentionne la réduction de 20 % de la circulation automobile et la revitalisation commerçante.",
  },
  {
    id: "ce-20",
    number: 20,
    level: "B1",
    textCategory: "courriel",
    textTitle: "Semaine d'intégration des étudiants internationaux",
    textContent: "Chères étudiantes, chers étudiants,\n\nToute l'équipe du campus est ravie de vous souhaiter la bienvenue à l'Université Laval pour cette nouvelle rentrée académique ! Nous savons que s'installer dans une nouvelle ville et parfois dans un nouveau pays soulève de nombreuses questions pratiques dès les premiers jours suivant votre arrivée.\n\nPour vous accompagner concrètement dans votre installation, le bureau des étudiants internationaux organise durant toute la semaine prochaine une série d'ateliers d'orientation gratuits dans le pavillon central. Ces séances interactives porteront notamment sur la recherche d'un logement étudiant fiable, les démarches obligatoires d'assurance maladie, l'ouverture d'un compte bancaire et le fonctionnement détaillé du réseau de transport en commun local. N'hésitez pas à vous inscrire dès aujourd'hui sur votre espace étudiant.",
    questionText: "Quel soutien est proposé aux nouveaux étudiants arrivants ?",
    options: [
      { id: "A", text: "L'octroi d'une bourse d'étude automatique à tous." },
      { id: "B", text: "Des ateliers pratiques sur le logement, l'assurance et le transport." },
      { id: "C", text: "La fourniture d'un véhicule de fonction gratuit." },
      { id: "D", text: "Des cours de cuisine obligatoire tous les soirs." }
    ],
    correctAnswer: "B",
    explanation: "Le courriel présente des ateliers 'sur le logement, les démarches d'assurance et le réseau de transport'.",
  },

  // --- NIVEAU B2 (Questions 21 à 28) ---
  {
    id: "ce-21",
    number: 21,
    level: "B2",
    textCategory: "opinion",
    textTitle: "Éditorial : La crise du logement et le défi d'aménagement régional",
    textContent: "Rarement la question de l'accès au logement aura occupé une place aussi centrale dans le débat public canadien. Face à des taux d'inoccupation historiquement bas et à une flambée continue des loyers dans les quartiers centraux des grandes métropoles, la réponse réflexe des décideurs consiste souvent à promettre l'accélération de la construction de tours résidentielles à haute densité. Si cette densification ciblée autour des axes de transport collectif demeure nécessaire, la considérer comme l'unique remède relève d'une myopie urbanistique préoccupante.\n\nLa rareté des logements locatifs abordables ne pourra en effet être durablement résorbée si la croissance démographique et économique continue de se concentrer exclusivement sur trois ou quatre pôles urbains déjà saturés. Une véritable stratégie nationale d'aménagement du territoire exige de voir plus loin que les frontières métropolitaines et d'investir massivement dans les infrastructures de transport interurbain, les services publics de proximité et les réseaux de télécommunication à haut débit des villes moyennes.\n\nC'est seulement à cette condition que ces municipalités régionales pourront offrir une qualité de vie attractive et encourager l'implantation durable de nouvelles familles, de jeunes travailleurs qualifiés et d'entreprises innovantes, allégeant du même coup la pression immobilière qui étouffe aujourd'hui les grands centres.",
    questionText: "Quelle solution globale est préconisée dans cet éditorial ?",
    options: [
      { id: "A", text: "Augmenter les loyers pour décourager les nouveaux arrivants." },
      { id: "B", text: "Développer les infrastructures dans les villes moyennes pour rééquilibrer la population." },
      { id: "C", text: "Interdire toute nouvelle construction dans les grandes métropoles." },
      { id: "D", text: "Subventionner uniquement les propriétaires d'appartements de luxe." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur plaide pour une stratégie régionale axée sur les investissements dans les villes moyennes.",
  },
  {
    id: "ce-22",
    number: 22,
    level: "B2",
    textCategory: "article_presse",
    textTitle: "L'impact des algorithmes sur la santé mentale des adolescents",
    textContent: "Longtemps abordée sous l'angle moral ou disciplinaire, la question du temps passé par les adolescents devant les écrans fait désormais l'objet d'investigations neuroscientifiques rigoureuses. Plusieurs études récentes publiées dans des revues médicales internationales mettent en garde non pas tant contre les outils numériques eux-mêmes que contre l'architecture persuasive de certaines plateformes basées sur la recommandation algorithmique continue et le défilement infini.\n\nLes chercheurs expliquent que ces interfaces sont délibérément conçues pour capter et retenir l'attention le plus longtemps possible grâce à des mécanismes de renforcement intermittent. En stimulant artificiellement le système de récompense cérébral — et plus particulièrement la libération de dopamine — par des notifications incessantes et des contenus soigneusement calibrés selon les réactions émotionnelles de l'utilisateur, ces applications finissent par épuiser les capacités de régulation attentionnelle.\n\nChez les jeunes dont le cortex préfrontal est encore en pleine maturation, cette surexposition nocturne et diurne s'accompagne d'une hausse documentée des risques d'anxiété sociale, de comparaison corporelle dévalorisante et de troubles graves du sommeil. Les pédiatres appellent ainsi les législateurs à exiger plus de transparence sur le paramétrage de ces algorithmes auprès des mineurs.",
    questionText: "Quel mécanisme biologique est perturbé par la recommandation algorithmique ?",
    options: [
      { id: "A", text: "La digestion des aliments." },
      { id: "B", text: "Le système de récompense cérébral, entraînant anxiété et insomnie." },
      { id: "C", text: "Le développement de la croissance osseuse." },
      { id: "D", text: "La capacité de vision nocturne." }
    ],
    correctAnswer: "B",
    explanation: "Le texte explique que la stimulation du système de récompense cérébral altère le sommeil et cause de l'anxiété.",
  },
  {
    id: "ce-23",
    number: 23,
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Objectifs d'immigration francophone hors Québec",
    textContent: "Communiqué officiel — Ministère de l'Immigration, des Réfugiés et de la Citoyenneté\n\nÀ l'occasion de la présentation du plan pluriannuel des niveaux d'immigration au Parlement, le gouvernement fédéral a annoncé le relèvement progressif de ses cibles d'accueil en langue française. Ces nouveaux seuils ambitieux visent spécifiquement à accroître la proportion d'immigrants d'expression française choisissant de s'établir dans les communautés situées dans les provinces et territoires majoritairement anglophones.\n\nPour atteindre cet objectif sans se limiter à des déclarations d'intention, le programme prévoit un financement accru destiné aux organismes d'accueil francophones en région, à la reconnaissance accélérée des diplômes étrangers ainsi qu'à la promotion ciblée à l'international des bassins d'emploi canadiens hors des trois plus grandes agglomérations.\n\nSelon les autorités, cette mesure stratégique répond à une double urgence : préserver à long terme le poids démographique et la vitalité des communautés francophones et acadiennes en situation minoritaire, tout en permettant de répondre concrètement à la pénurie persistante de main-d'œuvre qualifiée dans des secteurs vitaux tels que les soins de santé, la petite enfance et l'éducation.",
    questionText: "Quels sont les deux enjeux majeurs visés par ce plan d'immigration ?",
    options: [
      { id: "A", text: "Baisse de la population francophone et fermeture des écoles." },
      { id: "B", text: "Maintien du poids démographique francophone et comblement de la pénurie de main-d'œuvre." },
      { id: "C", text: "Augmentation des impôts fédéraux et baisse du salaire minimum." },
      { id: "D", text: "Financement exclusif des grandes entreprises pétrolières." }
    ],
    correctAnswer: "B",
    explanation: "Le communiqué énonce la préservation du poids démographique et la réponse aux besoins en main-d'œuvre.",
  },
  {
    id: "ce-24",
    number: 24,
    level: "B2",
    textCategory: "opinion",
    textTitle: "Repenser le financement de l'enseignement supérieur",
    textContent: "Alors que les universités nord-américaines font face à des coûts de fonctionnement croissants — entre l'entretien de bâtiments vieillissants, la modernisation des laboratoires numériques et le financement de la recherche fondamentale —, le débat récurrent sur la tarification des études supérieures refait surface avec une acuité particulière. Comment assurer l'excellence académique sans transformer l'endettement étudiant en fardeau insurmontable dès l'entrée dans la vie active ?\n\nDeux modèles philosophiques s'affrontent nettement autour de cette question budgétaire. D'un côté, plusieurs économistes et administrateurs préconisent une hausse modulée des frais de scolarité selon les filières, assortie d'un système renforcé de bourses au mérite et de prêts à remboursement contingent au revenu futur. À leurs yeux, ceux qui tireront statistiquement des salaires plus élevés grâce à leur diplôme doivent assumer une part raisonnable du coût réel de leur formation.\n\nDe l'autre côté, syndicats étudiants et sociologues de l'éducation défendent avec vigueur le principe de la gratuité universelle financée par l'impôt progressif sur le revenu et les entreprises. Ils estiment que traiter le savoir comme un bien collectif plutôt que comme un investissement privé demeure la seule garantie d'une véritable mobilité sociale pour les jeunes issus de milieux modestes.",
    questionText: "Quelles sont les deux visions opposées présentées dans le texte ?",
    options: [
      { id: "A", text: "Fermer les universités privées ou les rendre gratuites." },
      { id: "B", text: "Des frais modulés avec bourses contre la gratuité financée par l'impôt." },
      { id: "C", text: "Enseigner uniquement en ligne ou uniquement en présentiel." },
      { id: "D", text: "Supprimer les diplômes ou les remplacer par des certificats payants." }
    ],
    correctAnswer: "B",
    explanation: "Le texte oppose la hausse modulée avec bourses à la gratuité universelle financée par l'impôt.",
  },
  {
    id: "ce-25",
    number: 25,
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Le potentiel de l'hydrogène vert dans l'industrie lourde",
    textContent: "Dans la course mondiale à la neutralité carbone, les batteries au lithium montrent rapidement leurs limites dès lors qu'il s'agit d'alimenter des porte-conteneurs transocéaniques, des trains de marchandises sur des lignes non électrifiées ou des hauts-fourneaux d'acier nécessitant des températures extrêmes. C'est précisément dans ces secteurs industriels dits difficiles à décarboner que l'hydrogène vert suscite un intérêt croissant de la part des ingénieurs et des investisseurs.\n\nContrairement à l'hydrogène gris fabriqué à partir de gaz naturel avec d'importants rejets polluants, l'hydrogène vert est obtenu par électrolyse de l'eau à l'aide d'une électricité issue exclusivement de sources renouvelables. Or, ce procédé exige des quantités colossales d'énergie électrique continue et bon marché pour devenir économiquement compétitif face aux combustibles fossiles.\n\nDans cette perspective, le Canada — et singulièrement des provinces comme le Québec, le Manitoba ou la Colombie-Britannique — dispose d'un avantage stratégique considérable sur ses concurrents internationaux grâce à son potentiel hydroélectrique exceptionnel. Toutefois, les experts rappellent que l'usage de cette précieuse électricité propre devra être rigoureusement priorisé afin de ne pas priver d'autres usages directs tout aussi urgents.",
    questionText: "Pourquoi le Canada possède-t-il un atout pour l'hydrogène vert ?",
    options: [
      { id: "A", text: "Parce qu'il possède les plus grandes réserves de pétrole brut." },
      { id: "B", text: "Grâce à son abondante capacité de production hydroélectrique propre." },
      { id: "C", text: "Parce que le climat froid réduit les coûts d'électrolyse." },
      { id: "D", text: "Parce que les transports maritimes y sont gratuits." }
    ],
    correctAnswer: "B",
    explanation: "L'article souligne l'avantage du Canada tiré de son 'potentiel hydroélectrique exceptionnel'.",
  },
  {
    id: "ce-26",
    number: 26,
    level: "B2",
    textCategory: "opinion",
    textTitle: "Préserver l'information régionale à l'ère des réseaux sociaux",
    textContent: "On mesure rarement la valeur d'une institution avant qu'elle ne commence à disparaître. Au cours des dix dernières années, des dizaines d'hebdomadaires régionaux et de stations de radio locales ont dû fermer leurs salles de rédaction ou réduire drastiquement leurs effectifs faute de rentabilité. Le transfert massif des budgets publicitaires vers les géants technologiques numériques a profondément asphyxié le modèle économique de la presse écrite locale.\n\nOr, cette crise financière dépasse largement le seul sort professionnel des journalistes concernés : elle menace directement la vitalité démocratique de proximité. Sans reporters expérimentés sur le terrain pour assister aux séances parfois ardues des conseils municipaux, analyser les budgets d'infrastructure ou enquêter sur les conflits d'intérêts locaux, l'action publique échappe peu à peu au regard critique de la collectivité.\n\nDans ces véritables « déserts médiatiques », les citoyens se trouvent rapidement exposés à un grave déficit d'information vérifiée et recoupée. Le vide laissé par le recul du journalisme professionnel est alors aussitôt comblé sur les réseaux sociaux par la propagation de rumeurs incontrôlées, d'attaques partisanes et de demi-vérités impossibles à vérifier, sapant la confiance nécessaire à la vie municipale.",
    questionText: "Quel risque démocratique engendre la crise de la presse locale ?",
    options: [
      { id: "A", text: "La baisse des ventes de journaux papier." },
      { id: "B", text: "Le manque de contrôle des décisions locales et la hausse de la désinformation." },
      { id: "C", text: "L'interdiction d'utiliser les réseaux sociaux pour s'informer." },
      { id: "D", text: "La hausse du coût des abonnements de télévision." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur alerte sur le risque de fausse information et le manque de suivi des pouvoirs locaux.",
  },
  {
    id: "ce-27",
    number: 27,
    level: "B2",
    textCategory: "article_presse",
    textTitle: "L'économie circulaire dans le secteur manufacturier",
    textContent: "Pendant près d'un siècle, l'essor industriel occidental a reposé presque exclusivement sur un schéma linéaire aussi simple que vorace en ressources : extraire des matières premières vierges, fabriquer des biens standardisés, puis les jeter sitôt devenus obsolètes. Aujourd'hui, confrontées à la volatilité des cours mondiaux des métaux, à l'allongement des chaînes d'approvisionnement et au renchérissement du coût d'enfouissement des déchets, de nombreuses usines revoient en profondeur leur fonctionnement interne.\n\nAu Québec, des regroupements industriels régionaux expérimentent avec succès les principes concrets de l'écoconception et de la symbiose manufacturière. Concrètement, les résidus de bois d'une scierie servent à chauffer les serres voisines, tandis que des entreprises métallurgiques ou plasturgiques réintègrent leurs propres copeaux et chutes de production comme matières premières secondaires de haute qualité.\n\nLoin d'être une contrainte purement cosmétique dictée par le marketing vert, cette boucle de réemploi offre un double dividende mesurable : les dirigeants sécurisent une partie de leurs approvisionnements et réduisent leurs coûts d'achat d'intrants tout en minimisant de façon tangible l'empreinte écologique globale de leur activité.",
    questionText: "En quoi consiste le principe de l'écoconception industrielle cité ?",
    options: [
      { id: "A", text: "À jeter tous les produits usagés dans les décharges." },
      { id: "B", text: "À réutiliser les résidus industriels comme nouvelles matières premières." },
      { id: "C", text: "À importer des matières plastiques bon marché." },
      { id: "D", text: "À fermer les usines pendant la période hivernale." }
    ],
    correctAnswer: "B",
    explanation: "Le texte explicite la réintégration des déchets comme matières premières secondaires.",
  },
  {
    id: "ce-28",
    number: 28,
    level: "B2",
    textCategory: "opinion",
    textTitle: "Surveillance informatique et liberté au travail",
    textContent: "Avec la généralisation du travail à distance dans les secteurs administratifs et technologiques, un nouveau marché de logiciels dits de « gestion de la productivité » a connu une croissance fulgurante. Ces programmes installés sur les ordinateurs professionnels permettent parfois à l'employeur de suivre en temps réel la cadence des frappes au clavier, de comptabiliser les secondes d'inactivité de la souris ou même de déclencher des captures d'écran aléatoires durant la journée.\n\nBien que les promoteurs de ces outils invoquent la nécessité légitime de maintenir l'équité entre collègues et de vérifier la réalisation des objectifs contractuels hors des murs du bureau, ce déploiement soulève d'importantes objections juridiques et éthiques. La frontière entre le contrôle du travail dû et l'intrusion permanente dans la sphère domestique devient dangereusement poreuse.\n\nDe plus, loin d'accroître l'efficacité réelle des équipes sur la durée, cette surveillance intrusive se révèle contre-productive sur le plan managérial : elle altère profondément le lien de confiance mutuelle et génère chez les salariés un stress chronique néfaste, les poussant à simuler une agitation constante devant l'écran au lieu de privilégier la réflexion de fond.",
    questionText: "Quelle conséquence psychologique néfaste est dénoncée chez les travailleurs ?",
    options: [
      { id: "A", text: "Une augmentation de la créativité au travail." },
      { id: "B", text: "La dégradation du lien de confiance et l'apparition d'un stress chronique." },
      { id: "C", text: "L'obligation d'effectuer des heures supplémentaires payées." },
      { id: "D", text: "L'impossibilité d'éteindre son ordinateur le soir." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur souligne la rupture de confiance et le stress provoqué par la surveillance continue.",
  },

  // --- NIVEAU C1 (Questions 29 à 34) ---
  {
    id: "ce-29",
    number: 29,
    level: "C1",
    textCategory: "communique_officiel",
    textTitle: "L'impact macroéconomique des politiques d'innovation environnementale",
    textContent: "Depuis plus de deux décennies, les débats économiques portant sur l'urgence climatique ont souvent opposé de manière schématique la préservation des écosystèmes au dynamisme industriel des nations. Selon une lecture orthodoxe longtemps dominante, toute réglementation environnementale contraignante devait inévitablement se traduire par une hausse des coûts de production, une érosion des marges bénéficiaires et une perte nette de compétitivité face aux concurrents étrangers moins regardants sur leurs rejets polluants.\n\nUne récente synthèse d'indicateurs macroéconomiques publiée conjointement par plusieurs instituts de recherche indépendants vient toutefois nuancer radicalement ce postulat alarmiste. En analysant sur quinze ans les performances des économies ayant adopté une tarification rigoureuse des émissions industrielles, les économistes montrent que l'instauration d'un marché du carbone contraignant, lorsqu'elle est intelligemment couplée à des crédits d'impôt ciblés pour la recherche appliquée, a agi comme un puissant levier de modernisation technologique dans les secteurs à forte intensité énergétique.\n\nLoin de plomber la compétitivité globale des entreprises assujetties, ces incitations financières prévisibles ont conduit les ingénieurs à repenser entièrement leurs procédés thermiques et chimiques. Il en a résulté l'émergence rapide d'une filière technologique exportatrice à haute valeur ajoutée — spécialisée dans la captation énergétique, les matériaux recyclés et le génie propre — qui crée aujourd'hui des emplois qualifiés tout en réduisant la vulnérabilité des économies nationales aux chocs pétroliers.",
    questionText: "Quelle a été la conséquence économique inattendue de ces mesures environnementales ?",
    options: [
      { id: "A", text: "La faillite massive des entreprises du secteur industriel." },
      { id: "B", text: "Le développement d'un secteur technologique compétitif et exportateur." },
      { id: "C", text: "L'arrêt complet de toutes les exportations industrielles." },
      { id: "D", text: "La hausse généralisée du chômage dans les régions rurales." }
    ],
    correctAnswer: "B",
    explanation: "Le texte démontre que les contraintes carbone ont stimulé la création d'une filière technologique exportatrice.",
  },
  {
    id: "ce-30",
    number: 30,
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Essai : L'évolution du récit dans la littérature québécoise",
    textContent: "Pendant la première moitié du XXe siècle, une large part du corpus romanesque québécois est demeurée profondément arrimée au paradigme dit du « roman du terroir ». Dans ces récits édifiants, la terre ancestrale, le rythme immuable des saisons et la solidarité paroissiale constituaient non seulement le décor de l'intrigue, mais le véritable garant moral de la survivance collective face aux bouleversements de la modernité industrielle jugée corruptrice.\n\nÀ partir de la Révolution tranquille, puis avec une accélération singulière au tournant du XXIe siècle, la rupture narrative opérée dans le roman contemporain reflète un affranchissement assumé à l'égard de ces mythes fondateurs ruraux. Les auteurs d'aujourd'hui ne cherchent plus à figer une identité homogène dans la nostalgie d'un passé agraire idéalisé ; ils interrogent au contraire les fractures intimes, l'errance urbaine et les recompositions perpétuelles d'une société en mouvement.\n\nEn investissant pleinement le territoire urbain et polyphonique des métropoles — où se croisent langues, accents, mémoires migratoires et tensions sociales inédites —, la littérature francophone d'Amérique témoigne désormais d'une identité résolument plurielle. Sans renier la mémoire historique ni les blessures héritées des générations précédentes, ces écritures contemporaines démontrent que l'enracinement peut coexister de manière féconde avec les réalités complexes de l'hybridation culturelle globale.",
    questionText: "Comment l'auteur caractérise-t-il l'évolution de la littérature québécoise contemporaine ?",
    options: [
      { id: "A", text: "Un retour nostalgique aux romans d'inspiration strictement agricole." },
      { id: "B", text: "Une ouverture vers l'espace urbain et l'expression d'identités culturelles multiples." },
      { id: "C", text: "L'abandon total de l'usage de la langue française dans l'écriture." },
      { id: "D", text: "La fin irréversible de toute production littéraire régionale." }
    ],
    correctAnswer: "B",
    explanation: "L'essai décrit le passage du récit rural traditionnel vers une dynamique urbaine, polyphonique et hybride.",
  },
  {
    id: "ce-31",
    number: 31,
    level: "C1",
    textCategory: "article_presse",
    textTitle: "Résilience écosystémique et érosion de la biodiversité",
    textContent: "Lorsque l'on évoque la crise contemporaine de la biodiversité, l'attention du grand public se focalise spontanément sur la déforestation tropicale ou le braconnage d'espèces emblématiques à l'autre bout de la planète. Pourtant, les travaux menés en écologie du paysage révèlent qu'une menace tout aussi redoutable opère au cœur même de nos régions tempérées : le morcellement progressif des milieux naturels sous l'effet conjugué de l'étalement urbain, des infrastructures autoroutières et de l'agriculture intensive.\n\nCette fragmentation des habitats naturels compromet gravement les corridors migratoires et les déplacements saisonniers de nombreuses espèces animales, des amphibiens aux grands mammifères. Isolées dans de minuscules îlots boisés cernés par l'asphalte, les sous-populations ne peuvent plus se rencontrer ni renouveler leurs lignées. À moyen terme, cette consanguinité forcée réduit la diversité biologique interne des groupes, les rendant beaucoup plus vulnérables aux épidémies et aux dérèglements climatiques.\n\nPour enrayer cet effondrement silencieux, les biologistes et les urbanistes ne se contentent plus de sanctuariser quelques réserves isolées ; ils préconisent désormais la création de véritables trames vertes et bleues métropolitaines interconnectées. En reliant parcs urbains, berges renaturées, haies champêtres et passages fauniques, ces réseaux garantissent le maintien indispensable du brassage génétique des populations animales.",
    questionText: "Quelle solution écologique est proposée pour maintenir le brassage génétique ?",
    options: [
      { id: "A", text: "Construire des barrières de protection autour des forêts." },
      { id: "B", text: "Mettre en place des trames vertes métropolitaines interconnectées." },
      { id: "C", text: "Déplacer artificiellement les animaux par hélicoptère." },
      { id: "D", text: "Autoriser la chasse toute l'année dans les zones urbaines." }
    ],
    correctAnswer: "B",
    explanation: "Les biologistes recommandent la création de trames vertes pour assurer la continuité des corridors migratoires.",
  },
  {
    id: "ce-32",
    number: 32,
    level: "C1",
    textCategory: "article_presse",
    textTitle: "La géopolitique des minéraux critiques au XXIe siècle",
    textContent: "Pendant près d'un siècle, l'équilibre géopolitique mondial s'est articulé autour du contrôle des routes maritimes acheminant le pétrole et le gaz naturel. Si la sortie progressive des énergies fossiles laisse espérer à terme une atténuation de certaines rivalités historiques liées aux puits de brut, elle n'inaugure pas pour autant une ère d'harmonie commerciale dénuée de rapports de force stratégiques.\n\nEn réalité, la transition accélérée vers les énergies renouvelables, les réseaux électriques intelligents et l'électrification massive du parc automobile redessine profondément les cartes de la dépendance stratégique mondiale. La fabrication des batteries haute densité, des éoliennes en mer et des panneaux photovoltaïques requiert des volumes sans précédent de métaux rares aux propriétés conductrices ou magnétiques uniques. L'accès sécurisé au lithium, au cobalt, au nickel raffiné et aux terres rares remplace ainsi progressivement la domination classique des hydrocarbures.\n\nCette concentration géographique extrême — où l'extraction comme la transformation chimique de plusieurs minerais essentiels demeurent largement dominées par un nombre restreint d'acteurs étatiques — place les pays détenteurs de gisements au cœur de tensions diplomatiques, tarifaires et industrielles majeures. Pour éviter qu'une nouvelle vulnérabilité technologique ne succède à la dépendance pétrolière, l'Europe et l'Amérique du Nord multiplient désormais les alliances minières et les investissements dans le recyclage avancé des batteries usagées.",
    questionText: "Quel changement géopolitique majeur est mis en évidence dans l'article ?",
    options: [
      { id: "A", text: "Le retour absolu au charbon comme source d'énergie universelle." },
      { id: "B", text: "Le glissement de la dépendance du pétrole vers le contrôle des minéraux critiques." },
      { id: "C", text: "La fin de tous les échanges commerciaux transatlantiques." },
      { id: "D", text: "La baisse des prix de l'ensemble des matières premières." }
    ],
    correctAnswer: "B",
    explanation: "L'article explique que les minéraux stratégiques (lithium, cobalt) remplacent les hydrocarbures au centre des rivalités.",
  },
  {
    id: "ce-33",
    number: 33,
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Surveillance numérique et libre arbitre citoyen",
    textContent: "À l'aube du déploiement commercial d'Internet, la collecte de traces numériques était couramment présentée comme un simple perfectionnement statistique destiné à financer des services gratuits par une publicité mieux ciblée. Cette rhétorique rassurante masque pourtant une mutation anthropologique et politique d'une tout autre ampleur : nous sommes passés de l'observation des préférences à leur modelage systématique en temps réel.\n\nEn vérité, l'accumulation massive et continue de données comportementales par les géants du numérique dépasse largement la simple captation publicitaire pour instaurer un véritable gouvernement algorithmique des conduites. Grâce à des corrélations prédictives d'une finesse vertigineuse, ces architectures détectent nos moments de vulnérabilité psychologique, anticipent nos impulsions et hiérarchisent les informations susceptibles de capter notre colère ou notre adhésion.\n\nEn orientant ainsi subtilement les choix individuels sous couvert de personnalisation bienveillante et de fluidité ergonomique, ces systèmes opaques érodent progressivement l'autonomie décisionnelle sans laquelle nul espace délibératif ne peut survivre. Or, si le citoyen cesse de forger ses jugements à travers la confrontation libre et imprévisible avec l'altérité pour n'habiter que le miroir flatteur de ses propres biais algorithmiquement amplifiés, c'est le socle même du débat démocratique qui s'affaisse.",
    questionText: "Quel danger politique pose la personnalisation algorithmique continue ?",
    options: [
      { id: "A", text: "Une accélération de la vitesse de connexion Internet." },
      { id: "B", text: "L'érosion de l'autonomie et de la liberté de choix des citoyens." },
      { id: "C", text: "La gratuité obligatoire de toutes les plateformes numériques." },
      { id: "D", text: "L'obligation de voter électroniquement à chaque élection." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur met en garde contre la manipulation comportementale qui affaiblit l'autonomie citoyenne.",
  },
  {
    id: "ce-34",
    number: 34,
    level: "C1",
    textCategory: "communique_officiel",
    textTitle: "Adaptation des structures de santé au vieillissement démographique",
    textContent: "Note d'orientation stratégique — Conseil national de la santé publique\n\nLes projections démographiques confirmées par les recensements récents placent nos systèmes de protection sociale devant un défi structurel inédit : d'ici quinze ans, la proportion de citoyens âgés de plus de 75 ans aura doublé dans plusieurs régions du pays, entraînant une prévalence accrue des pathologies chroniques et des situations de perte d'autonomie partielle. Continuer à gérer cette transition uniquement par le recours réflexe à l'hospitalisation conventionnelle mènerait inéluctablement à une saturation financière et humaine intenable.\n\nFace à cet accroissement continu de la proportion d'aînés au sein de la population, la réorganisation profonde des parcours de soins doit impérativement privilégier le maintien à domicile soutenu par des équipes mobiles pluridisciplinaires et par les outils validés de télémédecine. Loin de constituer un repli technocratique ou un abandon du suivi humain, la télésurveillance des paramètres vitaux permet d'ajuster rapidement les traitements à distance avant qu'une décompensation bénigne ne dégénère en urgence grave.\n\nCette réorientation structurelle majeure vise ainsi à désengorger durablement les salles d'urgences hospitalières déjà sous tension, tout en offrant aux personnes âgées un accompagnement personnalisé, sécurisant et digne dans leur propre cadre de vie familier.",
    questionText: "Quel pivot stratégique est annoncé pour moderniser le système de santé ?",
    options: [
      { id: "A", text: "L'hospitalisation systématique dès 65 ans." },
      { id: "B", text: "Le développement du maintien à domicile appuyé par les technologies de télémédecine." },
      { id: "C", text: "La fermeture des cliniques de médecine familiale." },
      { id: "D", text: "Le transfert de la gestion de la santé aux compagnies d'assurance privées." }
    ],
    correctAnswer: "B",
    explanation: "Le communiqué privilégie le soutien à domicile à travers la médecine à distance pour désengorger les hôpitaux.",
  },

  // --- NIVEAU C2 (Questions 35 à 39) ---
  {
    id: "ce-35",
    number: 35,
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Épistémologie du consensus scientifique",
    textContent: "Dans un climat culturel volontiers polarisé, le statut même de la parole scientifique se trouve pris en étau entre deux méprises symétriques : d'une part, un scientisme naïf qui exige du chercheur des certitudes absolues et définitives à l'instant même où émerge un phénomène inédit ; d'autre part, une défiance généralisée qui réduit toute conclusion consensuelle à une simple opinion corporatiste parmi d'autres. Ces deux attitudes révèlent une profonde méconnaissance de la nature historique et méthodologique de l'enquête rationnelle.\n\nContrairement au dogme religieux ou à l'axiome d'autorité, la constitution du consensus scientifique ne relève jamais de la vérité révélée une fois pour toutes, mais d'un processus exigeant et perpétuellement éprouvé d'infirmation expérimentale, de réplication et de vérification intersubjective par des pairs souvent rivaux. C'est précisément parce qu'une hypothèse a survécu aux assauts critiques les plus rigoureux qu'elle acquiert provisoirement force de connaissance robuste — toujours révisable devant de nouvelles preuves empiriques, jamais arbitraire.\n\nDès lors, confondre le scepticisme méthodique — qui constitue le moteur même de la découverte en soumettant chaque énoncé au crible de l'argumentation — avec le relativisme complotiste qui soupçonne a priori toute institution d'imposture délibérée représente une dérive intellectuelle majeure. En brouillant la frontière entre l'esprit critique discipliné et le déni systématique des faits attestés, cette confusion menace directement la légitimité des institutions de savoir et fragilise la capacité d'une société démocratique à délibérer sur un socle commun de réalité.",
    questionText: "Quelle distinction fondamentale l'auteur établit-il pour protéger la démarche scientifique ?",
    options: [
      { id: "A", text: "Entre les sciences dures et les croyances populaires." },
      { id: "B", text: "Entre le doute méthodique constructif et le relativisme complotiste." },
      { id: "C", text: "Entre les universités publiques et les laboratoires privés." },
      { id: "D", text: "Entre l'enseignement théorique et la pratique clinique." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur insiste sur la différence entre le scepticisme rigoureux nécessaire à la science et le relativisme irrationnel.",
  },
  {
    id: "ce-36",
    number: 36,
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Herméneutique de la traduction littéraire",
    textContent: "L'essor fulgurant des modèles statistiques de traitement automatique des langues ravive aujourd'hui un vieux fantasme positiviste : celui d'une transparence universelle où chaque idiome ne serait qu'un code interchangeable recouvrant un stock identique de significations préexistantes. Selon cette conception purement utilitaire du langage, passer d'une langue à l'autre reviendrait à transvaser un liquide neutre d'un récipient à un autre sans en altérer ni la saveur ni la substance.\n\nPourtant, quiconque s'est confronté à l'épreuve exigeante du texte poétique ou philosophique mesure immédiatement l'inanité d'une telle illusion. Traduire une œuvre littéraire complexe ne saurait en aucun cas se réduire à une équivalence lexicale mécanique ou à la restitution plate d'un contenu informatif supposé détachable de sa forme. Chaque langue découpe différemment le continuum du sensible, charrie ses propres strates historiques et tisse entre ses sonorités des résonances intraduisibles à l'identique.\n\nC'est pourquoi l'acte véritable de traduction relève d'une authentique re-création herméneutique : placé dans cet entre-deux vertigineux, le traducteur doit négocier avec tact et humilité l'altérité culturelle de la langue source, accepter l'inévitable part de perte locale, tout en s'efforçant d'insuffler dans la chair même de la langue cible le souffle, les ruptures rythmiques, les implicites et l'univers poétique singulier de l'original — faisant ainsi advenir un texte neuf qui demeure paradoxalement fidèle par sa justesse créatrice.",
    questionText: "Comment l'auteur définit-il la véritable nature de la traduction littéraire ?",
    options: [
      { id: "A", text: "Un simple exercice de substitution mot à mot facilement automatisable." },
      { id: "B", text: "Une re-création interprétative restituant le rythme et l'univers poétique." },
      { id: "C", text: "Une altération inévitable qui détruit toujours le texte original." },
      { id: "D", text: "Un travail réservé exclusivement aux linguistes diplômés de doctorat." }
    ],
    correctAnswer: "B",
    explanation: "Le texte qualifie la traduction de re-création herméneutique préservant l'esprit poétique et l'altérité du texte.",
  },
  {
    id: "ce-37",
    number: 37,
    level: "C2",
    textCategory: "communique_officiel",
    textTitle: "Droit constitutionnel et gouvernance territoriale autochtone",
    textContent: "Pendant près de deux siècles, l'architecture juridique nord-américaine a reposé sur le postulat implicite d'une souveraineté étatique indivisible et exclusive, reléguant les ordres normatifs préexistants des sociétés autochtones au rang de simples coutumes folkloriques tolérées à la marge du droit commun. Cette hiérarchie implicite a longtemps permis d'attribuer des concessions minières, forestières ou hydroélectriques sans associer véritablement les Premières Nations concernées aux décisions transformant leurs territoires ancestraux.\n\nAu cours des dernières décennies, une série d'arrêts constitutionnels majeurs a toutefois amorcé un basculement doctrinal d'une portée historique considérable. La reconnaissance jurisprudentielle du titre ancestral — conçu non comme un simple droit d'usage limité à la chasse ou à la pêche, mais comme un droit collectif inhérent incluant la gouvernance, l'intendance écologique et le bénéfice économique — s'inscrit désormais dans un processus lucide de décolonisation progressive du droit positif.\n\nEn cherchant à articuler de manière pragmatique et respectueuse la continuité de la souveraineté étatique avec l'impératif d'une gestion conjointe des ressources naturelles et d'un partage équitable des retombées, la Cour suprême jette les bases concrètes d'un pluralisme juridique renouvelé. Ce cadre évolutif, fondé sur l'obligation constitutionnelle de consulter et sur la recherche du consentement libre, préalable et éclairé des Premières Nations, redessine en profondeur l'équilibre fédéral contemporain.",
    questionText: "Quelle avancée juridique majeure est mise en avant concernant la gestion des ressources ?",
    options: [
      { id: "A", text: "L'étatisation intégrale et unilatérale de tous les territoires du Nord." },
      { id: "B", text: "La mise en œuvre d'un pluralisme juridique et d'une co-gestion fondée sur le consentement des Premières Nations." },
      { id: "C", text: "L'interdiction de toute exploitation industrielle sur le territoire canadien." },
      { id: "D", text: "La privatisation des terres au profit d'investisseurs étrangers." }
    ],
    correctAnswer: "B",
    explanation: "Le texte valorise le consentement préalable et la co-gestion juridique conjointe des territoires ancestraux.",
  },
  {
    id: "ce-38",
    number: 38,
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Critique de la financiarisation de l'économie réelle",
    textContent: "Dans la théorie économique classique, les marchés de capitaux remplissent une fonction auxiliaire clairement circonscrite : collecter l'épargne disponible afin de l'orienter efficacement vers l'investissement productif à long terme, la modernisation des outillages et l'innovation industrielle. Or, depuis l'accélération de la déréglementation financière internationale dans les années 1980, ce rapport de subordination entre la sphère monétaire et l'activité matérielle s'est profondément inversé.\n\nAujourd'hui, la prédominance écrasante des marchés financiers spéculatifs et des fonds à haute fréquence sur l'économie productive crée une disjonction structurelle profonde entre la création de valeur tangible — mesurée par la qualité des biens, l'utilité sociale des services et le perfectionnement des savoir-faire — et l'exigence de rentabilité boursière immédiate à très court terme. Des groupes industriels pourtant bénéficiaires se voient ainsi contraints de procéder à des rachats d'actions massifs ou à des restructurations brutales uniquement pour satisfaire les attentes trimestrielles d'actionnaires anonymes.\n\nCette financiarisation à outrance mine patiemment les fondements mêmes de la prospérité partagée : elle décourage la recherche patiente, fragilise irrémédiablement le tissu industriel et artisanal local, dégrade les conditions de travail et finit par transformer des communautés entières de salariés qualifiés en simples variables d'ajustement comptable sur un bilan consolidé.",
    questionText: "Quelle conséquence dommageable de la financiarisation est dénoncée par l'économiste ?",
    options: [
      { id: "A", text: "L'augmentation des budgets alloués à la recherche publique." },
      { id: "B", text: "La fragilisation de l'industrie réelle et la précarisation des salariés réduits à des variables financières." },
      { id: "C", text: "La baisse des prix de tous les biens de consommation courante." },
      { id: "D", text: "La suppression de la monnaie électronique au profit de l'or." }
    ],
    correctAnswer: "B",
    explanation: "L'essai dénonce le décalage entre spéculation et économie réelle, qui précarise l'industrie et les travailleurs.",
  },
  {
    id: "ce-39",
    number: 39,
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "L'agentivité humaine à l'ère de l'automatisation cognitive",
    textContent: "Chaque grande révolution technique a déplacé la frontière entre l'effort humain et le fonctionnement de l'outil : si la mécanisation industrielle a démultiplié la force musculaire au XIXe siècle, les systèmes contemporains d'apprentissage statistique prétendent désormais assister, voire supplanter, les facultés mêmes de classement, d'inférence et de décision jugées jusque-là l'apanage exclusif de l'esprit humain. Déployés dans l'octroi de crédits bancaires, le tri des candidatures ou l'évaluation prédictive de la récidive judiciaire, ces dispositifs promettent une impartialité supérieure aux faiblesses subjectives des individus.\n\nToutefois, l'essor rapide de ces systèmes décisionnels autonomes ou semi-autonomes réinterroge frontalement l'un des concepts les plus précieux de la philosophie morale et du droit moderne : celui d'agentivité et de responsabilité personnelle. Pour pouvoir répondre de ses actes devant autrui ou devant un tribunal, encore faut-il qu'un sujet conscient comprenne les motifs de son choix et conserve la capacité réelle d'en infléchir le cours.\n\nOr, lorsque des choix stratégiques majeurs affectant la vie de milliers de citoyens sont progressivement délégués à des algorithmes complexes dont la logique statistique interne demeure largement opaque même à leurs propres concepteurs, un glissement périlleux s'opère. Le décideur humain se retranche derrière le verdict présenté comme objectif de la machine, tandis que l'outil informatique reste par essence dépourvu de conscience morale : la chaîne d'imputabilité s'estompe ainsi inexorablement, risquant d'instituer une irresponsabilité organisationnelle généralisée où nul n'est plus véritablement comptable de l'injustice produite.",
    questionText: "Quel dilemme philosophique central pose la délégation décisionnelle aux algorithmes opalescents ?",
    options: [
      { id: "A", text: "La survenue de pannes d'électricité globales." },
      { id: "B", text: "La dilution de la responsabilité morale et humaine face à des choix délégués à des systèmes opaques." },
      { id: "C", text: "Le refus des ordinateurs d'exécuter les ordres des utilisateurs." },
      { id: "D", text: "L'obligation d'apprendre la programmation informatique dès l'enfance." }
    ],
    correctAnswer: "B",
    explanation: "L'auteur alerte sur l'effacement de la responsabilité morale humaine lorsque les décisions sont confiées à des systèmes opaques.",
  }
];
