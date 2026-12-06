export interface CEVariantItem {
  title: string;
  content: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
}

// 5 distinct authentic variants for CE questions 1..20 (100 unique CE items)
export const CE_EXTRA_PART1: Record<number, CEVariantItem[]> = {
  1: [
    {
      title: "Affiche de boulangerie",
      content: "Boulangerie Saint-Laurent : Ouvert tous les jours sauf le lundi. Pain chaud sorti du four dès 7h00 du matin.",
      questionText: "Quel jour la boulangerie est-elle fermée ?",
      options: [
        { id: "A", text: "Le lundi." },
        { id: "B", text: "Le samedi." },
        { id: "C", text: "Le dimanche." },
        { id: "D", text: "Le vendredi." }
      ],
      correct: "A",
      explanation: "L'affiche précise : ouvert tous les jours sauf le lundi."
    },
    {
      title: "Panneau d'entrée d'un parc",
      content: "Parc des Érables : Bienvenue aux promeneurs ! Pour la tranquillité de tous, les chiens doivent être tenus en laisse.",
      questionText: "Quelle règle concerne les propriétaires de chiens ?",
      options: [
        { id: "A", text: "Tenir leur chien en laisse." },
        { id: "B", text: "Laisser le chien à l'entrée." },
        { id: "C", text: "Payer un billet pour l'animal." },
        { id: "D", text: "Courir dans les pelouses." }
      ],
      correct: "A",
      explanation: "Les chiens sont autorisés à condition d'être tenus en laisse."
    },
    {
      title: "Message court sur un bureau",
      content: "Bonjour Marc, je suis partie déjeuner avec Claire à la brasserie d'en face. Je reviens au bureau à 13h30. Sophie.",
      questionText: "À quelle heure Sophie revient-elle au bureau ?",
      options: [
        { id: "A", text: "À 13h30." },
        { id: "B", text: "À midi." },
        { id: "C", text: "À 17h00." },
        { id: "D", text: "Demain matin." }
      ],
      correct: "A",
      explanation: "Sophie note qu'elle revient à 13h30."
    },
    {
      title: "Étiquette d'un produit laitier",
      content: "Yaourt nature fermier — À conserver impérativement au réfrigérateur entre +2 °C et +6 °C. À consommer avant le 18 juin.",
      questionText: "Où faut-il ranger ce yaourt ?",
      options: [
        { id: "A", text: "Au réfrigérateur." },
        { id: "B", text: "Dans un placard chaud." },
        { id: "C", text: "Au congélateur." },
        { id: "D", text: "Au soleil sur la table." }
      ],
      correct: "A",
      explanation: "L'étiquette indique une conservation au froid entre +2 et +6 °C."
    },
    {
      title: "Note sur la porte d'un cabinet",
      content: "Cabinet médical du Dr Roy : Veuillez patienter dans la salle d'attente. Le médecin vous appellera par votre nom.",
      questionText: "Que doit faire le patient en arrivant ?",
      options: [
        { id: "A", text: "Attendre dans la salle d'attente qu'on l'appelle." },
        { id: "B", text: "Frapper fort à la porte du médecin." },
        { id: "C", text: "Repartir et revenir le soir." },
        { id: "D", text: "Téléphoner depuis le couloir." }
      ],
      correct: "A",
      explanation: "Le patient doit patienter en salle d'attente."
    }
  ],
  2: [
    {
      title: "Carte postale de vacances",
      content: "Cher Paul, nous passons une semaine superbe au bord du lac. Il fait grand soleil et nous faisons du kayak chaque matin. Bises, Léa.",
      questionText: "Quelle activité Léa fait-elle le matin ?",
      options: [
        { id: "A", text: "Du kayak sur le lac." },
        { id: "B", text: "Du ski en montagne." },
        { id: "C", text: "Des courses au supermarché." },
        { id: "D", text: "Du vélo en ville." }
      ],
      correct: "A",
      explanation: "Léa écrit qu'elle fait du kayak chaque matin."
    },
    {
      title: "Courriel d'invitation",
      content: "Salut Karim, j'organise mon dîner d'anniversaire samedi prochain à 19h30 chez moi. Dis-moi si tu peux venir ! Luc.",
      questionText: "Quel jour Luc fête-t-il son anniversaire ?",
      options: [
        { id: "A", text: "Samedi prochain." },
        { id: "B", text: "Ce soir." },
        { id: "C", text: "Dimanche midi." },
        { id: "D", text: "Lundi matin." }
      ],
      correct: "A",
      explanation: "L'invitation mentionne samedi prochain à 19h30."
    },
    {
      title: "Panneau d'un cinéma",
      content: "Tarif réduit tous les mercredis : place à 8 dollars pour les étudiants sur présentation de la carte scolaire.",
      questionText: "Quel document faut-il montrer pour payer 8 dollars le mercredi ?",
      options: [
        { id: "A", text: "Une carte d'étudiant." },
        { id: "B", text: "Un passeport." },
        { id: "C", text: "Un permis de conduire." },
        { id: "D", text: "Une facture d'électricité." }
      ],
      correct: "A",
      explanation: "La réduction étudiante exige la présentation de la carte."
    },
    {
      title: "Message SMS d'un ami",
      content: "Coucou Emma, je suis devant la gare. Mon train a eu 10 minutes d'avance ! On se rejoint directement au café de la place.",
      questionText: "Où se retrouvent les deux amis ?",
      options: [
        { id: "A", text: "Au café de la place." },
        { id: "B", text: "À l'aéroport." },
        { id: "C", text: "Au cinéma." },
        { id: "D", text: "Dans le train." }
      ],
      correct: "A",
      explanation: "Le message fixe le rendez-vous au café de la place."
    },
    {
      title: "Annonce dans une bibliothèque",
      content: "Zone silence absolu : merci de mettre votre téléphone portable en mode silencieux dès votre entrée dans cette salle.",
      questionText: "Que doit-on faire avec son téléphone en entrant ?",
      options: [
        { id: "A", text: "Le passer en mode silencieux." },
        { id: "B", text: "Passer des appels courts." },
        { id: "C", text: "Le laisser allumé très fort." },
        { id: "D", text: "Le déposer dehors." }
      ],
      correct: "A",
      explanation: "Il faut couper la sonnerie en mode silencieux."
    }
  ],
  3: [
    {
      title: "Petite annonce de vente",
      content: "À vendre : vélo de ville rouge en très bon état, servi six mois. Casque neuf offert. Prix : 140 dollars.",
      questionText: "Qu'est-ce qui est donné gratuitement avec le vélo ?",
      options: [
        { id: "A", text: "Un casque neuf." },
        { id: "B", text: "Un sac à dos." },
        { id: "C", text: "Une voiture." },
        { id: "D", text: "Des gants d'hiver." }
      ],
      correct: "A",
      explanation: "L'annonce indique que le casque neuf est offert."
    },
    {
      title: "Menu du jour - Bistrot",
      content: "Formule Midi à 16 dollars : Soupe aux légumes + Poulet rôti aux pommes de terre + Une boisson fraîche incluse.",
      questionText: "Qu'est-ce qui est compris dans la formule à 16 dollars ?",
      options: [
        { id: "A", text: "Une soupe, du poulet avec pommes de terre et une boisson." },
        { id: "B", text: "Un poisson grillé et deux desserts." },
        { id: "C", text: "Uniquement la soupe." },
        { id: "D", text: "Une pizza et un café." }
      ],
      correct: "A",
      explanation: "La formule réunit soupe, poulet aux pommes de terre et boisson."
    },
    {
      title: "Notice d'un musée",
      content: "Entrée gratuite pour les enfants de moins de 10 ans accompagnés d'un adulte. Visite guidée à 14h00 et 16h00.",
      questionText: "À qui l'entrée gratuite s'adresse-t-elle ?",
      options: [
        { id: "A", text: "Aux enfants de moins de 10 ans accompagnés." },
        { id: "B", text: "À tous les adultes sans exception." },
        { id: "C", text: "Uniquement aux professeurs." },
        { id: "D", text: "Aux groupes de touristes le lundi." }
      ],
      correct: "A",
      explanation: "Les enfants de moins de 10 ans accompagnés entrent gratuitement."
    },
    {
      title: "Message d'école de langue",
      content: "Votre cours de français niveau A2 change de salle cette semaine : rendez-vous en salle B12 au deuxième étage.",
      questionText: "Où a lieu le cours de français cette semaine ?",
      options: [
        { id: "A", text: "En salle B12 au deuxième étage." },
        { id: "B", text: "Au rez-de-chaussée salle A1." },
        { id: "C", text: "Dans le jardin de l'école." },
        { id: "D", text: "En ligne à la maison." }
      ],
      correct: "A",
      explanation: "Le cours est déplacé en salle B12."
    },
    {
      title: "Affiche de supermarché",
      content: "Promotion semaine : 30 % de rabais sur toutes les pommes et poires du verger local jusqu'à dimanche soir.",
      questionText: "Sur quels articles porte la réduction ?",
      options: [
        { id: "A", text: "Sur les pommes et les poires locales." },
        { id: "B", text: "Sur les jus en bouteille." },
        { id: "C", text: "Sur le rayon viande." },
        { id: "D", text: "Sur les gâteaux secs." }
      ],
      correct: "A",
      explanation: "Les 30 % concernent pommes et poires du verger local."
    }
  ],
  4: [
    {
      title: "Courriel professionnel court",
      content: "Bonjour Mme Diallo, j'ai bien reçu votre facture n° 412. Le paiement sera effectué par virement vendredi. Cordialement, Comptabilité.",
      questionText: "Comment sera réglée la facture ?",
      options: [
        { id: "A", text: "Par virement bancaire vendredi." },
        { id: "B", text: "En espèces aujourd'hui." },
        { id: "C", text: "Par chèque le mois prochain." },
        { id: "D", text: "Elle est refusée." }
      ],
      correct: "A",
      explanation: "La comptabilité annonce un virement vendredi."
    },
    {
      title: "Annonce d'immeuble",
      content: "Chers locataires, l'ascenseur sera en révision technique demain matin de 9h00 à 11h00. Merci d'utiliser l'escalier.",
      questionText: "Pourquoi l'ascenseur ne fonctionnera-t-il pas de 9h à 11h ?",
      options: [
        { id: "A", text: "En raison d'une révision technique." },
        { id: "B", text: "Pour cause de déménagement." },
        { id: "C", text: "Parce qu'il fait trop chaud." },
        { id: "D", text: "Il est cassé pour un mois." }
      ],
      correct: "A",
      explanation: "Il subit une révision technique entre 9h et 11h."
    },
    {
      title: "Mot d'un professeur",
      content: "Chers élèves, le devoir de lecture prévu mardi est reporté à jeudi afin de vous laisser deux jours de préparation en plus.",
      questionText: "Quand aura lieu le devoir finalement ?",
      options: [
        { id: "A", text: "Jeudi." },
        { id: "B", text: "Mardi." },
        { id: "C", text: "Lundi matin." },
        { id: "D", text: "Samedi." }
      ],
      correct: "A",
      explanation: "Le professeur reporte le devoir à jeudi."
    },
    {
      title: "Annonce d'hôtel",
      content: "Le départ des chambres doit se faire avant 11h00. Vous pouvez laisser vos valises gratuitement à la consigne toute la journée.",
      questionText: "Que propose l'hôtel pour les valises après 11h ?",
      options: [
        { id: "A", text: "De les garder gratuitement à la consigne." },
        { id: "B", text: "De payer 20 dollars par heure." },
        { id: "C", text: "De les laisser dans la chambre." },
        { id: "D", text: "De les envoyer directement à la gare." }
      ],
      correct: "A",
      explanation: "La consigne gratuite accueille les bagages la journée."
    },
    {
      title: "Ticket d'événement sportif",
      content: "Tournoi amical de football — Samedi 14h00, Stade Municipal. Entrée libre et buvette sur place.",
      questionText: "Combien coûte l'entrée pour regarder le tournoi ?",
      options: [
        { id: "A", text: "L'entrée est gratuite." },
        { id: "B", text: "Cinq dollars." },
        { id: "C", text: "Douze dollars." },
        { id: "D", text: "Réservé aux joueurs." }
      ],
      correct: "A",
      explanation: "'Entrée libre' signifie que l'accès est gratuit."
    }
  ],
  5: [
    {
      title: "Annonce de garderie",
      content: "Veuillez inscrire le prénom de votre enfant sur ses vêtements d'hiver (manteau, gants et bonnet) pour éviter les échanges.",
      questionText: "Que demande la garderie aux parents ?",
      options: [
        { id: "A", text: "D'écrire le prénom sur les vêtements d'hiver." },
        { id: "B", text: "D'acheter des gants rouges." },
        { id: "C", text: "De garder les manteaux à la maison." },
        { id: "D", text: "De laver les tapis chaque soir." }
      ],
      correct: "A",
      explanation: "Il faut marquer le prénom sur manteau, gants et bonnet."
    },
    {
      title: "Bulletin d'information métro",
      content: "Suite à un incident technique, la station Berri-UQAM reste ouverte mais les trains de la ligne verte ne s'y arrêtent pas pendant une heure.",
      questionText: "Quelle ligne est affectée à Berri-UQAM ?",
      options: [
        { id: "A", text: "La ligne verte." },
        { id: "B", text: "Toutes les lignes d'autobus." },
        { id: "C", text: "Le train de banlieue." },
        { id: "D", text: "La ligne jaune." }
      ],
      correct: "A",
      explanation: "Seuls les trains de la ligne verte sautent l'arrêt."
    },
    {
      title: "Annonce de librairie",
      content: "Nouvel arrivage de manuels de préparation aux examens ! Notre équipe vous conseille tous les jours de 10h00 à 19h00.",
      questionText: "À quelle heure la librairie conseille-t-elle ses clients ?",
      options: [
        { id: "A", text: "De 10h00 à 19h00." },
        { id: "B", text: "Uniquement de 7h00 à 9h00." },
        { id: "C", text: "De 20h00 à minuit." },
        { id: "D", text: "Le dimanche après-midi seulement." }
      ],
      correct: "A",
      explanation: "L'horaire d'ouverture indiqué est 10h00–19h00."
    },
    {
      title: "Consigne de tri sélectif",
      content: "Bac bleu : papier, carton propre et bouteilles en plastique. Merci de ne jamais y jeter de restes alimentaires ni de verre cassé.",
      questionText: "Que doit-on mettre dans le bac bleu ?",
      options: [
        { id: "A", text: "Papier, carton propre et bouteilles en plastique." },
        { id: "B", text: "Épluchures de légumes." },
        { id: "C", text: "Verre brisé." },
        { id: "D", text: "Restes de repas." }
      ],
      correct: "A",
      explanation: "Seuls papier, carton propre et bouteilles plastique vont au bac bleu."
    },
    {
      title: "Courriel d'un voisin",
      content: "Bonjour, j'ai reçu votre colis par erreur dans ma boîte aux lettres. Passez sonner chez moi au 3B dès que vous rentrez ! Antoine.",
      questionText: "Pourquoi Antoine écrit-il ce mot ?",
      options: [
        { id: "A", text: "Il a reçu le colis de son voisin par erreur." },
        { id: "B", text: "Il vend des meubles d'occasion." },
        { id: "C", text: "Il cherche son chat perdu." },
        { id: "D", text: "Il invite tout l'immeuble à dîner." }
      ],
      correct: "A",
      explanation: "Il informe son voisin qu'il garde son colis déposé au mauvais endroit."
    }
  ],
  6: [
    {
      title: "Note de magasin de vêtements",
      content: "Les articles soldés peuvent être échangés dans un délai de 14 jours avec le ticket de caisse, mais ne sont pas remboursés.",
      questionText: "Que peut-on faire avec un article soldé acheté ici ?",
      options: [
        { id: "A", text: "L'échanger sous 14 jours avec le ticket." },
        { id: "B", text: "Se faire rembourser en espèces." },
        { id: "C", text: "Le rapporter six mois plus tard." },
        { id: "D", text: "Ni l'échanger ni le garder." }
      ],
      correct: "A",
      explanation: "L'échange sous 14 jours est possible, pas le remboursement."
    },
    {
      title: "Annonce de clinique vétérinaire",
      content: "Vaccins annuels sans rendez-vous chaque jeudi après-midi de 14h00 à 17h00 pour chats et chiens.",
      questionText: "Quand peut-on venir vacciner son animal sans rendez-vous ?",
      options: [
        { id: "A", text: "Le jeudi de 14h00 à 17h00." },
        { id: "B", text: "Le lundi matin à 8h00." },
        { id: "C", text: "Le dimanche toute la journée." },
        { id: "D", text: "Jamais sans prendre rendez-vous." }
      ],
      correct: "A",
      explanation: "Les jeudis après-midi sont ouverts sans rendez-vous."
    },
    {
      title: "Message d'hôtel - Wi-Fi",
      content: "Pour accéder gratuitement au réseau Wi-Fi de l'hôtel, sélectionnez 'Hotel_Invite' et entrez votre numéro de chambre.",
      questionText: "Que faut-il saisir pour se connecter au Wi-Fi ?",
      options: [
        { id: "A", text: "Son numéro de chambre." },
        { id: "B", text: "Son numéro de carte bancaire." },
        { id: "C", text: "Son adresse personnelle." },
        { id: "D", text: "Un code payant de 10 dollars." }
      ],
      correct: "A",
      explanation: "Il suffit d'indiquer son numéro de chambre."
    },
    {
      title: "Invitation de quartier",
      content: "Grande brocante de printemps dimanche sur le boulevard Est ! Vente de jouets, livres et vaisselle de 8h00 à 16h00.",
      questionText: "Que vend-on à la brocante de dimanche ?",
      options: [
        { id: "A", text: "Des jouets, des livres et de la vaisselle." },
        { id: "B", text: "Des voitures neuves." },
        { id: "C", text: "Des ordinateurs d'entreprise." },
        { id: "D", text: "Des fruits exotiques." }
      ],
      correct: "A",
      explanation: "On y trouve jouets, livres et vaisselle."
    },
    {
      title: "Carte de fidélité - Café",
      content: "Café des Arts : Présentez cette carte à chaque passage. Au bout de neuf boissons chaudes achetées, la dixième vous est offerte !",
      questionText: "Quel avantage offre cette carte ?",
      options: [
        { id: "A", text: "La dixième boisson chaude gratuite." },
        { id: "B", text: "Un gâteau gratuit chaque matin." },
        { id: "C", text: "Une réduction de 50 % sur tout." },
        { id: "D", text: "Deux cafés pour le prix d'un dès le premier achat." }
      ],
      correct: "A",
      explanation: "Après neuf boissons chaudes, la 10e est offerte."
    }
  ],
  7: [
    {
      title: "Offre de stage étudiant",
      content: "Annonce de recrutement saisonnier — Librairie Centrale\n\nLa Librairie Centrale recrute dès le mois de mai un étudiant bilingue français-anglais pour un poste à temps partiel de 12 heures par semaine, idéalement compatible avec un emploi du temps universitaire. Le candidat choisi travaillera principalement les mercredis après-midi et toute la journée du samedi afin d'accueillir la clientèle et de classer les nouveautés.\n\nUne première expérience en commerce est appréciée mais non obligatoire. Merci d'envoyer votre CV avant le 25 avril à notre adresse électronique.",
      questionText: "Quels jours l'étudiant recruté travaillera-t-il ?",
      options: [
        { id: "A", text: "Les mercredis après-midi et les samedis." },
        { id: "B", text: "Tous les matins du lundi au vendredi." },
        { id: "C", text: "Uniquement le dimanche soir." },
        { id: "D", text: "À temps plein 40 heures." }
      ],
      correct: "A",
      explanation: "Le poste prévoit 12 heures réparties sur les mercredis après-midi et samedis."
    },
    {
      title: "Courriel d'assurance voyage",
      content: "Service des indemnisations — Assurance Horizon\n\nMadame, Monsieur,\n\nPour obtenir le remboursement rapide d'une consultation médicale ou d'un achat de médicaments effectué lors d'un séjour à l'étranger, veuillez conserver précieusement l'ensemble de vos factures originales détaillées ainsi que la prescription du médecin.\n\nVous devez impérativement nous transmettre ces pièces justificatives numérisées sous 30 jours suivant la date des soins directement via notre application mobile sécurisée. Aucun dossier papier envoyé après ce délai ne pourra être traité.",
      questionText: "Quel délai faut-il respecter pour envoyer les factures ?",
      options: [
        { id: "A", text: "Trente jours maximum." },
        { id: "B", text: "Vingt-quatre heures." },
        { id: "C", text: "Un an." },
        { id: "D", text: "Avant le départ en voyage." }
      ],
      correct: "A",
      explanation: "Les justificatifs doivent être transmis dans les 30 jours."
    },
    {
      title: "Annonce - Atelier cuisine",
      content: "École culinaire du Marché — Atelier découverte\n\nVenez apprendre à préparer trois délicieuses recettes végétariennes faciles et économiques avec des légumes de saison cultivés localement ! Ce cours pratique aura lieu ce jeudi à 18h30 dans notre cuisine communautaire, encadré par la cheffe Nadia Benali.\n\nLes places sont limitées à douze participants pour garantir un suivi convivial. Tous les ingrédients biologiques, les ustensiles de cuisine et les tabliers sont entièrement fournis sur place : présentez-vous simplement avec votre bonne humeur.",
      questionText: "Que doivent apporter les participants ?",
      options: [
        { id: "A", text: "Rien de particulier, tout est fourni." },
        { id: "B", text: "Leurs propres couteaux et tabliers." },
        { id: "C", text: "Deux kilos de légumes." },
        { id: "D", text: "Un four portable." }
      ],
      correct: "A",
      explanation: "Ingrédients et tabliers sont fournis sur place."
    },
    {
      title: "Message d'un hôtelier",
      content: "Offre de dernière minute — Auberge des Érables\n\nChers voyageurs,\n\nSuite à l'annulation imprévue d'une réservation de groupe survenue ce matin, notre établissement dispose exceptionnellement de quatre chambres doubles calmes avec balcon privé disponibles pour ce long week-end férié.\n\nPour en faire profiter nos abonnés rapidement, nous proposons ces séjours avec une remise immédiate de 20 %, incluant le petit-déjeuner maison au sirop d'érable et l'accès gratuit au stationnement. Réservation directe par téléphone uniquement.",
      questionText: "Pourquoi ces quatre chambres sont-elles libres ?",
      options: [
        { id: "A", text: "Parce qu'un groupe a annulé sa réservation." },
        { id: "B", text: "Parce qu'un nouvel étage vient d'être construit." },
        { id: "C", text: "Parce que le chauffage est en panne." },
        { id: "D", text: "Parce que la route est coupée." }
      ],
      correct: "A",
      explanation: "L'annulation d'un groupe a libéré quatre chambres."
    },
    {
      title: "Bulletin de piscine municipale",
      content: "Service des Loisirs — Piscine extérieure Saint-Laurent\n\nBonne nouvelle pour les familles ! Du 1er juillet au 15 août inclus, l'accès aux bassins extérieurs, aux couloirs de nage et aux aires de pique-nique devient entièrement gratuit pour tous les résidents de la commune.\n\nPour profiter de cette gratuité estivale, il suffit de présenter à la caisse une pièce d'identité avec photo accompagnée d'une preuve de domicile récente (facture d'électricité ou bail). Les visiteurs extérieurs restent soumis au tarif journalier ordinaire.",
      questionText: "À quelle condition l'entrée est-elle gratuite en été ?",
      options: [
        { id: "A", text: "Prouver qu'on habite dans la commune." },
        { id: "B", text: "Venir en groupe de dix personnes." },
        { id: "C", text: "Participer à une compétition." },
        { id: "D", text: "Acheter un maillot sur place." }
      ],
      correct: "A",
      explanation: "La gratuité est accordée sur preuve de résidence."
    }
  ],
  8: [
    {
      title: "Avis aux voyageurs SNCF/VIA Rail",
      content: "Information trafic ferroviaire — Ligne Montréal–Québec\n\nEn raison d'importants travaux nocturnes de maintenance et de modernisation sur les voies entre Montréal et Québec durant toute la semaine prochaine, la circulation ferroviaire sera modifiée après 21h30.\n\nLe dernier train du soir au départ de la Gare Centrale est remplacé sans frais supplémentaires par un autocar direct confortable qui attendra les voyageurs munis d'un billet valide sur le parvis nord de la gare dès 21h45.",
      questionText: "Comment voyagent les passagers du dernier train ?",
      options: [
        { id: "A", text: "En autocar direct." },
        { id: "B", text: "En avion régional." },
        { id: "C", text: "Le trajet est supprimé sans alternative." },
        { id: "D", text: "À pied jusqu'à la gare voisine." }
      ],
      correct: "A",
      explanation: "Un autocar direct assure la liaison."
    },
    {
      title: "Courriel - Confirmation de commande",
      content: "Service d'expédition — Boutique Boréal\n\nBonjour,\n\nNous avons le plaisir de vous informer que votre commande n° 8942 vient d'être remise au transporteur et devrait arriver à votre domicile entre jeudi et vendredi matin. Vous pouvez suivre chaque étape de son acheminement en cliquant sur le lien figurant dans votre espace client.\n\nSi vous êtes absent lors du passage du livreur, le colis sera automatiquement déposé dès 16h00 au point relais du boulevard Rosemont, où il restera conservé dix jours.",
      questionText: "Où ira le colis en cas d'absence ?",
      options: [
        { id: "A", text: "Au point relais du boulevard Rosemont." },
        { id: "B", text: "Il sera renvoyé directement à l'usine." },
        { id: "C", text: "Dans le jardin devant la porte." },
        { id: "D", text: "Au commissariat." }
      ],
      correct: "A",
      explanation: "Le colis attendra au point relais indiqué."
    },
    {
      title: "Annonce de covoiturage",
      content: "Trajet régulier Ottawa → Montréal (ce vendredi)\n\nBonjour à tous, je fais la route en voiture d'Ottawa à Montréal ce vendredi avec un départ prévu à 17h15 précises devant la station de métro-train centrale. Je propose trois places disponibles dans une berline spacieuse, climatisée et non-fumeur.\n\nEn raison de la taille limitée du coffre et afin d'assurer le confort de chacun, un seul bagage cabine par personne est autorisé uniquement. Arrivée prévue à la station Berri-UQAM vers 19h30.",
      questionText: "Quelle restriction indique le conducteur ?",
      options: [
        { id: "A", text: "Un seul bagage cabine autorisé par passager." },
        { id: "B", text: "Les passagers doivent conduire à tour de rôle." },
        { id: "C", text: "Interdiction de parler durant le trajet." },
        { id: "D", text: "Départ à minuit." }
      ],
      correct: "A",
      explanation: "Le coffre limite chaque passager à un bagage cabine."
    },
    {
      title: "Article court - Marché nocturne",
      content: "Agenda estival — Les Rendez-vous du Port\n\nTout au long du mois de juillet, la promenade du Vieux-Port s'anime dès la tombée du jour dans une atmosphère familiale et musicale. Chaque vendredi soir de juillet, une quarantaine d'artisans locaux exposent bijoux faits main, céramiques contemporaines, savons naturels et spécialités culinaires régionales sous les guirlandes de lampions.\n\nLes visiteurs peuvent flâner tranquillement entre les stands jusqu'à 23h00 tout en profitant de concerts acoustiques gratuits au bord de l'eau.",
      questionText: "Quand se tient ce marché artisanal ?",
      options: [
        { id: "A", text: "Les vendredis soir en juillet jusqu'à 23h00." },
        { id: "B", text: "Tous les lundis matin de l'hiver." },
        { id: "C", text: "Une fois par an en décembre." },
        { id: "D", text: "Uniquement le dimanche midi." }
      ],
      correct: "A",
      explanation: "Il a lieu chaque vendredi soir de juillet."
    },
    {
      title: "Message d'une salle de sport",
      content: "Info membres — Club Athlétique Nord\n\nL'été approche et vous prévoyez de partir en vacances ou en déplacement professionnel pendant plus de trois semaines consécutives ? Ne payez pas votre abonnement sportif pendant votre absence !\n\nPour simplifier vos démarches, vous pouvez désormais suspendre votre abonnement sans frais ni justificatif médical directement depuis votre espace membre en ligne, au moins 72 heures avant votre départ. Vos prélèvements reprendront automatiquement à votre retour.",
      questionText: "Comment suspendre son abonnement pendant les vacances ?",
      options: [
        { id: "A", text: "Via son espace membre sur Internet." },
        { id: "B", text: "En envoyant une lettre recommandée payante." },
        { id: "C", text: "C'est impossible." },
        { id: "D", text: "En payant 50 dollars de frais." }
      ],
      correct: "A",
      explanation: "La suspension gratuite s'effectue depuis l'espace membre en ligne."
    }
  ],
  9: [
    {
      title: "Lettre d'un propriétaire",
      content: "Objet : Visite annuelle de sécurité dans votre logement\n\nBonjour Mme Lavoie,\n\nConformément aux clauses de sécurité de notre bail locatif et aux exigences du service municipal des incendies, une équipe technique spécialisée passera inspecter et tester les piles de tous les détecteurs de fumée de l'immeuble le mardi 10 octobre vers 10h00.\n\nL'intervention dure moins de dix minutes par appartement. Si vous ne pouvez pas être présente à ce moment-là, merci de me prévenir afin que j'accompagne les techniciens.",
      questionText: "Pourquoi une équipe vient-elle le 10 octobre ?",
      options: [
        { id: "A", text: "Pour vérifier les détecteurs de fumée." },
        { id: "B", text: "Pour repeindre le couloir." },
        { id: "C", text: "Pour installer la télévision." },
        { id: "D", text: "Pour changer la serrure." }
      ],
      correct: "A",
      explanation: "Le passage vise l'inspection des détecteurs de fumée."
    },
    {
      title: "Annonce culturelle - Concours photo",
      content: "Service Culturel — Grand Concours Photographique Municipal\n\nLa mairie invite chaleureusement tous les photographes amateurs résidant sur le territoire à soumettre jusqu'à trois clichés originaux sur le thème « L'hiver dans nos quartiers » avant le 15 février. Toutes les techniques numériques et argentiques sont acceptées, sans retouche excessive.\n\nUn jury composé d'artistes et d'habitants sélectionnera les dix meilleures photographies, qui seront imprimées en grand format et exposées dans le hall principal de la mairie pendant tout le printemps.",
      questionText: "Quelle récompense attend les dix gagnants ?",
      options: [
        { id: "A", text: "Leurs photos seront exposées à la mairie." },
        { id: "B", text: "Un voyage autour du monde." },
        { id: "C", text: "Un emploi de journaliste." },
        { id: "D", text: "Une somme de dix mille dollars." }
      ],
      correct: "A",
      explanation: "Les dix meilleurs clichés feront l'objet d'une exposition."
    },
    {
      title: "Bulletin de club de lecture",
      content: "Les Amis du Roman — Rencontre mensuelle\n\nChers membres et curieux,\n\nCe mois-ci, notre soirée d'échange conviviale porte autour du célèbre roman « La Vie devant soi ». Nous nous retrouverons ce jeudi soir dès 19h00 dans la salle verrière de la bibliothèque municipale autour d'un thé chaud et de biscuits.\n\nNote importante pour les nouveaux participants : même si vous n'avez pas encore eu le temps de finir le livre, vous êtes tout à fait les bienvenus pour écouter et partager vos premières impressions.",
      questionText: "Que précise le club pour venir jeudi soir ?",
      options: [
        { id: "A", text: "Il n'est pas obligatoire d'avoir terminé la lecture." },
        { id: "B", text: "Il faut passer un examen écrit à l'entrée." },
        { id: "C", text: "Seuls les auteurs publiés entrent." },
        { id: "D", text: "Il faut apporter dix livres à donner." }
      ],
      correct: "A",
      explanation: "On peut participer même sans avoir fini le roman."
    },
    {
      title: "Annonce d'atelier vélo",
      content: "Association Roue Libre — Atelier mécanique participatif\n\nVotre chaîne saute ou vos freins grincent dès qu'il pleut ? Apprenez à régler vous-même vos freins, changer un câble et réparer une crevaison lors de nos ateliers participatifs ouverts tous les samedis matin de 9h30 à 12h30.\n\nNos mécaniciens bénévoles mettent outils professionnels et conseils pratiques à votre disposition. L'atelier fonctionne à prix libre et conscient selon vos moyens, afin que l'entretien du vélo reste accessible à tous.",
      questionText: "Quel est le tarif demandé pour l'atelier ?",
      options: [
        { id: "A", text: "Chacun donne selon ses moyens." },
        { id: "B", text: "Un tarif fixe de 80 dollars." },
        { id: "C", text: "Réservé aux vendeurs de cycles." },
        { id: "D", text: "Un abonnement annuel obligatoire." }
      ],
      correct: "A",
      explanation: "Le 'prix libre' laisse chacun contribuer à sa mesure."
    },
    {
      title: "Courriel - Changement d'adresse bancaire",
      content: "Objet : Rappel important suite à un déménagement\n\nCher client,\n\nAfin d'éviter tout retard ou erreur dans la réception de vos relevés confidentiels et du renouvellement de vos cartes bancaires, nous vous recommandons vivement de mettre à jour votre nouvelle adresse postale dans les 15 jours suivant votre déménagement.\n\nCette opération sécurisée prend moins de trois minutes depuis votre espace bancaire en ligne ou par téléphone auprès de votre conseiller habituel.",
      questionText: "Que recommande la banque après un déménagement ?",
      options: [
        { id: "A", text: "Actualiser son adresse rapidement." },
        { id: "B", text: "Fermer son compte bancaire." },
        { id: "C", text: "Détruire sa carte bleue." },
        { id: "D", text: "Attendre deux ans avant de prévenir." }
      ],
      correct: "A",
      explanation: "Elle invite à modifier l'adresse sous 15 jours."
    }
  ],
  10: [
    {
      title: "Article court - Jardins sur les toits",
      content: "Éducation et environnement à Montréal\n\nÀ Montréal, une douzaine d'écoles primaires et secondaires ont aménagé durant les deux dernières années de véritables potagers éducatifs sur leur toit plat ensoleillé. Encadrés par des agronomes et leurs enseignants, les élèves sèment radis, laitues et fines herbes dès le mois de mai.\n\nIls y apprennent concrètement le cycle naturel des plantes et la biologie tout en récoltant chaque automne des légumes frais, qui sont ensuite cuisinés et servis directement à la cantine scolaire.",
      questionText: "À quoi servent les légumes récoltés sur les toits des écoles ?",
      options: [
        { id: "A", text: "Ils sont cuisinés à la cantine de l'école." },
        { id: "B", text: "Ils sont exportés par bateau." },
        { id: "C", text: "Ils sont vendus dans des hôtels de luxe." },
        { id: "D", text: "Ils restent sur place sans être mangés." }
      ],
      correct: "A",
      explanation: "La récolte alimente directement la cantine scolaire."
    },
    {
      title: "Courriel - Enquête de satisfaction",
      content: "Objet : Votre avis compte pour nous !\n\nBonjour,\n\nToute notre équipe vous remercie chaleureusement d'avoir visité notre grande exposition temporaire consacrée à l'architecture nordique la semaine dernière. Nous espérons que la visite des galeries et les documents explicatifs ont répondu à vos attentes.\n\nPrenez seulement deux minutes pour répondre à notre court questionnaire anonyme en ligne : vos remarques et suggestions concrètes nous aideront grandement à améliorer la qualité de notre accueil lors des prochains événements.",
      questionText: "Dans quel but ce questionnaire est-il envoyé ?",
      options: [
        { id: "A", text: "Améliorer la qualité de l'accueil grâce aux avis." },
        { id: "B", text: "Facturer un supplément aux visiteurs." },
        { id: "C", text: "Recruter des gardiens de nuit." },
        { id: "D", text: "Fermer le musée pendant l'hiver." }
      ],
      correct: "A",
      explanation: "Les retours servent à améliorer l'accueil."
    },
    {
      title: "Annonce de festival gastronomique",
      content: "Festival Saveurs de Rue — Édition d'automne\n\nVenez goûter aux spécialités variées de vingt camions-restaurants venus de toute la région ce week-end, samedi et dimanche de 11h00 à 21h00, sur la grande esplanade du centre-ville ! L'entrée sur le site est entièrement libre.\n\nQue les gourmands se rassurent face aux caprices de la météo : en cas de pluie, de grands chapiteaux couverts et chauffés avec tables familiales protégeront confortablement l'ensemble du public.",
      questionText: "Qu'est-il prévu s'il pleut ?",
      options: [
        { id: "A", text: "Des chapiteaux couverts accueilleront les visiteurs." },
        { id: "B", text: "L'événement sera annulé." },
        { id: "C", text: "Tous les plats seront gratuits." },
        { id: "D", text: "Le festival aura lieu dans un parking souterrain." }
      ],
      correct: "A",
      explanation: "Des tentes couvertes abriteront le public."
    },
    {
      title: "Note interne - Économies d'énergie",
      content: "Note de service à l'ensemble du personnel — Direction des Immeubles\n\nDans le cadre de notre programme annuel de réduction de l'empreinte énergétique de nos bureaux, nous comptons sur l'implication quotidienne de chaque équipe.\n\nMerci de bien vouloir penser systématiquement à éteindre les écrans de présentation, projecteurs et lumières principales lorsque vous quittez une salle de réunion inoccupée en fin de séance ou le soir. Ces gestes simples permettent de réduire sensiblement la consommation électrique du bâtiment.",
      questionText: "Quel geste simple est demandé au personnel ?",
      options: [
        { id: "A", text: "Couper lumières et écrans quand une salle se vide." },
        { id: "B", text: "Travailler dans le noir toute la journée." },
        { id: "C", text: "Apporter des bougies au bureau." },
        { id: "D", text: "Débrancher les réfrigérateurs." }
      ],
      correct: "A",
      explanation: "Éteindre le matériel lorsqu'on quitte une salle."
    },
    {
      title: "Annonce de colocation",
      content: "Chambre meublée à louer — Quartier Plateau-Mont-Royal\n\nBelle grande chambre calme et entièrement meublée (lit double, bureau, armoire) à louer dans un appartement lumineux au 2e étage, partagé avec deux étudiantes universitaires sérieuses et respectueuses. Cuisine équipée et salle de bain moderne en commun.\n\nL'immeuble est situé à trois minutes à pied de la station de métro et des épiceries. Bail officiel de dix mois allant de septembre à juin, logement strictement non-fumeur sans animaux.",
      questionText: "Quelle est la durée du bail proposée ?",
      options: [
        { id: "A", text: "Dix mois, de septembre à juin." },
        { id: "B", text: "Trois jours seulement." },
        { id: "C", text: "Cinq années fixes." },
        { id: "D", text: "Uniquement le mois d'août." }
      ],
      correct: "A",
      explanation: "Le bail couvre de septembre à juin."
    }
  ],
  11: [
    {
      title: "Annonce de mairie - Compostage",
      content: "Service Environnement — Campagne Compostage Maison\n\nBonne nouvelle pour les jardiniers et les familles : tous les foyers de la commune souhaitant obtenir un bac de compostage domestique en bois recyclé gratuitement peuvent en faire la demande en ligne sur le site de la mairie avant le 30 mai.\n\nLes bacs seront distribués aux ateliers municipaux les deux samedis suivants. Une brève démonstration pratique d'utilisation de quinze minutes aura lieu sur place lors du retrait du matériel.",
      questionText: "Que recevront les citoyens lors du retrait du bac ?",
      options: [
        { id: "A", text: "Une courte démonstration d'utilisation." },
        { id: "B", text: "Une amende de 20 dollars." },
        { id: "C", text: "Un sac de ciment." },
        { id: "D", text: "Un abonnement de métro." }
      ],
      correct: "A",
      explanation: "Une démonstration accompagne la remise du composteur."
    },
    {
      title: "Critique de spectacle",
      content: "Critique théâtrale — « Le Voyageur d'hiver » au Théâtre du Nouveau Monde\n\nLa nouvelle création mise en scène cette semaine réservait de belles surprises aux spectateurs attentifs. Malgré une première scène d'exposition un peu lente dans le rythme des dialogues, la jeune troupe d'acteurs a rapidement conquis toute la salle par son humour fin et sa complicité palpable.\n\nIl convient surtout de saluer l'ingéniosité remarquable des décors amovibles qui, grâce à un jeu de panneaux pivotants, se transforment complètement en un clin d'œil d'un salon bourgeois à une gare animée.",
      questionText: "Quel aspect technique de la pièce le critique loue-t-il ?",
      options: [
        { id: "A", text: "L'ingéniosité des décors transformables." },
        { id: "B", text: "La longueur excessive de l'entracte." },
        { id: "C", text: "L'absence totale d'humour." },
        { id: "D", text: "La musique très bruyante." }
      ],
      correct: "A",
      explanation: "Il salue les décors ingénieux et rapides à transformer."
    },
    {
      title: "Message - Cours de langue en ligne",
      content: "Assistance pédagogique — École des Langues Vivantes\n\nChers apprenants,\n\nVous êtes nombreux à suivre nos séances interactives à distance chaque mardi et jeudi soir. En cas de problème de connexion ou de difficulté technique vous empêchant de rejoindre la classe virtuelle de ce soir, ne paniquez pas : écrivez simplement un message au support technique en indiquant votre numéro d'élève.\n\nDe plus, chaque séance est intégralement enregistrée et déposée sur votre espace étudiant pour que vous puissiez réviser librement dès le lendemain.",
      questionText: "Comment les absents pour panne technique pourront-ils rattraper ?",
      options: [
        { id: "A", text: "En regardant l'enregistrement du cours." },
        { id: "B", text: "Le cours est définitivement perdu." },
        { id: "C", text: "Ils devront repayer l'inscription." },
        { id: "D", text: "En se rendant dans un autre pays." }
      ],
      correct: "A",
      explanation: "L'enregistrement vidéo reste disponible pour réviser."
    },
    {
      title: "Offre d'abonnement presse",
      content: "Journal Le Quotidien — Offre Spéciale Découverte Numérique\n\nSuivez toute l'actualité nationale, culturelle et économique vérifiée par nos journalistes où que vous soyez ! Profitez dès aujourd'hui de notre offre découverte : bénéficiez de 3 mois complets d'accès illimité à tous nos articles numériques, archives et infolettres matinales pour seulement 3 dollars au total.\n\nCet abonnement sans engagement reste librement résiliable en un clic à tout moment depuis votre profil en ligne.",
      questionText: "Quelle liberté garantit cette offre ?",
      options: [
        { id: "A", text: "Pouvoir résilier facilement à tout moment." },
        { id: "B", text: "Un engagement obligatoire de deux ans." },
        { id: "C", text: "Recevoir cinq journaux papier par jour." },
        { id: "D", text: "Payer 30 dollars par semaine dès le début." }
      ],
      correct: "A",
      explanation: "La résiliation s'effectue librement en un clic."
    },
    {
      title: "Information santé publique",
      content: "Direction régionale de la Santé publique — Campagne automnale\n\nLa campagne annuelle de vaccination gratuite contre la grippe saisonnière débute ce lundi dans l'ensemble des cliniques locales et des pharmacies participantes de la région. Ce vaccin est particulièrement recommandé aux personnes âgées, aux femmes enceintes ainsi qu'aux travailleurs du secteur médical.\n\nAfin de garantir un accueil rapide et d'éviter une longue attente debout dans les couloirs, les autorités sanitaires conseillent fortement de prendre rendez-vous à l'avance en ligne.",
      questionText: "Pourquoi conseille-t-on de réserver en ligne ?",
      options: [
        { id: "A", text: "Pour ne pas attendre sur place." },
        { id: "B", text: "Pour payer moins cher." },
        { id: "C", text: "Parce que les pharmacies sont fermées le lundi." },
        { id: "D", text: "Pour choisir son propre laboratoire." }
      ],
      correct: "A",
      explanation: "Le rendez-vous en ligne évite les files d'attente."
    }
  ],
  12: [
    {
      title: "Article - Réseau de chaleur géothermique",
      content: "Transition énergétique urbaine à Ottawa\n\nInauguré ce printemps en périphérie d'Ottawa, un tout nouveau quartier écologique comptant près de 800 logements vient d'abandonner totalement les chaudières traditionnelles au gaz et les combustibles fossiles.\n\nPour assurer le confort thermique des appartements même lors des hivers les plus rigoureux, les urbanistes ont conçu un réseau collectif utilisant l'énergie géothermique puisée à 150 mètres sous terre, offrant une chaleur constante, silencieuse et propre tout au long de l'année.",
      questionText: "D'où provient le chauffage de cet écoquartier ?",
      options: [
        { id: "A", text: "De la chaleur souterraine (géothermie)." },
        { id: "B", text: "D'une centrale au charbon." },
        { id: "C", text: "Du gaz naturel importé." },
        { id: "D", text: "De radiateurs au bois." }
      ],
      correct: "A",
      explanation: "L'énergie provient de forages géothermiques à 150 mètres."
    },
    {
      title: "Témoignage - Télétravail à la campagne",
      content: "Récit de reconversion territoriale\n\nPendant dix ans, j'ai habité en banlieue métropolitaine en passant mes journées entre les réunions au bureau et les autoroutes encombrées. Depuis notre installation en région rurale l'automne dernier, l'arrivée récente de la fibre optique haute vitesse jusque dans notre village a complètement changé mon équilibre de vie.\n\nJe travaille à distance dans d'excellentes conditions, j'économise désormais deux heures de route quotidiennes stressantes et j'ai enfin le temps de participer activement aux activités associatives du village.",
      questionText: "Qu'a gagné cette personne en quittant la métropole ?",
      options: [
        { id: "A", text: "Deux heures par jour et une meilleure intégration locale." },
        { id: "B", text: "Une connexion Internet beaucoup plus lente." },
        { id: "C", text: "Quatre heures d'embouteillages." },
        { id: "D", text: "L'obligation de changer de métier." }
      ],
      correct: "A",
      explanation: "Elle a supprimé ses longs trajets quotidiens."
    },
    {
      title: "Annonce - Bourse aux vélos",
      content: "Grande Bourse aux Vélos de Printemps — Samedi au Gymnase Nord\n\nVous avez un vélo d'enfant devenu trop petit ou une bicyclette inutilisée au garage ? Venez lui offrir une seconde vie tout en faisant des économies !\n\nDéposez vos anciens vélos en bon état le matin même entre 8h00 et 11h00 à l'accueil du gymnase : nos mécaniciens bénévoles vérifient les freins, estiment un prix juste avec vous et mettent le cycle en vente l'après-midi. En cas d'achat, 90 % du montant de la vente vous sont directement reversés.",
      questionText: "Quelle part du prix de vente revient au vendeur ?",
      options: [
        { id: "A", text: "90 % du prix." },
        { id: "B", text: "10 % du prix." },
        { id: "C", text: "La moitié exactement." },
        { id: "D", text: "Rien, c'est un don total." }
      ],
      correct: "A",
      explanation: "Le vendeur récupère 90 % de la somme vendue."
    },
    {
      title: "Note - Bibliothèque sonore",
      content: "Culture accessible — Nouveautés à la Bibliothèque Sonore\n\nParce que le plaisir de la littérature et l'accès à l'information doivent être ouverts à tous sans obstacle, notre fonds de livres enregistrés en format audio s'enrichit ce trimestre de 200 nouveaux titres francophones contemporains et classiques.\n\nCe service gratuit de prêt numérique et sur CD est destiné en priorité aux personnes malvoyantes, aveugles ou dyslexiques rencontrant des difficultés face à la lecture imprimée.",
      questionText: "À quel public ce service s'adresse-t-il prioritairement ?",
      options: [
        { id: "A", text: "Aux personnes malvoyantes ou dyslexiques." },
        { id: "B", text: "Uniquement aux musiciens professionnels." },
        { id: "C", text: "Aux touristes ne parlant pas français." },
        { id: "D", text: "Aux éditeurs de bandes dessinées." }
      ],
      correct: "A",
      explanation: "Il vise d'abord les personnes rencontrant des difficultés de lecture visuelle."
    },
    {
      title: "Article court - Cafés littéraires",
      content: "Tendances culturelles en centre-ville\n\nÀ rebours du commerce rapide impersonnel, un nouveau modèle de commerce indépendant fleurit dans plusieurs quartiers animés depuis quelques années : les cafés littéraires. Mi-librairies spécialisées mi-salons de thé chaleureux, ces établissements mettent l'accent sur la lenteur et la rencontre humaine.\n\nIls attirent particulièrement les lecteurs qui aiment feuilleter tranquillement un roman ou un essai dans un fauteuil confortable autour d'un chocolat chaud avant d'échanger des conseils personnalisés avec des libraires passionnés.",
      questionText: "Qu'est-ce qui attire les clients dans ces cafés littéraires ?",
      options: [
        { id: "A", text: "Lire confortablement et discuter conseils avec les libraires." },
        { id: "B", text: "Acheter des électroménagers." },
        { id: "C", text: "Travailler dans un bruit de discothèque." },
        { id: "D", text: "Emprunter gratuitement des ordinateurs de jeu." }
      ],
      correct: "A",
      explanation: "L'atmosphère détendue mêlant lecture et conseils."
    }
  ],
  13: [
    {
      title: "Communiqué - Sécurité des sentiers",
      content: "Parc Naturel Régional — Avis aux randonneurs\n\nSuite aux importantes chutes de pluie suivies d'un épisode de gel matinal intense cette nuit, plusieurs secteurs rocheux en altitude présentent actuellement des plaques de glace particulièrement glissantes.\n\nPar mesure de précaution pour la sécurité des visiteurs, l'accès au sentier escarpé menant au belvédère nord est temporairement fermé jusqu'à nouvel ordre et à la fonte complète. En revanche, l'ensemble des larges sentiers forestiers aménagés au bord de la rivière restent entièrement praticables et ouverts à la promenade.",
      questionText: "Quel parcours demeure ouvert aux promeneurs ?",
      options: [
        { id: "A", text: "Les sentiers le long de la rivière." },
        { id: "B", text: "Le belvédère nord." },
        { id: "C", text: "L'ensemble du parc est fermé." },
        { id: "D", text: "Le sommet de la falaise glacée." }
      ],
      correct: "A",
      explanation: "Seul le belvédère nord ferme ; les sentiers de la rivière restent ouverts."
    },
    {
      title: "Courriel - Remboursement d'atelier",
      content: "Centre des Arts — Suivi de votre inscription\n\nBonjour,\n\nNous vous remercions pour votre vif intérêt envers nos ateliers créatifs d'automne. Victime de son succès, le cours d'initiation à la poterie de ce samedi affiche malheureusement complet depuis hier soir suite à une forte demande simultanée.\n\nSoyez rassurée : nous avons immédiatement annulé votre débit bancaire afin qu'aucune somme ne soit prélevée, et nous avons placé votre nom en tête de liste prioritaire sur la prochaine session qui débutera en novembre.",
      questionText: "Qu'a fait l'organisme suite au manque de place ?",
      options: [
        { id: "A", text: "Annulé le prélèvement et inscrit la personne prioritaire en novembre." },
        { id: "B", text: "Gardé l'argent pour une autre activité obligatoire." },
        { id: "C", text: "Banni définitivement la personne des cours." },
        { id: "D", text: "Doublé la taille du cours sans chaise." }
      ],
      correct: "A",
      explanation: "Le paiement est annulé avec priorité pour le mois suivant."
    },
    {
      title: "Article - Réduction du bruit en restauration",
      content: "Gastronomie et confort acoustique\n\nQui n'a jamais quitté un restaurant branché avec un mal de tête après avoir dû hausser la voix toute la soirée pour se faire entendre au-dessus du brouhaha ambiant ? Les grandes surfaces vitrées et les sols en béton amplifient souvent les conversations.\n\nPour remédier à cette gêne fréquente, de plus en plus de restaurateurs collaborent avec des ingénieurs pour installer discrètement des panneaux acoustiques absorbants sous les tables et aux plafonds, permettant enfin aux convives de s'entendre parler posément sans crier.",
      questionText: "Pourquoi les restaurants adoptent-ils ces panneaux acoustiques ?",
      options: [
        { id: "A", text: "Pour permettre aux clients de discuter confortablement." },
        { id: "B", text: "Pour accélérer le lavage des assiettes." },
        { id: "C", text: "Pour chauffer la salle l'hiver." },
        { id: "D", text: "Pour diffuser la musique deux fois plus fort." }
      ],
      correct: "A",
      explanation: "Ils amortissent le bruit ambiant pour le confort des conversations."
    },
    {
      title: "Annonce de recrutement bénévole",
      content: "Réseau Entraide Citoyenne — Devenez parrain d'accueil !\n\nVous habitez la région depuis plusieurs années, vous parlez couramment français et vous aimez faire de nouvelles rencontres humaines ? Notre association recherche des habitants disponibles pour accompagner l'intégration des familles et étudiants nouvellement arrivés dans notre ville.\n\nEn devenant parrain ou marraine bénévole seulement deux heures par mois selon votre emploi du temps, vous aiderez concrètement un nouveau venu à découvrir la bibliothèque, les marchés et les services municipaux.",
      questionText: "En quoi consiste l'engagement demandé ?",
      options: [
        { id: "A", text: "Guider des nouveaux arrivants deux heures par mois." },
        { id: "B", text: "Héberger une famille pendant cinq ans." },
        { id: "C", text: "Travailler 35 heures non payées." },
        { id: "D", text: "Corriger des copies d'université." }
      ],
      correct: "A",
      explanation: "Deux heures mensuelles pour orienter les nouveaux venus."
    },
    {
      title: "Information - Transport de vélos",
      content: "Société de Transport Métropolitain — Règlement d'accès des vélos\n\nAfin de faciliter la combinaison du vélo et des transports collectifs sans gêner la circulation des voyageurs lors des grands flux quotidiens, des règles simples encadrent l'accès des bicyclettes dans les rames de métro.\n\nLes vélos non pliants sont librement admis toute la semaine en dehors des heures de pointe du matin (7h–9h) et de fin d'après-midi (16h–18h). Par mesure de sécurité, les cyclistes doivent impérativement embarquer par les portes de la première voiture uniquement.",
      questionText: "Quand un cycliste peut-il monter avec son vélo dans le métro ?",
      options: [
        { id: "A", text: "En dehors des heures de pointe, dans le premier wagon." },
        { id: "B", text: "À 8h15 du matin dans n'importe quelle voiture." },
        { id: "C", text: "Uniquement le 1er janvier." },
        { id: "D", text: "Jamais, même le week-end." }
      ],
      correct: "A",
      explanation: "Accès limité hors heures de pointe et en tête de rame."
    }
  ],
  14: [
    {
      title: "Article - Ferme pédagogique urbaine",
      content: "Installée depuis deux ans au milieu des grands immeubles de banlieue, la ferme du quartier surprend souvent les nouveaux visiteurs. Sur près d'un demi-hectare, poules, chèvres naines et plusieurs ruches permettent aux enfants et aux adultes citadins de découvrir concrètement l'origine de leur alimentation quotidienne.\n\nEn plus des ateliers scolaires organisés chaque semaine, l'équipe jardinière récupère et composte tous les déchets végétaux des cantines voisines pour nourrir les potagers collectifs sans engrais chimiques.",
      questionText: "Quel double rôle remplit cette ferme urbaine ?",
      options: [
        { id: "A", text: "Éduquer les citadins et valoriser les restes végétaux en compost." },
        { id: "B", text: "Remplacer toutes les grandes fermes céréalières." },
        { id: "C", text: "Vendre des voitures électriques." },
        { id: "D", text: "Fermer les cantines scolaires." }
      ],
      correct: "A",
      explanation: "Pédagogie alimentaire et recyclage des biodéchets locaux."
    },
    {
      title: "Courriel - Retour de garantie",
      content: "Bonjour Monsieur,\n\nNous avons bien enregistré votre demande de prise en charge sous garantie concernant votre robot culinaire acheté le mois dernier. Avant de déposer votre appareil défectueux au point relais le plus proche, merci de retirer soigneusement tous vos accessoires personnels ainsi que les pièces amovibles.\n\nVeuillez ensuite emballer le bloc moteur dans un carton solide et coller bien à plat sur le dessus l'étiquette prépayée que vous trouverez en pièce jointe de ce message : aucun frais postal ne vous sera demandé.",
      questionText: "Combien coûte le renvoi de l'appareil défectueux ?",
      options: [
        { id: "A", text: "Rien, l'étiquette est prépayée." },
        { id: "B", text: "25 dollars de timbre." },
        { id: "C", text: "Le prix de l'appareil neuf." },
        { id: "D", text: "10 dollars par kilo." }
      ],
      correct: "A",
      explanation: "L'étiquette jointe prend en charge les frais de port."
    },
    {
      title: "Annonce culturelle - Nuit des musées",
      content: "Avis aux curieux et aux amateurs de sorties originales ! Ce samedi, de 19h00 à minuit, quinze musées et galeries de la métropole ouvrent exceptionnellement leurs portes gratuitement au grand public pour la Nuit des musées.\n\nPour fêter l'événement en famille ou entre amis, les visiteurs pourront profiter de parcours nocturnes insolites, notamment des visites guidées éclairées uniquement à la lampe torche ainsi que de courts concerts acoustiques au cœur des salles d'exposition.",
      questionText: "Qu'a de particulier cette soirée ?",
      options: [
        { id: "A", text: "Gratuité nocturne et animations insolites dans quinze musées." },
        { id: "B", text: "Fermeture exceptionnelle dès 16h00." },
        { id: "C", text: "Tarifs doublés après 19h00." },
        { id: "D", text: "Interdiction de la musique." }
      ],
      correct: "A",
      explanation: "Ouverture nocturne gratuite avec animations spéciales."
    },
    {
      title: "Consigne - Entretien d'hiver",
      content: "Avis important aux automobilistes du secteur résidentiel.\n\nLorsque les services municipaux procèdent au grand déneigement de votre rue pendant la nuit après une forte chute de neige, des panneaux temporaires équipés de feux orange clignotants sont allumés dès 19h00 le long des trottoirs. Ces signaux interdisent formellement tout stationnement sur la chaussée jusqu'à 7h00 le lendemain matin afin de laisser passer les chasse-neige, sous peine de remorquage immédiat à vos frais.",
      questionText: "Que signalent les feux orange clignotants ?",
      options: [
        { id: "A", text: "L'interdiction temporaire de stationner pendant le déneigement." },
        { id: "B", text: "Une fête de quartier nocturne." },
        { id: "C", text: "L'ouverture du stationnement gratuit." },
        { id: "D", text: "La panne des feux de circulation." }
      ],
      correct: "A",
      explanation: "Ils avertissent d'un déneigement exigeant de libérer la chaussée."
    },
    {
      title: "Témoignage - Service d'autopartage",
      content: "Pendant dix ans, j'ai gardé ma vieille berline garée dans la rue alors que je vais travailler tous les jours en métro. L'an passé, j'ai décidé de la vendre et de m'inscrire à un service local d'autopartage pour mes courses encombrantes ou mes excursions du week-end.\n\nBilan après douze mois : en comptant les primes d'assurance, les réparations imprévues, les pneus d'hiver et la vignette de stationnement, j'économise près de 4 000 dollars par an sans perdre en liberté.",
      questionText: "Quel avantage financier met en avant l'auteur ?",
      options: [
        { id: "A", text: "D'importantes économies d'assurance, d'entretien et de parking." },
        { id: "B", text: "Pouvoir acheter deux voitures neuves par an." },
        { id: "C", text: "La gratuité complète des vols aériens." },
        { id: "D", text: "Une baisse de son loyer mensuel." }
      ],
      correct: "A",
      explanation: "Ne plus posséder de véhicule supprime de lourds frais fixes."
    }
  ],
  15: [
    {
      title: "Article - Réhabilitation d'une gare",
      content: "Construite en brique rouge au début du siècle dernier, l'ancienne gare ferroviaire du centre-bourg était restée désaffectée et fermée au public depuis près de trente ans. Après dix-huit mois de travaux respectueux de sa façade historique, le bâtiment retrouve enfin une seconde vie très animée.\n\nTransformée en véritable maison citoyenne, l'ancienne gare regroupe désormais sous un même toit une crèche municipale de quarante places, un marché couvert de producteurs locaux et une lumineuse salle d'exposition culturelle.",
      questionText: "Qu'est devenue cette ancienne gare ?",
      options: [
        { id: "A", text: "Un lieu multifonctionnel mêlant services et culture." },
        { id: "B", text: "Un entrepôt industriel fermé au public." },
        { id: "C", text: "Un parking à étages." },
        { id: "D", text: "Elle a été détruite." }
      ],
      correct: "A",
      explanation: "Elle accueille désormais crèche, marché et expositions."
    },
    {
      title: "Message de syndic",
      content: "Chers copropriétaires et locataires,\n\nÀ l'approche de la vague de froid annoncée pour les deux prochaines semaines, nous rappelons une règle essentielle à tous les résidents qui s'absentent pour les vacances ou un déplacement hivernal. Afin d'éviter le gel et l'éclatement des canalisations d'eau le long des murs extérieurs, il est strictement interdit de couper complètement votre chauffage.\n\nVeillez donc à maintenir l'ensemble de vos radiateurs réglés au minimum à 15 °C durant toute la durée de votre absence.",
      questionText: "Quel risque prévient cette consigne ?",
      options: [
        { id: "A", text: "Le gel et la rupture des tuyaux d'eau." },
        { id: "B", text: "Une facture d'électricité trop basse." },
        { id: "C", text: "La surchauffe de l'immeuble." },
        { id: "D", text: "L'entrée d'oiseaux par la fenêtre." }
      ],
      correct: "A",
      explanation: "Laisser un chauffage minimal empêche les tuyaux de geler."
    },
    {
      title: "Annonce - Salon de l'emploi",
      content: "Vous cherchez un premier emploi, une réorientation professionnelle ou un poste qualifié près de chez vous ? Le grand Salon régional de l'emploi et des carrières se tiendra ce jeudi de 10h à 18h au Palais des congrès, avec entrée libre sans inscription préalable.\n\nPlus de 60 employeurs actifs dans les secteurs de la santé, du génie civil et de l'éducation rencontreront directement les candidats sur place. Pensez à apporter plusieurs copies imprimées de votre CV afin de les remettre à différents recruteurs.",
      questionText: "Quel conseil pratique donne l'annonce aux chercheurs d'emploi ?",
      options: [
        { id: "A", text: "Venir avec plusieurs exemplaires imprimés de leur CV." },
        { id: "B", text: "Attendre d'être contacté l'an prochain." },
        { id: "C", text: "Envoyer une lettre anonyme." },
        { id: "D", text: "Payer 50 dollars pour entrer." }
      ],
      correct: "A",
      explanation: "Apporter plusieurs copies de son CV pour les employeurs."
    },
    {
      title: "Article - Lecture partagée intergénérationnelle",
      content: "Dans le quartier Saint-Laurent, le mercredi matin est devenu un rendez-vous très attendu autant par les tout-petits que par leurs aînés. Depuis le mois d'octobre, huit retraités bénévoles de l'association des aînés traversent la rue pour venir lire des albums illustrés et raconter des histoires à la maternelle voisine.\n\nInstallés confortablement sur les tapis de la bibliothèque scolaire, ces grands-parents de cœur captivent les enfants et tissent peu à peu des liens chaleureux entre les générations.",
      questionText: "Quel effet produit cette initiative hebdomadaire ?",
      options: [
        { id: "A", text: "Elle rapproche enfants et personnes âgées autour des livres." },
        { id: "B", text: "Elle remplace tous les professeurs des écoles." },
        { id: "C", text: "Elle empêche les enfants de jouer dehors." },
        { id: "D", text: "Elle supprime l'apprentissage de l'écriture." }
      ],
      correct: "A",
      explanation: "Elle tisse un lien affectif intergénérationnel par la lecture."
    },
    {
      title: "Bulletin d'information - Eau du robinet",
      content: "Service municipal de l'aqueduc — Information aux usagers du secteur Nord.\n\nÀ la suite d'une réparation urgente effectuée cette nuit sur la conduite principale d'alimentation, la pression revient progressivement à la normale dans l'ensemble des foyers. Il est toutefois possible que l'eau du robinet paraisse légèrement trouble ou blanchâtre durant quelques heures, sans aucun danger pour la santé.\n\nAvant de la boire ou de cuisiner, laissez simplement couler le robinet d'eau froide pendant deux minutes jusqu'à ce qu'elle redevienne limpide.",
      questionText: "Que faire si l'eau paraît trouble après les travaux ?",
      options: [
        { id: "A", text: "Faire couler l'eau froide deux minutes." },
        { id: "B", text: "Appeler les pompiers immédiatement." },
        { id: "C", text: "Ne plus utiliser l'eau pendant six mois." },
        { id: "D", text: "Ajouter du savon dans le verre." }
      ],
      correct: "A",
      explanation: "Laisser couler deux minutes suffit à clarifier l'eau."
    }
  ],
  16: [
    {
      title: "Article de presse - Mobilité douce",
      content: "Inaugurée au printemps après dix-huit mois de chantier, la nouvelle passerelle piétonne et cyclable reliant les deux rives du fleuve transforme déjà les habitudes quotidiennes des habitants. Jusqu'ici, les cyclistes et les marcheurs hésitaient à emprunter le vieux pont routier voisin, jugé trop étroit, bruyant et exposé aux gaz d'échappement aux heures d'affluence.\n\nSelon le premier bilan dressé par la direction municipale des déplacements, l'ouverture de cet axe sécurisé a rapidement porté ses fruits : le trafic automobile sur le vieux pont a baissé de 14 % en six mois. En réduisant les files de voitures individuelles aux carrefours d'entrée de ville, ce report vers la marche et le vélo a permis de réduire d'autant les retards chroniques des lignes d'autobus, désormais beaucoup plus régulières pour l'ensemble des usagers.",
      questionText: "Quel effet induit la nouvelle passerelle ?",
      options: [
        { id: "A", text: "Moins d'automobiles sur le vieux pont et des bus plus fluides." },
        { id: "B", text: "Davantage d'embouteillages pour les autobus." },
        { id: "C", text: "L'interdiction totale des vélos." },
        { id: "D", text: "La démolition du vieux pont." }
      ],
      correct: "A",
      explanation: "Le report vers le vélo et la marche fluidifie la circulation des bus."
    },
    {
      title: "Chronique - Lutte contre le gaspillage alimentaire",
      content: "Chaque soir, à l'heure de la fermeture, de nombreux commerces alimentaires se retrouvent confrontés à un dilemme frustrant : jeter des pains, des viennoiseries, des fruits mûrs ou des plats préparés encore parfaitement consommables simplement parce qu'ils ne peuvent plus être vendus le lendemain matin. Ce gaspillage représente à la fois une perte financière pour l'artisan et un non-sens écologique majeur.\n\nPour répondre concrètement à ce problème, plusieurs applications mobiles mettent désormais en relation boulangeries, traiteurs et supermarchés de quartier avec les citoyens en fin de journée. Les utilisateurs réservent en deux clics un panier surprise et viennent récupérer à prix réduit les invendus frais encore propres à la consommation, évitant ainsi des tonnes de déchets tout en allégeant leur budget alimentaire hebdomadaire.",
      questionText: "Comment fonctionnent ces applications ?",
      options: [
        { id: "A", text: "Elles permettent d'acheter à bas prix les invendus de fin de journée." },
        { id: "B", text: "Elles jettent les produits dans des décharges spéciales." },
        { id: "C", text: "Elles livrent des repas surgelés importés." },
        { id: "D", text: "Elles imposent aux commerces de fermer à midi." }
      ],
      correct: "A",
      explanation: "Elles écoulent les invendus frais du jour à prix réduit."
    },
    {
      title: "Portrait - Artisanat numérique",
      content: "Installé dans une ancienne menuiserie municipale du quartier des arts, cet atelier collaboratif baptisé « FabLab » ne ressemble ni à une salle de classe traditionnelle ni à une usine fermée. Ouvert à tous sur adhésion modique, l'espace réunit dans une ambiance d'entraide des étudiants en design, des menuisiers expérimentés, des retraités curieux et des inventeurs amateurs.\n\nTous y partagent librement des équipements professionnels habituellement hors de prix pour un particulier, tels que des imprimantes 3D, des fraiseuses numériques et des découpeuses laser. Plutôt que de jeter et de racheter un appareil ménager neuf pour un simple bouton ou une charnière en plastique cassée, les membres viennent modéliser et fabriquer eux-mêmes la pièce manquante sur place, prolongeant ainsi concrètement la durée de vie de leurs objets.",
      questionText: "À quoi sert principalement ce FabLab ?",
      options: [
        { id: "A", text: "Fabriquer ou réparer des pièces grâce à des outils partagés." },
        { id: "B", text: "Vendre des meubles industriels en série." },
        { id: "C", text: "Donner uniquement des cours de cuisine." },
        { id: "D", text: "Entreposer de vieux ordinateurs inutilisés." }
      ],
      correct: "A",
      explanation: "La mutualisation d'outils numériques favorise création et réparation."
    },
    {
      title: "Enquête - Sommeil et travail",
      content: "Longtemps considérée dans le monde professionnel comme un signe de paresse ou de manque d'implication, la pause de récupération au milieu de la journée change progressivement de statut dans les organisations modernes. D'après une récente enquête menée auprès de trois cents employeurs du secteur tertiaire, une entreprise sur trois propose désormais une salle de micro-sieste calme, faiblement éclairée et coupée des téléphones, réservée à des pauses courtes de 15 minutes juste après le déjeuner.\n\nLes résultats mesurés par les médecins du travail balayent les derniers préjugés des gestionnaires les plus sceptiques : loin d'être du temps perdu sur l'horaire productif, ce court repos évite la somnolence post-repas et fait grimper la vigilance ainsi que la qualité de concentration de l'après-midi de près de 25 %.",
      questionText: "Que révèle l'enquête sur la micro-sieste au travail ?",
      options: [
        { id: "A", text: "Elle améliore nettement l'attention et l'efficacité l'après-midi." },
        { id: "B", text: "Elle réduit la productivité des équipes." },
        { id: "C", text: "Elle est interdite par le Code du travail." },
        { id: "D", text: "Elle oblige les salariés à dormir deux heures." }
      ],
      correct: "A",
      explanation: "Une pause de 15 minutes relance fortement la vigilance."
    },
    {
      title: "Article - Réintroduction d'espèces",
      content: "Durant plusieurs décennies, le remembrement agricole a conduit à arracher des milliers de kilomètres de haies afin de faciliter le passage des grands tracteurs sur des parcelles toujours plus vastes et uniformes. Mais ce paysage dégagé a rapidement fragilisé les cultures face au vent, au dessèchement des sols et à la multiplication incontrôlée de certains ravageurs.\n\nAujourd'hui, accompagnés par des agronomes et des naturalistes régionaux, de nombreux exploitants replantent patiemment des haies champêtres composées d'essences locales entre leurs champs. Dès les premières années, les chercheurs ont constaté le retour rapide de chauves-souris, de hérissons et d'oiseaux insectivores qui nichent dans ces arbustes et protègent naturellement les récoltes en régulant les populations d'insectes nuisibles sans recourir systématiquement aux traitements chimiques.",
      questionText: "Comment les haies aident-elles les agriculteurs ?",
      options: [
        { id: "A", text: "Elles abritent des prédateurs naturels des insectes nuisibles." },
        { id: "B", text: "Elles empêchent la pluie d'atteindre les cultures." },
        { id: "C", text: "Elles remplacent complètement le soleil." },
        { id: "D", text: "Elles augmentent le besoin en pesticides chimiques." }
      ],
      correct: "A",
      explanation: "Oiseaux et chauves-souris régulent les ravageurs des cultures."
    }
  ],
  17: [
    {
      title: "Reportage écrit - Économie de la réparation",
      content: "Face au prix parfois élevé d'une intervention artisanale par rapport à l'achat d'un produit neuf fabriqué en série à bas coût, de nombreux consommateurs renoncent à faire réparer un grille-pain en panne, un manteau décousu ou une paire de bottes usée. Ce réflexe de remplacement rapide alimente chaque année des montagnes d'encombrants pourtant facilement réparables.\n\nPour inverser cette tendance économique, les pouvoirs publics viennent de déployer un label national baptisé « Bonus Réparation ». Sans aucune démarche administrative complexe pour le client, une remise immédiate est déduite directement de la facture chez les cordonniers, couturiers et réparateurs d'électroménager agréés afin d'encourager concrètement le réemploi et de soutenir le savoir-faire des artisans de proximité.",
      questionText: "Quel est l'objectif de ce bonus financier ?",
      options: [
        { id: "A", text: "Rendre la réparation moins chère que le rachat neuf." },
        { id: "B", text: "Subventionner les usines d'objets jetables." },
        { id: "C", text: "Taxer les artisans de quartier." },
        { id: "D", text: "Interdire l'achat de chaussures neuves." }
      ],
      correct: "A",
      explanation: "Il baisse le coût de réparation pour prolonger la vie des objets."
    },
    {
      title: "Article - Langue française en entreprise",
      content: "Avec l'accélération fulgurante des échanges numériques et de l'innovation logicielle, de nombreuses entreprises francophones voient leur vocabulaire quotidien envahi par des acronymes techniques importés, souvent compris uniquement par une poignée d'informaticiens ou de cadres spécialisés. Ce jargon finit parfois par créer une barrière entre les services d'une même organisation et par exclure les clients non initiés.\n\nPour répondre à ce défi sans freiner la modernité, l'Office de la langue met à jour chaque trimestre des lexiques clairs, accessibles en ligne, destinés à nommer avec précision en français les nouvelles réalités technologiques. En proposant rapidement des termes justes et parlants, l'institution évite l'adoption passive de sigles obscurs tout en garantissant une communication professionnelle limpide.",
      questionText: "Que cherche à éviter l'Office de la langue ?",
      options: [
        { id: "A", text: "L'usage passif d'anglicismes ou de termes jargonneux incompris." },
        { id: "B", text: "La création d'entreprises technologiques." },
        { id: "C", text: "L'apprentissage des langues étrangères à l'école." },
        { id: "D", text: "La publication de dictionnaires gratuits." }
      ],
      correct: "A",
      explanation: "Il propose des équivalents français clairs et accessibles."
    },
    {
      title: "Enquête - Logement étudiant intergénérationnel",
      content: "Dans les grandes villes universitaires où le prix des studios dépasse souvent les capacités financières d'un jeune en formation, trouver un toit abordable relève parfois du parcours du combattant dès la rentrée de septembre. Parallèlement, de nombreuses personnes âgées encore parfaitement autonomes vivent seules dans de grands appartements devenus trop silencieux après le départ de leurs enfants.\n\nUne formule d'hébergement solidaire répond simultanément à ces deux besoins : en échange d'une chambre confortable à loyer purement symbolique chez un senior, l'étudiant s'engage à offrir une présence rassurante quelques soirs par semaine, à rendre de menus services et à partager parfois un repas convivial. Ce pacte simple sécurise la vie quotidienne de l'aîné tout en offrant au jeune de bonnes conditions d'études.",
      questionText: "Quel avantage mutuel offre cette cohabitation ?",
      options: [
        { id: "A", text: "Loyer très réduit pour le jeune et compagnie bienveillante pour l'aîné." },
        { id: "B", text: "Soins médicaux intensifs dispensés par l'étudiant." },
        { id: "C", text: "Vente automatique du logement après six mois." },
        { id: "D", text: "Silence total et absence de rencontre." }
      ],
      correct: "A",
      explanation: "L'étudiant se loge à faible coût et rompt l'isolement du senior."
    },
    {
      title: "Article - Cinéma plein air",
      content: "Lorsque les grandes chaleurs de juillet et d'août s'installent sur les quartiers urbains, toutes les familles n'ont pas la possibilité financière ou professionnelle de partir vers la mer ou la montagne. Pour que la période estivale reste synonyme de détente, de découvertes et de convivialité même au cœur de la ville, le service culturel municipal mise depuis cinq ans sur des rendez-vous nocturnes en plein air.\n\nTout l'été, dès la tombée du jour, des projections entièrement gratuites organisées sur grand écran gonflable dans dix parcs de quartier permettent aux habitants restés sur place de pique-niquer sur l'herbe et de découvrir de grands classiques du cinéma sous les étoiles dans une atmosphère chaleureuse et familiale.",
      questionText: "À qui profite particulièrement cette programmation estivale ?",
      options: [
        { id: "A", text: "Aux familles qui restent en ville pendant l'été." },
        { id: "B", text: "Uniquement aux critiques professionnels." },
        { id: "C", text: "Aux exploitants de stations balnéaires." },
        { id: "D", text: "Aux spectateurs préférant les salles fermées payantes." }
      ],
      correct: "A",
      explanation: "Elle offre un loisir culturel gratuit à ceux qui ne partent pas."
    },
    {
      title: "Brève scientifique - Plastique recyclé dans les routes",
      content: "Chaque année, les centres de tri doivent gérer d'importants tonnages de films et d'emballages plastiques souples trop fins ou trop mélangés pour être refondus en nouveaux contenants alimentaires. Jusqu'à récemment, la majorité de ces rebuts finissait enfouie en décharge ou envoyée vers l'incinération, générant d'importantes émissions polluantes.\n\nDes essais routiers menés depuis trois hivers sur plusieurs tronçons pilotes montrent toutefois une voie de valorisation prometteuse : l'incorporation d'une fraction maîtrisée de ces plastiques non recyclables dans le mélange d'enrobé bitumineux améliore sensiblement la résistance de la chaussée face aux cycles de gel et de dégel, limitant ainsi la formation précoce de fissures tout en évitant le recours à l'incinérateur.",
      questionText: "Quel bénéfice technique mentionne l'article ?",
      options: [
        { id: "A", text: "Une meilleure tenue des chaussées face au gel hivernal." },
        { id: "B", text: "Des routes transparentes la nuit." },
        { id: "C", text: "Une augmentation des nids-de-poule." },
        { id: "D", text: "La fonte du bitume dès qu'il pleut." }
      ],
      correct: "A",
      explanation: "La chaussée résiste mieux au gel et réutilise des plastiques."
    }
  ],
  18: [
    {
      title: "Article - Dons de sang mobiles",
      content: "Maintenir des réserves sanguines stables tout au long de l'année représente un défi constant pour les établissements de santé publique, d'autant plus que les donneurs réguliers vieillissent progressivement. Si de nombreux jeunes adultes se déclarent tout à fait prêts à accomplir ce geste solidaire sur le principe, l'éloignement des centres fixes de collecte et des horaires peu compatibles avec leurs cours freinent souvent leur premier passage à l'acte.\n\nPour lever ces obstacles pratiques, les services de transfusion ont choisi d'inverser la démarche : l'installation d'autobus de collecte confortablement équipés directement sur les esplanades des campus universitaires, entre les bibliothèques et les cafétérias, a permis d'augmenter de 35 % en deux ans le nombre de premiers donneurs âgés de 18 à 25 ans.",
      questionText: "Pourquoi installer la collecte sur les campus ?",
      options: [
        { id: "A", text: "Pour faciliter le premier don des jeunes adultes." },
        { id: "B", text: "Parce que les hôpitaux n'ont plus besoin de sang." },
        { id: "C", text: "Pour remplacer les cours de biologie." },
        { id: "D", text: "Pour vendre des billets de bus." }
      ],
      correct: "A",
      explanation: "Aller au plus près des étudiants lève les freins pratiques."
    },
    {
      title: "Analyse - Retour des consignes de verre",
      content: "Bien que le tri sélectif du verre dans les bacs de recyclage soit entré depuis longtemps dans les habitudes de nombreux foyers, cette méthode présente un coût énergétique encore trop méconnu. Pour transformer des tessons de bouteilles brisées en récipients neufs, les verreries doivent alimenter d'immenses fours industriels chauffés en continu à plus de 1 500 degrés.\n\nÀ l'inverse, les filières locales de consigne prouvent qu'une approche beaucoup plus sobre existe déjà : récolter, laver industriellement à haute pression et réutiliser vingt fois de suite une même bouteille en verre standardisée consomme nettement moins d'énergie et d'eau que de la réduire en miettes pour la refondre après un seul usage.",
      questionText: "Pourquoi le réemploi bat-il le recyclage par fusion ?",
      options: [
        { id: "A", text: "Le lavage consomme beaucoup moins d'énergie que la refonte." },
        { id: "B", text: "Le verre recyclé ne peut plus être utilisé." },
        { id: "C", text: "Le lavage détruit automatiquement les étiquettes en plastique." },
        { id: "D", text: "Les fours industriels fonctionnent sans énergie." }
      ],
      correct: "A",
      explanation: "Réutiliser la bouteille intacte économise l'énergie de fusion."
    },
    {
      title: "Portrait - Librairies itinérantes",
      content: "Dans de nombreux territoires ruraux éloignés des grandes agglomérations, la fermeture progressive des petits commerces oblige les habitants à parcourir parfois plus de quarante kilomètres en voiture pour feuilleter un roman ou acheter un manuel scolaire. Face à ce désert culturel grandissant, la passionnée de lecture Clara a imaginé une réponse originale et conviviale.\n\nÀ bord de son grand fourgon aménagé en étagères de bois clair, elle sillonne chaque semaine huit villages dépourvus de librairie fixe, garant son étal sur la place centrale les jours de marché. Elle y apporte un choix varié de nouveautés littéraires, de bandes dessinées et de commandes personnalisées, recréant autour du livre un véritable point de rencontre villageois.",
      questionText: "Quel manque comble le camion-librairie de Clara ?",
      options: [
        { id: "A", text: "L'absence de librairies physiques dans les communes rurales." },
        { id: "B", text: "Le manque d'alimentation fraîche sur les marchés." },
        { id: "C", text: "La fermeture des transports scolaires." },
        { id: "D", text: "Le prix trop bas des romans." }
      ],
      correct: "A",
      explanation: "Elle amène l'accès au livre dans les villages isolés."
    },
    {
      title: "Étude - Impact des espaces verts urbains",
      content: "L'aménagement de parcs et de boisés dans les quartiers urbains denses a longtemps été défendu avant tout pour des raisons esthétiques ou de loisirs familiaux du dimanche. Or, une équipe de chercheurs en santé publique vient de mesurer sur cinq ans les effets physiologiques quotidiens de cette végétation de proximité sur plusieurs milliers de citadins.\n\nCette vaste étude canadienne révèle ainsi qu'habiter à moins de 300 mètres d'un parc arboré accessible à pied est directement corrélé à une baisse mesurable de la tension artérielle moyenne, du rythme cardiaque au repos et des marqueurs biologiques du stress chronique, confirmant que la nature en ville agit comme un véritable outil de prévention médicale.",
      questionText: "Que démontre la proximité d'un parc arboré ?",
      options: [
        { id: "A", text: "Des effets mesurables bénéfiques sur la tension et le stress." },
        { id: "B", text: "Une hausse systématique des allergies graves." },
        { id: "C", text: "Une baisse de la valeur des quartiers." },
        { id: "D", text: "Aucun lien avec la santé physique." }
      ],
      correct: "A",
      explanation: "Le contact quotidien avec la verdure réduit stress et tension."
    },
    {
      title: "Article - Formation en alternance",
      content: "Choisir une filière professionnelle après le lycée laisse parfois les jeunes dans le flou lorsqu'ils ne connaissent un métier qu'à travers des manuels théoriques et des brochures d'orientation. Beaucoup découvrent trop tard, après deux ou trois ans d'études classiques, que la réalité quotidienne du terrain ne correspond pas du tout à leurs attentes personnelles.\n\nDe plus en plus plébiscitée dans l'artisanat comme dans l'ingénierie, la formation en alternance corrige efficacement ce décalage : combiner des semaines de cours théoriques en centre de formation et une immersion rémunérée en entreprise permet aux apprentis de valider leur orientation très tôt, d'acquérir des gestes concrets et de réduire nettement le décrochage scolaire.",
      questionText: "Quel avantage clé offre l'alternance aux jeunes ?",
      options: [
        { id: "A", text: "Vérifier concrètement leur choix de métier tout en étant rémunérés." },
        { id: "B", text: "Éviter tout cours théorique pendant dix ans." },
        { id: "C", text: "Travailler bénévolement sans salaire." },
        { id: "D", text: "Obtenir un diplôme sans aucune évaluation." }
      ],
      correct: "A",
      explanation: "L'expérience concrète rémunérée consolide l'orientation."
    }
  ],
  19: [
    {
      title: "Article - Architecture modulaire en urgence",
      content: "Face à la hausse des loyers et aux situations d'imprévu qui frappent brutalement certains ménages, les municipalités peinent souvent à construire suffisamment vite des hébergements de transition dignes et confortables. Un chantier traditionnel en béton exige régulièrement dix-huit à vingt-quatre mois d'autorisations et de gros œuvre avant d'accueillir ses premiers occupants.\n\nPour répondre à ces besoins urgents sans sacrifier la qualité architecturale, plusieurs collectivités expérimentent des logements modulaires préfabriqués en atelier à partir de bois local isolé. Transportés par camion puis assemblés par grue comme un jeu de construction, ces modules complets peuvent être installés et raccordés en seulement trois semaines sur des terrains publics libres pour loger rapidement des personnes en transition professionnelle ou familiale.",
      questionText: "Quel atout distingue cette construction modulaire ?",
      options: [
        { id: "A", text: "Sa très grande rapidité d'installation." },
        { id: "B", text: "Son poids supérieur à celui du béton armé." },
        { id: "C", text: "La durée de dix ans requise pour le chantier." },
        { id: "D", text: "L'impossibilité de déplacer les modules." }
      ],
      correct: "A",
      explanation: "Ils s'assemblent en trois semaines pour répondre à l'urgence."
    },
    {
      title: "Chronique - Podcast et transmission",
      content: "Alors que l'on prédisait il y a dix ans la disparition de l'écoute longue au profit de vidéos de quelques secondes, le succès grandissant de l'audio à la demande démontre exactement l'inverse. Chaque matin, des millions d'auditeurs profitent de leur trajet en train, de la préparation du dîner ou d'une marche sportive pour écouter des récits documentaires approfondis.\n\nAccessible gratuitement sur un simple téléphone, le format balado permet désormais à des enseignants, des passionnés d'histoire ou des chercheurs en sciences de vulgariser avec rigueur des sujets pointus auprès d'un large public curieux, loin des formats académiques coûteux ou réservés aux seuls amphithéâtres universitaires.",
      questionText: "Qu'apporte le balado à la diffusion du savoir ?",
      options: [
        { id: "A", text: "Rendre des sujets spécialisés accessibles gratuitement partout." },
        { id: "B", text: "Supprimer toutes les radios traditionnelles." },
        { id: "C", text: "Limiter les auditeurs aux chercheurs universitaires." },
        { id: "D", text: "Exiger un abonnement très coûteux." }
      ],
      correct: "A",
      explanation: "La vulgarisation gratuite touche un large public mobile."
    },
    {
      title: "Enquête - Consommation locale et transparence",
      content: "Lorsqu'ils font leurs courses au supermarché ou au marché public, de nombreux acheteurs souhaitent soutenir les fermes de leur région sans toujours savoir quelle part du prix affiché revient réellement à l'agriculteur après le passage des intermédiaires et des transporteurs. Ce manque de lisibilité entretient parfois un certain scepticisme face aux étiquettes dites « équitables ».\n\nSelon une récente enquête menée auprès de deux mille ménages, la transparence reste pourtant le meilleur levier d'adhésion : 82 % des consommateurs interrogés se disent prêts à payer quelques cents de plus pour un produit alimentaire courant s'ils disposent d'une information vérifiée garantissant qu'une juste rémunération revient directement au producteur local.",
      questionText: "À quelle condition la majorité accepte-t-elle un léger surcoût ?",
      options: [
        { id: "A", text: "Si la juste rémunération du producteur est garantie." },
        { id: "B", text: "Si l'emballage est luxueux et doré." },
        { id: "C", text: "Si le produit vient d'un autre continent par avion." },
        { id: "D", text: "Si le magasin ne donne aucune information d'origine." }
      ],
      correct: "A",
      explanation: "La transparence sur le revenu agricole justifie le surcoût."
    },
    {
      title: "Article - Vélo-école pour adultes",
      content: "On pense souvent à tort que tout le monde sait monter à bicyclette depuis l'enfance. Pourtant, faute d'avoir eu un vélo ou un espace sûr durant leur jeunesse, de nombreux adultes n'ont jamais appris à garder l'équilibre sur deux roues et n'osent pas avouer cette lacune par crainte de paraître ridicules en public.\n\nPour lever ce tabou dans une atmosphère bienveillante et sans jugement, des associations de quartier organisent depuis quelques années des séances de vélo-école spécifiquement réservées aux adultes débutants. En quelques week-ends sur des pistes fermées puis dans des rues calmes, les participants acquièrent l'équilibre et la maîtrise des intersections, s'ouvrant ainsi un moyen de déplacement autonome, écologique et très économique.",
      questionText: "À qui s'adressent ces vélo-écoles ?",
      options: [
        { id: "A", text: "Aux adultes débutants souhaitant gagner en autonomie." },
        { id: "B", text: "Aux coureurs professionnels du Tour." },
        { id: "C", text: "Uniquement aux enfants de quatre ans." },
        { id: "D", text: "Aux mécaniciens automobiles." }
      ],
      correct: "A",
      explanation: "Elles apprennent l'équilibre et la circulation urbaine aux adultes."
    },
    {
      title: "Brève - Murs végétaux intérieurs",
      content: "Durant les longs mois d'hiver où le chauffage tourne à plein régime et où les fenêtres restent closes, l'air des grands bâtiments publics devient souvent particulièrement sec, provoquant fatigue oculaire et irritation des voies respiratoires chez les usagers comme chez le personnel soignant ou enseignant.\n\nPour améliorer naturellement le confort ambiant sans recourir à des humidificateurs énergivores, plusieurs architectes intègrent désormais de larges murs végétaux dans les halls d'hôpitaux et d'écoles. Irriguées en circuit fermé avec une perte d'eau minime, ces centaines de plantes filtrantes rééquilibrent l'hygrométrie d'un air intérieur trop sec tout en offrant une présence apaisante appréciée des visiteurs.",
      questionText: "Quel effet physique ont ces murs végétaux en hiver ?",
      options: [
        { id: "A", text: "Ils rééquilibrent l'humidité d'un air intérieur trop sec." },
        { id: "B", text: "Ils refroidissent le bâtiment à zéro degré." },
        { id: "C", text: "Ils consomment des milliers de litres d'eau perdue." },
        { id: "D", text: "Ils bloquent la lumière des fenêtres." }
      ],
      correct: "A",
      explanation: "Les plantes améliorent le taux d'humidité et apaisent le lieu."
    }
  ],
  20: [
    {
      title: "Analyse - Pénurie de main-d'œuvre en région",
      content: "Confrontées à une pénurie persistante de main-d'œuvre dans les hôpitaux, les écoles et les PME manufacturières, de nombreuses municipalités situées hors des grands centres urbains multiplient depuis peu les campagnes de séduction auprès des jeunes diplômés et des nouveaux arrivants. Longtemps, ces régions ont misé presque uniquement sur la promesse d'un emploi stable et d'une maison avec jardin à prix raisonnable.\n\nUne récente étude territoriale montre pourtant que ces atouts ne suffisent plus à retenir durablement les familles : l'accès rapide aux places en garderie pour les jeunes enfants, la qualité des transports locaux et le dynamisme de la vie culturelle pèsent désormais tout autant que le poste proposé dans la décision finale de s'installer en région.",
      questionText: "Quels facteurs complètent l'offre d'emploi pour fixer les familles en région ?",
      options: [
        { id: "A", text: "Les services à la petite enfance et la vie culturelle." },
        { id: "B", text: "Des loyers trois fois plus chers qu'en métropole." },
        { id: "C", text: "La suppression des transports locaux." },
        { id: "D", text: "La fermeture des écoles." }
      ],
      correct: "A",
      explanation: "Qualité des services (garderies, culture) retient durablement."
    },
    {
      title: "Article - Réduction des déchets hospitaliers",
      content: "Au nom de l'hygiène absolue, le milieu hospitalier a massivement adopté au cours des trente dernières années des équipements médicaux emballés individuellement et jetés après une seule utilisation. Si ce réflexe du « tout-jetable » semblait pratique à gérer au quotidien, il génère aujourd'hui des tonnes de déchets plastiques coûteux à incinérer et pèse sur la sécurité d'approvisionnement.\n\nUn grand centre hospitalier universitaire a toutefois prouvé qu'une autre voie est possible : en remplaçant progressivement certains instruments chirurgicaux à usage unique par du matériel réutilisable et stérilisable en acier inoxydable haute résistance, son bloc opératoire principal a réussi à diminuer ses déchets médicaux de 40 % en dix-huit mois, sans aucun compromis sur la sécurité sanitaire des patients.",
      questionText: "Quel constat tire l'hôpital de ce changement ?",
      options: [
        { id: "A", text: "Une forte baisse des déchets tout en gardant la sécurité sanitaire." },
        { id: "B", text: "Une baisse de l'hygiène en salle d'opération." },
        { id: "C", text: "Une hausse importante des déchets plastiques." },
        { id: "D", text: "L'arrêt des interventions chirurgicales." }
      ],
      correct: "A",
      explanation: "Réduction de 40 % des déchets à niveau d'hygiène égal."
    },
    {
      title: "Chronique - Slow tourisme ferroviaire",
      content: "Pendant des décennies, la concurrence acharnée entre les compagnies de transport s'est jouée sur un seul critère : gagner toujours plus de minutes entre deux capitales afin d'enchaîner des séjours courts au pas de course. Pourtant, un nombre croissant de voyageurs exprime aujourd'hui une lassitude face aux files d'attente d'aéroport et aux déplacements précipités.\n\nEn réponse à ce besoin de souffler, les lignes de trains panoramiques à vitesse modérée connaissent un net regain d'intérêt durant les vacances. Traverser les grandes forêts boréales, longer les fjords ou admirer les littoraux côtiers depuis de larges baies vitrées sans stress ni embouteillage transforme le trajet lui-même en une part essentielle du plaisir de la découverte.",
      questionText: "Pourquoi les voyageurs choisissent-ils ces trains lents ?",
      options: [
        { id: "A", text: "Parce que la contemplation du trajet fait partie des vacances." },
        { id: "B", text: "Parce qu'ils vont plus vite que l'avion." },
        { id: "C", text: "Parce qu'ils n'ont aucune fenêtre." },
        { id: "D", text: "Uniquement pour des déplacements professionnels urgents." }
      ],
      correct: "A",
      explanation: "Le voyage lui-même devient expérience de découverte."
    },
    {
      title: "Enquête - Confiance et commerce électronique",
      content: "Avant de commander un hôtel, un appareil électroménager ou une paire de chaussures sur Internet, neuf acheteurs sur dix prennent désormais le réflexe de consulter les évaluations laissées par d'anciens clients. Toutefois, l'apparition massive de commentaires promotionnels payés ou rédigés automatiquement a profondément modifié le degré de vigilance des internautes.\n\nD'après une étude consacrée à la psychologie du commerce en ligne, les avis certifiés par une preuve d'achat réelle et décrivant honnêtement à la fois les qualités et les petits défauts d'un article rassurent fortement le public. À l'inverse, une série de notes artificiellement parfaites de cinq étoiles sans aucun commentaire concret suscite immédiatement la méfiance et freine la commande.",
      questionText: "Qu'est-ce qui éveille la suspicion des acheteurs en ligne ?",
      options: [
        { id: "A", text: "Des notes maximales uniformes dépourvues de détails concrets." },
        { id: "B", text: "Des avis vérifiés expliquant avantages et défauts." },
        { id: "C", text: "Des photos prises par de vrais clients." },
        { id: "D", text: "La mention claire des conditions de retour." }
      ],
      correct: "A",
      explanation: "Des avis trop lisses et vagues semblent peu authentiques."
    },
    {
      title: "Article - Bilinguisme dans la signalisation",
      content: "À l'approche de la haute saison estivale, plusieurs municipalités situées dans des régions touristiques officiellement bilingues ont entrepris de moderniser l'ensemble de leurs panneaux d'orientation dans les parcs, les gares et les centres historiques. Autrefois rédigée parfois de façon inégale ou abrégée, la signalisation répond désormais à des règles graphiques harmonisées.\n\nSur les nouveaux panneaux installés le long des promenades, l'affichage clair, lisible et rigoureux dans les deux langues officielles remplit un double rôle très apprécié : il facilite concrètement l'orientation quotidienne des visiteurs étrangers ou nationaux tout en affirmant visiblement, au cœur même de l'espace public, le respect dû au patrimoine linguistique et historique des communautés locales.",
      questionText: "Quel double objectif sert cet affichage bilingue ?",
      options: [
        { id: "A", text: "Guider les visiteurs et valoriser l'identité linguistique locale." },
        { id: "B", text: "Confondre volontairement les touristes étrangers." },
        { id: "C", text: "Effacer l'histoire des communautés." },
        { id: "D", text: "Réduire la taille des panneaux de signalisation." }
      ],
      correct: "A",
      explanation: "Utilité pratique pour le public et reconnaissance culturelle."
    }
  ]
};
