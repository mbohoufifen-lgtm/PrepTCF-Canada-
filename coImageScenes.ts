import { COQuestion } from "../types";
import imgBoulangerie from "../assets/images/co_boulangerie_scene_1794578289400.jpg";
import imgGareTrain from "../assets/images/co_gare_train_scene_1794578289906.jpg";
import imgBibliotheque from "../assets/images/co_bibliotheque_scene_1794578290068.jpg";
import imgCabinetMedical from "../assets/images/co_cabinet_medical_scene_1794578292151.jpg";
import imgBureauReunion from "../assets/images/co_bureau_reunion_scene_1796205028612.jpg";
import imgSupermarcheCaisse from "../assets/images/co_supermarche_caisse_scene_1796205030856.jpg";
import imgRestaurantCafe from "../assets/images/co_restaurant_cafe_scene_1796205029145.jpg";
import imgParcSport from "../assets/images/co_parc_sport_scene_1796205029898.jpg";
import imgSalleCours from "../assets/images/co_salle_cours_scene_1796205031155.jpg";
import imgGuichetBanque from "../assets/images/co_guichet_banque_scene_1796205030139.jpg";

export type COImageSceneKey =
  | "boulangerie"
  | "gare"
  | "bibliotheque"
  | "clinique"
  | "bureau"
  | "supermarche"
  | "restaurant"
  | "parc"
  | "salle_cours"
  | "guichet_banque";

interface ImageVariantOption {
  text: string;
  speakerRole: string;
  speakerGender: "female" | "male";
}

interface ImageVariant {
  context: string;
  script: string;
  questionText: string;
  options: [ImageVariantOption, ImageVariantOption, ImageVariantOption, ImageVariantOption];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const CO_IMAGE_SCENES: Record<
  COImageSceneKey,
  { url: string; alt: string; variants: [ImageVariant, ImageVariant, ImageVariant] }
> = {
  boulangerie: {
    url: imgBoulangerie,
    alt: "Un boulanger derrière son comptoir tend un sac en papier à une cliente souriante devant des viennoiseries.",
    variants: [
      {
        context: "Situation visuelle — À la boulangerie",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Tenez madame, voici votre commande !",
            speakerRole: "Le boulanger",
            speakerGender: "male",
          },
          {
            text: "Vous pouvez taper votre code sur le terminal, s'il vous plaît.",
            speakerRole: "Le boulanger",
            speakerGender: "male",
          },
          {
            text: "Lequel voulez-vous dans la vitrine ? Celui-ci ?",
            speakerRole: "Le boulanger",
            speakerGender: "male",
          },
          {
            text: "Merci pour ce grand gobelet de café à emporter !",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
        ],
        correctIndex: 0,
        explanation:
          "Le boulanger tend directement le sachet déjà préparé ; aucun terminal de paiement ni gobelet de café n'est présent, et il ne montre rien dans la vitrine.",
      },
      {
        context: "Situation visuelle — Au comptoir du boulanger",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Excusez-moi, c'est combien la baguette tout là-haut ?",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Merci beaucoup monsieur, bonne journée !",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Attendez, je cherche encore ma monnaie dans mon sac.",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Désolé madame, nous venons juste de fermer.",
            speakerRole: "Le boulanger",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "La cliente sourit en tendant la main pour récupérer son sachet et conclure l'achat ; elle ne regarde pas l'étagère du haut et ne fouille pas dans son sac.",
      },
      {
        context: "Situation visuelle — Boutique alimentaire",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Voilà pour vous madame, régalez-vous bien !",
            speakerRole: "Le boulanger",
            speakerGender: "male",
          },
          {
            text: "Hum, je goûte tout de suite un croissant ici.",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Non merci, je vais plutôt m'asseoir à une table.",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Patientez deux minutes, je finis d'emballer vos pains.",
            speakerRole: "Le boulanger",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "Le paquet est déjà prêt et remis à la cliente debout devant le comptoir.",
      },
    ],
  },
  gare: {
    url: imgGareTrain,
    alt: "Un homme et une femme avec des valises à roulettes lèvent la tête vers le panneau des départs dans un hall de gare.",
    variants: [
      {
        context: "Situation visuelle — Dans le hall de la gare",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Regarde là-haut, notre train va bientôt s'afficher !",
            speakerRole: "La voyageuse",
            speakerGender: "female",
          },
          {
            text: "Tu as bien notre billet imprimé juste ici ?",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
          {
            text: "Quelle heure est-il ? Attends, je vérifie sur ma montre.",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
          {
            text: "Tiens, regarde l'horaire sur mon téléphone.",
            speakerRole: "La voyageuse",
            speakerGender: "female",
          },
        ],
        correctIndex: 0,
        explanation:
          "Les deux voyageurs lèvent la tête vers le panneau des départs en hauteur ; aucun ne consulte de billet papier, de montre ou de téléphone.",
      },
      {
        context: "Situation visuelle — Attente du train",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Dépêche-toi, regarde là où je montre tout au fond !",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
          {
            text: "On attend encore un instant que la voie apparaisse.",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
          {
            text: "Zut, ma valise est coincée, aide-moi à la fermer !",
            speakerRole: "La voyageuse",
            speakerGender: "female",
          },
          {
            text: "Vite, courons directement vers les portes du train !",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "Ils patientent calmement debout sous le tableau d'affichage ; l'homme garde les mains dans ses poches sans rien pointer ni courir.",
      },
      {
        context: "Situation visuelle — Départ en gare",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Passe ton billet sur le portique devant nous.",
            speakerRole: "La voyageuse",
            speakerGender: "female",
          },
          {
            text: "Viens t'asseoir sur ce banc en attendant.",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
          {
            text: "Dès que notre quai s'affiche, je suis prête à partir !",
            speakerRole: "La voyageuse",
            speakerGender: "female",
          },
          {
            text: "Où sont passés tes bagages ? Tu n'as plus ta valise ?",
            speakerRole: "Le voyageur",
            speakerGender: "male",
          },
        ],
        correctIndex: 2,
        explanation:
          "La voyageuse tient déjà la poignée de sa valise prête et lève les yeux vers l'affichage des départs.",
      },
    ],
  },
  bibliotheque: {
    url: imgBibliotheque,
    alt: "Une femme et un homme âgé assis à une table de bibliothèque lisent et écrivent dans leurs cahiers.",
    variants: [
      {
        context: "Situation visuelle — À la bibliothèque",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Ce passage est très utile, je le note tout de suite.",
            speakerRole: "La lectrice",
            speakerGender: "female",
          },
          {
            text: "Je n'ai rien pour écrire aujourd'hui, je lis juste.",
            speakerRole: "Le lecteur",
            speakerGender: "male",
          },
          {
            text: "Mon ordinateur rame un peu, je tape mes notes lentement.",
            speakerRole: "La lectrice",
            speakerGender: "female",
          },
          {
            text: "Où est passé le livre que j'avais emprunté ?",
            speakerRole: "Le lecteur",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "Les deux lecteurs ont chacun un livre ouvert et un stylo pour prendre des notes ; il n'y a aucun ordinateur portable.",
      },
      {
        context: "Situation visuelle — Salle de lecture",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Approche-toi qu'on discute de ce chapitre ensemble !",
            speakerRole: "La lectrice",
            speakerGender: "female",
          },
          {
            text: "Chacun avance bien de son côté, c'est très calme ici.",
            speakerRole: "Le lecteur",
            speakerGender: "male",
          },
          {
            text: "Hum, ce café est encore bien chaud !",
            speakerRole: "Le lecteur",
            speakerGender: "male",
          },
          {
            text: "Mes yeux fatiguent, j'enlève mes lunettes deux minutes.",
            speakerRole: "La lectrice",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "Ils travaillent tous deux en silence tête baissée sur leur cahier, sans boire dans la tasse ni retirer leurs lunettes.",
      },
      {
        context: "Situation visuelle — Travail et révision",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Mes lunettes glissent tout le temps, je n'y vois rien !",
            speakerRole: "Le lecteur",
            speakerGender: "male",
          },
          {
            text: "J'ai presque fini de recopier cette page.",
            speakerRole: "La lectrice",
            speakerGender: "female",
          },
          {
            text: "Allez, je range mes affaires, on s'en va.",
            speakerRole: "La lectrice",
            speakerGender: "female",
          },
          {
            text: "Regarde par la fenêtre comme le temps change vite !",
            speakerRole: "Le lecteur",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "La lectrice continue de recopier des notes sur son cahier ouvert pendant que l'homme écrit face à elle.",
      },
    ],
  },
  clinique: {
    url: imgCabinetMedical,
    alt: "Une patiente tenant son dossier fermé parle avec une réceptionniste souriante à l'accueil d'une clinique.",
    variants: [
      {
        context: "Situation visuelle — Accueil médical",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Bonjour madame, j'ai bien apporté mon dossier avec moi.",
            speakerRole: "La patiente",
            speakerGender: "female",
          },
          {
            text: "Tenez madame, prenez ma chemise beige tout de suite.",
            speakerRole: "La patiente",
            speakerGender: "female",
          },
          {
            text: "Un instant, je tape votre nom sur le clavier.",
            speakerRole: "La réceptionniste",
            speakerGender: "female",
          },
          {
            text: "Donnez-moi un stylo s'il vous plaît, je vais signer ici.",
            speakerRole: "La patiente",
            speakerGender: "female",
          },
        ],
        correctIndex: 0,
        explanation:
          "La patiente garde son dossier fermé contre elle pendant que l'hôtesse sourit sans toucher au clavier ni tendre de stylo.",
      },
      {
        context: "Situation visuelle — Réception de la clinique",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Ne quittez pas, je finis d'abord cet appel important.",
            speakerRole: "La réceptionniste",
            speakerGender: "female",
          },
          {
            text: "Bonjour madame, votre rendez-vous est bien confirmé !",
            speakerRole: "La réceptionniste",
            speakerGender: "female",
          },
          {
            text: "Asseyez-vous là-bas sur les chaises que je vous montre.",
            speakerRole: "La réceptionniste",
            speakerGender: "female",
          },
          {
            text: "Je feuillette votre dossier ouvert pour vérifier vos examens.",
            speakerRole: "La réceptionniste",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "La réceptionniste accueille la visiteuse avec le sourire, mains jointes, sans téléphoner ni ouvrir de dossier.",
      },
      {
        context: "Situation visuelle — Rendez-vous médical",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Attendez, j'ouvre mon dossier pour vous sortir l'ordonnance.",
            speakerRole: "La patiente",
            speakerGender: "female",
          },
          {
            text: "Parfait, merci ! Est-ce que je peux déjà patienter ici ?",
            speakerRole: "La patiente",
            speakerGender: "female",
          },
          {
            text: "Mince, je fouille dans mon sac, je ne trouve plus ma carte !",
            speakerRole: "La patiente",
            speakerGender: "female",
          },
          {
            text: "Voici votre nouvelle carte de rendez-vous, prenez-la.",
            speakerRole: "La réceptionniste",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "La patiente sourit en gardant son dossier fermé contre elle, sans fouiller dans son sac ni l'ouvrir.",
      },
    ],
  },
  bureau: {
    url: imgBureauReunion,
    alt: "Une collègue montre un élément à l'écran d'un ordinateur portable pendant que son collègue écoute attentivement.",
    variants: [
      {
        context: "Situation visuelle — Réunion de travail",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Tu vois cette partie à l'écran ? Il faut qu'on l'ajuste.",
            speakerRole: "La collègue",
            speakerGender: "female",
          },
          {
            text: "Regarde plutôt ce que je trace sur cette feuille imprimée !",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
          {
            text: "Donne-moi deux minutes, je note tes idées sur le bloc-notes.",
            speakerRole: "La collègue",
            speakerGender: "female",
          },
          {
            text: "Pousse-toi un peu, je tape tout de suite la correction.",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "La collègue commente l'écran de l'ordinateur portable pendant que l'homme écoute attentivement sans toucher ni stylo ni clavier.",
      },
      {
        context: "Situation visuelle — Échange d'équipe",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Faisons une pause, je finis d'abord ma tasse de café.",
            speakerRole: "La collègue",
            speakerGender: "female",
          },
          {
            text: "Voilà comment j'ai structuré toute la présentation d'aujourd'hui.",
            speakerRole: "La collègue",
            speakerGender: "female",
          },
          {
            text: "Bravo ! Serrons-nous la main pour ce beau succès !",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
          {
            text: "Passe-moi ce rapport papier que je le lise de plus près.",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "La collègue présente son travail à l'écran ; personne ne boit de café, ne se serre la main ni ne tient de feuilles.",
      },
      {
        context: "Situation visuelle — Au bureau",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "C'est très clair, continue, je t'écoute !",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
          {
            text: "Excuse-moi une seconde, je reçois un message sur mon téléphone.",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
          {
            text: "Bon, on s'arrête là, je ferme l'ordinateur.",
            speakerRole: "La collègue",
            speakerGender: "female",
          },
          {
            text: "Attends, j'agrandis ce graphique du doigt sur l'écran.",
            speakerRole: "Le collègue",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "Le collègue reste attentif devant l'écran ouvert, sans consulter de téléphone ni toucher à l'ordinateur.",
      },
    ],
  },
  supermarche: {
    url: imgSupermarcheCaisse,
    alt: "Un client présente sa carte sans contact au terminal pendant que la caissière scanne des légumes frais.",
    variants: [
      {
        context: "Situation visuelle — À la caisse du supermarché",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Je paie par carte sans contact, s'il vous plaît.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Attendez, je tape mon code à quatre chiffres sur les touches.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Je pèse d'abord ces bananes avant de passer le reste.",
            speakerRole: "La caissière",
            speakerGender: "female",
          },
          {
            text: "Tenez madame, voici la monnaie en espèces.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "Le client présente sa carte bancaire rouge sans contact au-dessus du lecteur pendant que la caissière scanne les légumes.",
      },
      {
        context: "Situation visuelle — Achats alimentaires",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Voici votre ticket de caisse, bonne journée !",
            speakerRole: "La caissière",
            speakerGender: "female",
          },
          {
            text: "Encore ces légumes verts et ce sera tout pour vous !",
            speakerRole: "La caissière",
            speakerGender: "female",
          },
          {
            text: "Je commence déjà à ranger les poivrons dans mon sac en toile.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Mince, le lecteur ne marche pas, je tape les codes à la main.",
            speakerRole: "La caissière",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "La caissière scanne les légumes frais sur le tapis avec sa douchette ; le client garde son sac sur l'épaule et le ticket n'est pas encore imprimé.",
      },
      {
        context: "Situation visuelle — Passage en caisse",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Je pose mon grand sac en toile sur le tapis roulant.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Dites-moi quand je peux approcher ma carte du lecteur !",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Prenez ces poivrons rouges avec une pince, c'est plus propre.",
            speakerRole: "La caissière",
            speakerGender: "female",
          },
          {
            text: "Excusez-moi, il y a une erreur sur mon ticket imprimé.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "Le client tient sa carte prête au-dessus du terminal et garde son sac réutilisable à l'épaule.",
      },
    ],
  },
  restaurant: {
    url: imgRestaurantCafe,
    alt: "Sur la terrasse d'un café, un serveur sert une tasse pendant qu'une cliente sourit en discutant.",
    variants: [
      {
        context: "Situation visuelle — Terrasse de café",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Voici votre café ! Je vous apporte le reste tout de suite.",
            speakerRole: "Le serveur",
            speakerGender: "male",
          },
          {
            text: "Alors, qu'est-ce qui vous ferait plaisir ce matin ? Je note !",
            speakerRole: "Le serveur",
            speakerGender: "male",
          },
          {
            text: "Excusez-moi, ce plateau est vraiment trop lourd pour une seule main.",
            speakerRole: "Le serveur",
            speakerGender: "male",
          },
          {
            text: "Qui a commandé cette grande carafe d'eau fraîche ?",
            speakerRole: "Le serveur",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "Le serveur pose déjà le café sur la table tout en tenant son plateau ; la commande est déjà prise.",
      },
      {
        context: "Situation visuelle — Service en extérieur",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Santé ! Levons nos verres d'eau ensemble !",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Comme je te le disais... oh, merci pour le café !",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Hmm, je bois déjà une grande gorgée de mon café.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Regarde vite ce message sur mon téléphone !",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "La cliente sourit en discutant pendant que le serveur apporte la tasse ; personne ne trinque ni ne regarde de téléphone.",
      },
      {
        context: "Situation visuelle — Au bistro",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "L'addition s'il vous plaît, je paie par carte !",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Je pose votre tasse ici et je vous sers votre croissant !",
            speakerRole: "Le serveur",
            speakerGender: "male",
          },
          {
            text: "Merci, je prends le croissant directement sur votre plateau.",
            speakerRole: "La cliente",
            speakerGender: "female",
          },
          {
            text: "Vous avez terminé ? Je débarrasse vos tasses vides.",
            speakerRole: "Le serveur",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "Le serveur apporte le café et le croissant sur son plateau ; il n'encaisse pas l'addition et ne débarrasse pas encore.",
      },
    ],
  },
  parc: {
    url: imgParcSport,
    alt: "Deux femmes font du jogging dans un parc pendant qu'une famille promène un chien en laisse derrière elles.",
    variants: [
      {
        context: "Situation visuelle — Jogging au parc",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Allez, on garde un bon rythme jusqu'au bout de l'allée !",
            speakerRole: "La première coureuse",
            speakerGender: "female",
          },
          {
            text: "Arrêtons-nous un instant pour boire une gorgée d'eau.",
            speakerRole: "La deuxième coureuse",
            speakerGender: "female",
          },
          {
            text: "Attends, je vérifie notre temps sur ma montre !",
            speakerRole: "La première coureuse",
            speakerGender: "female",
          },
          {
            text: "Zut, mon lacet est défait, il faut que je m'arrête !",
            speakerRole: "La deuxième coureuse",
            speakerGender: "female",
          },
        ],
        correctIndex: 0,
        explanation:
          "Les deux coureuses maintiennent leur foulée côte à côte sans s'arrêter, sans bouteille et sans consulter de montre.",
      },
      {
        context: "Situation visuelle — Promenade d'automne",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Étirons-nous d'abord les bras bien haut avant de commencer.",
            speakerRole: "La première coureuse",
            speakerGender: "female",
          },
          {
            text: "C'est sympa de courir ici ! Regarde derrière, la petite promène son chien en laisse.",
            speakerRole: "La deuxième coureuse",
            speakerGender: "female",
          },
          {
            text: "Regarde ce chien qui court sans laisse devant la famille !",
            speakerRole: "La deuxième coureuse",
            speakerGender: "female",
          },
          {
            text: "Désolée, je dois répondre au téléphone tout en courant.",
            speakerRole: "La première coureuse",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "Les deux sportives courent en se regardant avec le sourire tandis qu'à l'arrière-plan une fillette tient le chien en laisse.",
      },
      {
        context: "Situation visuelle — Sport en plein air",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Marchons tranquillement en papotant sous les arbres.",
            speakerRole: "La deuxième coureuse",
            speakerGender: "female",
          },
          {
            text: "Quel bel automne pour courir ! Même cette famille se promène derrière nous.",
            speakerRole: "La première coureuse",
            speakerGender: "female",
          },
          {
            text: "Regarde la petite fille qui porte le chien dans ses bras !",
            speakerRole: "La première coureuse",
            speakerGender: "female",
          },
          {
            text: "Attends, je remets mes écouteurs qui n'arrêtent pas de tomber.",
            speakerRole: "La deuxième coureuse",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "Les deux amies font du jogging dans l'allée pendant qu'une famille marche avec un chien tenu en laisse derrière elles.",
      },
    ],
  },
  salle_cours: {
    url: imgSalleCours,
    alt: "Une professeure explique un graphique au tableau blanc devant des étudiants qui prennent des notes.",
    variants: [
      {
        context: "Situation visuelle — En classe",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Observez bien cette courbe au tableau, c'est le point clé.",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
          {
            text: "J'efface tout ce schéma, vous avez fini de copier ?",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
          {
            text: "Pardon madame, je lève la main pour vous poser une question !",
            speakerRole: "L'étudiant",
            speakerGender: "male",
          },
          {
            text: "Asseyez-vous, je reste à mon bureau pour lire la suite.",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
        ],
        correctIndex: 0,
        explanation:
          "L'enseignante est debout au tableau et désigne une courbe au feutre ; aucun étudiant ne lève la main.",
      },
      {
        context: "Situation visuelle — Séminaire universitaire",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Formons de petits groupes pour discuter face à face.",
            speakerRole: "L'étudiant",
            speakerGender: "male",
          },
          {
            text: "Je prends tout en note sur mon ordinateur pendant le cours.",
            speakerRole: "L'étudiant",
            speakerGender: "male",
          },
          {
            text: "Super, le cours est fini, je range mon ordinateur !",
            speakerRole: "L'étudiant",
            speakerGender: "male",
          },
          {
            text: "Faites passer ces feuilles imprimées aux rangs du fond.",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "Les étudiants sont tournés vers le tableau et prennent des notes sur ordinateur et cahier pendant l'exposé.",
      },
      {
        context: "Situation visuelle — Exposé au tableau",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "J'attends en silence que l'un d'entre vous veuille bien répondre.",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
          {
            text: "Bravo madame ! Tout le monde applaudit votre présentation !",
            speakerRole: "L'étudiant",
            speakerGender: "male",
          },
          {
            text: "Cette évolution s'explique facilement par ces deux facteurs.",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
          {
            text: "Approchez, je corrige cet exercice sur votre tablette.",
            speakerRole: "La professeure",
            speakerGender: "female",
          },
        ],
        correctIndex: 2,
        explanation:
          "La professeure explique activement le graphique au tableau devant la classe attentive.",
      },
    ],
  },
  guichet_banque: {
    url: imgGuichetBanque,
    alt: "Une conseillère explique un document à un client qui tient son passeport ouvert au guichet.",
    variants: [
      {
        context: "Situation visuelle — Au guichet",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Vérifiez bien cette ligne pendant que vous gardez votre passeport ouvert.",
            speakerRole: "La conseillère",
            speakerGender: "female",
          },
          {
            text: "Passez-moi votre stylo s'il vous plaît, je signe ici tout de suite.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Donnez-moi votre passeport, je vais y mettre le tampon officiel.",
            speakerRole: "La conseillère",
            speakerGender: "female",
          },
          {
            text: "Je glisse mon passeport fermé sous la vitre vers vous.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
        ],
        correctIndex: 0,
        explanation:
          "La conseillère montre une ligne du formulaire avec son stylo pendant que le client maintient son passeport ouvert.",
      },
      {
        context: "Situation visuelle — Rendez-vous administratif",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "Tournez l'écran vers vous pour taper votre adresse vous-même.",
            speakerRole: "La conseillère",
            speakerGender: "female",
          },
          {
            text: "Cette rubrique doit correspondre exactement à votre passeport.",
            speakerRole: "La conseillère",
            speakerGender: "female",
          },
          {
            text: "Oups, j'ai oublié mon passeport à la maison aujourd'hui.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Voici une grande enveloppe fermée que je vous remets.",
            speakerRole: "La conseillère",
            speakerGender: "female",
          },
        ],
        correctIndex: 1,
        explanation:
          "L'employée explique les détails du formulaire face au client qui tient bien son passeport ouvert.",
      },
      {
        context: "Situation visuelle — Démarches bancaires",
        script: "Regardez l'image attentivement et choisissez la bonne réponse.",
        questionText: "Regardez l'image attentivement et choisissez la bonne réponse.",
        options: [
          {
            text: "J'écris mon numéro directement sur cette chemise beige.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "J'ai tout apporté dans ce dossier, quel autre document faut-il vérifier ?",
            speakerRole: "Le client",
            speakerGender: "male",
          },
          {
            text: "Notre rendez-vous est terminé, je range tous vos papiers.",
            speakerRole: "La conseillère",
            speakerGender: "female",
          },
          {
            text: "Attendez deux secondes, je suis encore au téléphone.",
            speakerRole: "Le client",
            speakerGender: "male",
          },
        ],
        correctIndex: 1,
        explanation:
          "Le client tient son passeport ouvert au-dessus de son dossier beige et échange attentivement avec l'agente.",
      },
    ],
  },
};

const LETTERS: ["A", "B", "C", "D"] = ["A", "B", "C", "D"];

// Training series 1..5 use distinct scene combinations + variants 0/1 (0 overlap across training!)
const TRAINING_SCENE_MAP: Record<number, [COImageSceneKey, COImageSceneKey, COImageSceneKey, COImageSceneKey]> = {
  1: ["boulangerie", "gare", "bureau", "clinique"],
  2: ["supermarche", "restaurant", "bibliotheque", "parc"],
  3: ["guichet_banque", "salle_cours", "boulangerie", "gare"],
  4: ["clinique", "bureau", "supermarche", "restaurant"],
  5: ["parc", "bibliotheque", "guichet_banque", "salle_cours"],
};

// Special Real Exam series 27..31 match their exact subject matter
const SPECIAL_EXAM_SCENE_MAP: Record<number, [COImageSceneKey, COImageSceneKey, COImageSceneKey, COImageSceneKey]> = {
  27: ["guichet_banque", "supermarche", "clinique", "boulangerie"],
  28: ["bureau", "guichet_banque", "restaurant", "gare"],
  29: ["salle_cours", "parc", "bibliotheque", "clinique"],
  30: ["bibliotheque", "restaurant", "salle_cours", "parc"],
  31: ["guichet_banque", "gare", "supermarche", "boulangerie"],
};

export const OFFICIAL_EXAM_SCENE_LIST: [
  COImageSceneKey,
  COImageSceneKey,
  COImageSceneKey,
  COImageSceneKey,
] = ["bureau", "guichet_banque", "restaurant", "gare"];

const ALL_SCENE_KEYS: COImageSceneKey[] = [
  "guichet_banque",
  "bureau",
  "supermarche",
  "restaurant",
  "parc",
  "salle_cours",
  "boulangerie",
  "gare",
  "bibliotheque",
  "clinique",
];

function getSceneSelection(seriesNum: number, qNum: number): { sceneKey: COImageSceneKey; variantIdx: 0 | 1 | 2 } {
  if (seriesNum >= 1 && seriesNum <= 5) {
    const order = TRAINING_SCENE_MAP[seriesNum];
    const sceneKey = order[qNum - 1];
    // Series 1 & 2 use variant 0; Series 3, 4, 5 cover scenes not seen in S1/S2 or use variant 1 -> 0 duplicate question+scene in Training!
    const variantIdx: 0 | 1 | 2 = seriesNum <= 2 ? 0 : seriesNum === 3 && qNum <= 2 ? 0 : 1;
    return { sceneKey, variantIdx };
  }

  if (seriesNum >= 27 && seriesNum <= 31) {
    const order = SPECIAL_EXAM_SCENE_MAP[seriesNum];
    const sceneKey = order[qNum - 1];
    // Exclusive variant 2 for Real Exam (or mixed variant for second half)
    const variantIdx: 0 | 1 | 2 = (seriesNum + qNum) % 2 === 0 ? 2 : 0;
    return { sceneKey, variantIdx };
  }

  // Real Exam series 6..26 rotate smoothly across all 10 photographic scenes using predominantly variant 2
  const baseIdx = ((seriesNum - 6) * 4 + (qNum - 1)) % ALL_SCENE_KEYS.length;
  const sceneKey = ALL_SCENE_KEYS[baseIdx];
  const variantIdx: 0 | 1 | 2 = 2;
  return { sceneKey, variantIdx };
}

export function buildImageCOQuestion(params: {
  id: string;
  seriesNum: number;
  qNum: 1 | 2 | 3 | 4;
  themeLabel: string;
  sceneKeyOverride?: COImageSceneKey;
  variantIdxOverride?: 0 | 1 | 2;
  accent?: COQuestion["accent"];
  timeLimitSeconds?: number;
}): COQuestion {
  const auto = getSceneSelection(params.seriesNum, params.qNum);
  const sceneKey = params.sceneKeyOverride || auto.sceneKey;
  const variantIdx = params.variantIdxOverride ?? auto.variantIdx;
  const scene = CO_IMAGE_SCENES[sceneKey];
  const variant = scene.variants[variantIdx] || scene.variants[0];

  const shift = (params.seriesNum * 3 + params.qNum) % 4;
  const rotated = [0, 1, 2, 3].map((i) => variant.options[(i + shift) % 4]);
  const newCorrectIdx = (variant.correctIndex - shift + 4) % 4;

  // Derive distinct scene speakers with gender-appropriate Gemini voices
  const uniqueSpeakers: { name: string; voice: string }[] = [];
  const seenRoles = new Set<string>();
  const usedVoices = new Set<string>();
  for (const opt of rotated) {
    const key = `${opt.speakerRole.toLowerCase()}::${opt.speakerGender}`;
    if (!seenRoles.has(key)) {
      seenRoles.add(key);
      const voicePool = opt.speakerGender === "female" ? ["Kore", "Zephyr"] : ["Fenrir", "Puck"];
      const picked = voicePool.find((v) => !usedVoices.has(v)) || voicePool[0];
      usedVoices.add(picked);
      uniqueSpeakers.push({ name: opt.speakerRole, voice: picked });
    }
  }

  return {
    id: params.id,
    number: params.qNum,
    level: "A1",
    audioType: "dialogue_quotidien",
    audioScript: variant.script,
    questionText: variant.questionText,
    options: rotated.map((opt, oIdx) => ({
      id: LETTERS[oIdx],
      text: opt.text,
      speakerRole: opt.speakerRole,
      speakerGender: opt.speakerGender,
    })),
    correctAnswer: LETTERS[newCorrectIdx],
    explanation: variant.explanation,
    accent: params.accent || (params.qNum % 2 === 0 ? "Métropolitain (France)" : "Canadien (Québécois)"),
    contextNote: `${params.themeLabel} - ${variant.context}`,
    backgroundAtmosphere: "Ambiance scène réelle",
    speakers: uniqueSpeakers.length > 0 ? uniqueSpeakers : [{ name: "Examinateur TCF", voice: "Charon" }],
    imageUrl: scene.url,
    imageAlt: scene.alt,
    isImageQuestion: true,
    timeLimitSeconds: params.timeLimitSeconds ?? 15,
  };
}
