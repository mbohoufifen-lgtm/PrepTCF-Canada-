import { CEQuestion, LevelCECRL } from "../types";

export type RawCEItem = {
  level: LevelCECRL;
  textCategory: NonNullable<CEQuestion["textCategory"]>;
  textTitle: string;
  textContent: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
};

// ============================================================================
// SÉRIE 27 : VIE PRATIQUE, DÉMARCHES & SERVICES CANADIENS (39 questions)
// ============================================================================
export const CE_SERIES_27_ITEMS: RawCEItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Laverie Saint-Denis",
    textContent:
      "Laverie ouverte tous les jours de 7 h à 22 h.\nLavage : 4,50 $ | Séchage : 2,00 $.\nPaiement par pièces ou carte bancaire sans contact.\nMerci de ne pas laisser votre linge sans surveillance.",
    questionText: "Comment peut-on payer à cette laverie ?",
    options: [
      "Uniquement par chèque",
      "En espèces (billets de 50 $)",
      "Avec des pièces ou par carte sans contact",
      "Uniquement avec une application mobile",
    ],
    correctIndex: 2,
    explanation: "L'affiche précise : « Paiement par pièces ou carte bancaire sans contact ».",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "SMS — Livraison de colis",
    textContent:
      "Bonjour Nadia, votre colis Postes Canada n° 8412 est arrivé à la pharmacie Jean Coutu du 420 rue Wellington. Il vous attend jusqu'au vendredi 18 h avec votre pièce d'identité.",
    questionText: "Où Nadia doit-elle aller chercher son colis ?",
    options: [
      "À son lieu de travail",
      "À la pharmacie Jean Coutu",
      "À la gare centrale",
      "Chez son voisin",
    ],
    correctIndex: 1,
    explanation: "Le SMS indique que le colis est déposé à la pharmacie Jean Coutu du 420 rue Wellington.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Panneau — Parc Lafontaine",
    textContent:
      "Bienvenue au parc !\nVélos autorisés uniquement sur la piste asphaltée.\nChiens tenus en laisse obligatoire.\nInterdiction d'allumer des feux ou barbecues.",
    questionText: "Quelle règle concerne les chiens dans le parc ?",
    options: [
      "Ils sont interdits toute l'année",
      "Ils doivent être tenus en laisse",
      "Ils peuvent courir librement partout",
      "Ils sont autorisés seulement le dimanche",
    ],
    correctIndex: 1,
    explanation: "Le panneau indique : « Chiens tenus en laisse obligatoire ».",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Message — Rendez-vous dentiste",
    textContent:
      "Clinique Dentaire du Plateau\nRappel : votre rendez-vous avec le Dr Gagnon est confirmé pour mardi 14 octobre à 10 h 15.\nEn cas d'empêchement, prévenez-nous 24 heures à l'avance au 514-555-0148.",
    questionText: "À quelle heure Nadia a-t-elle rendez-vous chez le dentiste ?",
    options: [
      "À 9 h 00",
      "À 10 h 15",
      "À 14 h 00",
      "À 16 h 30",
    ],
    correctIndex: 1,
    explanation: "Le message confirme le rendez-vous à 10 h 15.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Petite annonce — Meuble à vendre",
    textContent:
      "Vends table de cuisine en bois clair avec 4 chaises en bon état.\nPrix : 120 $ (à négocier).\nÀ venir chercher au 3e étage sans ascenseur à Verdun, samedi après-midi.",
    questionText: "Quel est le prix demandé pour la table et les chaises ?",
    options: [
      "40 $",
      "80 $",
      "120 $",
      "200 $",
    ],
    correctIndex: 2,
    explanation: "L'annonce indique un prix de 120 $ (à négocier).",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Piscine municipale",
    textContent:
      "Piscine Olympe — Horaires d'hiver :\nLundi au vendredi : 12 h – 21 h\nSamedi et dimanche : 9 h – 18 h\nBonnet de bain obligatoire dans le grand bassin.",
    questionText: "Quel objet est obligatoire pour nager dans le grand bassin ?",
    options: [
      "Des lunettes de soleil",
      "Une planche en mousse",
      "Un bonnet de bain",
      "Des palmes de plongée",
    ],
    correctIndex: 2,
    explanation: "L'affiche exige le port d'un bonnet de bain dans le grand bassin.",
  },
  // A2 (7..12)
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Changement d'adresse bancaire",
    textContent:
      "Bonjour,\n\nVous venez de déménager ? N'oubliez pas de mettre à jour votre adresse postale dans votre espace client Banque Nationale sous l'onglet « Profil et coordonnées ». Cette démarche gratuite garantit la réception de votre nouvelle carte de débit et évite tout blocage de courrier.\n\nCordialement,\nLe service à la clientèle",
    questionText: "Pourquoi faut-il modifier son adresse en ligne selon ce courriel ?",
    options: [
      "Pour obtenir un crédit immobilier gratuit",
      "Pour recevoir sa nouvelle carte bancaire sans problème",
      "Pour fermer son ancien compte courant",
      "Pour changer le code secret de sa carte",
    ],
    correctIndex: 1,
    explanation: "La banque explique que cela assure la réception de la nouvelle carte de débit.",
  },
  {
    level: "A2",
    textCategory: "communique_officiel",
    textTitle: "Avis municipal — Déneigement des rues",
    textContent:
      "Ville de Québec — Avis important aux automobilistes\nEn raison de la tempête de neige annoncée ce soir, les opérations de déneigement débuteront à 22 h. Lorsque les feux orange clignotent dans votre rue, il est strictement interdit de stationner votre véhicule sur la chaussée sous peine de remorquage. Des places gratuites sont ouvertes dans les parcs-autos municipaux dès 20 h.",
    questionText: "Que doivent faire les conducteurs lorsque les feux orange clignotent ?",
    options: [
      "Laisser leurs phares allumés toute la nuit",
      "Retirer leur voiture de la rue et utiliser un parc-auto gratuit",
      "Payer une taxe supplémentaire à l'horodateur",
      "Déneiger eux-mêmes le milieu de la chaussée",
    ],
    correctIndex: 1,
    explanation: "Le stationnement sur rue devient interdit et la ville propose des parcs-autos gratuits dès 20 h.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Inscription à un cours de francisation",
    textContent:
      "Bonjour M. Diallo,\n\nNous avons bien reçu votre dossier d'inscription au cours de français intermédiaire du soir. Avant de confirmer votre groupe, vous devez passer un court entretien de classement en ligne le jeudi 6 novembre à 18 h. Le lien de connexion vous sera envoyé trente minutes avant le début.\n\nÀ bientôt,\nCentre d'accueil Saint-Laurent",
    questionText: "Que doit faire M. Diallo avant de connaître son groupe ?",
    options: [
      "Acheter trois manuels à la librairie du centre",
      "Passer un test oral de niveau sur Internet",
      "Se présenter à la mairie avec deux photos",
      "Régler les frais de scolarité par virement",
    ],
    correctIndex: 1,
    explanation: "Il doit effectuer un court entretien de classement en ligne le 6 novembre à 18 h.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Brochure — Carte Opus et tarifs réduits",
    textContent:
      "Société de transport de Montréal (STM)\nLa carte Opus avec photo permet aux étudiants inscrits à temps plein et aux personnes âgées de 65 ans et plus de bénéficier d'une réduction d'environ 40 % sur l'abonnement mensuel. Pour l'obtenir, présentez-vous dans un studio photo STM avec une attestation scolaire officielle et une pièce d'identité.",
    questionText: "Quel document un étudiant doit-il montrer pour avoir le tarif réduit ?",
    options: [
      "Son contrat de bail d'appartement",
      "Une attestation officielle prouvant ses études à temps plein",
      "Une lettre de son employeur",
      "Son billet d'avion d'arrivée au Canada",
    ],
    correctIndex: 1,
    explanation: "Il faut présenter une attestation scolaire officielle et une pièce d'identité.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Message de la concierge — Coupure d'eau",
    textContent:
      "Chers locataires du 450 avenue des Pins,\nEn raison du remplacement d'une valve principale au sous-sol, l'alimentation en eau froide et chaude sera coupée ce mercredi de 9 h 00 à 13 h 00. Pensez à remplir quelques bouteilles la veille au soir pour vos besoins du matin. Merci de votre compréhension.",
    questionText: "Combien de temps durera la coupure d'eau mercredi ?",
    options: [
      "Deux heures",
      "Quatre heures",
      "Toute la journée",
      "Seulement trente minutes",
    ],
    correctIndex: 1,
    explanation: "L'eau sera coupée de 9 h 00 à 13 h 00, soit quatre heures.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Guide pratique — Garder son permis de conduire",
    textContent:
      "Vous arrivez au Québec avec un permis de conduire étranger valide ? Vous pouvez conduire avec ce document pendant les six premiers mois suivant votre établissement. Passé ce délai, vous devez obligatoirement obtenir un permis québécois auprès de la SAAQ en prenant rendez-vous par téléphone.",
    questionText: "Combien de temps un nouvel arrivant peut-il conduire avec son permis étranger ?",
    options: [
      "Un mois maximum",
      "Trois mois",
      "Six mois",
      "Deux ans",
    ],
    correctIndex: 2,
    explanation: "Le texte précise qu'il est valable pendant les six premiers mois suivant l'établissement.",
  },
  // B1 (13..19)
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Guide locatif — Renouvellement de bail résidentiel",
    textContent:
      "Au Québec, la majorité des baux résidentiels se renouvellent automatiquement aux mêmes conditions si ni le propriétaire ni le locataire ne manifeste d'intention contraire. Toutefois, si le propriétaire souhaite augmenter le loyer ou modifier une clause (comme l'inclusion du stationnement), il doit transmettre un avis écrit entre trois et six mois avant la fin du bail annuel. Le locataire dispose ensuite d'un mois exact pour accepter, négocier ou refuser tout en restant dans son logement.",
    questionText: "Que peut faire un locataire qui refuse une hausse de loyer jugée excessive ?",
    options: [
      "Il est obligé de quitter l'appartement dans les quarante-huit heures",
      "Il peut refuser l'augmentation par écrit dans un délai d'un mois tout en restant dans le logement",
      "Il doit payer la hausse pendant six mois avant de contester",
      "Il ne peut réagir que si ses voisins signent une pétition commune",
    ],
    correctIndex: 1,
    explanation: "Le guide précise que le locataire a un mois pour accepter ou refuser tout en demeurant dans son logement.",
  },
  {
    level: "B1",
    textCategory: "courriel",
    textTitle: "Réponse du service clientèle — Abonnement Internet",
    textContent:
      "Madame Tremblay,\nNous avons vérifié votre dernière facture et constaté qu'une option télévision à 18 $ a été facturée par erreur suite à la modification de votre forfait le 4 mars. Un crédit complet de 18 $ plus taxes sera automatiquement appliqué sur votre prochaine facture du 1er avril, sans aucune démarche de votre part. Nous vous présentons nos excuses pour ce désagrément.",
    questionText: "Comment l'erreur de facturation sera-t-elle corrigée ?",
    options: [
      "La cliente recevra un chèque postal dans trois mois",
      "La somme trop perçue sera déduite de la facture suivante",
      "La cliente doit appeler un autre service pour demander le remboursement",
      "Le fournisseur offrira un nouveau routeur gratuit",
    ],
    correctIndex: 1,
    explanation: "Un crédit sera automatiquement déduit sur la facture du 1er avril.",
  },
  {
    level: "B1",
    textCategory: "annonce",
    textTitle: "Note de service — Sécurité incendie en immeuble",
    textContent:
      "Règlement intérieur — Copropriété Les Érables\nSuite à la visite annuelle du service des incendies, il est rappelé aux résidents que les couloirs communs, cages d'escalier et sorties de secours doivent rester entièrement libres en permanence. Aucun vélo, poussette, chaussure ou carton de recyclage ne peut y être entreposé, même temporairement. Tout objet laissé sur le palier sera déplacé vers le local technique sans préavis.",
    questionText: "Pourquoi est-il interdit de laisser des chaussures ou des vélos dans le couloir ?",
    options: [
      "Pour éviter de salir les tapis neufs du deuxième étage",
      "Pour garder les voies d'évacuation incendie totalement dégagées",
      "Parce que le local à vélos est payant pour les visiteurs",
      "Pour limiter les bruits tard le soir",
    ],
    correctIndex: 1,
    explanation: "L'avis fait suite à la visite du service des incendies visant à maintenir libres les issues de secours.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Vie pratique — Éviter les frais bancaires cachés",
    textContent:
      "Lorsqu'on s'installe au Canada, la comparaison des forfaits bancaires permet d'économiser jusqu'à 250 dollars par an. Plusieurs grandes banques proposent la gratuité des opérations courantes durant la première année pour les nouveaux résidents permanents ou travailleurs qualifiés. En revanche, les retraits effectués aux guichets automatiques d'un réseau concurrent ou d'un dépanneur privé entraînent souvent des frais doubles facturés à la fois par l'exploitant du guichet et par votre propre banque.",
    questionText: "Quelle situation engendre généralement des frais bancaires supplémentaires évitables ?",
    options: [
      "Payer ses courses par carte de débit dans un supermarché",
      "Retirer de l'argent dans un distributeur n'appartenant pas à sa banque",
      "Ouvrir un compte spécial pour nouveaux arrivants",
      "Recevoir son salaire par dépôt direct",
    ],
    correctIndex: 1,
    explanation: "Les retraits aux guichets d'un réseau concurrent ou privé entraînent souvent des frais doubles.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Information santé — Guichet d'accès à un médecin de famille",
    textContent:
      "Dès votre inscription au régime public d'assurance maladie, vous pouvez vous inscrire au Guichet d'accès à un médecin de famille (GAMF). Parce que les délais d'attribution varient selon les quartiers, le système met à votre disposition le service Info-Santé 811 accessible gratuitement jour et nuit : une infirmière évalue vos symptômes par téléphone et vous oriente au besoin vers une clinique sans rendez-vous partenaire.",
    questionText: "À quoi sert le numéro 811 en attendant d'avoir un médecin de famille ?",
    options: [
      "À commander des médicaments livrés directement chez soi",
      "À obtenir l'évaluation gratuite d'une infirmière à toute heure",
      "À accélérer l'impression de sa carte d'assurance maladie",
      "À appeler une ambulance en cas de simple rhume",
    ],
    correctIndex: 1,
    explanation: "Le 811 permet de parler gratuitement à une infirmière 24 h/24 pour être évalué et orienté.",
  },
  {
    level: "B1",
    textCategory: "courriel",
    textTitle: "Courriel associatif — Épicerie solidaire de quartier",
    textContent:
      "Chers membres,\nPour répondre à la hausse du prix des denrées, notre coopérative alimentaire étend ses horaires au jeudi soir jusqu'à 20 h. Rappelons que chaque membre s'engage à effectuer deux heures de bénévolat par mois (mise en rayon ou accueil à la caisse) afin de maintenir des prix de vente inférieurs de 25 % à ceux du marché traditionnel.",
    questionText: "Comment l'épicerie parvient-elle à proposer des produits moins chers ?",
    options: [
      "En vendant uniquement des conserves proches de la péremption",
      "Grâce à la participation bénévole mensuelle de ses membres",
      "En interdisant le paiement par carte bancaire",
      "En achetant exclusivement à l'étranger",
    ],
    correctIndex: 1,
    explanation: "Les deux heures de bénévolat par mois effectuées par chaque membre permettent de réduire les coûts de fonctionnement.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Guide hiver — Protéger son compteur et ses canalisations",
    textContent:
      "Lors des vagues de froid extrême où le mercure descend sous moins vingt-cinq degrés, les pompiers constatent une forte hausse des dégâts d'eau causés par l'éclatement des tuyaux. Si vous partez en vacances en janvier, évitez de couper complètement le chauffage : maintenez une température minimale de 15 °C dans les pièces et laissez entrouvertes les portes des armoires situées sous les éviers contre les murs extérieurs.",
    questionText: "Quelle précaution est recommandée avant une absence hivernale ?",
    options: [
      "Éteindre totalement tous les radiateurs pour économiser l'électricité",
      "Conserver un chauffage modéré d'au moins 15 °C dans le logement",
      "Fermer l'ensemble des fenêtres avec du ruban adhésif métallique",
      "Laisser tous les robinets couler à plein débit",
    ],
    correctIndex: 1,
    explanation: "Il ne faut pas couper le chauffage mais maintenir au moins 15 °C pour éviter que les tuyaux gèlent.",
  },
  // B2 (20..29)
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Dossier — Les défis du logement abordable dans les métropoles canadiennes",
    textContent:
      "Alors que le taux d'inoccupation des logements locatifs demeure inférieur à 2 % à Montréal, Ottawa et Vancouver, de nombreuses municipalités se tournent vers des fiducies foncières communautaires. Ce modèle retire définitivement des terrains du marché spéculatif afin d'y construire des immeubles gérés par des organismes à but non lucratif. Contrairement aux subventions ponctuelles accordées aux promoteurs privés, qui expirent souvent après quinze ou vingt ans, la fiducie garantit que les loyers restent proportionnels aux revenus des ménages sur plusieurs générations.",
    questionText: "Quel avantage durable offre une fiducie foncière par rapport aux aides aux promoteurs privés ?",
    options: [
      "Elle permet aux locataires de revendre leur appartement avec un fort profit",
      "Elle maintient l'abordabilité des loyers de façon permanente hors spéculation",
      "Elle supprime les normes de sécurité lors de la construction des immeubles",
      "Elle réserve les logements neufs aux touristes de passage",
    ],
    correctIndex: 1,
    explanation: "Contrairement aux subventions temporaires aux promoteurs privés, la fiducie maintient des loyers abordables durablement.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Consommation — Le droit à la réparation gagne du terrain",
    textContent:
      "Fatigués de devoir remplacer un réfrigérateur ou un téléphone entier pour une simple pièce soudée à cinq dollars, les consommateurs canadiens obtiennent enfin gain de cause. De nouvelles dispositions législatives obligent désormais les fabricants d'appareils électroniques et électroménagers à garantir la disponibilité des pièces détachées et des manuels de diagnostic pendant une durée raisonnable après la date d'achat. Cette réforme vise autant à alléger la facture des familles qu'à freiner l'accumulation exponentielle des déchets électroniques.",
    questionText: "À quoi cette nouvelle réglementation contraint-elle les fabricants ?",
    options: [
      "À offrir gratuitement un appareil de remplacement après dix ans",
      "À fournir les pièces de rechange et guides de réparation durant une période donnée",
      "À ne plus vendre d'appareils munis de batteries rechargeables",
      "À reprendre les vieux téléphones contre des bons d'essence",
    ],
    correctIndex: 1,
    explanation: "Les fabricants doivent garantir l'accès aux pièces détachées et aux manuels de diagnostic.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Chronique — Faut-il rendre les transports collectifs entièrement gratuits ?",
    textContent:
      "L'idée de supprimer le paiement aux portillons de métro séduit régulièrement lors des campagnes municipales. Pourtant, plusieurs experts en mobilité nuancent cet enthousiasme. Selon des études menées dans des villes moyennes européennes et nord-américaines, la gratuité augmente surtout les déplacements des piétons qui renoncent à la marche, sans convaincre massivement les automobilistes d'abandonner leur voiture. Ce qui pousse réellement un conducteur à changer d'habitude, c'est avant tout la fréquence des passages, la fiabilité des correspondances et la couverture géographique du réseau.",
    questionText: "Selon les experts cités, qu'est-ce qui incite le plus les automobilistes à prendre les transports en commun ?",
    options: [
      "La suppression totale du prix du billet",
      "La qualité du service en termes de fréquence, ponctualité et couverture",
      "L'installation d'écrans publicitaires dans les rames",
      "La réduction du nombre de places assises dans les autobus",
    ],
    correctIndex: 1,
    explanation: "Les experts soulignent que la fréquence, la fiabilité et l'étendue du réseau pèsent plus que la gratuité.",
  },
  {
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Régie de l'énergie — Comprendre la tarification dynamique en hiver",
    textContent:
      "Durant les pointes matinales glaciales entre 6 h et 9 h, la demande électrique québécoise atteint des sommets qui obligent parfois le distributeur à importer de l'électricité coûteuse des réseaux voisins. Pour éviter de construire de nouvelles centrales coûteuses utilisées seulement quelques heures par an, les programmes de tarification dynamique offrent un rabais annuel aux ménages volontaires qui acceptent de reporter le fonctionnement du lave-vaisselle, de la sécheuse et de la recharge automobile en dehors de ces courtes périodes critiques.",
    questionText: "Quel est l'objectif principal des tarifs dynamiques proposés aux particuliers ?",
    options: [
      "Inciter les citoyens à consommer davantage le matin en hiver",
      "Réduire les pics de demande pour éviter des importations et infrastructures coûteuses",
      "Supprimer les compteurs électriques intelligents dans les foyers",
      "Pénaliser automatiquement tous les propriétaires de véhicules électriques",
    ],
    correctIndex: 1,
    explanation: "Reporter les gros usages hors des heures de pointe évite des importations onéreuses et de nouvelles centrales.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Société — Le retour des bibliothèques comme tiers-lieux essentiels",
    textContent:
      "Loin de l'image austère de sanctuaires silencieux dédiés uniquement au prêt d'ouvrages imprimés, les bibliothèques publiques canadiennes jouent aujourd'hui un rôle d'infrastructure sociale de première ligne. On y trouve désormais des ateliers d'aide aux démarches administratives numériques, des imprimantes 3D accessibles, des salles de répétition musicale et des espaces climatisés ou chauffés ouverts gratuitement aux personnes isolées lors des épisodes météorologiques extrêmes.",
    questionText: "Que met en évidence cet article à propos des bibliothèques modernes ?",
    options: [
      "Elles n'achètent pratiquement plus aucun livre en français",
      "Elles se sont transformées en lieux polyvalents d'inclusion sociale et numérique",
      "Elles facturent désormais l'accès aux salles climatisées",
      "Elles réservent leurs équipements technologiques aux étudiants d'université",
    ],
    correctIndex: 1,
    explanation: "L'article décrit leur transformation en tiers-lieux offrant aide numérique, création et refuge social.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Banque et numérique — La recrudescence des fraudes par hameçonnage vocal",
    textContent:
      "Si les citoyens ont appris à se méfier des courriels truffés de fautes promettant un remboursement fiscal immédiat, les fraudeurs recourent désormais à des appels téléphoniques imitant le numéro officiel d'une institution financière. Grâce à l'usurpation d'identifiant d'appel, l'écran affiche le nom réel de la banque. Les organismes de surveillance rappellent une règle intangible : jamais un conseiller légitime ne vous demandera de transférer vos fonds vers un « compte de sécurité temporaire » ni de lui dicter un code reçu par SMS.",
    questionText: "Quelle technique rend les nouvelles fraudes téléphoniques plus crédibles ?",
    options: [
      "L'envoi d'une lettre recommandée avec signature manuscrite",
      "La falsification du numéro affiché afin qu'il ressemble à celui de la vraie banque",
      "L'obligation de se rendre en succursale avec un faux conseiller",
      "Le piratage physique des guichets automatiques de rue",
    ],
    correctIndex: 1,
    explanation: "Les fraudeurs pratiquent l'usurpation d'identifiant pour afficher le nom officiel de l'établissement.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Point de vue — L'illusion de la vitesse dans les livraisons urbaines",
    textContent:
      "Recevoir un câble ou un plat chaud en vingt minutes semble incarner le progrès ultime du confort urbain. Pourtant, ce modèle logistique repose sur la fragmentation des tournées en centaines de micro-trajets motorisés qui congestionnent les rues commerçantes et exercent une pression dangereuse sur les livreurs rémunérés à la course. Regrouper ses commandes en points de retrait de quartier ne réclame qu'un peu de planification, tout en redonnant de la respiration aux artères de nos villes.",
    questionText: "Que reproche l'auteur aux livraisons ultra-rapides à domicile ?",
    options: [
      "Elles ne fonctionnent pas les jours de semaine",
      "Elles multiplient la congestion urbaine et fragilisent les conditions des livreurs",
      "Elles coûtent systématiquement plus cher que les billets de train",
      "Elles empêchent les commerçants locaux de vendre sur Internet",
    ],
    correctIndex: 1,
    explanation: "L'auteur critique les micro-trajets congestionnant la ville et la pression subie par les livreurs payés à la course.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Mobilité — L'autopartage réduit-il vraiment le nombre de voitures en ville ?",
    textContent:
      "Une enquête menée auprès de 4 000 abonnés canadiens à des flottes d'autopartage révèle un bilan concret : chaque voiture partagée en libre-service remplace en moyenne entre cinq et huit véhicules personnels. Près d'un tiers des utilisateurs déclarent avoir renoncé à l'achat d'une deuxième automobile familiale ou vendu leur voiture peu utilisée, libérant ainsi des milliers d'espaces de stationnement sur rue qui peuvent être réaménagés en trottoirs élargis ou en pistes cyclables.",
    questionText: "Quel impact urbain positif l'enquête associe-t-elle à l'autopartage ?",
    options: [
      "Une hausse rapide des ventes de voitures neuves en concession",
      "La libération d'espace public grâce au renoncement à la voiture individuelle",
      "L'augmentation de la durée moyenne des embouteillages matinaux",
      "La disparition complète des transports collectifs souterrains",
    ],
    correctIndex: 1,
    explanation: "Chaque véhicule partagé remplace plusieurs autos privées et libère de l'espace de stationnement sur rue.",
  },
  {
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Protection du consommateur — Les garanties légales avant les garanties prolongées",
    textContent:
      "À la caisse d'un magasin d'électronique, les vendeurs proposent fréquemment d'ajouter une garantie prolongée payante pour couvrir un téléviseur ou un ordinateur. Or, les lois provinciales sur la protection du consommateur prévoient déjà une garantie légale gratuite de durabilité : un bien doit pouvoir servir à un usage normal pendant une durée raisonnable compte tenu de son prix. Avant de payer un supplément, il convient donc de vérifier l'étendue exacte des droits déjà acquis automatiquement par la loi.",
    questionText: "Pourquoi le communiqué invite-t-il à la prudence face aux garanties payantes en magasin ?",
    options: [
      "Parce que les magasins refusent toujours d'appliquer leurs propres contrats",
      "Parce que la loi offre déjà gratuitement une garantie de durée raisonnable",
      "Parce que les appareils électroniques ne tombent jamais en panne avant dix ans",
      "Parce que les garanties prolongées doublent le temps d'attente en réparation",
    ],
    correctIndex: 1,
    explanation: "La loi accorde déjà une garantie légale gratuite imposant qu'un bien dure un temps raisonnable.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Urbanisme — Repenser les rues-écoles pour la sécurité des enfants",
    textContent:
      "De Toronto à Montréal, de plus en plus de quartiers ferment temporairement à la circulation automobile la portion de rue bordant une école primaire aux heures d'entrée et de sortie des classes. Si quelques riverains craignaient initialement des reports de trafic paralysants, le bilan après deux semestres montre une nette diminution des manœuvres dangereuses devant les portails, une baisse mesurable des particules fines à hauteur d'enfant et une hausse de l'autonomie des écoliers qui s'y rendent à pied.",
    questionText: "Qu'a permis l'expérience des rues-écoles après deux semestres ?",
    options: [
      "Un allongement général des horaires de cours l'après-midi",
      "Plus de sécurité, moins de pollution locale et davantage de marche à pied",
      "La fermeture définitive des lignes d'autobus scolaires jaunes",
      "Une hausse des infractions commises devant les écoles",
    ],
    correctIndex: 1,
    explanation: "On observe moins de manœuvres dangereuses, moins de pollution locale et plus d'élèves venant à pied.",
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Analyse — La fracture numérique cachée derrière la dématérialisation publique",
    textContent:
      "Au nom de l'efficacité administrative et des économies budgétaires, les services publics transfèrent à marche forcée l'ensemble des formulaires fiscaux, demandes de prestations et prises de rendez-vous vers des portails exclusivement numériques. Pourtant, assimiler la possession d'un téléphone intelligent à la maîtrise administrative relève d'une méprise sociologique profonde. Entre les personnes âgées déroutées par la double authentification, les foyers ruraux privés de connexion stable et les travailleurs allophones confrontés à un jargon opaque, l'écran sans guichet humain érige parfois une barrière plus infranchissable que les anciennes files d'attente.",
    questionText: "Quelle critique centrale formule ce texte à l'égard du tout-numérique administratif ?",
    options: [
      "Les logiciels publics coûtent plus cher à développer que les bâtiments en brique",
      "Le remplacement complet des guichets humains exclut de fait plusieurs catégories vulnérables",
      "Les jeunes générations préfèrent encore envoyer leurs déclarations par courrier postal",
      "La double authentification empêche les serveurs informatiques de fonctionner la nuit",
    ],
    correctIndex: 1,
    explanation: "La disparition des guichets humains exclut des citoyens âgés, ruraux ou allophones malgré la présence de téléphones.",
  },
  {
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Essai urbain — L'architecture défensive contre l'hospitalité de la ville",
    textContent:
      "Un banc public divisé par des accoudoirs métalliques centraux, des rebords de murets inclinés ou hérissés de plots en acier, une musique stridente diffusée sous des auvents : le mobilier urbain contemporain trahit souvent une volonté silencieuse d'évincer les corps jugés indésirables. En cherchant à décourager la présence des personnes sans abri ou des adolescents désœuvrés, ce design qualifié de « défensif » appauvrit paradoxalement l'espace commun pour tous : la personne âgée fatiguée comme le parent avec poussette perdent à leur tour un lieu de halte gratuit sans obligation de consommer.",
    questionText: "Quel effet collatéral du mobilier urbain « défensif » l'auteur dénonce-t-il ?",
    options: [
      "Il dégrade l'esthétique historique des façades en pierre de taille",
      "Il prive l'ensemble des citoyens, y compris les plus fragiles, de lieux de repos gratuits",
      "Il incite les commerçants à baisser leurs rideaux dès dix-sept heures",
      "Il augmente les coûts d'entretien de la voirie en période estivale",
    ],
    correctIndex: 1,
    explanation: "En voulant chasser certains publics, ce design prive tous les passants (aînés, parents) de lieux de halte gratuits.",
  },
  {
    level: "C1",
    textCategory: "communique_officiel",
    textTitle: "Rapport du Protecteur du citoyen — Lisibilité des décisions administratives",
    textContent:
      "Lorsqu'un organisme public notifie un refus d'aide ou exige le remboursement d'un trop-perçu dans une lettre truffée de renvois à des alinéas de règlements sans expliciter les faits retenus ni les voies de recours en langage clair, la légalité formelle du document masque une atteinte réelle au droit de défense de l'administré. Une justice administrative accessible commence par une motivation intelligible pour un citoyen non juriste.",
    questionText: "Quel principe fondamental ce rapport cherche-t-il à faire respecter ?",
    options: [
      "L'interdiction pour l'administration de réclamer des sommes versées par erreur",
      "Le droit des citoyens de comprendre concrètement les motifs et recours d'une décision",
      "La suppression de tous les règlements écrits dans les ministères",
      "L'obligation pour chaque contribuable de recourir à un avocat",
    ],
    correctIndex: 1,
    explanation: "Le Protecteur rappelle qu'une décision doit expliquer clairement les faits et les recours en langage compréhensible.",
  },
  {
    level: "C1",
    textCategory: "article_presse",
    textTitle: "Société — Le coût invisible du temps d'attente dans les démarches privées",
    textContent:
      "Lorsque les grandes entreprises de télécommunications ou d'énergie réduisent leurs effectifs en centres d'appels au profit d'agents conversationnels automatisés incapables de traiter les cas complexes, elles n'éliminent pas le temps de travail administratif : elles le transfèrent gratuitement sur le client. Passer quarante-cinq minutes en attente musicale constitue une forme d'impôt temporel inéquitable qui pèse plus lourdement sur les travailleurs à horaires rigides ne pouvant appeler durant leurs heures de bureau.",
    questionText: "Que signifie l'expression « impôt temporel » employée dans l'article ?",
    options: [
      "Une nouvelle taxe perçue par l'État sur les factures téléphoniques",
      "La perte de temps imposée au consommateur par des services clients inefficaces",
      "La rémunération versée aux clients lorsqu'ils attendent trop longtemps",
      "Le tarif horaire facturé pour parler à un conseiller humain",
    ],
    correctIndex: 1,
    explanation: "Les entreprises transfèrent la charge temporelle de résolution des problèmes sur le temps personnel des clients.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Tribune — Pour des indicateurs municipaux fondés sur la qualité vécue",
    textContent:
      "Longtemps, les bilans municipaux se sont limités à aligner des grandeurs comptables spectaculaires : kilomètres d'asphalte coulés, nombre de permis délivrés, mètres carrés de bureaux construits. Or, une rue rénovée sans arbres où l'on suffoque en juillet ou un quartier dortoir dépourvu de commerces alimentaires accessibles à pied peuvent afficher d'excellents chiffres comptables tout en détériorant la santé sociale des habitants. L'évaluation publique doit désormais intégrer la proximité réelle des services essentiels.",
    questionText: "Quelle limite des bilans municipaux traditionnels cette tribune souligne-t-elle ?",
    options: [
      "Ils sont publiés avec plusieurs années de retard sur le budget voté",
      "Ils mesurent des quantités construites sans refléter le bien-être concret des habitants",
      "Ils omettent systématiquement de mentionner le coût des routes",
      "Ils sont rédigés dans un format réservé aux promoteurs immobiliers",
    ],
    correctIndex: 1,
    explanation: "Les chiffres bruts de construction ne rendent pas compte du confort thermique ni de l'accès réel aux services.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Essai sociologique — L'économie de l'abonnement et la dépossession douce",
    textContent:
      "Du logiciel de bureautique aux fonctionnalités chauffantes d'une automobile, en passant par le stockage de nos photographies de famille, la propriété pleine et entière cède insensiblement la place au droit d'usage révocable contre rente mensuelle. Si l'abonnement flatte à court terme l'illusion d'une souplesse sans engagement financier lourd, il place à long terme l'usager dans une vulnérabilité structurelle : interrompre un versement suffit à rendre caduque une mémoire personnelle ou un outil professionnel pourtant matériellement intact.",
    questionText: "Quel risque profond l'auteur identifie-t-il dans la généralisation des abonnements ?",
    options: [
      "La baisse générale de la qualité technique des appareils neufs",
      "La dépendance continue où l'arrêt du paiement prive l'usager d'outils ou de souvenirs déjà acquis",
      "La difficulté comptable de suivre plusieurs factures sur un relevé bancaire",
      "L'absence de concurrence entre les plateformes numériques internationales",
    ],
    correctIndex: 1,
    explanation: "L'usager perd la propriété durable et se retrouve dépendant d'un paiement sans fin pour conserver accès à ses biens ou données.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Éditorial — L'urbanisme du « quart d'heure » à l'épreuve des inégalités",
    textContent:
      "Promouvoir la ville du quart d'heure — où travail, soins, école et culture se trouvent à quinze minutes à pied ou à vélo — risque de demeurer un slogan séduisant mais socialement sélectif si l'on n'encadre pas simultanément la valeur foncière des quartiers centraux. En rendant certains arrondissements plus désirables par la piétonnisation et les parcs, on déclenche souvent une envolée immobilière qui refoule vers les banlieues lointaines et mal desservies précisément les travailleurs essentiels aux revenus modestes qui font tourner la ville.",
    questionText: "À quelle condition la ville du quart d'heure évite-t-elle d'aggraver l'exclusion sociale ?",
    options: [
      "Si l'on interdit la construction de pistes cyclables en centre-ville",
      "Si l'amélioration du cadre de vie s'accompagne de mécanismes régulant les loyers et le foncier",
      "Si tous les emplois industriels sont déplacés vers le centre historique",
      "Si les transports régionaux deviennent exclusivement payants à la distance",
    ],
    correctIndex: 1,
    explanation: "Sans régulation foncière, l'embellissement fait monter les prix et éloigne les travailleurs modestes vers la périphérie.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Philosophie pratique — L'éloge du temps mort dans les espaces publics",
    textContent:
      "Dans des métropoles obsédées par la fluidité des flux et la rentabilisation du moindre mètre carré par des terrasses commerciales ou des bornes publicitaires, flâner sans but productif devient presque suspect. Or, une cité démocratique se reconnaît précisément à la générosité de ses seuils gratuits — parvis, bancs ombragés, fontaines — où l'individu n'est sommé ni d'acheter, ni de circuler, ni d'exhiber un titre quelconque d'utilité économique.",
    questionText: "Selon l'auteur, que révèle la présence d'espaces où l'on peut rester sans consommer ?",
    options: [
      "Un manque de dynamisme commercial des municipalités concernées",
      "La vitalité démocratique et l'hospitalité d'une ville envers tous ses habitants",
      "Une mauvaise gestion budgétaire des services d'urbanisme",
      "Le déclin inévitable des centres-villes au profit des galeries marchandes",
    ],
    correctIndex: 1,
    explanation: "Ces lieux gratuits sans injonction à consommer ni à circuler mesurent le caractère démocratique de la cité.",
  },
  {
    level: "C2",
    textCategory: "communique_officiel",
    textTitle: "Avis juridique — Consentement éclairé et conditions générales illisibles",
    textContent:
      "Affirmer qu'un consommateur a librement consenti au partage de ses données comportementales parce qu'il a coché une case au bas de quarante pages de clauses juridiques rédigées en caractères minuscules relève d'une fiction contractuelle. La validité réelle d'un accord suppose une asymétrie d'information corrigée : l'essentiel des renoncements aux droits personnels doit être présenté de manière saillante, synthétique et compréhensible au premier regard.",
    questionText: "Pourquoi l'auteur qualifie-t-il certains consentements numériques de « fiction contractuelle » ?",
    options: [
      "Parce que les contrats signés en ligne n'ont aucune valeur devant les tribunaux",
      "Parce que la longueur et la complexité des clauses empêchent un choix réellement éclairé",
      "Parce que la majorité des utilisateurs ne possèdent pas de compte courriel valide",
      "Parce que les entreprises modifient le texte toutes les vingt-quatre heures sans logiciel",
    ],
    correctIndex: 1,
    explanation: "Personne ne peut réellement consentir librement à 40 pages de jargon juridique illisible.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Réflexion — La confiance civique comme infrastructure invisible",
    textContent:
      "Lorsque nous déposons une lettre dans une boîte postale ou traversons un passage piéton au feu vert, nous mobilisons sans y penser un immense capital de confiance implicite envers des inconnus et des institutions. Ce capital invisible coûte infiniment moins cher à entretenir par la transparence et l'exemplarité publique qu'à remplacer par des dispositifs policiers, des caméras de surveillance ou des contrats juridiques tatillons une fois la défiance installée.",
    questionText: "Quelle thèse l'auteur défend-il au sujet de la confiance dans la société ?",
    options: [
      "Elle doit être entièrement remplacée par des contrats écrits pour sécuriser les échanges",
      "Elle constitue une ressource précieuse et bien plus économe que le contrôle généralisé",
      "Elle disparaît inévitablement dès qu'une ville dépasse cent mille habitants",
      "Elle repose exclusivement sur la multiplication des caméras dans les rues",
    ],
    correctIndex: 1,
    explanation: "La confiance mutuelle et institutionnelle coûte bien moins cher à préserver qu'à compenser par la surveillance et le contrôle.",
  },
];

// ============================================================================
// SÉRIE 28 : ÉCONOMIE, EMPLOI & MONDE DU TRAVAIL (39 questions)
// ============================================================================
export const CE_SERIES_28_ITEMS: RawCEItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Offre d'emploi — Boulangerie du Coin",
    textContent:
      "Recherche vendeur ou vendeuse à temps partiel (samedi et dimanche, 7 h – 14 h).\nSalaire : 17 $/heure.\nPas d'expérience demandée, formation assurée sur place.\nApportez votre CV en boutique avant vendredi.",
    questionText: "Quels jours faut-il travailler pour cet emploi ?",
    options: [
      "Du lundi au vendredi",
      "Le samedi et le dimanche",
      "Uniquement le mercredi soir",
      "Tous les jours de la semaine",
    ],
    correctIndex: 1,
    explanation: "L'offre précise : « samedi et dimanche, 7 h – 14 h ».",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Courriel — Confirmation d'entretien",
    textContent:
      "Bonjour M. Bélanger,\nNous vous attendons pour votre entretien d'embauche jeudi 19 juin à 9 h 30, au 2e étage, bureau 210.\nVeuillez demander Mme Caron à l'accueil.",
    questionText: "Qui M. Bélanger doit-il demander à son arrivée ?",
    options: [
      "Le directeur des ventes",
      "Madame Caron",
      "Monsieur Roy",
      "L'agent de sécurité",
    ],
    correctIndex: 1,
    explanation: "Le courriel indique : « Veuillez demander Mme Caron à l'accueil ».",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Pause cafétéria",
    textContent:
      "Espace repas du personnel\nOuvert de 11 h 30 à 14 h 30.\nDeux micro-ondes et un réfrigérateur sont à votre disposition.\nMerci de nettoyer votre table après le repas.",
    questionText: "Que demande-t-on aux employés après leur repas ?",
    options: [
      "De fermer la porte à clé",
      "De nettoyer leur table",
      "De payer 2 $ pour le café",
      "De laisser leurs plats dans l'évier",
    ],
    correctIndex: 1,
    explanation: "L'affiche demande : « Merci de nettoyer votre table après le repas ».",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Message interne — Changement de salle",
    textContent:
      "Bonjour à toute l'équipe,\nLa réunion de ce matin à 10 h n'aura pas lieu dans la salle Nord. Elle est déplacée en salle Saint-Laurent au rez-de-chaussée.\nMerci, Claire.",
    questionText: "Où se tient finalement la réunion de 10 h ?",
    options: [
      "Dans la salle Nord",
      "Au 4e étage",
      "Dans la salle Saint-Laurent",
      "À la cafétéria",
    ],
    correctIndex: 2,
    explanation: "Claire indique que la réunion est déplacée en salle Saint-Laurent au rez-de-chaussée.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Annonce — Salon de l'emploi d'Ottawa",
    textContent:
      "Grand Salon de l'Emploi d'Ottawa\nSamedi 12 octobre, de 10 h à 17 h, au Centre des congrès.\nEntrée gratuite pour tous.\nApportez plusieurs copies de votre CV !",
    questionText: "Que conseille l'affiche aux visiteurs d'apporter ?",
    options: [
      "Une photo d'identité",
      "Plusieurs exemplaires de leur CV",
      "Un ordinateur portable",
      "Un billet d'entrée à 10 $",
    ],
    correctIndex: 1,
    explanation: "L'annonce recommande d'apporter plusieurs copies de son CV.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "SMS — Absence au travail",
    textContent:
      "Bonjour Marc, j'ai beaucoup de fièvre ce matin. Je vais chez le médecin à 10 h et je ne peux pas venir travailler aujourd'hui. Je t'enverrai le certificat ce soir. Sonia.",
    questionText: "Pourquoi Sonia ne vient-elle pas travailler ?",
    options: [
      "Elle prend des vacances",
      "Elle est malade",
      "Son train est annulé",
      "Elle suit une formation",
    ],
    correctIndex: 1,
    explanation: "Sonia a beaucoup de fièvre et consulte un médecin.",
  },
  // A2 (7..12)
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Note interne — Nouvelles cartes d'accès",
    textContent:
      "Chers collègues,\nÀ partir de lundi prochain, l'accès au bâtiment principal se fera uniquement avec la nouvelle carte magnétique bleue. Merci de passer au secrétariat des ressources humaines avant vendredi 16 h pour échanger votre ancien badge gris contre le nouveau.",
    questionText: "Que doivent faire les employés avant vendredi 16 h ?",
    options: [
      "Acheter un badge neuf à la réception",
      "Échanger leur ancien badge contre une nouvelle carte bleue",
      "Travailler obligatoirement depuis leur domicile",
      "Envoyer leur photo par courriel au gardien",
    ],
    correctIndex: 1,
    explanation: "Ils doivent passer aux ressources humaines échanger leur ancien badge gris contre la carte bleue.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Offre d'emploi — Commis d'entrepôt",
    textContent:
      "Logistique Express Laval recherche 3 commis d'entrepôt à temps plein (40 h/semaine, du lundi au vendredi, 8 h – 16 h 30).\nTâches : préparation de commandes, réception de colis et rangement.\nExigences : bonne forme physique, ponctualité. Permis de chariot élévateur apprécié mais non obligatoire (formation payée par l'entreprise).",
    questionText: "Faut-il déjà avoir le permis de chariot élévateur pour postuler ?",
    options: [
      "Oui, c'est une condition éliminatoire",
      "Non, l'entreprise peut financer la formation",
      "Oui, avec au moins trois ans de pratique",
      "Uniquement pour le travail de nuit",
    ],
    correctIndex: 1,
    explanation: "L'annonce précise qu'il est non obligatoire et que la formation est payée par l'entreprise.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Atelier gratuit rédaction de CV canadien",
    textContent:
      "Bonjour,\nVous cherchez un emploi au Canada ? Notre organisme organise un atelier pratique mardi prochain de 13 h 30 à 15 h 30 pour adapter votre CV aux normes canadiennes (sans photo, sans âge ni situation familiale). Places limitées à 15 personnes. Inscription par téléphone au 514-555-0192.",
    questionText: "Quelle particularité du CV canadien est mentionnée dans l'invitation ?",
    options: [
      "Il doit comporter trois pages minimum",
      "On n'y met pas de photo, d'âge ni de statut familial",
      "Il doit être rédigé exclusivement à la main",
      "Il faut joindre une photocopie du passeport",
    ],
    correctIndex: 1,
    explanation: "Le texte précise : « sans photo, sans âge ni situation familiale ».",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Message de bienvenue — Nouvel employé",
    textContent:
      "Bienvenue chez Horizon Conseil, Thomas !\nPour votre première journée lundi, présentez-vous à 9 h 00 au 5e étage. Le matin sera consacré à la remise de votre ordinateur et à la visite des bureaux. À midi, l'équipe vous invite à déjeuner au restaurant voisin (offert par l'entreprise).",
    questionText: "Qu'est-il prévu pour le repas de midi lundi ?",
    options: [
      "Thomas doit apporter son propre panier-repas",
      "L'équipe déjeune ensemble au restaurant aux frais de l'entreprise",
      "La pause du midi est annulée le premier jour",
      "Une réunion de deux heures remplace le déjeuner",
    ],
    correctIndex: 1,
    explanation: "L'équipe invite Thomas au restaurant voisin, offert par l'entreprise.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Note RH — Demandes de congés d'été",
    textContent:
      "Rappel annuel aux employés :\nLes demandes de congés payés pour les mois de juillet et août doivent être saisies sur le portail interne avant le 15 avril. Afin de garantir le bon fonctionnement des services, aucune équipe ne peut avoir plus de deux personnes absentes simultanément.",
    questionText: "Quelle règle encadre les départs en vacances d'été ?",
    options: [
      "Les congés sont limités à trois jours en juillet",
      "Pas plus de deux membres d'une même équipe ne peuvent partir en même temps",
      "Les nouveaux employés n'ont pas le droit de poser de congés",
      "Les demandes se font uniquement par lettre papier en juin",
    ],
    correctIndex: 1,
    explanation: "Pas plus de deux personnes par équipe ne peuvent être absentes simultanément.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Accusé de réception de candidature",
    textContent:
      "Bonjour Madame Lemaire,\nNous accusons bonne réception de votre candidature pour le poste d'adjointe administrative. Notre comité de sélection examine actuellement les dossiers. Si votre profil est retenu, nous vous contacterons d'ici deux semaines pour un premier entretien téléphonique de quinze minutes.",
    questionText: "À quel moment Mme Lemaire sera-t-elle contactée si sa candidature est retenue ?",
    options: [
      "Le lendemain matin à 8 h",
      "Dans un délai maximal de deux semaines",
      "Dans deux mois après le Salon de l'emploi",
      "Elle doit rappeler elle-même chaque lundi",
    ],
    correctIndex: 1,
    explanation: "L'entreprise contactera les personnes retenues d'ici deux semaines.",
  },
  // B1 (13..19)
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Normes du travail — Heures supplémentaires et pause repas",
    textContent:
      "Selon la Loi sur les normes du travail du Québec, la semaine normale de travail est généralement fixée à 40 heures. Au-delà de ce seuil hebdomadaire, les heures effectuées à la demande de l'employeur doivent être majorées de 50 %, soit payées au taux horaire multiplié par 1,5. Par ailleurs, après cinq heures consécutives de travail, le salarié a droit à une période de repas de 30 minutes sans salaire, sauf s'il doit rester disponible à son poste durant cette pause.",
    questionText: "Dans quel cas la pause repas de 30 minutes doit-elle être rémunérée ?",
    options: [
      "Systématiquement pour tous les salariés sans exception",
      "Lorsque l'employé doit rester à la disposition de son employeur pendant la pause",
      "Uniquement les vendredis et samedis soir",
      "Seulement pour les employés ayant plus de cinq ans d'ancienneté",
    ],
    correctIndex: 1,
    explanation: "Elle n'est pas payée sauf si le salarié doit demeurer disponible à son poste.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Emploi — L'importance des compétences comportementales à l'embauche",
    textContent:
      "De plus en plus de PME canadiennes adoptent le recrutement basé sur les compétences plutôt que sur l'unique prestige des diplômes. Lors des entrevues, les responsables cherchent surtout à évaluer la fiabilité, l'autonomie et l'aptitude à collaborer dans des équipes multiculturelles. Un candidat capable d'illustrer par des exemples concrets comment il a résolu un malentendu professionnel ou appris rapidement un nouvel outil aura souvent l'avantage sur un profil plus théorique.",
    questionText: "Comment un candidat peut-il se démarquer lors d'un entretien selon l'article ?",
    options: [
      "En présentant uniquement ses diplômes universitaires encadrés",
      "En donnant des exemples précis de résolution de problèmes et d'adaptation",
      "En demandant une augmentation de salaire dès la première question",
      "En affirmant qu'il préfère toujours travailler seul sans équipe",
    ],
    correctIndex: 1,
    explanation: "Illustrer concrètement sa capacité à résoudre un problème ou apprendre vite fait la différence.",
  },
  {
    level: "B1",
    textCategory: "courriel",
    textTitle: "Politique d'entreprise — Modalités du mode hybride",
    textContent:
      "À l'ensemble du personnel,\nNotre politique de travail hybride prévoit une présence au bureau au moins deux jours par semaine, incluant obligatoirement le mercredi pour les rencontres interservices. L'entreprise met à disposition une allocation annuelle unique de 400 $ sur justificatifs pour équiper votre poste de travail à domicile (chaise ergonomique, écran ou clavier). Les frais d'abonnement Internet restent toutefois à la charge de l'employé.",
    questionText: "Que couvre l'allocation annuelle de 400 $ accordée aux salariés ?",
    options: [
      "La totalité de leur facture mensuelle d'électricité et d'Internet",
      "L'achat de matériel ergonomique pour travailler chez soi",
      "Les billets de transport en commun pour venir le mercredi",
      "Les repas commandés à domicile pendant la semaine",
    ],
    correctIndex: 1,
    explanation: "Elle sert à équiper le bureau à domicile (chaise, écran, clavier), hors abonnement Internet.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Carrière — Le mentorat pour accélérer l'insertion professionnelle",
    textContent:
      "Arriver avec une solide expérience acquise à l'étranger ne suffit pas toujours à comprendre les codes implicites du marché du travail canadien. Les programmes de jumelage professionnel associent gratuitement un nouvel arrivant à un cadre établi dans le même secteur pendant trois mois. Au-delà de la correction du CV, ces échanges réguliers permettent de décoder le ton attendu en entrevue, de découvrir des associations sectorielles et de se bâtir un premier réseau de confiance.",
    questionText: "Quel est le principal atout d'un programme de jumelage pour un nouvel arrivant ?",
    options: [
      "Obtenir un prêt bancaire pour lancer son entreprise dès le premier jour",
      "Comprendre les codes locaux du secteur et développer un premier réseau",
      "Faire traduire gratuitement ses diplômes par un notaire",
      "Recevoir un salaire versé par l'association pendant trois mois",
    ],
    correctIndex: 1,
    explanation: "Le mentor aide à saisir les usages locaux en entrevue et à bâtir un premier réseau professionnel.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Guide pratique — Reconnaître ses acquis professionnels",
    textContent:
      "Dans les métiers réglementés (soins infirmiers, ingénierie, comptabilité, construction), l'exercice officiel exige l'inscription auprès de l'ordre professionnel provincial concerné. Afin d'éviter de tout recommencer à zéro, la démarche de reconnaissance des acquis et des compétences (RAC) évalue ce que vous savez déjà faire en situation réelle : vous ne suivez ainsi en formation d'appoint que les modules manquants liés aux normes techniques ou juridiques locales.",
    questionText: "À quoi sert la démarche de reconnaissance des acquis (RAC) ?",
    options: [
      "À éviter de devoir suivre des cours sur des compétences déjà maîtrisées",
      "À dispenser définitivement les étrangers de tout examen de français",
      "À transformer un diplôme technique en doctorat universitaire",
      "À obtenir automatiquement un emploi dans la fonction publique fédérale",
    ],
    correctIndex: 0,
    explanation: "Elle évite de tout refaire en ciblant uniquement les modules complémentaires sur les normes locales.",
  },
  {
    level: "B1",
    textCategory: "courriel",
    textTitle: "Courriel syndical — Droit de refuser une tâche dangereuse",
    textContent:
      "Chers membres,\nNous vous rappelons qu'en vertu de la législation sur la santé et la sécurité au travail, tout salarié possède le droit légal de refuser d'exécuter une tâche s'il a un motif raisonnable de croire qu'elle présente un danger immédiat pour sa santé ou sa vie (absence de harnais en hauteur, fuite chimique, machine défectueuse). Ce refus doit être signalé immédiatement au supérieur afin que la situation soit sécurisée sans aucune sanction disciplinaire possible.",
    questionText: "Que garantit la loi au travailleur qui exerce un droit de refus justifié ?",
    options: [
      "Le doublement immédiat de sa prime annuelle",
      "L'absence de sanction disciplinaire pour avoir signalé un danger réel",
      "La fermeture immédiate et définitive de l'usine",
      "Une mutation automatique vers un poste de bureau",
    ],
    correctIndex: 1,
    explanation: "L'employé peut refuser une tâche dangereuse et la signaler sans encourir de sanction.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Tendance — La reconversion professionnelle après quarante ans",
    textContent:
      "Autrefois perçue comme un signe d'instabilité, la réorientation à mi-carrière est devenue courante au Canada. Portés par le manque de main-d'œuvre dans les services publics, le numérique et l'environnement, de nombreux adultes reprennent une formation technique courte d'un an pour changer de voie. Les employeurs apprécient particulièrement leur maturité organisationnelle et leur calme face aux imprévus, qui compensent largement une arrivée plus récente dans le métier.",
    questionText: "Pourquoi les recruteurs valorisent-ils les candidats en reconversion après quarante ans ?",
    options: [
      "Parce qu'ils acceptent de travailler sans aucune rémunération pendant un an",
      "Pour leur maturité professionnelle et leur sang-froid dans l'organisation",
      "Parce qu'ils n'ont jamais besoin de congés familiaux",
      "Parce que leurs anciens diplômes dispensent l'entreprise de payer des impôts",
    ],
    correctIndex: 1,
    explanation: "Les employeurs apprécient leur maturité organisationnelle et leur calme face aux imprévus.",
  },
  // B2 (20..29)
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Économie — Pourquoi les hausses du salaire minimum ne provoquent plus toujours de pertes d'emplois",
    textContent:
      "Pendant des décennies, la théorie économique classique prédisait qu'augmenter le salaire minimum légal entraînerait mécaniquement des licenciements dans la restauration et le commerce de détail. Or, plusieurs études empiriques nord-américaines publiées ces cinq dernières années nuance fortement ce scénario. Dans un contexte de pénurie de main-d'œuvre, une meilleure rémunération réduit spectaculairement le roulement du personnel : les commerces économisent ainsi des coûts considérables de recrutement et de formation permanente tout en offrant un service plus stable à leur clientèle.",
    questionText: "Comment une hausse du salaire minimum peut-elle finalement profiter aussi aux commerces ?",
    options: [
      "Elle leur permet de remplacer tous les vendeurs par des automates",
      "Elle diminue les départs fréquents d'employés et les coûts de recrutement répétés",
      "Elle oblige les clients à laisser des pourboires obligatoires de 20 %",
      "Elle exonère les petits commerces des taxes municipales locales",
    ],
    correctIndex: 1,
    explanation: "En réduisant le roulement du personnel, elle évite aux entreprises de recruter et former sans cesse.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Analyse — Le mythe de la disponibilité permanente dans les emplois de bureau",
    textContent:
      "La démocratisation des téléphones professionnels et des messageries instantanées a progressivement brouillé la frontière entre vie privée et obligations professionnelles. Répondre à un message à vingt-deux heures passe parfois à tort pour une preuve d'engagement ou d'ambition, créant une pression tacite sur l'ensemble d'une équipe. Face à l'essor des épuisements professionnels, plusieurs provinces canadiennes exigent désormais des employeurs comptant plus de vingt-cinq salariés qu'ils rédigent une politique claire encadrant le droit à la déconnexion en dehors des heures convenues.",
    questionText: "Quel problème les politiques sur le droit à la déconnexion cherchent-elles à corriger ?",
    options: [
      "La lenteur des réseaux Wi-Fi dans les trains de banlieue",
      "La pression implicite poussant les salariés à rester joignables hors des heures de travail",
      "Le refus des jeunes employés d'utiliser les ordinateurs de bureau",
      "L'interdiction d'envoyer des courriels entre services voisins",
    ],
    correctIndex: 1,
    explanation: "Elles encadrent la frontière vie privée/travail pour freiner la disponibilité permanente et le surmenage.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Industrie — Le déficit silencieux des métiers techniques et manuels",
    textContent:
      "Pendant que les amphithéâtres universitaires accueillent des cohortes records en gestion et en communication, les chantiers, usines automatisées et ateliers de maintenance peinent à recruter des électriciens industriels, soudeurs spécialisés et techniciens en réfrigération. Cette pénurie ne tient pas à un manque de rémunération — ces professions offrent souvent des salaires d'entrée supérieurs à la moyenne nationale — mais à un préjugé culturel tenace qui continue de présenter les filières techniques comme des orientations par défaut.",
    questionText: "À quoi l'article attribue-t-il principalement la pénurie dans les métiers techniques ?",
    options: [
      "À des salaires nettement inférieurs au minimum légal",
      "À une dévalorisation culturelle persistante des formations manuelles et techniques",
      "À la fermeture de tous les centres de formation professionnelle",
      "À l'absence totale d'emplois dans les villes de plus de cent mille habitants",
    ],
    correctIndex: 1,
    explanation: "Malgré de bons salaires, un préjugé culturel continue de dévaloriser ces filières.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Gestion — Les limites des bureaux à aire ouverte pour la concentration",
    textContent:
      "Adoptés avec enthousiasme pour réduire les coûts immobiliers et stimuler soi-disant la créativité spontanée, les plateaux de bureaux entièrement ouverts montrent aujourd'hui leurs failles. Des mesures acoustiques et cognitives révèlent qu'un collaborateur interrompu par les conversations voisines met en moyenne vingt minutes à retrouver sa concentration profonde. En conséquence, les entreprises revoient leurs aménagements en installant des cabines insonorisées et des zones strictement silencieuses à côté des salles collaboratives.",
    questionText: "Pourquoi de nombreuses entreprises réaménagent-elles leurs bureaux ouverts ?",
    options: [
      "Pour augmenter le nombre de postes de direction sur chaque étage",
      "Parce que le bruit et les interruptions nuisent gravement à la concentration",
      "Parce que les employés refusent de partager la même machine à café",
      "Pour économiser sur la facture d'éclairage LED",
    ],
    correctIndex: 1,
    explanation: "Le bruit des plateaux ouverts nuit à la concentration profonde, poussant à ajouter des zones calmes.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Tribune — Intégrer l'expérience internationale sans exiger « l'expérience canadienne » à l'embauche",
    textContent:
      "Pendant des années, nombre d'immigrants qualifiés se sont heurtés à un cercle vicieux absurde : se voir refuser un poste faute d'« expérience canadienne » alors qu'il faut précisément être embauché une première fois pour l'acquérir. Plusieurs ordres professionnels et provinces interdisent désormais cette exigence vague dans les offres d'emploi et les procédures d'agrément, invitant les recruteurs à évaluer objectivement les réalisations concrètes d'un candidat, quel que soit le pays où il les a accomplies.",
    questionText: "En quoi l'exigence d'une « expérience canadienne » était-elle problématique selon la tribune ?",
    options: [
      "Elle obligeait les employeurs à traduire toutes leurs annonces en trois langues",
      "Elle créait une barrière circulaire bloquant l'accès au premier emploi local",
      "Elle coûtait trop cher en vérification de casier judiciaire",
      "Elle concernait uniquement les emplois étudiants de vacances",
    ],
    correctIndex: 1,
    explanation: "Refuser quelqu'un faute d'expérience locale l'empêche précisément d'acquérir cette première expérience.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Commerce — Comment les PME canadiennes automatisent sans licencier",
    textContent:
      "Contrairement à la crainte d'un remplacement massif des équipes, plusieurs manufactures familiales québécoises qui ont investi dans des bras robotisés collaborent différemment avec l'automatisation. En confiant aux machines les tâches répétitives de soudure nocturne ou de palettisation lourde qui provoquaient auparavant de nombreux troubles musculosquelettiques, elles ont réaffecté leurs ouvriers expérimentés vers le contrôle qualité, la programmation et le service après-vente personnalisé, réduisant ainsi les blessures tout en augmentant leur carnet de commandes.",
    questionText: "Quel changement concret l'introduction des robots a-t-elle produit pour les ouvriers de ces PME ?",
    options: [
      "Ils ont dû accepter une baisse de 30 % de leur salaire horaire",
      "Ils ont été orientés vers des tâches plus qualifiées et moins pénibles physiquement",
      "Ils travaillent désormais uniquement pendant les quarts de nuit",
      "La moitié du personnel a été remplacée par des stagiaires temporaires",
    ],
    correctIndex: 1,
    explanation: "Les tâches lourdes ont été confiées aux robots et les salariés réaffectés au contrôle qualité et à la programmation.",
  },
  {
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Orientation — L'essor des micro-attestations universitaires pour cadres actifs",
    textContent:
      "Face à l'évolution rapide des normes environnementales et des outils analytiques, rares sont les salariés capables de suspendre leur carrière pendant deux ans pour reprendre un programme universitaire traditionnel. Les établissements d'enseignement supérieur déploient désormais de courtes certifications intensives de 60 à 90 heures, suivies en soirée ou à distance, validant une compétence opérationnelle précise directement reconnue par les employeurs dans les grilles de progression salariale.",
    questionText: "À quel besoin professionnel répondent les micro-attestations universitaires ?",
    options: [
      "Permettre d'acquérir rapidement une compétence ciblée tout en restant en emploi",
      "Remplacer le diplôme d'études secondaires pour entrer à l'université",
      "Garantir un congé sabbatique payé de deux ans à tous les salariés",
      "Former uniquement des enseignants de niveau primaire",
    ],
    correctIndex: 0,
    explanation: "Elles permettent aux actifs de se mettre à jour sur un sujet précis sans interrompre leur emploi.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Économie régionale — Le défi de la relève dans les entreprises agricoles et artisanales",
    textContent:
      "Au cours des dix prochaines années, près de quatre propriétaires de PME régionales sur dix partiront à la retraite. Or, faute de successeurs au sein de leur propre famille, nombre de menuiseries, garages ou exploitations laitières rentables risquent de fermer faute de repreneurs. Des fonds coopératifs se mobilisent aujourd'hui pour financer la reprise d'entreprises directement par leurs propres salariés, préservant ainsi le tissu économique des petites villes et les savoir-faire locaux.",
    questionText: "Quelle solution est déployée pour éviter la fermeture de PME rentables sans héritiers ?",
    options: [
      "Transformer systématiquement ces ateliers en entrepôts commerciaux",
      "Aider financièrement les employés actuels à racheter l'entreprise",
      "Importer des produits finis pour remplacer toute production locale",
      "Interdire aux fondateurs de prendre leur retraite avant soixante-dix ans",
    ],
    correctIndex: 1,
    explanation: "Des fonds soutiennent la reprise de l'entreprise directement par ses propres salariés.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Analyse — Pourquoi les entrevues structurées réduisent les biais inconscients",
    textContent:
      "L'entretien d'embauche « à l'instinct », fondé sur le sentiment de sympathie immédiate durant les cinq premières minutes, favorise souvent sans le vouloir les candidats qui ressemblent socialement ou culturellement au recruteur. À l'inverse, l'entrevue structurée consiste à poser à tous les candidats exactement les mêmes questions mises en situation et à noter leurs réponses selon une grille objective définie à l'avance. Les organisations qui adoptent cette méthode constatent non seulement une plus grande diversité des profils recrutés, mais aussi une meilleure réussite au bout d'un an.",
    questionText: "Qu'apporte l'utilisation d'une grille d'entretien identique pour tous les candidats ?",
    options: [
      "Une durée d'entretien réduite à moins de trois minutes par personne",
      "Des décisions plus équitables, moins influencées par les affinités subjectives",
      "L'élimination automatique des candidats ayant changé de ville",
      "La suppression de la période d'essai légale",
    ],
    correctIndex: 1,
    explanation: "La grille standardisée limite les biais d'affinité et améliore l'équité ainsi que la pertinence du recrutement.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Finances personnelles — Les travailleurs autonomes face à l'irrégularité des revenus",
    textContent:
      "Qu'ils soient graphistes, traducteurs ou consultants en informatique, les travailleurs indépendants bénéficient d'une grande liberté d'horaire mais doivent assumer seuls l'absence de congés payés et la fluctuation des mandats. Les conseillers financiers recommandent de dissocier strictement le compte bancaire professionnel du compte personnel et de se verser un « salaire fixe » mensuel prélevé sur une réserve tampon équivalente à quatre ou six mois de charges fixes afin d'amortir les périodes creuses.",
    questionText: "Quelle stratégie est conseillée aux travailleurs autonomes pour lisser leurs revenus ?",
    options: [
      "Refuser tous les contrats durant les mois d'été",
      "Séparer leurs comptes et se verser une somme mensuelle régulière depuis une réserve",
      "Investir la totalité de chaque facture dès réception sur des actions risquées",
      "Ne jamais prendre aucun jour de repos durant l'année",
    ],
    correctIndex: 1,
    explanation: "Dissocier les comptes et se verser un salaire fixe depuis une réserve tampon évite les à-coups budgétaires.",
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Essai économique — Le paradoxe de la productivité dans le secteur des services",
    textContent:
      "On mesure aisément les gains de productivité d'une usine produisant deux fois plus de voitures en une heure qu'il y a trente ans. Mais comment appliquer ce même indicateur quantitatif à une infirmière gériatrique, à un enseignant spécialisé ou à un musicien d'orchestre ? Exiger d'un soignant qu'il « traite » deux fois plus de patients par heure ne constitue pas un gain d'efficacité, mais une dégradation mécanique de la qualité humaine du soin. La valeur de certains métiers réside précisément dans le temps incompressible accordé à la relation.",
    questionText: "Quelle limite conceptuelle l'auteur oppose-t-il à la mesure industrielle de la productivité ?",
    options: [
      "Les machines hospitalières sont trop lentes pour les soins courants",
      "Réduire le temps par personne dans les métiers relationnels altère la nature même du service",
      "Les enseignants refusent d'utiliser des supports de cours numériques",
      "La productivité industrielle a stagné partout depuis trois décennies",
    ],
    correctIndex: 1,
    explanation: "Dans les métiers du soin ou de l'éducation, la qualité repose sur le temps consacré à l'autre, qui n'est pas compressible sans perte.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Tribune — Au-delà du salaire : la quête de reconnaissance et d'utilité sociale",
    textContent:
      "Si la rémunération juste demeure le socle indiscutable de tout contrat salarial digne, expliquer les démissions actuelles par le seul appât financier constitue une lecture réductrice. Les enquêtes longitudinales montrent que la perte de sens — lorsque les salariés perçoivent leurs tâches comme purement bureaucratiques ou contradictoires avec la qualité de leur métier — pèse davantage sur le désengagement que la charge horaire brute. Redonner une marge d'initiative réelle aux équipes de terrain reste le premier levier de fidélisation.",
    questionText: "Quel facteur principal de démotivation ce texte met-il en lumière ?",
    options: [
      "L'allongement excessif des vacances d'été dans les grandes entreprises",
      "Le sentiment d'accomplir un travail absurde privé d'autonomie et de sens",
      "La présence de trop nombreuses réunions conviviales le vendredi matin",
      "La concurrence directe des étudiants en stage non rémunéré",
    ],
    correctIndex: 1,
    explanation: "Le sentiment d'effectuer des tâches vides de sens ou contraires à l'éthique du métier pèse plus lourd que les heures travaillées.",
  },
  {
    level: "C1",
    textCategory: "article_presse",
    textTitle: "Analyse — L'illusion de la méritocratie face aux réseaux informels d'embauche",
    textContent:
      "Une part substantielle des postes de direction ou de conseil spécialisé n'atteint jamais les sites d'annonces publiques : elle se pourvoit par recommandation directe au sein du « marché caché ». Bien que compréhensible du point de vue de l'employeur cherchant à réduire le risque d'erreur de recrutement, cette dépendance aux réseaux affinitaires tend à reproduire silencieusement les inégalités sociales en marginalisant les candidats talentueux issus de milieux ou de régions éloignés des cercles décisionnels.",
    questionText: "Quel effet pervers engendre le recours majoritaire au « marché caché » de l'emploi ?",
    options: [
      "Il prolonge la durée des publications sur les portails publics gratuits",
      "Il perpétue l'exclusion de candidats compétents dépourvus de réseaux familiaux ou sociaux établis",
      "Il empêche les entreprises d'exiger des diplômes universitaires",
      "Il provoque une baisse immédiate des salaires d'entrée dans le secteur public",
    ],
    correctIndex: 1,
    explanation: "La cooptation affinitaire favorise la reproduction sociale au détriment des candidats talentueux hors des réseaux établis.",
  },
  {
    level: "C1",
    textCategory: "communique_officiel",
    textTitle: "Rapport — Intelligence artificielle générative et redéfinition des postes débutants",
    textContent:
      "Les premiers bilans sectoriels dans le droit, la traduction et le développement logiciel suggèrent que les outils génératifs automatisent précisément les tâches simples — résumés documentaires, premières ébauches, tests élémentaires — qui servaient traditionnellement d'apprentissage progressif aux jeunes diplômés. Si les entreprises suppriment les postes subalternes à court terme, elles risquent à moyen terme une pénurie aiguë de cadres intermédiaires faute d'avoir formé la relève sur le terrain.",
    questionText: "Quel risque stratégique à moyen terme ce rapport signale-t-il pour les entreprises ?",
    options: [
      "Une surcharge électrique dans les immeubles de bureaux",
      "Tarir le vivier futur de professionnels aguerris en supprimant les postes d'entrée",
      "Rendre les logiciels de bureau totalement gratuits pour les étudiants",
      "Obliger les avocats seniors à rédiger manuellement chaque contrat",
    ],
    correctIndex: 1,
    explanation: "En supprimant les tâches simples qui formaient les juniors, les organisations risquent de manquer demain de cadres expérimentés.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Point de vue — L'ambiguïté managériale du « télétravail contrôlé »",
    textContent:
      "Accorder le travail à distance tout en déployant des logiciels qui enregistrent les frappes au clavier ou prennent des captures d'écran aléatoires trahit une contradiction profonde de gouvernance. Plutôt que d'évaluer un collaborateur sur l'atteinte claire d'objectifs convenus, cette surveillance numérique importe les réflexes les plus rigides du contrôle de présence jusque dans la sphère domestique, détruisant la confiance mutuelle qui conditionne pourtant l'engagement sincère.",
    questionText: "Que critique l'auteur dans l'usage de logiciels espions pour le télétravail ?",
    options: [
      "Ils ralentissent légèrement les appels vidéo du lundi matin",
      "Ils substituent une surveillance intrusive à une gestion fondée sur les résultats et la confiance",
      "Ils sont incompatibles avec les ordinateurs portables récents",
      "Ils empêchent les salariés de prendre leur pause déjeuner légale",
    ],
    correctIndex: 1,
    explanation: "Cette surveillance ruine la confiance et préfère le contrôle du temps présentiel virtuel à l'évaluation par objectifs.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Essai philosophique — De la valeur du loisir contre l'idolâtrie de l'hyperactivité",
    textContent:
      "Dans nos sociétés contemporaines, se dire « débordé » fonctionne curieusement comme un emblème de statut social, comme si la valeur morale d'un individu se mesurait à son degré d'épuisement permanent. À rebours de la sagesse antique qui voyait dans l'otium — ce temps soustrait à la nécessité matérielle — la condition même de la pensée politique et de l'amitié, l'injonction actuelle à optimiser chaque minute transforme même le repos en « récupération performative » destinée à mieux produire le lendemain.",
    questionText: "Que dénonce l'auteur dans la conception contemporaine du repos ?",
    options: [
      "Le fait que les vacances soient devenues plus longues qu'au siècle dernier",
      "Sa soumission à une logique utilitaire visant uniquement à restaurer sa capacité de travail",
      "L'interdiction progressive des congés payés dans le secteur public",
      "La disparition complète des activités sportives en plein air",
    ],
    correctIndex: 1,
    explanation: "Même le temps libre est réduit à une simple maintenance utilitaire pour rester performant plutôt qu'un espace gratuit de pensée.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Économie politique — Le prix des externalités environnementales dans les bilans comptables",
    textContent:
      "Une entreprise qui réalise des marges confortables tout en rejetant gratuitement ses effluents thermiques dans un cours d'eau ou en épuisant les sols agricoles n'affiche une rentabilité élevée que par un artifice comptable : elle inscrit les recettes dans ses livres privés mais reporte les coûts de dépollution ou de santé publique sur la collectivité et les générations futures. Intégrer ces externalités négatives au bilan véritable ne constitue pas une entrave au marché, mais le rétablissement d'une vérité des prix élémentaire.",
    questionText: "Pourquoi l'auteur estime-t-il que certains bilans bénéficiaires relèvent d'un « artifice comptable » ?",
    options: [
      "Parce que les logiciels comptables commettent souvent des erreurs d'addition",
      "Parce qu'ils omettent de compter les dommages écologiques supportés par la société",
      "Parce que les grandes sociétés paient leurs impôts dans plusieurs devises",
      "Parce que les investisseurs refusent de consulter les rapports annuels",
    ],
    correctIndex: 1,
    explanation: "Les profits privés sont gonflés par le fait que les coûts de pollution restent à la charge de la collectivité.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Réflexion — L'érosion du savoir tacite lors des vagues de départs massifs",
    textContent:
      "Lorsqu'une organisation procède à des départs anticipés massifs pour alléger sa masse salariale trimestrielle, elle suppose à tort que l'expertise des anciens se résume à ce qui figure dans les manuels de procédures. Or, l'essentiel de la fiabilité d'un atelier ou d'une rédaction réside dans un savoir tacite — reconnaître à l'oreille l'usure d'une turbine, anticiper la réaction d'un fournisseur, désamorcer une crise — qui ne s'acquiert que par compagnonnage patient entre générations.",
    questionText: "Quelle perte stratégique les plans de départs précipités sous-estiment-ils ?",
    options: [
      "Le coût d'achat des nouveaux fauteuils pour les remplaçants",
      "La disparition de savoir-faire informels impossibles à consigner dans un manuel écrit",
      "L'allongement administratif des déclarations fiscales annuelles",
      "La baisse temporaire des réservations de salles de réunion",
    ],
    correctIndex: 1,
    explanation: "Les savoirs tacites acquis par expérience et transmis par compagnonnage disparaissent avec les départs brusques.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Sociologie — La « passion » professionnelle comme instrument de précarisation",
    textContent:
      "Dans les métiers culturels, médiatiques ou humanitaires, l'invocation constante de la « vocation » tend parfois à légitimer des rémunérations symboliques et des horaires extensibles à l'infini. On suggère insidieusement que réclamer un salaire décent trahirait un manque de dévouement à la cause. Démystifier cette rhétorique ne signifie pas renier l'attachement sincère à un métier, mais rappeler que l'épanouissement personnel ne saurait jamais servir de monnaie d'échange à la précarité matérielle.",
    questionText: "Quel glissement abusif lié à la notion de « vocation » ce texte critique-t-il ?",
    options: [
      "L'interdiction d'enseigner les arts dans les universités publiques",
      "L'utilisation de la passion pour justifier des salaires insuffisants et des abus horaires",
      "La multiplication des diplômes obligatoires pour exercer un métier manuel",
      "Le désintérêt croissant des jeunes pour le secteur culturel",
    ],
    correctIndex: 1,
    explanation: "La vocation est détournée pour faire accepter de bas revenus sous prétexte de dévouement.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Éditorial — Gouvernance algorithmique vs responsabilité humaine",
    textContent:
      "À mesure que des algorithmes d'optimisation planifient les horaires fragmentés dans la grande distribution, fixent les cadences en entrepôt ou déclenchent automatiquement des avertissements disciplinaires, la responsabilité patronale semble se dissoudre derrière l'écran neutre du calcul statistique. Pourtant, derrière chaque ligne de code se tient un choix humain de paramétrage : aucun programme ne devrait jamais exonérer une direction de répondre moralement et juridiquement des conditions qu'elle impose à ceux qui travaillent.",
    questionText: "Quelle exigence juridique et morale l'éditorial rappelle-t-il aux dirigeants ?",
    options: [
      "Abandonner tout usage des tableurs dans la gestion des stocks",
      "Assumer pleinement la responsabilité des effets de leurs logiciels sur les travailleurs",
      "Publier gratuitement le code source de toutes leurs applications internes",
      "Permettre aux clients d'ajuster eux-mêmes les horaires des caissiers",
    ],
    correctIndex: 1,
    explanation: "Le code résulte de choix de gestion : l'employeur demeure responsable des conditions de travail qui en découlent.",
  },
];

// ============================================================================
// SÉRIE 29 : ÉDUCATION, SANTÉ PUBLIQUE & ENVIRONNEMENT (39 questions)
// ============================================================================
export const CE_SERIES_29_ITEMS: RawCEItem[] = [
  // A1 (1..6)
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Clinique médicale sans rendez-vous",
    textContent:
      "Clinique du Parc\nOuverture des inscriptions sans rendez-vous dès 7 h 30.\nApportez votre carte d'assurance maladie valide et la liste de vos médicaments.\nPort du masque conseillé en cas de toux ou de fièvre.",
    questionText: "Que doit-on obligatoirement apporter en arrivant à la clinique ?",
    options: [
      "Son bulletin scolaire",
      "Sa carte d'assurance maladie valide",
      "Une bouteille d'eau minérale",
      "Son passeport original",
    ],
    correctIndex: 1,
    explanation: "L'affiche demande la carte d'assurance maladie valide et la liste des médicaments.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Mot de l'enseignant — Sortie scolaire",
    textContent:
      "Chers parents,\nVendredi 24 mai, la classe de 4e année visitera le Biodôme.\nDépart en autobus à 8 h 45 devant l'école, retour à 15 h 30.\nMerci de préparer un dîner froid sans noix ni arachides.",
    questionText: "Qu'est-il interdit de mettre dans le repas des enfants ?",
    options: [
      "Des fruits frais",
      "Du pain complet",
      "Des noix et des arachides",
      "Des bouteilles d'eau",
    ],
    correctIndex: 2,
    explanation: "Le mot précise : « un dîner froid sans noix ni arachides ».",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Panneau — Tri sélectif universitaire",
    textContent:
      "Aidez notre campus à rester propre !\nBac BLEU : papiers, cartons et bouteilles propres.\nBac BRUN : restes alimentaires et serviettes en papier.\nBac NOIR : emballages plastiques sales et gobelets cirés.",
    questionText: "Dans quel bac faut-il jeter un trognon de pomme ?",
    options: [
      "Le bac bleu",
      "Le bac brun",
      "Le bac noir",
      "N'importe lequel",
    ],
    correctIndex: 1,
    explanation: "Les restes alimentaires vont dans le bac brun.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "SMS — Rappel de vaccination",
    textContent:
      "Centre local de services communautaires (CLSC) :\nVotre rappel de vaccin contre la grippe est gratuit cette semaine pour les personnes de 60 ans et plus. Sans rendez-vous de 9 h à 16 h.",
    questionText: "Combien coûte le vaccin pour une personne de 65 ans ?",
    options: [
      "15 dollars",
      "25 dollars",
      "Il est gratuit",
      "40 dollars",
    ],
    correctIndex: 2,
    explanation: "Le message indique qu'il est gratuit pour les personnes de 60 ans et plus.",
  },
  {
    level: "A1",
    textCategory: "annonce",
    textTitle: "Affiche — Bibliothèque universitaire",
    textContent:
      "Zone silence absolu — 3e étage\nTéléphones en mode silencieux obligatoire.\nLes discussions en groupe sont réservées aux salles vitrées du 1er étage.",
    questionText: "Où les étudiants peuvent-ils parler pour travailler en groupe ?",
    options: [
      "Au 3e étage",
      "Dans l'escalier principal",
      "Dans les salles vitrées du 1er étage",
      "À l'accueil du sous-sol",
    ],
    correctIndex: 2,
    explanation: "Les travaux en groupe se font au 1er étage dans les salles vitrées.",
  },
  {
    level: "A1",
    textCategory: "courriel",
    textTitle: "Annonce — Club de marche matin",
    textContent:
      "Envie de bouger en plein air ?\nRejoignez notre groupe de marche rapide tous les samedis à 9 h devant la fontaine du parc Maisonneuve. Activité ouverte à tous les âges, aucune inscription préalable requise !",
    questionText: "À quelle fréquence le groupe se retrouve-t-il ?",
    options: [
      "Chaque mardi soir",
      "Tous les samedis matin",
      "Un dimanche par mois",
      "Tous les jours à midi",
    ],
    correctIndex: 1,
    explanation: "Les rendez-vous ont lieu tous les samedis à 9 h.",
  },
  // A2 (7..12)
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Courriel — Inscription au tutorat étudiant",
    textContent:
      "Chers étudiants de première année,\nVous rencontrez des difficultés en rédaction française ou en statistiques ? Le Centre d'aide à la réussite propose des séances individuelles gratuites de 45 minutes avec des tuteurs de maîtrise. Réservez votre créneau sur votre portail étudiant au moins 48 heures à l'avance.",
    questionText: "Comment doit-on procéder pour obtenir une séance de tutorat ?",
    options: [
      "Envoyer une lettre au doyen de la faculté",
      "Réserver en ligne au moins deux jours à l'avance",
      "Payer 20 $ en espèces à l'entrée de la salle",
      "Venir sans prévenir le vendredi à minuit",
    ],
    correctIndex: 1,
    explanation: "Il faut réserver son créneau sur le portail étudiant au moins 48 heures avant.",
  },
  {
    level: "A2",
    textCategory: "communique_officiel",
    textTitle: "Avis sanitaire — Qualité de l'eau après travaux",
    textContent:
      "Municipalité de Sherbrooke — Avis préventif\nSuite au bris d'une conduite rue King Ouest, les résidents du secteur Ouest doivent faire bouillir l'eau du robinet pendant au moins une minute avant de la boire ou de brosser les dents, jusqu'à la diffusion d'un nouvel avis officiel. L'eau reste utilisable sans danger pour la douche et le lavage des vêtements.",
    questionText: "Pour quel usage l'eau du robinet peut-elle être utilisée sans la faire bouillir ?",
    options: [
      "Pour préparer les biberons",
      "Pour prendre sa douche ou laver le linge",
      "Pour se brosser les dents le matin",
      "Pour boire directement au verre",
    ],
    correctIndex: 1,
    explanation: "L'eau non bouillie reste utilisable sans danger pour la douche et la lessive.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Brochure — Sentiers d'hiver du Mont-Tremblant",
    textContent:
      "Avis aux visiteurs d'hiver :\nL'accès aux sentiers de raquette est compris dans le tarif journalier d'entrée au parc. La location de raquettes et de bâtons est possible au centre d'accueil de 8 h 30 à 15 h 30. Pensez à partir au plus tard à 14 h pour rentrer avant la tombée rapide de la nuit.",
    questionText: "Pourquoi est-il conseillé de commencer la randonnée avant 14 h ?",
    options: [
      "Parce que la neige fond complètement après midi",
      "Parce que la nuit tombe tôt en hiver",
      "Parce que le parking ferme à 15 h précises",
      "Parce que les pistes sont réservées aux skieurs le soir",
    ],
    correctIndex: 1,
    explanation: "La brochure recommande de partir avant 14 h pour revenir avant la tombée rapide de la nuit.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Pharmacie de quartier — Récupération des médicaments périmés",
    textContent:
      "Ne jetez jamais vos vieux comprimés ou sirops périmés à la poubelle ou dans l'évier ! Ils contaminent les rivières et les nappes d'eau. Rapportez-les gratuitement au comptoir de n'importe quelle pharmacie canadienne : ils seront détruits de façon sécuritaire et écologique dans des installations spécialisées.",
    questionText: "Que faut-il faire avec ses médicaments périmés ?",
    options: [
      "Les rincer sous l'eau chaude de l'évier",
      "Les déposer gratuitement à la pharmacie",
      "Les brûler dans le jardin",
      "Les jeter dans le bac de recyclage bleu",
    ],
    correctIndex: 1,
    explanation: "Il faut les rapporter au comptoir d'une pharmacie qui assure leur destruction sécuritaire.",
  },
  {
    level: "A2",
    textCategory: "courriel",
    textTitle: "Message de la direction — Semaine sans écran à l'école",
    textContent:
      "Chers parents,\nDu 10 au 14 mars, notre école lance le défi « Soirées sans écran » afin d'encourager le sommeil et la lecture en famille. Chaque élève qui remplace ses tablettes et jeux vidéo par trente minutes de jeu de société, de cuisine ou de lecture recevra un marque-page illustré à la fin de la semaine.",
    questionText: "Quel est le but du défi proposé par l'école ?",
    options: [
      "Vendre de nouvelles tablettes numériques aux familles",
      "Favoriser le sommeil et des activités calmes sans écran le soir",
      "Prolonger les heures de cours jusqu'à 18 h",
      "Interdire les ordinateurs dans la salle des professeurs",
    ],
    correctIndex: 1,
    explanation: "L'opération vise à encourager le sommeil et la lecture ou les jeux en famille sans écran.",
  },
  {
    level: "A2",
    textCategory: "annonce",
    textTitle: "Information étudiante — Bourses de mobilité francophone",
    textContent:
      "Étudiants canadiens ou résidents permanents :\nVous souhaitez passer un semestre d'études dans une université francophone d'une autre province ? Le programme Explore offre une aide financière couvrant les frais de déplacement et d'hébergement pour perfectionner votre français en immersion. Date limite de candidature : 28 février.",
    questionText: "Quelles dépenses le programme Explore aide-t-il à financer ?",
    options: [
      "L'achat d'une voiture neuve",
      "Le voyage et le logement durant un séjour d'études",
      "Les repas au restaurant gastronomique",
      "L'abonnement annuel à une salle de sport",
    ],
    correctIndex: 1,
    explanation: "La bourse couvre les frais de déplacement et d'hébergement.",
  },
  // B1 (13..19)
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Santé publique — Pourquoi marcher dix minutes après le repas améliore la digestion",
    textContent:
      "Pas besoin de courir un marathon pour observer des effets mesurables sur la santé métabolique. Une synthèse publiée par des chercheurs en kinésiologie indique qu'une simple marche modérée de dix à quinze minutes juste après le déjeuner ou le dîner atténue nettement les pics de sucre dans le sang par rapport à la position assise prolongée. Facile à intégrer durant une journée de bureau, cette habitude réduit à long terme les risques cardiovasculaires.",
    questionText: "Quel bénéfice immédiat procure une courte marche après le repas ?",
    options: [
      "Elle évite totalement d'avoir faim pendant vingt-quatre heures",
      "Elle limite la hausse brutale du taux de sucre dans le sang",
      "Elle remplace une nuit complète de sommeil réparateur",
      "Elle guérit instantanément les douleurs articulaires",
    ],
    correctIndex: 1,
    explanation: "Elle réduit les pics glycémiques après les repas comparativement à l'immobilité assise.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Parcs Canada — Règles de cohabitation avec la faune sauvage",
    textContent:
      "Observer un ours noir ou un wapiti dans les Rocheuses reste un moment mémorable, mais la sécurité de l'animal comme celle du visiteur exigent de garder une distance minimale de 100 mètres pour un ours et 30 mètres pour un cervidé. Si un animal s'approche pour chercher de la nourriture laissée sur une table de pique-nique, il finit par associer l'être humain au ravitaillement, ce qui conduit souvent malheureusement à devoir l'euthanasier pour protéger le public.",
    questionText: "Pourquoi est-il si dangereux pour un animal sauvage d'être nourri par les touristes ?",
    options: [
      "Parce qu'il oublie comment courir rapidement en forêt",
      "Parce qu'il s'habitue à l'humain et risque ensuite d'être abattu par sécurité",
      "Parce que l'entrée du parc devient immédiatement payante pour lui",
      "Parce qu'il détruit les panneaux de signalisation routière",
    ],
    correctIndex: 1,
    explanation: "Un animal habitué à la nourriture humaine devient dangereux et finit souvent euthanasié pour protéger les visiteurs.",
  },
  {
    level: "B1",
    textCategory: "courriel",
    textTitle: "Lettre d'information — Rénovation verte des écoles primaires",
    textContent:
      "Chers parents,\nCet été, la cour bitumée de notre école sera entièrement transformée grâce au programme municipal « Cours d'école fraîches ». Trente pour cent de l'asphalte sera remplacé par des arbres d'ombrage, des copeaux de bois naturels et des potagers pédagogiques. Ces aménagements réduiront la chaleur jusqu'à 5 °C lors des journées chaudes de juin tout en offrant aux classes de sciences un laboratoire grandeur nature.",
    questionText: "Quel double avantage apportera la transformation de la cour d'école ?",
    options: [
      "Davantage de places de stationnement et un toit couvert",
      "Une baisse de la température en été et un support concret pour les cours de sciences",
      "Une réduction des vacances d'été et l'achat de tablettes tactiles",
      "La suppression de la surveillance pendant les récréations",
    ],
    correctIndex: 1,
    explanation: "Les arbres et potagers rafraîchissent la cour jusqu'à 5 °C et servent de support aux cours de sciences.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Éducation — L'apprentissage par projets réduit l'abandon scolaire",
    textContent:
      "Dans plusieurs écoles secondaires du Nouveau-Brunswick et du Québec, des enseignants testent des ateliers interdisciplinaires où mathématiques, français et biologie servent à mener un projet concret : concevoir un nichoir intelligent, publier un journal local ou analyser l'eau d'une rivière voisine. En voyant immédiatement à quoi servent les théorèmes étudiés en classe, les élèves initialement démotivés retrouvent de l'intérêt et améliorent leurs notes globales.",
    questionText: "Pourquoi la pédagogie par projets remotive-t-elle certains élèves en difficulté ?",
    options: [
      "Parce qu'il n'y a plus aucun devoir ni évaluation écrite",
      "Parce qu'elle montre l'utilité concrète et immédiate des matières apprises",
      "Parce que les journées d'école s'arrêtent à midi tous les jours",
      "Parce que les élèves choisissent eux-mêmes le salaire des enseignants",
    ],
    correctIndex: 1,
    explanation: "Les élèves saisissent concrètement l'utilité réelle des notions de mathématiques, sciences ou français.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Environnement — Recycler le textile plutôt que de le jeter",
    textContent:
      "En moyenne, un Canadien jette chaque année plus de trente kilogrammes de vêtements et de linge de maison usagés aux ordures ménagères. Pourtant, même lorsqu'un chandail est troué ou taché et ne peut plus être donné à une friperie solidaire, ses fibres peuvent encore être effilochées pour fabriquer des matériaux d'isolation acoustique pour l'automobile ou le bâtiment. Il suffit de le déposer propre et sec dans les bornes textiles prévues à cet effet.",
    questionText: "Que deviennent les vêtements abîmés qui ne peuvent plus être portés ?",
    options: [
      "Ils sont obligatoirement brûlés avec les déchets médicaux",
      "Ils peuvent être transformés en isolants industriels ou phoniques",
      "Ils sont revendus comme vêtements neufs en magasin",
      "Ils doivent être jetés dans le bac brun de compostage",
    ],
    correctIndex: 1,
    explanation: "Leurs fibres effilochées servent à fabriquer des matériaux d'isolation.",
  },
  {
    level: "B1",
    textCategory: "communique_officiel",
    textTitle: "Ministère de la Santé — Prévenir l'épuisement durant les canicules",
    textContent:
      "Lorsqu'un avertissement de chaleur accablante est émis, le corps perd rapidement eau et sels minéraux même sans effort intense. Les autorités sanitaires conseillent de boire régulièrement sans attendre la sensation de soif, de fermer les rideaux des fenêtres exposées au soleil dès le matin et de prendre des nouvelles quotidiennes des voisins âgés vivant seuls, particulièrement vulnérables en l'absence de climatisation.",
    questionText: "Quel réflexe de solidarité est recommandé pendant une vague de chaleur ?",
    options: [
      "Offrir un ventilateur neuf à chaque commerce de la rue",
      "Vérifier régulièrement l'état de santé des voisins âgés isolés",
      "Ouvrir toutes les fenêtres en plein soleil à quatorze heures",
      "Boire uniquement lorsque l'on ressent une soif intense",
    ],
    correctIndex: 1,
    explanation: "Le communiqué demande de prendre quotidiennement des nouvelles des voisins âgés vivant seuls.",
  },
  {
    level: "B1",
    textCategory: "article_presse",
    textTitle: "Éducation — Apprendre à nager dès l'école primaire",
    textContent:
      "Dans un pays comptant des milliers de lacs et de rivières, savoir nager ne relève pas d'un simple loisir estival, mais d'une véritable compétence de sécurité vitale. Le programme « Nager pour survivre » apprend gratuitement aux élèves de 3e année à effectuer une roulade dans l'eau, à flotter une minute sur place et à nager cinquante mètres, autant de réflexes essentiels en cas de chute accidentelle depuis un quai ou un canot.",
    questionText: "Quel est l'objectif premier du programme « Nager pour survivre » ?",
    options: [
      "Détecter de futurs champions olympiques dès l'âge de huit ans",
      "Donner aux enfants les réflexes vitaux pour survivre à une chute dans l'eau",
      "Remplacer tous les cours de français du vendredi après-midi",
      "Construire une piscine dans chaque école rurale du pays",
    ],
    correctIndex: 1,
    explanation: "Il enseigne les gestes de survie essentiels (flotter, nager 50 m) en cas de chute accidentelle à l'eau.",
  },
  // B2 (20..29)
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Environnement — L'effet rebond menace les économies d'énergie espérées",
    textContent:
      "Installer des ampoules à très basse consommation ou acheter une voiture hybride devrait logiquement réduire la demande énergétique globale. Pourtant, les économistes de l'environnement observent fréquemment un phénomène dit d'« effet rebond » : rassurés par le faible coût d'usage de ces équipements efficaces, les ménages ont tendance à laisser les lumières allumées plus longtemps, à chauffer une pièce inoccupée ou à parcourir davantage de kilomètres. Ainsi, l'efficacité technique seule ne garantit jamais la baisse des émissions sans une évolution parallèle de nos usages.",
    questionText: "Qu'illustre le phénomène d'« effet rebond » décrit dans l'article ?",
    options: [
      "Le fait que les équipements neufs tombent plus vite en panne que les anciens",
      "L'augmentation de la consommation qui annule partiellement les gains d'efficacité technique",
      "La baisse brutale du prix des voitures électriques d'occasion",
      "Le rejet total des énergies renouvelables par les habitants des villes",
    ],
    correctIndex: 1,
    explanation: "En se sentant économes grâce à la technologie, les usagers consomment souvent davantage, compensant une partie des gains.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Santé publique — Prescrire du temps en nature pour soigner le stress chronique",
    textContent:
      "Au Canada, plusieurs médecins de famille participent au programme « PaRx » leur permettant de délivrer officiellement à leurs patients une véritable ordonnance d'accès gratuit aux parcs nationaux. Cette initiative ne relève nullement du folklore : de nombreuses études cliniques attestent qu'une immersion hebdomadaire de deux heures en milieu boisé réduit durablement le taux de cortisol, abaisse la tension artérielle et améliore la qualité du sommeil, en complément des traitements médicaux classiques.",
    questionText: "Sur quoi repose l'efficacité médicale reconnue des « prescriptions de nature » ?",
    options: [
      "Sur le fait que les randonneurs achètent moins de produits industriels en ville",
      "Sur des effets physiologiques mesurés tels que la baisse du cortisol et de la tension",
      "Sur le remplacement complet de toutes les consultations hospitalières",
      "Sur l'obligation d'effectuer trente kilomètres de course chaque dimanche",
    ],
    correctIndex: 1,
    explanation: "Les études cliniques montrent une diminution mesurable du cortisol, de la tension et un meilleur sommeil.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Éducation — Les cégeps face à la diversification rapide de leurs étudiants",
    textContent:
      "Autrefois fréquentés quasi exclusivement par des jeunes de dix-sept ans sortant directement du secondaire, les collèges d'enseignement général et professionnel (cégeps) accueillent aujourd'hui un public nettement plus hétérogène : adultes en réorientation, travailleurs à temps plein et étudiants internationaux venus s'installer en région. Pour soutenir la réussite de tous, les établissements déploient des horaires flexibles, des cours hybrides en soirée et des services d'accompagnement linguistique intégrés aux matières techniques.",
    questionText: "Comment les cégeps s'adaptent-ils à l'évolution de leur public ?",
    options: [
      "En n'acceptant plus que les candidats âgés de moins de vingt ans",
      "En diversifiant leurs horaires, modalités d'enseignement et soutiens linguistiques",
      "En fermant leurs filières techniques au profit de l'histoire ancienne",
      "En rendant les cours obligatoires pendant les fins de semaine",
    ],
    correctIndex: 1,
    explanation: "Ils introduisent horaires flexibles, cours hybrides du soir et soutien linguistique intégré.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Écologie forestière — Laisser brûler certains feux contrôlés pour sauver la forêt boréale",
    textContent:
      "Pendant un siècle, la politique d'extinction systématique et immédiate du moindre départ de feu a involontairement transformé certaines forêts nord-américaines en véritables poudrières. Privés de petits incendies naturels périodiques, les sous-bois accumulent d'immenses quantités de bois mort sec. Aujourd'hui, les services forestiers pratiquent des « brûlages dirigés » au printemps sous haute surveillance afin de nettoyer le sol forestier, régénérer certaines essences de pins et empêcher l'apparition de mégafeux estivaux incontrôlables.",
    questionText: "Pourquoi les forestiers allument-ils eux-mêmes des feux encadrés au printemps ?",
    options: [
      "Pour défricher la forêt afin d'y construire des routes asphaltées",
      "Pour éliminer le combustible mort accumulé et prévenir des incendies géants",
      "Pour chasser définitivement les animaux sauvages hors des parcs nationaux",
      "Pour économiser le coût de l'entretien des camions de pompiers",
    ],
    correctIndex: 1,
    explanation: "Les brûlages dirigés consomment le bois mort accumulé et préviennent les mégafeux destructeurs l'été.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Chronique — L'éducation financière manquante à l'école secondaire",
    textContent:
      "Un jeune de dix-huit ans peut quitter l'école secondaire en sachant résoudre des équations complexes tout en ignorant le fonctionnement d'un taux d'intérêt composé sur une carte de crédit, le calcul des retenues salariales ou les clauses essentielles d'un bail d'habitation. Introduire ces notions concrètes au programme ne vise pas à transformer les élèves en financiers de Wall Street, mais à leur donner les armes élémentaires contre le surendettement dès leur entrée dans la vie autonome.",
    questionText: "Quel objectif poursuivent les partisans de l'éducation financière au secondaire ?",
    options: [
      "Encourager tous les lycéens à spéculer en bourse avant la fin des cours",
      "Protéger les jeunes adultes contre le surendettement et les erreurs budgétaires courantes",
      "Remplacer l'enseignement de l'histoire par la comptabilité bancaire",
      "Inciter les étudiants à quitter le système bancaire traditionnel",
    ],
    correctIndex: 1,
    explanation: "Il s'agit d'outiller les jeunes sur le crédit, les impôts ou le bail afin d'éviter le surendettement.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Santé — Réduire le bruit nocturne en ville : un enjeu cardiaque méconnu",
    textContent:
      "Longtemps traité comme une simple gêne de confort, le bruit chronique du trafic routier ou ferroviaire est aujourd'hui reconnu par l'Organisation mondiale de la santé comme un facteur de risque cardiovasculaire à part entière. Même lorsque le dormeur ne se réveille pas consciemment, les pics sonores nocturnes maintiennent son système nerveux en alerte et libèrent des hormones de stress. L'abaissement nocturne des vitesses routières et les revêtements acoustiques s'avèrent ainsi des politiques de santé publique rentables.",
    questionText: "Comment le bruit nocturne nuit-il à la santé même sans réveiller le dormeur ?",
    options: [
      "Il provoque une perte immédiate de l'audition en moins d'un mois",
      "Il maintient une activation nerveuse et sécrète des hormones de stress",
      "Il empêche les fenêtres isolantes de fonctionner correctement",
      "Il réduit la durée totale de la phase de digestion nocturne",
    ],
    correctIndex: 1,
    explanation: "Même sans réveil conscient, les pics sonores gardent l'organisme en alerte et stimulent les hormones de stress.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Biodiversité — Les corridors écologiques redonnent vie aux espèces fragmentées",
    textContent:
      "Une autoroute à quatre voies ou une vaste zone agricole sans haies agit pour la faune comme un mur infranchissable qui isole de petits groupes d'animaux et appauvrit leur diversité génétique. En construisant des écoducs végétalisés au-dessus des chaussées et en replantant des bandes boisées reliant les massifs entre eux, le Canada constate un retour rapide des déplacements sûrs d'ours, de tortues et de lynx, tout en diminuant drastiquement les collisions routières coûteuses et mortelles.",
    questionText: "À quoi servent les écoducs construits au-dessus des grandes routes ?",
    options: [
      "À offrir des belvédères touristiques payants pour photographier les autoroutes",
      "À relier des habitats isolés tout en réduisant les accidents avec la faune",
      "À accélérer l'écoulement des eaux de pluie vers les champs voisins",
      "À protéger les véhicules contre les chutes de neige en hiver",
    ],
    correctIndex: 1,
    explanation: "Ils rétablissent la continuité génétique entre habitats tout en évitant les collisions routières.",
  },
  {
    level: "B2",
    textCategory: "communique_officiel",
    textTitle: "Prévention — L'antibiorésistance, une menace nourrie par les prescriptions inutiles",
    textContent:
      "Prendre des antibiotiques pour soigner un rhume ou une grippe d'origine virale est non seulement totalement inefficace, mais contribue activement à sélectionner des bactéries de plus en plus résistantes aux traitements disponibles. L'Agence de la santé publique rappelle que seul un examen médical permet de distinguer une infection bactérienne d'une affection virale et invite les patients à suivre scrupuleusement la durée complète de tout traitement prescrit sans jamais conserver de restes pour l'automédication.",
    questionText: "Pourquoi ne faut-il jamais réutiliser d'anciens antibiotiques sans avis médical ?",
    options: [
      "Parce qu'ils perdent leur goût après deux semaines d'ouverture",
      "Parce qu'un usage inadapté favorise l'apparition de bactéries résistantes",
      "Parce qu'ils ne sont remboursés qu'une seule fois par an",
      "Parce qu'ils provoquent systématiquement une hausse de la fièvre virale",
    ],
    correctIndex: 1,
    explanation: "Prendre des antibiotiques sur un virus ou de manière inadaptée renforce l'antibiorésistance bactérienne.",
  },
  {
    level: "B2",
    textCategory: "opinion",
    textTitle: "Débat scolaire — Faut-il interdire complètement les téléphones dans les écoles ?",
    textContent:
      "Plusieurs provinces canadiennes ont banni les téléphones cellulaires des salles de classe afin de restaurer l'attention et de freiner le cyberharcèlement entre élèves. Si la grande majorité des parents approuve cette coupure durant les cours, certains pédagogues soulignent que l'interdiction seule ne suffit pas : il importe tout autant d'apprendre aux adolescents à vérifier la fiabilité d'une source vidéo et à résister aux mécanismes de captation de l'attention une fois sortis du portail scolaire.",
    questionText: "Selon certains pédagogues, que doit compléter l'interdiction des téléphones en classe ?",
    options: [
      "Une amende financière infligée aux fabricants d'appareils mobiles",
      "Une formation active à l'esprit critique et aux usages numériques responsables",
      "La suppression de tous les ordinateurs dans les bibliothèques scolaires",
      "Le rallongement de deux heures de la journée d'école",
    ],
    correctIndex: 1,
    explanation: "L'interdiction ne dispense pas d'éduquer les jeunes à vérifier les sources et à gérer leur attention.",
  },
  {
    level: "B2",
    textCategory: "article_presse",
    textTitle: "Climat — Le dégel du pergélisol menace les infrastructures du Grand Nord",
    textContent:
      "Dans les Territoires du Nord-Ouest et au Nunavik, routes, pistes d'atterrissage et bâtiments reposent traditionnellement sur le pergélisol, un sous-sol censé rester gelé toute l'année. Sous l'effet d'un réchauffement arctique trois fois plus rapide que la moyenne planétaire, ce sol s'affaisse irrégulièrement en dégelant, fissurant les fondations des maisons et des hôpitaux locaux. Les ingénieurs nordiques doivent désormais recourir à des pilotis profonds ancrés dans le roc et à des thermosiphons évacuant la chaleur souterraine.",
    questionText: "Quel danger concret le réchauffement rapide provoque-t-il sur les villes du Nord canadien ?",
    options: [
      "La disparition immédiate de l'électricité hydraulique dans tout le pays",
      "L'affaissement du sous-sol fragilisant routes, pistes et bâtiments",
      "L'impossibilité pour les bateaux d'accoster en été",
      "La baisse spectaculaire de l'enneigement en Colombie-Britannique",
    ],
    correctIndex: 1,
    explanation: "Le dégel du pergélisol fait affaisser les sols sur lesquels reposent les fondations et routes.",
  },
  // C1..C2 (30..39)
  {
    level: "C1",
    textCategory: "extrait_essai",
    textTitle: "Essai sur l'éducation — Évaluer pour accompagner plutôt que pour trier",
    textContent:
      "Lorsque la note chiffrée cesse d'être un repère diagnostique indiquant à l'élève les étapes restant à franchir pour devenir l'instrument exclusif d'un classement précoce, l'école trahit sa mission émancipatrice. La peur permanente de l'erreur sanctionnée décourage la prise de risque intellectuelle et pousse aux stratégies scolaires conformistes. Sans renoncer aucunement à l'exigence académique, l'évaluation formative restitue à l'erreur son véritable statut pédagogique : celui d'un indice précieux sur le raisonnement à consolider.",
    questionText: "Quelle conception de l'erreur l'auteur défend-il dans ce texte ?",
    options: [
      "Une faute devant être sévèrement pénalisée dès l'école primaire",
      "Un indicateur utile révélant comment orienter les progrès de l'élève",
      "Un signe démontrant que les examens écrits devraient tous disparaître",
      "Une preuve de paresse incompatible avec l'exigence universitaire",
    ],
    correctIndex: 1,
    explanation: "Dans l'évaluation formative, l'erreur éclaire le raisonnement de l'élève et guide l'accompagnement.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Tribune — Santé préventive : l'angle mort des politiques hospitalo-centrées",
    textContent:
      "Nos systèmes de santé consacrent l'écrasante majorité de leurs budgets à soigner la maladie déclarée dans des plateaux hospitaliers ultramodernes, tout en allouant une portion congrue aux déterminants sociaux de la santé. Pourtant, la qualité du logement, la sécurité alimentaire, l'accès aux espaces verts et la lutte contre l'isolement préviennent bien davantage de pathologies chroniques que le plus performant des scanners. Investir en amont sur le cadre de vie allège durablement l'engorgement des urgences.",
    questionText: "Que reproche la tribune à la répartition actuelle des dépenses publiques de santé ?",
    options: [
      "D'acheter trop de vaccins pédiatriques au détriment des adultes",
      "De privilégier les soins curatifs tardifs aux dépens des conditions de vie préventives",
      "De confier l'ensemble des hôpitaux au secteur associatif bénévole",
      "De sous-payer systématiquement les fabricants d'appareils d'imagerie",
    ],
    correctIndex: 1,
    explanation: "Elle critique le sous-investissement dans la prévention sociale (logement, nutrition, cadre de vie) face au tout-curatif hospitalier.",
  },
  {
    level: "C1",
    textCategory: "article_presse",
    textTitle: "Écologie — Le piège des compensations carbone purement comptables",
    textContent:
      "Planter une monoculture d'épinettes à croissance rapide afin de se déclarer « neutre en carbone » tout en continuant d'extraire des combustibles fossiles relève souvent d'une illusion rassurante. D'une part, une forêt plantée artificiellement abrite une biodiversité infiniment moindre qu'un écosystème ancien ; d'autre part, le carbone stocké dans des arbres vulnérables aux incendies ou aux insectes ravageurs peut repartir dans l'atmosphère en quelques heures, contrairement aux hydrocarbures laissés intacts sous terre.",
    questionText: "Pour quelle raison scientifique ce texte met-il en doute certaines compensations forestières ?",
    options: [
      "Parce que les arbres absorbent plus d'oxygène que de dioxyde de carbone la nuit",
      "Parce que le stockage en jeunes forêts reste fragile et réversible face aux incendies",
      "Parce qu'il n'existe plus aucune terre disponible pour reboiser au Canada",
      "Parce que les forêts anciennes empêchent l'écoulement des rivières",
    ],
    correctIndex: 1,
    explanation: "Une plantation reste exposée aux feux ou insectes (stockage réversible) et offre une faible biodiversité.",
  },
  {
    level: "C1",
    textCategory: "communique_officiel",
    textTitle: "Comité d'éthique — Intégrité des données dans les études environnementales",
    textContent:
      "Lorsqu'un promoteur industriel finance directement les études d'impact écologique censées autoriser son propre projet d'exploitation minière ou portuaire, le risque d'autocensure méthodologique plane inévitablement sur les résultats publiés. Afin de restaurer la légitimité scientifique des audiences publiques, les évaluations devraient être commanditées par un fonds indépendant alimenté par les demandeurs mais gouverné exclusivement par des chercheurs publics sans lien financier avec le projet.",
    questionText: "Quelle réforme institutionnelle le comité propose-t-il pour crédibiliser les études d'impact ?",
    options: [
      "Supprimer totalement les audiences publiques pour accélérer les chantiers",
      "Couper le lien financier direct entre l'industriel et les chercheurs qui évaluent son projet",
      "Interdire aux universités de mener des recherches en géologie appliquée",
      "Laisser les maires décider sans aucune expertise scientifique préalable",
    ],
    correctIndex: 1,
    explanation: "Passer par un fonds indépendant gouverné par des chercheurs publics garantit l'impartialité des études.",
  },
  {
    level: "C1",
    textCategory: "opinion",
    textTitle: "Analyse — Le « solutionnisme écologique » ou l'illusion d'épargner nos modes de vie",
    textContent:
      "Compter exclusivement sur de hypothétiques usines géantes aspirant le gaz carbonique dans l'air ou sur des miroirs orbitaux pour éviter toute remise en question de la surconsommation relève d'une paresse morale autant que d'un pari technologique hasardeux. Aucune innovation matérielle, aussi brillante soit-elle, ne saurait compenser indéfiniment une croissance exponentielle des prélèvements ; la sobriété choisie demeure la condition première pour laisser une marge de manœuvre à la technique.",
    questionText: "Que reproche l'auteur aux thèses pariant uniquement sur des prouesses technologiques futures ?",
    options: [
      "Elles coûtent moins cher à court terme que l'isolation des logements anciens",
      "Elles servent de prétexte pour retarder la réduction nécessaire de la surconsommation",
      "Elles négligent le rôle de l'enseignement supérieur dans la recherche",
      "Elles interdisent l'usage des panneaux photovoltaïques sur les toits",
    ],
    correctIndex: 1,
    explanation: "Elles servent d'alibi pour esquiver l'indispensable réduction des prélèvements et la sobriété.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Philosophie des sciences — La lenteur féconde contre l'urgence permanente",
    textContent:
      "Sous la pression des financements par appels à projets à court terme, la recherche académique se voit sommée de multiplier les publications rapides aux conclusions spectaculaires. Pourtant, les ruptures conceptuelles les plus durables — de la compréhension des écosystèmes forestiers à l'élucidation de maladies neurodégénératives — exigent des observations longitudinales sur plusieurs décennies, faites d'erreurs fécondes et de silences apparents qu'aucune grille comptable annuelle ne sait récompenser.",
    questionText: "Quel danger menace la recherche fondamentale selon cet essai ?",
    options: [
      "Le manque d'ordinateurs suffisamment puissants dans les laboratoires",
      "La soumission à une rentabilité immédiate incompatible avec le temps long de la découverte",
      "La baisse constante du nombre de diplômés en mathématiques appliquées",
      "Le refus des revues scientifiques de publier en langue française",
    ],
    correctIndex: 1,
    explanation: "L'exigence de résultats rapides à court terme asphyxie la recherche de long terme nécessaire aux grandes découvertes.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Éthique écologique — Le syndrome de la ligne de base changeante",
    textContent:
      "Chaque génération humaine tend inconsciemment à considérer l'état de la nature observé durant son enfance comme la norme biologique originelle. Qui n'a connu que des rivières silencieuses et des pare-brise sans insectes lors des trajets d'été ne perçoit plus l'effondrement survenu durant les quarante années précédentes. Ce phénomène, baptisé « amnésie écologique », anesthésie la vigilance civique en banalisant silencieusement une biodiversité pourtant amputée.",
    questionText: "Que désigne le concept d'« amnésie écologique » expliqué dans cet extrait ?",
    options: [
      "L'oubli des noms latins des plantes dans les programmes universitaires",
      "La normalisation progressive de la perte de nature d'une génération à l'autre",
      "La disparition des archives météorologiques datant du XIXe siècle",
      "Le refus des touristes de respecter les sentiers balisés en montagne",
    ],
    correctIndex: 1,
    explanation: "Chaque génération prend l'état appauvri qu'elle a connu enfant pour la norme naturelle et ne mesure plus le déclin.",
  },
  {
    level: "C2",
    textCategory: "opinion",
    textTitle: "Réflexion — La médicalisation excessive des souffrances sociales ordinaires",
    textContent:
      "Lorsque l'épuisement provoqué par un rythme professionnel intenable, la solitude urbaine ou la précarité résidentielle trouve comme unique réponse l'ordonnance d'un anxiolytique, la médecine risque involontairement de devenir le pansement individuel d'un malaise collectif. Soulager la douleur psychique du patient demeure certes un impératif humanitaire immédiat, mais réduire un problème d'organisation sociale à un déséquilibre biochimique individuel dispense trop commodément la cité d'interroger ses propres règles.",
    questionText: "Quel risque politique et social l'auteur identifie-t-il dans cette tendance ?",
    options: [
      "La pénurie de pharmaciens dans les zones rurales isolées",
      "Traiter individuellement par médicaments des maux qui appellent des réformes sociales collectives",
      "La baisse d'efficacité des vaccins saisonniers chez les adultes",
      "L'augmentation des frais de scolarité dans les facultés de médecine",
    ],
    correctIndex: 1,
    explanation: "Réduire une souffrance d'origine sociale à une pathologie individuelle évite de remettre en cause les conditions collectives.",
  },
  {
    level: "C2",
    textCategory: "extrait_essai",
    textTitle: "Pédagogie — L'école comme refuge contre la marchandisation de l'attention",
    textContent:
      "Avant même d'instruire sur les lois de la physique ou la syntaxe, l'institution scolaire accomplit aujourd'hui un geste quasi subversif : suspendre l'empire de l'immédiateté marchande. Dans une salle de classe véritablement préservée, l'enfant n'est ni un consommateur ciblé par des algorithmes ni un profil statistique optimisé, mais un sujet invité à prendre le temps gratuit d'hésiter, de relire un texte difficile et de s'étonner devant un objet qui ne rapporte rien à court terme.",
    questionText: "En quoi l'école joue-t-elle aujourd'hui un rôle qualifié de « subversif » par l'auteur ?",
    options: [
      "Elle supprime les manuels papier au profit de tablettes connectées",
      "Elle protège un espace de gratuité et de lenteur hors des logiques marchandes et algorithmiques",
      "Elle prépare les élèves à contester l'autorité parentale dès l'enfance",
      "Elle remplace les cours d'arts plastiques par de la programmation informatique",
    ],
    correctIndex: 1,
    explanation: "Elle offre un temps suspendu et gratuit dédié à la réflexion lente, loin de la captation commerciale de l'attention.",
  },
  {
    level: "C2",
    textCategory: "communique_officiel",
    textTitle: "Justice climatique — La solidarité intergénérationnelle devant les tribunaux",
    textContent:
      "Ces dernières années, plusieurs recours intentés par des jeunes citoyens devant les cours suprêmes invoquent les chartes constitutionnelles pour obliger les États à respecter leurs propres engagements de réduction d'émissions. Ce contentieux inédit repose sur un argument juridique limpide : différer l'action climatique aujourd'hui revient à transférer un fardeau disproportionné et irréversible sur les droits fondamentaux à la vie et à la sécurité de générations qui n'étaient pas en âge de voter lorsque ces décisions ont été prises.",
    questionText: "Sur quel principe constitutionnel ces recours de jeunes citoyens s'appuient-ils ?",
    options: [
      "Le droit d'exiger la gratuité des études supérieures pour tous",
      "L'iniquité de reporter des atteintes graves aux droits fondamentaux sur des générations sans voix politique",
      "L'obligation de dissoudre les assemblées municipales en cas de sécheresse",
      "La priorité absolue du commerce maritime sur la réglementation industrielle",
    ],
    correctIndex: 1,
    explanation: "L'inaction actuelle lèse les droits fondamentaux futurs de jeunes qui ne pouvaient pas voter au moment des choix.",
  },
];
