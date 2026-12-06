import { COQuestion, LevelCECRL, TcfSeries } from "../types";
import { buildImageCOQuestion } from "./coImageScenes";

type RawCOItem = {
  level: LevelCECRL;
  audioType: COQuestion["audioType"];
  contextNote: string;
  accent?: COQuestion["accent"];
  audioScript: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  speakers?: { name: string; voice: string }[];
};

const LETTERS: ["A", "B", "C", "D"] = ["A", "B", "C", "D"];

function buildCOSeriesFromItems(
  seriesNumber: number,
  title: string,
  badge: string,
  description: string,
  items: RawCOItem[]
): TcfSeries<COQuestion> {
  return {
    id: `co-series-${seriesNumber}`,
    seriesNumber,
    title: `Série ${seriesNumber} - ${title}`,
    badge,
    description,
    questionCount: items.length,
    questions: items.map((item, idx) => {
      const qNum = idx + 1;
      if (qNum >= 1 && qNum <= 4) {
        return buildImageCOQuestion({
          id: `co-s${seriesNumber}-${qNum}`,
          seriesNum: seriesNumber,
          qNum: qNum as 1 | 2 | 3 | 4,
          themeLabel: title,
        });
      }
      const shift = (seriesNumber * 3 + qNum) % 4;
      const rotated = [0, 1, 2, 3].map((i) => item.options[(i + shift) % 4]);
      const newCorrectIdx = (item.correctIndex - shift + 4) % 4;
      return {
        id: `co-s${seriesNumber}-${qNum}`,
        number: qNum,
        level: item.level,
        audioType: item.audioType,
        audioScript: item.audioScript,
        questionText: item.questionText,
        options: rotated.map((text, oIdx) => ({
          id: LETTERS[oIdx],
          text,
        })),
        correctAnswer: LETTERS[newCorrectIdx],
        explanation: item.explanation,
        accent: item.accent || (qNum % 3 === 0 ? "Métropolitain (France)" : "Canadien (Québécois)"),
        contextNote: item.contextNote,
        backgroundAtmosphere:
          item.level === "C1" || item.level === "C2" ? "Studio radio" : "Ambiance studio TCF",
        speakers: item.speakers,
      };
    }),
  };
}

// ============================================================================
// SÉRIE 27 : DÉMARCHES, SERVICES & VIE QUOTIDIENNE AU CANADA (39 questions)
// ============================================================================
const SERIES_27_ITEMS: RawCOItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "À l'accueil d'une banque à Montréal",
    audioScript:
      "— Bonjour monsieur, je peux vous aider ?\n— Bonjour ! Je voudrais ouvrir un compte bancaire pour mon arrivée au Canada.\n— Très bien, asseyez-vous au bureau numéro deux avec votre passeport.",
    questionText: "Pourquoi l'homme vient-il à la banque ?",
    options: [
      "Pour changer des billets étrangers",
      "Pour ouvrir un compte bancaire",
      "Pour fermer son compte d'épargne",
      "Pour signaler une carte perdue",
    ],
    correctIndex: 1,
    explanation: "L'homme demande explicitement à ouvrir un compte bancaire pour son arrivée au Canada.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Dans une pharmacie de quartier à Québec",
    audioScript:
      "— Excusez-moi madame, où se trouvent les vitamines pour l'hiver ?\n— Elles sont juste au fond à gauche, dans le rayon quatre, à côté des sirops.",
    questionText: "Que cherche le client dans la pharmacie ?",
    options: [
      "Des pansements",
      "Des vitamines pour l'hiver",
      "Un thermomètre médical",
      "De la crème solaire",
    ],
    correctIndex: 1,
    explanation: "Il demande où se trouvent les vitamines pour l'hiver.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message vocal d'une amie",
    audioScript:
      "Bonjour Marc, c'est Nadia ! Je suis devant l'épicerie. Est-ce que tu veux du pain frais et du fromage pour le dîner de ce soir ? Rappelle-moi vite.",
    questionText: "Où se trouve Nadia quand elle appelle ?",
    options: [
      "Au bureau de poste",
      "À la gare routière",
      "Devant l'épicerie",
      "À la bibliothèque",
    ],
    correctIndex: 2,
    explanation: "Nadia dit clairement : « Je suis devant l'épicerie ».",
    speakers: [{ name: "Nadia", voice: "Kore" }],
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Au comptoir d'un bureau de poste",
    audioScript:
      "— Bonjour monsieur, je souhaite envoyer cette lettre en France, s'il vous plaît.\n— D'accord. En envoi normal ou prioritaire ?\n— En envoi normal, ce n'est pas urgent.",
    questionText: "Comment la cliente veut-elle envoyer sa lettre ?",
    options: [
      "Par courrier recommandé",
      "En envoi express le jour même",
      "Par envoi normal",
      "Par colis assuré",
    ],
    correctIndex: 2,
    explanation: "Elle choisit l'envoi normal car son courrier n'est pas urgent.",
  },
  {
    level: "A1",
    audioType: "annonce_publique",
    contextNote: "Annonce dans un centre commercial",
    audioScript:
      "Chers clients, une clé de voiture a été trouvée près de l'entrée nord. Son propriétaire est invité à passer au comptoir d'information au rez-de-chaussée.",
    questionText: "Où le propriétaire doit-il récupérer sa clé ?",
    options: [
      "Au parking souterrain",
      "À l'entrée sud",
      "Au comptoir d'information",
      "Dans un magasin de sport",
    ],
    correctIndex: 2,
    explanation: "L'annonce invite à se présenter au comptoir d'information au rez-de-chaussée.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message laissé par un salon de coiffure",
    audioScript:
      "Bonjour Julie, ici le salon Éclat. Nous confirmons votre rendez-vous de coupe demain vendredi à quatorze heures trente avec Clara.",
    questionText: "À quelle heure Julie a-t-elle rendez-vous demain ?",
    options: [
      "À 10h30",
      "À 13h00",
      "À 14h30",
      "À 16h30",
    ],
    correctIndex: 2,
    explanation: "Le salon confirme le rendez-vous à 14h30.",
    speakers: [{ name: "Réceptionniste", voice: "Kore" }],
  },
  // A2 (7..12)
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce dans un train VIA Rail",
    audioScript:
      "Mesdames et messieurs, nous arriverons à la gare d'Ottawa dans dix minutes. Veuillez vérifier que vous n'oubliez aucun bagage dans les compartiments supérieurs avant de descendre.",
    questionText: "Dans combien de temps le train arrive-t-il à Ottawa ?",
    options: [
      "Dans cinq minutes",
      "Dans dix minutes",
      "Dans vingt minutes",
      "Dans une demi-heure",
    ],
    correctIndex: 1,
    explanation: "L'annonce précise une arrivée à Ottawa dans dix minutes.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Répondeur d'une clinique médicale à Laval",
    audioScript:
      "Bonjour, vous êtes bien à la clinique Saint-Laurent. En raison d'un jour férié lundi, nos bureaux seront fermés toute la journée. Pour toute urgence médicale, composez le 811 pour joindre Info-Santé.",
    questionText: "Que faut-il faire en cas d'urgence lundi ?",
    options: [
      "Se rendre à la clinique dès huit heures",
      "Envoyer un courriel au secrétariat",
      "Appeler le numéro 811",
      "Attendre la réouverture mardi matin",
    ],
    correctIndex: 2,
    explanation: "Le répondeur demande de composer le 811 pour joindre Info-Santé.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Échange entre deux voisins d'immeuble",
    audioScript:
      "— Bonjour madame, avez-vous reçu le code pour le nouveau local à vélos ?\n— Oui monsieur ! Le concierge l'a envoyé par courriel hier soir. Il faut appuyer sur étoile après les quatre chiffres.",
    questionText: "Comment le voisin peut-il connaître le code du local ?",
    options: [
      "En regardant sa boîte courriel",
      "En lisant l'affiche dans l'ascenseur",
      "En appelant la mairie",
      "En demandant à l'agence de location",
    ],
    correctIndex: 0,
    explanation: "La voisine explique que le concierge a envoyé le code par courriel.",
  },
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce dans une piscine municipale",
    audioScript:
      "Attention à tous les nageurs, les couloirs quatre et cinq seront réservés au club de natation scolaire de dix-sept heures à dix-huit heures trente. Le reste du bassin demeure accessible au public.",
    questionText: "Que se passe-t-il entre 17h00 et 18h30 ?",
    options: [
      "La piscine ferme complètement pour nettoyage",
      "Deux couloirs sont réservés à un club scolaire",
      "L'entrée devient gratuite pour les enfants",
      "Tous les cours d'aquagym sont annulés",
    ],
    correctIndex: 1,
    explanation: "Seuls les couloirs 4 et 5 sont réservés au club scolaire pendant ce créneau.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Message d'un ami qui déménage",
    audioScript:
      "Salut Thomas, c'est Karim ! Pour mon déménagement samedi, j'ai déjà loué le camion. Est-ce que tu pourrais apporter des boîtes en carton vides si tu en as encore dans ton garage ?",
    questionText: "Que demande Karim à Thomas ?",
    options: [
      "De conduire le camion de location",
      "D'apporter des cartons vides",
      "De réserver une place de stationnement",
      "De garder ses meubles une semaine",
    ],
    correctIndex: 1,
    explanation: "Karim demande à Thomas s'il peut apporter des boîtes en carton vides.",
    speakers: [{ name: "Karim", voice: "Fenrir" }],
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "À la billetterie d'un cinéma",
    audioScript:
      "— Bonjour monsieur, deux places pour la séance de dix-neuf heures, s'il vous plaît.\n— Malheureusement cette séance est complète. Il reste des places à vingt et une heures quinze.",
    questionText: "Quel est le problème rencontré par le client ?",
    options: [
      "Le film est annulé ce soir",
      "La séance de 19h00 n'a plus de places",
      "Le guichet n'accepte pas la carte bancaire",
      "Les tarifs ont augmenté de moitié",
    ],
    correctIndex: 1,
    explanation: "L'employé indique que la séance de 19h00 est complète.",
  },
  // B1 (13..19)
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Renouvellement d'un bail de logement à Québec",
    audioScript:
      "Monsieur Leblanc : Bonjour madame, j'ai bien reçu votre avis de renouvellement de bail, mais le loyer augmente de quatre pour cent.\nPropriétaire : Oui, cette hausse couvre uniquement les travaux de toiture et la hausse des taxes municipales. Vous avez trente jours pour accepter ou refuser par écrit.",
    questionText: "De combien de temps le locataire dispose-t-il pour répondre officiellement ?",
    options: [
      "Sept jours",
      "Quinze jours",
      "Trente jours",
      "Soixante jours",
    ],
    correctIndex: 2,
    explanation: "La propriétaire précise qu'il a trente jours pour accepter ou refuser par écrit.",
    speakers: [
      { name: "Monsieur Leblanc", voice: "Fenrir" },
      { name: "Propriétaire", voice: "Kore" },
    ],
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Au centre de services pour obtenir la carte d'assurance maladie",
    audioScript:
      "— Bonjour monsieur, je viens déposer mon formulaire d'inscription à la RAMQ.\n— Avez-vous bien apporté votre permis de travail original et une preuve d'adresse récente ?\n— Oui, voici mon bail signé et mon passeport avec le permis agrafé.",
    questionText: "Quels documents l'agent vérifie-t-il auprès du demandeur ?",
    options: [
      "Un diplôme universitaire et un relevé bancaire",
      "Un permis de travail et une preuve de domicile",
      "Un certificat de naissance et une fiche de paie",
      "Un permis de conduire et une facture de téléphone",
    ],
    correctIndex: 1,
    explanation: "L'agent demande le permis de travail original et une preuve d'adresse récente.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Service après-vente pour un colis endommagé",
    audioScript:
      "Sophie : Bonjour monsieur, j'ai reçu ma commande hier, mais le mixeur ne fonctionne pas.\nConseiller : Je suis désolé pour ce désagrément. Envoyez-nous une photo du numéro de série et nous expédierons un appareil neuf sans frais dès demain, sans même devoir retourner le colis cassé.",
    questionText: "Que doit faire Sophie pour recevoir un appareil de remplacement ?",
    options: [
      "Renvoyer l'appareil à ses frais par la poste",
      "Se déplacer en magasin avec son ticket de caisse",
      "Envoyer une photo du numéro de série",
      "Payer des frais de dossier de vingt dollars",
    ],
    correctIndex: 2,
    explanation: "Le conseiller demande uniquement une photo du numéro de série.",
    speakers: [
      { name: "Sophie", voice: "Kore" },
      { name: "Conseiller", voice: "Fenrir" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Information locale sur les transports à Montréal",
    audioScript:
      "À compter du premier juillet, les personnes âgées de soixante-cinq ans et plus résidant sur l'île de Montréal bénéficieront d'un accès gratuit aux autobus et au métro toute la semaine, à condition de posséder une carte OPUS avec photo enregistrée.",
    questionText: "Quelle condition est exigée des aînés pour voyager gratuitement ?",
    options: [
      "Voyager uniquement en dehors des heures de pointe",
      "Détenir une carte OPUS munie d'une photo",
      "Présenter une carte d'identité à chaque chauffeur",
      "Renouveler un coupon papier tous les lundis",
    ],
    correctIndex: 1,
    explanation: "L'accès gratuit exige de posséder une carte OPUS avec photo enregistrée.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Inscription d'un enfant en garderie (CPE)",
    audioScript:
      "— Bonjour madame, nous venons d'emménager dans le quartier. Comment inscrire notre fille de deux ans sur votre liste ?\n— Toutes les demandes passent désormais par le guichet centralisé en ligne La Place 0-5. Je vous conseille de mettre à jour votre dossier dès aujourd'hui pour garder votre priorité.",
    questionText: "Comment les parents doivent-ils inscrire leur enfant ?",
    options: [
      "En remplissant un formulaire papier sur place",
      "En passant par le portail centralisé en ligne",
      "En envoyant une lettre recommandée à la mairie",
      "En téléphonant chaque premier lundi du mois",
    ],
    correctIndex: 1,
    explanation: "La responsable indique que toutes les demandes passent par le guichet centralisé en ligne.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Achat d'un abonnement téléphonique mobile",
    audioScript:
      "— Excusez-moi monsieur, ce forfait à quarante dollars inclut-il les appels vers l'Europe ?\n— Non, il comprend uniquement les appels illimités partout au Canada et vingt gigaoctets de données. Pour les appels internationaux, il faut ajouter une option à huit dollars par mois.",
    questionText: "Que comprend le forfait de base à quarante dollars ?",
    options: [
      "Des appels illimités vers l'Europe et le Canada",
      "Uniquement l'Internet sans appel vocal",
      "Les appels au Canada et vingt gigaoctets de données",
      "Cinq cents minutes d'appels vers l'international",
    ],
    correctIndex: 2,
    explanation: "Le forfait de base couvre les appels illimités au Canada et 20 Go de données.",
  },
  {
    level: "B1",
    audioType: "message_vocal",
    contextNote: "Rappel d'un centre d'aide aux nouveaux arrivants",
    audioScript:
      "Bonjour ! Ici Claire du Carrefour d'Intégration. Nous organisons jeudi à dix-huit heures un atelier gratuit sur la préparation de l'impôt au Canada. Pensez à apporter vos feuillets T4 et relevés de loyer si vous souhaitez poser des questions personnalisées.",
    questionText: "Quel est le thème de l'atelier proposé jeudi ?",
    options: [
      "La recherche d'un logement étudiant",
      "La déclaration d'impôts au Canada",
      "L'ouverture d'une entreprise individuelle",
      "La préparation à l'examen de conduite",
    ],
    correctIndex: 1,
    explanation: "L'atelier gratuit porte sur la préparation de l'impôt au Canada.",
    speakers: [{ name: "Claire", voice: "Kore" }],
  },
  // B2 (20..29)
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Chronique sur le logement dans les grandes villes canadiennes",
    audioScript:
      "Journaliste : Madame Tremblay, pourquoi la construction de logements locatifs abordables peine-t-elle à suivre la croissance démographique ?\nMadame Tremblay : La hausse des taux d'intérêt et la pénurie de main-d'œuvre spécialisée dans le bâtiment ont ralenti de nombreux chantiers. Pour débloquer la situation, les municipalités doivent accélérer l'octroi des permis et favoriser les coopératives d'habitation.",
    questionText: "Selon Madame Tremblay, quelle solution les villes devraient-elles privilégier ?",
    options: [
      "Interdire les coopératives dans les quartiers centraux",
      "Accélérer la délivrance des permis et soutenir les coopératives",
      "Geler les salaires dans le secteur de la construction",
      "Réduire les normes d'isolation thermique des immeubles",
    ],
    correctIndex: 1,
    explanation: "Elle recommande d'accélérer les permis municipaux et de favoriser les coopératives d'habitation.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Madame Tremblay", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur la reconnaissance des diplômes étrangers",
    audioScript:
      "De plus en plus de provinces canadiennes simplifient les démarches d'équivalence pour les professionnels formés à l'étranger, notamment dans les soins infirmiers et l'ingénierie. Au lieu d'imposer plusieurs années de retour sur les bancs d'école, les ordres professionnels misent désormais sur des évaluations pratiques supervisées en milieu de travail.",
    questionText: "Quelle évolution facilite l'accès à la profession pour les diplômés étrangers ?",
    options: [
      "La suppression complète de toute vérification de compétences",
      "Le remplacement de longs cursus par des évaluations pratiques en emploi",
      "L'obligation de passer un concours exclusivement en anglais",
      "La réduction des salaires durant les cinq premières années",
    ],
    correctIndex: 1,
    explanation: "Les ordres privilégient désormais des évaluations pratiques supervisées en milieu de travail.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur le bilinguisme dans la fonction publique canadienne",
    audioScript:
      "Animateur : Professeur Bouchard, la formation linguistique en emploi suffit-elle à maintenir un véritable bilinguisme dans les administrations ?\nProfesseur : Elle est indispensable, mais reste inefficace si l'employé n'utilise jamais la langue seconde au quotidien. Il faut créer des équipes mixtes où le français et l'anglais circulent naturellement lors des réunions de travail.",
    questionText: "D'après le Professeur Bouchard, qu'est-ce qui rend le bilinguisme durable au travail ?",
    options: [
      "Des examens écrits semestriels plus sévères",
      "La pratique réelle des deux langues dans les réunions quotidiennes",
      "La séparation stricte des services francophones et anglophones",
      "L'utilisation exclusive d'outils de traduction automatique",
    ],
    correctIndex: 1,
    explanation: "Il souligne que la langue doit circuler naturellement dans le travail et les réunions quotidiennes.",
    speakers: [
      { name: "Animateur", voice: "Puck" },
      { name: "Professeur Bouchard", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Micro-trottoir sur la mobilité hivernale à vélo",
    audioScript:
      "Franchement, je ne pensais jamais faire du vélo en janvier à Montréal, mais depuis que les pistes cyclables principales sont déneigées dès six heures du matin et protégées par des bordures en béton, je gagne vingt minutes par trajet par rapport à l'autobus.",
    questionText: "Qu'est-ce qui a convaincu cette personne de faire du vélo en hiver ?",
    options: [
      "Le prix très élevé des vélos électriques",
      "Le déneigement matinal et la séparation physique des pistes",
      "La gratuité des réparations offertes par son employeur",
      "La suppression des lignes d'autobus de son quartier",
    ],
    correctIndex: 1,
    explanation: "Elle cite le déneigement dès 6h du matin et les bordures en béton protégeant les pistes.",
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique consommation sur les circuits courts alimentaires",
    audioScript:
      "Les paniers hebdomadaires de légumes locaux connaissent un essor remarquable au Québec. Toutefois, certains abonnés se découragent à l'automne face à la répétition des légumes racines. Pour fidéliser les familles, plusieurs fermes proposent désormais des fiches recettes rapides et la possibilité d'échanger deux produits par semaine.",
    questionText: "Comment les fermes s'adaptent-elles aux attentes des abonnés ?",
    options: [
      "En important des fruits tropicaux toute l'année",
      "En incluant des recettes et un choix d'échange de produits",
      "En livrant uniquement pendant les mois d'été",
      "En doublant la taille obligatoire des paniers",
    ],
    correctIndex: 1,
    explanation: "Elles offrent des fiches recettes et la possibilité d'échanger deux produits par semaine.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la télémédecine en région éloignée",
    audioScript:
      "Journaliste : Docteure Lavoie, les téléconsultations résolvent-elles le manque de médecins dans le Nord ?\nDocteure : Elles réduisent énormément les déplacements inutiles pour le suivi des maladies chroniques et le renouvellement d'ordonnances. En revanche, elles ne remplacent jamais l'examen physique d'urgence ni la présence d'infirmières cliniciennes sur place.",
    questionText: "Quelle nuance la Docteure Lavoie apporte-t-elle sur la télémédecine ?",
    options: [
      "Elle est trop coûteuse pour les petits hôpitaux",
      "Elle aide au suivi courant mais ne remplace pas les soins physiques sur place",
      "Elle intéresse uniquement les patients des grandes métropoles",
      "Elle devrait être interdite pour les maladies chroniques",
    ],
    correctIndex: 1,
    explanation: "Utile pour le suivi et les ordonnances, elle ne remplace pas l'examen physique ni le personnel local.",
    speakers: [
      { name: "Journaliste", voice: "Puck" },
      { name: "Docteure Lavoie", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Émission sur la reconversion vers les métiers manuels",
    audioScript:
      "Longtemps dévalorisées par rapport aux études universitaires longues, les formations professionnelles en électricité, plomberie et menuiserie attirent aujourd'hui de nombreux trentenaires diplômés en quête de stabilité et de concret. La quasi-totalité des finissants décroche un emploi bien rémunéré avant même la remise de leur diplôme.",
    questionText: "Pourquoi de nombreux adultes diplômés se réorientent-ils vers les métiers manuels ?",
    options: [
      "Parce que l'accès aux universités est devenu impossible",
      "Pour obtenir un travail concret, stable et rapidement rémunérateur",
      "Parce que ces formations ne demandent aucun apprentissage pratique",
      "Pour travailler uniquement à l'extérieur du pays",
    ],
    correctIndex: 1,
    explanation: "Ils recherchent la stabilité, un métier concret et une insertion professionnelle très rapide.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Débat sur le train à grande fréquence entre Québec et Toronto",
    audioScript:
      "Journaliste : Monsieur Savard, pourquoi privilégier un tracé ferroviaire dédié plutôt que de partager les rails actuels ?\nMonsieur Savard : Tant que les trains de voyageurs partagent les voies avec les convois de marchandises, ils subissent des retards imprévisibles. Une voie réservée garantira la ponctualité nécessaire pour inciter les voyageurs d'affaires à délaisser l'avion sur les courtes distances.",
    questionText: "Quel avantage décisif offrirait une voie ferrée réservée aux voyageurs ?",
    options: [
      "La suppression complète du transport routier de marchandises",
      "Une fiabilité horaire capable de concurrencer l'avion",
      "Des billets dix fois moins chers que l'autocar",
      "La fermeture des gares des villes intermédiaires",
    ],
    correctIndex: 1,
    explanation: "Éviter les convois de marchandises assure la ponctualité indispensable pour remplacer l'avion.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Savard", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur le tourisme durable dans les parcs nationaux",
    audioScript:
      "Face à la surfréquentation estivale de certains parcs nationaux canadiens, les autorités ont instauré un système de réservation obligatoire des sentiers les plus populaires et des navettes électriques depuis les villages voisins. Les premiers bilans montrent une nette diminution de l'érosion des sols et des embouteillages.",
    questionText: "Quel effet positif a eu la mise en place de réservations et de navettes ?",
    options: [
      "La baisse de fréquentation de tous les hôtels de la région",
      "La réduction de l'érosion des sentiers et du trafic automobile",
      "L'augmentation du prix d'entrée pour les résidents locaux",
      "La fermeture définitive des campings municipaux",
    ],
    correctIndex: 1,
    explanation: "On observe moins d'érosion des sols et une baisse des embouteillages.",
  },
  {
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Témoignage sur la vie associative d'un nouvel arrivant",
    audioScript:
      "Quand je suis arrivé à Sherbrooke, je ne connaissais personne en dehors de mes collègues. C'est en devenant bénévole dans une cuisine collective le samedi que j'ai compris les expressions locales et noué mes premières vraies amitiés.",
    questionText: "Qu'a apporté le bénévolat à ce nouvel arrivant ?",
    options: [
      "Un deuxième salaire pour payer son loyer",
      "Une intégration linguistique et de véritables liens sociaux",
      "Une promotion rapide dans son entreprise",
      "L'obtention immédiate de la citoyenneté",
    ],
    correctIndex: 1,
    explanation: "Le bénévolat lui a permis de comprendre le français local et de se faire de vrais amis.",
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Table ronde sur l'intelligence artificielle dans les tribunaux",
    audioScript:
      "Animatrice : Maître Gagnon, l'automatisation de la recherche jurisprudentielle transforme le métier d'avocat. Où tracez-vous la ligne rouge ?\nMaître Gagnon : L'outil algorithmique est précieux pour trier des milliers de jugements en quelques secondes, mais dès lors qu'on lui confie l'évaluation du risque de récidive ou le quantum d'une peine, on substitue une corrélation statistique opaque à l'appréciation humaine individualisée.",
    questionText: "Selon Maître Gagnon, quel usage de l'IA pose un problème éthique majeur en justice ?",
    options: [
      "La recherche rapide de textes de loi anciens",
      "La transcription automatique des audiences publiques",
      "L'évaluation algorithmique des peines et du risque de récidive",
      "La prise de rendez-vous en ligne avec les justiciables",
    ],
    correctIndex: 2,
    explanation: "Il refuse de confier à des statistiques opaques l'évaluation de la récidive ou des peines.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Maître Gagnon", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'urbanisme nordique et les îlots de chaleur",
    audioScript:
      "Pendant des décennies, nos infrastructures urbaines ont été conçues pour évacuer la neige le plus vite possible grâce à de larges étendues d'asphalte noir. Or, l'intensification des canicules estivales impose une double lecture climatique : il nous faut désormais perméabiliser les chaussées et planter des essences d'arbres résistantes à la fois au sel de déglaçage et aux sécheresses prolongées.",
    questionText: "Quel paradoxe climatique l'urbaniste met-il en évidence ?",
    options: [
      "Les arbres empêchent les chasse-neige de circuler en hiver",
      "La ville doit s'adapter simultanément au froid hivernal et aux canicules d'été",
      "L'asphalte noir refroidit les quartiers durant la nuit",
      "Les sécheresses ont fait disparaître le besoin de déneigement",
    ],
    correctIndex: 1,
    explanation: "Les villes doivent concilier gestion hivernale (sel, neige) et lutte contre les canicules estivales.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la souveraineté alimentaire dans le Grand Nord",
    audioScript:
      "Journaliste : Professeure Desjardins, les serres hydroponiques chauffées par géothermie peuvent-elles remplacer les livraisons aériennes coûteuses ?\nProfesseure : Elles permettent déjà de produire des verdures fraîches toute l'année à un coût stable, mais leur véritable succès dépend de l'appropriation du projet par les communautés locales plutôt que d'une gestion parachutée depuis les métropoles du Sud.",
    questionText: "Quelle est la condition clé de réussite des serres nordiques selon l'experte ?",
    options: [
      "L'interdiction totale des aliments importés par avion",
      "La prise en charge du projet par les habitants locaux eux-mêmes",
      "Le financement exclusif par des chaînes de supermarchés étrangères",
      "La culture unique de céréales destinées à l'exportation",
    ],
    correctIndex: 1,
    explanation: "Le succès repose sur l'appropriation et la gestion du projet par les communautés locales.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Professeure Desjardins", voice: "Kore" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Analyse médiatique sur la fatigue informationnelle",
    audioScript:
      "Les enquêtes récentes révèlent un phénomène croissant d'évitement sélectif de l'actualité chez les jeunes adultes. Ce retrait ne traduit pas nécessairement un désintérêt civique, mais plutôt une réaction de défense face à un flux continu d'alertes anxiogènes qui peine à hiérarchiser l'essentiel de l'accessoire.",
    questionText: "Comment le chroniqueur explique-t-il que certains jeunes évitent les actualités ?",
    options: [
      "Par une indifférence totale envers la vie démocratique",
      "Par le coût élevé des abonnements aux journaux papier",
      "Par saturation face à des alertes incessantes et peu hiérarchisées",
      "Par manque d'accès aux réseaux mobiles rapides",
    ],
    correctIndex: 2,
    explanation: "C'est une réaction de protection face à un flot anxiogène où l'essentiel n'est plus hiérarchisé.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la vitalité démographique des régions rurales",
    audioScript:
      "Journaliste : Monsieur Pelletier, le télétravail a-t-il durablement inversé l'exode rural ?\nMonsieur Pelletier : L'arrivée de jeunes familles urbaines a effectivement ravivé plusieurs villages, mais cet élan s'essouffle vite si les services de proximité — écoles, cliniques et fibre optique fiable — ne suivent pas le rythme de cette nouvelle population.",
    questionText: "Qu'est-ce qui menace la pérennité du repeuplement rural d'après Monsieur Pelletier ?",
    options: [
      "Le refus des villageois d'accueillir les télétravailleurs",
      "L'insuffisance des infrastructures et services locaux de base",
      "La baisse de la natalité exclusivement en milieu urbain",
      "La fermeture des autoroutes reliant les campagnes",
    ],
    correctIndex: 1,
    explanation: "Sans écoles, cliniques et connexion fiable, l'installation de nouvelles familles s'essouffle.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Pelletier", voice: "Fenrir" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur la gouvernance des données de santé",
    audioScript:
      "L'agrégation de millions de dossiers médicaux anonymisés ouvre des perspectives inouïes pour la détection précoce des maladies rares. Pourtant, réduire la protection de la vie privée à une simple case d'anonymisation technique relève d'une naïveté dangereuse : par recoupement avec d'autres bases commerciales, la réidentification d'un individu devient mathématiquement triviale en l'absence d'un cadre fiduciaire strict.",
    questionText: "Pourquoi l'orateur juge-t-il la simple anonymisation technique insuffisante ?",
    options: [
      "Parce qu'elle rend les données inutilisables pour les médecins",
      "Parce que le croisement avec d'autres fichiers permet de retrouver l'identité des patients",
      "Parce que les hôpitaux refusent de numériser leurs archives papier",
      "Parce qu'elle ralentit considérablement les serveurs informatiques",
    ],
    correctIndex: 1,
    explanation: "Le recoupement avec d'autres bases permet de réidentifier facilement les individus sans encadrement strict.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Débat philosophique sur la mesure de la productivité",
    audioScript:
      "Animateur : Professeur Morin, nos indicateurs économiques classiques passent-ils à côté de la valeur réelle du travail ?\nProfesseur : Indubitablement. À force de ne comptabiliser que ce qui s'échange contre monnaie sonnante, la comptabilité nationale invisibilise le soin gratuit aux proches, la réparation domestique et la préservation écologique, tout en comptant positivement les dépenses engendrées par une catastrophe naturelle ou un accident.",
    questionText: "Quelle critique centrale le Professeur Morin adresse-t-il aux indicateurs économiques actuels ?",
    options: [
      "Ils surestiment l'importance des activités bénévoles et familiales",
      "Ils ignorent la valeur non marchande tout en valorisant les coûts liés aux crises",
      "Ils ne tiennent compte que de l'industrie manufacturière lourde",
      "Ils interdisent aux États d'investir dans la protection sociale",
    ],
    correctIndex: 1,
    explanation: "Ils négligent les activités non rémunérées (soin, écologie) tout en comptant les dépenses des catastrophes.",
    speakers: [
      { name: "Animateur", voice: "Puck" },
      { name: "Professeur Morin", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Essai radio sur l'architecture de l'attention",
    audioScript:
      "Nos plateformes numériques ne se contentent plus de diffuser des contenus culturels ; elles modulent activement notre rythme cognitif en récompensant la réaction émotionnelle immédiate au détriment de la lecture lente. Préserver des espaces de contemplation gratuite devient dès lors un véritable enjeu de santé publique autant qu'une exigence esthétique.",
    questionText: "Quelle thèse l'intervenant défend-il dans cet extrait ?",
    options: [
      "Les plateformes numériques favorisent l'apprentissage approfondi par la lecture lente",
      "Protéger la capacité d'attention lente relève désormais d'un enjeu collectif majeur",
      "L'émotion n'a aucune place dans la réception d'une œuvre d'art",
      "Il convient d'interdire tout accès aux œuvres culturelles en ligne",
    ],
    correctIndex: 1,
    explanation: "Face à l'économie de la réaction instantanée, préserver la contemplation lente devient vital.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Entretien sur le pluralisme linguistique dans la science",
    audioScript:
      "Journaliste : Docteur Arsenault, publier exclusivement en anglais ne facilite-t-il pas finalement le dialogue mondial des chercheurs ?\nDocteur : Pour les formules mathématiques, sans doute. Mais dans les sciences humaines, le droit ou l'écologie territoriale, la standardisation vers une seule langue appauvrit les concepts et coupe les résultats scientifiques des citoyens et décideurs locaux qui financent pourtant ces recherches.",
    questionText: "Quel inconvénient majeur du monolinguisme scientifique le Docteur Arsenault souligne-t-il ?",
    options: [
      "L'augmentation des erreurs de calcul dans les revues de physique",
      "L'appauvrissement conceptuel et l'éloignement des citoyens locaux",
      "L'impossibilité pour les universités de publier leurs thèses en ligne",
      "Le refus des chercheurs anglophones de lire les articles traduits",
    ],
    correctIndex: 1,
    explanation: "Cela appauvrit la nuance conceptuelle et coupe la science des sociétés locales qui la financent.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Docteur Arsenault", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur la justice intergénérationnelle et le climat",
    audioScript:
      "Le véritable nœud gordien des politiques climatiques réside dans une asymétrie temporelle radicale : les sacrifices budgétaires et les mutations industrielles doivent être assumés dès aujourd'hui par des électorats soucieux de leur pouvoir d'achat immédiat, alors que les bénéfices tangibles en termes de stabilité climatique ne se matérialiseront pleinement que pour des générations qui ne votent pas encore.",
    questionText: "Quelle difficulté structurelle des politiques climatiques l'orateur décrit-il ?",
    options: [
      "L'absence de solutions technologiques pour réduire les émissions",
      "Le décalage entre le coût présent des mesures et leurs bénéfices futurs",
      "Le désintérêt complet des jeunes générations pour les élections",
      "L'impossibilité juridique de financer des projets à plus de deux ans",
    ],
    correctIndex: 1,
    explanation: "Les coûts sont immédiats tandis que les bénéfices profitent surtout aux générations futures.",
  },
];

// ============================================================================
// SÉRIE 28 : TRAVAIL, ÉCONOMIE & VIE PROFESSIONNELLE AU CANADA (39 questions)
// ============================================================================
const SERIES_28_ITEMS: RawCOItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message d'une collègue le matin",
    audioScript:
      "Bonjour Antoine, c'est Camille. Le métro est arrêté entre deux stations, alors j'aurai quinze minutes de retard pour la réunion de neuf heures. Peux-tu prévenir le directeur ?",
    questionText: "Pourquoi Camille sera-t-elle en retard ?",
    options: [
      "Elle a oublié son badge d'accès",
      "Son métro est bloqué",
      "Elle a un rendez-vous médical",
      "Elle travaille depuis chez elle",
    ],
    correctIndex: 1,
    explanation: "Camille explique que le métro est arrêté entre deux stations.",
    speakers: [{ name: "Camille", voice: "Kore" }],
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "À l'accueil d'une entreprise à Ottawa",
    audioScript:
      "— Bonjour monsieur, j'ai rendez-vous à dix heures avec Madame Roy du service des ressources humaines.\n— Bonjour ! Voici votre badge visiteur. Prenez l'ascenseur jusqu'au troisième étage.",
    questionText: "À quel étage le visiteur doit-il se rendre ?",
    options: [
      "Au premier étage",
      "Au deuxième étage",
      "Au troisième étage",
      "Au quatrième étage",
    ],
    correctIndex: 2,
    explanation: "L'agent d'accueil lui indique le troisième étage.",
  },
  {
    level: "A1",
    audioType: "annonce_publique",
    contextNote: "Annonce interne dans un immeuble de bureaux",
    audioScript:
      "Attention à toute l'équipe : la cafétéria du sous-sol sera fermée aujourd'hui de treize heures à quatorze heures pour le nettoyage annuel des cuisines.",
    questionText: "Quand la cafétéria est-elle fermée aujourd'hui ?",
    options: [
      "Toute la journée",
      "De 12h00 à 13h00",
      "De 13h00 à 14h00",
      "À partir de 16h00",
    ],
    correctIndex: 2,
    explanation: "Elle ferme de 13h00 à 14h00 pour le nettoyage annuel.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Commande de fournitures de bureau",
    audioScript:
      "— Salut Paul, il reste du papier pour l'imprimante ?\n— Non, plus du tout. J'en ai commandé dix ramettes ce matin, elles arrivent demain à midi.",
    questionText: "Quand le papier commandé sera-t-il livré ?",
    options: [
      "Cet après-midi",
      "Demain matin à 8h",
      "Demain à midi",
      "Lundi prochain",
    ],
    correctIndex: 2,
    explanation: "Paul précise que les ramettes arrivent demain à midi.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Répondeur d'un cabinet comptable",
    audioScript:
      "Bonjour, vous avez joint le cabinet Gagnon et Associés. Nos bureaux sont ouverts du lundi au vendredi, de huit heures trente à dix-sept heures.",
    questionText: "À quelle heure ferme le cabinet en semaine ?",
    options: [
      "À 16h30",
      "À 17h00",
      "À 17h30",
      "À 18h00",
    ],
    correctIndex: 1,
    explanation: "Le message indique une fermeture à 17h00.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Pause déjeuner entre collègues",
    audioScript:
      "— Bonjour Sarah, tu viens manger à la sandwicherie du coin ?\n— Merci Marc, mais j'ai apporté ma salade de pâtes aujourd'hui. On prend un café ensemble après ?",
    questionText: "Que va faire Sarah pour le déjeuner ?",
    options: [
      "Aller à la sandwicherie avec Marc",
      "Manger une salade apportée de chez elle",
      "Commander une pizza au bureau",
      "Sauter le repas du midi",
    ],
    correctIndex: 1,
    explanation: "Sarah explique qu'elle a apporté sa salade de pâtes.",
  },
  // A2 (7..12)
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Invitation à un entretien d'embauche",
    audioScript:
      "Bonjour monsieur Diallo, ici Laura des ressources humaines d'InnoTech. Votre candidature au poste de technicien informatique a retenu notre attention. Merci de nous rappeler au 514-555-0192 pour fixer un entretien mardi prochain.",
    questionText: "Que doit faire monsieur Diallo suite à ce message ?",
    options: [
      "Envoyer un nouveau CV par courriel",
      "Rappeler Laura pour fixer un entretien",
      "Se présenter directement mardi matin sans rendez-vous",
      "Passer un test technique en ligne dès ce soir",
    ],
    correctIndex: 1,
    explanation: "Laura lui demande de rappeler pour convenir d'un rendez-vous mardi prochain.",
    speakers: [{ name: "Laura", voice: "Kore" }],
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Réception d'un hôtel lors d'un déplacement professionnel",
    audioScript:
      "— Bonjour madame, puis-je laisser ma valise à la réception avant l'ouverture de ma chambre ?\n— Bien sûr monsieur, notre bagagerie est gratuite. Voici votre ticket de dépôt pour la récupérer ce soir.",
    questionText: "Combien coûte le service de bagagerie de l'hôtel ?",
    options: [
      "Cinq dollars par valise",
      "Dix dollars pour la journée",
      "Il est entièrement gratuit",
      "Il est inclus seulement pour les groupes",
    ],
    correctIndex: 2,
    explanation: "La réceptionniste précise que la bagagerie est gratuite.",
  },
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Information dans un salon de l'emploi à Québec",
    audioScript:
      "Chers visiteurs, les ateliers gratuits de correction de CV au format canadien débutent dans cinq minutes dans la salle B au premier étage. N'oubliez pas d'apporter votre clé USB.",
    questionText: "Que faut-il apporter à l'atelier de correction de CV ?",
    options: [
      "Une lettre de recommandation signée",
      "Une clé USB",
      "Une photo d'identité récente",
      "Un ordinateur portable personnel",
    ],
    correctIndex: 1,
    explanation: "L'annonce rappelle d'apporter une clé USB.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Échange à propos d'un colis professionnel",
    audioScript:
      "— Bonjour Luc, le livreur est passé déposer le matériel de présentation ?\n— Non, il a laissé un avis de passage parce que l'accueil était fermé. Je vais le chercher au point relais vers seize heures.",
    questionText: "Où se trouve le colis actuellement ?",
    options: [
      "Dans le bureau de Luc",
      "À la réception du bâtiment",
      "Dans un point relais",
      "Chez l'expéditeur",
    ],
    correctIndex: 2,
    explanation: "Luc explique qu'il doit aller chercher le colis au point relais à 16h.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Message d'une formatrice en bureautique",
    audioScript:
      "Bonjour à tous les participants du cours Excel avancé. Exceptionnellement, la séance de demain jeudi aura lieu en visioconférence sur Teams en raison des travaux électriques dans notre bâtiment.",
    questionText: "Pourquoi le cours de demain a-t-il lieu en ligne ?",
    options: [
      "À cause d'une tempête de neige",
      "En raison de travaux électriques sur place",
      "Parce que la salle est trop petite",
      "Parce que la formatrice est en voyage",
    ],
    correctIndex: 1,
    explanation: "Des travaux électriques empêchent d'accueillir le groupe dans le bâtiment.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "À l'accueil d'un espace de coworking",
    audioScript:
      "— Bonjour madame, est-ce que la salle de réunion bleue est libre à quatorze heures ?\n— Elle est réservée jusqu'à quinze heures, mais la cabine insonorisée numéro trois est disponible tout l'après-midi.",
    questionText: "Que propose l'employée au client ?",
    options: [
      "D'attendre jusqu'à quinze heures dans le hall",
      "D'utiliser la cabine numéro trois",
      "De reporter sa réunion à demain",
      "De travailler à la cafétéria",
    ],
    correctIndex: 1,
    explanation: "Elle lui propose la cabine insonorisée numéro trois, libre tout l'après-midi.",
  },
  // B1 (13..19)
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Demande de congé parental auprès des ressources humaines",
    audioScript:
      "Employé : Bonjour madame, je souhaiterais savoir comment fonctionne le congé de paternité au Québec.\nConseillère RH : Vous avez droit à cinq semaines de congé réservées, indemnisées par le RQAP. Il suffit de nous prévenir par écrit au moins trois semaines avant la date de départ prévue.",
    questionText: "Quel préavis l'employé doit-il respecter pour demander son congé ?",
    options: [
      "Quarante-huit heures",
      "Une semaine",
      "Trois semaines",
      "Deux mois",
    ],
    correctIndex: 2,
    explanation: "La conseillère indique qu'il faut prévenir par écrit au moins trois semaines à l'avance.",
    speakers: [
      { name: "Employé", voice: "Fenrir" },
      { name: "Conseillère RH", voice: "Kore" },
    ],
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Discussion entre collègues sur une formation de francisation",
    audioScript:
      "Nadia : Tu sais que notre entreprise rembourse désormais les cours de français des affaires suivis en soirée ?\nDavid : Vraiment ? Même pour les employés en contrat temporaire ?\nNadia : Oui, dès lors que tu as complété trois mois d'ancienneté et que tu fournis l'attestation de présence.",
    questionText: "À quelle condition David peut-il se faire rembourser ses cours de français ?",
    options: [
      "Avoir un contrat permanent depuis un an",
      "Avoir trois mois d'ancienneté et justifier sa présence",
      "Suivre les cours uniquement pendant ses jours de congé",
      "Obtenir une note supérieure à 90 % à l'examen",
    ],
    correctIndex: 1,
    explanation: "Il faut avoir trois mois d'ancienneté et fournir une attestation de présence.",
    speakers: [
      { name: "Nadia", voice: "Kore" },
      { name: "David", voice: "Puck" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Conseil emploi sur le marché caché du travail au Canada",
    audioScript:
      "Saviez-vous qu'au Canada, près de soixante pour cent des postes qualifiés ne font l'objet d'aucune offre publiée en ligne ? Les recruteurs préfèrent souvent la recommandation interne ou les rencontres exploratoires informelles. Participer à des associations sectorielles augmente donc considérablement vos chances d'être contacté en priorité.",
    questionText: "Pourquoi est-il recommandé d'intégrer des associations professionnelles au Canada ?",
    options: [
      "Pour obtenir une subvention gouvernementale automatique",
      "Parce que la majorité des emplois passent par le réseau caché",
      "Parce que les sites d'offres en ligne sont réservés aux étudiants",
      "Pour éviter de rédiger une lettre de motivation",
    ],
    correctIndex: 1,
    explanation: "La chronique souligne que près de 60 % des postes passent par la recommandation et le réseau.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Note de frais après un déplacement à Toronto",
    audioScript:
      "— Bonjour monsieur, j'ai déposé mes reçus de train et d'hôtel pour le congrès de Toronto.\n— Parfait, mais je vois que vous avez inclus un repas à soixante-quinze dollars. Le plafond remboursé par la comptabilité est fixé à quarante dollars par dîner.",
    questionText: "Quel problème l'agent comptable signale-t-il sur la note de frais ?",
    options: [
      "Les billets de train ne sont pas pris en charge",
      "Le montant du repas dépasse le plafond autorisé",
      "La facture d'hôtel a été remise trop tard",
      "Le déplacement n'avait pas été validé",
    ],
    correctIndex: 1,
    explanation: "Le repas de 75 $ dépasse le plafond de 40 $ remboursable par la comptabilité.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Négociation d'horaires flexibles",
    audioScript:
      "Julien : Madame Bernard, serait-il possible de commencer à sept heures trente pour finir à quinze heures trente afin d'aller chercher mes enfants à l'école ?\nMadame Bernard : L'équipe doit être joignable entre neuf heures et quinze heures pour les clients. Comme vous restez présent pendant cette plage commune, j'accepte votre aménagement d'horaire.",
    questionText: "Pourquoi la responsable accepte-t-elle la demande de Julien ?",
    options: [
      "Parce qu'il accepte une baisse de salaire",
      "Parce qu'il demeure présent durant la plage obligatoire de 9h à 15h",
      "Parce qu'il travaille aussi le samedi matin",
      "Parce que tous les collègues ont le même horaire",
    ],
    correctIndex: 1,
    explanation: "Il respecte la plage commune de présence obligatoire entre 9h et 15h.",
    speakers: [
      { name: "Julien", voice: "Fenrir" },
      { name: "Madame Bernard", voice: "Kore" },
    ],
  },
  {
    level: "B1",
    audioType: "message_vocal",
    contextNote: "Information syndicale sur la sécurité au travail",
    audioScript:
      "Rappel important à tout le personnel de l'entrepôt : selon les normes de la CNESST, tout employé constatant un équipement défectueux possède le droit légal de refuser d'effectuer la tâche tant que le matériel n'est pas réparé, sans aucune sanction salariale.",
    questionText: "Que garantit la norme rappelée dans ce message ?",
    options: [
      "Le paiement double des heures supplémentaires",
      "Le droit de refuser une tâche dangereuse sans perte de salaire",
      "L'attribution gratuite d'outils neufs chaque année",
      "Une prime mensuelle pour les chefs d'équipe",
    ],
    correctIndex: 1,
    explanation: "Tout employé peut refuser une tâche avec un équipement défectueux sans sanction salariale.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Préparation d'un entretien annuel d'évaluation",
    audioScript:
      "— Dis-moi Élodie, comment prépares-tu ton bilan annuel avec notre gestionnaire ?\n— Je liste trois projets concrets où j'ai réduit les délais, avec des chiffres précis. Ça rend la discussion sur la prime beaucoup plus objective.",
    questionText: "Quelle stratégie Élodie utilise-t-elle pour son évaluation ?",
    options: [
      "Elle demande l'appui écrit de ses clients",
      "Elle présente des réalisations chiffrées précises",
      "Elle compare son salaire avec celui d'autres entreprises",
      "Elle propose de changer immédiatement de service",
    ],
    correctIndex: 1,
    explanation: "Élodie s'appuie sur trois projets concrets accompagnés de résultats chiffrés.",
  },
  // B2 (20..29)
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Interview sur l'expérimentation de la semaine de quatre jours",
    audioScript:
      "Journaliste : Monsieur Leduc, réduire le temps de travail à trente-deux heures sans baisse de salaire a-t-il nui au chiffre d'affaires de votre PME ?\nMonsieur Leduc : Bien au contraire ! En supprimant les réunions redondantes et les interruptions constantes, nos équipes ont maintenu le même volume de production en quatre jours, tout en divisant par deux notre taux d'absentéisme.",
    questionText: "Quel bilan tire le dirigeant de la semaine de quatre jours ?",
    options: [
      "Une baisse de productivité compensée par des embauches",
      "Une production maintenue avec beaucoup moins d'absentéisme",
      "Un mécontentement des clients face aux délais",
      "Une augmentation des coûts d'électricité",
    ],
    correctIndex: 1,
    explanation: "La production est restée stable et le taux d'absentéisme a chuté de moitié.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Leduc", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique économique sur l'entrepreneuriat des nouveaux arrivants",
    audioScript:
      "Une étude statistique canadienne révèle que les personnes immigrantes créent proportionnellement davantage d'entreprises employant du personnel que les personnes nées au pays. Toutefois, leur principal frein reste l'absence d'historique de crédit bancaire local durant les deux premières années, ce qui pousse plusieurs fondateurs à recourir aux microcrédits communautaires.",
    questionText: "Quel obstacle majeur freine les entrepreneurs nouvellement arrivés au Canada ?",
    options: [
      "L'interdiction d'embaucher avant cinq ans de résidence",
      "Le manque d'historique de crédit bancaire au début",
      "Des impôts deux fois plus élevés que pour les locaux",
      "La difficulté d'obtenir un permis de conduire commercial",
    ],
    correctIndex: 1,
    explanation: "L'absence d'historique de crédit bancaire local complique l'accès au financement classique.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la pénurie de main-d'œuvre dans les régions",
    audioScript:
      "Animatrice : Madame Bélanger, offrir des primes d'embauche suffit-il à attirer des techniciens hors des grands centres ?\nMadame Bélanger : C'est un coup de pouce ponctuel, mais ce qui retient vraiment un candidat, c'est l'accompagnement de toute sa famille : trouver un emploi pour son conjoint et une place à l'école pour ses enfants.",
    questionText: "Selon l'experte, qu'est-ce qui garantit le maintien durable d'un salarié en région ?",
    options: [
      "Des primes d'arrivée versées en une seule fois",
      "L'intégration professionnelle et scolaire de toute la famille",
      "Des logements gratuits pendant trois mois",
      "Des contrats de courte durée renouvelables",
    ],
    correctIndex: 1,
    explanation: "La rétention passe par l'emploi du conjoint et l'accueil scolaire des enfants.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Madame Bélanger", voice: "Zephyr" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur le droit à la déconnexion",
    audioScript:
      "Depuis l'entrée en vigueur des lois encadrant le droit à la déconnexion en Ontario et les politiques internes au Québec, de plus en plus d'employeurs bloquent l'envoi automatique des courriels entre dix-neuf heures et sept heures le lendemain. Les salariés rapportent une baisse nette de la fatigue mentale sans perte d'efficacité pour l'entreprise.",
    questionText: "Quelle mesure concrète appliquent certaines entreprises pour protéger leurs employés ?",
    options: [
      "Elles interdisent l'usage du téléphone personnel au bureau",
      "Elles suspendent l'envoi des courriels professionnels en soirée et la nuit",
      "Elles obligent tous les cadres à travailler uniquement sur place",
      "Elles réduisent le nombre de semaines de vacances annuelles",
    ],
    correctIndex: 1,
    explanation: "Elles bloquent l'envoi des courriels professionnels entre 19h et 7h le lendemain.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Émission sur l'économie circulaire dans l'industrie",
    audioScript:
      "Journaliste : Ingénieur Martin, comment les PME manufacturières québécoises réduisent-elles leur dépendance aux matières premières importées ?\nIngénieur Martin : Grâce aux bourses de matières résiduelles industrielles. Les copeaux de bois ou les chutes métalliques d'une usine deviennent directement la matière première d'une entreprise voisine à moindre coût.",
    questionText: "En quoi consiste le modèle décrit par l'ingénieur ?",
    options: [
      "À délocaliser la production près des ports maritimes",
      "À réutiliser les déchets d'une usine comme ressources pour une autre",
      "À remplacer tous les matériaux métalliques par du plastique neuf",
      "À stocker les déchets industriels sous terre pendant dix ans",
    ],
    correctIndex: 1,
    explanation: "Les résidus d'une usine servent de matière première à une autre entreprise voisine.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Ingénieur Martin", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Réaction d'un salarié au travail hybride",
    audioScript:
      "Pour moi, l'équilibre idéal c'est trois jours au bureau pour les ateliers de création et deux jours à la maison pour rédiger mes rapports au calme. Le tout-à-distance finit par isoler les nouvelles recrues qui n'osent pas déranger leurs collègues par message.",
    questionText: "Quel risque le salarié associe-t-il au télétravail intégral ?",
    options: [
      "Une hausse trop forte des factures de chauffage domestique",
      "L'isolement des employés nouvellement embauchés",
      "La perte de maîtrise des outils bureautiques",
      "L'allongement excessif de la durée des réunions matinales",
    ],
    correctIndex: 1,
    explanation: "Il souligne que le tout-à-distance isole les nouvelles recrues qui hésitent à solliciter de l'aide.",
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Analyse du commerce électronique local",
    audioScript:
      "Face à la domination des géants mondiaux de la livraison en vingt-quatre heures, plusieurs regroupements de libraires et commerçants indépendants canadiens ont mutualisé leurs plateformes de vente en ligne et leurs tournées de coursiers à vélo. Résultat : leurs ventes numériques ont progressé de trente-cinq pour cent en un an.",
    questionText: "Comment les petits commerçants ont-ils résisté aux géants du commerce en ligne ?",
    options: [
      "En fermant leurs boutiques physiques pour économiser le loyer",
      "En partageant une plateforme commune et un service de livraison local",
      "En exigeant une taxe municipale sur les achats par Internet",
      "En vendant uniquement des articles d'occasion",
    ],
    correctIndex: 1,
    explanation: "Ils ont mutualisé leurs ventes en ligne et leurs livraisons locales à vélo.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur les compétences transversales les plus recherchées",
    audioScript:
      "Journaliste : Madame Girard, les diplômes techniques suffisent-ils encore lors du recrutement en 2026 ?\nMadame Girard : Les compétences techniques deviennent obsolètes tous les trois ans. Ce que les employeurs évaluent désormais en priorité, c'est la capacité d'apprentissage autonome, l'écoute active et la faculté de vulgariser des résultats complexes devant des clients non spécialistes.",
    questionText: "Quelles qualités priment désormais aux yeux des recruteurs selon l'experte ?",
    options: [
      "La mémorisation par cœur des manuels logiciels",
      "L'adaptabilité, l'écoute et la clarté de communication",
      "Le nombre d'années passées dans une même entreprise",
      "La disponibilité permanente le week-end",
    ],
    correctIndex: 1,
    explanation: "Elle cite l'apprentissage autonome, l'écoute active et la capacité à vulgariser.",
    speakers: [
      { name: "Journaliste", voice: "Puck" },
      { name: "Madame Girard", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur la transparence salariale dans les offres d'emploi",
    audioScript:
      "Obligatoire dans plusieurs provinces canadiennes, l'affichage de la fourchette salariale dès l'offre d'emploi réduit le temps perdu en entretiens inutiles tout en contribuant à resserrer l'écart salarial entre les hommes et les femmes à compétences égales.",
    questionText: "Quel double avantage procure l'affichage du salaire dans les annonces ?",
    options: [
      "Il évite les entretiens infructueux et favorise l'équité salariale",
      "Il dispense les candidats d'envoyer des références",
      "Il augmente automatiquement le salaire minimum légal",
      "Il supprime la période d'essai des nouveaux salariés",
    ],
    correctIndex: 0,
    explanation: "Cela évite les démarches inutiles et aide à réduire les écarts salariaux femmes-hommes.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la transition vers l'hydrogène vert industriel",
    audioScript:
      "Journaliste : Docteur Caron, le transport routier lourd passera-t-il entièrement aux batteries électriques ?\nDocteur Caron : Pour les camions effectuant plus de huit cents kilomètres par jour par moins trente degrés, les batteries restent trop lourdes et longues à recharger. L'hydrogène vert produit par électrolyse offre une autonomie bien supérieure pour ces trajets longue distance.",
    questionText: "Pourquoi l'hydrogène vert intéresse-t-il le transport routier longue distance ?",
    options: [
      "Parce qu'il coûte dix fois moins cher que l'électricité domestique",
      "Parce qu'il garantit une meilleure autonomie par grand froid sur longs trajets",
      "Parce qu'il fonctionne directement dans les moteurs diesel anciens",
      "Parce qu'il ne nécessite aucune station de ravitaillement",
    ],
    correctIndex: 1,
    explanation: "Les batteries perdent en efficacité sur de très longs trajets par grand froid, contrairement à l'hydrogène.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Docteur Caron", voice: "Fenrir" },
    ],
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Analyse du travail sur les plateformes numériques",
    audioScript:
      "Animateur : Professeur Lefèvre, le statut d'entrepreneur indépendant des livreurs d'applications reflète-t-il une véritable autonomie ?\nProfesseur : C'est une fiction juridique dès lors qu'un algorithme fixe unilatéralement la tarification, attribue les courses et pénalise les refus par une baisse de visibilité. L'enjeu législatif consiste à créer un tiers statut garantissant une protection sociale minimale sans brider la souplesse horaire.",
    questionText: "Quelle solution réglementaire le Professeur Lefèvre préconise-t-il ?",
    options: [
      "L'interdiction pure et simple des applications de livraison",
      "L'instauration d'un statut intermédiaire alliant flexibilité et protection sociale",
      "La suppression de toute couverture d'assurance pour les travailleurs autonomes",
      "L'obligation pour les livreurs de posséder leur propre flotte de véhicules",
    ],
    correctIndex: 1,
    explanation: "Il propose un tiers statut conciliant protection sociale et souplesse horaire.",
    speakers: [
      { name: "Animateur", voice: "Puck" },
      { name: "Professeur Lefèvre", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'obsolescence des compétences et la formation continue",
    audioScript:
      "Considérer la formation initiale comme un capital acquis une fois pour toutes jusqu'à la retraite constitue un anachronisme périlleux. Les systèmes éducatifs les plus résilients articulent désormais des blocs de micro-certifications modulaires capitalisables tout au long de la vie active, permettant aux travailleurs d'actualiser leurs savoirs sans interrompre durablement leur carrière.",
    questionText: "Quel avantage présentent les micro-certifications modulaires selon l'intervenant ?",
    options: [
      "Elles remplacent les écoles primaires et secondaires",
      "Elles permettent de se former en continu sans quitter son emploi longtemps",
      "Elles garantissent un poste de direction dès l'obtention du premier module",
      "Elles suppriment la nécessité d'évaluer les compétences pratiques",
    ],
    correctIndex: 1,
    explanation: "Elles permettent d'actualiser ses compétences tout au long de la carrière sans coupure majeure.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la souveraineté sur les minéraux critiques",
    audioScript:
      "Journaliste : Madame Rochefort, extraire du lithium et du cobalt au Canada suffit-il à sécuriser nos filières industrielles ?\nMadame Rochefort : Tant que nous exporterons le minerai brut pour le faire raffiner à l'étranger avant de réimporter des batteries finies, nous resterons captifs des goulots d'étranglement géopolitiques. La valeur ajoutée stratégique réside dans la transformation locale.",
    questionText: "Quel maillon manque actuellement pour sécuriser la filière selon l'experte ?",
    options: [
      "La découverte de nouveaux gisements miniers",
      "Le raffinage et la transformation industrielle sur le territoire national",
      "La baisse des normes environnementales d'extraction",
      "L'augmentation des droits de douane sur les véhicules à essence",
    ],
    correctIndex: 1,
    explanation: "Exporter du minerai brut maintient la dépendance ; il faut développer le raffinage et la transformation locale.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Madame Rochefort", voice: "Kore" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Chronique sur les biais cachés dans le recrutement automatisé",
    audioScript:
      "Les logiciels de tri automatique de curriculum vitae promettent une impartialité mathématique irréprochable. Or, entraînés sur l'historique des recrutements passés d'une entreprise, ils tendent mécaniquement à reproduire et à amplifier les préjugés démographiques ou académiques préexistants, en écartant systématiquement les parcours atypiques.",
    questionText: "Quel défaut majeur reproche-t-on aux logiciels de tri de candidatures ?",
    options: [
      "Ils prennent plusieurs semaines pour analyser dix dossiers",
      "Ils perpétuent les biais passés et pénalisent les profils originaux",
      "Ils ne reconnaissent pas les fichiers enregistrés au format PDF",
      "Ils privilégient uniquement les candidats sans aucune expérience",
    ],
    correctIndex: 1,
    explanation: "Entraînés sur le passé, ils reproduisent les biais historiques et écartent les parcours atypiques.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la relocalisation industrielle et les chaînes logistiques",
    audioScript:
      "Journaliste : Monsieur Beauchamp, la recherche du coût minimal à flux tendus appartient-elle au passé ?\nMonsieur Beauchamp : Les crises sanitaires et maritimes ont démontré la fragilité d'une chaîne d'approvisionnement étirée à l'extrême sans stocks tampons. Les dirigeants arbitrent désormais en faveur de la résilience régionale, quitte à accepter une légère marge bénéficiaire moindre à court terme.",
    questionText: "Quel changement stratégique caractérise les entreprises aujourd'hui selon M. Beauchamp ?",
    options: [
      "Elles privilégient la sécurité d'approvisionnement régional sur le coût minimal absolu",
      "Elles suppriment totalement les entrepôts de stockage locaux",
      "Elles concentrent toute leur production dans un seul pays éloigné",
      "Elles abandonnent le commerce international pour le troc local",
    ],
    correctIndex: 0,
    explanation: "Elles favorisent la résilience régionale et des stocks tampons plutôt que l'unique recherche du prix le plus bas.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Beauchamp", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur le paradoxe de l'automatisation et de l'emploi",
    audioScript:
      "L'idée selon laquelle l'automatisation condamnerait mécaniquement l'humanité à la pénurie de travail confond deux réalités distinctes : la disparition de tâches répétitives et la métamorphose des métiers. Historiquement, chaque vague technologique déplace la rareté économique vers les activités relationnelles, de jugement contextuel et de coordination complexe où la machine demeure structurellement myope.",
    questionText: "Quelle idée reçue l'orateur cherche-t-il à nuancer dans ce propos ?",
    options: [
      "Le fait que l'automatisation supprime inévitablement le volume global du travail humain",
      "L'utilité des ordinateurs dans la gestion des stocks industriels",
      "La capacité des machines à effectuer des calculs mathématiques rapides",
      "L'importance des compétences relationnelles dans le monde professionnel",
    ],
    correctIndex: 0,
    explanation: "Il réfute l'idée d'une disparition mécanique du travail en soulignant le déplacement vers l'humain et le jugement.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Débat sur le financement des retraites face à l'allongement de la vie",
    audioScript:
      "Animatrice : Économiste Moreau, le relèvement uniforme de l'âge légal de départ est-il la seule voie d'équilibre budgétaire ?\nÉconomiste : Une approche arithmétique aveugle à la pénibilité physique constitue une profonde injustice sociale. À espérance de vie inégale selon les catégories socioprofessionnelles, une réforme équitable doit nécessairement moduler les annuités selon l'usure réelle des métiers et encourager le cumul progressif en fin de carrière.",
    questionText: "Pour quelle réforme l'économiste plaide-t-il principalement ?",
    options: [
      "Une hausse identique de l'âge de départ pour tous sans exception",
      "Une modulation tenant compte de la pénibilité et des transitions progressives",
      "La privatisation complète des caisses de retraite publiques",
      "L'abaissement automatique des pensions des cadres supérieurs",
    ],
    correctIndex: 1,
    explanation: "Il défend la prise en compte de la pénibilité des métiers et le cumul progressif.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Économiste Moreau", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Essai sur l'illusion de la neutralité technologique en gestion",
    audioScript:
      "Invoquer la prétendue objectivité d'un tableau de bord chiffré pour justifier des restructurations dispense trop souvent les décideurs d'assumer la part politique et morale de leurs choix. Toute métrique privilégie implicitement certains objectifs au détriment d'autres valeurs qu'elle choisit de ne pas mesurer.",
    questionText: "Que reproche l'auteur à l'usage excessif des indicateurs chiffrés en gestion ?",
    options: [
      "De dissimuler des arbitrages humains et politiques derrière une apparente objectivité",
      "D'être trop difficiles à lire sur les logiciels de bureau modernes",
      "De ralentir la prise de décision lors des assemblées générales",
      "D'interdire toute hausse des salaires dans les grandes sociétés",
    ],
    correctIndex: 0,
    explanation: "Les chiffres servent parfois de paravent neutre à des choix politiques et moraux.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la démocratie d'entreprise et les coopératives",
    audioScript:
      "Journaliste : Professeure Cloutier, les entreprises détenues collectivement par leurs salariés résistent-elles vraiment mieux aux chocs économiques ?\nProfesseure : Les données comparatives montrent une survie supérieure à cinq ans. Lorsqu'une récession survient, les travailleurs-propriétaires préfèrent réduire temporairement leurs dividendes ou aménager leurs horaires plutôt que de procéder à des licenciements secs qui détruiraient le savoir-faire collectif.",
    questionText: "Comment s'explique la meilleure résilience des coopératives en temps de crise ?",
    options: [
      "Elles ne paient aucun impôt sur les sociétés durant les récessions",
      "Elles privilégient l'ajustement collectif des revenus pour préserver l'emploi et les savoirs",
      "Elles licencient plus rapidement que les groupes cotés en bourse",
      "Elles reçoivent systématiquement des subventions de sauvetage illimitées",
    ],
    correctIndex: 1,
    explanation: "Les membres préfèrent ajuster dividendes ou horaires afin de préserver les emplois et le savoir-faire.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Professeure Cloutier", voice: "Kore" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'éthique de la croissance sobre",
    audioScript:
      "Opposer systématiquement prospérité sociale et sobriété matérielle revient à confondre l'accumulation quantitative de biens jetables avec l'amélioration qualitative de l'existence. Une économie centrée sur la réparabilité, la durée d'usage et les services éducatifs ou culturels génère davantage d'emplois locaux non délocalisables tout en allégeant la pression sur la biosphère.",
    questionText: "Selon le conférencier, quel bénéfice économique apporterait une économie de la durabilité ?",
    options: [
      "La suppression complète des échanges commerciaux entre régions",
      "La création d'emplois locaux durables tout en préservant les ressources",
      "La baisse de qualité des services éducatifs et culturels",
      "L'obligation de produire exclusivement des objets à usage unique",
    ],
    correctIndex: 1,
    explanation: "La réparation, la durabilité et les services créent des emplois locaux non délocalisables et préservent l'environnement.",
  },
];

// ============================================================================
// SÉRIE 29 : SOCIÉTÉ, ÉDUCATION & ENVIRONNEMENT AU CANADA (39 questions)
// ============================================================================
const SERIES_29_ITEMS: RawCOItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message d'une école primaire aux parents",
    audioScript:
      "Bonjour chers parents, en raison de la sortie au jardin botanique demain matin, merci de mettre une paire de bottes et un imperméable dans le sac de votre enfant.",
    questionText: "Que doivent apporter les enfants pour la sortie de demain ?",
    options: [
      "Un maillot de bain et une serviette",
      "Des bottes et un imperméable",
      "Des patins à glace et un casque",
      "Un cahier de mathématiques",
    ],
    correctIndex: 1,
    explanation: "L'école demande d'apporter des bottes et un imperméable.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Inscription à la bibliothèque municipale",
    audioScript:
      "— Bonjour madame, je voudrais m'inscrire pour emprunter des romans en français.\n— Avec plaisir ! C'est gratuit pour tous les habitants de la ville. Montrez-moi juste une facture avec votre adresse.",
    questionText: "Combien coûte l'inscription à la bibliothèque pour les résidents ?",
    options: [
      "Dix dollars par an",
      "Cinq dollars par mois",
      "C'est gratuit",
      "Vingt dollars avec caution",
    ],
    correctIndex: 2,
    explanation: "La bibliothécaire précise que l'inscription est gratuite pour tous les habitants.",
  },
  {
    level: "A1",
    audioType: "annonce_publique",
    contextNote: "Annonce dans un parc naturel",
    audioScript:
      "Rappel aux visiteurs : pour protéger la faune du parc, il est strictement interdit de nourrir les écureuils et les oiseaux. Merci d'utiliser les poubelles prévues à la sortie.",
    questionText: "Qu'est-il interdit de faire dans ce parc ?",
    options: [
      "Prendre des photos des paysages",
      "Marcher sur les sentiers balisés",
      "Donner à manger aux animaux",
      "Pique-niquer près du lac",
    ],
    correctIndex: 2,
    explanation: "Il est strictement interdit de nourrir les animaux du parc.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Tri sélectif entre colocataires",
    audioScript:
      "— Salut Hugo, où est-ce qu'on jette les bouteilles en verre ?\n— Dans le bac bleu sur le balcon, juste à côté des journaux. Le bac vert est réservé aux déchets de cuisine.",
    questionText: "Où faut-il placer les bouteilles en verre ?",
    options: [
      "Dans le bac vert",
      "Dans le bac bleu",
      "Dans la poubelle noire de la cuisine",
      "Devant la porte du sous-sol",
    ],
    correctIndex: 1,
    explanation: "Hugo indique que les bouteilles vont dans le bac bleu sur le balcon.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message d'un étudiant pour un covoiturage",
    audioScript:
      "Bonjour Lucas, c'est Pauline ! Je pars demain matin à huit heures devant l'université pour aller à Trois-Rivières. Il me reste deux places dans ma voiture si tu veux venir.",
    questionText: "À quelle heure part la voiture de Pauline demain ?",
    options: [
      "À 7h30",
      "À 8h00",
      "À 9h00",
      "À 14h00",
    ],
    correctIndex: 1,
    explanation: "Pauline part demain matin à huit heures devant l'université.",
    speakers: [{ name: "Pauline", voice: "Kore" }],
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Au secrétariat d'un centre communautaire",
    audioScript:
      "— Bonjour monsieur, y a-t-il des cours de yoga pour débutants le mardi soir ?\n— Oui, de dix-neuf heures à vingt heures. Le premier cours d'essai est offert cette semaine.",
    questionText: "Quand a lieu le cours de yoga pour débutants ?",
    options: [
      "Le lundi matin",
      "Le mardi soir",
      "Le mercredi après-midi",
      "Le samedi matin",
    ],
    correctIndex: 1,
    explanation: "Le cours a lieu le mardi soir de 19h à 20h.",
  },
  // A2 (7..12)
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce dans une université canadienne",
    audioScript:
      "Avis aux étudiants : la bibliothèque centrale restera ouverte exceptionnellement jusqu'à minuit toute la semaine prochaine pour la période des examens finaux. Des boissons chaudes gratuites seront distribuées à partir de vingt et une heures.",
    questionText: "Pourquoi les horaires de la bibliothèque sont-ils prolongés ?",
    options: [
      "Pour accueillir un congrès international",
      "Pour aider les étudiants durant les examens",
      "Pour compenser des travaux prévus le matin",
      "Pour organiser une soirée littéraire",
    ],
    correctIndex: 1,
    explanation: "Les horaires sont prolongés pour la période des examens finaux.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Message de la mairie sur la collecte des déchets",
    audioScript:
      "Bonjour, ici les services municipaux de Gatineau. En raison des fortes chutes de neige prévues cette nuit, le ramassage du compost de mercredi est reporté à jeudi matin dès sept heures.",
    questionText: "Quel jour aura lieu la collecte du compost cette semaine ?",
    options: [
      "Mardi soir",
      "Mercredi midi",
      "Jeudi matin",
      "Vendredi après-midi",
    ],
    correctIndex: 2,
    explanation: "La collecte est reportée à jeudi matin dès sept heures.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Échange dans une résidence universitaire",
    audioScript:
      "— Bonjour madame, la machine à laver numéro deux ne démarre pas.\n— Merci de me prévenir ! Je vais appeler le technicien aujourd'hui. En attendant, utilisez celles du deuxième étage.",
    questionText: "Que conseille la responsable à l'étudiant ?",
    options: [
      "D'attendre l'arrivée du technicien demain",
      "D'utiliser les machines du deuxième étage",
      "D'aller à la laverie du centre-ville",
      "De redémarrer le compteur électrique",
    ],
    correctIndex: 1,
    explanation: "Elle lui conseille d'utiliser les machines situées au deuxième étage.",
  },
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Consigne dans un parc national du Québec",
    audioScript:
      "Attention chers randonneurs, suite aux pluies abondantes d'hier, le sentier de la cascade est temporairement fermé pour cause de sol glissant. Nous vous invitons à emprunter le sentier du lac, entièrement sécurisé.",
    questionText: "Pourquoi le sentier de la cascade est-il fermé ?",
    options: [
      "À cause de travaux de construction d'un pont",
      "En raison du sol glissant après la pluie",
      "Pour protéger la nidification d'oiseaux rares",
      "À cause d'un incendie de forêt voisin",
    ],
    correctIndex: 1,
    explanation: "Les pluies abondantes ont rendu le sol glissant.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Message d'un club de bénévoles",
    audioScript:
      "Salut Romain, c'est Manon de l'association Rive Verte ! Nous organisons un grand nettoyage des berges dimanche de neuf heures à midi. Les gants et les sacs sont fournis, apporte juste une gourde d'eau.",
    questionText: "Que doit apporter Romain dimanche matin ?",
    options: [
      "Des gants de jardinage",
      "Des grands sacs poubelles",
      "Une gourde d'eau",
      "Une paire de ciseaux",
    ],
    correctIndex: 2,
    explanation: "Manon précise que gants et sacs sont fournis ; il faut juste une gourde d'eau.",
    speakers: [{ name: "Manon", voice: "Kore" }],
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Inscription à une activité sportive scolaire",
    audioScript:
      "— Bonjour monsieur, pour inscrire mon fils au club de soccer, faut-il un certificat médical ?\n— Non, pas pour le niveau loisir. Il suffit de remplir le formulaire d'autorisation parentale et de régler la cotisation annuelle.",
    questionText: "Que faut-il fournir pour l'inscription au club de soccer ?",
    options: [
      "Un certificat médical obligatoire",
      "Une autorisation parentale signée et le paiement",
      "Un bulletin scolaire récent",
      "Une lettre de l'entraîneur précédent",
    ],
    correctIndex: 1,
    explanation: "Seuls le formulaire d'autorisation parentale et la cotisation sont nécessaires.",
  },
  // B1 (13..19)
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Demande d'information sur une bourse d'études",
    audioScript:
      "Étudiante : Bonjour monsieur, les étudiants internationaux sont-ils admissibles à la bourse d'excellence ?\nConseiller : Tout à fait ! Vous devez être inscrite à temps plein au deuxième cycle et remettre votre dossier avant le quinze mars avec deux lettres de recommandation de vos professeurs.",
    questionText: "Quelle est la date limite pour déposer la candidature à cette bourse ?",
    options: [
      "Le 1er février",
      "Le 15 mars",
      "Le 30 avril",
      "Le 1er septembre",
    ],
    correctIndex: 1,
    explanation: "Le conseiller indique que le dossier doit être remis avant le 15 mars.",
    speakers: [
      { name: "Étudiante", voice: "Kore" },
      { name: "Conseiller", voice: "Fenrir" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Chronique municipale sur le compostage collectif",
    audioScript:
      "La ville de Longueuil installe ce mois-ci cinquante nouveaux bacs à compost collectifs dans les parcs de quartier pour les habitants d'immeubles sans cour. Les citoyens participants recevront gratuitement un petit seau hermétique de cuisine et du terreau produit localement au printemps.",
    questionText: "À qui s'adressent principalement ces nouveaux bacs collectifs ?",
    options: [
      "Aux agriculteurs des régions voisines",
      "Aux résidents d'immeubles ne disposant pas de jardin",
      "Uniquement aux écoles et hôpitaux publics",
      "Aux restaurants du centre-ville",
    ],
    correctIndex: 1,
    explanation: "Ils visent les habitants d'immeubles dépourvus de cour ou jardin.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Échange sur le soutien psychologique sur un campus",
    audioScript:
      "Chloé : Je trouve que la charge de travail de cette session est vraiment lourde, je me sens débordée.\nMaxime : Savais-tu que l'université a mis en place des séances gratuites de gestion du stress et des pairs-aidants sans rendez-vous tous les jeudis après-midi ?",
    questionText: "Que propose Maxime à Chloé ?",
    options: [
      "D'abandonner la moitié de ses cours cette session",
      "De profiter des séances gratuites de soutien le jeudi",
      "De consulter un médecin privé hors du campus",
      "De changer immédiatement de programme universitaire",
    ],
    correctIndex: 1,
    explanation: "Maxime l'informe des séances gratuites et des pairs-aidants disponibles le jeudi après-midi.",
    speakers: [
      { name: "Chloé", voice: "Kore" },
      { name: "Maxime", voice: "Puck" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Annonce sur la gratuité des musées pour les jeunes",
    audioScript:
      "Bonne nouvelle pour les familles : tous les musées nationaux du Québec deviennent gratuits chaque premier dimanche du mois pour l'ensemble des résidents, et demeurent gratuits toute l'année pour les jeunes de moins de vingt ans.",
    questionText: "Qui bénéficie de la gratuité permanente dans ces musées ?",
    options: [
      "Tous les touristes étrangers",
      "Les jeunes âgés de moins de vingt ans",
      "Uniquement les enseignants d'histoire",
      "Les groupes scolaires du vendredi",
    ],
    correctIndex: 1,
    explanation: "Les moins de 20 ans y ont accès gratuitement toute l'année.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Projet de jardin partagé dans un quartier",
    audioScript:
      "— Bonjour madame, je souhaiterais m'occuper d'une parcelle dans le jardin communautaire.\n— Avec plaisir ! Comme il y a une liste d'attente pour les bacs individuels, je vous propose de rejoindre dès samedi l'équipe des bacs collectifs dont les récoltes sont partagées chaque semaine.",
    questionText: "Pourquoi la responsable propose-t-elle les bacs collectifs ?",
    options: [
      "Parce que les bacs individuels sont réservés aux enfants",
      "Parce qu'il y a déjà une liste d'attente pour les bacs individuels",
      "Parce que la saison de jardinage est presque terminée",
      "Parce que les bacs individuels coûtent trop cher",
    ],
    correctIndex: 1,
    explanation: "Il existe une liste d'attente pour les parcelles individuelles.",
  },
  {
    level: "B1",
    audioType: "message_vocal",
    contextNote: "Appel d'une association de tutorat scolaire",
    audioScript:
      "Bonjour ! L'organisme Entraide Jeunesse recherche des bénévoles francophones disponibles deux heures par semaine pour accompagner des élèves du secondaire en français et en mathématiques après la classe.",
    questionText: "Quel engagement horaire est demandé aux bénévoles ?",
    options: [
      "Dix heures chaque week-end",
      "Deux heures par semaine après l'école",
      "Un mois complet pendant l'été",
      "Une heure tous les matins à sept heures",
    ],
    correctIndex: 1,
    explanation: "L'organisme demande deux heures par semaine après la classe.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Programme municipal d'aide à l'achat de vélos électriques",
    audioScript:
      "— Bonjour monsieur, comment obtenir la subvention de la ville pour mon vélo électrique ?\n— Il faut l'acheter dans un commerce situé dans la municipalité et soumettre la facture en ligne dans les quatre-vingt-dix jours suivant l'achat.",
    questionText: "Quelle condition géographique faut-il respecter pour obtenir l'aide ?",
    options: [
      "Faire fabriquer le vélo à l'étranger",
      "Acheter le vélo dans un magasin de la ville",
      "Utiliser le vélo uniquement sur la piste centrale",
      "Prouver qu'on ne possède pas de voiture",
    ],
    correctIndex: 1,
    explanation: "L'achat doit être effectué dans un commerce de la municipalité.",
  },
  // B2 (20..29)
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Interview sur les écoles en plein air au Canada",
    audioScript:
      "Journaliste : Madame Fortin, enseigner en forêt même en plein hiver nuit-il aux apprentissages scolaires classiques ?\nMadame Fortin : Au contraire ! Des études comparatives montrent que les élèves qui passent deux heures par jour à observer la nature développent une meilleure concentration de retour en classe et résolvent mieux les problèmes concrets de géométrie et de sciences.",
    questionText: "Quel effet positif l'enseignante observe-t-elle avec la pédagogie en plein air ?",
    options: [
      "Une diminution du nombre d'heures de français",
      "Une concentration accrue et de meilleurs résultats en sciences et géométrie",
      "La suppression complète des examens de fin d'année",
      "Une baisse du nombre d'enseignants nécessaires",
    ],
    correctIndex: 1,
    explanation: "Les élèves sont plus attentifs en classe et plus performants dans les situations concrètes de sciences et géométrie.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Madame Fortin", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur la protection des bélugas du Saint-Laurent",
    audioScript:
      "Dans l'estuaire du Saint-Laurent, la pollution sonore provoquée par les navires marchands perturbe gravement la communication acoustique des bélugas. Afin de protéger cette population vulnérable, les autorités maritimes testent des couloirs de ralentissement volontaire qui réduisent de près de moitié le bruit sous-marin lors des périodes de mise bas.",
    questionText: "Quelle menace pèse particulièrement sur les bélugas selon le reportage ?",
    options: [
      "Le réchauffement brutal des rivières intérieures",
      "Le bruit sous-marin généré par la navigation commerciale",
      "La disparition totale des oiseaux marins",
      "La construction de ponts dans l'estuaire",
    ],
    correctIndex: 1,
    explanation: "Le bruit des navires marchands perturbe la communication acoustique des bélugas.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la lutte contre le gaspillage alimentaire scolaire",
    audioScript:
      "Animatrice : Monsieur Dupuis, comment votre commission scolaire a-t-elle réduit de quarante pour cent les déchets de cafétéria ?\nMonsieur Dupuis : Nous avons simplement allongé la pause du dîner de quinze minutes et servi les portions à la demande. Souvent, les enfants jetaient leur repas non par manque d'appétit, mais parce qu'ils manquaient de temps pour finir avant la cloche.",
    questionText: "Quelle était la cause principale du gaspillage selon Monsieur Dupuis ?",
    options: [
      "La mauvaise qualité des ingrédients utilisés",
      "Une pause déjeuner trop courte et des portions fixes",
      "L'absence de réfrigérateurs dans les écoles",
      "Le prix trop élevé des repas chauds",
    ],
    correctIndex: 1,
    explanation: "Les élèves manquaient de temps pour finir leur assiette avant la sonnerie.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Monsieur Dupuis", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur les bibliothèques d'objets dans les quartiers",
    audioScript:
      "Emprunter une perceuse, une machine à coudre ou une tente de camping comme on emprunte un roman : tel est le principe des bibliothèques d'outils qui fleurissent au Canada. En mutualisant des objets utilisés seulement quelques heures par an, les habitants réduisent leurs dépenses tout en limitant la production industrielle inutile.",
    questionText: "Quel double objectif remplissent les bibliothèques d'objets ?",
    options: [
      "Faire économiser de l'argent aux ménages et réduire la surproduction",
      "Vendre des outils neufs à prix réduits aux artisans",
      "Remplacer les bibliothèques municipales de livres papier",
      "Former gratuitement les habitants aux métiers du bâtiment",
    ],
    correctIndex: 0,
    explanation: "Elles permettent aux habitants de faire des économies tout en diminuant la production superflue.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur l'intégration des jeunes francophones en milieu minoritaire",
    audioScript:
      "Journaliste : Professeure Paquette, comment éviter l'assimilation linguistique des jeunes francophones hors Québec ?\nProfesseure : Il faut dépasser le cadre strictement scolaire. Si les adolescents ne disposent pas de ligues sportives, de festivals musicaux et de créateurs de contenu numériques en français, la langue finit par être perçue uniquement comme une matière d'examen.",
    questionText: "Que faut-il développer hors de l'école pour garder le français vivant chez les jeunes ?",
    options: [
      "Davantage d'heures de grammaire le samedi matin",
      "Des activités culturelles, sportives et numériques en français",
      "L'interdiction d'utiliser les réseaux sociaux en classe",
      "Des dictionnaires papier obligatoires dans chaque foyer",
    ],
    correctIndex: 1,
    explanation: "Le français doit vivre dans les loisirs, le sport, la musique et le numérique, pas seulement à l'école.",
    speakers: [
      { name: "Journaliste", voice: "Puck" },
      { name: "Professeure Paquette", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Témoignage sur la rénovation écologique d'une maison",
    audioScript:
      "Avant de changer nos fenêtres ou d'installer une thermopompe, nous avons fait réaliser un audit énergétique complet par un conseiller indépendant. Grâce à cette analyse, nous avons découvert que la majorité de la chaleur s'échappait en réalité par le grenier mal isolé, ce qui nous a évité une dépense inutile.",
    questionText: "Quel bénéfice concret l'audit énergétique a-t-il apporté à ce propriétaire ?",
    options: [
      "Il a obtenu un prêt bancaire sans intérêts",
      "Il a ciblé la vraie source de perte thermique et évité des travaux superflus",
      "Il a vendu sa maison deux fois plus cher",
      "Il a installé des panneaux solaires gratuitement",
    ],
    correctIndex: 1,
    explanation: "L'audit a révélé que le grenier était la source principale de perte de chaleur.",
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur l'agriculture urbaine sur les toits",
    audioScript:
      "À Montréal et Toronto, plusieurs centres commerciaux et entrepôts louent désormais leurs vastes toits plats à des fermes maraîchères en serre. Outre la production de tomates et de laitues à deux pas des consommateurs, ces installations récupèrent la chaleur résiduelle des bâtiments inférieurs pour chauffer les cultures en hiver.",
    questionText: "Quelle synergie écologique ces fermes sur les toits exploitent-elles ?",
    options: [
      "Elles utilisent la chaleur dégagée par l'immeuble en dessous pour chauffer les serres",
      "Elles transforment les parkings souterrains en bassins d'aquaculture",
      "Elles suppriment entièrement l'usage de l'eau grâce au brouillard",
      "Elles fonctionnent uniquement avec du carburant biologique",
    ],
    correctIndex: 0,
    explanation: "Elles récupèrent la chaleur résiduelle des bâtiments situés sous les serres.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Débat sur le vieillissement actif et les logements intergénérationnels",
    audioScript:
      "Journaliste : Docteure Mercier, les résidences fermées pour aînés sont-elles la seule réponse au vieillissement démographique ?\nDocteure : Loin de là. Les projets d'habitats partagés réunissant étudiants et personnes âgées réduisent spectaculairemment l'isolement des seniors tout en offrant un logement abordable aux jeunes contre quelques heures de services hebdomadaires.",
    questionText: "Quel avantage mutuel offre le logement intergénérationnel ?",
    options: [
      "Il supprime le besoin de médecins dans les quartiers",
      "Il rompt la solitude des aînés et propose un loyer accessible aux jeunes",
      "Il permet aux universités de vendre leurs résidences actuelles",
      "Il dispense les municipalités de construire des transports publics",
    ],
    correctIndex: 1,
    explanation: "Les aînés sortent de l'isolement et les étudiants bénéficient d'un logement abordable.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Docteure Mercier", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur la gestion des eaux pluviales en ville",
    audioScript:
      "Pour éviter le débordement des égouts lors des orages violents, plusieurs municipalités aménagent des parcs éponges : des espaces verts creusés en cuvette qui retiennent temporairement l'eau de pluie et la laissent s'infiltrer lentement dans la nappe phréatique au lieu de l'envoyer dans les tuyaux.",
    questionText: "À quoi servent les « parcs éponges » aménagés dans les villes ?",
    options: [
      "À stocker de l'eau potable pour les usines",
      "À absorber les pluies intenses pour éviter la saturation des égouts",
      "À créer des patinoires naturelles gratuites en hiver",
      "À remplacer les stations d'épuration municipales",
    ],
    correctIndex: 1,
    explanation: "Ils retiennent et infiltrent les eaux de pluie pour prévenir le débordement des égouts.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la lecture papier versus lecture sur écran",
    audioScript:
      "Journaliste : Professeur Côté, comprend-on moins bien un texte complexe lorsqu'on le lit sur tablette ?\nProfesseur : Sur un article court, l'écart est nul. Mais sur un document argumentatif long, les recherches montrent que le support papier offre des repères spatiaux — l'épaisseur des pages, la position sur la feuille — qui facilitent nettement la mémorisation de la structure logique.",
    questionText: "Pourquoi le papier aide-t-il davantage à retenir un texte long et complexe ?",
    options: [
      "Parce que les caractères imprimés sont toujours plus gros",
      "Parce que le support physique fournit des repères visuels et spatiaux",
      "Parce que les tablettes ne permettent pas de surligner des mots",
      "Parce qu'on lit trois fois plus vite sur papier",
    ],
    correctIndex: 1,
    explanation: "Les repères spatiaux du livre (épaisseur, emplacement) renforcent la mémorisation de la structure.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Professeur Côté", voice: "Fenrir" },
    ],
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Conférence sur l'équité algorithmique dans l'éducation",
    audioScript:
      "Animatrice : Professeure Nadeau, les logiciels de tutorat adaptatif promettent une pédagogie sur mesure pour chaque élève. Quelles réserves formulez-vous ?\nProfesseure : En enfermant un élève dans un parcours calibré uniquement selon ses erreurs passées, on risque de plafonner prématurément ses ambitions. L'apprentissage véritable suppose aussi d'être confronté à l'imprévu et à la confrontation collective des idées en classe.",
    questionText: "Quel risque pédagogique la Professeure Nadeau associe-t-elle aux parcours automatisés ?",
    options: [
      "De réduire le temps de travail quotidien des enseignants",
      "D'enfermer l'élève dans son niveau antérieur sans confrontation collective",
      "De coûter moins cher que l'achat de manuels scolaires imprimés",
      "D'encourager les élèves à lire trop de romans classiques",
    ],
    correctIndex: 1,
    explanation: "Elle redoute un plafonnement des ambitions et la perte du débat collectif en classe.",
    speakers: [
      { name: "Animatrice", voice: "Zephyr" },
      { name: "Professeure Nadeau", voice: "Kore" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Analyse juridique sur la personnalité juridique des fleuves",
    audioScript:
      "À l'instar de précédents néo-zélandais, certaines municipalités et communautés autochtones canadiennes ont reconnu des droits juridiques propres à la rivière Magpie, comme le droit de couler librement et d'être protégée contre la pollution. Ce basculement philosophique fait passer la nature du statut de simple marchandise appropriable à celui de sujet de droit défendu par des gardiens désignés.",
    questionText: "Quelle transformation juridique majeure cette reconnaissance illustre-t-elle ?",
    options: [
      "L'interdiction absolue de naviguer sur les rivières canadiennes",
      "Le passage d'un élément naturel considéré comme bien marchand à un sujet protégé en droit",
      "La privatisation complète des cours d'eau au profit d'entreprises locales",
      "La suppression des ministères de l'environnement provinciaux",
    ],
    correctIndex: 1,
    explanation: "La rivière devient un sujet de droit défendu par des gardiens plutôt qu'une simple ressource marchande.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la mémoire et les archives numériques",
    audioScript:
      "Journaliste : Archiviste Gagnon, nos milliards de photographies et de courriels actuels garantissent-ils une mémoire historique parfaite pour le XXIIe siècle ?\nArchiviste : Paradoxalement, nous risquons un « âge sombre numérique ». Le papier vieux de trois siècles reste parfaitement lisible à l'œil nu, tandis qu'un format de fichier obsolète ou une plateforme fermée rendent des décennies d'archives inaccessibles en quelques années.",
    questionText: "Pourquoi l'archiviste parle-t-il d'un paradoxe de la conservation numérique ?",
    options: [
      "Parce que nous produisons énormément de données sur des supports vite obsolètes",
      "Parce que le papier moderne dure dix fois moins longtemps que les disques durs",
      "Parce que les citoyens refusent de conserver leurs photographies familiales",
      "Parce que la numérisation détruit physiquement les originaux anciens",
    ],
    correctIndex: 0,
    explanation: "La masse énorme d'archives dépend de formats et logiciels fragiles qui deviennent vite illisibles.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Archiviste Gagnon", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Chronique sur la cohésion sociale et les espaces publics",
    audioScript:
      "Lorsque les bibliothèques, les parcs et les places publiques cèdent progressivement le pas aux galeries marchandes privées, la rencontre fortuite avec l'altérité sociale s'efface. Or, la vitalité démocratique ne se nourrit pas uniquement d'échanges entre pairs partageant les mêmes convictions sur Internet, mais de l'apprentissage concret de la coexistence dans des lieux accessibles sans condition d'achat.",
    questionText: "Quel rôle démocratique essentiel jouent les espaces publics gratuits selon l'auteur ?",
    options: [
      "Ils augmentent le chiffre d'affaires des commerces voisins",
      "Ils permettent la rencontre concrète entre citoyens différents sans filtre commercial",
      "Ils remplacent les campagnes électorales télévisées",
      "Ils réduisent les dépenses d'entretien des municipalités",
    ],
    correctIndex: 1,
    explanation: "Ils rendent possible la coexistence directe avec la diversité sociale sans obligation d'achat.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur le désenclavement numérique des zones rurales",
    audioScript:
      "Journaliste : Madame Desrosiers, apporter la fibre optique dans tous les villages règle-t-il automatiquement la fracture numérique ?\nMadame Desrosiers : L'infrastructure matérielle est une condition nécessaire mais largement insuffisante. Sans médiation humaine pour accompagner les personnes âgées ou précaires dans leurs démarches administratives dématérialisées, le tout-en-ligne risque d'aggraver l'exclusion sociale.",
    questionText: "Quelle mise en garde formule l'experte face à la dématérialisation ?",
    options: [
      "La fibre optique est techniquement incompatible avec les climats froids",
      "Sans accompagnement humain, le numérique accentue l'isolement des plus vulnérables",
      "Les personnes âgées préfèrent payer leurs impôts uniquement par téléphone",
      "Les administrations devraient fermer tous leurs portails Internet",
    ],
    correctIndex: 1,
    explanation: "L'accès technique ne suffit pas ; un accompagnement humain reste indispensable pour éviter l'exclusion.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Madame Desrosiers", voice: "Kore" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'effet rebond dans la transition écologique",
    audioScript:
      "Chaque progrès d'efficacité énergétique tend paradoxalement à stimuler la consommation globale plutôt qu'à la réduire : c'est le célèbre paradoxe de Jevons. Ainsi, l'allègement du coût kilométrique d'un véhicule propre incite fréquemment les usagers à parcourir davantage de distance ou à opter pour des gabarits plus imposants, annulant une fraction substantielle des gains environnementaux escomptés.",
    questionText: "Qu'illustre le « paradoxe de Jevons » exposé dans cette conférence ?",
    options: [
      "Le fait que les véhicules électriques soient moins fiables que les voitures anciennes",
      "Le phénomène où une meilleure efficacité entraîne une hausse d'usage qui réduit les économies",
      "La hausse systématique du prix de l'électricité lors des hivers rigoureux",
      "L'impossibilité de recycler les batteries automobiles en fin de vie",
    ],
    correctIndex: 1,
    explanation: "Quand une technologie devient plus efficace et moins coûteuse à l'usage, on l'utilise davantage, annulant une partie du gain.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Débat sur le principe de précaution et l'innovation scientifique",
    audioScript:
      "Animatrice : Professeur Simard, le principe de précaution paralyse-t-il l'audace scientifique ?\nProfesseur : C'est une caricature commode. Bien compris, le principe de précaution n'exige nullement le risque zéro, chimère absurde ; il impose simplement que la charge de l'évaluation rigoureuse précède la mise sur le marché irréversible d'une technologie aux effets potentiellement catastrophiques.",
    questionText: "Comment le Professeur Simard rectifie-t-il l'interprétation courante du principe de précaution ?",
    options: [
      "Il affirme qu'il vise à interdire toute recherche en laboratoire",
      "Il précise qu'il exige une évaluation préalable sérieuse plutôt que l'absence totale de risque",
      "Il soutient qu'il ne s'applique qu'au domaine de l'industrie automobile",
      "Il propose de remplacer la recherche publique par des sondages citoyens",
    ],
    correctIndex: 1,
    explanation: "Il ne vise pas le risque zéro mais une évaluation rigoureuse avant tout déploiement irréversible.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Professeur Simard", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Essai radiophonique sur l'éloge de la lenteur éducative",
    audioScript:
      "À vouloir évaluer l'école à l'aune d'une rentabilité immédiate et mesurable par des tests standardisés, on oublie que les savoirs émancipateurs exigent du tâtonnement, du doute fécond et du temps long. Former un esprit critique ne s'apparente pas à optimiser une chaîne d'assemblage.",
    questionText: "Quelle vision de l'éducation l'auteur critique-t-il dans cet essai ?",
    options: [
      "L'enseignement des langues étrangères dès l'école primaire",
      "Une approche utilitariste obsédée par la performance rapide et mesurable",
      "L'utilisation de manuels d'histoire illustrés en classe",
      "L'encouragement de l'esprit critique chez les adolescents",
    ],
    correctIndex: 1,
    explanation: "Il critique l'application d'une logique productiviste à court terme à la formation intellectuelle.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la philosophie de la réparation face à l'obsolescence",
    audioScript:
      "Journaliste : Philosophe Béliveau, réparer un grille-pain plutôt que d'en racheter un neuf relève-t-il seulement d'un calcul écologique ?\nPhilosophe : C'est aussi un acte de réappropriation culturelle. Un objet scellé et opaque nous réduit au statut de consommateurs passifs dépendants du fabricant ; savoir l'ouvrir et comprendre son mécanisme restaure une forme d'autonomie technique et de respect envers le travail matériel.",
    questionText: "Au-delà de l'écologie, que symbolise l'acte de réparer selon le philosophe ?",
    options: [
      "Une perte de temps coûteuse pour les ménages actifs",
      "La reconquête d'une autonomie face aux objets devenus opaques",
      "Une nostalgie stérile des sociétés préindustrielles",
      "Le refus de tout progrès électronique moderne",
    ],
    correctIndex: 1,
    explanation: "Réparer redonne au citoyen compréhension et autonomie face à des objets volontairement scellés.",
    speakers: [
      { name: "Journaliste", voice: "Puck" },
      { name: "Philosophe Béliveau", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur la résilience des écosystèmes forestiers boréaux",
    audioScript:
      "Contrairement à une idée répandue, une forêt gérée exclusivement en monoculture de conifères à croissance rapide constitue un milieu écologiquement fragile face aux insectes ravageurs et aux mégafeux. La diversification avec des essences feuillues agit comme un coupe-feu naturel et ralentit la propagation des épidémies parasitaires.",
    questionText: "Pourquoi les forestiers recommandent-ils de mélanger feuillus et conifères ?",
    options: [
      "Parce que les feuillus poussent trois fois plus vite dans le Grand Nord",
      "Parce que la diversité des espèces freine les incendies et les maladies",
      "Parce que le bois de conifère n'a plus aucune valeur commerciale",
      "Parce que les insectes ravageurs préfèrent uniquement les essences mixtes",
    ],
    correctIndex: 1,
    explanation: "La diversité d'essences joue un rôle de coupe-feu naturel et limite les épidémies parasitaires.",
  },
];

// ============================================================================
// SÉRIE 30 : MÉDIAS, CULTURE, SCIENCES & DÉBATS (SPÉCIAL NCLC 9-10+) (39 questions)
// ============================================================================
const SERIES_30_ITEMS: RawCOItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "À l'accueil d'un musée d'art contemporain",
    audioScript:
      "— Bonjour madame, à quelle heure ferme l'exposition de sculpture ?\n— À dix-huit heures en semaine, monsieur, et à vingt et une heures le jeudi soir.",
    questionText: "Quel jour l'exposition reste-t-elle ouverte jusqu'à 21 heures ?",
    options: [
      "Le lundi",
      "Le mercredi",
      "Le jeudi",
      "Le dimanche",
    ],
    correctIndex: 2,
    explanation: "La préposée indique que l'exposition ferme à 21 heures le jeudi soir.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message vocal d'une librairie",
    audioScript:
      "Bonjour monsieur Bernard, ici la librairie des Arts. Le livre d'histoire que vous avez commandé la semaine dernière vient d'arriver. Vous pouvez passer le chercher dès aujourd'hui.",
    questionText: "Pourquoi la librairie appelle-t-elle monsieur Bernard ?",
    options: [
      "Pour annuler sa commande",
      "Pour l'informer que son livre est disponible",
      "Pour l'inviter à une séance de dédicaces",
      "Pour lui demander son adresse postale",
    ],
    correctIndex: 1,
    explanation: "Son livre commandé vient d'arriver et il peut venir le chercher.",
  },
  {
    level: "A1",
    audioType: "annonce_publique",
    contextNote: "Annonce avant un spectacle de théâtre",
    audioScript:
      "Mesdames et messieurs, le spectacle va commencer dans trois minutes. Veuillez éteindre la sonnerie de vos téléphones portables. Les photographies sont interdites pendant la représentation.",
    questionText: "Que demande-t-on au public avant le début de la pièce ?",
    options: [
      "De changer de place dans la salle",
      "De couper le son des téléphones et de ne pas prendre de photos",
      "D'acheter le programme à la sortie",
      "De garder son manteau sur les genoux",
    ],
    correctIndex: 1,
    explanation: "Il faut couper la sonnerie des téléphones et s'abstenir de photographier.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Réservation au restaurant avant un concert",
    audioScript:
      "— Bonjour, je voudrais réserver une table pour quatre personnes samedi soir à vingt heures.\n— Très bien monsieur. À quel nom, s'il vous plaît ?\n— Au nom de Thomas Mercier.",
    questionText: "Pour combien de personnes la table est-elle réservée ?",
    options: [
      "Deux personnes",
      "Trois personnes",
      "Quatre personnes",
      "Six personnes",
    ],
    correctIndex: 2,
    explanation: "Il réserve une table pour quatre personnes samedi soir.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message d'une amie pour un festival",
    audioScript:
      "Coucou Élodie, c'est Sarah ! J'ai pris deux billets gratuits pour le concert de jazz en plein air sur la place des Festivals demain soir. Retrouvons-nous à dix-neuf heures près de la fontaine.",
    questionText: "Où Sarah propose-t-elle de retrouver Élodie ?",
    options: [
      "À la station de métro",
      "Près de la fontaine",
      "Devant le cinéma",
      "Au café du coin",
    ],
    correctIndex: 1,
    explanation: "Sarah propose de se retrouver à 19h près de la fontaine.",
    speakers: [{ name: "Sarah", voice: "Kore" }],
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Location d'un audioguide au musée",
    audioScript:
      "— Excusez-moi madame, l'audioguide existe-t-il en français ?\n— Oui monsieur, il est disponible en français, en anglais et en espagnol au comptoir juste derrière vous.",
    questionText: "Où l'homme peut-il obtenir un audioguide en français ?",
    options: [
      "À l'extérieur du musée",
      "Au comptoir juste derrière lui",
      "Au troisième étage",
      "À la boutique de souvenirs",
    ],
    correctIndex: 1,
    explanation: "Il est disponible au comptoir situé juste derrière lui.",
  },
  // A2 (7..12)
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce d'un planétarium",
    audioScript:
      "Attention chers visiteurs, la projection sur les aurores boréales prévue à quinze heures dans le dôme principal est complétée. Une séance supplémentaire aura lieu à seize heures trente.",
    questionText: "À quelle heure aura lieu la séance supplémentaire ?",
    options: [
      "À 15h30",
      "À 16h00",
      "À 16h30",
      "À 17h30",
    ],
    correctIndex: 2,
    explanation: "La séance supplémentaire est annoncée pour 16h30.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Discussion entre amis sur un film récent",
    audioScript:
      "— Tu as vu le nouveau film documentaire sur les forêts canadiennes ?\n— Oui, les images filmées par drone sont magnifiques, mais j'ai trouvé la musique un peu trop forte par moments.",
    questionText: "Quel petit défaut l'ami relève-t-il à propos du film ?",
    options: [
      "Le film était beaucoup trop long",
      "La qualité d'image était mauvaise",
      "La musique était parfois trop forte",
      "Les acteurs parlaient trop vite",
    ],
    correctIndex: 2,
    explanation: "Il apprécie les images mais trouve la musique parfois trop forte.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Message de la médiathèque pour un club de lecture",
    audioScript:
      "Bonjour ! Nous rappelons aux membres du club de lecture que la rencontre mensuelle aura lieu mardi prochain à dix-huit heures trente dans la salle verre du deuxième étage. Nous parlerons du dernier roman de Kim Thúy.",
    questionText: "Quel est le sujet de la rencontre de mardi prochain ?",
    options: [
      "La projection d'un film documentaire",
      "La discussion autour d'un roman",
      "Un atelier d'écriture poétique",
      "La vente de livres d'occasion",
    ],
    correctIndex: 1,
    explanation: "Le club de lecture discutera du dernier roman de Kim Thúy.",
  },
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce lors d'un festival d'été",
    audioScript:
      "Chers festivaliers, en raison d'un risque d'orage entre vingt heures et vingt et une heures, les concerts de la scène extérieure sont transférés sous le grand chapiteau couvert.",
    questionText: "Pourquoi les concerts changent-ils d'endroit ?",
    options: [
      "Parce que la scène extérieure est en panne",
      "À cause d'une prévision d'orage",
      "Parce qu'il y a trop peu de spectateurs",
      "Pour permettre un feu d'artifice",
    ],
    correctIndex: 1,
    explanation: "Le transfert sous le chapiteau est dû à un risque d'orage.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Achat d'un billet de théâtre à tarif réduit",
    audioScript:
      "— Bonjour madame, avez-vous encore des billets à tarif réduit pour les moins de trente ans ?\n— Oui, il en reste au balcon pour demain soir, sur présentation d'une pièce d'identité à l'entrée.",
    questionText: "Que devra montrer l'acheteur à l'entrée demain soir ?",
    options: [
      "Une carte étudiante uniquement",
      "Une pièce d'identité prouvant son âge",
      "Un justificatif de domicile",
      "La carte bancaire utilisée pour l'achat",
    ],
    correctIndex: 1,
    explanation: "Le tarif moins de 30 ans exige une pièce d'identité à l'entrée.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Information d'un atelier photo",
    audioScript:
      "Salut Pierre, c'est Claire de l'atelier photo ! Pense à vider ta carte mémoire avant notre sortie de samedi matin au Vieux-Port, nous allons prendre beaucoup de clichés en extérieur.",
    questionText: "Que conseille Claire à Pierre avant samedi ?",
    options: [
      "D'acheter un nouvel objectif",
      "De libérer de l'espace sur sa carte mémoire",
      "D'imprimer ses photos de la semaine dernière",
      "D'apporter son ordinateur au studio",
    ],
    correctIndex: 1,
    explanation: "Elle lui recommande de vider sa carte mémoire pour la sortie photo.",
    speakers: [{ name: "Claire", voice: "Kore" }],
  },
  // B1 (13..19)
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Visite guidée sur le patrimoine architectural",
    audioScript:
      "Visiteur : Bonjour madame, cette ancienne usine textile a-t-elle été entièrement démolie avant de construire les logements ?\nGuide : Non, la municipalité a exigé de conserver la façade en brique rouge et la cheminée centrale afin de préserver la mémoire ouvrière du quartier tout en intégrant des appartements modernes à l'intérieur.",
    questionText: "Comment le bâtiment ancien a-t-il été transformé ?",
    options: [
      "Il a été rasé pour construire un centre commercial",
      "Sa façade historique a été gardée pour y aménager des logements",
      "Il sert désormais de musée gratuit de la mode",
      "Il est resté fermé au public pour des raisons de sécurité",
    ],
    correctIndex: 1,
    explanation: "La façade et la cheminée ont été conservées tout en intégrant des logements modernes.",
    speakers: [
      { name: "Visiteur", voice: "Fenrir" },
      { name: "Guide", voice: "Kore" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Chronique sur le succès des balados scientifiques",
    audioScript:
      "De plus en plus de chercheurs francophones lancent leurs propres balados de vingt minutes pour expliquer l'actualité de leurs laboratoires sans jargon inaccessible. Le format audio séduit particulièrement les auditeurs dans les transports quotidiens qui souhaitent s'informer tout en gardant les yeux libres.",
    questionText: "Pourquoi les balados scientifiques rencontrent-ils un tel succès ?",
    options: [
      "Parce qu'ils remplacent les cours universitaires obligatoires",
      "Parce qu'ils sont accessibles sans jargon et faciles à écouter en déplacement",
      "Parce qu'ils durent plus de trois heures chacun",
      "Parce qu'ils sont exclusivement réservés aux médecins",
    ],
    correctIndex: 1,
    explanation: "Ils vulgarisent la science sans jargon et s'écoutent facilement dans les transports.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Échange à propos d'une exposition interactive",
    audioScript:
      "Antoine : Tu as aimé l'exposition sur les océans ?\nJulie : Beaucoup ! Surtout les casques de réalité virtuelle qui te plongent au fond de l'estuaire avec les baleines. Par contre, il vaut mieux réserver son créneau en ligne pour éviter quarante minutes de file.",
    questionText: "Quel conseil pratique Julie donne-t-elle à Antoine ?",
    options: [
      "D'apporter son propre casque audio",
      "De réserver son horaire sur Internet avant de venir",
      "De visiter l'exposition uniquement le lundi matin",
      "D'éviter la salle de réalité virtuelle",
    ],
    correctIndex: 1,
    explanation: "Elle conseille de réserver un créneau en ligne pour éviter l'attente.",
    speakers: [
      { name: "Antoine", voice: "Puck" },
      { name: "Julie", voice: "Kore" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Reportage sur les cinémas indépendants de quartier",
    audioScript:
      "Pour attirer un public plus jeune face aux plateformes de diffusion à domicile, les petites salles de cinéma indépendantes multiplient les projections suivies d'un débat avec le réalisateur ou un critique. La dimension événementielle et collective redonne envie de sortir voir un film ensemble.",
    questionText: "Comment les cinémas indépendants se démarquent-ils du streaming à la maison ?",
    options: [
      "En baissant le prix du pop-corn à un dollar",
      "En proposant des rencontres et débats après les films",
      "En diffusant exclusivement des films muets en noir et blanc",
      "En interdisant la vente de billets à l'avance",
    ],
    correctIndex: 1,
    explanation: "Ils organisent des débats avec des réalisateurs ou critiques pour créer un moment collectif.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Demande d'accès aux archives numériques d'un journal",
    audioScript:
      "— Bonjour monsieur, comment consulter les articles publiés il y a trente ans dans votre quotidien ?\n— Nos archives complètes depuis 1950 sont numérisées et consultables gratuitement depuis les postes informatiques de toutes les bibliothèques publiques de la province.",
    questionText: "Où peut-on lire gratuitement les anciens numéros de ce journal ?",
    options: [
      "Uniquement au siège social du journal",
      "Sur les ordinateurs des bibliothèques publiques",
      "Dans les bureaux de poste régionaux",
      "En achetant la version papier hebdomadaire",
    ],
    correctIndex: 1,
    explanation: "Elles sont accessibles gratuitement depuis les postes des bibliothèques publiques.",
  },
  {
    level: "B1",
    audioType: "message_vocal",
    contextNote: "Information sur un concours d'écriture francophone",
    audioScript:
      "Bonjour ! L'Alliance des Écrivains Francophones lance son concours annuel de nouvelles courtes sur le thème des voyages d'hiver. Le texte ne doit pas dépasser mille cinq cents mots et être soumis anonymement avant le trente novembre.",
    questionText: "Quelle règle formelle les participants doivent-ils respecter ?",
    options: [
      "Rédiger un roman de trois cents pages",
      "Limiter la nouvelle à 1500 mots et envoyer sans mentionner son nom dans le texte",
      "Envoyer trois exemplaires reliés par la poste",
      "Être déjà publié dans une maison d'édition",
    ],
    correctIndex: 1,
    explanation: "La nouvelle doit faire au maximum 1500 mots et être soumise anonymement.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Débat amical sur les livres audio",
    audioScript:
      "— Moi, depuis que j'écoute des romans lus par des comédiens en cuisinant ou en marchant, je lis trois fois plus qu'avant !\n— C'est vrai que c'est pratique, mais pour la poésie ou la philosophie, j'ai besoin de voir la page écrite et de relire les phrases à mon rythme.",
    questionText: "Dans quel cas le deuxième intervenant préfère-t-il le texte écrit ?",
    options: [
      "Pour les romans policiers simples",
      "Pour la poésie et la philosophie",
      "Pour écouter les journaux radio",
      "Uniquement lors des trajets en train",
    ],
    correctIndex: 1,
    explanation: "Il préfère voir la page écrite pour la poésie et la philosophie afin de relire à son rythme.",
  },
  // B2 (20..29)
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la découvrabilité des œuvres francophones en ligne",
    audioScript:
      "Journaliste : Madame Charbonneau, la qualité d'un film ou d'une chanson suffit-elle à se faire connaître sur les grandes plateformes internationales ?\nMadame Charbonneau : Hélas non. Sans régulation imposant la mise en avant des créations locales sur les écrans d'accueil, les algorithmes favorisent automatiquement les productions anglophones déjà dotées de budgets publicitaires colossaux.",
    questionText: "Quel problème menace la culture francophone sur les plateformes selon l'experte ?",
    options: [
      "Le manque d'artistes francophones produisant des œuvres",
      "La faible visibilité algorithmique face aux productions anglophones à gros budget",
      "La qualité sonore insuffisante des studios européens et canadiens",
      "Le refus du public de regarder des films sous-titrés",
    ],
    correctIndex: 1,
    explanation: "Les algorithmes mettent en avant les œuvres anglophones très financées au détriment de la découvrabilité locale.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Madame Charbonneau", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur l'archéologie urbaine au Canada",
    audioScript:
      "Lors de la réfection des conduites d'eau sous les rues historiques de Québec et de Montréal, des équipes d'archéologues interviennent systématiquement avant le coulage du béton. Ces fouilles préventives ont révélé des fondations coloniales et des poteries autochtones vieilles de plusieurs siècles qui enrichissent considérablement les collections des musées civiques.",
    questionText: "À quelle occasion ces vestiges anciens sont-ils régulièrement découverts ?",
    options: [
      "Pendant les travaux de voirie et de canalisations souterraines",
      "Lors de la construction d'aéroports en périphérie",
      "À la suite de tremblements de terre hivernaux",
      "Dans les greniers des anciennes écoles primaires",
    ],
    correctIndex: 0,
    explanation: "Les fouilles préventives ont lieu pendant les travaux de réfection des rues et conduites d'eau.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la vulgarisation du journalisme scientifique",
    audioScript:
      "Animatrice : Monsieur Lapointe, pourquoi le public perd-il parfois confiance dans les annonces médicales publiées dans la presse ?\nMonsieur Lapointe : Parce que certains médias transforment une étude préliminaire réalisée sur trente souris en titre sensationnaliste annonçant un remède miracle. Il est impératif de préciser le degré de certitude et les limites méthodologiques de chaque publication.",
    questionText: "Quelle pratique journalistique Monsieur Lapointe dénonce-t-il ?",
    options: [
      "L'absence totale de rubrique santé dans les journaux",
      "L'exagération d'études préliminaires sans mentionner leurs limites",
      "La publication d'articles trop longs pour être lus en ligne",
      "L'interview exclusive de médecins hospitaliers",
    ],
    correctIndex: 1,
    explanation: "Il critique les titres sensationnalistes sur des études préliminaires sans préciser leurs limites.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Monsieur Lapointe", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur la restauration numérique du cinéma d'archives",
    audioScript:
      "Les vieilles bobines de films des années cinquante se dégradent irréversiblement dans les entrepôts sous l'effet de l'humidité. Un vaste chantier de numérisation image par image permet aujourd'hui non seulement de sauver ces témoignages visuels rares, mais aussi de les diffuser gratuitement en haute définition dans les écoles et cinémathèques.",
    questionText: "Quel double intérêt présente la numérisation des anciens films ?",
    options: [
      "Éviter leur destruction physique et permettre une large diffusion éducative",
      "Vendre les bobines originales aux enchères privées",
      "Remplacer les acteurs anciens par des images de synthèse",
      "Réduire le nombre de cinémathèques publiques nécessaires",
    ],
    correctIndex: 0,
    explanation: "Elle sauve des œuvres menacées de dégradation et permet de les diffuser largement.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la presse locale face à la concentration des médias",
    audioScript:
      "Journaliste : Docteure Roy, que perd une ville moyenne lorsque son journal local disparaît ?\nDocteure Roy : On constate presque immédiatement une baisse de la participation aux élections municipales et un contrôle citoyen affaibli sur les dépenses publiques locales. Sans journalistes présents aux conseils municipaux, les décisions passent inaperçues.",
    questionText: "Quelles conséquences entraîne la disparition d'un média local selon la chercheuse ?",
    options: [
      "Une baisse de l'engagement civique et de la transparence municipale",
      "Une hausse des abonnements aux quotidiens internationaux",
      "Une augmentation du nombre de candidats aux élections locales",
      "Une baisse immédiate des impôts fonciers dans la ville",
    ],
    correctIndex: 0,
    explanation: "La participation électorale locale baisse et les décisions municipales sont moins surveillées.",
    speakers: [
      { name: "Journaliste", voice: "Puck" },
      { name: "Docteure Roy", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Avis d'un lecteur sur les bibliothèques numériques gratuites",
    audioScript:
      "J'emprunte désormais presque tous mes romans numériques via l'application de ma bibliothèque municipale. Le seul bémol, c'est que pour les nouveautés très populaires, il faut parfois patienter trois semaines sur la liste d'attente numérique comme pour un livre papier.",
    questionText: "Quelle limite ce lecteur observe-t-il sur le prêt de livres numériques ?",
    options: [
      "Le service est payant à chaque téléchargement",
      "Les livres les plus demandés imposent un délai d'attente",
      "Les fichiers disparaissent au bout d'une seule heure",
      "Le catalogue ne contient aucun roman récent",
    ],
    correctIndex: 1,
    explanation: "Les titres populaires nécessitent d'attendre son tour sur une liste de réservation.",
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur l'art public dans les stations de métro",
    audioScript:
      "Conçu dès les années soixante comme un véritable musée souterrain, le métro de Montréal confie à des artistes plasticiens l'architecture de chaque nouvelle station. Verrières colorées, bas-reliefs et sculptures rendent l'art accessible quotidiennement à des centaines de milliers de voyageurs qui ne fréquentent pas nécessairement les galeries.",
    questionText: "Quelle est l'originalité culturelle soulignée à propos de ce métro ?",
    options: [
      "Chaque station accueille des œuvres d'art intégrées accessibles à tous",
      "Les voyageurs peuvent acheter des tableaux sur les quais",
      "Le billet de métro donne accès gratuitement aux musées nationaux",
      "Les stations changent de décor artistique chaque mois",
    ],
    correctIndex: 0,
    explanation: "L'architecture intègre des œuvres uniques rendant l'art accessible au quotidien à tous les usagers.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la traduction littéraire et les nuances culturelles",
    audioScript:
      "Journaliste : Madame Pelletier, les traducteurs automatiques menacent-ils la traduction des romans ?\nMadame Pelletier : Ils dégrossissent très bien un mode d'emploi technique, mais devant un dialogue plein d'ironie, de rythme oral et de sous-entendus culturels, la machine aplatit le style. Traduire un roman, c'est réinventer une musique propre à l'auteur dans une autre langue.",
    questionText: "Pourquoi la traduction littéraire résiste-t-elle à l'automatisation selon l'experte ?",
    options: [
      "Parce que les romans contiennent trop de termes techniques rares",
      "Parce que le style, l'ironie et les nuances culturelles exigent une création humaine",
      "Parce que les logiciels ne savent pas lire les guillemets français",
      "Parce que les maisons d'édition refusent l'informatique",
    ],
    correctIndex: 1,
    explanation: "La machine aplatit l'ironie, le rythme et les sous-entendus qui relèvent d'une recréation stylistique.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Madame Pelletier", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur les sciences participatives et l'observation des oiseaux",
    audioScript:
      "Chaque hiver, des milliers de citoyens canadiens recensent pendant une heure les oiseaux venus à leur mangeoire et transmettent leurs photos aux biologistes universitaires. Cette mobilisation bénévole fournit des données irremplaçables sur la modification des routes migratoires due au réchauffement climatique.",
    questionText: "Comment les citoyens contribuent-ils concrètement à la recherche ornithologique ?",
    options: [
      "En finançant des expéditions aériennes dans l'Arctique",
      "En comptant et signalant les oiseaux observés autour de chez eux",
      "En capturant les espèces rares pour les placer en réserve",
      "En construisant des laboratoires dans les parcs nationaux",
    ],
    correctIndex: 1,
    explanation: "Ils recensent les oiseaux observés chez eux et envoient leurs observations aux chercheurs.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur l'éducation aux médias à l'école",
    audioScript:
      "Journaliste : Monsieur Savard, les adolescents savent-ils naturellement vérifier une rumeur virale en ligne ?\nMonsieur Savard : Être né avec un téléphone intelligent ne confère aucun sens critique spontané. C'est pourquoi nos ateliers apprennent aux élèves la lecture latérale : remonter à la source première et recouper l'auteur avant de partager une image.",
    questionText: "En quoi consiste la « lecture latérale » enseignée aux élèves ?",
    options: [
      "Lire deux romans différents en même temps",
      "Vérifier l'auteur et croiser la source d'une information avant de la relayer",
      "Parcourir uniquement les titres des journaux imprimés",
      "Désactiver les images sur les navigateurs web",
    ],
    correctIndex: 1,
    explanation: "Il s'agit d'identifier la source originale et de recouper les auteurs avant de partager.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Savard", voice: "Fenrir" },
    ],
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Débat sur la crise de la reproductibilité dans les revues scientifiques",
    audioScript:
      "Animatrice : Docteur Arsenault, pourquoi tant d'études publiées peinent-elles à être confirmées par d'autres laboratoires ?\nDocteur : Le système d'évaluation académique incite à publier vite des résultats spectaculaires et positifs, tandis que les expériences montrant qu'une hypothèse échoue restent dans les tiroirs. Rendre publics les protocoles à l'avance et valoriser les résultats négatifs assainirait considérablement la science.",
    questionText: "Quelle réforme le Docteur Arsenault juge-t-il indispensable pour fiabiliser la recherche ?",
    options: [
      "Réduire le nombre de doctorants admis en faculté de sciences",
      "Publier les protocoles en amont et diffuser aussi les expériences infructueuses",
      "Interdire aux laboratoires privés de consulter les revues publiques",
      "Exiger que chaque chercheur publie au moins vingt articles par an",
    ],
    correctIndex: 1,
    explanation: "Publier les protocoles avant l'expérience et diffuser les résultats négatifs évite les biais de publication.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Docteur Arsenault", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'éthique du patrimoine muséal et les restitutions",
    audioScript:
      "Longtemps conçus comme des sanctuaires universels détachés de leur contexte d'acquisition, les grands musées occidentaux réinterrogent aujourd'hui la provenance de leurs collections coloniales. La restitution de certains objets rituels ne signifie pas un appauvrissement culturel, mais l'avènement d'une coopération scientifique fondée sur le consentement et le partage équitable des savoirs.",
    questionText: "Comment l'intervenant envisage-t-il le mouvement actuel de restitution muséale ?",
    options: [
      "Comme une menace pour l'existence même des musées publics",
      "Comme l'opportunité d'une relation scientifique plus éthique et coopérative",
      "Comme une mesure purement financière destinée à réduire les frais d'assurance",
      "Comme un phénomène limité aux œuvres d'art contemporaines",
    ],
    correctIndex: 1,
    explanation: "Il y voit une coopération éthique fondée sur le consentement plutôt qu'un appauvrissement.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur les droits d'auteur face aux intelligences artificielles génératives",
    audioScript:
      "Journaliste : Maître Bouchard, entraîner des modèles génératifs sur des millions de livres protégés relève-t-il d'une simple lecture statistique ?\nMaître Bouchard : Assimiler l'extraction commerciale massive d'œuvres à une lecture humaine relève d'un tour de passe-passe juridique. Dès lors qu'un système concurrence directement les créateurs dont il a ingéré le style sans autorisation ni rémunération, le droit d'auteur doit exiger transparence et licence équitable.",
    questionText: "Quelle position juridique Maître Bouchard défend-il sur l'entraînement des IA ?",
    options: [
      "Les œuvres publiées sur Internet devraient toutes appartenir gratuitement aux éditeurs de logiciels",
      "L'exploitation commerciale d'œuvres protégées requiert transparence et rémunération des auteurs",
      "Le droit d'auteur ne s'applique plus dès qu'un texte est lu par un ordinateur",
      "Il faut interdire aux écrivains de publier leurs livres au format numérique",
    ],
    correctIndex: 1,
    explanation: "Il refuse d'assimiler cette extraction commerciale à une simple lecture et exige licence et rémunération.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Maître Bouchard", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Analyse littéraire sur l'autofiction contemporaine",
    audioScript:
      "La vogue persistante de l'autofiction repose sur un pacte de lecture volontairement ambigu : l'écrivain revendique l'authenticité bouleversante du témoignage vécu pour captiver le lecteur, tout en invoquant la liberté souveraine du romancier dès qu'on lui demande des comptes sur l'exactitude factuelle de ses portraits familiaux.",
    questionText: "Quelle ambiguïté caractérise l'autofiction selon le critique ?",
    options: [
      "Elle mélange les genres policier et historique sans prévenir le lecteur",
      "Elle joue simultanément sur la vérité intime et la protection de la fiction",
      "Elle est toujours écrite anonymement sous un pseudonyme collectif",
      "Elle interdit toute description psychologique des personnages",
    ],
    correctIndex: 1,
    explanation: "L'auteur revendique la sincérité du vécu tout en s'abritant derrière la licence fictionnelle.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur les géopolitiques de l'Arctique et la recherche polaire",
    audioScript:
      "Journaliste : Professeur Tremblay, la fonte estivale de la banquise facilite-t-elle au moins le travail des océanographes ?\nProfesseur : Paradoxalement, l'ouverture de nouvelles routes maritimes attise les rivalités stratégiques entre puissances riveraines, compliquant l'échange libre de relevés climatiques pourtant essentiels pour modéliser la hausse mondiale du niveau des mers.",
    questionText: "Quel obstacle inattendu freine la science climatique dans l'Arctique ?",
    options: [
      "Les tensions géopolitiques qui limitent le partage libre des données",
      "La disparition complète des navires brise-glaces scientifiques",
      "Le manque d'intérêt des universités pour le niveau des océans",
      "L'épaisseur croissante des glaces en plein mois de juillet",
    ],
    correctIndex: 0,
    explanation: "Les rivalités souverainistes autour des nouvelles routes maritimes entravent la coopération scientifique.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Professeur Tremblay", voice: "Fenrir" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'illusion de la transparence totale en démocratie",
    audioScript:
      "Confondre l'exigence légitime de reddition de comptes avec l'injonction à une transparence permanente en temps réel transforme la délibération politique en spectacle permanent. Toute négociation constructive requiert des espaces de confidentialité provisoire où les acteurs peuvent faire évoluer leurs positions initiales sans être immédiatement cloués au pilori sur les réseaux sociaux.",
    questionText: "Pourquoi l'orateur défend-il une part de confidentialité dans les négociations publiques ?",
    options: [
      "Pour cacher définitivement aux citoyens le contenu des lois adoptées",
      "Pour permettre le compromis et l'évolution sincère des positions avant la décision publique",
      "Pour supprimer les débats parlementaires télévisés",
      "Pour éviter que les journalistes ne posent des questions lors des élections",
    ],
    correctIndex: 1,
    explanation: "La confidentialité temporaire permet aux acteurs d'évoluer et de négocier sans pression médiatique immédiate.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Entretien sur l'éthique de l'édition génomique",
    audioScript:
      "Animatrice : Bioéthicienne Gagnon, où se situe la frontière morale entre soigner une maladie héréditaire grave et modifier le patrimoine génétique humain ?\nBioéthicienne : Corriger une mutation somatique chez un patient malade prolonge la tradition thérapeutique de la médecine. En revanche, modifier la lignée germinale transmissible à la descendance engage irréversiblement l'espèce humaine sans le consentement de ceux qui naîtront de ces choix techniques.",
    questionText: "Quel argument éthique oppose la bioéthicienne aux modifications génétiques héréditaires ?",
    options: [
      "Elles sont techniquement trop lentes à réaliser en laboratoire",
      "Elles engagent irréversiblement les générations futures sans leur accord",
      "Elles coûtent moins cher que les traitements hospitaliers classiques",
      "Elles ne peuvent jamais être détectées lors des analyses sanguines",
    ],
    correctIndex: 1,
    explanation: "Modifier la lignée germinale transforme irréversiblement la descendance sans consentement possible.",
    speakers: [
      { name: "Animatrice", voice: "Zephyr" },
      { name: "Bioéthicienne Gagnon", voice: "Kore" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Essai critique sur la muséification des centres-villes historiques",
    audioScript:
      "À force de figer les quartiers patrimoniaux sous verre comme des décors de carte postale destinés exclusivement au tourisme saisonnier, on en chasse les artisans, les écoles et les résidents ordinaires. Un patrimoine véritablement vivant n'est pas un mausolée aseptisé, mais un tissu urbain qui accepte de se transformer tout en dialoguant avec sa mémoire.",
    questionText: "Contre quelle dérive urbaine l'auteur met-il en garde dans cet extrait ?",
    options: [
      "La construction de bâtiments trop modernes dans les zones industrielles",
      "La transformation des quartiers anciens en décors touristiques vidés de leurs habitants",
      "L'augmentation du nombre d'écoles publiques dans les centres-villes",
      "La conservation des façades anciennes sur les grandes avenues",
    ],
    correctIndex: 1,
    explanation: "Il dénonce une conservation figée qui chasse la vie quotidienne et les habitants au profit du seul tourisme.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Débat sur l'esthétique du silence dans les œuvres contemporaines",
    audioScript:
      "Journaliste : Compositeur Lavoie, pourquoi accordez-vous autant d'importance aux longs intervalles de silence dans vos partitions orchestrales ?\nCompositeur : Dans une société saturée de flux sonores continus dans chaque commerce et chaque écouteur, le silence n'est jamais une absence vide ; c'est la toile de fond acoustique indispensable pour que la moindre note retrouve son relief et sa gravité émotionnelle.",
    questionText: "Comment le compositeur définit-il le rôle du silence dans sa musique ?",
    options: [
      "Comme une pause technique destinée aux musiciens",
      "Comme une condition active donnant relief et profondeur aux sons",
      "Comme une critique de l'enseignement musical dans les conservatoires",
      "Comme une manière de raccourcir la durée totale des concerts",
    ],
    correctIndex: 1,
    explanation: "Le silence est une toile active qui redonne intensité et relief à chaque note jouée.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Compositeur Lavoie", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur la responsabilité intellectuelle à l'ère de la synthèse automatique",
    audioScript:
      "Déléguer la rédaction d'une synthèse ou d'un essai à un modèle probabiliste ne menace pas tant la maîtrise orthographique que l'effort même d'articulation de la pensée. On ne découvre souvent ce que l'on pense véritablement qu'en se heurtant à la résistance des mots choisis par soi-même pour formuler une idée complexe.",
    questionText: "Selon le conférencier, que perd-on si l'on cesse de rédiger ses propres textes ?",
    options: [
      "La capacité de lire rapidement les journaux quotidiens",
      "L'exercice intellectuel par lequel la pensée se précise en s'écrivant",
      "L'accès aux bibliothèques universitaires numériques",
      "La connaissance des règles de ponctuation élémentaires",
    ],
    correctIndex: 1,
    explanation: "L'effort d'écriture est le creuset même où la pensée se construit et se clarifie.",
  },
];

// ============================================================================
// SÉRIE 31 : IMMIGRATION, FRANCOPHONIE & QUOTIDIEN CANADIEN (39 questions)
// ============================================================================
const SERIES_31_ITEMS: RawCOItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Au comptoir de location de voitures à l'aéroport",
    audioScript:
      "— Bonjour monsieur, j'ai réservé une petite voiture pour trois jours au nom de Karim Mansour.\n— Bienvenue ! Avez-vous votre permis de conduire et votre carte de crédit, s'il vous plaît ?",
    questionText: "Pour combien de jours Karim loue-t-il la voiture ?",
    options: [
      "Deux jours",
      "Trois jours",
      "Cinq jours",
      "Une semaine",
    ],
    correctIndex: 1,
    explanation: "Karim précise qu'il a réservé une voiture pour trois jours.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message d'un hôtel à Québec",
    audioScript:
      "Bonjour madame Petit, ici l'Hôtel du Fleuve. Votre chambre est prête dès maintenant, avec vue sur le jardin. Le petit-déjeuner est servi demain entre sept heures et dix heures.",
    questionText: "Jusqu'à quelle heure le petit-déjeuner est-il servi ?",
    options: [
      "Jusqu'à 9h00",
      "Jusqu'à 9h30",
      "Jusqu'à 10h00",
      "Jusqu'à 11h00",
    ],
    correctIndex: 2,
    explanation: "Le petit-déjeuner est servi entre 7h00 et 10h00.",
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "Dans un magasin de vêtements d'hiver",
    audioScript:
      "— Bonjour madame, ces gants sont-ils imperméables pour la neige ?\n— Oui monsieur, ils sont doublés en laine et résistent jusqu'à moins vingt degrés.",
    questionText: "Que demande le client à la vendeuse ?",
    options: [
      "Le prix des bottes d'hiver",
      "Si les gants protègent de la neige",
      "L'heure de fermeture du magasin",
      "S'il existe des gants en taille enfant",
    ],
    correctIndex: 1,
    explanation: "Il demande si les gants sont imperméables pour la neige.",
  },
  {
    level: "A1",
    audioType: "annonce_publique",
    contextNote: "Annonce dans un ferry traversant le fleuve Saint-Laurent",
    audioScript:
      "Attention chers passagers, la traversée vers Lévis durera environ douze minutes. Pour votre sécurité, veuillez rester à l'écart des rampes d'accès lors de l'accostage.",
    questionText: "Combien de temps dure la traversée ?",
    options: [
      "Cinq minutes",
      "Douze minutes",
      "Vingt-cinq minutes",
      "Quarante minutes",
    ],
    correctIndex: 1,
    explanation: "La traversée vers Lévis dure environ douze minutes.",
  },
  {
    level: "A1",
    audioType: "message_vocal",
    contextNote: "Message d'une amie proposant une sortie",
    audioScript:
      "Bonjour Nicolas, c'est Léa ! Ce samedi il va faire beau et chaud. Veux-tu faire un pique-nique au parc avec des amis vers midi trente ? Dis-moi si tu apportes des fruits.",
    questionText: "Que propose Léa pour samedi midi ?",
    options: [
      "D'aller au cinéma du centre-ville",
      "De faire un pique-nique au parc",
      "De visiter un musée d'histoire",
      "De déjeuner dans un restaurant italien",
    ],
    correctIndex: 1,
    explanation: "Léa propose un pique-nique au parc avec des amis vers 12h30.",
    speakers: [{ name: "Léa", voice: "Kore" }],
  },
  {
    level: "A1",
    audioType: "dialogue_quotidien",
    contextNote: "À la caisse d'une pâtisserie",
    audioScript:
      "— Bonjour monsieur, je prends une tarte aux pommes et deux baguettes.\n— Très bien ! Cela fait quatorze dollars. Vous payez par carte ou en espèces ?",
    questionText: "Combien doit payer la cliente ?",
    options: [
      "Dix dollars",
      "Douze dollars",
      "Quatorze dollars",
      "Seize dollars",
    ],
    correctIndex: 2,
    explanation: "Le pâtissier annonce un total de quatorze dollars.",
  },
  // A2 (7..12)
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Au bureau des objets trouvés d'une gare",
    audioScript:
      "— Bonjour madame, j'ai oublié mon parapluie noir dans le train arrivant de Toronto ce matin.\n— Un instant, je vérifie notre registre... Oui, le conducteur nous a déposé un parapluie noir à poignée en bois. Signez ici pour le reprendre.",
    questionText: "Quel objet l'homme vient-il récupérer ?",
    options: [
      "Une valise bleue",
      "Un parapluie noir",
      "Un manteau d'hiver",
      "Un téléphone portable",
    ],
    correctIndex: 1,
    explanation: "Il recherche son parapluie noir oublié dans le train.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Rappel d'un centre d'examen linguistique",
    audioScript:
      "Bonjour monsieur Kone, nous confirmons votre inscription au test de français vendredi matin à huit heures quarante-cinq. Merci d'arriver trente minutes avant l'épreuve avec votre passeport original.",
    questionText: "À quelle heure le candidat doit-il se présenter au centre d'examen ?",
    options: [
      "À 8h00",
      "À 8h15",
      "À 8h45",
      "À 9h15",
    ],
    correctIndex: 1,
    explanation: "L'épreuve commence à 8h45 et il doit arriver 30 minutes avant, donc à 8h15.",
  },
  {
    level: "A2",
    audioType: "annonce_publique",
    contextNote: "Annonce dans une épicerie",
    audioScript:
      "Chers clients, découvrez nos fromages artisanaux du Québec en dégustation gratuite aujourd'hui près du rayon boulangerie, jusqu'à dix-sept heures.",
    questionText: "Où a lieu la dégustation de fromages ?",
    options: [
      "À l'entrée principale du magasin",
      "Près des caisses rapides",
      "À côté du rayon boulangerie",
      "Au rayon des produits surgelés",
    ],
    correctIndex: 2,
    explanation: "La dégustation se tient près du rayon boulangerie.",
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Échange dans une agence de voyages",
    audioScript:
      "— Bonjour monsieur, ce billet d'avion inclut-il une valise en soute ?\n— Le tarif de base comprend uniquement un bagage à main en cabine. Pour ajouter une valise de vingt-trois kilos, il faut compter quarante-cinq dollars supplémentaires.",
    questionText: "Que doit payer la cliente si elle souhaite enregistrer une valise en soute ?",
    options: [
      "Rien, c'est inclus d'office",
      "Vingt-trois dollars",
      "Quarante-cinq dollars de plus",
      "Soixante dollars par trajet",
    ],
    correctIndex: 2,
    explanation: "L'ajout d'une valise en soute coûte 45 dollars supplémentaires.",
  },
  {
    level: "A2",
    audioType: "message_vocal",
    contextNote: "Message d'un propriétaire d'appartement",
    audioScript:
      "Bonjour Sophie, c'est Monsieur Gagnon. Le technicien passera mercredi matin pour vérifier les détecteurs de fumée de l'immeuble. Vous n'avez pas besoin d'être présente, j'ai le double des clés.",
    questionText: "Sophie doit-elle rester chez elle mercredi matin ?",
    options: [
      "Oui, absolument entre 8h et midi",
      "Non, le propriétaire possède le double des clés",
      "Oui, pour signer la facture du technicien",
      "Non, car le rendez-vous est annulé",
    ],
    correctIndex: 1,
    explanation: "Monsieur Gagnon précise qu'elle n'a pas besoin d'être là car il a le double des clés.",
    speakers: [{ name: "Monsieur Gagnon", voice: "Fenrir" }],
  },
  {
    level: "A2",
    audioType: "dialogue_quotidien",
    contextNote: "Renseignement sur un cours de conduite hivernale",
    audioScript:
      "— Bonjour madame, proposez-vous des leçons courtes pour apprendre à conduire sur la neige ?\n— Oui, nous avons un stage de deux heures sur piste fermée tous les samedis matin entre novembre et mars.",
    questionText: "À quelle période de l'année ce stage a-t-il lieu ?",
    options: [
      "De juin à août",
      "De novembre à mars",
      "Uniquement en janvier",
      "Toute l'année sans interruption",
    ],
    correctIndex: 1,
    explanation: "Les leçons sur piste fermée ont lieu de novembre à mars.",
  },
  // B1 (13..19)
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Échange avec un agent d'aide à l'immigration francophone",
    audioScript:
      "Candidat : Bonjour madame, dois-je faire traduire mes relevés de notes universitaires s'ils sont déjà rédigés en français ?\nConseillère : Non, les documents en français ou en anglais n'ont pas besoin de traduction pour l'évaluation des diplômes, mais vous devez envoyer des copies certifiées conformes.",
    questionText: "Que doit envoyer le candidat pour faire évaluer ses diplômes rédigés en français ?",
    options: [
      "Une traduction en anglais certifiée par un notaire",
      "Uniquement ses originaux par lettre simple",
      "Des copies certifiées conformes en français",
      "Une attestation de son employeur actuel",
    ],
    correctIndex: 2,
    explanation: "Les documents en français n'ont pas besoin d'être traduits, mais exigent des copies certifiées.",
    speakers: [
      { name: "Candidat", voice: "Fenrir" },
      { name: "Conseillère", voice: "Kore" },
    ],
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Chronique sur les échanges de maisons pendant les vacances",
    audioScript:
      "De plus en plus de familles canadiennes échangent gratuitement leur maison avec d'autres familles de France ou de Belgique pendant l'été. Chacun économise ainsi les frais d'hôtel, tout en profitant souvent des conseils de quartier et parfois même du véhicule de son hôte.",
    questionText: "Quel est le principal avantage financier de l'échange de maisons ?",
    options: [
      "Les compagnies aériennes offrent des billets gratuits",
      "On évite de payer des nuits d'hôtel durant les vacances",
      "Les propriétaires reçoivent une prime touristique de l'État",
      "L'assurance habitation est remboursée intégralement",
    ],
    correctIndex: 1,
    explanation: "L'échange gratuit permet d'économiser les frais d'hébergement à l'hôtel.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Conseil pour améliorer son historique de crédit au Canada",
    audioScript:
      "— Dis-moi Marc, la banque m'a donné une petite carte de crédit de cinq cents dollars, mais je n'ose pas m'en servir.\n— Au contraire, utilise-la pour tes courses régulières sans dépasser trente pour cent de la limite, et rembourse tout avant la date limite chaque mois. C'est comme ça qu'on bâtit une bonne cote de crédit !",
    questionText: "Quel conseil Marc donne-t-il pour construire un bon dossier de crédit ?",
    options: [
      "Ne jamais utiliser sa carte de crédit durant la première année",
      "Dépenser le maximum autorisé chaque semaine",
      "L'utiliser modérément et rembourser la totalité chaque mois à temps",
      "Ouvrir cinq comptes bancaires dans des banques différentes",
    ],
    correctIndex: 2,
    explanation: "Il conseille de rester sous 30 % de la limite et de tout rembourser à temps chaque mois.",
  },
  {
    level: "B1",
    audioType: "emission_radio",
    contextNote: "Information sur le parrainage de nouveaux arrivants en région",
    audioScript:
      "La ville de Moncton lance un programme de jumelage citoyen : des familles locales accueillent volontairement des nouveaux arrivants francophones autour d'un café mensuel pour faciliter l'explication des démarches scolaires, bancaires et administratives.",
    questionText: "Quel est le but de ce jumelage citoyen à Moncton ?",
    options: [
      "Héberger gratuitement les touristes durant l'été",
      "Aider les nouveaux arrivants à comprendre les démarches locales",
      "Recruter des professeurs pour les écoles privées",
      "Financer les billets d'avion des candidats à l'immigration",
    ],
    correctIndex: 1,
    explanation: "Le programme vise à accompagner les nouveaux arrivants dans leurs démarches pratiques locales.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Discussion sur l'échange du permis de conduire",
    audioScript:
      "— Bonjour monsieur, j'ai un permis de conduire français valide depuis six ans. Dois-je repasser l'examen pratique ici ?\n— Non, grâce à l'accord de réciprocité, vous pouvez l'échanger directement contre un permis local sur rendez-vous, sans examen de conduite.",
    questionText: "Que doit faire la conductrice pour obtenir son permis local ?",
    options: [
      "Repasser uniquement le test théorique sur ordinateur",
      "Suivre vingt heures de conduite en auto-école",
      "Prendre rendez-vous pour procéder à un échange direct",
      "Attendre deux ans de résidence avant de conduire",
    ],
    correctIndex: 2,
    explanation: "Un accord de réciprocité permet l'échange direct sur rendez-vous sans repasser l'examen.",
  },
  {
    level: "B1",
    audioType: "message_vocal",
    contextNote: "Invitation à un forum de l'immigration francophone",
    audioScript:
      "Bonjour ! Le Salon Destination Canada ouvre ses portes en ligne mercredi prochain. Plus de quarante employeurs des provinces atlantiques et de l'Ouest y proposeront des entretiens directs en français dans la santé, l'informatique et la construction.",
    questionText: "Sous quelle forme se déroule ce salon d'emploi ?",
    options: [
      "Uniquement dans un stade à Toronto",
      "En ligne sur Internet",
      "Par courrier postal exclusivement",
      "Dans les ambassades pendant le week-end",
    ],
    correctIndex: 1,
    explanation: "Le salon se déroule en ligne mercredi prochain.",
  },
  {
    level: "B1",
    audioType: "dialogue_quotidien",
    contextNote: "Changement de forfait d'assurance habitation",
    audioScript:
      "— Bonjour madame, notre propriétaire exige une attestation d'assurance locataire avant de nous remettre les clés.\n— C'est très courant au Canada. Nous pouvons vous envoyer l'attestation par courriel en dix minutes dès que vous choisissez le montant de couverture pour vos biens personnels.",
    questionText: "Pourquoi le locataire appelle-t-il l'assureur aujourd'hui ?",
    options: [
      "Pour déclarer un dégât des eaux dans sa cuisine",
      "Pour obtenir une attestation exigée avant la remise des clés",
      "Pour résilier son assurance automobile",
      "Pour demander une baisse de son loyer mensuel",
    ],
    correctIndex: 1,
    explanation: "Le propriétaire demande une attestation d'assurance locataire avant la remise des clés.",
  },
  // B2 (20..29)
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Interview sur l'attraction des talents francophones hors Québec",
    audioScript:
      "Journaliste : Monsieur Robichaud, comment les communautés acadiennes et franco-ontariennes réussissent-elles à retenir les immigrants francophones ?\nMonsieur Robichaud : La clé n'est pas seulement l'offre d'emploi initiale, mais l'accès rapide à une garderie, à une école francophone et à des soins de santé en français dans la même ville.",
    questionText: "Qu'est-ce qui favorise l'installation durable en communauté francophone minoritaire ?",
    options: [
      "L'absence de concurrence sur le marché locatif",
      "La présence de services publics complets disponibles en français",
      "Des impôts provinciaux supprimés pendant dix ans",
      "La proximité immédiate avec l'Europe",
    ],
    correctIndex: 1,
    explanation: "La rétention repose sur l'accès aux écoles, garderies et soins de santé en français.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Robichaud", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur l'évolution du français dans les Amériques",
    audioScript:
      "Loin d'être une simple déformation figée du passé, le français parlé au Canada témoigne d'une créativité lexicale constante. Des termes comme « courriel », « baladodiffusion » ou « infonuagique » se sont imposés naturellement dans l'usage administratif et médiatique bien avant de traverser l'Atlantique.",
    questionText: "Que souligne la chronique à propos du vocabulaire technologique au Québec ?",
    options: [
      "Qu'il utilise presque uniquement des mots anglais sans équivalent",
      "Qu'il crée activement des termes français adoptés ensuite ailleurs",
      "Qu'il est interdit dans les journaux officiels",
      "Qu'il reste incompréhensible pour les jeunes générations",
    ],
    correctIndex: 1,
    explanation: "Il fait preuve d'une grande créativité terminologique avec des mots adoptés partout.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la préparation psychologique à l'expatriation",
    audioScript:
      "Animatrice : Psychologue Moreau, pourquoi beaucoup de nouveaux arrivants traversent-ils une phase de découragement après six mois alors que tout semblait facile au début ?\nPsychologue : Après l'euphorie des premières découvertes vient la fatigue culturelle liée aux codes implicites du travail et aux démarches répétitives. Savoir que cette courbe d'adaptation est tout à fait normale aide énormément à ne pas la vivre comme un échec personnel.",
    questionText: "Comment la psychologue conseille-t-elle d'aborder le coup de fatigue après six mois ?",
    options: [
      "En changeant immédiatement de ville ou de province",
      "En reconnaissant qu'il s'agit d'une étape normale de l'adaptation culturelle",
      "En évitant tout contact avec les habitants locaux la première année",
      "En cessant de travailler pendant trois mois",
    ],
    correctIndex: 1,
    explanation: "Comprendre que cette phase fait partie du processus normal évite de culpabiliser.",
    speakers: [
      { name: "Animatrice", voice: "Zephyr" },
      { name: "Psychologue Moreau", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur les bibliothèques comme centres d'intégration",
    audioScript:
      "Dans plusieurs métropoles canadiennes, les bibliothèques municipales ont élargi leurs missions bien au-delà du prêt de livres : elles hébergent des ateliers de conversation en français, des permanences d'aide juridique gratuite et même le prêt gratuit de laissez-passer pour les musées et parcs nationaux.",
    questionText: "Quel nouveau rôle remplissent ces bibliothèques municipales ?",
    options: [
      "Elles sont devenues des guichets de vente de billets de train",
      "Elles fonctionnent comme des lieux d'accueil social, linguistique et culturel",
      "Elles ferment leurs rayons papier pour devenir des salles de sport",
      "Elles réservent l'entrée aux détenteurs d'un diplôme universitaire",
    ],
    correctIndex: 1,
    explanation: "Elles offrent ateliers de conversation, aide juridique et accès culturel gratuit.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la validation des acquis professionnels",
    audioScript:
      "Journaliste : Monsieur Couture, comment éviter qu'un mécanicien ou un cuisinier expérimenté à l'étranger doive recommencer sa formation à zéro ?\nMonsieur Couture : Par la reconnaissance des acquis et des compétences : un évaluateur observe le candidat en situation réelle de travail pendant quelques jours et ne lui demande de suivre que les modules normatifs locaux manquants.",
    questionText: "En quoi la reconnaissance des acquis aide-t-elle les travailleurs expérimentés ?",
    options: [
      "Elle leur évite de refaire des cours sur des savoirs qu'ils maîtrisent déjà",
      "Elle leur offre automatiquement un poste de directeur d'usine",
      "Elle supprime toutes les normes de sécurité locales",
      "Elle finance leur déménagement international",
    ],
    correctIndex: 0,
    explanation: "Ils ne complètent que les modules manquants au lieu de refaire tout le diplôme.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Monsieur Couture", voice: "Fenrir" },
    ],
  },
  {
    level: "B2",
    audioType: "sondage_rue",
    contextNote: "Témoignage d'une candidate sur la préparation aux tests de langue",
    audioScript:
      "Ce qui m'a fait passer du niveau B1 au niveau C1 en compréhension orale, ce n'est pas d'apprendre des listes de vocabulaire par cœur, mais d'écouter chaque matin vingt minutes d'émissions de radio canadienne en prenant des notes rapides sur les arguments opposés des invités.",
    questionText: "Quelle méthode d'entraînement a permis à cette candidate de progresser ?",
    options: [
      "Mémoriser des tableaux de grammaire trois heures par jour",
      "Écouter activement des débats radio en notant les idées clés",
      "Regarder des films sans aucun son avec des sous-titres",
      "Lire exclusivement des manuels scolaires pour enfants",
    ],
    correctIndex: 1,
    explanation: "L'écoute régulière de la radio avec prise de notes sur les arguments a fait la différence.",
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Reportage sur les transports collectifs à la demande en banlieue",
    audioScript:
      "Dans les zones périurbaines peu denses où les gros autobus circulaient presque à vide, plusieurs sociétés de transport ont lancé des navettes à la demande réservables sur téléphone. Le trajet s'adapte en temps réel aux demandes des passagers et les dépose à la gare la plus proche.",
    questionText: "Quel avantage offrent ces navettes à la demande en banlieue ?",
    options: [
      "Elles roulent gratuitement même pour les trajets vers les autres provinces",
      "Elles ajustent leurs itinéraires aux passagers dans des zones peu denses",
      "Elles remplacent complètement les trains de banlieue",
      "Elles fonctionnent uniquement la nuit après minuit",
    ],
    correctIndex: 1,
    explanation: "Elles adaptent le trajet en temps réel là où les autobus classiques circulaient à vide.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la gestion de l'eau potable face aux sécheresses",
    audioScript:
      "Journaliste : Ingénieure Turcotte, les compteurs d'eau résidentiels suffisent-ils à réduire le gaspillage l'été ?\nIngénieure : Ils responsabilisent les particuliers, mais la priorité absolue reste la rénovation des conduites souterraines vétustes : dans certaines villes anciennes, jusqu'à vingt-cinq pour cent de l'eau traitée se perd en fuites avant même d'atteindre un robinet.",
    questionText: "Quelle est la source de perte d'eau la plus urgente à corriger selon l'ingénieure ?",
    options: [
      "Les arrosages nocturnes dans les parcs publics",
      "Les fuites dans les réseaux de canalisations vieillissants",
      "Le lavage des voitures le week-end",
      "L'utilisation des lave-vaisselle domestiques",
    ],
    correctIndex: 1,
    explanation: "Jusqu'à un quart de l'eau potable est perdu à cause des conduites vétustes.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Ingénieure Turcotte", voice: "Kore" },
    ],
  },
  {
    level: "B2",
    audioType: "emission_radio",
    contextNote: "Chronique sur l'économie du partage entre voisins",
    audioScript:
      "Les plateformes d'entraide de voisinage connaissent un second souffle au Canada : au lieu de rester anonymes sur le même palier, les résidents échangent des cours de langue contre du bricolage ou de la garde d'animaux sans transaction monétaire.",
    questionText: "Comment fonctionnent ces réseaux d'entraide de quartier ?",
    options: [
      "Par des échanges directs de services entre voisins sans argent",
      "Par des cotisations mensuelles obligatoires gérées par les mairies",
      "Par l'embauche de professionnels certifiés à tarif réduit",
      "Uniquement pour l'achat groupé d'appareils électroménagers",
    ],
    correctIndex: 0,
    explanation: "Les voisins s'échangent directement des services sans paiement monétaire.",
  },
  {
    level: "B2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la mixité sociale dans les quartiers urbains",
    audioScript:
      "Journaliste : Urbaniste Gosselin, imposer un quota de logements sociaux dans chaque nouveau projet immobilier suffit-il à créer de la mixité ?\nUrbaniste : C'est une base essentielle, à condition de veiller à la qualité architecturale identique de tous les bâtiments et d'offrir aux familles des logements de trois chambres plutôt que de minuscules studios.",
    questionText: "Quelle exigence supplémentaire l'urbaniste ajoute-t-il aux quotas de logements sociaux ?",
    options: [
      "Construire ces logements uniquement à l'extérieur du centre-ville",
      "Garantir la même qualité et proposer de grands logements familiaux",
      "Interdire l'accès aux commerces de proximité au rez-de-chaussée",
      "Réduire les espaces verts autour des immeubles neufs",
    ],
    correctIndex: 1,
    explanation: "Il faut une architecture uniforme et de vrais logements familiaux de trois chambres.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Urbaniste Gosselin", voice: "Fenrir" },
    ],
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Analyse sociologique des politiques d'accueil en région",
    audioScript:
      "Animatrice : Sociologue Bergeron, les campagnes publiques d'incitation à s'installer hors des grandes métropoles suffisent-elles ?\nSociologue : Les incitatifs fiscaux créent un appel d'air temporaire, mais l'enracinement véritable tient à la reconnaissance symbolique et civique : lorsque les nouveaux résidents ont le sentiment de co-construire la vie locale plutôt que d'être tolérés comme une simple variable d'ajustement démographique.",
    questionText: "Que reproche le sociologue aux politiques uniquement centrées sur la démographie ?",
    options: [
      "De négliger le besoin des arrivants d'être considérés comme des citoyens à part entière",
      "De coûter trop cher aux budgets des grandes métropoles",
      "De décourager les entreprises de recruter des jeunes diplômés",
      "De favoriser excessivement la création d'associations sportives",
    ],
    correctIndex: 0,
    explanation: "Les arrivants restent durablement lorsqu'ils participent pleinement à la vie locale plutôt que d'être vus comme des chiffres.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Sociologue Bergeron", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Conférence sur la gouvernance de l'eau transfrontalière",
    audioScript:
      "Les bassins versants des Grands Lacs ignorent les tracés géopolitiques. Pourtant, face aux épisodes combinés de crues printanières et de basses eaux estivales, la coordination entre juridictions demeure entravée par des réglementations agricoles et industrielles fragmentées qui traitent l'amont et l'aval comme deux réalités indépendantes.",
    questionText: "Quel défaut majeur freine la gestion durable des grands bassins hydrographiques ?",
    options: [
      "Le manque d'outils météorologiques fiables en Amérique du Nord",
      "Le morcellement réglementaire entre territoires partageant pourtant les mêmes eaux",
      "La disparition complète du trafic fluvial sur les lacs",
      "L'interdiction d'utiliser l'eau pour l'agriculture régionale",
    ],
    correctIndex: 1,
    explanation: "Les règlements fragmentés ignorent que l'amont et l'aval appartiennent au même écosystème.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la langue du droit et l'accessibilité citoyenne",
    audioScript:
      "Journaliste : Juriste Savard, simplifier le vocabulaire des formulaires administratifs et des jugements risque-t-il d'en affaiblir la rigueur juridique ?\nJuriste : Prétendre que l'obscurité syntaxique est garante de précision relève d'un corporatisme dépassé. Le langage clair permet au justiciable de comprendre ses droits et obligations sans sacrifier la précision conceptuelle des notions juridiques.",
    questionText: "Comment le juriste répond-il à ceux qui craignent la simplification du langage légal ?",
    options: [
      "Il admet que les citoyens devraient toujours engager un traducteur privé",
      "Il soutient que la clarté linguistique est tout à fait compatible avec la rigueur du droit",
      "Il propose de supprimer les formulaires écrits au profit de vidéos courtes",
      "Il affirme que la précision juridique repose uniquement sur des phrases très longues",
    ],
    correctIndex: 1,
    explanation: "La clarté de rédaction aide le citoyen sans diminuer la précision juridique.",
    speakers: [
      { name: "Journaliste", voice: "Fenrir" },
      { name: "Juriste Savard", voice: "Charon" },
    ],
  },
  {
    level: "C1",
    audioType: "emission_radio",
    contextNote: "Chronique sur les biais de l'urbanisme automobile",
    audioScript:
      "L'aménagement des périphéries autour du seul usage de l'automobile individuelle a longtemps été présenté comme un idéal de liberté spacieuse. Or, dès que le coût du carburant augmente ou que le vieillissement limite la conduite autonome, ces lotissements dépourvus de trottoirs et de commerces accessibles à pied se révèlent être des pièges d'isolement.",
    questionText: "Quelle vulnérabilité cachée des banlieues dépendantes de la voiture l'auteur expose-t-il ?",
    options: [
      "Leur manque d'espaces de stationnement près des maisons",
      "L'isolement qu'elles créent dès que l'usage de l'auto devient difficile ou coûteux",
      "La cherté excessive des transports ferroviaires rapides",
      "La pollution sonore générée par les pistes cyclables",
    ],
    correctIndex: 1,
    explanation: "Sans voiture, l'absence de trottoirs et de services de proximité isole rapidement les résidents.",
  },
  {
    level: "C1",
    audioType: "interview_expert",
    contextNote: "Entretien sur la diplomatie scientifique et le climat",
    audioScript:
      "Journaliste : Professeure Charland, les accords climatiques internationaux échouent-ils uniquement par manque de bonne volonté politique ?\nProfesseure : Ce serait simpliste. Tant que les règles du commerce international ne pénalisent pas le dumping environnemental, un État qui impose des normes strictes à ses industries s'expose à voir ses usines délocalisées vers des pays moins exigeants sans baisse nette des émissions planétaires.",
    questionText: "Quel mécanisme économique freine l'adoption unilatérale de normes écologiques strictes ?",
    options: [
      "La crainte de voir les industries partir vers des zones moins réglementées",
      "Le coût technique excessif des logiciels de mesure des émissions",
      "L'absence de traités commerciaux entre continents",
      "Le refus des consommateurs d'acheter des produits durables",
    ],
    correctIndex: 0,
    explanation: "Sans mécanisme aux frontières, les usines risquent de se déplacer vers des pays moins exigeants (fuite de carbone).",
    speakers: [
      { name: "Journaliste", voice: "Puck" },
      { name: "Professeure Charland", voice: "Kore" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur la philosophie de la citoyenneté numérique",
    audioScript:
      "Confondre l'instantanéité d'un vote par clic sur une application municipale avec la maturation d'une démocratie participative revient à réduire le citoyen à un consommateur d'options préfabriquées. Délibérer suppose au contraire de prendre le temps d'écouter les arguments d'autrui afin de modifier éventuellement son propre point de vue initial.",
    questionText: "Quelle distinction fondamentale l'orateur établit-il entre clic rapide et délibération ?",
    options: [
      "Le vote électronique est techniquement trop peu sécurisé pour les communes",
      "La vraie participation démocratique passe par l'écoute et l'évolution des avis, non par un simple réflexe",
      "Les citoyens préfèrent toujours recevoir des lettres papier de leur maire",
      "Les applications mobiles ne permettent pas de poser plus de deux questions",
    ],
    correctIndex: 1,
    explanation: "La délibération nécessite échange et maturation d'idées, au-delà du simple choix instantané.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Entretien sur la neutralité et la diversité des corpus linguistiques",
    audioScript:
      "Animatrice : Linguiste Beaulieu, les grands modèles de langage reproduisent-ils fidèlement la richesse de la francophonie mondiale ?\nLinguiste : S'ils sont nourris à quatre-vingt-dix pour cent par des sources métropolitaines standardisées, ils tendent à corriger comme fautives des tournures parfaitement légitimes du Québec, d'Acadie ou d'Afrique de l'Ouest, appauvrissant insidieusement la norme vivante de notre langue commune.",
    questionText: "Quel risque linguistique le chercheur associe-t-il aux corpus d'entraînement trop homogènes ?",
    options: [
      "La multiplication des fautes d'orthographe dans les journaux imprimés",
      "La marginalisation des variétés régionales et internationales légitimes du français",
      "L'impossibilité pour les logiciels de traduire l'anglais technique",
      "La disparition rapide de la littérature classique du XIXe siècle",
    ],
    correctIndex: 1,
    explanation: "Un corpus non diversifié risque d'uniformiser la langue en rejetant les variantes francophones légitimes.",
    speakers: [
      { name: "Animatrice", voice: "Kore" },
      { name: "Linguiste Beaulieu", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Essai sur l'esthétique de l'imperfection artisanale",
    audioScript:
      "À l'heure où l'objet manufacturé atteint une symétrie clinique dépourvue de toute aspérité, la trace discrète d'un outil sur le bois ou la légère variation d'un émail céramique exercent sur nous une séduction singulière : elles attestent la présence irréductible d'une main humaine et d'un temps investi qui résistent à la reproductibilité infinie.",
    questionText: "Pourquoi les légères irrégularités d'un objet artisanal touchent-elles l'auteur ?",
    options: [
      "Parce qu'elles rendent les objets plus solides face aux chocs",
      "Parce qu'elles incarnent la singularité humaine face à la standardisation industrielle",
      "Parce qu'elles permettent de réduire considérablement le prix de vente",
      "Parce qu'elles facilitent le recyclage des matériaux bruts",
    ],
    correctIndex: 1,
    explanation: "Ces traces témoignent d'un geste humain singulier et irremplaçable.",
  },
  {
    level: "C2",
    audioType: "interview_expert",
    contextNote: "Débat sur l'éthique de la prédiction comportementale",
    audioScript:
      "Journaliste : Philosophe Martel, anticiper nos achats ou nos déplacements grâce à nos traces passées n'est-il pas finalement un gain de confort ?\nPhilosophe : Lorsqu'un système prédictif cesse de simplement observer nos habitudes pour orienter subtilement nos choix futurs vers ce qui est le plus rentable, il rogne silencieusement cet espace d'indétermination où s'exerce notre liberté de changer d'avis.",
    questionText: "Quelle menace philosophique le penseur décèle-t-il dans les systèmes prédictifs ?",
    options: [
      "Une hausse constante des tarifs d'abonnement Internet",
      "La réduction progressive de notre libre arbitre et de notre capacité à changer",
      "L'incapacité des algorithmes à mémoriser nos préférences alimentaires",
      "La disparition des commerces physiques dans les centres-villes",
    ],
    correctIndex: 1,
    explanation: "En orientant nos choix sur la base du passé, ils enferment et limitent la liberté d'évoluer.",
    speakers: [
      { name: "Journaliste", voice: "Kore" },
      { name: "Philosophe Martel", voice: "Charon" },
    ],
  },
  {
    level: "C2",
    audioType: "emission_radio",
    contextNote: "Conférence sur l'architecture de l'hôpital apaisant",
    audioScript:
      "Conçus durant des décennies sur le modèle de l'usine technique optimisée pour la circulation des brancards, les hôpitaux redécouvrent aujourd'hui que la lumière naturelle, l'acoustique feutrée et la vue sur la végétation ne constituent pas de frivoles ornements décoratifs, mais des facteurs cliniques mesurables réduisant le stress physiologique et la durée de convalescence.",
    questionText: "Qu'apportent la lumière naturelle et la verdure dans les hôpitaux selon les recherches récentes ?",
    options: [
      "Elles permettent uniquement de réduire les factures de chauffage",
      "Elles contribuent activement à la récupération médicale des patients",
      "Elles remplacent le besoin d'équipements d'imagerie médicale",
      "Elles servent surtout à attirer davantage de visiteurs externes",
    ],
    correctIndex: 1,
    explanation: "Ce sont des facteurs cliniques réels qui réduisent le stress et accélèrent la convalescence.",
  },
];

export const REAL_EXAM_CO_SPECIAL_SERIES: TcfSeries<COQuestion>[] = [
  buildCOSeriesFromItems(
    27,
    "Examen Réel : Démarches, Services & Vie au Canada",
    "Thèmes Officiels CO",
    "Série complète inédite de 39 questions (A1 à C2) : banque, logement, RAMQ, transports et débats canadiens.",
    SERIES_27_ITEMS
  ),
  buildCOSeriesFromItems(
    28,
    "Examen Réel : Travail, Économie & Carrière",
    "Thèmes Officiels CO",
    "Série complète inédite de 39 questions (A1 à C2) : entretiens, droit du travail, télétravail et économie.",
    SERIES_28_ITEMS
  ),
  buildCOSeriesFromItems(
    29,
    "Examen Réel : Société, Éducation & Environnement",
    "Thèmes Officiels CO",
    "Série complète inédite de 39 questions (A1 à C2) : universités, écologie, urbanisme et vie citoyenne.",
    SERIES_29_ITEMS
  ),
  buildCOSeriesFromItems(
    30,
    "Examen Réel : Médias, Culture, Sciences & NCLC 10+",
    "Spécial NCLC 10+",
    "Série complète inédite de 39 questions (A1 à C2) : patrimoine, arts, sciences, immigration et éthique.",
    SERIES_30_ITEMS.slice(0, 39)
  ),
  buildCOSeriesFromItems(
    31,
    "Examen Réel : Immigration, Francophonie & Quotidien",
    "Thèmes Officiels CO",
    "Série complète inédite de 39 questions (A1 à C2) : intégration, démarches pratiques et grands débats.",
    SERIES_31_ITEMS
  ),
];
