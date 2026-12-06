import type { CEVariantItem } from "./ceExtraBankPart1";

// 5 distinct authentic variants for CE questions 21..39 (95 unique CE items)
export const CE_EXTRA_PART2: Record<number, CEVariantItem[]> = {
  21: [
    {
      title: "Article - Réutilisation des eaux grises",
      content: "Dans les grandes agglomérations confrontées à des étés de plus en plus secs, utiliser chaque jour de l'eau potable hautement traitée pour évacuer les toilettes ou arroser les pelouses apparaît de plus en plus comme un gaspillage coûteux pour les stations d'épuration municipales.\n\nPour rationaliser cette ressource précieuse, de nouveaux ensembles résidentiels intègrent directement lors de la construction un double circuit de plomberie discret. L'eau légèrement savonneuse issue des douches, des baignoires et des lavabos est ainsi collectée, filtrée mécaniquement et désinfectée sur place avant de réalimenter automatiquement les chasses d'eau et l'arrosage des jardins partagés. Ce dispositif simple permet de diminuer jusqu'à 35 % les prélèvements d'eau potable d'un immeuble tout en réduisant la facture collective des résidents.",
      questionText: "Quel gain écologique permet ce dispositif domestique ?",
      options: [
        { id: "A", text: "Réduire d'un tiers environ la consommation d'eau potable." },
        { id: "B", text: "Doubler la facture d'eau des résidents." },
        { id: "C", text: "Supprimer tout accès aux douches." },
        { id: "D", text: "Rejeter les eaux usées sans filtration." }
      ],
      correct: "A",
      explanation: "Le recyclage interne économise jusqu'à 35 % d'eau potable."
    },
    {
      title: "Enquête - Lecture sur papier et écran",
      content: "À l'université comme au lycée, la diffusion généralisée des manuels numériques et des articles scientifiques au format PDF a incontestablement facilité l'accès immédiat aux sources documentaires. Pourtant, de nombreux étudiants confient devoir imprimer les dossiers les plus complexes lorsqu'ils préparent un examen important.\n\nSelon plusieurs chercheurs en sciences cognitives qui ont comparé les deux supports à contenu strictement identique, cette intuition repose sur un mécanisme cérébral bien réel : les étudiants retiennent nettement mieux l'architecture logique d'un texte argumentatif long sur papier. En tournant physiquement les pages, le cerveau s'appuie sur des repères visuels et spatiaux fixes — haut de page gauche, bas de page droite — qui facilitent grandement la mémorisation et la localisation mentale des arguments, là où le défilement continu sur écran brouille souvent ces repères.",
      questionText: "Pourquoi le papier aide-t-il à mémoriser un texte long ?",
      options: [
        { id: "A", text: "Il offre des repères spatiaux fixes facilitant l'orientation." },
        { id: "B", text: "Il contient plus d'hyperliens interactifs." },
        { id: "C", text: "Il s'allume dans l'obscurité." },
        { id: "D", text: "Il résume automatiquement chaque chapitre." }
      ],
      correct: "A",
      explanation: "La mémoire spatiale de l'emplacement sur la page renforce la compréhension."
    },
    {
      title: "Article - Coopératives funéraires",
      content: "Organiser des obsèques survient presque toujours dans un moment de grande vulnérabilité émotionnelle, où les proches endeuillés disposent de très peu de temps et de recul pour comparer calmement les devis. Profitant parfois de cette urgence, certains grands groupes commerciaux proposent des forfaits complexes dont les coûts additionnels alourdissent considérablement la facture finale.\n\nFace à la hausse marquée des tarifs privés observée ces vingt dernières années, les coopératives funéraires citoyennes connaissent un essor remarquable au Québec et dans plusieurs provinces voisines. Administrées sans but lucratif par leurs propres membres, ces organisations proposent un accompagnement sobre, humain et digne à prix coûtant, avec une transparence tarifaire complète et sans jamais exercer de pression commerciale pour vendre des options superflues.",
      questionText: "Qu'est-ce qui attire les familles vers ces coopératives ?",
      options: [
        { id: "A", text: "Des tarifs justes et transparents sans pression commerciale." },
        { id: "B", text: "Des forfaits luxueux obligatoires." },
        { id: "C", text: "L'organisation d'événements touristiques." },
        { id: "D", text: "La privatisation des cimetières." }
      ],
      correct: "A",
      explanation: "Elles privilégient transparence tarifaire et écoute des familles."
    },
    {
      title: "Chronique - Architecture passive nordique",
      content: "Longtemps, construire une maison confortable dans les régions aux hivers rigoureux semblait exiger inévitablement des chaudières surpuissantes et une consommation massive de combustibles tout au long de l'année. Or, les pionniers de l'architecture passive démontrent aujourd'hui que la conception bioclimatique du bâtiment prime largement sur la puissance des appareils de chauffage.\n\nEn orientant généreusement les grandes baies vitrées triples vers le soleil d'hiver au sud, en supprimant les ponts thermiques grâce à une isolation continue épaisse et en renforçant rigoureusement l'étanchéité à l'air de l'enveloppe, les maisons passives nordiques conservent facilement une température intérieure stable de 20 degrés même lorsque le thermomètre extérieur descend à -25 °C, avec une facture énergétique quasi symbolique.",
      questionText: "Sur quels principes repose la maison passive ?",
      options: [
        { id: "A", text: "Capteurs solaires naturels et isolation thermique poussée." },
        { id: "B", text: "Chauffage permanent fenêtres ouvertes." },
        { id: "C", text: "Utilisation massive de radiateurs électriques anciens." },
        { id: "D", text: "Orientation exclusive des vitres vers le nord." }
      ],
      correct: "A",
      explanation: "Apports solaires optimisés et enveloppe étanche réduisent le besoin de chauffage."
    },
    {
      title: "Article - Musique en entreprise",
      content: "Avec la généralisation des bureaux décloisonnés dans les agences de communication, les entreprises technologiques ou les cabinets d'études, le bruit ambiant des conversations téléphoniques et des claviers devient souvent la première source de fatigue nerveuse signalée par les employés lors des enquêtes internes.\n\nPour préserver la concentration sur les tâches analytiques individuelles — comme la rédaction d'un rapport ou l'écriture de code informatique — de plus en plus de directions autorisent explicitement le port d'écouteurs à réduction de bruit pendant les heures de bureau. Les spécialistes du management soulignent toutefois une condition indispensable pour que cette pratique ne nuise pas à l'esprit d'équipe : définir collectivement des créneaux horaires clairs réservés à la coopération directe et aux échanges spontanés sans casque sur les oreilles.",
      questionText: "Quelle limite mentionne l'article sur les écouteurs au bureau ?",
      options: [
        { id: "A", text: "Préserver des moments d'échange direct au sein de l'équipe." },
        { id: "B", text: "Interdire toute communication entre collègues." },
        { id: "C", text: "Imposer la même musique à tout l'étage." },
        { id: "D", text: "Supprimer les salles de réunion." }
      ],
      correct: "A",
      explanation: "Il faut concilier isolement concentré et temps collaboratifs."
    }
  ],
  22: [
    {
      title: "Article - Pollinisateurs et bords de route",
      content: "Par souci de propreté visuelle, les services de voirie avaient pris l'habitude de tondre très court et à intervalles fréquents l'herbe des talus routiers, des ronds-points et des bas-côtés dès la fin du printemps. Si ce gazon ras rassurait certains riverains, il transformait des milliers d'hectares continus en véritables déserts stériles pour la petite faune locale.\n\nConvaincues par les biologistes, de nombreuses municipalités adoptent désormais la gestion différenciée : elles dégagent uniquement une étroite bande de sécurité près de la chaussée et retardent la tonte principale des talus jusqu'à la fin août. En quelques mois, trèfles, coquelicots et fleurs sauvages s'épanouissent à nouveau, formant de précieux corridors de nourriture et de refuge vitaux pour les abeilles sauvages et les papillons.",
      questionText: "Pourquoi retarder la tonte des bords de route ?",
      options: [
        { id: "A", text: "Pour offrir nourriture et refuge aux insectes pollinisateurs." },
        { id: "B", text: "Pour réduire la visibilité aux carrefours." },
        { id: "C", text: "Pour brûler l'herbe sèche en été." },
        { id: "D", text: "Pour empêcher les cyclistes de circuler." }
      ],
      correct: "A",
      explanation: "Les fleurs sauvages créent des corridors écologiques pour les abeilles."
    },
    {
      title: "Enquête - Ergonomie des transports",
      content: "Rendre un réseau de transport collectif véritablement inclusif ne se résume pas à installer des ascenseurs dans les stations de métro ou des rampes d'accès rétractables à l'entrée des autobus. Les associations d'usagers rappellent régulièrement que les handicaps invisibles, notamment auditifs ou cognitifs, compliquent tout autant l'orientation quotidienne dans les villes.\n\nDans les rames et les véhicules récemment rénovés, l'ergonomie franchit un cap décisif : au-delà des sièges prioritaires clairement signalés par un contraste de couleur, des écrans lumineux affichent en temps réel les prochains arrêts et les perturbations en parfaite synchronisation avec les annonces vocales. Grâce à cette double information simultanée, les voyageurs sourds ou malentendants circulent en toute autonomie sans craindre de manquer leur descente.",
      questionText: "À quoi vise l'affichage visuel synchronisé dans les bus ?",
      options: [
        { id: "A", text: "Garantir l'autonomie des usagers sourds ou malentendants." },
        { id: "B", text: "Diffuser des publicités sonores." },
        { id: "C", text: "Supprimer tous les chauffeurs." },
        { id: "D", text: "Augmenter le prix du ticket." }
      ],
      correct: "A",
      explanation: "Chacun reçoit l'information d'arrêt indépendamment de son audition."
    },
    {
      title: "Chronique - Compétences transversales",
      content: "Pendant des années, les programmes de formation professionnelle se sont concentrés presque exclusivement sur la maîtrise technique d'un logiciel précis, d'une procédure comptable ou d'une machine industrielle. Mais à l'heure où les outils numériques évoluent tous les deux ans et où les algorithmes prennent en charge une grande part des tâches répétitives simples, ce savoir purement procédural devient vite périssable.\n\nD'après les cabinets de recrutement interrogés cette année, les employeurs déplacent nettement leurs critères de sélection vers les compétences humaines dites « transversales ». Au-delà du diplôme initial, ils recherchent avant tout des candidats dotés d'un solide esprit critique face aux résultats automatisés, capables d'une communication claire avec des interlocuteurs variés et faisant preuve d'une grande adaptabilité au sein d'une équipe.",
      questionText: "Quelles qualités deviennent déterminantes pour les recruteurs ?",
      options: [
        { id: "A", text: "Esprit critique, clarté relationnelle et capacité d'adaptation." },
        { id: "B", text: "Exécution mécanique sans réflexion." },
        { id: "C", text: "Refus du travail collectif." },
        { id: "D", text: "Mémorisation passive d'annuaires." }
      ],
      correct: "A",
      explanation: "Les compétences humaines transversales complètent l'outil technique."
    },
    {
      title: "Article - Jardins de pluie urbains",
      content: "Sous l'effet combiné de l'imperméabilisation des trottoirs en béton et de la fréquence accrue des orages d'été très violents, les réseaux d'égouts souterrains des grandes villes atteignent rapidement leur capacité maximale. Lorsque trop d'eau ruisselle en quelques minutes sur l'asphalte, ces conduites débordent et inondent sous-sols et rivières voisines.\n\nPour soulager ces infrastructures sans entreprendre de coûteux chantiers souterrains, les urbanistes aménagent désormais des « jardins de pluie » le long des avenues. Creusés en légère cuvette et garnis de plantes résistantes adaptées aux sols humides comme secs, ces massifs captent directement les eaux de ruissellement, les retiennent temporairement et les filtrent lentement vers la nappe phréatique au lieu de saturer les égouts.",
      questionText: "Quel problème municipal résolvent les jardins de pluie ?",
      options: [
        { id: "A", text: "La saturation des réseaux d'égouts lors des fortes averses." },
        { id: "B", text: "Le manque d'asphalte sur les boulevards." },
        { id: "C", text: "L'absence d'éclairage public." },
        { id: "D", text: "La prolifération des parkings gratuits." }
      ],
      correct: "A",
      explanation: "Ils absorbent et filtrent les eaux pluviales en amont des égouts."
    },
    {
      title: "Témoignage - Apprentissage par les pairs",
      content: "Durant ma première année de licence, j'avais pris l'habitude de réviser seul à la bibliothèque en relisant passivement mes notes surlignées pendant des heures. J'avais l'impression de bien connaître mon cours, jusqu'au moment où les questions d'examen m'obligeaient à réorganiser ces notions autrement.\n\nTout a changé lorsque j'ai rejoint un petit groupe d'études animé par des étudiants de ma promotion. Dans nos séances hebdomadaires, chacun prépare un thème et doit l'expliquer avec ses propres mots à un camarade qui bloque sur un concept difficile. Cet exercice exigeant révèle immédiatement nos propres zones floues et nos approximations cachées, tout en ancrant durablement la maîtrise du programme bien mieux que la simple relecture silencieuse.",
      questionText: "Quel bénéfice tire l'étudiant lorsqu'il explique le cours à un pair ?",
      options: [
        { id: "A", text: "Repérer ses propres lacunes et consolider sa compréhension." },
        { id: "B", text: "Perdre son temps de révision personnelle." },
        { id: "C", text: "Éviter de lire le manuel officiel." },
        { id: "D", text: "Obtenir des points automatiques sans examen." }
      ],
      correct: "A",
      explanation: "Formuler clairement pour autrui oblige à maîtriser vraiment le sujet."
    }
  ],
  23: [
    {
      title: "Article - Circuits courts maritimes",
      content: "Assurer l'approvisionnement régulier en produits frais, matériaux de construction et denrées de base des petites communautés insulaires du golfe pose depuis longtemps un défi écologique et économique de taille. Jusqu'à présent, la plupart des liaisons marchandes reposaient sur de vieux cargos fonctionnant au fioul lourd très polluant ou sur des camions acheminés par traversiers.\n\nUn armateur régional vient toutefois de lancer un modèle novateur de cabotage propre : sa nouvelle flotte côtière à taille humaine associe une grande voilure rigide automatisée à une propulsion électrique d'appoint rechargeable au quai. Ces navires desservent désormais chaque semaine les îles du Saint-Laurent sans consommer une goutte de fioul lourd tout en garantissant le ravitaillement fiable des épiceries locales.",
      questionText: "Quel progrès représente cette flotte côtière ?",
      options: [
        { id: "A", text: "Un ravitaillement insulaire propre sans fioul lourd." },
        { id: "B", text: "L'arrêt du commerce vers les îles." },
        { id: "C", text: "La construction de ponts autoroutiers géants." },
        { id: "D", text: "L'usage accru du charbon maritime." }
      ],
      correct: "A",
      explanation: "La propulsion voile-électrique décarbone l'approvisionnement."
    },
    {
      title: "Enquête - Bibliothèques comme tiers-lieux",
      content: "À l'ère d'Internet et du livre téléchargeable en quelques secondes, certains observateurs prédisaient il y a vingt ans la fermeture rapide des bibliothèques municipales faute de visiteurs. Or, les statistiques de fréquentation montrent aujourd'hui une réalité tout à fait opposée dans la plupart des quartiers urbains comme ruraux.\n\nLoin de se limiter au seul prêt de romans ou d'ouvrages documentaires, les médiathèques modernes se sont profondément réinventées en véritables « tiers-lieux » civiques ouverts à tous sans obligation d'achat. Elles servent désormais tout autant de refuges gratuits climatisés durant les canicules d'été, d'ateliers d'entraide numérique pour les démarches en ligne, de salles d'étude silencieuses et d'espaces précieux de rencontre et de lien social intergénérationnel.",
      questionText: "Comment évolue le rôle social des médiathèques ?",
      options: [
        { id: "A", text: "Elles deviennent des lieux d'accueil civique aux multiples usages." },
        { id: "B", text: "Elles interdisent l'accès à quiconque n'emprunte pas de roman." },
        { id: "C", text: "Elles facturent l'entrée à l'heure." },
        { id: "D", text: "Elles ferment leurs portes en été." }
      ],
      correct: "A",
      explanation: "Elles conjuguent culture, entraide numérique et accueil gratuit."
    },
    {
      title: "Chronique - Transparence salariale",
      content: "Dans de nombreux secteurs professionnels, la question de la rémunération reste longtemps entourée de flou lors des processus de recrutement, les offres d'emploi se contentant souvent de formules vagues telles que « salaire compétitif selon expérience ». Les candidats découvrent ainsi parfois au bout de trois entretiens que l'enveloppe budgétaire prévue ne correspond pas à leurs attentes.\n\nUn nombre croissant de législations et d'entreprises opte désormais pour une pratique beaucoup plus directe : afficher clairement la fourchette de rémunération dès la publication de l'annonce. Selon les observateurs du marché du travail, cette transparence économise un temps précieux aux recruteurs comme aux postulants et contribue mécaniquement à réduire les écarts salariaux injustifiés à l'embauche, notamment entre femmes et hommes à poste équivalent.",
      questionText: "Quel double effet produit l'affichage du salaire dans les annonces ?",
      options: [
        { id: "A", text: "Gain d'efficacité et plus grande équité salariale." },
        { id: "B", text: "Baisse générale des salaires." },
        { id: "C", text: "Allongement inutile des entretiens." },
        { id: "D", text: "Dissimulation des conditions d'emploi." }
      ],
      correct: "A",
      explanation: "Clarté mutuelle et réduction des discriminations salariales."
    },
    {
      title: "Article - Réemploi des matériaux de chantier",
      content: "Le secteur du bâtiment produit à lui seul près de la moitié des déchets solides dans de nombreux pays industrialisés. Trop souvent encore, lorsqu'un édifice obsolète doit céder la place à un projet neuf, les pelleteuses réduisent tout en gravats indifférenciés en quelques jours, envoyant vers les sites d'enfouissement des équipements pourtant en parfait état.\n\nPour rompre avec cette logique de destruction brute, une jeune coopérative d'architecture intervient désormais trois semaines avant les travaux de gros œuvre. Avant de démolir un ancien immeuble de bureaux, son équipe spécialisée démonte soigneusement les portes en chêne massif, les radiateurs en fonte, les luminaires et les dalles de moquette modulaires afin de les nettoyer, de les inventorier et de les réinstaller sur des chantiers voisins.",
      questionText: "Quelle pratique met en œuvre cette équipe avant démolition ?",
      options: [
        { id: "A", text: "La déconstruction sélective pour réemployer des éléments intacts." },
        { id: "B", text: "Le broyage immédiat de tout le bâtiment." },
        { id: "C", text: "L'enfouissement des portes en chêne." },
        { id: "D", text: "L'abandon des terrains en friche." }
      ],
      correct: "A",
      explanation: "Elle récupère les matériaux réutilisables avant le gros œuvre."
    },
    {
      title: "Débat - Numérisation des services publics",
      content: "Au cours de la dernière décennie, la quasi-totalité des administrations publiques a transféré vers des portails en ligne le renouvellement des papiers d'identité, les déclarations fiscales, les demandes d'allocations et la prise de rendez-vous médicaux. Pour une grande partie de la population équipée et à l'aise avec l'informatique, cette évolution apporte un gain de rapidité indéniable à toute heure du jour.\n\nToutefois, plusieurs associations de défense des citoyens rappellent les effets d'exclusion silencieux d'un passage brutal au « tout-numérique ». Si la dématérialisation accélère de nombreuses démarches courantes, le maintien de guichets physiques avec un accueil humain bienveillant reste absolument vital pour les personnes âgées, les citoyens en situation de handicap ou les foyers dépourvus d'équipement informatique fiable.",
      questionText: "Quelle exigence défend l'article face au 'tout-numérique' ?",
      options: [
        { id: "A", text: "Conserver un accueil humain accessible à tous les usagers." },
        { id: "B", text: "Supprimer tous les formulaires en ligne." },
        { id: "C", text: "Exiger un ordinateur dernier cri pour payer ses impôts." },
        { id: "D", text: "Fermer définitivement les mairies." }
      ],
      correct: "A",
      explanation: "L'accompagnement en personne évite l'exclusion administrative."
    }
  ],
  24: [
    {
      title: "Article - Santé mentale des étudiants",
      content: "Entre l'éloignement familial, la pression financière liée au loyer, l'isolement dans une grande ville inconnue et la crainte de l'échec aux examens, la transition vers les études supérieures fragilise l'équilibre psychologique de nombreux jeunes adultes. Pourtant, malgré l'existence de services gratuits sur les campus, beaucoup attendent d'être en situation d'épuisement avancé avant de pousser la porte d'un cabinet de consultation.\n\nPour agir plus tôt en prévention, plusieurs universités canadiennes déploient des équipes d'étudiants « pairs aidants » formés à l'écoute active et à l'orientation. Pouvoir se confier simplement autour d'un café à un autre étudiant qui traverse les mêmes réalités permet souvent de lever la barrière de la honte ou de la peur avant d'oser consulter un psychologue professionnel.",
      questionText: "Quel rôle intermédiaire jouent les pairs aidants sur les campus ?",
      options: [
        { id: "A", text: "Offrir une première écoute accessible qui facilite le recours aux soins." },
        { id: "B", text: "Prescrire des médicaments psychiatriques lourds." },
        { id: "C", text: "Noter les examens finaux." },
        { id: "D", text: "Remplacer les médecins urgentistes." }
      ],
      correct: "A",
      explanation: "La proximité étudiante libère la parole et oriente vers l'aide."
    },
    {
      title: "Enquête - Produits en vrac",
      content: "Apparues d'abord dans quelques quartiers engagés, les épiceries zéro déchet séduisent aujourd'hui une clientèle beaucoup plus large, attirée par la réduction visible des cartons et plastiques jetés chaque semaine dans la poubelle domestique. Mais une enquête récente menée auprès de clients réguliers révèle un autre avantage économique et culinaire moins souvent cité.\n\nGrâce au principe du vrac pesé à la demande dans des bocaux ou des sacs en tissu réutilisables, chacun peut acheter exactement les 150 grammes de farine spéciale, les trois cuillerées d'épices ou la poignée de lentilles nécessaires pour cuisiner une recette précise, sans être forcé de stocker des paquets entiers qui finissent souvent oubliés et périmés au fond du placard.",
      questionText: "Quel avantage pratique du vrac dépasse la seule baisse des emballages ?",
      options: [
        { id: "A", text: "Ajuster exactement les quantités achetées pour limiter le gaspillage." },
        { id: "B", text: "Acheter obligatoirement des sacs de 25 kilos." },
        { id: "C", text: "Payer plus cher pour des boîtes en plastique." },
        { id: "D", text: "Éviter toute pesée en magasin." }
      ],
      correct: "A",
      explanation: "Acheter la juste dose évite les surplus gaspillés."
    },
    {
      title: "Chronique - Bruit sous-marin et cétacés",
      content: "Lorsque l'on évoque les menaces qui pèsent sur les grands mammifères marins, on pense aussitôt aux filets de pêche abandonnés, aux marées noires ou à la pollution plastique visible sur les plages. Pourtant, les biologistes marins s'inquiètent tout autant d'une pollution invisible mais omniprésente sous la surface : le vacarme permanent généré par les hélices et les moteurs du transport maritime mondial.\n\nDans le golfe du Saint-Laurent, où passent à la fois d'immenses porte-conteneurs et des espèces menacées comme le rorqual bleu ou le béluga, une mesure simple a démontré une efficacité remarquable. Ralentir de seulement quelques nœuds la vitesse des navires marchands dans les couloirs sensibles diminue drastiquement l'intensité sonore sous-marine qui perturbe la communication et l'orientation acoustique des baleines.",
      questionText: "Comment la réduction de vitesse protège-t-elle les baleines ?",
      options: [
        { id: "A", text: "Elle atténue le bruit des moteurs et améliore leur orientation." },
        { id: "B", text: "Elle attire les navires vers les plages." },
        { id: "C", text: "Elle multiplie les collisions maritimes." },
        { id: "D", text: "Elle refroidit la surface océanique." }
      ],
      correct: "A",
      explanation: "Moins de vitesse signifie moins de nuisances acoustiques sous-marines."
    },
    {
      title: "Article - Valorisation des savoirs manuels",
      content: "Pendant longtemps, les systèmes scolaires secondaires ont entretenu une séparation rigide, voire une hiérarchie implicite, entre les filières générales tournées vers les exercices abstraits et les voies professionnelles réservées trop souvent par défaut aux élèves jugés en difficulté théorique. Cette division a laissé de nombreux bacheliers diplômés sans aucune aisance pratique face aux objets du quotidien.\n\nPour dépasser ce clivage stérile, plusieurs lycées généraux intègrent désormais dans l'emploi du temps hebdomadaire des ateliers pratiques de menuiserie, de réparation électronique ou de jardinage écologique. En apprenant à concevoir, tracer, assembler et corriger une réalisation concrète, les élèves découvrent que l'intelligence de la main nourrit directement la rigueur scientifique et la réflexion théorique.",
      questionText: "Que cherchent à dépasser ces ateliers pratiques au lycée ?",
      options: [
        { id: "A", text: "La hiérarchie artificielle entre intellect et travail manuel." },
        { id: "B", text: "L'enseignement de la lecture et des mathématiques." },
        { id: "C", text: "La sécurité dans les ateliers." },
        { id: "D", text: "Les sorties scolaires." }
      ],
      correct: "A",
      explanation: "Ils revalorisent l'intelligence pratique au sein du parcours scolaire."
    },
    {
      title: "Reportage écrit - Maisons de naissance",
      content: "Si la sécurité technique des grands blocs obstétricaux hospitaliers demeure irremplaçable pour encadrer les accouchements présentant des risques médicaux particuliers, de nombreux futurs parents dont la grossesse se déroule tout à fait normalement souhaitent vivre cette étape dans une atmosphère plus calme, intime et personnalisée que les couloirs agités d'un grand centre hospitalier.\n\nImplantées à proximité immédiate des hôpitaux par mesure de prudence, les maisons de naissance répondent précisément à cette attente croissante. Entièrement animées par des équipes de sages-femmes qualifiées, elles offrent un suivi global et continu — des premières consultations prénatales jusqu'aux visites à domicile après l'accouchement — aux grossesses sans complication, dans un cadre chaleureux et rassurant où chaque couple se sent pleinement écouté.",
      questionText: "Quelle approche caractérise les maisons de naissance ?",
      options: [
        { id: "A", text: "Un accompagnement global humain pour des grossesses à bas risque." },
        { id: "B", text: "La chirurgie lourde sans rendez-vous." },
        { id: "C", text: "L'absence totale de suivi professionnel." },
        { id: "D", text: "L'exclusion des partenaires." }
      ],
      correct: "A",
      explanation: "Elles misent sur un suivi attentif et physiologique."
    }
  ],
  25: [
    {
      title: "Analyse - Paradoxe de Jevons et sobriété",
      content: "Dès qu'une innovation industrielle permet de produire autant d'éclairage, de chaleur ou de transport en consommant deux fois moins de carburant ou d'électricité, la réaction spontanée consiste à saluer un progrès écologique immédiat et proportionnel. Sur le papier, diviser par deux la consommation unitaire d'un équipement semble garantir une baisse mécanique de 50 % de l'empreinte environnementale globale.\n\nPourtant, l'histoire économique documente depuis le XIXe siècle un mécanisme contre-intuitif baptisé « effet rebond » ou paradoxe de Jevons. Lorsqu'un moteur devient nettement plus économe et donc moins coûteux à faire rouler au kilomètre, les ménages et les entreprises ont tendance à l'utiliser davantage, à parcourir de plus longues distances ou à s'équiper de véhicules plus lourds. Ce surcroît d'usage finit souvent par annuler une part considérable des économies d'énergie initialement espérées par les ingénieurs.\n\nLes analystes de la transition en tirent un enseignement majeur : l'efficacité technique des machines ne saurait suffire à elle seule pour réduire durablement les émissions polluantes. Elle doit impérativement s'accompagner d'une réflexion collective sur les besoins réels et sur une sobriété volontaire des usages quotidiens.",
      questionText: "Qu'illustre le phénomène appelé 'effet rebond' ?",
      options: [
        { id: "A", text: "Les gains d'efficacité incitent parfois à consommer davantage." },
        { id: "B", text: "Des moteurs plus efficaces provoquent l'arrêt total des véhicules." },
        { id: "C", text: "Les véhicules anciens consomment moins que les récents." },
        { id: "D", text: "La sobriété empêche tout progrès technologique." }
      ],
      correct: "A",
      explanation: "Un usage accru compense partiellement l'amélioration technique."
    },
    {
      title: "Éditorial - Langage et nuance publique",
      content: "Il suffit d'ouvrir un fil d'actualité en ligne durant quelques minutes pour mesurer à quel point les règles implicites de la discussion publique se sont durcies au fil des dernières années. Conçus pour récompenser l'indignation instantanée et les formules percutantes de moins de trente secondes, les algorithmes des plateformes numériques privilégient presque systématiquement l'invective brève au détriment de l'exposé méthodique des faits.\n\nÀ l'ère de ces formats ultra-courts, la tentation grandit de réduire chaque controverse économique, sanitaire ou écologique complexe à deux camps caricaturaux et irréconciliables. Celui qui hésite, qui reconnaît la part de vérité dans l'argument adverse ou qui souligne les contraintes budgétaires d'une mesure se voit aussitôt accusé de faiblesse ou de duplicité.\n\nOr, cette polarisation binaire étouffe la délibération patiente sans laquelle nulle politique publique équilibrée ne peut mûrir durablement. Défendre le droit au doute informé et à la nuance lexicale ne relève pas d'une coquetterie académique : c'est la condition même d'une démocratie adulte capable de résoudre des problèmes complexes.",
      questionText: "Quel danger politique pointe cet éditorial ?",
      options: [
        { id: "A", text: "La polarisation binaire qui chasse la nuance du débat." },
        { id: "B", text: "La longueur excessive des débats parlementaires." },
        { id: "C", text: "L'absence de réseaux sociaux dans le monde." },
        { id: "D", text: "L'excès d'accord unanime entre citoyens." }
      ],
      correct: "A",
      explanation: "La brièveté des échanges favorise les slogans au détriment de l'analyse."
    },
    {
      title: "Article - Souveraineté semencière",
      content: "Au cours du XXe siècle, la modernisation rapide de l'agriculture mondiale s'est accompagnée d'une standardisation spectaculaire des variétés cultivées dans nos champs et nos vergers. Attirés par des rendements élevés à court terme et des calibres réguliers adaptés à la grande distribution, de nombreux producteurs ont progressivement délaissé les variétés anciennes au profit de quelques lignées hybrides commerciales identiques d'un continent à l'autre.\n\nCe rétrécissement brutal du patrimoine génétique végétal révèle aujourd'hui ses limites face à l'accélération des aléas climatiques : une sécheresse prolongée, un gel tardif ou l'apparition d'un nouveau champignon suffisent parfois à décimer d'un coup des milliers d'hectares génétiquement uniformes.\n\nC'est pourquoi de nombreux réseaux agronomiques s'emploient désormais à reconstituer et protéger des banques vivantes de semences paysannes adaptées aux sols et aux microclimats locaux. Sélectionnées génération après génération sur le terrain, ces variétés rustiques et diversifiées offrent aux agriculteurs une résilience précieuse et garantissent à long terme la souveraineté alimentaire des territoires.",
      questionText: "Pourquoi protéger les semences paysannes diversifiées ?",
      options: [
        { id: "A", text: "Pour renforcer la résilience des cultures face aux aléas climatiques." },
        { id: "B", text: "Pour cultiver une seule variété mondiale identique." },
        { id: "C", text: "Pour interdire toute agriculture locale." },
        { id: "D", text: "Pour rendre les récoltes plus fragiles." }
      ],
      correct: "A",
      explanation: "La biodiversité cultivée protège contre maladies et sécheresses."
    },
    {
      title: "Étude - Impact architectural sur le lien social",
      content: "Lorsqu'on s'interroge sur l'isolement croissant des citadins dans les grandes métropoles, on évoque volontiers le rythme effréné du travail, l'individualisme moderne ou l'omniprésence des écrans domestiques. Pourtant, une récente étude menée conjointement par des sociologues urbains et des architectes invite à regarder de beaucoup plus près le dessin concret des bâtiments dans lesquels nous habitons chaque jour.\n\nEn comparant la vie quotidienne de quarante ensembles résidentiels de taille comparable, les chercheurs ont constaté un écart frappant entre deux modèles de construction. Les immeubles dotés de paliers généreux et lumineux, de cours intérieures partagées, d'un local à vélos accessible et de buanderies communes enregistrent un taux d'entraide et de connaissance mutuelle entre voisins nettement supérieur aux barres d'habitation conçues sans espaces intermédiaires, où l'on file directement du garage souterrain à sa porte fermée.\n\nCes lieux de croisement informel, où l'on échange deux mots sans avoir besoin de fixer un rendez-vous formel, jouent un rôle décisif pour tisser la confiance de voisinage et briser la solitude urbaine.",
      questionText: "Que démontre cette étude d'architecture ?",
      options: [
        { id: "A", text: "La conception des espaces communs favorise les interactions quotidiennes." },
        { id: "B", text: "Les habitants préfèrent ne jamais rencontrer leurs voisins." },
        { id: "C", text: "Supprimer les cours améliore la solidarité." },
        { id: "D", text: "Le bâti n'a aucune influence sur la vie sociale." }
      ],
      correct: "A",
      explanation: "Les lieux de rencontre informels nourrissent le voisinage."
    },
    {
      title: "Chronique - Valeur du patrimoine immatériel",
      content: "Pendant longtemps, la protection du patrimoine s'est concentrée presque exclusivement sur la pierre, les façades monumentales et les objets précieux exposés derrière des vitrines climatisées. Si cette conservation matérielle demeure indispensable pour préserver la trace physique du passé, elle risque parfois de donner l'illusion trompeuse qu'une culture se résume à ses vestiges immobiles.\n\nOr, qu'il s'agisse de l'assemblage traditionnel des canots d'écorce, de la taille de pierre sèche ou de la polyphonie vocale transmise sans partition écrite, sauvegarder un savoir-faire vivant obéit à une tout autre logique. Filmer un dernier maître artisan avant sa retraite ou classer ses outils dans un répertoire officiel ne suffit pas si personne ne reprend concrètement le geste après lui.\n\nComme le souligne cette chronique culturelle, préserver durablement le patrimoine immatériel ne consiste pas à le figer avec nostalgie dans un musée, mais à créer les conditions économiques et pédagogiques permettant à de jeunes apprentis de s'approprier ces techniques exigeantes, de les pratiquer et même de les réinventer pour leur époque.",
      questionText: "Comment préserver durablement un patrimoine vivant selon l'auteur ?",
      options: [
        { id: "A", text: "Par sa transmission active et créative aux nouvelles générations." },
        { id: "B", text: "En enfermant les objets sous vitrine sans explication." },
        { id: "C", text: "En interdisant toute évolution moderne." },
        { id: "D", text: "En remplaçant les artisans par des films." }
      ],
      correct: "A",
      explanation: "La tradition survit lorsqu'elle est pratiquée et transmise."
    }
  ],
  26: [
    {
      title: "Analyse - Gouvernance des données urbaines",
      content: "Séduites par la promesse de la « ville intelligente », de nombreuses municipalités modernisent leurs réseaux de feux tricolores, leurs compteurs d'eau, leurs parcs de stationnement et leurs flottes d'autobus en y déployant des milliers de capteurs connectés. Ces outils promettent en principe une gestion plus fluide des embouteillages, des économies d'énergie et une maintenance préventive plus efficace.\n\nToutefois, l'auteur de cette analyse attire l'attention des élus locaux sur un piège juridique et financier souvent sous-estimé au moment de signer les contrats d'équipement. Lorsqu'une collectivité confie l'installation et l'exploitation technique de ces infrastructures à un grand prestataire technologique privé, celui-ci conserve fréquemment le contrôle exclusif des logiciels et des bases d'informations produites en temps réel sur la voie publique.\n\nSans clause contractuelle exigeant explicitement la pleine propriété publique, l'ouverture des formats et le libre accès aux données brutes recueillies, la ville risque de perdre sa souveraineté sur ses propres flux d'informations. Elle deviendrait alors captive d'un fournisseur unique le jour où elle voudrait changer de partenaire ou bâtir de nouveaux services publics.",
      questionText: "Quel risque politique veut prévenir l'auteur ?",
      options: [
        { id: "A", text: "La perte de souveraineté d'une ville sur ses propres flux d'informations." },
        { id: "B", text: "La gratuité excessive des feux de circulation." },
        { id: "C", text: "L'augmentation du nombre de piétons." },
        { id: "D", text: "La suppression de tous les feux tricolores." }
      ],
      correct: "A",
      explanation: "La collectivité doit rester maîtresse des données d'intérêt général."
    },
    {
      title: "Tribune - Reconnaissance du travail invisible",
      content: "Chaque jour, dans nos statistiques officielles comme dans les commentaires économiques des journaux télévisés, la santé d'un pays se résume presque exclusivement à la courbe de son produit intérieur brut, c'est-à-dire à la somme des biens et des services échangés contre de l'argent sur un marché formel. Tout ce qui donne lieu à une facture entre ainsi dans la richesse nationale reconnue.\n\nPourtant, cette comptabilité étroite laisse dans l'ombre une part colossale de l'activité humaine sans laquelle l'économie marchande s'effondrerait en quelques jours. La préparation quotidienne des repas familiaux, l'éducation des jeunes enfants, l'entretien des foyers et surtout l'accompagnement attentif de millions de proches âgés ou malades représentent un pilier économique et social majeur.\n\nParce qu'il s'exerce gratuitement au sein de la sphère privée ou associative, ce travail de soin demeure invisible aux yeux des indicateurs classiques tels que le PIB. Cette tribune plaide ainsi pour l'élaboration de nouveaux outils statistiques capables d'évaluer à sa juste valeur cette solidarité essentielle et d'orienter en conséquence les politiques de soutien aux aidants.",
      questionText: "Que reproche la tribune aux indicateurs économiques habituels ?",
      options: [
        { id: "A", text: "D'ignorer la valeur sociale et économique du soin non rémunéré." },
        { id: "B", text: "De surestimer l'importance des tâches familiales." },
        { id: "C", text: "De ne mesurer que le travail bénévole." },
        { id: "D", text: "D'interdire l'aide aux personnes âgées." }
      ],
      correct: "A",
      explanation: "Le PIB passe sous silence le travail d'entraide familiale."
    },
    {
      title: "Article - Réensauvagement de rivières canalisées",
      content: "Pendant plus d'un siècle, l'aménagement hydraulique dominant a consisté à dompter les rivières rurales et périurbaines à grands renforts de pelleteuses : on a rectifié leurs courbes, creusé leur lit en ligne droite et renforcé leurs berges avec du béton ou des enrochements pour gagner des terres constructibles et évacuer l'eau le plus rapidement possible hors des zones agricoles.\n\nOr, les épisodes récents de pluies diluviennes montrent que cette stratégie produit l'effet exactement inverse de la sécurité recherchée. Enfermée dans un véritable canal rectiligne sans obstacle ni zone d'expansion, l'eau accélère brutalement comme dans un toboggan et frappe de plein fouet, avec une violence torrentielle décuplée, les quartiers urbains situés plus loin en aval.\n\nPrenant le contre-pied de ces anciens travaux, des ingénieurs hydrologues et des écologues entreprennent aujourd'hui de « réensauvager » ces cours d'eau en leur redonnant leurs méandres naturels, leurs bancs de graviers et leurs prairies inondables. Ces sinuosités dissipent l'énergie du courant, ralentissent nettement l'avancée des crues et réduisent ainsi les risques d'inondation catastrophique dans les villes situées en aval.",
      questionText: "Quel résultat hydraulique produit la restauration des méandres ?",
      options: [
        { id: "A", text: "Freiner l'écoulement torrentiel et réduire les inondations en aval." },
        { id: "B", text: "Accélérer brutalement les vagues vers les centres-villes." },
        { id: "C", text: "Assécher totalement la rivière." },
        { id: "D", text: "Augmenter le volume de béton dans les cours d'eau." }
      ],
      correct: "A",
      explanation: "Les courbes naturelles dissipent l'énergie de l'eau."
    },
    {
      title: "Essai - Pédagogie de l'oralité",
      content: "Dans la tradition scolaire francophone, la hiérarchie des compétences place depuis longtemps l'écrit tout en haut de la pyramide évaluative : dissertation, rédaction, dictée et synthèse écrite concentrent l'essentiel des examens sélectifs, tandis que la prise de parole en classe se réduit souvent à de brèves réponses factuelles destinées à vérifier que la leçon a été apprise.\n\nPourtant, dans la vie professionnelle, associative ou citoyenne, c'est d'abord par la parole vive que se construisent les projets collectifs et que se dénouent les désaccords. Trop d'élèves brillants à l'écrit quittent encore le lycée avec une réelle appréhension dès qu'il s'agit de défendre une idée devant un auditoire ou d'animer une discussion contradictoire.\n\nL'auteur de cet essai défend donc une réhabilitation ambitieuse de la pédagogie de l'oralité dès le plus jeune âge. Apprendre méthodiquement à structurer une argumentation posée à l'oral, à écouter sincèrement l'objection d'autrui sans l'interrompre et à savoir nuancer sa propre position constitue une compétence civique aussi fondamentale que la maîtrise de l'orthographe pour faire vivre le débat démocratique.",
      questionText: "Quelle place revendique l'auteur pour l'expression orale à l'école ?",
      options: [
        { id: "A", text: "Un apprentissage à part entière essentiel à la vie démocratique." },
        { id: "B", text: "Un simple divertissement sans importance face à la dictée." },
        { id: "C", text: "Une activité réservée aux élèves de théâtre." },
        { id: "D", text: "Un moyen d'empêcher tout désaccord en classe." }
      ],
      correct: "A",
      explanation: "L'argumentation orale forme des citoyens aptes au débat."
    },
    {
      title: "Article - Pénurie d'artisans d'art",
      content: "Des cathédrales gothiques aux théâtres du XIXe siècle en passant par les hôtels de ville anciens, la conservation du patrimoine bâti exige bien plus que des financements publics ou des plans d'architectes. Au pied des échafaudages, ce sont des mains expertes — tailleurs de pierre, maîtres vitraillistes, doreurs sur bois, couvreurs ardoisiers et facteurs d'orgues — qui assurent la survie matérielle des édifices historiques.\n\nAujourd'hui, les responsables des monuments tirent pourtant la sonnette d'alarme face à un déséquilibre générationnel inquiétant. Alors que de nombreux maîtres d'art approchent de l'âge de la retraite, les ateliers peinent cruellement à recruter une relève suffisante. Contrairement aux filières technologiques promettant un emploi rapide, ces métiers d'exception exigent souvent cinq à huit années d'apprentissage patient auprès d'un compagnon avant d'acquérir la sûreté du geste.\n\nFaute de reconnaissance salariale et de parcours de formation suffisamment soutenus durant ces longues années d'initiation, ce déficit de vocations menace directement notre capacité collective à restaurer fidèlement les monuments historiques au cours des prochaines décennies.",
      questionText: "Qu'est-ce qui menace l'entretien futur des monuments historiques ?",
      options: [
        { id: "A", text: "La relève insuffisante dans les métiers rares demandant une longue formation." },
        { id: "B", text: "Le manque complet de bâtiments anciens dans le pays." },
        { id: "C", text: "L'excès de candidats voulant être tailleurs de pierre." },
        { id: "D", text: "La disparition de la pierre comme matériau." }
      ],
      correct: "A",
      explanation: "Les longues formations découragent la transmission de ces métiers."
    }
  ],
  27: [
    {
      title: "Analyse - Psychologie des prix ronds et transparence",
      content: "Depuis des décennies, les manuels de vente au détail enseignent l'art subtil du prix psychologique : afficher un article à 9,99 dollars plutôt qu'à 10 dollars repose sur un biais cognitif bien documenté, le cerveau retenant d'abord le chiffre de gauche pour donner l'illusion d'une bonne affaire. À cette astuce s'ajoute souvent l'affichage des montants hors taxes ou l'ajout de frais de service découverts seulement au moment de régler à la caisse.\n\nOr, une analyse récente du secteur commercial relève un revirement notable chez plusieurs enseignes de proximité et boutiques en ligne qui font désormais le pari inverse de la clarté radicale. Ces commerçants affichent en gros caractères des prix ronds, nets et toutes taxes comprises directement sur le rayon ou la fiche produit.\n\nLoin de nuire à leurs ventes, cette transparence tarifaire immédiate répond à une lassitude profonde des consommateurs face aux mauvaises surprises de fin de panier. En éliminant l'impression de manipulation, les marques instaurent un climat de respect qui rassure l'acheteur dès le premier regard et consolide durablement sa fidélité.",
      questionText: "Quel changement marketing observe cet article ?",
      options: [
        { id: "A", text: "Le choix d'une clarté tarifaire directe pour fidéliser la confiance." },
        { id: "B", text: "La suppression de toute étiquette de prix." },
        { id: "C", text: "L'ajout de frais cachés à la caisse." },
        { id: "D", text: "La vente exclusive par enchères." }
      ],
      correct: "A",
      explanation: "La transparence immédiate rassure et fidélise les clients."
    },
    {
      title: "Tribune - Temps long de la justice",
      content: "À chaque affaire judiciaire retentissante relayée heure par heure sur les chaînes d'information en continu et commentée avec véhémence sur les réseaux sociaux, la même impatience revient dans l'opinion : les délais de la justice paraissent insupportablement lents face à l'émotion brûlante de l'actualité. Sous cette pression immédiate, certains commentateurs réclament des procédures accélérées et des sanctions exemplaires rendues dans les jours qui suivent.\n\nDans cette tribune, un magistrat rappelle pourtant pourquoi la précipitation reste la pire ennemie d'une justice équitable. Établir la vérité matérielle d'un dossier, entendre contradictoirement les témoins, vérifier la fiabilité d'une expertise technique et garantir pleinement les droits de la défense exigent nécessairement du recul et de la méthode.\n\nCéder au rythme nerveux du tribunal médiatique en expédiant les verdicts sous le coup de l'indignation collective menacerait cette instruction minutieuse qui protège à la fois l'innocent accusé à tort contre une erreur irréparable et la société tout entière contre l'arbitraire.",
      questionText: "Que défend cette tribune judiciaire ?",
      options: [
        { id: "A", text: "La lenteur méthodique nécessaire à une justice équitable." },
        { id: "B", text: "Des jugements instantanés sur les réseaux sociaux." },
        { id: "C", text: "La suppression des avocats de la défense." },
        { id: "D", text: "Le contrôle des tribunaux par les médias." }
      ],
      correct: "A",
      explanation: "La prudence d'instruction garantit les droits contre l'émotion hâtive."
    },
    {
      title: "Article - Corridors de fraîcheur estivaux",
      content: "Lors des vagues de chaleur intenses qui frappent désormais régulièrement les villes nord-américaines et européennes en été, la température ressentie sur un large boulevard minéral peut dépasser de sept à dix degrés celle mesurée sous le couvert d'un bois voisin. Le béton et l'asphalte accumulent le rayonnement solaire tout l'après-midi et le restituent tard dans la nuit, rendant certains déplacements à pied particulièrement éprouvants.\n\nPour protéger les habitants sans se contenter d'installer quelques arbres isolés dans des parcs fermés, plusieurs municipalités conçoivent aujourd'hui de véritables « corridors de fraîcheur » continus. L'objectif consiste à planter des alignements d'arbres à large feuillage le long des parcours piétons les plus fréquentés reliant les logements aux arrêts de transport en commun, aux cliniques et aux épiceries.\n\nGrâce à l'ombre portée continue et à l'évapotranspiration naturelle du feuillage, ces couloirs verts assurent un véritable rôle sanitaire préventif : ils permettent aux personnes âgées, aux jeunes enfants et aux citoyens fragiles de continuer à sortir à l'abri du soleil brûlant durant les canicules.",
      questionText: "Quel est le rôle sanitaire de ces alignements d'arbres ?",
      options: [
        { id: "A", text: "Permettre aux publics fragiles de marcher à l'ombre durant les canicules." },
        { id: "B", text: "Bloquer le passage des piétons sur les trottoirs." },
        { id: "C", text: "Accroître la chaleur réfléchie par le bitume." },
        { id: "D", text: "Remplacer les ambulances." }
      ],
      correct: "A",
      explanation: "La continuité d'ombre protège les déplacements par forte chaleur."
    },
    {
      title: "Étude - Impact des bibliothèques scolaires",
      content: "Lorsqu'une école primaire ou secondaire cherche à réduire son budget de fonctionnement, la bibliothèque de l'établissement figure parfois parmi les premiers postes exposés aux coupes discrètes : on remplace le personnel spécialisé par de simples bénévoles quelques heures par semaine ou l'on renonce à renouveler le fonds de livres en supposant que les élèves trouvent tout sur Internet.\n\nUne étude longitudinale publiée par des chercheurs en sciences de l'éducation met pourtant sévèrement en garde contre cette économie à courte vue. En suivant durant six ans plusieurs dizaines d'établissements comparables, l'équipe a établi que les écoles équipées d'une bibliothèque riche, ouverte toute la journée et animée par un professeur documentaliste qualifié affichent une réduction significative des écarts de maîtrise de la lecture.\n\nAlors que les enfants issus de foyers favorisés disposent déjà de nombreux livres à la maison, l'accompagnement attentif d'un professionnel capable de conseiller le bon roman au bon moment joue un rôle décisif d'équité sociale en ouvrant le goût de lire aux élèves des milieux plus modestes.",
      questionText: "Quel rôle d'équité sociale joue le documentaliste scolaire ?",
      options: [
        { id: "A", text: "Il réduit les inégalités d'accès au livre et à la lecture." },
        { id: "B", text: "Il réserve les livres aux meilleurs élèves." },
        { id: "C", text: "Il augmente les écarts scolaires." },
        { id: "D", text: "Il supprime la lecture à voix haute." }
      ],
      correct: "A",
      explanation: "L'accès accompagné à des ouvrages variés compense les inégalités."
    },
    {
      title: "Chronique - Métiers émergents de l'adaptation climatique",
      content: "Lorsque l'on aborde les conséquences économiques de la transition écologique, le débat public oscille souvent entre la crainte de voir disparaître certains secteurs industriels traditionnels et les promesses parfois abstraites d'une croissance verte lointaine. Pourtant, à l'échelle concrète des municipalités, des chantiers et des entreprises, une mutation silencieuse de l'emploi est déjà bien visible.\n\nFace à la multiplication des inondations, des îlots de chaleur urbains et des tensions sur l'eau potable, de nouvelles professions spécialisées émergent rapidement sur le marché du travail. Du diagnostiqueur de performance hydrique chargé de repérer les fuites dans les bâtiments publics au conseiller en renaturation urbaine ou au coordinateur de résilience territoriale, ces experts accompagnent pas à pas l'adaptation matérielle des villes.\n\nLoin d'être un phénomène marginal, l'essor de ces qualifications inédites oblige déjà les universités et les instituts techniques à créer de nouveaux diplômes afin de former des professionnels capables de répondre à ces besoins concrets et durables.",
      questionText: "Que montre l'émergence de ces nouveaux métiers ?",
      options: [
        { id: "A", text: "La transition écologique génère des compétences professionnelles inédites." },
        { id: "B", text: "La transition détruit tous les emplois sans en créer." },
        { id: "C", text: "Ces métiers existent sans aucune formation technique." },
        { id: "D", text: "Seules les industries pétrolières recrutent." }
      ],
      correct: "A",
      explanation: "L'adaptation locale requiert de nouvelles expertises spécialisées."
    }
  ],
  28: [
    {
      title: "Article - Éthique de la conservation muséale",
      content: "Aux yeux du grand public, le travail d'un restaurateur d'œuvres d'art évoque parfois l'image d'un peintre habile chargé de redonner à une toile ancienne l'éclat neuf qu'elle avait au sortir de l'atelier de son créateur. Longtemps au XIXe siècle, cette approche interventionniste n'hésitait d'ailleurs pas à repeindre largement les ciels abîmés ou à vernir lourdement les tableaux au goût du jour.\n\nAujourd'hui, la déontologie internationale de la conservation muséale obéit à des principes scientifiques et moraux infiniment plus stricts. Avant toute intervention sur un tableau du XVIIe siècle, les spécialistes procèdent à des analyses chimiques et radiographiques poussées pour distinguer la matière authentique de l'artiste des retouches anciennes.\n\nLa règle d'or absolue qui guide désormais leur pinceau est celle de la réversibilité stricte : toute retouche moderne destinée à combler une lacune doit rester identifiable sous lampe spéciale par les futurs historiens et pouvoir être aisément retirée au solvant doux des décennies plus tard sans jamais altérer ni léser la couche picturale originale.",
      questionText: "Quelle règle déontologique guide les restaurateurs d'art ?",
      options: [
        { id: "A", text: "Employer des retouches distinguables et retirables sans dommage." },
        { id: "B", text: "Repeindre entièrement le tableau avec des couleurs modernes vives." },
        { id: "C", text: "Effacer la signature de l'artiste d'origine." },
        { id: "D", text: "Utiliser des colles irréversibles définitives." }
      ],
      correct: "A",
      explanation: "Le principe de réversibilité protège l'intégrité originelle."
    },
    {
      title: "Analyse - Géographie du télétravail",
      content: "Au lendemain de l'essor soudain du travail à distance, de nombreux commentateurs immobiliers ont annoncé avec assurance le déclin irréversible des grands centres-villes. À quoi bon, prédisait-on alors, payer un loyer élevé près d'un quartier d'affaires lorsque chacun peut accomplir ses tâches depuis un village éloigné au bord d'un lac ou à la campagne ?\n\nQuatre ans plus tard, les données démographiques et les relevés de fréquentation dessinent une réalité beaucoup plus nuancée que ce scénario d'exode massif. Si le travail à temps plein au bureau a effectivement reculé dans de nombreux secteurs tertiaires, le modèle hybride — deux ou trois jours de présence sur place par semaine — s'est imposé comme la norme majoritaire dans les entreprises.\n\nParce qu'ils continuent de se rendre régulièrement à leur siège social pour les réunions stratégiques et qu'ils recherchent par ailleurs l'accès rapide aux universités, aux théâtres, aux musées et aux transports fiables, les actifs qualifiés maintiennent une forte attraction autour des pôles métropolitains et de leurs couronnes bien desservies.",
      questionText: "Pourquoi les grandes métropoles gardent-elles leur attrait ?",
      options: [
        { id: "A", text: "Le modèle hybride nécessite encore de s'y rendre partiellement et profite de leur richesse." },
        { id: "B", text: "Personne ne possède Internet en banlieue." },
        { id: "C", text: "Tous les employés travaillent désormais 7 jours sur 7 au bureau." },
        { id: "D", text: "Les centres-villes n'ont plus aucun musée ni université." }
      ],
      correct: "A",
      explanation: "La présence partielle et l'offre culturelle conservent leur force d'attraction."
    },
    {
      title: "Tribune - Sobriété publicitaire en ville",
      content: "En parcourant les grandes artères commerciales à la tombée du soir, les piétons sont de plus en plus souvent confrontés à des écrans vidéo publicitaires de grand format dont la luminosité agressive et les animations rapides captent automatiquement le regard. Installés parfois jusque sur les abribus ou les palissades de chantiers historiques, ces dispositifs transforment la rue en un flux ininterrompu de sollicitations marchandes.\n\nDans cette tribune, un collectif d'architectes et de citoyens défend l'adoption de règlements municipaux plus exigeants pour encadrer l'affichage extérieur dans les cœurs de ville anciens. Limiter strictement la taille et le nombre des panneaux lumineux numériques ainsi qu'imposer leur extinction nocturne répond selon eux à une double urgence.\n\nSur le plan écologique d'abord, chacun de ces écrans haute définition consomme autant d'électricité annuelle que plusieurs foyers entiers ; sur le plan esthétique et psychologique ensuite, cette sobriété visuelle apaise l'attention des passants et redonne enfin sa juste place à la beauté des façades architecturales.",
      questionText: "Quel bénéfice environnemental et esthétique est souligné ?",
      options: [
        { id: "A", text: "Moins d'énergie gaspillée et mise en valeur du cadre architectural." },
        { id: "B", text: "Multiplication des écrans géants clignotants." },
        { id: "C", text: "Disparition de tous les commerces locaux." },
        { id: "D", text: "Augmentation de l'éclairage public nocturne." }
      ],
      correct: "A",
      explanation: "Réduire l'intrusion visuelle économise l'électricité et embellit la rue."
    },
    {
      title: "Étude - Coopération intermunicipale",
      content: "Pour une petite municipalité rurale de moins de deux mille habitants, assurer à elle seule l'ensemble des services publics attendus par la population moderne constitue un véritable casse-tête budgétaire. Acheter un camion de déneigement neuf, entretenir une caserne d'incendie aux normes ou financer une piscine couverte dépasse largement la capacité fiscale d'un village isolé, sauf à imposer aux résidents une hausse d'impôts insupportable.\n\nUne étude récente consacrée aux finances locales montre pourtant comment six petites communes voisines d'une même vallée ont surmonté cette contrainte sans sacrifier leur identité politique propre. En créant une régie intercommunale dédiée, les six conseils municipaux ont mutualisé l'acquisition et la maintenance de leurs engins lourds de voirie ainsi que la gestion d'un centre aquatique et d'une bibliothèque commune.\n\nEn répartissant ces lourds investissements sur un bassin élargi tout en optimisant le plein emploi des équipements, ces collectivités parviennent à offrir des services de très grande qualité sans alourdir la fiscalité locale des ménages.",
      questionText: "Comment ces six petites communes maintiennent-elles leurs services ?",
      options: [
        { id: "A", text: "En partageant investissements et équipements à l'échelle intercommunale." },
        { id: "B", text: "En doublant leurs taxes foncières locales." },
        { id: "C", text: "En fermant la piscine neuf mois par an." },
        { id: "D", text: "En fusionnant obligatoirement avec la capitale." }
      ],
      correct: "A",
      explanation: "La mutualisation répartit les coûts lourds entre communes voisines."
    },
    {
      title: "Chronique - Lecture à haute voix entre adultes",
      content: "On associe spontanément la lecture à haute voix au rituel tendre du soir auprès des jeunes enfants qui ne maîtrisent pas encore l'alphabet, ou bien aux exercices parfois intimidants des salles de classe. À l'âge adulte, lire un roman ou une nouvelle passe presque toujours pour une activité strictement silencieuse, solitaire et repliée dans l'espace privé.\n\nPourtant, depuis quelques hivers, des librairies indépendantes et des cafés culturels voient émerger un engouement inattendu pour des soirées de lecture partagée destinées à un public adulte. Réunis en demi-cercle dans une salle chaleureuse, téléphones éteints au fond des poches, une trentaine de participants écoutent simplement pendant une heure un comédien ou un écrivain prêter sa voix à des nouvelles littéraires intégrales.\n\nSelon les organisateurs comme les fidèles de ces rendez-vous, ce succès s'explique par le besoin de retrouver une écoute commune apaisée loin de la fragmentation des écrans : partager ensemble le silence attentif et l'émotion d'un récit recrée une intimité collective devenue très rare dans la vie urbaine.",
      questionText: "Qu'explique l'attrait de ces soirées de lecture pour adultes ?",
      options: [
        { id: "A", text: "Retrouver une écoute commune apaisée loin des écrans." },
        { id: "B", text: "Apprendre l'alphabet pour la première fois." },
        { id: "C", text: "Vendre des appareils audio coûteux." },
        { id: "D", text: "Passer des tests de lecture chronométrés." }
      ],
      correct: "A",
      explanation: "L'expérience collective sans écran recrée un rituel chaleureux."
    }
  ],
  29: [
    {
      title: "Article - Stockage thermique de l'énergie solaire",
      content: "Si le coût de fabrication des panneaux solaires et des éoliennes a chuté de manière spectaculaire au cours des quinze dernières années, leur déploiement à grande échelle se heurte toujours à un obstacle physique bien connu : la production d'électricité propre dépend de la météo et atteint souvent son sommet vers midi, alors que les besoins de chauffage et de consommation domestique explosent précisément le soir après le coucher du soleil.\n\nJusqu'à récemment, compenser ce décalage horaire obligeait à construire d'immenses parcs de batteries chimiques coûteuses et gourmandes en métaux rares comme le lithium ou le cobalt. Or, plusieurs réseaux de chauffage urbains nordiques expérimentent avec succès une solution nettement plus sobre et rustique : de grands réservoirs cylindriques remplis de sable sec ou de sels fondus.\n\nAlimentés par des résistances chauffantes durant les heures d'ensoleillement maximal, ces silos parfaitement isolés conservent l'énergie excédentaire sous forme de chaleur à plusieurs centaines de degrés pendant des semaines, pour la restituer ensuite le soir ou en plein hiver dans les conduites d'eau chaude des quartiers résidentiels.",
      questionText: "Quel défi des énergies renouvelables résout ce procédé ?",
      options: [
        { id: "A", text: "L'intermittence entre le pic de production solaire et le besoin du soir." },
        { id: "B", text: "L'absence totale de soleil en été." },
        { id: "C", text: "L'impossibilité de chauffer des logements en ville." },
        { id: "D", text: "La rareté absolue du sable sur Terre." }
      ],
      correct: "A",
      explanation: "Le stockage thermique décale l'usage vers les heures sans soleil."
    },
    {
      title: "Analyse - Risques des évaluations quantitatives uniques",
      content: "Au nom de la transparence et de la bonne gestion des deniers publics, les ministères comme les grands médias publient désormais chaque année des palmarès comparatifs classant les hôpitaux, les universités ou les lycées sur la base de deux ou trois indicateurs statistiques jugés faciles à lire pour le public.\n\nSur le papier, comparer les délais d'attente ou les taux de réussite chiffrés semble offrir un levier objectif d'émulation entre établissements. Toutefois, les sociologues du travail observent depuis longtemps un effet pervers redoutable décrit par la loi de Goodhart : dès qu'une mesure statistique devient l'objectif principal auquel sont liés les financements ou la réputation d'une institution, celle-ci cesse d'être un baromètre fidèle de la réalité.\n\nLorsque l'on juge un établissement exclusivement sur trois scores publiés dans un classement, les équipes finissent sous la pression par optimiser mécaniquement le chiffre affiché — en triant les dossiers les plus faciles ou en multipliant les procédures administratives — au détriment de l'attention humaine et de la qualité réelle du soin ou de l'enseignement.",
      questionText: "Quel travers dénonce l'auteur dans l'obsession des classements ?",
      options: [
        { id: "A", text: "La recherche mécanique d'un bon score remplace l'amélioration véritable." },
        { id: "B", text: "Les chiffres permettent toujours d'évaluer chaque nuance humaine." },
        { id: "C", text: "Les hôpitaux publient trop rarement leurs bilans." },
        { id: "D", text: "Aucune statistique ne devrait exister en médecine." }
      ],
      correct: "A",
      explanation: "Un indicateur devenu cible cesse d'être une mesure fidèle."
    },
    {
      title: "Tribune - Patrimoine industriel vivant",
      content: "Lorsqu'une usine sidérurgique, une filature de coton ou un puits de mine ferme définitivement ses portes après un siècle d'activité, la tentation politique la plus courante consiste à effacer rapidement ces friches jugées sombres ou encombrantes. On démolit les halles de briques, on nivelle les terrains et l'on implante à la place des zones commerciales standardisées identiques partout.\n\nPourtant, faire table rase de ces paysages ouvriers revient souvent à amputer une ville ou une vallée entière d'un pan fondamental de son identité collective. Ces lieux ont vu se tisser des solidarités syndicales, des savoir-faire techniques transmis de père en fille et des luttes sociales qui ont façonné les droits modernes du travail.\n\nPlutôt que de raser ces témoins silencieux ou de les laisser s'effondrer dans l'indifférence, cette tribune défend leur reconversion ambitieuse en centres culturels, en ateliers de création et en maisons d'archives ouvrières vivantes, afin de perpétuer et d'honorer la mémoire laborieuse qui a bâti la prospérité de générations entières.",
      questionText: "Quelle démarche défend l'auteur envers les anciens sites ouvriers ?",
      options: [
        { id: "A", text: "Transformer les lieux pour perpétuer la mémoire sociale du travail." },
        { id: "B", text: "Raser systématiquement toute trace industrielle du XIXe siècle." },
        { id: "C", text: "Rouvrir des mines dangereuses." },
        { id: "D", text: "Interdire aux historiens de visiter les sites." }
      ],
      correct: "A",
      explanation: "Préserver et reconvertir ces lieux valorise l'histoire ouvrière."
    },
    {
      title: "Article - Mobilité des chercheurs francophones",
      content: "Dans de nombreuses disciplines scientifiques, de l'astrophysique à la biologie moléculaire, l'usage quasi exclusif d'une seule langue véhiculaire dans les revues internationales a progressivement relégué les autres langues de savoir au second plan. Beaucoup de jeunes chercheurs francophones craignent ainsi de voir leurs travaux ignorés s'ils ne rédigent pas leurs articles uniquement en anglais dès le début de leur doctorat.\n\nUne dynamique nouvelle tend toutefois à rééquilibrer ce paysage académique grâce au renforcement des réseaux universitaires entre Montréal, Dakar, Lyon, Bruxelles et Tunis. Financés par des bourses de recherche conjointes, ces programmes d'échanges doctoraux favorisent des collaborations nord-sud véritablement équilibrées sur des terrains aussi variés que la santé publique, l'agronomie ou l'intelligence artificielle.\n\nCondition essentielle de ces partenariats : les articles issus des laboratoires associés paraissent d'emblée en français dans des revues ouvertes de haut niveau, enrichissant ainsi la terminologie scientifique contemporaine et consolidant un espace de recherche francophone multipolaire et accessible.",
      questionText: "Quel avantage scientifique et linguistique produisent ces échanges ?",
      options: [
        { id: "A", text: "Des partenariats équitables enrichissant la science en langue française." },
        { id: "B", text: "L'interdiction pour les chercheurs de publier en français." },
        { id: "C", text: "La concentration des thèses dans une seule université." },
        { id: "D", text: "La diminution du nombre de doctorats." }
      ],
      correct: "A",
      explanation: "Ils consolident un espace scientifique francophone multipolaire."
    },
    {
      title: "Chronique - Architecture des gares contemporaines",
      content: "Longtemps, les gares de banlieue ou de villes moyennes ont souffert d'une architecture purement utilitaire et austère : souterrains sombres aux néons froids, couloirs étroits souvent déserts dès la tombée de la nuit et parvis envahis par les voitures stationnées à la hâte. Pour de nombreux voyageurs, le passage par la gare représentait une contrainte stressante plutôt qu'un moment agréable.\n\nOr, une véritable révolution architecturale transforme aujourd'hui ces nœuds ferroviaires en véritables places publiques couvertes, généreusement baignées de lumière naturelle grâce à de hautes verrières et des matériaux chaleureux comme le bois massif. L'objectif des urbanistes est désormais de rendre le pôle d'échanges aussi lisible, sûr et accueillant qu'un grand hall culturel municipal.\n\nPour encourager concrètement les actifs à délaisser la voiture individuelle au profit du train, ces nouvelles gares intègrent dès leur conception des consignes à vélos sécurisées accessibles de plain-pied, des cafés conviviaux et des commerces alimentaires locaux qui facilitent l'intermodalité quotidienne.",
      questionText: "Quel changement guide l'architecture ferroviaire récente ?",
      options: [
        { id: "A", text: "Faire de la gare un pôle accueillant favorisant l'intermodalité." },
        { id: "B", text: "Construire des couloirs sombres loin des centres." },
        { id: "C", text: "Interdire l'accès aux cyclistes." },
        { id: "D", text: "Remplacer les quais par des parkings." }
      ],
      correct: "A",
      explanation: "Lumière, confort et connexion vélo encouragent l'usage du rail."
    }
  ],
  30: [
    {
      title: "Analyse - Évaluation par les pairs et intégrité",
      content: "Chaque mois, plusieurs milliers d'articles scientifiques sont soumis aux revues académiques spécialisées dans l'espoir d'être validés et publiés. Dans un contexte de concurrence universitaire intense où la pression à publier vite ne cesse de croître, comment distinguer une découverte rigoureusement démontrée d'une expérience biaisée ou d'une conclusion hâtive ?\n\nDepuis le XVIIe siècle, la science moderne s'appuie sur une règle exigeante : l'évaluation critique par les pairs. Avant toute diffusion officielle, le manuscrit est transmis de manière anonyme à deux ou trois chercheurs indépendants reconnus dans le même domaine. Leur mission consiste à traquer les failles méthodologiques, vérifier la cohérence statistique des données et exiger des précisions ou des expériences complémentaires.\n\nBien que ce processus demeure humainement imparfait, parfois trop lent et exposé occasionnellement au conservatisme de certains relecteurs face aux idées très audacieuses, il demeure le principal rempart collectif permettant à la communauté scientifique de filtrer la qualité des travaux et d'auto-corriger ses propres erreurs dans la durée.",
      questionText: "Quel rôle joue la relecture par les pairs selon l'auteur ?",
      options: [
        { id: "A", text: "Un mécanisme collectif essentiel de vérification et d'auto-correction." },
        { id: "B", text: "Un outil de censure destiné à bloquer toute découverte." },
        { id: "C", text: "Un système infaillible ne commettant jamais de retard." },
        { id: "D", text: "Une formalité décorative sans valeur critique." }
      ],
      correct: "A",
      explanation: "Malgré ses limites, elle filtre et corrige les travaux scientifiques."
    },
    {
      title: "Article - Forêts anciennes et biodiversité",
      content: "À la suite des grands feux de forêt estivaux ou des coupes rases industrielles, les campagnes de reboisement promettant de « planter un million d'arbres » séduisent aisément les entreprises mécènes et l'opinion publique. Sur le papier, remplacer un bois détruit par autant de jeunes pousses alignées au cordeau donne le sentiment rassurant d'une compensation écologique immédiate et parfaite.\n\nLes écologues forestiers rappellent pourtant avec fermeté qu'une plantation artificielle de jeunes conifères alignés en monoculture ne remplace jamais sur le plan biologique une forêt ancienne centenaire. Dans un boisement uniforme de même âge et d'une seule essence, la lumière atteint peu le sous-bois, les sols restent appauvris et les épidémies d'insectes ravageurs se propagent d'un arbre à l'autre à une vitesse foudroyante.\n\nUne forêt naturelle mature abrite au contraire une architecture complexe bâtie sur des siècles : essences mélangées d'âges variés, clairières spontanées, réseau souterrain de champignons symbiotiques et surtout abondance de bois mort en décomposition, micro-habitat indispensable à des milliers d'espèces d'insectes, d'oiseaux et de mammifères.",
      questionText: "Pourquoi une plantation uniforme n'équivaut-elle pas à une forêt ancienne ?",
      options: [
        { id: "A", text: "Elle manque de diversité d'espèces et de micro-habitats matures." },
        { id: "B", text: "Les jeunes arbres ne produisent jamais d'oxygène." },
        { id: "C", text: "Le bois mort détruit tous les champignons forestiers." },
        { id: "D", text: "Les forêts anciennes ne contiennent qu'une seule espèce." }
      ],
      correct: "A",
      explanation: "La complexité d'un écosystème ancien met des siècles à se bâtir."
    },
    {
      title: "Tribune - Droit à la réparation logicielle",
      content: "Au cours des dernières années, les lois environnementales ont imposé aux fabricants d'appareils électroniques de rendre les batteries plus accessibles et de garantir la disponibilité des pièces détachées mécaniques durant plusieurs années. On pourrait donc croire qu'un téléphone ou une tablette bien entretenue matériellement devrait fonctionner aisément sept à dix ans.\n\nPourtant, les associations de consommateurs dénoncent dans cette tribune une forme beaucoup plus sournoise d'obsolescence programmée contre laquelle un tournevis ne peut rien. Lorsqu'un constructeur cesse au bout de trois ans seulement de fournir les mises à jour de sécurité et les correctifs du système d'exploitation d'une tablette dont l'écran, la mémoire et le processeur restent parfaitement fonctionnels, l'appareil devient rapidement vulnérable aux failles informatiques et incompatible avec les applications bancaires ou médicales courantes.\n\nCondamner ainsi au rebut du matériel encore sain par le simple abandon logiciel constitue un gaspillage écologique inacceptable. Les signataires exigent désormais l'instauration légale d'une durée minimale obligatoire de suivi logiciel d'au moins sept ans.",
      questionText: "Quelle pratique industrielle dénonce cette tribune ?",
      options: [
        { id: "A", text: "Rendre des appareils obsolètes par l'arrêt trop rapide du suivi logiciel." },
        { id: "B", text: "Prolonger la durée des garanties logicielles à dix ans." },
        { id: "C", text: "Publier des mises à jour gratuites." },
        { id: "D", text: "Réparer les écrans fissurés." }
      ],
      correct: "A",
      explanation: "L'arrêt prématuré du logiciel condamne du matériel encore sain."
    },
    {
      title: "Enquête - Pratiques culturelles des néo-ruraux",
      content: "Encouragées par la souplesse du travail à distance et la recherche d'un cadre de vie plus spacieux et proche de la nature, de nombreuses familles quittent ces dernières années les grandes métropoles pour s'installer dans des bourgs ruraux ou de petites vallées de montagne. Dans plusieurs communes confrontées autrefois au déclin démographique, cette arrivée redonne vie aux écoles et aux petits commerces.\n\nSur le plan culturel, une enquête sociologique menée dans trente villages observe que cet apport de nouveaux résidents dynamise fréquemment la vie locale : création de tiers-lieux conviviaux, relance de chorales, ouverture de librairies associatives ou lancement de festivals saisonniers de cinéma et de musique.\n\nToutefois, les chercheurs soulignent une nuance déterminante entre les intégrations réussies et les tensions de voisinage durables : ce renouveau ne porte véritablement ses fruits que lorsque les nouveaux arrivants prennent le temps d'écouter patiemment les habitants de longue date et de coopérer avec les associations déjà en place, plutôt que d'arriver avec la posture maladroite de vouloir tout réinventer de zéro.",
      questionText: "À quelle condition ce dynamisme culturel réussit-il pleinement ?",
      options: [
        { id: "A", text: "En coopérant avec respect avec les habitants et acteurs déjà présents." },
        { id: "B", text: "En remplaçant toutes les fêtes villageoises traditionnelles." },
        { id: "C", text: "En restant isolés entre nouveaux arrivants." },
        { id: "D", text: "En fermant les salles des fêtes communales." }
      ],
      correct: "A",
      explanation: "L'écoute des initiatives existantes évite les fractures locales."
    },
    {
      title: "Chronique - Vocabulaire précis et pensée nuancée",
      content: "Dans les discussions ordinaires comme sur les plateaux médiatiques, il est fréquent d'entendre moquer le souci de la précision lexicale comme une manie poussiéreuse réservée aux grammairiens ou aux concours académiques. Après tout, entend-on souvent, l'essentiel ne consiste-t-il pas à « se faire comprendre » dans les grandes lignes ?\n\nCette chronique défend au contraire l'idée que disposer d'un vocabulaire riche, précis et différencié n'a rien d'un ornement superficiel. Nos mots ne se contentent pas d'emballer une pensée déjà toute faite : ils constituent les outils mêmes avec lesquels nous découpons, percevons et analysons la complexité des situations humaines.\n\nSavoir nommer exactement la frontière subtile qui sépare la « méfiance » rigide de la « prudence » avisée ou du « cynisme » désabusé permet ainsi de penser beaucoup plus justement nos relations sociales et nos désaccords civiques. Appauvrir sa langue revient inévitablement à émousser sa capacité de discernement et à condamner le jugement à des approximations grossières.",
      questionText: "Quel rôle intellectuel attribue la chronique à la richesse lexicale ?",
      options: [
        { id: "A", text: "Elle affine la justesse de la pensée et du discernement." },
        { id: "B", text: "Elle sert uniquement à briller dans les concours." },
        { id: "C", text: "Elle rend les discours incompréhensibles au plus grand nombre." },
        { id: "D", text: "Elle est inutile dès lors que l'on utilise des images." }
      ],
      correct: "A",
      explanation: "Des mots justes permettent d'analyser finement la réalité."
    }
  ],
  31: [
    {
      title: "Article - Réhabilitation thermique sans gentrification",
      content: "Dans de nombreux centres urbains anciens, des milliers de ménages aux revenus modestes vivent dans des logements mal isolés, humides et coûteux à chauffer durant les hivers rigoureux. Rénover énergétiquement ces bâtiments vétustes par l'isolation des façades, le remplacement des fenêtres et la modernisation des chaudières représente donc une priorité à la fois climatique et sanitaire évidente.\n\nPourtant, les urbanistes et les associations de locataires alertent sur un effet mécanique bien documenté dans plusieurs quartiers populaires récemment embellis : la « rénovation-éviction ». Lorsque des travaux lourds améliorent soudain l'attractivité thermique et esthétique d'un immeuble privé sans cadre réglementaire protecteur, les propriétaires en profitent souvent pour augmenter fortement les loyers à la relocation ou vendre à des investisseurs aisés.\n\nPour éviter que l'écologie urbaine ne chasse précisément les habitants les plus vulnérables vers les banlieues lointaines, des municipalités conditionnent désormais leurs subventions publiques de rénovation à un plafonnement durable des loyers, garantissant ainsi une transition vraiment inclusive.",
      questionText: "Quel effet pervers cherchent à éviter ces aides encadrées ?",
      options: [
        { id: "A", text: "L'éviction des locataires modestes après la hausse de valeur des logements." },
        { id: "B", text: "La diminution de la facture de chauffage des occupants." },
        { id: "C", text: "L'amélioration du confort acoustique et thermique." },
        { id: "D", text: "L'isolation correcte des toitures anciennes." }
      ],
      correct: "A",
      explanation: "La transition doit rester socialement inclusive."
    },
    {
      title: "Analyse - Effet de serre et océans profonds",
      content: "Lorsque les bulletins scientifiques rendent compte du réchauffement planétaire, l'attention du public se focalise naturellement sur les records de température mesurés dans l'air au-dessus des continents, car ce sont eux que nous ressentons directement lors des vagues de chaleur estivales. Pourtant, cette perception terrestre masque le véritable régulateur thermique du système climatique mondial.\n\nEn réalité, depuis les débuts de l'ère industrielle, les océans de la planète ont absorbé à eux seuls plus de 90 % de l'excès de chaleur piégé dans l'atmosphère par les gaz à effet de serre, ainsi qu'environ un quart du dioxyde de carbone émis par les activités humaines. Sans cet immense réservoir tampon, la surface continentale aurait déjà subi un bouleversement thermique bien plus brutal.\n\nCe rôle protecteur se paie toutefois d'un lourd tribut silencieux sous la surface : le réchauffement progressif des eaux profondes entraîne une dilatation thermique qui accélère la montée du niveau des mers, tandis que l'absorption de carbone provoque une acidification rapide menaçant les récifs coralliens et toute la chaîne alimentaire marine.",
      questionText: "Quel rôle ambigu joue l'océan dans le bilan climatique actuel ?",
      options: [
        { id: "A", text: "Il tempère la chaleur de l'air mais subit de profondes altérations." },
        { id: "B", text: "Il n'absorbe aucune chaleur atmosphérique." },
        { id: "C", text: "Son volume diminue sous l'effet du réchauffement." },
        { id: "D", text: "Il devient plus alcalin d'année en année." }
      ],
      correct: "A",
      explanation: "Ce tampon thermique paie un lourd tribut biologique et physique."
    },
    {
      title: "Tribune - Place de l'erreur dans l'apprentissage",
      content: "De la première année du primaire jusqu'aux concours universitaires, la culture scolaire traditionnelle entretient souvent un rapport anxieux et punitif à l'erreur. Soulignée rageusement au stylo rouge, sanctionnée par une perte de points immédiate et associée parfois à un manque de sérieux ou d'intelligence, la faute devient pour de nombreux élèves un motif de honte qu'il faut dissimuler à tout prix.\n\nDans cette tribune, un enseignant expérimenté montre à quel point ce réflexe paralyse la progression intellectuelle. Par crainte de se tromper devant le groupe, l'élève préfère se taire en classe, recopier mécaniquement des formules qu'il n'a pas comprises et éviter de prendre le moindre risque créatif dans ses raisonnements.\n\nOr, en sciences cognitives comme en pédagogie active, se tromper constitue une étape normale et précieuse de toute acquisition de savoir. Analyser calmement avec la classe la logique exacte qui a conduit à une erreur révèle au grand jour un malentendu conceptuel caché et fournit le meilleur levier diagnostique pour progresser durablement.",
      questionText: "Quelle posture pédagogique recommande l'enseignant ?",
      options: [
        { id: "A", text: "Utiliser l'erreur comme un indice diagnostique constructif." },
        { id: "B", text: "Ne jamais corriger aucun exercice scolaire." },
        { id: "C", text: "Exclure les élèves qui posent des questions." },
        { id: "D", text: "Attribuer automatiquement la note maximale à tous." }
      ],
      correct: "A",
      explanation: "Comprendre l'origine de la faute accélère l'apprentissage réel."
    },
    {
      title: "Article - Design inclusif dans l'espace public",
      content: "Pendant des décennies, l'accessibilité des bâtiments publics aux personnes en situation de handicap a été pensée comme un correctif tardif, ajouté après coup une fois l'édifice achevé : on installait un élévateur lent près d'une porte de service à l'arrière d'un musée ou une rampe métallique provisoire à côté d'un escalier monumental, isolant ainsi certains usagers dans des parcours séparés.\n\nLes architectes contemporains privilégient désormais une philosophie radicalement différente baptisée « design universel » ou conception inclusive. Ce principe consiste à imaginer dès la première esquisse d'une gare, d'une mairie ou d'un parc des accès communs à pente douce sans ressaut, des portes larges à ouverture automatique, une signalétique fortement contrastée et des zones d'attente acoustiquement apaisées.\n\nL'expérience quotidienne confirme un enseignement remarquable : ce qui est pensé en amont pour répondre aux besoins des personnes handicapées — pousser un fauteuil roulant, lire malgré une basse vision ou éviter la surcharge sensorielle — fluidifie et améliore en réalité le confort de tous les citoyens, parents avec poussette, voyageurs chargés de valises ou aînés fatigués.",
      questionText: "Qu'illustre le principe du 'design universel' décrit ici ?",
      options: [
        { id: "A", text: "Ce qui répond aux besoins particuliers améliore le confort général." },
        { id: "B", text: "L'accessibilité rend les bâtiments impraticables aux autres." },
        { id: "C", text: "Il faut réserver des entrées cachées aux personnes handicapées." },
        { id: "D", text: "La signalétique claire gêne l'orientation." }
      ],
      correct: "A",
      explanation: "Penser l'accessibilité en amont profite à l'ensemble des usagers."
    },
    {
      title: "Chronique - Humour et lien civique",
      content: "Dans un climat politique et médiatique souvent tendu où la moindre remarque critique est immédiatement perçue comme une attaque personnelle ou une déclaration de guerre idéologique, la conversation démocratique tend parfois à se figer dans une gravité solennelle et susceptible. Chacun redoute le faux pas et campe sur ses positions avec raideur.\n\nÀ contre-courant de ce sérieux parfois stérile, cette chronique met en lumière la fonction sociale profondément civilisatrice de l'autodérision. Loin d'être une fuite frivole devant la gravité des enjeux collectifs ou une manière de ridiculiser autrui, savoir rire avec lucidité de ses propres manies, de ses contradictions générationnelles ou des travers absurdes de sa propre administration constitue une marque de maturité rare.\n\nEn acceptant de ne pas se prendre totalement au sérieux, les citoyens créent une soupape bienveillante précieuse : l'humour partagé désamorce l'agressivité, rend les critiques mutuelles audibles et permet de nommer nos travers collectifs sans déclencher une rupture irréconciliable.",
      questionText: "Quelle fonction sociale exerce l'autodérision selon le chroniqueur ?",
      options: [
        { id: "A", text: "Désamorcer les tensions critiques tout en maintenant le dialogue." },
        { id: "B", text: "Humilier violemment les adversaires politiques." },
        { id: "C", text: "Empêcher toute prise au sérieux des problèmes réels." },
        { id: "D", text: "Supprimer la liberté de critique." }
      ],
      correct: "A",
      explanation: "Rire de soi-même facilite une critique apaisée."
    }
  ],
  32: [
    {
      title: "Article - Micro-réseaux électriques locaux",
      content: "Historiquement, la distribution électrique de nos sociétés modernes s'est bâtie sur un modèle hautement centralisé : d'immenses centrales hydroélectriques ou thermiques situées à des centaines de kilomètres acheminent le courant jusqu'aux villes et aux villages ruraux par de longues lignes aériennes à haute tension. Si cette architecture offre d'importantes économies d'échelle en temps normal, elle révèle une grande fragilité lors des tempêtes de verglas ou des vents violents.\n\nIl suffit parfois qu'un seul pylône s'effondre en forêt pour plonger toute une vallée isolée dans le noir pendant plusieurs jours, paralysant pompes à eau, écoles et dispensaires. Pour renforcer la sécurité énergétique des territoires périphériques, des coopératives et des municipalités déploient aujourd'hui des « micro-réseaux » intelligents à l'échelle d'un village ou d'un campus.\n\nReliant les panneaux solaires installés sur les toits publics, une petite éolienne et un parc de batteries de quartier, ce système fonctionne raccordé au réseau national le reste de l'année, mais peut s'en détacher instantanément en mode autonome lors d'une panne majeure afin de maintenir alimentés en continu l'hôpital et l'école locale.",
      questionText: "Quel avantage stratégique offre un micro-réseau local ?",
      options: [
        { id: "A", text: "La résilience et l'autonomie de secours lors des pannes du grand réseau." },
        { id: "B", text: "La suppression de l'électricité dans les écoles." },
        { id: "C", text: "La dépendance totale au diesel importé." },
        { id: "D", text: "L'impossibilité d'utiliser l'énergie solaire." }
      ],
      correct: "A",
      explanation: "L'îlotage local sécurise les infrastructures vitales."
    },
    {
      title: "Analyse - Confiance dans les statistiques publiques",
      content: "Dans une démocratie vivante, il est parfaitement légitime que les partis politiques, les syndicats et les citoyens s'opposent vivement sur les solutions à privilégier : faut-il baisser tel impôt, investir davantage dans les trains régionaux ou réformer l'âge de la retraite ? Ces choix relèvent de valeurs et de priorités discutables devant les électeurs.\n\nEncore faut-il, pour que ce débat contradictoire reste rationnel et fructueux, que tous les camps s'accordent au moins sur un état des lieux factuel reconnu comme honnête. Si chaque camp fabrique ses propres chiffres sur le taux de chômage, l'évolution de l'inflation ou l'espérance de vie selon ses intérêts électoraux, toute discussion rationnelle devient impossible et la méfiance généralisée paralyse l'action publique.\n\nC'est précisément pourquoi l'indépendance statutaire, budgétaire et méthodologique des instituts nationaux de statistique représente un pilier civique capital : protégés de toute ingérence gouvernementale, leurs chercheurs garantissent aux gouvernants comme aux opposants un socle de faits fiables et communs.",
      questionText: "Pourquoi l'autonomie des instituts statistiques est-elle capitale ?",
      options: [
        { id: "A", text: "Elle assure un socle de faits fiables partagé dans le débat public." },
        { id: "B", text: "Elle permet au gouvernement de modifier les chiffres chaque semaine." },
        { id: "C", text: "Elle interdit la publication des taux de chômage." },
        { id: "D", text: "Elle remplace le vote des citoyens." }
      ],
      correct: "A",
      explanation: "Des données impartiales évitent que les faits eux-mêmes deviennent partisans."
    },
    {
      title: "Tribune - Poids des métaphores guerrières",
      content: "Il suffit d'ouvrir les pages économiques d'un grand quotidien ou d'écouter un discours managérial pour être frappé par l'omniprésence d'un vocabulaire directement emprunté aux champs de bataille. On y parle couramment de « guerre économique mondiale », de « conquête agressive de parts de marché », d'« arsenal fiscal », de « force de frappe commerciale » ou encore de « lignes de front technologiques ».\n\nÀ force d'être répétées mécaniquement, ces expressions passent presque inaperçues, comme de simples figures de style destinées à donner de l'énergie au propos. Pourtant, les linguistes et les psychologues rappellent depuis longtemps que les métaphores ne sont jamais neutres : elles cadrent secrètement notre manière d'interpréter la réalité et orientent nos décisions concrètes.\n\nEn normalisant insidieusement une logique d'affrontement à somme nulle où le concurrent ou le partenaire étranger devient un ennemi à abattre, ce lexique guerrier étouffe d'emblée l'imagination coopérative. Il empêche trop souvent d'envisager les alliances scientifiques, le partage de normes communes et l'entraide territoriale qui seraient pourtant bien plus féconds.",
      questionText: "Que critique l'auteur dans ce vocabulaire courant ?",
      options: [
        { id: "A", text: "Il normalise une logique conflictuelle au détriment de l'entraide." },
        { id: "B", text: "Il manque d'expressions françaises anciennes." },
        { id: "C", text: "Il empêche les entreprises de vendre à l'étranger." },
        { id: "D", text: "Il est interdit dans les journaux économiques." }
      ],
      correct: "A",
      explanation: "Nos images linguistiques façonnent notre façon d'aborder l'économie."
    },
    {
      title: "Article - Réintroduction du castor en amont",
      content: "Traqué pendant des siècles pour sa fourrure dense puis considéré longtemps par certains gestionnaires ruraux comme un rongeur gênant susceptible d'abattre quelques arbres ou d'inonder un pré isolé, le castor avait presque totalement disparu de nombreux bassins versants d'Europe et d'Amérique du Nord au début du XXe siècle.\n\nAujourd'hui, les hydrologues et les écologues réhabilitent pourtant cet infatigable bâtisseur au point de procéder activement à sa réintroduction dans plusieurs hautes vallées forestières. L'animal apporte en effet un service écologique gratuit qu'aucune pelle mécanique ne parvient à reproduire avec autant de finesse : en édifiant en amont une succession de petits barrages perméables de branches et de limon, il ralentit le ruissellement rapide de l'eau sur les pentes.\n\nCes retenues naturelles recréent des étangs en escalier et des zones humides fraîches qui rechargent les nappes souterraines, freinent l'érosion des sols et forment même en plein été de précieux îlots d'humidité faisant office de pare-feu naturels face à la propagation des incendies de forêt.",
      questionText: "Pourquoi les écologues accueillent-ils favorablement les barrages de castors ?",
      options: [
        { id: "A", text: "Ils retiennent l'humidité forestière et atténuent sécheresses et incendies." },
        { id: "B", text: "Ils assèchent tous les ruisseaux environnants." },
        { id: "C", text: "Ils détruisent les arbres centenaires des villes." },
        { id: "D", text: "Ils augmentent les inondations en centre-ville." }
      ],
      correct: "A",
      explanation: "Ces retenues naturelles créent des réserves d'eau pare-feu."
    },
    {
      title: "Chronique - Culture de la gratuité versus valeur",
      content: "En moins de vingt ans, l'économie numérique a profondément transformé notre rapport intime à la valeur des œuvres de l'esprit et de l'information. Chaque jour, un clic gratuit nous donne accès à des millions d'heures de musique, à des cartes routières mises à jour à la seconde, à des tutoriels vidéo et à un flux continu d'articles d'actualité accessibles sans débourser le moindre cent.\n\nEn réalité, cette gratuité de façade ne signifie nullement que ces services ne coûtent rien à produire : elle est presque toujours financée dans l'ombre par la collecte intensive de nos données personnelles et la vente de notre attention à des annonceurs publicitaires. Le prix existe bien, mais il est devenu invisible pour l'utilisateur.\n\nCette illusion finit toutefois par engendrer un glissement psychologique inquiétant : habitués à tout recevoir sans facture directe, nous peinons désormais à reconnaître le temps humain patient, les mois de vérification sur le terrain et la rémunération légitime indispensables pour financer une grande enquête journalistique rigoureuse ou une création artistique originale et indépendante.",
      questionText: "Quel glissement psychologique observe le chroniqueur ?",
      options: [
        { id: "A", text: "La gratuité apparente masque le coût réel du travail journalistique et créatif." },
        { id: "B", text: "Les artistes ne souhaitent plus vivre de leur métier." },
        { id: "C", text: "Le journalisme d'enquête ne demande aucun moyen financier." },
        { id: "D", text: "Tout contenu payant est systématiquement de moindre qualité." }
      ],
      correct: "A",
      explanation: "La gratuité financée par les données dévalorise le labeur intellectuel."
    }
  ],
  33: [
    {
      title: "Extrait d'essai - Éthique de l'hospitalité",
      content: "Au fil de l'histoire des idées politiques, la notion d'hospitalité a souvent oscillé entre deux tentations symétriques mais également réductrices. La première, généreuse en apparence mais secrètement possessive, consiste à ouvrir sa porte à l'étranger à la condition tacite qu'il s'efface au plus vite dans les usages du lieu d'accueil, renonce à ses références singulières et devienne le reflet docile de son hôte. À l'inverse, une seconde conception, invoquant une tolérance absolue mais indifférente, juxtapose des communautés repliées sur elles-mêmes sans plus rien partager ni négocier en commun.\n\nDans cet extrait d'essai consacré à la philosophie politique contemporaine, l'auteur propose de dépasser cette fausse alternative entre assimilation autoritaire et fragmentation indifférente. Accueillir véritablement l'autre au sein d'une cité démocratique ne consiste ni à exiger de lui une conformité mimétique avant même qu'il ne franchisse le seuil, ni à dissoudre les principes juridiques fondamentaux qui assurent la paix civile entre des citoyens aux trajectoires multiples.\n\nL'hospitalité civique véritable suppose plutôt l'aménagement patient d'un espace commun habitable où deux exigences marchent de pair : d'une part, la reconnaissance de règles publiques impartiales garantissant l'égalité des droits et des devoirs pour tous ; d'autre part, la protection bienveillante des différences culturelles, linguistiques et mémorielles légitimes qui enrichissent le tissu social sans menacer la liberté d'autrui. Ce n'est qu'à ce prix exigeant que l'altérité cesse d'être perçue comme une menace pour devenir le moteur d'une communauté vivante.",
      questionText: "Comment l'auteur définit-il l'hospitalité civique véritable ?",
      options: [
        { id: "A", text: "Un cadre de règles partagées respectant la pluralité des parcours." },
        { id: "B", text: "L'assimilation complète effaçant toute trace d'origine." },
        { id: "C", text: "L'absence totale de lois communes." },
        { id: "D", text: "La fermeture des frontières culturelles." }
      ],
      correct: "A",
      explanation: "Elle unit protection commune et respect de l'altérité."
    },
    {
      title: "Analyse - Architecture et démocratie",
      content: "Lorsque l'on analyse le fonctionnement d'un régime politique ou d'une administration publique, l'attention des juristes et des historiens se concentre spontanément sur les textes constitutionnels, les codes de lois et les discours prononcés à la tribune. Pourtant, avant même qu'une seule phrase ne soit échangée entre un citoyen et un représentant de l'État, l'organisation physique des lieux dans lesquels ils se rencontrent délivre déjà un message silencieux mais décisif sur la nature même du pouvoir.\n\nQu'il s'agisse de la disposition en hémicycle ou en gradins opposés des bancs d'un parlement, de la hauteur d'une estrade judiciaire, de l'épaisseur d'une vitre blindée séparant un guichet administratif de l'usager ou, au contraire, de la transparence vitrée d'une salle de conseil municipal donnant directement sur la place publique, chaque choix spatial traduit matériellement la conception qu'une société se fait de l'autorité et de la confiance.\n\nAinsi, l'espace bâti n'est jamais un simple décor neutre : en favorisant la confrontation frontale ou la délibération circulaire, en érigeant des seuils intimidants ou des accès ouverts de plain-pied, les architectes des édifices publics sculptent concrètement les gestes quotidiens de la citoyenneté, facilitent ou freinent l'écoute réciproque et inscrivent dans la pierre la distance symbolique séparant gouvernants et gouvernés.",
      questionText: "Quelle thèse soutient cet analyste sur les bâtiments publics ?",
      options: [
        { id: "A", text: "Les choix spatiaux matérialisent les rapports de pouvoir civiques." },
        { id: "B", text: "La forme des salles n'a aucun rapport avec la politique." },
        { id: "C", text: "Plus un guichet est haut et opaque, plus le dialogue est facile." },
        { id: "D", text: "Seuls les palais royaux permettent la démocratie." }
      ],
      correct: "A",
      explanation: "L'espace bâti incarne symboliquement et pratiquement le lien civique."
    },
    {
      title: "Critique littéraire - Force du silence",
      content: "Dans un paysage éditorial contemporain souvent attiré par les intrigues spectaculaires, les rebondissements haletants et les confessions psychologiques explicites où chaque émotion se voit disséquée jusque dans ses moindres replis, le dernier roman de cette autrice québécoise adopte résolument une voie à contre-courant. Au fil de deux cents pages d'une économie stylistique remarquable, il ne survient en apparence presque aucun événement dramatique tonitruant : une maison familiale au bord d'un lac gelé, un repas dominical préparé sans hâte, quelques valises posées dans l'entrée.\n\nPourtant, loin d'engendrer l'ennui, cette sobriété apparente crée une tension dramatique saisissante qui tient le lecteur en haleine jusqu'au dénouement. Chez cette romancière, l'essentiel du sens ne réside jamais dans les scènes grandiloquentes ni dans les explications psychologiques appuyées, mais dans l'art subtil de la litote : ces répliques suspendues au milieu d'un salon, ces regards détournés devant un album de photographies et ces non-dits familiaux accumulés sur trois générations.\n\nEn confiant ainsi à l'ellipse et à l'implicite le soin de suggérer ce que les personnages n'osent pas formuler à voix haute, l'écrivaine sollicite activement l'imagination du lecteur. C'est précisément dans ces interstices de silence que les blessures anciennes acquièrent une résonance si profonde qu'elles continuent de hanter la mémoire longtemps après avoir refermé le livre.",
      questionText: "Qu'admire le critique dans l'écriture de cette romancière ?",
      options: [
        { id: "A", text: "L'art subtil de suggérer l'émotion par l'ellipse et l'implicite." },
        { id: "B", text: "Ses descriptions interminables de batailles épiques." },
        { id: "C", text: "L'explication lourde de chaque sentiment." },
        { id: "D", text: "L'absence totale de dialogue." }
      ],
      correct: "A",
      explanation: "La puissance expressive tient aux silences et aux non-dits."
    },
    {
      title: "Essai scientifique - Limites du réductionnisme",
      content: "Depuis les triomphes fondateurs de la physique classique et de la biologie moléculaire, une méthode d'investigation analytique a guidé avec succès la plupart des laboratoires : pour percer le mystère d'un phénomène complexe, il conviendrait d'abord de le démonter en ses rouages les plus élémentaires, d'isoler chaque pièce sur la paillasse et d'en établir les lois de fonctionnement individuelles. C'est grâce à cette démarche féconde que la médecine a identifié les gènes, les enzymes et les neurotransmetteurs.\n\nPour autant, ériger cette approche analytique en dogme philosophique exclusif expose la pensée scientifique aux impasses du réductionnisme strict. Avoir établi avec une précision absolue la composition chimique de chaque neurone, la conductivité électrique d'une synapse ou la séquence d'un acide aminé ne suffit en aucune manière à rendre compte de la mélodie ressentie lors d'un concert ni de l'émotion singulière qui accompagne un souvenir d'enfance.\n\nLes recherches contemporaines sur les systèmes complexes soulignent en effet l'importance décisive des phénomènes d'émergence : à chaque palier d'organisation du vivant, les interactions dynamiques entre des milliards d'éléments font surgir des propriétés globales inédites — conscience, mémoire, adaptation collective d'une colonie — qu'il est radicalement impossible de déduire de la seule observation isolée de leurs plus petites composantes.",
      questionText: "Que remet en question cet extrait épistémologique ?",
      options: [
        { id: "A", text: "L'idée qu'on explique le tout uniquement en décomposant ses plus petites pièces." },
        { id: "B", text: "L'existence des neurones dans le cerveau." },
        { id: "C", text: "L'utilité de la chimie en biologie." },
        { id: "D", text: "La réalité des souvenirs humains." }
      ],
      correct: "A",
      explanation: "Les phénomènes complexes font émerger des propriétés globales irréductibles."
    },
    {
      title: "Tribune - Droit au flâner urbain",
      content: "Observons l'évolution silencieuse du mobilier et des règlements dans les quartiers centraux de nombreuses métropoles au cours des vingt dernières années. Sous prétexte de fluidifier les flux piétons ou de lutter contre des incivilités ponctuelles, les bancs publics se font plus rares, sont parfois remplacés par des assises inclinées inconfortables, tandis que les placettes ombragées cèdent peu à peu la place aux terrasses commerciales payantes ou aux allées marchandes strictement surveillées.\n\nDans des rues saturées de flux rapides, de publicités lumineuses et de vitrines sollicitant sans répit notre portefeuille, un droit élémentaire mais fondamental s'érode imperceptiblement : celui de s'arrêter sans justification utilitaire. Aujourd'hui, rester immobile sur une place publique sans consommer un café, sans attendre un autobus ni consulter un téléphone de travail éveille presque un soupçon d'oisiveté déplacée.\n\nContre cette privatisation rampante du temps et de l'espace communs, cette tribune revendique la préservation résolue de lieux non marchands accessibles gratuitement à toute heure : squares arborés, bancs accueillants, cours ouvertes et promenades paisibles. Pouvoir simplement s'asseoir, observer les passants, lire ou rêvasser sans rien produire ni acheter constitue un acte discret de résistance civique rappelant que la ville appartient aux citoyens et non aux seuls consommateurs.",
      questionText: "Pourquoi défend-on des espaces non marchands en centre-ville ?",
      options: [
        { id: "A", text: "Pour garantir le droit d'exister dans l'espace public sans obligation d'achat." },
        { id: "B", text: "Pour fermer l'ensemble des cafés et magasins." },
        { id: "C", text: "Pour interdire aux piétons de s'arrêter sur les bancs." },
        { id: "D", text: "Pour transformer chaque square en parking." }
      ],
      correct: "A",
      explanation: "La ville appartient aux citoyens indépendamment de leur pouvoir de consommation."
    }
  ],
  34: [
    {
      title: "Essai politique - Courage de la nuance",
      content: "Dans l'imaginaire collectif façonné par les joutes oratoires et les éditoriaux tranchants, la radicalité passe volontiers pour une preuve de lucidité et de caractère, tandis que la mesure ou la nuance sont promptement soupçonnées de mollesse intellectuelle ou de compromission opportuniste. Il est tellement plus flatteur, devant un auditoire déjà acquis, d'énoncer des certitudes absolues en noircissant sans retenue le camp adverse.\n\nL'essayiste démontre pourtant dans ces pages que le rapport de force psychologique est exactement inverse. Tenir publiquement une position nuancée sur un dossier complexe — reconnaître à la fois la légitimité d'une inquiétude sociale et les contraintes matérielles de son financement, ou distinguer les faits établis des interprétations contestables — demande infiniment plus de fermeté intellectuelle et de sang-froid que d'épouser un slogan binaire.\n\nCar celui qui refuse la facilité partisane renonce du même coup au confort chaleureux d'un clan protecteur : il s'expose simultanément aux reproches de tiédeur, voire de trahison, venant des deux extrêmes du spectre politique. Maintenir la probité analytique et la complexité du réel sous le feu croisé des caricatures demeure dès lors l'une des formes les plus exigeantes et les plus nécessaires du courage civique.",
      questionText: "Pourquoi la nuance exige-t-elle du courage selon l'essayiste ?",
      options: [
        { id: "A", text: "Elle refuse la facilité partisane et s'expose aux critiques des deux bords." },
        { id: "B", text: "Elle consiste à changer d'avis selon son interlocuteur." },
        { id: "C", text: "Elle assure immédiatement la popularité sur les réseaux." },
        { id: "D", text: "Elle dispense d'étudier les arguments adverses." }
      ],
      correct: "A",
      explanation: "Maintenir la complexité face à la polarisation demande de la constance."
    },
    {
      title: "Analyse - Obsolescence des compétences",
      content: "Pendant des générations, la trajectoire professionnelle suivait un schéma linéaire relativement prévisible : une formation initiale accumulait un capital de connaissances techniques et de procédures réglementaires censé irriguer sans bouleversement majeur trente ou quarante années de carrière au sein d'un même métier. L'excellence universitaire consistait alors largement à maîtriser exhaustivement cet ensemble de savoirs codifiés.\n\nL'accélération actuelle des mutations scientifiques, écologiques et numériques rend ce modèle d'accumulation statique caduc en l'espace d'une décennie. De nombreux outils logiciels, protocoles industriels ou cadres normatifs enseignés en première année d'études sont déjà partiellement dépassés au moment même où l'étudiant franchit le seuil du marché du travail, et ceux qui dominent aujourd'hui seront sans doute supplantés avant la moitié de sa vie active.\n\nDès lors, plus que la mémorisation encyclopédique de recettes techniques éphémères, l'enseignement supérieur doit cultiver une faculté métacognitive beaucoup plus rare : la capacité d'apprendre à désapprendre. Savoir remettre sereinement en question ses automatismes anciens, identifier les fondements théoriques durables d'une discipline et renouveler ses cadres de pensée au fil des transformations assure seul une véritable autonomie professionnelle.",
      questionText: "Quelle aptitude clé devient centrale dans la formation longue ?",
      options: [
        { id: "A", text: "La faculté de renouveler ses cadres de pensée au fil des mutations." },
        { id: "B", text: "Répéter sans fin les méthodes apprises à vingt ans." },
        { id: "C", text: "Refuser toute mise à jour professionnelle." },
        { id: "D", text: "Éviter l'apprentissage continu après le diplôme." }
      ],
      correct: "A",
      explanation: "Savoir remettre à jour ses acquis garantit l'autonomie durable."
    },
    {
      title: "Critique - Architecture éphémère",
      content: "Trop souvent au cours du dernier demi-siècle, l'organisation de grands sommets internationaux, d'expositions universelles ou de compétitions sportives mondiales a laissé dans son sillage un héritage urbain pour le moins ambivalent. Séduites par l'ambition de marquer l'histoire à coups de gestes monumentaux, de nombreuses métropoles ont englouti des milliards d'argent public dans des complexes pharaoniques de béton et d'acier qui, sitôt les projecteurs éteints après quinze jours de fête, se sont transformés en coquilles vides impossibles à entretenir.\n\nUne nouvelle génération d'architectes et d'ingénieurs défend aujourd'hui une esthétique radicalement différente de la fête collective, inspirée de l'architecture éphémère et démontable. En privilégiant des pavillons modulaires, des gradins en bois certifié local et des structures textiles légères assemblées sans coulage de fondations irréversibles, ces concepteurs prouvent que l'audace formelle et l'émotion d'un lieu ne se mesurent pas au tonnage de béton armé.\n\nUne fois l'événement achevé, chaque poutre, cloison ou gradin est soigneusement démonté pour être réinstallé dans des écoles de quartier, des gymnases ruraux ou de futurs festivals. Cette sobriété réversible démontre qu'un rassemblement majeur peut marquer durablement les esprits par son inventivité sans condamner les finances locales à gérer de coûteux éléphants blancs abandonnés.",
      questionText: "Quel modèle d'aménagement événementiel valorise l'article ?",
      options: [
        { id: "A", text: "Des structures sobres, démontables et réemployables." },
        { id: "B", text: "Des monuments en béton inutilisés après deux semaines." },
        { id: "C", text: "L'annulation de tout festival culturel." },
        { id: "D", text: "La construction de gratte-ciel temporaires non démontables." }
      ],
      correct: "A",
      explanation: "La sobriété réversible évite les friches coûteuses."
    },
    {
      title: "Essai - Pudeur et transparence numérique",
      content: "À mesure que les réseaux sociaux numériques et les outils d'évaluation continue se sont installés au cœur de la vie sociale et professionnelle, une injonction nouvelle s'est imposée sans bruit comme une vertu morale incontestée : celle de la transparence totale. Partager ses états d'âme en temps réel, documenter ses voyages, exposer publiquement ses réussites comme ses fragilités passe désormais pour un gage d'authenticité et de sociabilité.\n\nDans ce climat d'exposition permanente où le silence médiatique devient presque suspect, celui qui choisit la réserve ou refuse d'alimenter la vitrine numérique se voit volontiers soupçonné de froideur ou de dissimulation coupable. On oublie pourtant à quelle vitesse cette confusion entre vie intérieure et spectacle public appauvrit la qualité même de l'expérience humaine.\n\nL'auteur de cet essai opère une réhabilitation salutaire de la pudeur et de la sphère secrète. Préserver une zone d'ombre soustraite aux regards extérieurs, aux commentaires instantanés et à l'archivage perpétuel n'est nullement une faute morale contre la communauté ; c'est tout au contraire le laboratoire intime indispensable où une pensée hésitante peut mûrir à l'abri des jugements hâtifs et où se forge véritablement l'autonomie d'un sujet libre.",
      questionText: "Comment l'auteur réhabilite-t-il la sphère secrète ?",
      options: [
        { id: "A", text: "Comme un refuge légitime indispensable à l'autonomie personnelle." },
        { id: "B", text: "Comme une faute morale envers les réseaux sociaux." },
        { id: "C", text: "Comme un obstacle à toute amitié sincère." },
        { id: "D", text: "Comme une obligation de publier son journal intime." }
      ],
      correct: "A",
      explanation: "L'intimité protégée nourrit la maturation personnelle."
    },
    {
      title: "Article - Justice linguistique dans les traités",
      content: "Aux yeux d'un observateur pressé, la traduction d'un accord commercial, d'une convention environnementale ou d'un traité scientifique rédigé dans plusieurs langues officielles pourrait passer pour une ultime étape purement technique, confiée à la fin des négociations à des services linguistiques chargés de trouver de simples équivalents lexicaux. On suppose volontiers que le sens juridique demeure identique quelle que soit l'enveloppe verbale utilisée.\n\nLa pratique des grandes enceintes internationales et des cours bilingues révèle au contraire que la négociation linguistique se situe au cœur même du droit. Élaborer un traité dont les versions française, anglaise ou espagnole font également foi devant les tribunaux exige parfois des mois d'ajustements terminologiques minutieux, tant les traditions juridiques — par exemple entre la common law et le droit civil — découpent différemment des notions comme « responsabilité raisonnable », « bonne foi » ou « préjudice réparable ».\n\nLoin de retarder inutilement la conclusion des accords, ce travail patient de jurilinguistes démontre qu'aucun mot n'est jamais parfaitement neutre ni transparent : chaque choix lexical engage concrètement l'étendue exacte des obligations des États et garantit la justice linguistique sans laquelle une signature commune reposerait sur un malentendu.",
      questionText: "Que révèle le soin apporté aux traductions juridiques multilingues ?",
      options: [
        { id: "A", text: "Que chaque terme porte une portée juridique propre non neutre." },
        { id: "B", text: "Que les traducteurs retardent volontairement la paix." },
        { id: "C", text: "Qu'une traduction automatique brute suffit pour les traités." },
        { id: "D", text: "Que toutes les langues possèdent exactement les mêmes concepts légaux." }
      ],
      correct: "A",
      explanation: "La précision sémantique conditionne la portée exacte des engagements."
    }
  ],
  35: [
    {
      title: "Extrait d'essai - Tyrannie de l'urgence",
      content: "Au sein des administrations publiques comme des grandes entreprises contemporaines, une agitation fébrile tend souvent à se confondre avec l'efficacité stratégique. Messageries électroniques saturées dès l'aube, réunions convoquées à la hâte, alertes incessantes et tableaux de bord actualisés en direct créent chez les dirigeants le sentiment vertigineux d'être perpétuellement mobilisés sur le front de l'action immédiate.\n\nPourtant, cette pression temporelle continue engendre une pathologie organisationnelle bien identifiée par les spécialistes de la décision : la loi d'éviction de l'important par l'urgent. Confondre ce qui presse bruyamment à l'instant présent avec ce qui compte véritablement pour l'avenir d'une institution conduit les équipes à passer l'essentiel de leurs journées à éteindre de menus incendies quotidiens tout en ajournant indéfiniment les chantiers structurants.\n\nOr, les transformations décisives — réforme de fond d'une pédagogie, refonte d'une architecture technique vétuste, prévention des risques à dix ans ou formation patiente de la relève — ont presque toujours pour caractéristique d'être silencieuses et non urgentes à court terme. Seule une discipline délibérée sanctuarisant des plages de réflexion dégagées de l'immédiateté permet d'échapper à la tyrannie du court terme et d'assumer une véritable vision d'avenir.",
      questionText: "Quelle dérive organisationnelle analyse cet extrait ?",
      options: [
        { id: "A", text: "Le court terme immédiat éclipse les projets stratégiques essentiels." },
        { id: "B", text: "Les équipes négligent toutes les tâches quotidiennes." },
        { id: "C", text: "Les réformes de fond sont toujours les plus bruyantes." },
        { id: "D", text: "La planification à long terme empêche d'agir le jour même." }
      ],
      correct: "A",
      explanation: "L'urgent capture l'attention au détriment de l'important."
    },
    {
      title: "Analyse - Cartographie et pouvoir",
      content: "Face à un planisphère accroché au mur d'une salle de classe ou à un atlas numérique consulté sur téléphone, le citoyen non averti éprouve spontanément la certitude d'avoir sous les yeux un miroir mathématique fidèle et incontestable de la Terre. Les coordonnées satellitaires, la précision des traits de côte et l'allure rigoureuse des tracés renforcent cette impression d'objectivité absolue.\n\nUn géographe rappelle pourtant dans cette analyse que toute carte géographique, aussi rigoureusement calculée soit-elle sur le plan géométrique, demeure fondamentalement une représentation sélective et interprétative. Reproduire une sphère tridimensionnelle sur une feuille plane impose inévitablement des compromis de projection : telle formule mathématique conserve fidèlement les angles pour la navigation mais démesure les surfaces polaires, tandis qu'une autre respecte les superficies réelles en déformant les contours.\n\nBien au-delà de la géométrie, le choix du méridien central, les frontières soulignées en gras, la hiérarchie typographique des villes, les toponymes conservés ou effacés et les éléments volontairement omis expriment toujours une vision historique et politique du territoire. Lire une carte avec discernement suppose donc d'y reconnaître un discours culturel jamais totalement neutre.",
      questionText: "Que veut démontrer le géographe à propos des cartes ?",
      options: [
        { id: "A", text: "Elles traduisent des choix d'interprétation jamais totalement neutres." },
        { id: "B", text: "Elles reproduisent la planète sans aucune déformation possible." },
        { id: "C", text: "La toponymie des cartes n'a aucun lien avec l'histoire." },
        { id: "D", text: "Les projections mathématiques donnent toutes la même forme aux continents." }
      ],
      correct: "A",
      explanation: "Choisir quoi montrer et comment projeter constitue un acte culturel."
    },
    {
      title: "Tribune - Reconnaissance de la vulnérabilité",
      content: "Nos modèles culturels dominants et nos discours de réussite économique célèbrent sans relâche la figure héroïque de l'individu souverain, parfaitement autonome, maître de son agenda et ne devant son succès qu'à sa seule volonté inflexible. Dans cette mythologie contemporaine de la performance individuelle, avoir besoin d'autrui est volontiers perçu comme une défaillance provisoire ou une faiblesse qu'il convient de corriger au plus vite.\n\nCette tribune invite au contraire à regarder en face une évidence anthropologique aussi élémentaire qu'oubliée : la vulnérabilité et le besoin de soin ne sont pas des accidents marginaux réservés à une minorité fragile, mais la trame même de toute existence humaine. Chacun arrive au monde dans une dépendance absolue durant de longues années d'enfance, traverse des périodes de maladie, d'épuisement ou de deuil à l'âge adulte, et retrouve souvent au crépuscule de sa vie la nécessité d'un accompagnement attentif.\n\nLoin d'affaiblir le corps social, la reconnaissance lucide de cette interdépendance fondamentale fonde la légitimité même de la solidarité civique. Construire des institutions hospitalières, éducatives et familiales capables de soutenir dignement chacun à chaque âge ne relève donc pas d'une simple charité optionnelle, mais du réalisme humain le plus élémentaire.",
      questionText: "Quelle vérité humaine rappelle l'auteur face au mythe de l'individu autosuffisant ?",
      options: [
        { id: "A", text: "L'interdépendance fondamentale relie tous les êtres humains." },
        { id: "B", text: "Seules les personnes âgées ont besoin de soutien social." },
        { id: "C", text: "La solidarité affaiblit la société." },
        { id: "D", text: "Un adulte accompli ne devrait jamais demander d'aide." }
      ],
      correct: "A",
      explanation: "La vulnérabilité et l'entraide font partie de toute condition humaine."
    },
    {
      title: "Critique - Cinéma documentaire de proximité",
      content: "Dans le flot actuel des productions audiovisuelles consacrées aux questions judiciaires et sociales, la règle commerciale privilégie souvent le montage nerveux, les musiques anxiogènes et une narration explicative insistante qui désigne dès les premières minutes les coupables, les victimes et la morale attendue. Le spectateur est ainsi guidé pas à pas sans presque aucun espace pour douter ni nuancer.\n\nLe nouveau long métrage documentaire présenté cette semaine prend résolument le parti inverse de la patience et de l'effacement. Pendant deux années entières, la réalisatrice a obtenu l'autorisation de poser sa caméra discrètement dans une petite cour de justice rurale, filmant à hauteur d'homme les audiences ordinaires de voisinage, les conflits de bail, les malentendus familiaux et la parole hésitante des justiciables comme des magistrats.\n\nAffranchi de toute voix off moralisatrice, de toute musique dramatique ajoutée et de toute simplification manichéenne, ce travail d'observation rigoureux fait pleinement confiance à l'intelligence et au discernement du public. C'est précisément cette retenue éthique dans la durée qui permet au spectateur de saisir, derrière chaque dossier en apparence banal, toute l'épaisseur sociale et humaine des affaires jugées.",
      questionText: "Qu'est-ce qui fait la force de ce documentaire selon le critique ?",
      options: [
        { id: "A", text: "L'observation patiente qui fait confiance au discernement du public." },
        { id: "B", text: "Une voix off qui explique dès la première minute qui est coupable." },
        { id: "C", text: "Des effets spéciaux spectaculaires ajoutés au montage." },
        { id: "D", text: "Un tournage éclair réalisé en une seule après-midi." }
      ],
      correct: "A",
      explanation: "La retenue et la durée laissent parler le réel sans le simplifier."
    },
    {
      title: "Chronique - Mémoire des langues disparues",
      content: "Les linguistes estiment qu'une proportion alarmante des quelque sept mille langues parlées aujourd'hui sur la planète risque de s'éteindre d'ici la fin du siècle sous la pression conjointe de l'urbanisation rapide, de la standardisation médiatique et de la marginalisation scolaire des parlers minoritaires. Trop souvent, l'opinion publique considère cet appauvrissement comme un simple phénomène folklorique regrettable mais sans conséquence pratique sur l'avenir commun.\n\nCette chronique montre à quel point une telle indifférence méconnaît la nature profonde du langage humain. Chaque fois qu'une langue orale minoritaire s'éteint sans avoir été patiemment transmise ni documentée, l'humanité ne perd pas seulement un répertoire de sonorités pittoresques ou un dictionnaire traduisible mot à mot dans une grande langue véhiculaire.\n\nCe qui s'efface irrémédiablement avec les derniers locuteurs âgés, c'est une architecture cognitive singulière forgée au fil de siècles d'observation intime d'un milieu donné : une classification minutieuse des plantes médicinales, une cartographie poétique des courants marins ou des vents saisonniers, ainsi qu'une façon unique de penser les liens de parenté et l'organisation du savoir sur le monde.",
      questionText: "Pourquoi la perte d'une langue représente-t-elle une perte cognitive pour l'humanité ?",
      options: [
        { id: "A", text: "Parce qu'elle emporte une manière unique d'organiser le savoir sur le monde." },
        { id: "B", text: "Parce qu'il devient impossible d'apprendre une autre langue." },
        { id: "C", text: "Parce que les plantes changent de couleur." },
        { id: "D", text: "Parce que la grammaire orale empêche l'écriture." }
      ],
      correct: "A",
      explanation: "Chaque langue véhicule des connaissances écologiques et culturelles irremplaçables."
    }
  ],
  36: [
    {
      title: "Essai - Illusions de la prédiction sociale",
      content: "Lorsque les astronomes calculent avec une précision séculaire la trajectoire d'une comète ou l'heure exacte d'une éclipse de soleil, l'astre concerné reste évidemment sourd aux annonces publiées dans les journaux scientifiques : la prévision n'exerce aucune influence physique sur l'orbite observée. Longtemps, certains théoriciens de l'économie et de la sociologie ont rêvé d'importer directement ce modèle déterministe dans l'étude des sociétés humaines.\n\nOr, une différence épistémologique radicale sépare irrémédiablement les systèmes physiques fermés des collectivités humaines conscientes. Contrairement aux planètes ou aux molécules, les citoyens, les épargnants et les électeurs prennent connaissance des prévisions statistiques, des sondages d'opinion ou des prédictions boursières diffusés à leur sujet — et réagissent aussitôt en fonction de ces mêmes pronostics.\n\nAinsi, annoncer bruyamment une pénurie imminente de carburant pousse immédiatement les automobilistes à remplir leurs réservoirs par précaution, provoquant dans l'heure l'assèchement des stations-service qu'on prétendait seulement prédire. De la même façon, prophétiser un krach financier ou une victoire électorale écrasante modifie les comportements collectifs et transforme la réalité même qu'on prétendait observer de l'extérieur.",
      questionText: "Quel phénomène propre aux sciences humaines décrit cet essai ?",
      options: [
        { id: "A", text: "La prédiction transforme elle-même la réalité qu'elle prétend décrire." },
        { id: "B", text: "Les citoyens ignorent toujours les prévisions économiques." },
        { id: "C", text: "Les sociétés humaines obéissent aux mêmes lois fixes que l'astronomie." },
        { id: "D", text: "Prévoir un événement garantit qu'il n'arrivera jamais." }
      ],
      correct: "A",
      explanation: "Les acteurs sociaux réagissent aux annonces (prophéties autoréalisatrices)."
    },
    {
      title: "Analyse - Sobriété matérielle et liberté",
      content: "Dans nos sociétés d'abondance marchande où la publicité assimile constamment le bien-être à l'accumulation rapide de biens renouvelés, l'éloge philosophique de la sobriété évoque parfois à tort une morale austère, triste et ennemie des plaisirs de l'existence. On imagine volontiers des sages grincheux prêchant la privation par pure méfiance envers la joie terrestre.\n\nRelire attentivement les moralistes de l'Antiquité grecque et romaine révèle pourtant une motivation philosophique tout autre, étonnamment moderne et libératrice. Ni Épicure ni Sénèque ne vantaient la frugalité par goût de la mortification ou du renoncement stérile ; leur argument central reposait avant tout sur une analyse lucide de l'indépendance personnelle.\n\nSelon eux, multiplier sans discernement des besoins artificiels, des objets statutaires coûteux et des désirs superflus soumet inévitablement l'individu à une servitude silencieuse : pour financer et entretenir ce train de vie exigeant, il doit aliéner son temps libre, redouter la disgrâce et dépendre étroitement de ceux qui contrôlent ses revenus. Maîtriser ses désirs protège ainsi concrètement l'autonomie de la conscience et la liberté de son propre temps.",
      questionText: "Quel lien établissaient les anciens entre frugalité et autonomie ?",
      options: [
        { id: "A", text: "Maîtriser ses désirs protège l'indépendance personnelle." },
        { id: "B", text: "Plus on possède d'objets coûteux, plus on est libre de son temps." },
        { id: "C", text: "La frugalité exige de s'endetter auprès des marchands." },
        { id: "D", text: "Les anciens condamnaient toute forme de loisir." }
      ],
      correct: "A",
      explanation: "Moins de besoins superflus signifie moins de servitude matérielle."
    },
    {
      title: "Tribune - Conservation ou transmission du patrimoine",
      content: "De nombreuses villes dotées d'un centre ancien remarquable — ruelles pavées, maisons à colombages ou façades de pierre sculptée — ont compris ces dernières décennies le formidable levier touristique que représente ce décor hérité de l'histoire. À coups de règlements esthétiques rigoureux et de restaurations coûteuses, ces quartiers retrouvent un aspect impeccable qui attire des millions de visiteurs venus du monde entier.\n\nPourtant, cette tribune lance un avertissement sévère contre une dérive urbaine insidieuse qui guette les centres historiques les plus célèbres : la muséification commerciale. Lorsque l'envolée des loyers et la conversion massive des appartements en meublés touristiques chassent progressivement les boulangers, les libraires, les artisans, les écoles de quartier et les familles ordinaires pour ne laisser subsister que des boutiques de souvenirs et des restaurants saisonniers, la ville change imperceptiblement de nature.\n\nPréserver la coquille architecturale intacte d'un quartier tout en le vidant de sa population résidente et de ses activités quotidiennes revient paradoxalement à le momifier sous prétexte de le sauver. Un patrimoine véritablement transmis exige de rester habité et vivant.",
      questionText: "Contre quelle dérive urbaine met en garde l'auteur ?",
      options: [
        { id: "A", text: "La muséification touristique qui vide les vieux quartiers de leur vie locale." },
        { id: "B", text: "L'entretien régulier des façades historiques." },
        { id: "C", text: "Le maintien d'ateliers et d'habitants au centre." },
        { id: "D", text: "L'interdiction des voitures dans les rues étroites." }
      ],
      correct: "A",
      explanation: "Un patrimoine vivant suppose des habitants et activités quotidiennes."
    },
    {
      title: "Critique - Biographies romancées",
      content: "Jamais le genre hybride de la biographie romancée n'a occupé une place aussi visible sur les tables des librairies. Empruntant à la fois le nom d'un savant, d'une musicienne ou d'un homme d'État réel et les ressorts narratifs haletants du roman psychologique, ces ouvrages séduisent un vaste public avide de pénétrer dans l'intimité vibrante des grandes figures du passé.\n\nSans nier le talent littéraire de certains auteurs qui parviennent ainsi à faire découvrir des destins oubliés, le critique exprime ici une réserve méthodologique et morale importante sur le brouillage des frontières génériques. Lorsque le biographe comble délibérément les silences et les zones d'ombre des archives en prêtant à une figure historique des pensées intimes, des dialogues secrets ou des doutes nocturnes inventés de toutes pièces pour accélérer le rythme du chapitre, le pacte de confiance avec le lecteur devient équivoque.\n\nFaute de démarcation claire entre l'attesté et l'imaginé, le souffle littéraire gagne peut-être en intensité dramatique immédiate ce qu'il perd durablement en probité intellectuelle et en respect dû à la vérité documentaire des sources historiques.",
      questionText: "Quelle réserve formule le critique sur les biographies romancées ?",
      options: [
        { id: "A", text: "Elles sacrifient la rigueur factuelle à l'effet dramatique." },
        { id: "B", text: "Elles citent beaucoup trop d'archives authentiques." },
        { id: "C", text: "Elles sont impossibles à lire avec plaisir." },
        { id: "D", text: "Elles refusent toute mise en récit." }
      ],
      correct: "A",
      explanation: "Combler les silences des sources par l'invention altère la vérité historique."
    },
    {
      title: "Essai - Culture de la maintenance",
      content: "Il suffit d'observer les cérémonies officielles et les priorités médiatiques de nos sociétés contemporaines pour constater une asymétrie frappante dans notre imaginaire technique. L'inauguration brillante d'un pont suspendu, d'un hôpital flambant neuf ou d'une ligne ferroviaire à grande vitesse attire toujours les caméras, les rubans coupés et les discours enthousiastes célébrant le génie de l'innovation.\n\nÀ l'inverse, l'immense travail quotidien de réparation, d'inspection nocturne, de graissage et de consolidation des ouvrages existants demeure presque entièrement relégué dans l'ombre de l'invisible. Aucune plaque commémorative ne vient saluer l'ingénieur qui a détecté une fissure précoce sous un viaduc ni le technicien qui remplace patiemment une conduite d'eau centenaire avant sa rupture.\n\nCet essai invite précisément à renverser ce culte exclusif de la nouveauté pour réhabiliter une culture exigeante de la maintenance. Car la sécurité matérielle, l'équité écologique et la pérennité réelle d'une société reposent bien moins sur la multiplication infinie d'infrastructures neuves que sur l'attention discrète, continue et compétente portée à l'entretien de ce qui existe déjà.",
      questionText: "Que souhaite réhabiliter l'auteur face au culte de la nouveauté ?",
      options: [
        { id: "A", text: "L'importance vitale mais invisible de l'entretien continu." },
        { id: "B", text: "La construction illimitée de nouveaux ponts sans entretien." },
        { id: "C", text: "La suppression des réseaux ferroviaires anciens." },
        { id: "D", text: "Le remplacement annuel de chaque route." }
      ],
      correct: "A",
      explanation: "La durabilité dépend de l'attention discrète portée à ce qui existe déjà."
    }
  ],
  37: [
    {
      title: "Extrait philosophique - Altérité du paysage",
      content: "Il fut un temps où la rencontre avec une haute vallée alpine, un estuaire balayé par les marées ou un désert de pierre impliquait une forme de lenteur physique et d'incertitude qui préservait d'emblée la distance du monde. Aujourd'hui, la généralisation des images haute définition et le réflexe quasi instantané du cliché numérique semblent avoir apprivoisé toute étendue terrestre avant même que le voyageur n'y pose le pied. On arrive face à un belvédère célèbre non plus tant pour découvrir ce qui s'y dérobe au regard que pour reproduire exactement l'angle déjà consacré sur mille écrans.\n\nDans cet extrait philosophique consacré à l'esthétique géographique, l'auteur interroge cette réduction insidieuse de l'espace vécu au rang de décor photogénique standardisé. Dès lors qu'un site naturel est appréhendé uniquement comme un arrière-plan avantageux destiné à flatter nos récits personnels ou à nourrir une économie touristique calibrée, il perd paradoxalement son pouvoir le plus précieux : celui de nous dépayser véritablement en fissurant nos habitudes perceptives.\n\nContempler authentiquement un paysage, soutient l'essayiste, suppose tout au contraire d'accomplir un renversement d'attitude intérieure. Il faut consentir à reconnaître la souveraine étrangeté d'un lieu — cette présence minérale, végétale ou climatique qui nous précède de millions d'années, demeure radicalement indifférente à nos projets humains, résiste au cadrage utilitaire et nous rappelle avec douceur combien le réel déborde toujours nos mises en scène.\n\nC'est seulement dans ce retrait du désir de maîtrise que l'œil redevient disponible à l'étonnement. Loin d'être un simple ornement passif ou une marchandise visuelle, le paysage redevient alors une expérience existentielle exigeante, capable de déplacer notre point de vue sur notre propre finitude.",
      questionText: "À quelle condition un paysage exerce-t-il sa puissance véritable selon l'auteur ?",
      options: [
        { id: "A", text: "En reconnaissant sa souveraine étrangeté irréductible à un simple fond d'image." },
        { id: "B", text: "En multipliant les filtres numériques pour l'embellir." },
        { id: "C", text: "En l'aménageant intégralement pour le tourisme de masse." },
        { id: "D", text: "En s'interdisant toute promenade en nature." }
      ],
      correct: "A",
      explanation: "Le dépaysement naît de ce qui échappe à notre maîtrise ou mise en scène."
    },
    {
      title: "Essai - Imprévisibilité des découvertes fondamentales",
      content: "Soucieux de justifier devant les contribuables l'affectation des budgets publics de recherche, de nombreux décideurs politiques privilégient désormais des appels à projets étroitement finalisés : chaque équipe candidate doit décrire à l'avance le produit industriel attendu, fixer un calendrier précis de livrables trimestriels et démontrer la rentabilité économique de ses résultats dans un horizon de deux à trois ans. À première vue, cette rigueur gestionnaire semble incarner le bon sens même.\n\nL'histoire des sciences enseigne pourtant avec une constance implacable que les bouleversements techniques les plus féconds n'ont presque jamais émergé de cette logique de commande à court terme. Comme le rappelle cet essai d'épistémologie, aucun comité de pilotage cherchant rationnellement à perfectionner la combustion de la cire de bougie au XVIIIe siècle n'aurait jugé pertinent de financer les expériences abstraites et sans usage apparent de Michael Faraday sur les bobines de cuivre et les champs magnétiques.\n\nOr, ce sont précisément ces recherches fondamentales guidées par une pure curiosité théorique désintéressée — de l'électromagnétisme à la mécanique quantique ou à l'étude fortuite des mécanismes de défense bactériens — qui ont engendré l'éclairage électrique, les réseaux de télécommunication modernes et des révolutions médicales entières impossibles à planifier sur un tableur budgétaire.\n\nVouloir assujettir l'ensemble de la science publique à l'impératif d'une application rentable immédiate revient donc à scier la branche invisible dont dépendent les innovations futures. Préserver des espaces de recherche libre sans promesse utilitaire préalable constitue non pas un luxe académique, mais l'investissement le plus lucide d'une société prévoyante.",
      questionText: "Quel argument illustre la référence à la bougie et à Faraday ?",
      options: [
        { id: "A", text: "Les percées majeures naissent d'une recherche fondamentale libre sans rentabilité immédiate." },
        { id: "B", text: "La recherche fondamentale n'aboutit jamais à aucune application pratique." },
        { id: "C", text: "Il faut réserver 100 % des crédits aux produits commercialisables dans l'année." },
        { id: "D", text: "L'électricité a été inventée pour vendre davantage de cire." }
      ],
      correct: "A",
      explanation: "La curiosité désintéressée engendre des ruptures imprévisibles."
    },
    {
      title: "Analyse - Poids du non-dit diplomatique",
      content: "Pour le citoyen habitué à la rhétorique directe des campagnes électorales ou des polémiques télévisées, la prose des communiqués diplomatiques publiés à l'issue des sommets internationaux paraît souvent d'une platitude désespérante. Enchaînant les formules protocolaires consacrées sur « l'échange franc et constructif » ou « l'attachement réaffirmé à la stabilité régionale », ces textes semblent soigneusement rédigés pour ne rien dire qui puisse froisser quiconque.\n\nUn fin connaisseur des chancelleries démontre pourtant dans cette analyse que cette lecture superficielle passe à côté de l'essentiel du code diplomatique. Précisément parce que chaque paragraphe d'une déclaration conjointe obéit à une grammaire hyper-codifiée, héritée de décennies de précédents textuels connus de tous les négociateurs, la moindre variation infime par rapport à l'usage attendu acquiert une portée politique considérable.\n\nAinsi, la suppression délibérée d'un adjectif habituel, le remplacement d'un verbe d'engagement ferme par une formule plus vague ou le simple déplacement d'une virgule entre deux clauses d'un accord pèse souvent infiniment plus lourd, aux yeux des capitales concernées, que les déclarations tonitruantes improvisées le matin même devant les caméras à l'intention de l'opinion intérieure.\n\nSavoir déchiffrer la diplomatie exige donc d'exercer son attention autant sur les silences calculés et les écarts discrets que sur les mots prononcés. Dans un univers où l'on évite de rompre brutalement les ponts, le non-dit rigoureusement mesuré demeure le véhicule privilégié de l'avertissement sérieux comme de l'ouverture discrète.",
      questionText: "Que souligne l'analyste sur le langage diplomatique ?",
      options: [
        { id: "A", text: "Sa force réside dans les écarts subtils par rapport aux usages codifiés." },
        { id: "B", text: "Les communiqués sont rédigés au hasard sans relecture." },
        { id: "C", text: "Seuls les cris publics ont un véritable effet entre États." },
        { id: "D", text: "La ponctuation n'a aucune importance dans les textes officiels." }
      ],
      correct: "A",
      explanation: "Dans un cadre hyper-codifié, la moindre nuance ou absence fait signal."
    },
    {
      title: "Critique - Lecture rapide contre rumination",
      content: "Dans un environnement professionnel saturé de dossiers urgents, de synthèses comptables et de courriels fleuves, diverses méthodes promettent chaque année d'enseigner l'art de doubler ou de tripler sa vitesse de lecture. Apprendre à balayer une page en diagonale, à repérer d'un coup d'œil les mots-clés saillants et à éliminer la subvocalisation intérieure constitue assurément un savoir-faire pratique utile lorsqu'il s'agit d'extraire quelques données chiffrées d'un rapport administratif.\n\nL'erreur culturelle commence toutefois lorsque cet idéal de rendement informationnel prétend régir indistinctement tout commerce avec l'écrit. Le critique littéraire met ici en garde contre l'illusion pernicieuse qui consisterait à aborder un grand poème, un essai philosophique exigeant ou un roman dense avec les mêmes réflexes d'écrémage accéléré que ceux d'un gestionnaire pressé.\n\nUne œuvre de pensée ou d'art ne livre pas son sens comme un tableau de chiffres qu'on extrait d'une enveloppe pour jeter ensuite le papier. Sa vérité réside précisément dans le grain de sa syntaxe, dans le rythme suspendu d'une période, dans les hésitations d'un argument qui oblige le lecteur à revenir trois pages en arrière pour confronter deux métaphores ou méditer une objection inattendue.\n\nCe qui distingue la fréquentation féconde d'une grande pensée de l'absorption purement utilitaire d'informations, c'est cette lenteur consentie que les anciens nommaient la rumination : laisser un texte travailler silencieusement en nous, parfois des semaines après l'avoir refermé, jusqu'à ce qu'il transforme notre propre regard.",
      questionText: "Qu'oppose le critique littéraire dans ce texte ?",
      options: [
        { id: "A", text: "Le décodage expéditif d'informations à la lecture lente qui laisse résonner le sens." },
        { id: "B", text: "Les livres imprimés aux dictionnaires historiques." },
        { id: "C", text: "La poésie contemporaine aux romans d'aventure." },
        { id: "D", text: "L'écriture administrative à la maîtrise orthographique." }
      ],
      correct: "A",
      explanation: "Certaines œuvres demandent lenteur et relecture pour déployer leur portée."
    },
    {
      title: "Essai - Paradoxes de l'autonomie juvénile",
      content: "Animés par une sollicitude sincère et par la volonté légitime d'épargner à leurs enfants les inquiétudes ou les rigueurs inutiles, de nombreux parents contemporains s'efforcent d'aplanir méthodiquement chaque obstacle susceptible d'entraver le parcours des adolescents. Des trajets scolaires entièrement encadrés à la gestion préventive du moindre conflit amical ou administratif, la vigilance adulte tisse autour des jeunes un filet protecteur de plus en plus serré.\n\nSi la protection contre les dangers graves et irréversibles demeure évidemment un devoir éducatif indiscutable, cet essai de psychologie sociale éclaire le paradoxe troublant d'une surprotection étendue aux épreuves ordinaires de l'existence. En cherchant à soustraire systématiquement un adolescent à tout risque mesuré, à toute erreur d'organisation ou à toute déception mineure, l'adulte bien intentionné le prive sans le vouloir du terrain d'expérimentation indispensable à sa maturation.\n\nLa confiance intime en sa propre compétence ne saurait en effet être inculquée de l'extérieur par de simples encouragements verbaux ; elle ne s'acquiert qu'à travers l'épreuve concrète d'avoir affronté soi-même une difficulté imprévue, d'en avoir assumé les conséquences limitées puis d'avoir découvert en soi les ressources pour la surmonter.\n\nDès lors, retarder indéfiniment ce contact gradué avec la friction du réel expose paradoxalement le jeune adulte à une fragilité accrue le jour où il affrontera sans médiateur l'adversité inévitable de la vie autonome.",
      questionText: "Quel effet contre-productif produit une surprotection systématique ?",
      options: [
        { id: "A", text: "Elle prive le jeune de l'expérience nécessaire pour bâtir sa confiance face aux obstacles." },
        { id: "B", text: "Elle renforce immédiatement son courage face aux crises." },
        { id: "C", text: "Elle garantit qu'il ne rencontrera jamais de difficulté." },
        { id: "D", text: "Elle incite les adolescents à prendre des risques extrêmes." }
      ],
      correct: "A",
      explanation: "L'autonomie s'apprivoise en surmontant soi-même des épreuves graduées."
    }
  ],
  38: [
    {
      title: "Extrait d'essai - Illusions de l'objectivité mécanique",
      content: "Qu'il s'agisse d'attribuer un prêt bancaire, de sélectionner des candidatures universitaires ou de répartir des aides sociales, le recours croissant aux grilles algorithmiques et aux modèles de notation automatique séduit nombre de responsables par sa promesse d'impartialité froide. Fatiguées des soupçons de favoritisme humain ou d'humeur subjective, les institutions se tournent volontiers vers le verdict chiffré d'un programme informatique comme vers un arbitre situé au-dessus des passions.\n\nDans cet extrait critique, l'auteur démonte méticuleusement ce qu'il nomme l'illusion de l'objectivité mécanique. Croire qu'un instrument de mesure complexe ou un algorithme sophistiqué nous délivre enfin du fardeau inconfortable du jugement moral et politique repose en effet sur un oubli fondamental : les équations ne tombent pas du ciel mathématique indépendamment de l'histoire humaine.\n\nEn amont de chaque calcul automatisé, ce sont bel et bien des mains, des intérêts et des choix de valeurs humains qui ont tranché des questions éminemment discutables : quels critères mesurer plutôt que d'autres, quel poids accorder à la ponctualité face à la créativité, quelles données historiques imparfaites utiliser pour calibrer le modèle, et quel seuil arbitraire fixer pour tracer la frontière entre l'admis et l'exclu.\n\nDéléguer la décision à une machine sans rendre transparentes ni discutables ces prémisses humaines ne supprime donc nullement le jugement de valeur : cela se borne à le dissimuler sous l'apparence intimidante de la fatalité mathématique.",
      questionText: "Quelle naïveté dénonce l'auteur face aux outils quantitatifs ?",
      options: [
        { id: "A", text: "Croire que le calcul automatique est exempt de choix humains préalables." },
        { id: "B", text: "Penser que les mathématiques sont incapables de compter." },
        { id: "C", text: "Refuser d'utiliser des thermomètres en laboratoire." },
        { id: "D", text: "Estimer que le jugement moral rend toute mesure inutile." }
      ],
      correct: "A",
      explanation: "Tout critère chiffré intègre en amont des choix de valeur humains."
    },
    {
      title: "Analyse - Polyphonie du roman",
      content: "À travers les siècles, maintes formes littéraires ont été mises au service d'une vérité doctrinale préalable : la fable édifiante délivre sa morale dès le dernier vers, la tragédie classique confronte le héros à un destin inflexible et le roman à thèse distribue sans ambiguïté les bons et les mauvais rôles afin de convertir le lecteur aux convictions politiques ou philosophiques de l'auteur.\n\nÀ rebours de cette littérature démonstrative où une voix supérieure surplombe et juge le récit, un grand théoricien du XXe siècle a mis en lumière ce qui fonde à ses yeux la grandeur singulièrement démocratique du genre romanesque moderne : sa structure polyphonique. Dans les chefs-d'œuvre polyphoniques, les personnages ne sont plus de simples porte-parole dociles manipulés comme des marionnettes pour illustrer une démonstration unique.\n\nLe roman véritablement polyphonique accueille au contraire sur un pied d'égalité des consciences autonomes et des visions du monde irréconciliables — la foi fervente face au scepticisme désenchanté, la prudence bourgeoise face à la révolte romantique — sans qu'un narrateur autoritaire ne vienne trancher mécaniquement à chaque chapitre qui détient le monopole de la raison ou de la vertu.\n\nEn contraignant ainsi le lecteur à écouter tour à tour la cohérence intime de points de vue opposés, l'art romanesque offre une école irremplaçable de décentrement moral, fidèle à la pluralité conflictuelle de la vie démocratique elle-même.",
      questionText: "Pourquoi le critique qualifie-t-il cette forme littéraire de démocratique ?",
      options: [
        { id: "A", text: "Elle fait entendre la pluralité des points de vue sans dogmatisme unique." },
        { id: "B", text: "Elle organise un vote des lecteurs pour écrire la fin." },
        { id: "C", text: "Tous les personnages défendent exactement la même opinion." },
        { id: "D", text: "Le narrateur impose une leçon morale univoque à chaque page." }
      ],
      correct: "A",
      explanation: "La polyphonie respecte la légitimité conflictuelle des consciences."
    },
    {
      title: "Essai sociologique - Ralentissement volontaire",
      content: "Dans un univers économique obsédé par l'accélération des cadences, le raccourcissement des cycles de production et l'évaluation quantitative du volume traité par heure, quiconque ose suggérer de ralentir la marche s'expose aussitôt au soupçon de paresse, d'inefficacité ou de résistance nostalgique au progrès. La vitesse est devenue l'équivalent tacite du sérieux professionnel.\n\nL'enquête sociologique présentée ici révèle pourtant une tout autre réalité au cœur même des laboratoires de recherche, des ateliers d'ébénisterie, des cuisines de proximité et des services de soins hospitaliers. Lorsqu'un chercheur refuse de publier un résultat encore insuffisamment recoupé, ou qu'un artisan choisit de consacrer deux heures supplémentaires à ajuster un assemblage invisible sous le vernis, leur résistance au chronomètre ne traduit aucune indolence.\n\nTout au contraire, revendiquer le droit au temps juste répond à une exigence morale élevée : celle de pouvoir répondre personnellement de la solidité, de l'honnêteté et de la beauté durable de son ouvrage. Là où la hâte contrainte oblige à bâcler les finitions et génère chez le travailleur un sentiment douloureux d'aliénation, la maîtrise d'un rythme posé réconcilie l'effort humain avec la fierté du métier.\n\nOpposer ainsi au seul rendement quantitatif immédiat l'éthique patiente du travail bien fait constitue moins un refus du travail qu'une réaffirmation de sa dignité et de sa responsabilité envers ceux qui en reçoivent les fruits.",
      questionText: "Quel motif anime le choix de la lenteur décrit ici ?",
      options: [
        { id: "A", text: "L'exigence de responsabilité et d'excellence qualitative." },
        { id: "B", text: "Le refus de travailler sérieusement." },
        { id: "C", text: "Le souhait d'augmenter le gaspillage de matériaux." },
        { id: "D", text: "L'incapacité technique d'utiliser des outils modernes." }
      ],
      correct: "A",
      explanation: "Prendre le temps juste répond au souci éthique de qualité."
    },
    {
      title: "Critique - Neutralité feinte de certains récits",
      content: "Formés à juste titre à se méfier du militantisme partisan et des commentaires péremptoires qui confondent chronique d'opinion et compte rendu d'information, de nombreux rédacteurs adoptent aujourd'hui comme bouclier déontologique la posture d'une neutralité stricte dite « d'équilibre ». À première vue, donner exactement cinq minutes d'antenne ou quarante lignes imprimées à chacune des deux thèses en présence paraît incarner l'équité parfaite.\n\nPourtant, cette critique des pratiques médiatiques contemporaines dévoile le piège redoutable que dissimule une conception purement mécanique et arithmétique de l'objectivité. Prétendre relater une controverse scientifique, environnementale ou sociale complexe « sans aucun point de vue » en accordant mécaniquement un poids strictement symétrique au fait solidement vérifié par dix enquêtes indépendantes et à l'affirmation infondée ou à la rumeur opportuniste produit en réalité l'exact opposé de la vérité.\n\nSous couvert d'impartialité rassurante, cette fausse symétrie place sur le même plan la rigueur documentaire et la manipulation rhétorique, semant chez le public l'impression confuse que toutes les assertions se valent et qu'aucun fait n'est jamais vraiment établi.\n\nL'objectivité véritable ne consiste nullement à se tenir immobile à égale distance du vrai et du faux ; elle exige le courage méthodique de vérifier les sources, de hiérarchiser la preuve et de nommer sans complaisance ce qui résiste à l'examen factuel.",
      questionText: "Quel piège guette une conception simpliste de l'objectivité ?",
      options: [
        { id: "A", text: "Mettre à égalité vérification factuelle et affirmation infondée." },
        { id: "B", text: "Interroger trop de témoins directs sur le terrain." },
        { id: "C", text: "Vérifier scrupuleusement chaque source documentaire." },
        { id: "D", text: "Rappeler le contexte historique d'un conflit." }
      ],
      correct: "A",
      explanation: "La rigueur exige de vérifier les faits, non de symétriser faux et vrai."
    },
    {
      title: "Essai - Transmission et trahison créatrice",
      content: "Dans les débats esthétiques qui opposent régulièrement les gardiens sourcilleux du patrimoine classique aux promoteurs de l'avant-garde, la tradition et l'invention apparaissent presque toujours comme deux forces ennemies condamnées à s'exclure mutuellement. Aux yeux des premiers, toucher aux formes héritées relève du sacrilège ; aux yeux des seconds, le passé ne serait qu'un poids mort dont il faudrait faire table rase.\n\nCet essai sur l'histoire des arts renverse brillamment cette opposition stérile à travers un paradoxe fécond : hériter véritablement d'une grande tradition picturale, musicale ou architecturale ne consiste jamais à recopier pieusement les procédés extérieurs des maîtres d'hier. L'imitation servile qui fige les gestes d'un autre siècle ne produit que des pastiches académiques exsangues, privés du feu intérieur qui animait les modèles originaux.\n\nEn réalité, ce qui mérite d'être transmis chez un grand créateur du passé, ce n'est pas la lettre morte de ses solutions formelles, datées par les matériaux et les inquiétudes de son propre temps, mais l'audace critique avec laquelle il a lui-même bousculé les conventions académiques de sa jeunesse pour inventer un langage neuf.\n\nDès lors, être fidèle à un maître exige parfois d'être apparemment infidèle à sa forme figée afin de prolonger aujourd'hui, avec les moyens et les questions de notre époque, l'élan vivant qui le faisait créer.",
      questionText: "Quel paradoxe formule cet essai à propos de l'héritage culturel ?",
      options: [
        { id: "A", text: "L'hommage authentique suppose de réinventer plutôt que d'imiter servilement." },
        { id: "B", text: "Il faut brûler les œuvres anciennes pour créer du neuf." },
        { id: "C", text: "Seule la copie exacte des tableaux passés a une valeur artistique." },
        { id: "D", text: "Les artistes novateurs n'ont jamais admiré leurs prédécesseurs." }
      ],
      correct: "A",
      explanation: "On reste fidèle à l'élan vivant d'un maître en innovant à son tour."
    }
  ],
  39: [
    {
      title: "Extrait philosophique - Fragilité des institutions libres",
      content: "Lorsque les citoyens s'inquiètent de la solidité d'une démocratie, leur premier réflexe consiste presque toujours à scruter l'architecture écrite des lois fondamentales : existe-t-il une séparation nette des pouvoirs, des tribunaux constitutionnels indépendants, des scrutins réguliers à bulletin secret et des garanties formelles contre les abus de l'exécutif ? Ces remparts juridiques demeurent assurément indispensables pour contenir les dérives arbitraires.\n\nPourtant, cet extrait de philosophie politique invite à ne pas confondre la charpente juridique d'un État de droit avec la force vivante qui le soutient de l'intérieur. Les constitutions les plus savamment rédigées par des juristes éminents restent lettre morte dès lors qu'elles ne s'appuient plus sur un ensemble de mœurs civiques tacites, rarement gravées dans les codes mais décisives dans la pratique quotidienne.\n\nLes institutions libres s'étiolent silencieusement lorsque s'éteint chez les gouvernants comme chez les citoyens cette civilité invisible faite de retenue, d'écoute et de confiance réciproque : accepter pacifiquement la défaite électorale sans contester la légitimité même du scrutin, traiter l'adversaire politique comme un interlocuteur légitime plutôt que comme un ennemi à abattre, et renoncer à user de toutes les prérogatives légales jusqu'à la limite extrême de l'abus.\n\nC'est pourquoi la pérennité d'une république ne se joue jamais uniquement dans les parlements ou les prétoires ; elle se cultive chaque jour dans la qualité des débats ordinaires, l'éducation civique et le respect mutuel qui dépassent la seule lettre des lois.",
      questionText: "Quelle condition vitale sous-tend la solidité d'une démocratie selon l'extrait ?",
      options: [
        { id: "A", text: "Des mœurs civiques de respect mutuel qui dépassent la seule lettre des lois." },
        { id: "B", text: "La rédaction d'une constitution longue de dix mille articles." },
        { id: "C", text: "La victoire perpétuelle du même parti à chaque scrutin." },
        { id: "D", text: "La suppression des débats entre adversaires politiques." }
      ],
      correct: "A",
      explanation: "La lettre juridique reste lettre morte sans culture civique partagée."
    },
    {
      title: "Essai épistémologique - Fait et théorie",
      content: "Une représentation scolaire encore très répandue décrit la démarche scientifique comme une collecte neutre et patiente de données brutes : le chercheur impartial observerait la nature sans idée préconçue, accumulerait des milliers de mesures fidèles dans un carnet, puis verrait la loi générale surgir d'elle-même par simple accumulation statistique, un peu comme une photographie révèle peu à peu ses contours dans le bain du laboratoire.\n\nDans cet essai d'épistémologie contemporaine, l'auteur démontre pourquoi cet empirisme naïf méconnaît radicalement la dynamique réelle de la découverte. Observer sans aucune orientation préalable est en vérité une fiction psychologique et logique : confronté à l'infinité foisonnante du monde sensible, nul expérimentateur ne sait même quoi regarder, quel instrument calibrer ni quelle variable retenir s'il ne part pas d'une interrogation conceptuelle précise.\n\nLoin d'être un voile qui fausserait d'avance le réel, l'hypothèse théorique joue le rôle d'un projecteur indispensable : c'est elle qui découpe dans le bruit indistinct des apparences un fait scientifique pertinent, digne d'être mesuré et mis à l'épreuve.\n\nBien entendu, une théorie féconde doit ensuite accepter le verdict parfois cruel de l'expérience qui la dément et l'oblige à se rectifier ; mais entre le regard et le concept s'établit un dialogue circulaire constant où nulle observation décisive n'émerge jamais dans le vide théorique.",
      questionText: "Que critique l'auteur dans l'empirisme naïf ?",
      options: [
        { id: "A", text: "L'illusion que l'observation pure parle d'elle-même sans hypothèse directrice." },
        { id: "B", text: "Le recours aux expériences contrôlées en physique." },
        { id: "C", text: "La nécessité de vérifier ses théories face au réel." },
        { id: "D", text: "L'usage de l'observation dans les sciences naturelles." }
      ],
      correct: "A",
      explanation: "Toute observation féconde est guidée par un questionnement conceptuel."
    },
    {
      title: "Extrait critique - L'œuvre face à la postérité",
      content: "Qu'est-ce qui explique que certains récits antiques, certaines toiles de la Renaissance ou certains quatuors romantiques continuent d'émouvoir profondément des spectateurs contemporains qui ignorent pourtant presque tout des querelles théologiques, des codes sociaux ou des événements politiques au milieu desquels ces œuvres ont vu le jour ? À l'inverse, tant de succès éclatants célébrés en leur temps sombrent en une décennie dans un oubli poli.\n\nUne explication courante mais insuffisante attribue cette longévité exceptionnelle à l'existence d'un message universel transparent, gravé une fois pour toutes dans l'œuvre et identique pour tous les esprits à travers les âges. Or, l'histoire de la réception artistique suggère précisément le mécanisme inverse.\n\nSi les véritables chefs-d'œuvre traversent les siècles sans s'épuiser, ce n'est pas qu'ils renferment une signification univoque, close et figée pour l'éternité comme une notice explicative. C'est tout au contraire en raison de leur ouverture polysémique, de leurs tensions irrésolues et de leur richesse symbolique : chaque époque nouvelle y projette ses propres inquiétudes existentielles, ses ruptures historiques et ses questions inédites, y découvrant soudain un écho insoupçonné que l'auteur lui-même n'avait peut-être pas formulé explicitement.\n\nL'immortalité d'une grande œuvre tient ainsi moins à son immobilité monumentale qu'à sa disponibilité infinie à la réinterprétation vivante par des lecteurs toujours neufs.",
      questionText: "Comment s'explique la longévité des grandes œuvres selon ce texte ?",
      options: [
        { id: "A", text: "Leur ouverture polysémique permet à chaque génération de les réinterpréter." },
        { id: "B", text: "Elles imposent une lecture identique et immuable à tous les lecteurs." },
        { id: "C", text: "Les générations suivantes oublient complètement leurs propres soucis." },
        { id: "D", text: "Elles sont réécrites intégralement tous les cinquante ans." }
      ],
      correct: "A",
      explanation: "C'est la richesse plurielle du sens qui rend l'œuvre toujours actuelle."
    },
    {
      title: "Essai - Limites de la quantification du bien-être",
      content: "Montres connectées comptabilisant chaque pas et chaque battement cardiaque nocturne, journaux numériques attribuant un score chiffré à la qualité du sommeil, applications mesurant le temps de méditation, la productivité personnelle ou la régularité de l'humeur : l'auto-mesure permanente s'est imposée ces dernières années comme l'outil privilégié de la quête contemporaine d'équilibre personnel.\n\nSi le suivi médical ponctuel de certains paramètres physiologiques rend d'indéniables services pour dépister une pathologie ou accompagner une rééducation, l'essayiste s'interroge ici sur les effets psychologiques pervers d'une quantification généralisée de l'existence ordinaire. Sous prétexte de reprendre sereinement le contrôle sur sa santé et ses journées, l'individu finit par s'observer à travers une batterie incessante de courbes, d'objectifs chiffrés et d'alertes comparatives.\n\nRéduire ainsi l'épanouissement humain à une série d'indicateurs à optimiser jour après jour opère une métamorphose insidieuse : ce qui devrait demeurer une qualité vécue de l'existence — le plaisir gratuit d'une promenade, le repos paisible, l'oubli bienheureux de soi dans une conversation — se transforme subrepticement en une énième performance comptable.\n\nLoin d'apaiser l'esprit, cette obsession du tableau de bord intime instille une anxiété de rendement jusque dans les loisirs et le sommeil, privant chacun du droit simple à l'imperfection et à la spontanéité.",
      questionText: "Quel risque dénonce l'essayiste dans le suivi chiffré permanent de soi ?",
      options: [
        { id: "A", text: "Transformer la quête de sérénité en source nouvelle de pression comptable." },
        { id: "B", text: "Empêcher les médecins de mesurer la fièvre." },
        { id: "C", text: "Garantir le bonheur immédiat grâce à trois graphiques." },
        { id: "D", text: "Rendre impossible tout calcul statistique." }
      ],
      correct: "A",
      explanation: "Mesurer constamment son bien-être peut générer une obsession de performance."
    },
    {
      title: "Méditation civique - Le commun au-delà de l'intérêt",
      content: "Lorsque les historiens cherchent à comprendre pourquoi certaines sociétés politiques entrent dans une crise profonde de légitimité et finissent par se fragmenter, leurs analyses mettent généralement en avant des facteurs matériels spectaculaires : récession économique prolongée, chômage massif, faillite des finances publiques ou rivalités géopolitiques extérieures. Ces secousses jouent incontestablement un rôle accélérateur décisif.\n\nPourtant, cette méditation civique invite à prêter attention à un symptôme d'érosion beaucoup plus sourd et intérieur qui précède souvent l'effondrement visible des institutions. Une communauté politique se désagrège d'abord moralement le jour où le lien imaginaire unissant des citoyens qui ne se rencontreront jamais commence à se dénouer en silence.\n\nCe basculement s'opère lorsque chacun, enfermé dans une comptabilité strictement privée de ses avantages immédiats, cesse de concevoir que le destin d'une école située dans un quartier éloigné, la qualité des soins offerts dans une région rurale ou la dignité de compatriotes inconnus le concernent tout autant que le seuil de sa propre porte.\n\nDès lors que l'impôt ou l'infrastructure publique n'est plus perçu comme un patrimoine partagé mais comme une ponction suspecte profitant à d'autres, le repli égoïste dissout le sentiment d'appartenance commune sans lequel nulle cité libre ne peut traverser durablement les épreuves de l'histoire.",
      questionText: "Quel symptôme profond d'érosion civique décrit cette conclusion ?",
      options: [
        { id: "A", text: "Le repli sur l'intérêt strictement privé qui dissout le sentiment d'appartenance commune." },
        { id: "B", text: "La construction excessive d'écoles dans les quartiers éloignés." },
        { id: "C", text: "L'engagement massif des citoyens pour l'intérêt général." },
        { id: "D", text: "Le financement public des infrastructures communes." }
      ],
      correct: "A",
      explanation: "La cité vit de la solidarité envers ce qui dépasse le cercle immédiat."
    }
  ]
};
