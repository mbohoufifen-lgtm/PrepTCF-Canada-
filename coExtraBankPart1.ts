export interface COVariantItem {
  context: string;
  script: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
}

// 5 distinct authentic variants for questions 1..20 (100 unique CO questions)
export const CO_EXTRA_PART1: Record<number, COVariantItem[]> = {
  1: [
    {
      context: "Message vocal - Bibliothèque municipale",
      script: "Bonjour, la bibliothèque centrale ferme exceptionnellement à 16h30 ce jeudi pour une formation du personnel. Vendredi, nous rouvrirons à 9h00.",
      questionText: "À quelle heure la bibliothèque ferme-t-elle ce jeudi ?",
      options: [
        { id: "A", text: "À 16h30." },
        { id: "B", text: "À 9h00." },
        { id: "C", text: "À 18h00." },
        { id: "D", text: "Elle reste ouverte toute la nuit." }
      ],
      correct: "A",
      explanation: "Le message indique une fermeture exceptionnelle à 16h30 ce jeudi."
    },
    {
      context: "Annonce - Piscine de quartier",
      script: "Chers nageurs, le grand bassin est réservé aux cours scolaires tous les mardis matin de 8h30 à 11h30. Le public peut revenir nager dès midi.",
      questionText: "Quand le public peut-il accéder au grand bassin le mardi ?",
      options: [
        { id: "A", text: "À partir de midi." },
        { id: "B", text: "Dès 8h30." },
        { id: "C", text: "Uniquement après 21h." },
        { id: "D", text: "Toute la matinée." }
      ],
      correct: "A",
      explanation: "Le grand bassin rouvre au public dès midi."
    },
    {
      context: "Message téléphonique - Goûter",
      script: "Allô Lucie, c'est Paul. J'ai acheté deux croissants et une tarte aux pommes pour le goûter. J'arrive chez toi dans dix minutes.",
      questionText: "Qu'a acheté Paul pour le goûter ?",
      options: [
        { id: "A", text: "Deux croissants et une tarte aux pommes." },
        { id: "B", text: "Du pain et du fromage." },
        { id: "C", text: "Un gâteau au chocolat et du jus." },
        { id: "D", text: "Des biscuits salés uniquement." }
      ],
      correct: "A",
      explanation: "Paul apporte deux croissants et une tarte aux pommes."
    },
    {
      context: "Annonce - Clinique dentaire",
      script: "Bonjour Monsieur Bernard, le cabinet du docteur Morin confirme votre rendez-vous le mercredi 14 mai à 10h15. Merci d'arriver dix minutes en avance.",
      questionText: "Quel jour Monsieur Bernard a-t-il rendez-vous ?",
      options: [
        { id: "A", text: "Le mercredi 14 mai." },
        { id: "B", text: "Le lundi 10 mai." },
        { id: "C", text: "Le vendredi 15 mai." },
        { id: "D", text: "Le samedi matin." }
      ],
      correct: "A",
      explanation: "Le rendez-vous est fixé au mercredi 14 mai."
    },
    {
      context: "Message d'accueil - Cinéma du Centre",
      script: "Bienvenue au Cinéma du Centre. La séance de 19h00 pour le film 'Horizons' se déroule en salle 4. Les billets sont en vente au guichet.",
      questionText: "Dans quelle salle est projeté le film à 19h00 ?",
      options: [
        { id: "A", text: "En salle 4." },
        { id: "B", text: "En salle 1." },
        { id: "C", text: "En salle 7." },
        { id: "D", text: "En plein air." }
      ],
      correct: "A",
      explanation: "La projection a lieu en salle 4."
    }
  ],
  2: [
    {
      context: "Invitation entre collègues",
      script: "Salut Nadia, on fête le départ en retraite de Marc vendredi après le travail à 17h30 au café d'en face. Tu viens avec nous ?",
      questionText: "À quelle occasion se retrouvent-ils vendredi ?",
      options: [
        { id: "A", text: "Pour le départ en retraite d'un collègue." },
        { id: "B", text: "Pour accueillir un nouveau directeur." },
        { id: "C", text: "Pour préparer une réunion du lundi." },
        { id: "D", text: "Pour un anniversaire de mariage." }
      ],
      correct: "A",
      explanation: "Ils fêtent le départ en retraite de Marc."
    },
    {
      context: "Message familial",
      script: "Coucou maman, j'ai bien pris le bus de 14h. Ne t'inquiète pas, je passerai acheter du lait et des œufs avant de rentrer.",
      questionText: "Que va faire l'enfant avant de rentrer ?",
      options: [
        { id: "A", text: "Acheter du lait et des œufs." },
        { id: "B", text: "Chercher un colis à la poste." },
        { id: "C", text: "Déposer un ami à l'aéroport." },
        { id: "D", text: "Passer à la pharmacie." }
      ],
      correct: "A",
      explanation: "Il va acheter du lait et des œufs."
    },
    {
      context: "Annonce commerciale - Librairie",
      script: "Aujourd'hui seulement dans notre librairie : recevez un marque-page en bois offert dès 25 dollars d'achat au rayon romans.",
      questionText: "Comment obtenir le cadeau du jour ?",
      options: [
        { id: "A", text: "En dépensant au moins 25 dollars au rayon romans." },
        { id: "B", text: "En achetant un dictionnaire scolaire." },
        { id: "C", text: "En présentant une carte d'étudiant." },
        { id: "D", text: "En venant avant 8h00 du matin." }
      ],
      correct: "A",
      explanation: "Il faut dépenser au moins 25 dollars au rayon romans."
    },
    {
      context: "Répondeur d'un ami",
      script: "Salut David, je suis déjà au stade mais j'ai oublié mon pull dans la voiture. Peux-tu me l'apporter quand tu arrives ?",
      questionText: "Que demande l'ami à David ?",
      options: [
        { id: "A", text: "De lui apporter son pull resté dans la voiture." },
        { id: "B", text: "D'acheter des billets pour le match." },
        { id: "C", text: "De lui prêter ses chaussures de sport." },
        { id: "D", text: "De le rejoindre chez lui après le match." }
      ],
      correct: "A",
      explanation: "Il demande à David d'apporter son pull laissé dans la voiture."
    },
    {
      context: "Message vocal - Atelier vélo",
      script: "Bonjour, votre bicyclette est prête. Nous avons changé le pneu arrière et vérifié les freins. Le montant total est de 32 dollars.",
      questionText: "Qu'a-t-on remplacé sur le vélo ?",
      options: [
        { id: "A", text: "Le pneu arrière." },
        { id: "B", text: "La selle en cuir." },
        { id: "C", text: "Le guidon." },
        { id: "D", text: "La sonnette." }
      ],
      correct: "A",
      explanation: "L'atelier a remplacé le pneu arrière."
    }
  ],
  3: [
    {
      context: "Annonce dans un parc",
      script: "Mesdames et messieurs, le marché fermier s'installe ce samedi matin sur la place des Tilleuls avec des légumes frais et du miel local.",
      questionText: "Où se tient le marché fermier ce samedi ?",
      options: [
        { id: "A", text: "Sur la place des Tilleuls." },
        { id: "B", text: "Devant la gare routière." },
        { id: "C", text: "À l'intérieur du gymnase." },
        { id: "D", text: "Près de la rivière." }
      ],
      correct: "A",
      explanation: "Le marché se trouve sur la place des Tilleuls."
    },
    {
      context: "Dialogue en cafétéria",
      script: "– Bonjour, je voudrais un café allongé et un muffin aux bleuets s'il vous plaît. – Voici, cela fait 5 dollars 50.",
      questionText: "Que commande le client ?",
      options: [
        { id: "A", text: "Un café allongé et un muffin aux bleuets." },
        { id: "B", text: "Un thé vert et un sandwich." },
        { id: "C", text: "Un chocolat chaud et deux biscuits." },
        { id: "D", text: "Un jus d'orange et une salade." }
      ],
      correct: "A",
      explanation: "Il commande un café allongé et un muffin aux bleuets."
    },
    {
      context: "Message d'école primaire",
      script: "Chers parents, n'oubliez pas que la sortie au jardin botanique a lieu demain matin. Préparez un chapeau et une gourde d'eau.",
      questionText: "Que doivent emporter les enfants demain ?",
      options: [
        { id: "A", text: "Un chapeau et une gourde d'eau." },
        { id: "B", text: "Des patins à glace et un bonnet." },
        { id: "C", text: "Un ordinateur portable." },
        { id: "D", text: "Des pinceaux de peinture." }
      ],
      correct: "A",
      explanation: "Les enfants doivent avoir un chapeau et une gourde d'eau."
    },
    {
      context: "Annonce dans un centre sportif",
      script: "Attention, les vestiaires hommes du rez-de-chaussée sont en nettoyage jusqu'à 13h00. Merci d'utiliser les cabines du premier étage.",
      questionText: "Où doivent aller les utilisateurs avant 13h00 ?",
      options: [
        { id: "A", text: "Aux cabines du premier étage." },
        { id: "B", text: "Au sous-sol du bâtiment." },
        { id: "C", text: "Près du parking extérieur." },
        { id: "D", text: "Dans le bureau d'accueil." }
      ],
      correct: "A",
      explanation: "Il faut se diriger vers les cabines du premier étage."
    },
    {
      context: "Message d'un propriétaire",
      script: "Bonjour, je passerai samedi vers 10h00 pour réparer le robinet de la cuisine comme convenu. Dites-moi si cet horaire vous convient.",
      questionText: "Pourquoi le propriétaire vient-il samedi ?",
      options: [
        { id: "A", text: "Pour réparer le robinet de la cuisine." },
        { id: "B", text: "Pour repeindre le salon." },
        { id: "C", text: "Pour livrer un réfrigérateur." },
        { id: "D", text: "Pour récupérer les clés." }
      ],
      correct: "A",
      explanation: "Il vient réparer le robinet de la cuisine."
    }
  ],
  4: [
    {
      context: "Annonce à la patinoire",
      script: "Pour votre sécurité sur la glace, le port du casque est obligatoire pour les enfants de moins de 12 ans. Des casques sont prêtés gratuitement à l'entrée.",
      questionText: "Combien coûte le prêt d'un casque à l'entrée ?",
      options: [
        { id: "A", text: "C'est gratuit." },
        { id: "B", text: "Cinq dollars par heure." },
        { id: "C", text: "Dix dollars de caution." },
        { id: "D", text: "Deux dollars." }
      ],
      correct: "A",
      explanation: "Les casques sont prêtés gratuitement."
    },
    {
      context: "Message d'une voisine",
      script: "Bonjour Monsieur, votre chien aboie depuis une heure dans le jardin. Pouvez-vous vérifier s'il va bien dès que possible ?",
      questionText: "Que signale la voisine ?",
      options: [
        { id: "A", text: "Que le chien aboie depuis une heure." },
        { id: "B", text: "Que la porte d'entrée est ouverte." },
        { id: "C", text: "Qu'un colis a été livré par erreur." },
        { id: "D", text: "Qu'il y a une fuite d'eau." }
      ],
      correct: "A",
      explanation: "Elle signale les aboiements du chien depuis une heure."
    },
    {
      context: "Dialogue en magasin de chaussures",
      script: "– Excusez-moi, avez-vous ces bottes d'hiver en pointure 39 ? – Un instant, je vérifie en réserve. Nous avons encore du 39 en noir.",
      questionText: "Quelle pointure cherche la cliente ?",
      options: [
        { id: "A", text: "Du 39." },
        { id: "B", text: "Du 36." },
        { id: "C", text: "Du 42." },
        { id: "D", text: "Du 40." }
      ],
      correct: "A",
      explanation: "La cliente demande la pointure 39."
    },
    {
      context: "Message de restaurant",
      script: "Bonjour Madame Leblanc, nous confirmons votre table pour quatre personnes ce soir à 20h00 près de la fenêtre.",
      questionText: "Pour combien de personnes la table est-elle réservée ?",
      options: [
        { id: "A", text: "Quatre personnes." },
        { id: "B", text: "Deux personnes." },
        { id: "C", text: "Six personnes." },
        { id: "D", text: "Huit personnes." }
      ],
      correct: "A",
      explanation: "La réservation concerne quatre personnes."
    },
    {
      context: "Annonce dans le métro",
      script: "Prochain arrêt : Place-des-Arts. Correspondance avec la ligne d'autobus 80 vers le nord. Attention à la marche en descendant.",
      questionText: "Avec quelle ligne d'autobus y a-t-il correspondance ?",
      options: [
        { id: "A", text: "La ligne 80." },
        { id: "B", text: "La ligne 15." },
        { id: "C", text: "La ligne 45." },
        { id: "D", text: "La ligne 100." }
      ],
      correct: "A",
      explanation: "Il y a correspondance avec l'autobus 80."
    }
  ],
  5: [
    {
      context: "Dialogue à la réception d'un hôtel",
      script: "– Bonjour, où se trouve l'ascenseur s'il vous plaît ? – Prenez le couloir à gauche après les plantes vertes, juste à côté de la salle de petit-déjeuner.",
      questionText: "Où est situé l'ascenseur ?",
      options: [
        { id: "A", text: "À gauche après les plantes vertes, près du petit-déjeuner." },
        { id: "B", text: "À droite devant la sortie." },
        { id: "C", text: "Au sous-sol près du garage." },
        { id: "D", text: "Au bout du jardin." }
      ],
      correct: "A",
      explanation: "Il est à gauche, à côté de la salle de petit-déjeuner."
    },
    {
      context: "Message d'une amie",
      script: "Coucou Karim, je suis bloquée dans les embouteillages sur l'avenue Royale. Je vais arriver avec un quart d'heure de retard au restaurant.",
      questionText: "Pourquoi l'amie est-elle en retard ?",
      options: [
        { id: "A", text: "Elle est bloquée dans les embouteillages." },
        { id: "B", text: "Elle a raté son train." },
        { id: "C", text: "Elle a oublié l'adresse." },
        { id: "D", text: "Elle travaille tard ce soir." }
      ],
      correct: "A",
      explanation: "Les embouteillages causent son retard."
    },
    {
      context: "Annonce en gare routière",
      script: "Les passagers du car pour Sherbrooke sont invités à embarquer immédiatement au quai numéro 6. Le départ est prévu dans cinq minutes.",
      questionText: "À quel quai part le car pour Sherbrooke ?",
      options: [
        { id: "A", text: "Au quai numéro 6." },
        { id: "B", text: "Au quai numéro 2." },
        { id: "C", text: "Au quai numéro 9." },
        { id: "D", text: "À l'entrée principale." }
      ],
      correct: "A",
      explanation: "L'embarquement a lieu quai numéro 6."
    },
    {
      context: "Dialogue au marché",
      script: "– Bonjour madame, elles sont bonnes vos fraises aujourd'hui ? – Oh oui, elles ont été cueillies ce matin ! Prenez deux barquettes pour six dollars.",
      questionText: "Que met en avant la vendeuse concernant ses fraises ?",
      options: [
        { id: "A", text: "Elles ont été cueillies ce matin." },
        { id: "B", text: "Elles viennent de l'étranger." },
        { id: "C", text: "Elles sont vendues en confiture." },
        { id: "D", text: "Elles sont congelées." }
      ],
      correct: "A",
      explanation: "Les fraises ont été cueillies le matin même."
    },
    {
      context: "Message de salle de sport",
      script: "Bonjour, nous vous informons que le cours de natation de ce soir à 18h30 est maintenu, mais se tiendra dans le bassin d'apprentissage.",
      questionText: "Qu'est-ce qui change pour le cours de ce soir ?",
      options: [
        { id: "A", text: "Le bassin utilisé pour le cours." },
        { id: "B", text: "L'heure de début du cours." },
        { id: "C", text: "Le prix de l'entrée." },
        { id: "D", text: "Le cours est annulé." }
      ],
      correct: "A",
      explanation: "Le cours change uniquement de bassin."
    }
  ],
  6: [
    {
      context: "Message d'agence immobilière",
      script: "Bonjour, l'appartement rue Saint-Denis se visite demain entre 16h00 et 17h30. Apportez vos bulletins de salaire si vous souhaitez déposer un dossier.",
      questionText: "À quel moment peut-on visiter l'appartement demain ?",
      options: [
        { id: "A", text: "Entre 16h00 et 17h30." },
        { id: "B", text: "Le matin dès 8h00." },
        { id: "C", text: "Uniquement le week-end." },
        { id: "D", text: "Après 20h00." }
      ],
      correct: "A",
      explanation: "La visite a lieu de 16h00 à 17h30."
    },
    {
      context: "Dialogue dans un parc",
      script: "– Pardon, à quelle heure ferme le manège pour enfants ? – À 19h00 en semaine, mais jusqu'à 21h00 le samedi et le dimanche.",
      questionText: "À quelle heure ferme le manège le samedi ?",
      options: [
        { id: "A", text: "À 21h00." },
        { id: "B", text: "À 19h00." },
        { id: "C", text: "À 17h00." },
        { id: "D", text: "À minuit." }
      ],
      correct: "A",
      explanation: "Il ferme à 21h00 le week-end."
    },
    {
      context: "Message vocal - Médecin",
      script: "Bonjour Madame Roy, vous devez rester à jeun demain matin avant votre prise de sang à 8h00. Vous pouvez boire uniquement de l'eau.",
      questionText: "Que peut consommer Madame Roy avant sa prise de sang ?",
      options: [
        { id: "A", text: "Uniquement de l'eau." },
        { id: "B", text: "Un café sucré et du pain." },
        { id: "C", text: "Un jus de fruits." },
        { id: "D", text: "Un bol de céréales." }
      ],
      correct: "A",
      explanation: "Seule l'eau est permise avant l'examen."
    },
    {
      context: "Annonce - Salon du livre",
      script: "À 15h00 dans l'espace jeunesse, l'auteure Claire Martin lira des extraits de son dernier album illustré et signera vos livres.",
      questionText: "Que fera Claire Martin à 15h00 ?",
      options: [
        { id: "A", text: "Elle lira des extraits et dédicacera ses livres." },
        { id: "B", text: "Elle donnera un concert de piano." },
        { id: "C", text: "Elle animera un atelier cuisine." },
        { id: "D", text: "Elle fermera les portes du salon." }
      ],
      correct: "A",
      explanation: "Elle lira des extraits et fera des dédicaces."
    },
    {
      context: "Dialogue en pharmacie",
      script: "– Bonjour, ce sirop se prend trois fois par jour après les repas. – Faut-il le garder au réfrigérateur ? – Non, à température ambiante.",
      questionText: "Comment conserver ce sirop ?",
      options: [
        { id: "A", text: "À température ambiante." },
        { id: "B", text: "Au réfrigérateur." },
        { id: "C", text: "Au congélateur." },
        { id: "D", text: "En plein soleil." }
      ],
      correct: "A",
      explanation: "Le pharmacien dit de le garder à température ambiante."
    }
  ],
  7: [
    {
      context: "Annonce - Aéroport",
      script: "Les passagers du vol AC 870 pour Paris sont priés de se présenter porte 34 suite à un changement de salle d'embarquement. Aucun retard n'est prévu.",
      questionText: "Que s'est-il passé pour le vol AC 870 ?",
      options: [
        { id: "A", text: "La porte d'embarquement a changé." },
        { id: "B", text: "Le vol a été annulé." },
        { id: "C", text: "L'avion a trois heures de retard." },
        { id: "D", text: "Les bagages doivent être récupérés." }
      ],
      correct: "A",
      explanation: "Seule la porte d'embarquement a été modifiée."
    },
    {
      context: "Message d'un service client",
      script: "Bonjour, votre nouvelle carte de transport arrivera par courrier d'ici cinq jours. En attendant, conservez votre reçu provisoire lors de vos trajets.",
      questionText: "Que doit faire le client en attendant sa carte ?",
      options: [
        { id: "A", text: "Garder son reçu provisoire sur lui." },
        { id: "B", text: "Acheter un abonnement annuel." },
        { id: "C", text: "Ne pas utiliser les transports." },
        { id: "D", text: "Téléphoner chaque matin." }
      ],
      correct: "A",
      explanation: "Il doit présenter son reçu provisoire durant ses déplacements."
    },
    {
      context: "Dialogue - Location de voiture",
      script: "– Vous préférez la citadine économique ou le modèle hybride ? – Comme nous allons rouler surtout en ville, je prends la citadine.",
      questionText: "Pourquoi le client choisit-il la citadine ?",
      options: [
        { id: "A", text: "Parce qu'il va rouler principalement en ville." },
        { id: "B", text: "Parce qu'il fait du camping en montagne." },
        { id: "C", text: "Parce qu'il voyage à sept personnes." },
        { id: "D", text: "Parce que l'hybride est en panne." }
      ],
      correct: "A",
      explanation: "Ses trajets seront essentiellement urbains."
    },
    {
      context: "Annonce culturelle",
      script: "Le concert gratuit de jazz prévu ce soir au parc Lafontaine est déplacé au centre communautaire en raison des risques d'orage annoncés.",
      questionText: "Pourquoi le concert change-t-il de lieu ?",
      options: [
        { id: "A", text: "À cause d'un risque d'orage." },
        { id: "B", text: "Parce que la salle du parc est petite." },
        { id: "C", text: "À cause d'une panne électrique." },
        { id: "D", text: "Par manque de spectateurs." }
      ],
      correct: "A",
      explanation: "Les risques d'orage motivent ce repli en salle."
    },
    {
      context: "Dialogue entre amis",
      script: "– Tu as pris tes billets d'avion pour les vacances ? – Pas encore, j'attends la confirmation de mes jours de congé par mon chef avant de réserver.",
      questionText: "Pourquoi n'a-t-il pas encore réservé ses billets ?",
      options: [
        { id: "A", text: "Il attend la validation de ses congés au travail." },
        { id: "B", text: "Son passeport est expiré." },
        { id: "C", text: "Les vols sont tous complets." },
        { id: "D", text: "Il préfère voyager en train." }
      ],
      correct: "A",
      explanation: "Il attend la confirmation de ses congés."
    }
  ],
  8: [
    {
      context: "Message d'hôtel",
      script: "Chers clients, notre piscine intérieure sera fermée demain matin pour maintenance, mais le sauna et la salle de sport restent accessibles dès 6h30.",
      questionText: "Quel espace reste ouvert demain matin ?",
      options: [
        { id: "A", text: "Le sauna et la salle de sport." },
        { id: "B", text: "La piscine intérieure." },
        { id: "C", text: "Aucun espace bien-être." },
        { id: "D", text: "Uniquement le restaurant." }
      ],
      correct: "A",
      explanation: "Le sauna et la salle de sport demeurent ouverts."
    },
    {
      context: "Dialogue au pressing",
      script: "– Bonjour, je dépose ce manteau en laine. Y a-t-il une tache ? – Oui, sur la manche gauche. Il sera prêt jeudi après 15h00.",
      questionText: "Quand le client pourra-t-il récupérer son manteau ?",
      options: [
        { id: "A", text: "Jeudi après 15h00." },
        { id: "B", text: "Demain à l'ouverture." },
        { id: "C", text: "Samedi matin." },
        { id: "D", text: "Dans une heure." }
      ],
      correct: "A",
      explanation: "Le manteau sera prêt jeudi après 15h00."
    },
    {
      context: "Bulletin d'information routière",
      script: "Circulation très ralentie sur le pont Jacques-Cartier vers la Rive-Sud suite à un accrochage léger. Privilégiez les transports collectifs.",
      questionText: "Que recommande le bulletin aux conducteurs ?",
      options: [
        { id: "A", text: "D'utiliser les transports collectifs." },
        { id: "B", text: "D'accélérer sur le pont." },
        { id: "C", text: "D'attendre sur la voie de droite." },
        { id: "D", text: "De partir plus tard en avion." }
      ],
      correct: "A",
      explanation: "Il recommande de prendre les transports en commun."
    },
    {
      context: "Message de garderie",
      script: "Bonjour, nous organisons une réunion d'information pour les nouveaux parents le 22 septembre à 18h30. Votre présence est souhaitée.",
      questionText: "À qui s'adresse cette réunion ?",
      options: [
        { id: "A", text: "Aux nouveaux parents d'enfants inscrits." },
        { id: "B", text: "Aux anciens élèves." },
        { id: "C", text: "Aux fournisseurs de repas." },
        { id: "D", text: "Aux professeurs d'université." }
      ],
      correct: "A",
      explanation: "Elle s'adresse aux parents nouvellement inscrits."
    },
    {
      context: "Dialogue à la gare",
      script: "– Ce billet est-il échangeable si je rate mon train ? – Avec le tarif standard, vous pouvez modifier l'horaire sans frais jusqu'à deux heures avant le départ.",
      questionText: "Jusqu'à quand peut-on modifier gratuitement l'horaire ?",
      options: [
        { id: "A", text: "Jusqu'à deux heures avant le départ." },
        { id: "B", text: "Une semaine après le voyage." },
        { id: "C", text: "Jamais." },
        { id: "D", text: "Dix minutes après le départ." }
      ],
      correct: "A",
      explanation: "Le changement sans frais est permis jusqu'à 2h avant le départ."
    }
  ],
  9: [
    {
      context: "Message d'entreprise",
      script: "Attention à toute l'équipe : la mise à jour du serveur aura lieu vendredi à 19h00. Pensez à enregistrer vos documents avant de quitter le bureau.",
      questionText: "Que doivent faire les employés avant de partir vendredi ?",
      options: [
        { id: "A", text: "Enregistrer leurs documents." },
        { id: "B", text: "Rapporter leur ordinateur." },
        { id: "C", text: "Travailler jusqu'à minuit." },
        { id: "D", text: "Changer leur mot de passe bancaire." }
      ],
      correct: "A",
      explanation: "Ils doivent sauvegarder leurs fichiers avant 19h00."
    },
    {
      context: "Dialogue au magasin informatique",
      script: "– Mon ordinateur s'éteint tout seul depuis hier. – Cela vient souvent de la batterie. Laissez l'appareil, nous vous ferons un devis gratuit sous 48 heures.",
      questionText: "Que propose le technicien ?",
      options: [
        { id: "A", text: "D'établir un devis gratuit sous 48 heures." },
        { id: "B", text: "De vendre un nouvel écran." },
        { id: "C", text: "De réparer en cinq minutes sans ouvrir." },
        { id: "D", text: "De rembourser l'ordinateur." }
      ],
      correct: "A",
      explanation: "Il propose un devis gratuit sous 48 heures."
    },
    {
      context: "Annonce municipale - Collecte",
      script: "Rappel aux citoyens : en raison du jour férié de lundi, la collecte des matières recyclables est reportée à mardi matin dès 7h00.",
      questionText: "Quand aura lieu la collecte cette semaine ?",
      options: [
        { id: "A", text: "Mardi matin à partir de 7h00." },
        { id: "B", text: "Lundi soir à 20h00." },
        { id: "C", text: "Elle est annulée." },
        { id: "D", text: "Mercredi après-midi." }
      ],
      correct: "A",
      explanation: "Elle est reportée au mardi matin à 7h00."
    },
    {
      context: "Dialogue chez le coiffeur",
      script: "– Bonjour Julie, vous vouliez seulement rafraîchir les pointes et garder la longueur ? – Tout à fait, pas plus de deux centimètres.",
      questionText: "Que souhaite la cliente ?",
      options: [
        { id: "A", text: "Couper juste les pointes sur deux centimètres maximum." },
        { id: "B", text: "Changer complètement de couleur." },
        { id: "C", text: "Avoir une coupe très courte." },
        { id: "D", text: "Faire uniquement un brushing." }
      ],
      correct: "A",
      explanation: "Elle souhaite couper deux centimètres maximum."
    },
    {
      context: "Message d'association sportive",
      script: "Les inscriptions aux tournois de tennis d'été ouvrent ce lundi sur notre site web. Les places étant limitées à 32 joueurs, ne tardez pas.",
      questionText: "Comment s'inscrire aux tournois de tennis ?",
      options: [
        { id: "A", text: "En ligne sur le site web dès lundi." },
        { id: "B", text: "Par courrier postal uniquement." },
        { id: "C", text: "Sur place le jour du match." },
        { id: "D", text: "Par fax à la mairie." }
      ],
      correct: "A",
      explanation: "Les inscriptions se font sur le site web."
    }
  ],
  10: [
    {
      context: "Annonce au musée",
      script: "Le musée ferme ses portes dans quinze minutes. Les visiteurs souhaitant acheter un catalogue sont priés de se diriger dès maintenant vers la boutique.",
      questionText: "Que demande-t-on aux personnes désirant acheter un catalogue ?",
      options: [
        { id: "A", text: "D'aller à la boutique dès maintenant." },
        { id: "B", text: "De revenir le mois prochain." },
        { id: "C", text: "De commander par téléphone." },
        { id: "D", text: "De rester deux heures de plus." }
      ],
      correct: "A",
      explanation: "Il faut se rendre immédiatement à la boutique avant la fermeture."
    },
    {
      context: "Dialogue à la poste",
      script: "– Je voudrais envoyer ce document urgent en France. – En envoi prioritaire suivi, il arrivera sous trois à quatre jours ouvrables pour 18 dollars.",
      questionText: "Quel est le délai annoncé pour l'envoi prioritaire ?",
      options: [
        { id: "A", text: "De trois à quatre jours ouvrables." },
        { id: "B", text: "Vingt-quatre heures." },
        { id: "C", text: "Trois semaines." },
        { id: "D", text: "Deux mois." }
      ],
      correct: "A",
      explanation: "Le délai annoncé est de 3 à 4 jours ouvrables."
    },
    {
      context: "Conversation au bureau",
      script: "– As-tu réservé la salle pour notre présentation client ? – Oui, j'ai bloqué 10h à midi et demandé au technicien de vérifier le projecteur.",
      questionText: "Qu'a-t-on demandé au technicien ?",
      options: [
        { id: "A", text: "De vérifier le projecteur." },
        { id: "B", text: "De livrer le déjeuner." },
        { id: "C", text: "De réserver les billets." },
        { id: "D", text: "D'imprimer les cartes." }
      ],
      correct: "A",
      explanation: "Il doit s'assurer que le projecteur fonctionne."
    },
    {
      context: "Annonce radio locale",
      script: "Ce week-end, lors des Journées Portes Ouvertes dans nos conservatoires, assistez gratuitement à des cours d'essai de musique et de théâtre.",
      questionText: "Que peut-on faire lors de cet événement ?",
      options: [
        { id: "A", text: "Essayer gratuitement des cours de musique et de théâtre." },
        { id: "B", text: "Acheter des instruments à moitié prix." },
        { id: "C", text: "Visiter des appartements." },
        { id: "D", text: "Passer un examen d'histoire." }
      ],
      correct: "A",
      explanation: "Des cours d'essai gratuits sont offerts."
    },
    {
      context: "Message d'assurance habitation",
      script: "Votre contrat arrive à échéance le 30 juin. Sauf avis contraire de votre part avant le 15 mai, il sera renouvelé automatiquement.",
      questionText: "Avant quelle date prévenir l'assureur pour ne pas renouveler ?",
      options: [
        { id: "A", text: "Avant le 15 mai." },
        { id: "B", text: "Le 1er juillet." },
        { id: "C", text: "En décembre." },
        { id: "D", text: "Après la facture." }
      ],
      correct: "A",
      explanation: "La date limite d'opposition est le 15 mai."
    }
  ],
  11: [
    {
      context: "Bulletin météo côtier",
      script: "Douceur inhabituelle jusqu'à 16 degrés cet après-midi, avant l'arrivée d'un front froid durant la nuit.",
      questionText: "Quand le refroidissement arrivera-t-il ?",
      options: [
        { id: "A", text: "Pendant la nuit." },
        { id: "B", text: "Dès ce matin." },
        { id: "C", text: "La semaine prochaine." },
        { id: "D", text: "Il fera plus chaud la nuit." }
      ],
      correct: "A",
      explanation: "Le front froid arrive durant la nuit."
    },
    {
      context: "Dialogue en agence bancaire",
      script: "– Je souhaite ouvrir un compte épargne sans frais mensuels. – Nous avons un livret standard ; avez-vous votre justificatif de résidence ?",
      questionText: "Quel document demande le conseiller ?",
      options: [
        { id: "A", text: "Un justificatif de résidence." },
        { id: "B", text: "Un contrat de mariage." },
        { id: "C", text: "Un diplôme universitaire." },
        { id: "D", text: "Un billet de train." }
      ],
      correct: "A",
      explanation: "Il réclame un justificatif de résidence."
    },
    {
      context: "Message d'hôtelier",
      script: "Si vous prenez la navette pour l'aéroport demain avant 6h00, commandez votre panier petit-déjeuner à la réception avant 21h00 ce soir.",
      questionText: "Que doivent faire les voyageurs partant tôt ?",
      options: [
        { id: "A", text: "Réserver leur panier petit-déjeuner avant 21h00." },
        { id: "B", text: "Prendre un taxi privé." },
        { id: "C", text: "Rendre la clé ce soir." },
        { id: "D", text: "Attendre 8h00." }
      ],
      correct: "A",
      explanation: "Ils doivent commander le panier repas avant 21h00."
    },
    {
      context: "Annonce dans un lycée",
      script: "En raison de la réunion pédagogique, tous les cours à partir de 15h00 sont annulés. La cantine fonctionnera normalement à midi.",
      questionText: "Que se passe-t-il aujourd'hui à partir de 15h00 ?",
      options: [
        { id: "A", text: "Les cours sont annulés." },
        { id: "B", text: "Un examen est organisé." },
        { id: "C", text: "La cantine est fermée." },
        { id: "D", text: "Une excursion commence." }
      ],
      correct: "A",
      explanation: "Les cours dès 15h00 sont annulés."
    },
    {
      context: "Dialogue - Réparation automobile",
      script: "– La vidange est terminée, mais nos mécaniciens ont remarqué que vos pneus avant sont très usés. Voulez-vous un forfait ?",
      questionText: "Quel problème supplémentaire le garage signale-t-il ?",
      options: [
        { id: "A", text: "L'usure avancée des pneus avant." },
        { id: "B", text: "Une fissure sur le pare-brise." },
        { id: "C", text: "Une panne de climatisation." },
        { id: "D", text: "Un phare cassé." }
      ],
      correct: "A",
      explanation: "Les pneus avant sont très usés."
    }
  ],
  12: [
    {
      context: "Conversation amicale",
      script: "– Tu prends souvent le vélo pour travailler ? – Oui, avec mon vélo électrique, je mets 20 minutes au lieu de 45 en voiture !",
      questionText: "Quel avantage tire-t-il du vélo électrique ?",
      options: [
        { id: "A", text: "Il gagne beaucoup de temps sur son trajet quotidien." },
        { id: "B", text: "Il n'a pas besoin de casque." },
        { id: "C", text: "Son entreprise double son salaire." },
        { id: "D", text: "Il évite juste le péage." }
      ],
      correct: "A",
      explanation: "Son trajet est réduit de plus de moitié."
    },
    {
      context: "Message universitaire",
      script: "Attention étudiants : durant les examens, la salle de lecture silencieux restera ouverte jusqu'à minuit tous les jours.",
      questionText: "Quelle mesure est prise pendant les examens ?",
      options: [
        { id: "A", text: "Les horaires de la salle de lecture sont prolongés." },
        { id: "B", text: "Le prêt des livres est interdit." },
        { id: "C", text: "La bibliothèque ferme le vendredi." },
        { id: "D", text: "L'accès devient payant." }
      ],
      correct: "A",
      explanation: "La salle silencieux reste ouverte jusqu'à minuit."
    },
    {
      context: "Dialogue au service après-vente",
      script: "– J'ai reçu cette cafetière hier, le réservoir est fêlé. – Présentez votre ticket et nous allons vous l'échanger sur-le-champ.",
      questionText: "Quelle solution propose le vendeur ?",
      options: [
        { id: "A", text: "Un échange immédiat sur présentation du ticket." },
        { id: "B", text: "Une réparation sous six semaines." },
        { id: "C", text: "Un bon d'achat de cinq dollars." },
        { id: "D", text: "Contacter l'usine à l'étranger." }
      ],
      correct: "A",
      explanation: "Un échange immédiat est effectué."
    },
    {
      context: "Annonce culturelle à la radio",
      script: "L'exposition sur les paysages polaires est prolongée jusqu'au 15 novembre face à l'affluence record du public.",
      questionText: "Pourquoi l'exposition est-elle prolongée ?",
      options: [
        { id: "A", text: "Parce qu'elle connaît un grand succès auprès du public." },
        { id: "B", text: "Parce que les travaux ont du retard." },
        { id: "C", text: "Parce que le photographe arrive." },
        { id: "D", text: "Parce que peu de gens sont venus." }
      ],
      correct: "A",
      explanation: "L'affluence record justifie la prolongation."
    },
    {
      context: "Dialogue en gare routière",
      script: "– Ce car va bien jusqu'à Trois-Rivières ? – Oui madame, mais il est semi-direct : il ne s'arrête qu'à Berthierville avant l'arrivée.",
      questionText: "Combien d'arrêts intermédiaires fait ce car ?",
      options: [
        { id: "A", text: "Un seul arrêt à Berthierville." },
        { id: "B", text: "Aucun arrêt." },
        { id: "C", text: "Dix arrêts." },
        { id: "D", text: "Trois arrêts obligatoires." }
      ],
      correct: "A",
      explanation: "Un unique arrêt intermédiaire est prévu."
    }
  ],
  13: [
    {
      context: "Message vocal - Offre d'emploi",
      script: "Bonjour Monsieur Diallo, suite à notre entretien téléphonique, nous aimerions vous rencontrer en personne mardi à 10h30 dans nos locaux.",
      questionText: "Quel est l'objet de cet appel ?",
      options: [
        { id: "A", text: "Convoquer le candidat à un entretien en présentiel." },
        { id: "B", text: "Annoncer la suppression du poste." },
        { id: "C", text: "Demander un passeport." },
        { id: "D", text: "Signer le contrat par téléphone." }
      ],
      correct: "A",
      explanation: "L'entreprise fixe un entretien en personne."
    },
    {
      context: "Dialogue au centre culturel",
      script: "– Peut-on encore s'inscrire au théâtre du jeudi soir ? – Il reste une place, mais vous pouvez assister à la première séance avant de vous engager.",
      questionText: "Que propose le centre culturel ?",
      options: [
        { id: "A", text: "D'essayer une séance avant l'inscription définitive." },
        { id: "B", text: "De payer toute l'année d'avance." },
        { id: "C", text: "D'attendre l'an prochain." },
        { id: "D", text: "De suivre le cours en ligne." }
      ],
      correct: "A",
      explanation: "La première séance sert d'essai."
    },
    {
      context: "Annonce dans un zoo",
      script: "Pour le bien-être des animaux, merci de ne pas utiliser le flash de votre appareil photo près des bassins nocturnes.",
      questionText: "Qu'est-il interdit d'utiliser près des bassins ?",
      options: [
        { id: "A", text: "Le flash des appareils photo." },
        { id: "B", text: "Les poussettes." },
        { id: "C", text: "Les chaussures de randonnée." },
        { id: "D", text: "Les bouteilles d'eau." }
      ],
      correct: "A",
      explanation: "Le flash est proscrit pour ne pas gêner les animaux."
    },
    {
      context: "Conversation téléphonique - Déménagement",
      script: "– Les déménageurs ont confirmé leur arrivée entre 8h00 et 9h00 samedi matin. On a assez de cartons ? – Oui, j'en ai quinze !",
      questionText: "Quand arrivent les déménageurs ?",
      options: [
        { id: "A", text: "Samedi matin entre 8h00 et 9h00." },
        { id: "B", text: "Vendredi soir." },
        { id: "C", text: "Dimanche après-midi." },
        { id: "D", text: "Mardi prochain." }
      ],
      correct: "A",
      explanation: "Ils arrivent samedi entre 8h et 9h."
    },
    {
      context: "Bulletin agricole",
      script: "Grâce aux pluies régulières de juin, les producteurs de bleuets annoncent une récolte abondante dès la mi-juillet, à prix très abordables.",
      questionText: "Quelle est la conséquence des pluies de juin ?",
      options: [
        { id: "A", text: "Une récolte abondante et des prix avantageux." },
        { id: "B", text: "Une pénurie sévère." },
        { id: "C", text: "L'annulation de la cueillette." },
        { id: "D", text: "Une forte hausse des tarifs." }
      ],
      correct: "A",
      explanation: "Les pluies assurent abondance et petits prix."
    }
  ],
  14: [
    {
      context: "Annonce - Traversier",
      script: "En raison des forts vents, la traversée de 14h30 est annulée. Vos billets restent valables pour le prochain départ de 16h30.",
      questionText: "Que doivent faire les passagers de 14h30 ?",
      options: [
        { id: "A", text: "Prendre le départ de 16h30 avec le même billet." },
        { id: "B", text: "Racheter un second titre." },
        { id: "C", text: "Quitter le port." },
        { id: "D", text: "Patienter jusqu'au lendemain." }
      ],
      correct: "A",
      explanation: "Les billets sont valides à 16h30."
    },
    {
      context: "Dialogue en librairie",
      script: "– Je cherche un guide de randonnée sur la Gaspésie. – Celui-ci vient d'être réédité avec de nouvelles cartes détaillées, il coûte 29 dollars.",
      questionText: "Quelle nouveauté propose cette nouvelle édition ?",
      options: [
        { id: "A", text: "De nouvelles cartes détaillées." },
        { id: "B", text: "Un DVD musical." },
        { id: "C", text: "Des bons de réduction." },
        { id: "D", text: "Trois volumes." }
      ],
      correct: "A",
      explanation: "Elle intègre de nouvelles cartes détaillées."
    },
    {
      context: "Message d'une mairie",
      script: "Cet été, la rue Principale deviendra piétonne tous les week-ends de 10h00 à 22h00 afin de favoriser les terrasses et animations familiales.",
      questionText: "À quoi vise la piétonnisation le week-end ?",
      options: [
        { id: "A", text: "À encourager les terrasses et animations familiales." },
        { id: "B", text: "À faciliter les camions de livraison." },
        { id: "C", text: "À construire un parking." },
        { id: "D", text: "À réparer les feux." }
      ],
      correct: "A",
      explanation: "Elle dynamise terrasses et sorties familiales."
    },
    {
      context: "Conversation au travail",
      script: "– Tu peux relire mon rapport avant ce soir ? – Difficile aujourd'hui, j'ai deux réunions jusqu'à 17h, mais je m'en occupe demain à la première heure.",
      questionText: "Quand relira-t-il le rapport ?",
      options: [
        { id: "A", text: "Demain matin dès son arrivée." },
        { id: "B", text: "Dans une heure." },
        { id: "C", text: "La semaine prochaine." },
        { id: "D", text: "Il refuse." }
      ],
      correct: "A",
      explanation: "Il s'en occupe demain à la première heure."
    },
    {
      context: "Annonce - Bénévolat",
      script: "La banque alimentaire recherche des bénévoles chaque mercredi matin pour trier les denrées et préparer les colis pour les familles.",
      questionText: "Quelle tâche attend les bénévoles le mercredi ?",
      options: [
        { id: "A", text: "Trier les denrées et préparer les colis." },
        { id: "B", text: "Cuisiner pour un hôtel." },
        { id: "C", text: "Réparer des camions." },
        { id: "D", text: "Donner des cours de français." }
      ],
      correct: "A",
      explanation: "Le tri alimentaire et la préparation des colis."
    }
  ],
  15: [
    {
      context: "Dialogue à l'office de tourisme",
      script: "– Que faire s'il pleut aujourd'hui ? – Visitez l'aquarium couvert ou le musée d'histoire, tous deux accessibles avec le Pass Ville.",
      questionText: "Quel avantage offre le Pass Ville mentionné ?",
      options: [
        { id: "A", text: "Il donne accès à l'aquarium et au musée d'histoire." },
        { id: "B", text: "Il rembourse l'hôtel." },
        { id: "C", text: "Il loue une voiture gratuite." },
        { id: "D", text: "Il offre un dîner." }
      ],
      correct: "A",
      explanation: "Le pass couvre l'aquarium et le musée."
    },
    {
      context: "Message d'université",
      script: "Les étudiants ayant besoin d'une attestation d'inscription peuvent désormais la télécharger en PDF sur leur portail personnel.",
      questionText: "Comment obtenir l'attestation d'inscription ?",
      options: [
        { id: "A", text: "En la téléchargeant en ligne depuis le portail étudiant." },
        { id: "B", text: "En faisant la queue devant le bureau." },
        { id: "C", text: "Par enveloppe timbrée." },
        { id: "D", text: "Auprès du professeur." }
      ],
      correct: "A",
      explanation: "Elle est disponible en PDF sur le portail."
    },
    {
      context: "Annonce - Sécurité",
      script: "Ceci est un exercice d'évacuation planifié. Empruntez les escaliers de secours dans le calme sans utiliser les ascenseurs.",
      questionText: "Quelle consigne respecter durant cet exercice ?",
      options: [
        { id: "A", text: "Utiliser les escaliers et éviter les ascenseurs." },
        { id: "B", text: "Rester assis à son bureau." },
        { id: "C", text: "Prendre l'ascenseur rapide." },
        { id: "D", text: "Appeler les pompiers." }
      ],
      correct: "A",
      explanation: "Il faut passer par les escaliers."
    },
    {
      context: "Dialogue - Abonnement téléphone",
      script: "– Mon forfait inclut-il Internet en Europe ? – Non, mais vous pouvez activer l'option voyage à 10 dollars uniquement les jours d'utilisation.",
      questionText: "Comment est facturée l'option voyage ?",
      options: [
        { id: "A", text: "Uniquement pour les jours où elle est utilisée." },
        { id: "B", text: "Sur toute l'année." },
        { id: "C", text: "Gratuitement à vie." },
        { id: "D", text: "Un forfait fixe de 300 dollars." }
      ],
      correct: "A",
      explanation: "Le client paie seulement les jours d'usage."
    },
    {
      context: "Message familial",
      script: "Salut Papa, j'ai déposé ma voiture au garage pour les freins. Je rentre en métro, on se retrouve à la maison vers 18h30.",
      questionText: "Comment rentre le locuteur ?",
      options: [
        { id: "A", text: "En métro." },
        { id: "B", text: "Avec sa voiture." },
        { id: "C", text: "À vélo." },
        { id: "D", text: "Avec la voiture de son père." }
      ],
      correct: "A",
      explanation: "Il rentre en métro."
    }
  ],
  16: [
    {
      context: "Interview radio - Commerce de proximité",
      script: "Commerçante : Près de 70 % des bocaux en verre nous reviennent propres, ce qui réduit nos coûts d'emballage et fidélise la clientèle écologiste.",
      questionText: "Quel double bénéfice la commerçante observe-t-elle ?",
      options: [
        { id: "A", text: "Des économies d'emballage et une meilleure fidélisation." },
        { id: "B", text: "Moins de passage en caisse." },
        { id: "C", text: "Une hausse des prix." },
        { id: "D", text: "L'abandon des fruits frais." }
      ],
      correct: "A",
      explanation: "Économies d'emballage et fidélisation client."
    },
    {
      context: "Chronique - Achats groupés",
      script: "Des ménages urbains créent des coopératives d'achat. En commandant en gros auprès des maraîchers, ils paient leurs produits bio jusqu'à 25 % moins cher.",
      questionText: "Comment réduisent-ils le coût des produits bio ?",
      options: [
        { id: "A", text: "En commandant en gros directement aux producteurs." },
        { id: "B", text: "En cultivant sur leurs balcons." },
        { id: "C", text: "En achetant des aliments périmés." },
        { id: "D", text: "En supprimant les légumes." }
      ],
      correct: "A",
      explanation: "Les commandes groupées directes réduisent les prix."
    },
    {
      context: "Témoignage - Formation continue",
      script: "À 42 ans, j'ai suivi des cours du soir en gestion de projet tout en gardant mon emploi. Cette certification m'a permis de devenir chef d'équipe.",
      questionText: "Quel a été l'impact de sa formation ?",
      options: [
        { id: "A", text: "Il a obtenu une promotion comme chef d'équipe." },
        { id: "B", text: "Il a dû quitter son emploi." },
        { id: "C", text: "Il n'a pas trouvé de poste." },
        { id: "D", text: "Il regrette ses études." }
      ],
      correct: "A",
      explanation: "Elle lui a permis de devenir chef d'équipe."
    },
    {
      context: "Débat - Semaine de 4 jours",
      script: "L'adoption de la semaine de quatre jours sans baisse de salaire a fait chuter l'absentéisme de moitié. Les employés planifient leurs tâches avec rigueur.",
      questionText: "Quel résultat l'entreprise a-t-elle constaté ?",
      options: [
        { id: "A", text: "Forte baisse de l'absentéisme et meilleure organisation." },
        { id: "B", text: "Chute brutale de productivité." },
        { id: "C", text: "Départ des ingénieurs." },
        { id: "D", text: "Diminution des salaires." }
      ],
      correct: "A",
      explanation: "Absentéisme réduit de moitié et meilleure planification."
    },
    {
      context: "Reportage - Covoiturage",
      script: "Outre le partage des frais d'essence entre Montréal et Ottawa, les covoitureurs apprécient la convivialité d'un trajet où l'on noue des contacts professionnels.",
      questionText: "Quelle autre raison que le prix motive les covoitureurs ?",
      options: [
        { id: "A", text: "La convivialité et le réseautage professionnel." },
        { id: "B", text: "Conduire plus vite sur l'autoroute." },
        { id: "C", text: "Éviter le contrôle technique." },
        { id: "D", text: "Un wagon-restaurant." }
      ],
      correct: "A",
      explanation: "La dimension conviviale et les rencontres professionnelles."
    }
  ],
  17: [
    {
      context: "Interview - Bibliothèques d'objets",
      script: "Les habitants empruntent outils, tentes de camping et appareils à raclette à la bibliothèque d'objets pour une cotisation annuelle symbolique de 20 dollars.",
      questionText: "Quel est le principe de la bibliothèque d'objets ?",
      options: [
        { id: "A", text: "Emprunter des équipements d'usage occasionnel contre une petite cotisation." },
        { id: "B", text: "Vendre aux enchères des livres." },
        { id: "C", text: "Réparer gratuitement des voitures." },
        { id: "D", text: "Louer des chambres." }
      ],
      correct: "A",
      explanation: "On y emprunte des objets dont on se sert rarement."
    },
    {
      context: "Chronique santé - Sommeil",
      script: "Laisser son téléphone hors de la chambre améliore le sommeil profond dès la première semaine et réduit la fatigue matinale.",
      questionText: "Que conseille l'étude pour mieux dormir ?",
      options: [
        { id: "A", text: "Laisser son téléphone en dehors de la chambre." },
        { id: "B", text: "Regarder des vidéos jusqu'à 2h du matin." },
        { id: "C", text: "Dormir avec des écouteurs." },
        { id: "D", text: "Boire un double expresso le soir." }
      ],
      correct: "A",
      explanation: "Éloigner le téléphone favorise le sommeil profond."
    },
    {
      context: "Reportage - Reconversion industrielle",
      script: "L'ancienne usine textile accueille désormais des ateliers d'artisans et une salle de spectacle. Les habitants saluent la préservation des façades en briques rouges.",
      questionText: "Qu'apprécient particulièrement les riverains ?",
      options: [
        { id: "A", text: "La conservation du patrimoine architectural." },
        { id: "B", text: "La démolition complète du site." },
        { id: "C", text: "Le retour d'une usine polluante." },
        { id: "D", text: "Un centre commercial en verre." }
      ],
      correct: "A",
      explanation: "Ils apprécient la sauvegarde de l'architecture d'origine."
    },
    {
      context: "Témoignage - Apprentissage des langues",
      script: "Avant d'arriver au Canada, j'écoutais des balados québécois tous les matins en répétant à voix haute. Cela m'a vite habitué aux accents locaux.",
      questionText: "Qu'est-ce qui l'a le plus aidé ?",
      options: [
        { id: "A", text: "L'écoute quotidienne de balados et la répétition." },
        { id: "B", text: "La traduction écrite de dictionnaires." },
        { id: "C", text: "La grammaire silencieuse." },
        { id: "D", text: "Les films muets." }
      ],
      correct: "A",
      explanation: "L'écoute régulière de balados a formé son oreille."
    },
    {
      context: "Émission - Loisirs d'hiver",
      script: "Alors que le ski alpin reste coûteux, la raquette et le patinage en forêt connaissent un essor fulgurant pour une fraction du prix.",
      questionText: "Pourquoi ces activités gagnent-elles en popularité ?",
      options: [
        { id: "A", text: "Elles sont beaucoup plus abordables que le ski alpin." },
        { id: "B", text: "Elles se pratiquent sans neige." },
        { id: "C", text: "Elles sont réservées aux athlètes." },
        { id: "D", text: "Les stations ont toutes fermé." }
      ],
      correct: "A",
      explanation: "Leur coût très accessible attire les familles."
    }
  ],
  18: [
    {
      context: "Interview - Architecture climatique",
      script: "Pour éviter les îlots de chaleur, plusieurs villes imposent des toits végétalisés sur les nouveaux immeubles, abaissant la température ambiante jusqu'à trois degrés.",
      questionText: "Quel est le rôle de ces toits végétalisés ?",
      options: [
        { id: "A", text: "Réduire les îlots de chaleur urbains." },
        { id: "B", text: "Produire de l'énergie nucléaire." },
        { id: "C", text: "Servir de piste d'atterrissage." },
        { id: "D", text: "Augmenter la climatisation." }
      ],
      correct: "A",
      explanation: "Ils rafraîchissent l'air urbain en été."
    },
    {
      context: "Chronique emploi - Mentorat",
      script: "Cette banque jumelle les nouveaux immigrants qualifiés avec un mentor chargé d'expliquer les codes implicites du milieu de travail canadien.",
      questionText: "Quelle est la mission principale du mentor ?",
      options: [
        { id: "A", text: "Expliquer les usages et codes implicites du travail local." },
        { id: "B", text: "Rédiger les rapports à la place du collègue." },
        { id: "C", text: "Fournir un logement gratuit." },
        { id: "D", text: "Évaluer les clients." }
      ],
      correct: "A",
      explanation: "Il transmet les codes culturels du travail."
    },
    {
      context: "Débat - Seconde main",
      script: "Longtemps perçue comme une contrainte budgétaire, la mode d'occasion est devenue pour les jeunes un choix créatif et militant contre la surproduction.",
      questionText: "Comment a évolué le regard sur les vêtements d'occasion ?",
      options: [
        { id: "A", text: "C'est devenu un choix esthétique et écologique assumé." },
        { id: "B", text: "Les jeunes désertent les friperies." },
        { id: "C", text: "C'est réservé au théâtre." },
        { id: "D", text: "La qualité a disparu." }
      ],
      correct: "A",
      explanation: "C'est aujourd'hui un choix créatif et responsable."
    },
    {
      context: "Reportage - Télémédecine rurale",
      script: "Dans les villages éloignés, les infirmières collaborent à distance avec des spécialistes urbains, évitant aux patients âgés trois heures de route.",
      questionText: "Quel progrès apporte cette organisation ?",
      options: [
        { id: "A", text: "Elle évite de longs déplacements fatigants aux patients." },
        { id: "B", text: "Elle supprime tous les soins en ville." },
        { id: "C", text: "Elle interdit les visites en personne." },
        { id: "D", text: "Elle remplace le personnel par des robots." }
      ],
      correct: "A",
      explanation: "Les patients n'ont plus à faire de longs trajets."
    },
    {
      context: "Chronique culture - Livres audio",
      script: "Écouter un roman lu par un comédien pendant les trajets transforme les temps morts en véritables moments d'évasion littéraire.",
      questionText: "Qu'apprécie le public dans le livre audio ?",
      options: [
        { id: "A", text: "Mettre à profit ses trajets grâce à une lecture expressive." },
        { id: "B", text: "La disparition du papier." },
        { id: "C", text: "La gratuité totale." },
        { id: "D", text: "Lire sans écouter." }
      ],
      correct: "A",
      explanation: "Il enrichit les trajets grâce aux comédiens."
    }
  ],
  19: [
    {
      context: "Entretien - Vélo d'hiver",
      script: "Le déneigement prioritaire de certains corridors cyclables permet à des milliers de cyclistes de rouler même par moins quinze degrés avec des pneus cloutés.",
      questionText: "Qu'est-ce qui rend le vélo possible en hiver ?",
      options: [
        { id: "A", text: "Le déneigement prioritaire et des pneus adaptés." },
        { id: "B", text: "L'interdiction des voitures." },
        { id: "C", text: "Des pistes chauffantes." },
        { id: "D", text: "La distribution gratuite de vélos." }
      ],
      correct: "A",
      explanation: "Le déneigement et l'équipement adapté assurent la sécurité."
    },
    {
      context: "Chronique - Zéro gaspillage",
      script: "Les rayons anti-gaspillage vendent fruits tachetés et pains de la veille à moitié prix, allégeant la facture alimentaire tout en sauvant de la nourriture.",
      questionText: "Quel avantage en tire le consommateur ?",
      options: [
        { id: "A", text: "Payer 50 % moins cher tout en évitant le gaspillage." },
        { id: "B", text: "Se faire livrer par drone." },
        { id: "C", text: "Recevoir des produits de luxe." },
        { id: "D", text: "Gagner des billets d'avion." }
      ],
      correct: "A",
      explanation: "Il économise moitié prix et limite le gaspillage."
    },
    {
      context: "Reportage - Coworking",
      script: "Pour briser l'isolement des travailleurs autonomes, les cafés-coworking offrent bureau, fibre et café, favorisant l'entraide entre indépendants.",
      questionText: "Pourquoi les indépendants fréquentent-ils ces lieux ?",
      options: [
        { id: "A", text: "Pour rompre l'isolement et échanger entre professionnels." },
        { id: "B", text: "Parce qu'il est interdit de travailler chez soi." },
        { id: "C", text: "Pour passer des concours." },
        { id: "D", text: "Pour dormir entre deux réunions." }
      ],
      correct: "A",
      explanation: "Ils recherchent du lien social et professionnel."
    },
    {
      context: "Témoignage - Jardin collectif",
      script: "En m'occupant d'une parcelle au jardin collectif, je récolte mes tomates mais j'ai surtout appris à connaître mes voisins autour d'échanges de graines.",
      questionText: "Que retient surtout la personne de son expérience ?",
      options: [
        { id: "A", text: "Les liens sociaux créés avec le voisinage." },
        { id: "B", text: "La revente lucrative des tomates." },
        { id: "C", text: "Les conflits entre jardiniers." },
        { id: "D", text: "Le manque d'outils." }
      ],
      correct: "A",
      explanation: "Elle valorise les rencontres avec le voisinage."
    },
    {
      context: "Émission scientifique - Sommeil",
      script: "Les neurologues rappellent qu'un adulte a besoin d'un socle nocturne continu pour consolider la mémoire à long terme, au-delà des courtes siestes.",
      questionText: "Que rappellent les neurologues ?",
      options: [
        { id: "A", text: "Les siestes ne remplacent pas une nuit continue pour la mémoire." },
        { id: "B", text: "Trois heures par nuit suffisent." },
        { id: "C", text: "Le cerveau mémorise mieux sans dormir." },
        { id: "D", text: "Mieux vaut fractionner la nuit en six." }
      ],
      correct: "A",
      explanation: "Une nuit continue reste essentielle à la mémorisation."
    }
  ],
  20: [
    {
      context: "Reportage - Cinéma francophone hors Québec",
      script: "En Acadie comme en Ontario, une nouvelle génération de cinéastes indépendants remporte désormais des prix dans de grands festivals européens.",
      questionText: "Que met en lumière ce reportage ?",
      options: [
        { id: "A", text: "La vitalité et le rayonnement du cinéma franco-canadien hors Québec." },
        { id: "B", text: "La fermeture des salles en Ontario." },
        { id: "C", text: "L'abandon du français au cinéma." },
        { id: "D", text: "Le monopole exclusif d'Hollywood." }
      ],
      correct: "A",
      explanation: "Les réalisateurs acadiens et ontariens brillent à l'international."
    },
    {
      context: "Chronique finance personnelle",
      script: "Avant de signer un bail au Canada, vérifiez si le chauffage est inclus : une mauvaise isolation peut doubler la facture électrique d'hiver.",
      questionText: "Quel conseil donne le chroniqueur aux locataires ?",
      options: [
        { id: "A", text: "Vérifier l'inclusion du chauffage et l'isolation." },
        { id: "B", text: "Refuser le rez-de-chaussée." },
        { id: "C", text: "Payer six mois en espèces." },
        { id: "D", text: "Couper l'électricité en janvier." }
      ],
      correct: "A",
      explanation: "Chauffage inclus et isolation pèsent lourd l'hiver."
    },
    {
      context: "Entretien - Inclusion numérique",
      script: "Nos ateliers gratuits aident les aînés à gérer leurs démarches en ligne et à repérer les courriels frauduleux.",
      questionText: "Quel objectif poursuivent ces ateliers ?",
      options: [
        { id: "A", text: "Gagner en autonomie et en sécurité sur Internet." },
        { id: "B", text: "Apprendre à créer des jeux vidéo." },
        { id: "C", text: "Vendre de vieux téléphones." },
        { id: "D", text: "Supprimer leur accès Internet." }
      ],
      correct: "A",
      explanation: "Aider les seniors à naviguer en toute sécurité."
    },
    {
      context: "Débat - Code vestimentaire à l'école",
      script: "Les partisans estiment qu'il gomme les écarts sociaux, tandis que ses détracteurs y voient une atteinte à la liberté d'expression des jeunes.",
      questionText: "Quel argument avancent les opposants ?",
      options: [
        { id: "A", text: "Il limite l'expression individuelle des élèves." },
        { id: "B", text: "Il augmente les inégalités." },
        { id: "C", text: "Il coûte moins cher." },
        { id: "D", text: "Il rallonge les cours." }
      ],
      correct: "A",
      explanation: "Ils critiquent la restriction de l'expression personnelle."
    },
    {
      context: "Chronique - Réparabilité",
      script: "La loi imposant la disponibilité des pièces détachées pendant sept ans encourage les 'Repair Cafés' où l'on répare soi-même ses appareils.",
      questionText: "Quel changement favorise cette loi ?",
      options: [
        { id: "A", text: "Allonger la durée de vie des appareils grâce à la réparation." },
        { id: "B", text: "Remplacer les téléphones chaque année." },
        { id: "C", text: "Interdire l'achat électronique." },
        { id: "D", text: "Fermer les ateliers bénévoles." }
      ],
      correct: "A",
      explanation: "Disposer de pièces encourage la réparation durable."
    }
  ]
};
