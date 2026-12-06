import type { COVariantItem } from "./coExtraBankPart1";

// 5 distinct authentic variants for questions 21..39 (95 unique CO questions)
export const CO_EXTRA_PART2: Record<number, COVariantItem[]> = {
  21: [
    {
      context: "Interview - Hydrogène vert",
      script: "Disposant d'une hydroélectricité renouvelable abondante, plusieurs régions canadiennes misent sur l'hydrogène vert pour décarboner le transport lourd par camion et le fret ferroviaire.",
      questionText: "Dans quel secteur espère-t-on surtout utiliser l'hydrogène vert ?",
      options: [
        { id: "A", text: "Dans le transport lourd de marchandises." },
        { id: "B", text: "Uniquement dans les montres connectées." },
        { id: "C", text: "Pour remplacer les panneaux solaires." },
        { id: "D", text: "Dans le textile synthétique." }
      ],
      correct: "A",
      explanation: "Il vise à décarboner camions et trains de fret."
    },
    {
      context: "Reportage - Métiers techniques",
      script: "Les diplômés de la formation professionnelle en ébénisterie, soudure ou plomberie trouvent un emploi bien rémunéré avant même la fin de leur stage.",
      questionText: "Quelle tendance révèle ce reportage sur l'emploi ?",
      options: [
        { id: "A", text: "Les métiers techniques connaissent une très forte demande." },
        { id: "B", text: "Les stages manuels ne mènent à aucun emploi." },
        { id: "C", text: "Les universités forment tous les plombiers." },
        { id: "D", text: "Les salaires manuels ont chuté." }
      ],
      correct: "A",
      explanation: "Les métiers manuels qualifiés offrent des débouchés immédiats."
    },
    {
      context: "Chronique - Musicothérapie",
      script: "Dans ce service pédiatrique, des musiciens interviennent deux fois par semaine : l'écoute interactive diminue le stress avant les soins et réduit le besoin d'antalgiques.",
      questionText: "Quel effet clinique est constaté grâce aux musiciens ?",
      options: [
        { id: "A", text: "Moins d'anxiété chez les enfants et moins d'antalgiques nécessaires." },
        { id: "B", text: "Une hausse gênante du bruit." },
        { id: "C", text: "Un allongement des séjours hospitaliers." },
        { id: "D", text: "L'arrêt complet des examens." }
      ],
      correct: "A",
      explanation: "Elle calme les enfants et réduit le recours aux antidouleurs."
    },
    {
      context: "Débat - Zone à 30 km/h",
      script: "Depuis l'abaissement à 30 km/h en zone résidentielle, le nombre d'accidents graves impliquant des piétons a chuté de 40 % et le bruit routier perçu a diminué.",
      questionText: "Quel double bénéfice a entraîné la limitation à 30 km/h ?",
      options: [
        { id: "A", text: "Moins d'accidents graves et moins de nuisances sonores." },
        { id: "B", text: "Plus d'embouteillages sur autoroute." },
        { id: "C", text: "La suppression des passages piétons." },
        { id: "D", text: "Une hausse du stationnement." }
      ],
      correct: "A",
      explanation: "Accidents graves et bruit routier ont diminué ensemble."
    },
    {
      context: "Témoignage - Volontariat international",
      script: "Partir six mois en mission d'agroécologie m'a appris bien plus que l'agriculture : j'y ai découvert l'écoute interculturelle et l'art de trouver des solutions avec peu de moyens.",
      questionText: "Quel enseignement humain la personne retient-elle surtout ?",
      options: [
        { id: "A", text: "L'ouverture interculturelle et la débrouillardise." },
        { id: "B", text: "L'usage exclusif de machines coûteuses." },
        { id: "C", text: "L'obtention de financements illimités." },
        { id: "D", text: "L'impossibilité de coopérer." }
      ],
      correct: "A",
      explanation: "Elle met en avant l'écoute interculturelle et l'ingéniosité."
    }
  ],
  22: [
    {
      context: "Chronique - Lecture chez les jeunes",
      script: "Loin de tuer la lecture, certaines communautés en ligne dédiées aux critiques littéraires propulsent chaque mois des romans en tête des ventes en librairie.",
      questionText: "Quel phénomène surprenant observe l'industrie du livre ?",
      options: [
        { id: "A", text: "Les réseaux sociaux stimulent les ventes de romans chez les jeunes." },
        { id: "B", text: "Les librairies ne vendent plus que des revues." },
        { id: "C", text: "Les jeunes rejettent toute fiction." },
        { id: "D", text: "Les classiques sont retirés du marché." }
      ],
      correct: "A",
      explanation: "Les clubs de lecture en ligne relancent les ventes."
    },
    {
      context: "Interview - Apiculture urbaine",
      script: "Les ruches sur les toits produisent un miel très varié, car les villes offrent des fleurs du printemps à l'automne sans pesticides agricoles.",
      questionText: "Pourquoi le miel urbain est-il souvent varié ?",
      options: [
        { id: "A", text: "Grâce à la diversité florale urbaine et à l'absence de pesticides." },
        { id: "B", text: "Parce que les abeilles mangent du sucre industriel." },
        { id: "C", text: "Parce qu'il ne pleut jamais en ville." },
        { id: "D", text: "Parce que les ruches sont en cave." }
      ],
      correct: "A",
      explanation: "La variété des plantes sans pesticides enrichit le nectar."
    },
    {
      context: "Reportage - Eau potable",
      script: "Face aux étés plus secs, plusieurs villes installent des compteurs intelligents afin de détecter immédiatement les fuites souterraines invisibles.",
      questionText: "À quoi servent ces compteurs intelligents ?",
      options: [
        { id: "A", text: "À repérer rapidement les fuites cachées du réseau." },
        { id: "B", text: "À couper l'eau à minuit." },
        { id: "C", text: "À transformer l'eau en carburant." },
        { id: "D", text: "À doubler les factures." }
      ],
      correct: "A",
      explanation: "Ils repèrent précocement les fuites dans les conduites."
    },
    {
      context: "Débat - Droit à la déconnexion",
      script: "Interdire les courriels pros après 19h00 protège la santé mentale, mais certains managers plaident pour la souplesse face aux fuseaux horaires internationaux.",
      questionText: "Quelle nuance apportent certains managers ?",
      options: [
        { id: "A", text: "La nécessité de souplesse pour les échanges internationaux." },
        { id: "B", text: "Travailler les dimanches fériés." },
        { id: "C", text: "Supprimer toute messagerie." },
        { id: "D", text: "Interdire le repos nocturne." }
      ],
      correct: "A",
      explanation: "Les collaborations internationales demandent de la flexibilité."
    },
    {
      context: "Témoignage - Reconversion artisanale",
      script: "Après douze ans dans la finance, j'ai ouvert ma boulangerie au levain. Je démarre à 4h du matin, mais voir le résultat concret entre mes mains m'apaise profondément.",
      questionText: "Qu'est-ce qui le satisfait dans son nouveau métier ?",
      options: [
        { id: "A", text: "La satisfaction d'un travail manuel et concret." },
        { id: "B", text: "Des horaires commençant à dix heures." },
        { id: "C", text: "Un salaire supérieur à la finance." },
        { id: "D", text: "Aucun contact client." }
      ],
      correct: "A",
      explanation: "Il apprécie la dimension tangible du travail artisanal."
    }
  ],
  23: [
    {
      context: "Chronique - Architecture en bois massif",
      script: "Des immeubles de dix-huit étages sont bâtis en bois lamellé-croisé. Outre sa rapidité d'assemblage, ce matériau stocke du carbone contrairement au béton.",
      questionText: "Quel atout écologique possède ce bois ?",
      options: [
        { id: "A", text: "Il stocke le carbone contrairement à la production du béton." },
        { id: "B", text: "Il limite les bâtiments à deux étages." },
        { id: "C", text: "Il ne vient pas des forêts." },
        { id: "D", text: "Il fond l'été." }
      ],
      correct: "A",
      explanation: "Le bois capte le carbone et s'assemble vite."
    },
    {
      context: "Interview - Tourisme lent",
      script: "Les adeptes du 'slow travel' louent un chalet dans une seule vallée pour marcher, cuisiner local et prendre le temps de parler aux habitants.",
      questionText: "Qu'est-ce qui caractérise le 'slow travel' ?",
      options: [
        { id: "A", text: "Séjourner au même endroit pour s'imprégner de la vie locale." },
        { id: "B", text: "Enchaîner cinq capitales en sept jours." },
        { id: "C", text: "Visiter dix musées par jour." },
        { id: "D", text: "Rester enfermé à l'hôtel." }
      ],
      correct: "A",
      explanation: "Il privilégie l'ancrage et la découverte calme d'un lieu."
    },
    {
      context: "Reportage - Immersion autochtone",
      script: "Les écoles offrant une immersion en inuktitut ou en cri dès la maternelle constatent une confiance identitaire renforcée et de meilleurs résultats scolaires.",
      questionText: "Quel effet positif observent les chercheurs ?",
      options: [
        { id: "A", text: "Une identité valorisée et une meilleure réussite scolaire." },
        { id: "B", text: "Une baisse en mathématiques." },
        { id: "C", text: "L'abandon des sciences." },
        { id: "D", text: "Moins d'élèves en classe." }
      ],
      correct: "A",
      explanation: "La valorisation linguistique stimule la réussite globale."
    },
    {
      context: "Chronique - Reconditionnement",
      script: "Testés et garantis deux ans par des ateliers spécialisés, les téléphones reconditionnés réduisent de 80 % l'empreinte minière liée à un appareil neuf.",
      questionText: "Quelle garantie rassure les acheteurs ?",
      options: [
        { id: "A", text: "Une vérification technique avec deux ans de garantie." },
        { id: "B", text: "Trois téléphones de secours gratuits." },
        { id: "C", text: "Un abonnement gratuit à vie." },
        { id: "D", text: "Le remboursement sans retour." }
      ],
      correct: "A",
      explanation: "Les appareils reconditionnés sont contrôlés et garantis deux ans."
    },
    {
      context: "Débat - Vidéoprotection urbaine",
      script: "Si les élus soulignent son rôle dissuasif, les associations exigent un encadrement strict de la conservation des images et rejettent la reconnaissance faciale.",
      questionText: "Que réclament les associations de libertés publiques ?",
      options: [
        { id: "A", text: "Un encadrement des images et pas de reconnaissance faciale." },
        { id: "B", text: "Des caméras dans les salons privés." },
        { id: "C", text: "La diffusion publique sur Internet." },
        { id: "D", text: "La fin de l'éclairage public." }
      ],
      correct: "A",
      explanation: "Elles défendent la vie privée contre l'identification biométrique."
    }
  ],
  24: [
    {
      context: "Interview - Coopératives agricoles",
      script: "Louer ponctuellement des moissonneuses via des coopératives évite à chaque petite ferme de s'endetter pour des machines peu utilisées.",
      questionText: "Quel problème résout la mise en commun ?",
      options: [
        { id: "A", text: "Le surendettement des petites fermes pour des engins rares." },
        { id: "B", text: "Le manque d'eau en été." },
        { id: "C", text: "La qualité des semences." },
        { id: "D", text: "L'exode des industries." }
      ],
      correct: "A",
      explanation: "Elles partagent les coûts d'équipements lourds."
    },
    {
      context: "Reportage - Médiation animale",
      script: "Un chien visiteur dressé intervient en résidence pour aînés : il réveille la mémoire affective et stimule le dialogue chez des personnes très renfermées.",
      questionText: "Quel effet produit le chien sur les résidents isolés ?",
      options: [
        { id: "A", text: "Il stimule la parole et les émotions positives." },
        { id: "B", text: "Il augmente l'anxiété aux repas." },
        { id: "C", text: "Il empêche les visites." },
        { id: "D", text: "Il ferme l'accès au jardin." }
      ],
      correct: "A",
      explanation: "L'animal ravive la mémoire et ouvre au dialogue."
    },
    {
      context: "Chronique - Vélos-cargos",
      script: "Dans le centre historique aux ruelles étroites, les vélos-cargos électriques livrent deux fois plus vite que les camionnettes coincées dans le trafic.",
      questionText: "Pourquoi le vélo-cargo surpasse-t-il la camionnette en centre-ville ?",
      options: [
        { id: "A", text: "Il contourne les bouchons et circule dans les rues étroites." },
        { id: "B", text: "Il transporte vingt tonnes." },
        { id: "C", text: "Il roule sur l'autoroute." },
        { id: "D", text: "Il n'a pas de livreur." }
      ],
      correct: "A",
      explanation: "Sa maniabilité lui fait gagner du temps en centre-ville."
    },
    {
      context: "Entretien - Bilinguisme précoce",
      script: "Élever un enfant dans deux langues dès la naissance ne cause aucun retard durable : cela développe précocement sa flexibilité attentionnelle.",
      questionText: "Que démontrent les recherches sur le bilinguisme précoce ?",
      options: [
        { id: "A", text: "Il renforce l'agilité attentionnelle sans causer de retard." },
        { id: "B", text: "Il empêche d'apprendre à lire." },
        { id: "C", text: "Il impose une seule langue à sept ans." },
        { id: "D", text: "Il ne marche qu'avec des langues proches." }
      ],
      correct: "A",
      explanation: "Le cerveau bilingue développe une grande souplesse cognitive."
    },
    {
      context: "Chronique - Tables d'hôtes",
      script: "Des bistrots ouvrent une grande table partagée le mardi soir pour les clients venus seuls, afin d'échanger autour d'un menu à prix fixe.",
      questionText: "Quel est l'objectif de cette table ?",
      options: [
        { id: "A", text: "Permettre aux personnes seules de dîner ensemble et de discuter." },
        { id: "B", text: "Servir des plats à emporter." },
        { id: "C", text: "Organiser des soirées silencieuses." },
        { id: "D", text: "Réserver la salle aux entreprises." }
      ],
      correct: "A",
      explanation: "Elle lutte contre la solitude en favorisant la rencontre."
    }
  ],
  25: [
    {
      context: "Analyse économique - Relocalisation",
      script: "Les perturbations logistiques incitent les États à subventionner la production locale de composants critiques, acceptant un surcoût contre une autonomie stratégique.",
      questionText: "Quelle priorité guide ces choix industriels ?",
      options: [
        { id: "A", text: "Sécuriser l'approvisionnement local malgré un coût un peu supérieur." },
        { id: "B", text: "Chercher le prix le plus bas à l'étranger." },
        { id: "C", text: "Fermer toutes les usines locales." },
        { id: "D", text: "Supprimer les subventions." }
      ],
      correct: "A",
      explanation: "L'indépendance stratégique passe avant le coût minimal."
    },
    {
      context: "Interview - Algorithmes et débat",
      script: "Les moteurs de recommandation enferment l'utilisateur dans une chambre d'écho qui confirme ses biais, rendant plus difficile l'acceptation du désaccord démocratique.",
      questionText: "Quel danger démocratique pointe le sociologue ?",
      options: [
        { id: "A", text: "L'enfermement idéologique nuisant au débat contradictoire." },
        { id: "B", text: "La lenteur technique du web." },
        { id: "C", text: "L'absence d'informations." },
        { id: "D", text: "La fin de l'impression couleur." }
      ],
      correct: "A",
      explanation: "Les bulles d'opinion fragilisent la tolérance au désaccord."
    },
    {
      context: "Débat - Ville du quart d'heure",
      script: "Garantir l'accès aux services essentiels en moins de 15 minutes à pied ou à vélo exige une mixité stricte entre logements, écoles et bureaux.",
      questionText: "Quelle condition nécessite ce modèle urbain ?",
      options: [
        { id: "A", text: "Mélanger dans un même quartier habitations, services et emplois." },
        { id: "B", text: "Construire des autoroutes en centre-ville." },
        { id: "C", text: "Séparer les commerces à l'extérieur." },
        { id: "D", text: "Démolir les écoles de quartier." }
      ],
      correct: "A",
      explanation: "La proximité suppose la mixité des fonctions urbaines."
    },
    {
      context: "Chronique sciences - Microbiote",
      script: "La diversité alimentaire en fibres végétales nourrit des bactéries intestinales clés, qui régulent finement la réponse inflammatoire de l'organisme.",
      questionText: "Quel lien établissent les scientifiques ?",
      options: [
        { id: "A", text: "Une alimentation riche en fibres module favorablement l'immunité." },
        { id: "B", text: "Les bactéries intestinales sont toujours nuisibles." },
        { id: "C", text: "L'immunité dépend uniquement de gélules." },
        { id: "D", text: "Il faut éliminer tous les végétaux." }
      ],
      correct: "A",
      explanation: "Les fibres soutiennent le microbiote régulateur d'immunité."
    },
    {
      context: "Reportage - Presse régionale",
      script: "Quand un journal local ferme, les citoyens perdent un observateur suivi des conseils municipaux, et la participation électorale locale décline.",
      questionText: "Quelle conséquence suit la disparition de la presse locale ?",
      options: [
        { id: "A", text: "Moins de vigilance citoyenne et baisse du vote local." },
        { id: "B", text: "Explosion de la participation électorale." },
        { id: "C", text: "Transparence automatique des mairies." },
        { id: "D", text: "Transfert gratuit vers les radios." }
      ],
      correct: "A",
      explanation: "Le contrôle démocratique de proximité et la participation baissent."
    }
  ],
  26: [
    {
      context: "Table ronde - IA et créateurs",
      script: "Les auteurs exigent une rémunération lorsque leurs œuvres entraînent des modèles génératifs, ainsi qu'une traçabilité transparente des bases utilisées.",
      questionText: "Quelle double revendication portent les artistes ?",
      options: [
        { id: "A", text: "Être rémunérés et connaître l'origine des données utilisées." },
        { id: "B", text: "Interdire les ordinateurs en art." },
        { id: "C", text: "Publier leurs livres sans droit d'auteur." },
        { id: "D", text: "Remplacer les éditeurs par l'IA." }
      ],
      correct: "A",
      explanation: "Ils demandent juste rétribution et transparence des sources."
    },
    {
      context: "Analyse - Habitat inclusif",
      script: "L'habitat inclusif pour aînés propose des appartements autonomes regroupés autour d'espaces communs et d'une assistance légère mutualisée.",
      questionText: "Quel équilibre cherche cette formule ?",
      options: [
        { id: "A", text: "Préserver l'autonomie privée tout en mutualisant l'entraide." },
        { id: "B", text: "Isoler chaque senior sans voisin." },
        { id: "C", text: "Convertir les hôpitaux en hôtels." },
        { id: "D", text: "Interdire de cuisiner." }
      ],
      correct: "A",
      explanation: "Indépendance chez soi et vie collective sécurisante."
    },
    {
      context: "Chronique - Fatigue décisionnelle",
      script: "Enchaîner des dizaines de micro-choix quotidiens épuise nos ressources cognitives et altère nos décisions majeures en fin de journée.",
      questionText: "Quel mécanisme décrit cette chronique ?",
      options: [
        { id: "A", text: "L'accumulation des petits choix diminue la lucidité tardive." },
        { id: "B", text: "Plus on décide, plus on devient infaillible." },
        { id: "C", text: "Seuls les choix pros fatiguent." },
        { id: "D", text: "On réfléchit toujours mieux la nuit." }
      ],
      correct: "A",
      explanation: "Trop de petites décisions usent le jugement."
    },
    {
      context: "Entretien - Finance durable",
      script: "Les autorités durcissent l'étiquetage des fonds dits 'verts', car certains portefeuilles incluaient des entreprises très émettrices derrière des promesses lointaines.",
      questionText: "Pourquoi encadre-t-on davantage les fonds verts ?",
      options: [
        { id: "A", text: "Pour éviter des appellations trompeuses sur des placements polluants." },
        { id: "B", text: "Pour décourager l'épargne propre." },
        { id: "C", text: "Parce que l'éolien a disparu." },
        { id: "D", text: "Pour supprimer la transparence." }
      ],
      correct: "A",
      explanation: "L'objectif est de prévenir l'écoblanchiment."
    },
    {
      context: "Reportage - Micro-forêts urbaines",
      script: "Planter des micro-forêts denses sur d'anciens parkings asphaltés recrée un écosystème capable d'abriter des pollinisateurs et d'absorber les pluies diluviennes.",
      questionText: "Quel avantage hydraulique apportent-elles ?",
      options: [
        { id: "A", text: "Elles absorbent mieux les fortes pluies que le bitume." },
        { id: "B", text: "Elles augmentent le ruissellement." },
        { id: "C", text: "Elles empêchent l'eau de s'infiltrer." },
        { id: "D", text: "Elles demandent cent ans d'arrosage." }
      ],
      correct: "A",
      explanation: "Les sols végétalisés retiennent l'eau des orages."
    }
  ],
  27: [
    {
      context: "Interview - Médiation civile",
      script: "Rapide et confidentielle, la médiation permet aux parties de co-construire une solution durable plutôt que de subir un jugement tranché après des années.",
      questionText: "Quel atout distingue la médiation du procès ?",
      options: [
        { id: "A", text: "Un accord négocié par les deux parties dans des délais brefs." },
        { id: "B", text: "La publication publique du litige." },
        { id: "C", text: "Une procédure deux fois plus longue." },
        { id: "D", text: "Une amende pénale automatique." }
      ],
      correct: "A",
      explanation: "Elle favorise le compromis rapide et confidentiel."
    },
    {
      context: "Chronique - Érosion côtière",
      script: "La diminution de la banquise hivernale expose davantage les falaises aux tempêtes, obligeant certaines communes littorales à reculer leurs routes vers l'intérieur.",
      questionText: "Pourquoi les falaises s'érodent-elles plus vite ?",
      options: [
        { id: "A", text: "Moins de glace hivernale protège la côte contre les vagues." },
        { id: "B", text: "Les tempêtes ont cessé." },
        { id: "C", text: "Les routes renforcent la falaise." },
        { id: "D", text: "L'océan baisse rapidement." }
      ],
      correct: "A",
      explanation: "Sans banquise tampon, les vagues attaquent directement la roche."
    },
    {
      context: "Débat - Diplômes étrangers",
      script: "Simplifier les équivalences pour les ingénieurs et médecins formés à l'étranger tout en gardant des stages supervisés concilie sécurité du public et valorisation des talents.",
      questionText: "Quelle voie médiane propose l'intervenant ?",
      options: [
        { id: "A", text: "Des passerelles allégées avec encadrement pratique." },
        { id: "B", text: "Tout recommencer depuis la première année." },
        { id: "C", text: "Supprimer tout contrôle médical." },
        { id: "D", text: "N'embaucher que sans diplôme." }
      ],
      correct: "A",
      explanation: "Des passerelles supervisées évitent les lourdeurs inutiles."
    },
    {
      context: "Analyse - Langues peu dotées",
      script: "Intégrer des langues peu dotées dans la synthèse vocale demande la participation active des communautés pour collecter des enregistrements authentiques du parler courant.",
      questionText: "De quoi dépend cette intégration numérique ?",
      options: [
        { id: "A", text: "D'enregistrements oraux authentiques fournis par les locuteurs." },
        { id: "B", text: "D'une traduction mot à mot du latin." },
        { id: "C", text: "De l'abandon des langues locales." },
        { id: "D", text: "D'algorithmes sans données audio." }
      ],
      correct: "A",
      explanation: "La contribution orale des communautés est indispensable."
    },
    {
      context: "Reportage - Congé solidaire",
      script: "Des entreprises accordent deux jours payés par an à leurs salariés pour aider des organismes locaux, renforçant ancrage territorial et esprit d'équipe.",
      questionText: "Que gagnent les entreprises avec cette mesure ?",
      options: [
        { id: "A", text: "Un meilleur ancrage local et une cohésion interne accrue." },
        { id: "B", text: "La réduction des congés annuels." },
        { id: "C", text: "La fin de toutes taxes." },
        { id: "D", text: "Des heures supplémentaires gratuites." }
      ],
      correct: "A",
      explanation: "Image locale positive et cohésion d'équipe."
    }
  ],
  28: [
    {
      context: "Chronique - Écoles lumineuses",
      script: "La lumière naturelle et les matériaux acoustiques en classe réduisent l'agitation des élèves et améliorent leur concentration l'après-midi.",
      questionText: "Quel impact a l'architecture scolaire sur les élèves ?",
      options: [
        { id: "A", text: "Clarté naturelle et bonne acoustique favorisent calme et attention." },
        { id: "B", text: "Les néons garantissent de bonnes notes." },
        { id: "C", text: "Le bois accroît le bruit." },
        { id: "D", text: "Le bâtiment n'a aucun effet." }
      ],
      correct: "A",
      explanation: "Lumière du jour et calme acoustique soutiennent l'attention."
    },
    {
      context: "Interview - Agriculture régénérative",
      script: "En supprimant le labour profond et en gardant des couverts végétaux, ces fermes protègent la vie microbienne des sols qui retiennent mieux l'humidité.",
      questionText: "Pourquoi maintiennent-elles des couverts végétaux ?",
      options: [
        { id: "A", text: "Pour préserver la vie du sol et garder l'humidité." },
        { id: "B", text: "Pour labourer deux fois plus." },
        { id: "C", text: "Pour stériliser la terre." },
        { id: "D", text: "Pour acheter plus d'engrais chimiques." }
      ],
      correct: "A",
      explanation: "Ils nourrissent les micro-organismes et retiennent l'eau."
    },
    {
      context: "Débat - Transports gratuits",
      script: "Selon certains économistes, augmenter la fréquence et la ponctualité des bus convainc encore plus d'automobilistes que la seule gratuité.",
      questionText: "Qu'est-ce qui convainc le mieux les automobilistes ?",
      options: [
        { id: "A", text: "Des lignes fréquentes, fiables et ponctuelles." },
        { id: "B", text: "La gratuité même si le bus passe rarement." },
        { id: "C", text: "Supprimer les arrêts en ville." },
        { id: "D", text: "Interdire les vélos." }
      ],
      correct: "A",
      explanation: "La qualité et la cadence du service sont décisives."
    },
    {
      context: "Entretien - Archives sonores",
      script: "Des chercheurs numérisent chants traditionnels, cris de métiers anciens et accents des années 1950 pour sauvegarder la mémoire orale vivante.",
      questionText: "Quel est l'objectif de ce projet ?",
      options: [
        { id: "A", text: "Préserver les accents, chants et mémoires orales populaires." },
        { id: "B", text: "Détruire les vieilles bandes magnétiques." },
        { id: "C", text: "Créer uniquement de la musique électronique." },
        { id: "D", text: "Effacer les accents régionaux." }
      ],
      correct: "A",
      explanation: "Sauvegarder le patrimoine linguistique et sonore."
    },
    {
      context: "Chronique - Décompression post-travail",
      script: "Rédiger un court bilan d'avancement avant de quitter son bureau aide l'esprit à fermer les dossiers et évite de ruminer toute la soirée.",
      questionText: "À quoi sert ce court bilan écrit ?",
      options: [
        { id: "A", text: "À libérer l'esprit des tâches une fois la journée finie." },
        { id: "B", text: "À travailler deux heures chez soi." },
        { id: "C", text: "À critiquer ses collègues." },
        { id: "D", text: "À supprimer la pause midi." }
      ],
      correct: "A",
      explanation: "Il permet de décrocher mentalement en quittant le bureau."
    }
  ],
  29: [
    {
      context: "Analyse - Recyclage des batteries",
      script: "L'hydrométallurgie récupère plus de 95 % du lithium et du cobalt des batteries usagées en circuit fermé avec une sobriété énergétique remarquable.",
      questionText: "Quel progrès représente ce procédé ?",
      options: [
        { id: "A", text: "Récupérer la quasi-totalité des métaux rares proprement." },
        { id: "B", text: "Enfouir les batteries en décharge." },
        { id: "C", text: "Extraire plus de pétrole." },
        { id: "D", text: "Revenir aux trains à charbon." }
      ],
      correct: "A",
      explanation: "Le taux de récupération dépasse 95 % proprement."
    },
    {
      context: "Interview - Esprit critique à l'école",
      script: "Apprendre dès dix ans à vérifier l'auteur d'une image et son intention forge l'esprit critique mieux qu'une interdiction tardive des écrans.",
      questionText: "Que préconise le pédagogue face à la désinformation ?",
      options: [
        { id: "A", text: "Former très tôt à la vérification des sources et intentions." },
        { id: "B", text: "Attendre l'université." },
        { id: "C", text: "Bannir toute image des livres." },
        { id: "D", text: "Croire toute photo virale." }
      ],
      correct: "A",
      explanation: "L'éducation précoce aux sources protège durablement."
    },
    {
      context: "Reportage - Coopératives d'habitation",
      script: "Gérées sans but lucratif par les résidents, les coopératives garantissent des loyers stables et freinent la spéculation immobilière.",
      questionText: "Quel rôle jouent-elles en métropole ?",
      options: [
        { id: "A", text: "Maintenir des logements abordables hors spéculation." },
        { id: "B", text: "Doubler le profit des promoteurs." },
        { id: "C", text: "Louer uniquement aux touristes." },
        { id: "D", text: "Exclure les familles." }
      ],
      correct: "A",
      explanation: "Le modèle coopératif stabilise durablement les loyers."
    },
    {
      context: "Débat - Quotas dans les parcs",
      script: "Ce parc teste la réservation gratuite par créneau horaire, régulant la fréquentation sur les sentiers fragiles sans exclure les ménages modestes par le prix.",
      questionText: "Pourquoi choisir la réservation gratuite plutôt qu'un billet cher ?",
      options: [
        { id: "A", text: "Limiter la foule tout en restant accessible à tous." },
        { id: "B", text: "Vendre plus de publicités." },
        { id: "C", text: "Tripler le nombre de visiteurs." },
        { id: "D", text: "Fermer définitivement le parc." }
      ],
      correct: "A",
      explanation: "Réguler l'affluence sans créer d'inégalité financière."
    },
    {
      context: "Chronique - Sport sur ordonnance",
      script: "Prescrire une activité physique adaptée diminue les rechutes cardiovasculaires et allège durablement les dépenses hospitalières.",
      questionText: "Pourquoi prescrire du sport aux patients ?",
      options: [
        { id: "A", text: "Pour prévenir les rechutes et réduire les coûts hospitaliers." },
        { id: "B", text: "Pour les Jeux olympiques." },
        { id: "C", text: "Pour fermer les pharmacies." },
        { id: "D", text: "Pour supprimer les urgences." }
      ],
      correct: "A",
      explanation: "C'est une prévention efficace des récidives."
    }
  ],
  30: [
    {
      context: "Chronique - Congé parental partagé",
      script: "Lorsque les deux parents partagent le congé parental, une répartition plus équitable des tâches familiales perdure bien au-delà de la première année.",
      questionText: "Quel effet durable produit le partage du congé ?",
      options: [
        { id: "A", text: "Un équilibre durable des responsabilités familiales." },
        { id: "B", text: "Une baisse de la natalité." },
        { id: "C", text: "L'arrêt du travail pour un parent." },
        { id: "D", text: "Plus de temps devant la télévision." }
      ],
      correct: "A",
      explanation: "Il installe durablement le partage des tâches."
    },
    {
      context: "Interview - Zones humides",
      script: "Marais et tourbières agissent comme des éponges contre les crues printanières tout en filtrant les pollutions agricoles.",
      questionText: "Quel double service rendent les zones humides ?",
      options: [
        { id: "A", text: "Atténuer les inondations et purifier naturellement l'eau." },
        { id: "B", text: "Assécher les rivières." },
        { id: "C", text: "Rejeter du pétrole." },
        { id: "D", text: "Empêcher toute plante." }
      ],
      correct: "A",
      explanation: "Elles régulent les crues et épurent l'eau."
    },
    {
      context: "Débat - Robotisation logistique",
      script: "Si les chariots autonomes suppriment le port de charges lourdes, les syndicats veillent à ce que le logiciel n'impose pas une cadence déshumanisante.",
      questionText: "Sur quoi veillent les syndicats ?",
      options: [
        { id: "A", text: "Sur le rythme de travail dicté par les logiciels." },
        { id: "B", text: "Sur le retour du port manuel." },
        { id: "C", text: "Sur la couleur des chariots." },
        { id: "D", text: "Sur la fermeture des entrepôts." }
      ],
      correct: "A",
      explanation: "Ils contrôlent l'intensité de la cadence automatisée."
    },
    {
      context: "Chronique linguistique - Féminisation",
      script: "Au Canada francophone, féminiser des titres comme autrice ou ingénieure s'est imposé dès les années 1980 pour rendre visible la place des femmes.",
      questionText: "À quoi répond cette féminisation des titres ?",
      options: [
        { id: "A", text: "Reconnaître visiblement les femmes dans ces métiers." },
        { id: "B", text: "À une mode d'il y a deux ans." },
        { id: "C", text: "À une traduction de l'allemand." },
        { id: "D", text: "À supprimer les accords." }
      ],
      correct: "A",
      explanation: "Elle donne visibilité linguistique aux femmes."
    },
    {
      context: "Reportage - Musées itinérants",
      script: "Pour toucher les publics éloignés, ce musée déploie des ateliers et reproductions dans les écoles rurales et centres commerciaux.",
      questionText: "Quelle stratégie adopte ce musée ?",
      options: [
        { id: "A", text: "Aller vers les citoyens hors de ses murs." },
        { id: "B", text: "Doubler le prix du billet." },
        { id: "C", text: "Réserver l'accès aux chercheurs." },
        { id: "D", text: "Fermer dix ans." }
      ],
      correct: "A",
      explanation: "Il rapproche les collections des lieux de vie."
    }
  ],
  31: [
    {
      context: "Interview - Accessibilité piétonne",
      script: "Élargir les trottoirs et multiplier les bancs redonne aux personnes âgées, aux familles avec poussette et aux personnes à mobilité réduite leur autonomie en ville.",
      questionText: "À qui profitent en premier lieu ces aménagements ?",
      options: [
        { id: "A", text: "Aux publics fragiles ou accompagnés gagnant en autonomie." },
        { id: "B", text: "Uniquement aux camions de livraison." },
        { id: "C", text: "Aux clubs nocturnes." },
        { id: "D", text: "Aux parkings payants." }
      ],
      correct: "A",
      explanation: "Aînés, poussettes et personnes à mobilité réduite circulent mieux."
    },
    {
      context: "Analyse - Éclairage nocturne",
      script: "Un éclairage public ambré orienté vers le sol sécurise les rues tout en protégeant l'orientation des oiseaux migrateurs et des insectes nocturnes.",
      questionText: "Quel est l'intérêt de cet éclairage ?",
      options: [
        { id: "A", text: "Concilier sécurité humaine et préservation de la faune." },
        { id: "B", text: "Plonger la ville dans le noir complet." },
        { id: "C", text: "Attirer les moustiques." },
        { id: "D", text: "Doubler la consommation électrique." }
      ],
      correct: "A",
      explanation: "Il éclaire utilement sans perturber les écosystèmes."
    },
    {
      context: "Chronique - Droit à l'erreur",
      script: "Analyser un projet avorté sans stigmatiser l'équipe permet de réinvestir l'expérience acquise dans l'innovation suivante, alors que la peur paralyse.",
      questionText: "Pourquoi valorise-t-on le retour d'expérience sans blâme ?",
      options: [
        { id: "A", text: "Il libère l'initiative et capitalise sur l'apprentissage." },
        { id: "B", text: "Il permet de répéter les erreurs." },
        { id: "C", text: "Il supprime l'évaluation financière." },
        { id: "D", text: "Il impose des licenciements." }
      ],
      correct: "A",
      explanation: "La leçon tirée sans punition nourrit l'innovation future."
    },
    {
      context: "Reportage - Pêche durable",
      script: "Des casiers équipés de fenêtres d'échappement laissent sortir les jeunes homards afin de garantir le renouvellement des populations marines.",
      questionText: "À quoi servent ces ouvertures sur les casiers ?",
      options: [
        { id: "A", text: "Laisser s'échapper les jeunes spécimens pour qu'ils se reproduisent." },
        { id: "B", text: "Capturer davantage de poissons." },
        { id: "C", text: "Filmer les fonds marins." },
        { id: "D", text: "Alourdir les casiers perdus." }
      ],
      correct: "A",
      explanation: "Protéger les juvéniles assure la ressource future."
    },
    {
      context: "Débat - Horaires atypiques",
      script: "Ouvrir bibliothèques et guichets en soirée ou le dimanche répond aux besoins des travailleurs aux horaires décalés.",
      questionText: "Quel public cible cette extension d'horaires ?",
      options: [
        { id: "A", text: "Les salariés aux horaires atypiques ou postés." },
        { id: "B", text: "Uniquement les touristes." },
        { id: "C", text: "Les employés souhaitant travailler la nuit." },
        { id: "D", text: "Les écoliers en juillet." }
      ],
      correct: "A",
      explanation: "Ceux qui travaillent en dehors des plages de bureau."
    }
  ],
  32: [
    {
      context: "Chronique - Économie de la fonctionnalité",
      script: "Facturer aux transporteurs le kilométrage parcouru plutôt que la vente du pneu incite le fabricant à concevoir des gommes ultra-durables.",
      questionText: "Comment ce modèle influence-t-il le producteur ?",
      options: [
        { id: "A", text: "Il l'encourage à fabriquer des produits très résistants." },
        { id: "B", text: "Il gagne plus si les pneus s'usent vite." },
        { id: "C", text: "Il abandonne l'entretien." },
        { id: "D", text: "Il vend ses usines." }
      ],
      correct: "A",
      explanation: "La durabilité devient directement rentable pour le fabricant."
    },
    {
      context: "Interview - Télétravail et transmission",
      script: "Le risque du télétravail complet réside dans l'effacement de la culture informelle d'entraide entre juniors et seniors autour du bureau.",
      questionText: "Quelle perte inquiète le spécialiste ?",
      options: [
        { id: "A", text: "La disparition de la transmission spontanée entre générations." },
        { id: "B", text: "L'explosion des frais de route." },
        { id: "C", text: "Le bruit dans les bureaux vides." },
        { id: "D", text: "La panne des réseaux." }
      ],
      correct: "A",
      explanation: "L'apprentissage informel entre collègues s'amenuise."
    },
    {
      context: "Reportage - Ciel étoilé",
      script: "La réserve de ciel étoilé mobilise la région pour réduire la pollution lumineuse, protégeant la nuit tout en développant l'astrotourisme.",
      questionText: "Quel est le double succès du projet ?",
      options: [
        { id: "A", text: "Préserver la nuit noire et attirer des touristes astronomes." },
        { id: "B", text: "Lancer des fusées." },
        { id: "C", text: "Interdire les phares sur route." },
        { id: "D", text: "Bâtir des tours illuminées." }
      ],
      correct: "A",
      explanation: "Protection nocturne et retombées touristiques."
    },
    {
      context: "Débat - Langage clair",
      script: "Simplifier le jargon des avis fiscaux réduit de 30 % les appels anxieux et prévient les erreurs de bonne foi.",
      questionText: "Quel bénéfice procure un style administratif clair ?",
      options: [
        { id: "A", text: "Moins d'erreurs des usagers et moins d'engorgement téléphonique." },
        { id: "B", text: "Plus de procès fiscaux." },
        { id: "C", text: "Des formulaires de cinquante pages." },
        { id: "D", text: "La suppression de l'impôt." }
      ],
      correct: "A",
      explanation: "Compréhension accrue et réduction des appels d'aide."
    },
    {
      context: "Chronique - Métiers du soin",
      script: "Reconnaître l'expertise relationnelle et technique des auxiliaires de vie devient vital face au vieillissement pour susciter des vocations.",
      questionText: "Que demande l'éditorialiste ?",
      options: [
        { id: "A", text: "Revaloriser pleinement ces métiers essentiels." },
        { id: "B", text: "Remplacer les soignants par des bénévoles." },
        { id: "C", text: "Réduire les effectifs." },
        { id: "D", text: "Supprimer leurs diplômes." }
      ],
      correct: "A",
      explanation: "Il plaide pour une juste reconnaissance de leur savoir-faire."
    }
  ],
  33: [
    {
      context: "Table ronde - Interdisciplinarité",
      script: "Cloisonner sciences exactes et humanités empêche de former des décideurs capables d'articuler faisabilité technique et enjeux éthiques.",
      questionText: "Que reproche l'intervenant à cette séparation ?",
      options: [
        { id: "A", text: "Elle dissocie compétence technique et réflexion éthique." },
        { id: "B", text: "Elle rend les diplômes trop simples." },
        { id: "C", text: "Elle privilégie trop la philosophie." },
        { id: "D", text: "Elle rallonge les vacances." }
      ],
      correct: "A",
      explanation: "Le monde actuel exige le dialogue entre technique et éthique."
    },
    {
      context: "Interview - Économie de l'attention",
      script: "En monétisant chaque seconde de vigilance, les plateformes transforment notre capacité à nous concentrer librement en matière première industrielle.",
      questionText: "Comment la philosophe analyse-t-elle l'attention ?",
      options: [
        { id: "A", text: "Comme une faculté intime exploitée commercialement." },
        { id: "B", text: "Comme un loisir sans enjeu financier." },
        { id: "C", text: "Comme une capacité accrue par les alertes." },
        { id: "D", text: "Comme un phénomène limité aux jeunes." }
      ],
      correct: "A",
      explanation: "La concentration est captée comme ressource marchande."
    },
    {
      context: "Conférence - Architecture mémorielle",
      script: "Un mémorial réussi ne dicte pas un sentiment figé : par ses vides et son dialogue avec le paysage, il ouvre un espace d'interrogation personnelle.",
      questionText: "Quelle qualité caractérise un bon mémorial ?",
      options: [
        { id: "A", text: "Susciter une réflexion libre plutôt qu'une émotion imposée." },
        { id: "B", text: "Son gigantisme ostentatoire." },
        { id: "C", text: "Son isolement complet." },
        { id: "D", text: "L'usage exclusif d'écrans." }
      ],
      correct: "A",
      explanation: "Il respecte la liberté d'interprétation du visiteur."
    },
    {
      context: "Chronique - Justice restaurative",
      script: "Complémentaire à la peine, la rencontre préparée entre auteur et victime volontaires répare la fracture relationnelle oubliée par le formalisme judiciaire.",
      questionText: "Quel manque comble la justice restaurative ?",
      options: [
        { id: "A", text: "La prise en compte du dialogue et de la réparation humaine." },
        { id: "B", text: "L'absence de juges." },
        { id: "C", text: "L'abolition des peines." },
        { id: "D", text: "Les amendes automatiques." }
      ],
      correct: "A",
      explanation: "Elle rend voix aux personnes au-delà de la procédure."
    },
    {
      context: "Entretien - Traduction littéraire",
      script: "Traduire une œuvre ne revient jamais à calquer des mots : il faut recréer la musique de la phrase, ses silences et ses sous-entendus culturels.",
      questionText: "Quelle est l'essence du travail de traducteur littéraire ?",
      options: [
        { id: "A", text: "Transposer le rythme, l'implicite et la sensibilité du texte." },
        { id: "B", text: "Calquer mot à mot le dictionnaire." },
        { id: "C", text: "Supprimer les dialogues." },
        { id: "D", text: "Simplifier le style de l'auteur." }
      ],
      correct: "A",
      explanation: "Reproduire souffle, musicalité et allusions culturelles."
    }
  ],
  34: [
    {
      context: "Débat - Cycle électoral et long terme",
      script: "Comment exiger d'élus soumis à des mandats de quatre ans qu'ils investissent massivement dans des mesures dont les fruits mûriront dans vingt ans ?",
      questionText: "Quel dilemme soulève l'orateur ?",
      options: [
        { id: "A", text: "Le décalage entre l'échéance électorale brève et les enjeux longs." },
        { id: "B", text: "L'interdiction des budgets éducatifs." },
        { id: "C", text: "Des mandats de vingt ans." },
        { id: "D", text: "Le désintérêt des scientifiques." }
      ],
      correct: "A",
      explanation: "Le court terme politique freine les projets intergénérationnels."
    },
    {
      context: "Chronique - Micro-histoire",
      script: "En étudiant les carnets d'une boulangère ou les lettres d'un soldat anonyme, l'historien restitue la texture vécue d'une époque au ras du quotidien.",
      questionText: "Qu'apportent les archives anonymes à l'Histoire ?",
      options: [
        { id: "A", text: "Saisir l'expérience concrète des gens ordinaires." },
        { id: "B", text: "Nier l'existence des traités." },
        { id: "C", text: "Remplacer l'Histoire par des romans." },
        { id: "D", text: "Ne parler que des rois." }
      ],
      correct: "A",
      explanation: "Elles montrent la réalité intime derrière les grands récits."
    },
    {
      context: "Interview - Urbanisme sensoriel",
      script: "L'architecture moderne a privilégié l'œil au détriment du confort acoustique et tactile ; repenser la rue suppose d'écouter le bruissement d'une fontaine ou l'ombre d'un arbre.",
      questionText: "Quelle critique adresse l'architecte ?",
      options: [
        { id: "A", text: "Le formalisme visuel a négligé l'ouïe, le toucher et le bien-être." },
        { id: "B", text: "Il y a trop d'arbres en ville." },
        { id: "C", text: "Les rues manquaient de lignes droites." },
        { id: "D", text: "L'architecture ciblait les malvoyants." }
      ],
      correct: "A",
      explanation: "Il réhabilite la dimension multisensorielle des espaces publics."
    },
    {
      context: "Conférence - Science ouverte",
      script: "Publier aussi les résultats expérimentaux négatifs éviterait à d'autres laboratoires de répéter inutilement des pistes infructueuses déjà explorées.",
      questionText: "Pourquoi diffuser les échecs expérimentaux ?",
      options: [
        { id: "A", text: "Épargner à d'autres chercheurs du temps et des fonds perdus." },
        { id: "B", text: "Humilier les doctorants." },
        { id: "C", text: "Renchérir les revues." },
        { id: "D", text: "Parce que les succès n'importent pas." }
      ],
      correct: "A",
      explanation: "La transparence sur les impasses accélère la recherche globale."
    },
    {
      context: "Chronique - Abondance informative",
      script: "Faute de hiérarchisation critique, l'accès instantané à une information pléthorique tend parfois à mettre au même rang opinion hâtive et expertise vérifiée.",
      questionText: "Quel risque paradoxal pointe cette chronique ?",
      options: [
        { id: "A", text: "Niveler simple rumeur et connaissance rigoureuse." },
        { id: "B", text: "Rendre les articles scientifiques introuvables." },
        { id: "C", text: "Ralentir Internet." },
        { id: "D", text: "Fermer les bibliothèques." }
      ],
      correct: "A",
      explanation: "La profusion sans tri brouille la hiérarchie du savoir."
    }
  ],
  35: [
    {
      context: "Entretien - Données génétiques",
      script: "Une fuite ou l'exploitation assurantielle de données génétiques exposerait durablement l'individu et ses descendants, car nul ne peut réinitialiser son ADN.",
      questionText: "Quel danger spécifique comporte la fuite de données ADN ?",
      options: [
        { id: "A", text: "Leur caractère immuable engage la personne et sa lignée." },
        { id: "B", text: "Elles expirent au bout de trois jours." },
        { id: "C", text: "Elles bloquent les antibiotiques." },
        { id: "D", text: "On change d'ADN comme de mot de passe." }
      ],
      correct: "A",
      explanation: "Une donnée biologique permanente ne peut être remplacée."
    },
    {
      context: "Table ronde - Plateformes culturelles",
      script: "La visibilité des œuvres locales sur les plateformes dépend autant des algorithmes de recommandation en page d'accueil que des subventions de production.",
      questionText: "Où se joue l'accès du public aux créations nationales ?",
      options: [
        { id: "A", text: "Dans la mise en avant algorithmique sur les interfaces." },
        { id: "B", text: "Dans le format des pellicules." },
        { id: "C", text: "Dans le prix des téléviseurs." },
        { id: "D", text: "Dans l'arrêt des chaînes publiques." }
      ],
      correct: "A",
      explanation: "La découvrabilité sur l'écran d'accueil est déterminante."
    },
    {
      context: "Conférence - Vertu du doute",
      script: "Suspendre son jugement face à une affirmation séduisante fonde l'esprit critique, à condition de ne pas basculer dans un scepticisme cynique rejetant toute preuve.",
      questionText: "Quelle distinction trace l'orateur ?",
      options: [
        { id: "A", text: "Doute méthodique rigoureux contre cynisme stérile." },
        { id: "B", text: "Croire toute théorie brillante." },
        { id: "C", text: "Rejeter toute preuve scientifique." },
        { id: "D", text: "Le doute interdit d'agir." }
      ],
      correct: "A",
      explanation: "La prudence critique refuse autant la crédulité que le nihilisme."
    },
    {
      context: "Chronique - Rituels civils",
      script: "Alors que s'effacent d'anciens rites traditionnels, nos sociétés peinent à inventer des cérémonies laïques communes pour accompagner le deuil ou l'entrée dans l'âge adulte.",
      questionText: "Quel manque identifie cette chronique ?",
      options: [
        { id: "A", text: "La rareté de rituels collectifs marquant les grandes étapes de la vie." },
        { id: "B", text: "Trop de jours fériés." },
        { id: "C", text: "L'interdiction des réunions privées." },
        { id: "D", text: "Le coût des cérémonies." }
      ],
      correct: "A",
      explanation: "L'absence de rites partagés face aux transitions existentielles."
    },
    {
      context: "Interview - Partage de l'eau",
      script: "Quand le débit d'un fleuve chute en été, agriculture, industrie, navigation et faune s'affrontent, exigeant une gouvernance de bassin anticipée plutôt que l'improvisation.",
      questionText: "Que préconise l'expert ?",
      options: [
        { id: "A", text: "Une concertation transparente à l'échelle du bassin avant les crises." },
        { id: "B", text: "Donner toute l'eau au premier demandeur." },
        { id: "C", text: "Attendre la sécheresse pour réagir." },
        { id: "D", text: "Bannir toute navigation." }
      ],
      correct: "A",
      explanation: "Anticiper les arbitrages évite les conflits d'urgence."
    }
  ],
  36: [
    {
      context: "Débat - Sobriété numérique",
      script: "Le 'nuage' entretient l'illusion d'une gratuité écologique ; chaque requête mobilise câbles sous-marins, métaux rares et serveurs refroidis à grands frais énergétiques.",
      questionText: "Quelle illusion dissipe l'orateur ?",
      options: [
        { id: "A", text: "L'idée que le numérique en ligne n'a aucune empreinte physique." },
        { id: "B", text: "La croyance que l'ordinateur use du courant." },
        { id: "C", text: "L'existence de câbles sous-marins." },
        { id: "D", text: "La chaleur des centres de données." }
      ],
      correct: "A",
      explanation: "Le cloud repose sur des infrastructures matérielles très gourmandes."
    },
    {
      context: "Chronique - Autofiction",
      script: "Le succès de l'autofiction repose sur un pacte ambigu : revendiquer la sincérité du témoignage vécu tout en se protégeant derrière la licence du romancier.",
      questionText: "Où réside l'ambiguïté de ce genre ?",
      options: [
        { id: "A", text: "Dans le jeu entre vérité intime et immunité fictionnelle." },
        { id: "B", text: "Dans des récits de science-fiction." },
        { id: "C", text: "Dans le refus du 'je'." },
        { id: "D", text: "Dans la poésie exclusivement." }
      ],
      correct: "A",
      explanation: "Elle oscille volontairement entre aveu réel et invention."
    },
    {
      context: "Interview - Générations futures",
      script: "Accorder une portée juridique aux générations à naître élargit le droit classique, traditionnellement limité aux plaignants déjà existants subissant un tort immédiat.",
      questionText: "En quoi cette évolution juridique est-elle novatrice ?",
      options: [
        { id: "A", text: "Elle protège les intérêts de personnes qui n'existent pas encore." },
        { id: "B", text: "Elle abolit les droits des vivants." },
        { id: "C", text: "Elle interdit les procès écologiques." },
        { id: "D", text: "Elle ne concerne que le commerce." }
      ],
      correct: "A",
      explanation: "Le préjudice différé devient recevable en justice."
    },
    {
      context: "Conférence - Rôle de l'ennui",
      script: "Combler chaque minute d'attente d'un enfant par un écran le prive de cet ennui fécond où l'imagination apprend à forger ses propres récits.",
      questionText: "Quel bienfait comporte l'ennui chez l'enfant ?",
      options: [
        { id: "A", text: "Il stimule l'inventivité et le jeu autonome." },
        { id: "B", text: "Il appauvrit le langage." },
        { id: "C", text: "Il impose d'acheter des jeux vidéo." },
        { id: "D", text: "Il isole l'enfant." }
      ],
      correct: "A",
      explanation: "L'espace vide réveille les ressources créatives propres."
    },
    {
      context: "Chronique - Filtre du diplôme",
      script: "Faire du diplôme un filtre mécanique unique risque d'écarter des savoir-faire pratiques précieux acquis sur le terrain.",
      questionText: "Quel travers du recrutement est dénoncé ?",
      options: [
        { id: "A", text: "L'exclusion de talents pratiques au profit d'un tri purement académique." },
        { id: "B", text: "Le refus d'embaucher des universitaires." },
        { id: "C", text: "La gratuité des études." },
        { id: "D", text: "La fin des entretiens." }
      ],
      correct: "A",
      explanation: "Le formalisme scolaire occulte l'expérience concrète."
    }
  ],
  37: [
    {
      context: "Colloque - Éthique et distance technique",
      script: "Notre sens moral s'est forgé dans la proximité immédiate, face au visage d'autrui ; or, la technique moderne produit des effets planétaires ou différés sans que nous ressentions la souffrance lointaine qu'ils induisent.",
      questionText: "Quel décalage décrit le philosophe ?",
      options: [
        { id: "A", text: "L'ampleur de nos effets techniques excède la portée instinctive de notre empathie." },
        { id: "B", text: "Les humains n'éprouvent plus rien pour leurs proches." },
        { id: "C", text: "La technique agit uniquement à l'échelle du village." },
        { id: "D", text: "Nul ne peut agir à distance." }
      ],
      correct: "A",
      explanation: "Nos pouvoirs d'action dépassent nos réflexes émotionnels de proximité."
    },
    {
      context: "Entretien - Haute vulgarisation",
      script: "Vulgariser une théorie physique ne consiste pas à l'affadir par des approximations, mais à trouver la métaphore exacte qui en révèle l'architecture logique sans masquer la subtilité.",
      questionText: "À quoi reconnaît-on une vulgarisation réussie ?",
      options: [
        { id: "A", text: "Une analogie juste qui rend lisible le mécanisme profond sans simplisme." },
        { id: "B", text: "La suppression de toute complexité réelle." },
        { id: "C", text: "Une suite d'équations sans explication." },
        { id: "D", text: "Le refus absolu d'images." }
      ],
      correct: "A",
      explanation: "Éclairer la structure profonde grâce à une image fidèle."
    },
    {
      context: "Conférence - Esthétique de l'imperfection",
      script: "Tandis que l'objet industriel vise une perfection lisse sans trace d'origine, l'objet artisanal laisse affleurer l'hésitation de la main et la patine du temps.",
      questionText: "Qu'oppose l'esthéticien ?",
      options: [
        { id: "A", text: "L'uniformité impersonnelle industrielle à la beauté vivante de la trace humaine." },
        { id: "B", text: "La peinture à la sculpture." },
        { id: "C", text: "L'utile au refus du fonctionnel." },
        { id: "D", text: "La solidité à la casse." }
      ],
      correct: "A",
      explanation: "L'empreinte humaine et temporelle confère une singularité vivante."
    },
    {
      context: "Essai - Euphémismes gestionnaires",
      script: "Parler de 'plan de sauvegarde' ou de 'collaborateur flexible' oriente insidieusement la perception collective en neutralisant la charge conflictuelle du réel.",
      questionText: "Quel mécanisme analyse le linguiste ?",
      options: [
        { id: "A", text: "Le recours à des termes techniques atténués pour désamorcer la critique." },
        { id: "B", text: "L'essor poétique du jargon." },
        { id: "C", text: "L'incapacité du français à parler d'économie." },
        { id: "D", text: "La fin des sigles." }
      ],
      correct: "A",
      explanation: "Le lexique managérial neutralise les tensions sociales."
    },
    {
      context: "Chronique - Sélection historique",
      script: "Une société qui archiverait tout sans tri étoufferait sous un présent absolu ; une forme féconde d'oubli sélectif demeure la condition même de l'intelligibilité historique.",
      questionText: "Pourquoi le tri sélectif est-il nécessaire à l'Histoire ?",
      options: [
        { id: "A", text: "Sans hiérarchisation ni sélection, l'accumulation brute perd tout sens." },
        { id: "B", text: "Il faut brûler les bibliothèques." },
        { id: "C", text: "La mémoire humaine est nulle." },
        { id: "D", text: "Seuls les détails futiles comptent." }
      ],
      correct: "A",
      explanation: "Comprendre suppose de discerner l'essentiel de l'anecdotique."
    }
  ],
  38: [
    {
      context: "Table ronde - Transparence algorithmique",
      script: "Confier à des scores opaques l'attribution d'un prêt ou le contrôle fiscal sape l'exigence de justification publique : nul ne saurait être jugé par un calcul inexplicable.",
      questionText: "Quelle exigence démocratique heurte cette opacité ?",
      options: [
        { id: "A", text: "Toute décision affectant le citoyen doit être explicable et contestable." },
        { id: "B", text: "La vitesse excessive des banques." },
        { id: "C", text: "L'usage interdit de statistiques." },
        { id: "D", text: "La suppression de l'impôt." }
      ],
      correct: "A",
      explanation: "La légitimité publique repose sur la motivation compréhensible des décisions."
    },
    {
      context: "Entretien - Enracinement et universel",
      script: "Opposer attachement au terroir et ouverture universelle est un faux procès : c'est par l'intimité avec sa propre langue qu'on devient apte à comprendre l'altérité.",
      questionText: "Quelle thèse défend l'auteur ?",
      options: [
        { id: "A", text: "L'ancrage singulier nourrit la compréhension authentique des autres cultures." },
        { id: "B", text: "Il faut renier ses origines." },
        { id: "C", text: "Le dialogue détruit les cultures locales." },
        { id: "D", text: "On ne comprend jamais d'autre langue." }
      ],
      correct: "A",
      explanation: "Particularisme assumé et ouverture universelle se fortifient."
    },
    {
      context: "Conférence - Lenteur féconde",
      script: "À rebours de la pression à publier vite des résultats fragmentaires, les percées théoriques majeures exigent des années d'incubation silencieuse et d'errance féconde.",
      questionText: "Que critique le chercheur ?",
      options: [
        { id: "A", text: "La course quantitative aux publications au détriment de la maturation." },
        { id: "B", text: "Des budgets trop généreux." },
        { id: "C", text: "La vérification expérimentale." },
        { id: "D", text: "L'absence de congrès." }
      ],
      correct: "A",
      explanation: "Le productivisme académique étouffe le temps long de la pensée."
    },
    {
      context: "Chronique - Relation de soin",
      script: "À chronométrer les actes médicaux comme à l'usine, on oublie que l'écoute du silence et l'attention à la vulnérabilité participent activement à la guérison.",
      questionText: "Que rappelle la chroniqueuse ?",
      options: [
        { id: "A", text: "La qualité humaine de la relation fait partie intégrante du soin." },
        { id: "B", text: "Les appareils médicaux sont inutiles." },
        { id: "C", text: "Les médecins parlent trop." },
        { id: "D", text: "L'hôpital doit imiter l'usine." }
      ],
      correct: "A",
      explanation: "Le soin ne se réduit pas à un geste technique chronométré."
    },
    {
      context: "Débat - Vitalité de la place publique",
      script: "Une place vivante n'est pas un décor aseptisé de consensus forcé ; c'est le théâtre pacifié où coexistent des usages divergents sans accaparement exclusif.",
      questionText: "Comment définit-il un espace public réussi ?",
      options: [
        { id: "A", text: "Un lieu partagé accueillant la diversité sans exclusion." },
        { id: "B", text: "Un parc privé fermé." },
        { id: "C", text: "Une esplanade déserte." },
        { id: "D", text: "Un lieu dicté par un seul groupe." }
      ],
      correct: "A",
      explanation: "La coexistence pacifique des usages pluriels en fait la richesse."
    }
  ],
  39: [
    {
      context: "Essai - Paradoxe du gain de temps",
      script: "Nos outils promettent de gagner du temps, mais notre hâte s'aggrave : chaque minute économisée est aussitôt réinvestie dans une nouvelle tâche au lieu d'être rendue au loisir gratuit.",
      questionText: "Pourquoi les gains d'efficacité ne réduisent-ils pas l'urgence ?",
      options: [
        { id: "A", text: "Le temps libéré est immédiatement saturé par de nouvelles sollicitations." },
        { id: "B", text: "Les outils ralentissent tout." },
        { id: "C", text: "Les journées n'ont que douze heures." },
        { id: "D", text: "Le loisir est interdit." }
      ],
      correct: "A",
      explanation: "On comble aussitôt le vide par davantage d'obligations."
    },
    {
      context: "Colloque - Pluralisme scientifique",
      script: "Réduire la science à une seule langue véhiculaire appauvrirait la pensée : chaque idiome découpe le réel selon des nuances irremplaçables qui fécondent l'invention.",
      questionText: "Quel risque menace la science en cas de monolinguisme ?",
      options: [
        { id: "A", text: "L'appauvrissement conceptuel lié à la perte de regards diversifiés." },
        { id: "B", text: "Le coût d'impression des revues." },
        { id: "C", text: "La difficulté des voyages." },
        { id: "D", text: "La perte des symboles mathématiques." }
      ],
      correct: "A",
      explanation: "La pluralité linguistique nourrit la richesse des concepts."
    },
    {
      context: "Entretien - Portée éthique du tragique",
      script: "La grande littérature tragique n'invite pas au fatalisme : en exposant la fragilité humaine, elle aiguise notre exigence de justice et notre attention aux vulnérables.",
      questionText: "Quelle fonction exerce la littérature tragique selon l'essayiste ?",
      options: [
        { id: "A", text: "Éveiller la lucidité morale, l'empathie et le sens de la justice." },
        { id: "B", text: "Prouver que toute action est vaine." },
        { id: "C", text: "Cacher la souffrance par des fins artificielles." },
        { id: "D", text: "Endormir la conscience critique." }
      ],
      correct: "A",
      explanation: "Contempler la vulnérabilité suscite solidarité et exigence éthique."
    },
    {
      context: "Conférence - Communs numériques",
      script: "Le succès du logiciel libre ou des encyclopédies collaboratives dément le dogme de l'intérêt exclusivement marchand : des milliers d'auteurs coopèrent dès lors que le sens est partagé.",
      questionText: "Que remet en cause l'essor des communs numériques ?",
      options: [
        { id: "A", text: "L'idée que seul l'appât du gain individuel produit un travail rigoureux." },
        { id: "B", text: "L'utilité d'Internet." },
        { id: "C", text: "La compétence des développeurs salariés." },
        { id: "D", text: "L'existence de règles éditoriales." }
      ],
      correct: "A",
      explanation: "La contribution bénévole organisée prouve la force du projet commun."
    },
    {
      context: "Essai - Temps écologique et flux financiers",
      script: "La crise écologique traduit une discordance des rythmes : la finance exige une rotation instantanée là où forêts, sols et nappes obéissent à des cycles de régénération multiséculaires.",
      questionText: "Quelle cause profonde identifie cet essai ?",
      options: [
        { id: "A", text: "La collision entre vitesse financière immédiate et lenteur biologique." },
        { id: "B", text: "La croissance trop rapide des forêts." },
        { id: "C", text: "L'absence de saisons." },
        { id: "D", text: "La lenteur extrême des marchés." }
      ],
      correct: "A",
      explanation: "Le court-termisme économique bouscule les cycles longs du vivant."
    }
  ]
};
