// Les identifiants sont stables pour les sauvegardes. Ajouter une version si l’ordre change.
// Pour chaque paire, la première affirmation soutient la gauche et la seconde la droite.
export const axes = [
  ['Identité', 'Constructivisme', 'Essentialisme', 'Que doit-on à son éducation et que doit-on à sa naissance ?', 'Le vécu et le milieu façonnent les individus.', 'La nature d’un être détermine en grande partie sa conduite.'],
  ['Justice', 'Réhabilitation', 'Punition', 'Que faire de ceux qui ont servi un tyran ?', 'Permettre au coupable de réparer ses torts et de retrouver sa place.', 'Faire subir au coupable une peine à la mesure de sa faute.'],
  ['Traditions', 'Progressisme', 'Conservatisme', 'Faut-il changer les coutumes héritées des anciens ?', 'Ouvrir les institutions et faire évoluer les usages.', 'Préserver les coutumes et l’autorité des anciens.'],
  ['Frontières', 'Internationalisme', 'Nationalisme', 'Jusqu’où va la solidarité entre les peuples ?', 'Partager les responsabilités au-delà des frontières.', 'Défendre en priorité les intérêts de son peuple.'],
  ['Propriété', 'Collectivisme', 'Capitalisme', 'À qui appartiennent les mines, les terres et les ateliers ?', 'Confier les ressources à ceux qui les exploitent ensemble.', 'Reconnaître le droit des propriétaires à disposer de leur capital.'],
  ['Commerce', 'Régulation', 'Laissez-faire', 'Qui fixe les règles du négoce en Azeroth ?', 'Encadrer les échanges pour protéger le bien commun.', 'Laisser les parties fixer librement les termes de leurs contrats.'],
  ['Nature', 'Écologie', 'Productivisme', 'Que peut-on sacrifier pour nourrir et bâtir une cité ?', 'Donner la priorité à la préservation des milieux vivants.', 'Privilégier la production et le développement des cités.'],
  ['Pouvoir', 'Révolution', 'Réformisme', 'Quand faut-il renverser le pouvoir en place ?', 'Rompre avec les institutions pour changer l’ordre établi.', 'Transformer les institutions par étapes et par la négociation.']
]

const groups = [
  [
    'Un orc élevé par des humains a autant de chances de devenir pacifique qu’un enfant de Hurlevent.',
    'Même libéré du Fléau, un mort-vivant finit toujours par perdre ce qui le rendait humain.',
    'La cruauté des anciens clans orcs s’explique mieux par leur histoire que par leur sang.',
    'Un gobelin reste guidé par l’appât du gain, quelle que soit son éducation.',
    'Une Gilnéenne qui maîtrise sa malédiction devrait pouvoir garder des enfants au même titre que ses voisines humaines.',
    'À compétence égale, il est raisonnable de refuser un poste de juge à un Réprouvé du seul fait de sa non-mort.',
    'Le mépris des nobles pour les gens des marches de l’Ouest s’apprend dès l’enfance.',
    'Les trolls ont une disposition innée à la sauvagerie que même des siècles de paix ne sauraient effacer.',
    'Un chevalier de la mort peut réapprendre la compassion au contact des vivants.',
    'Les elfes sont par nature plus aptes que les humains à gouverner sur le long terme.',
    'Une enfant adoptée par les taurens peut devenir aussi taurenne de cœur que n’importe quel membre de la tribu.',
    'Le simple fait d’être né man’ari suffit à rendre quelqu’un indigne de confiance.',
    'Chez les sin’dorei, la place de la magie dans la vie quotidienne tient davantage à la culture qu’au sang.',
    'Un couple d’espèces différentes sera toujours moins à même de transmettre des valeurs communes à ses enfants.'
  ],
  [
    'Un ancien soldat de Garrosh devrait retrouver ses droits civiques s’il aide à rebâtir les villages qu’il a détruits.',
    'La Horde doit payer pour ses crimes envers l’Alliance, même si ses dirigeants ont changé.',
    'Pour les survivants de Theramore, la reconstruction de leurs foyers devrait passer avant le châtiment des responsables.',
    'Les sin’dorei ont eu raison de massacrer les Amani en représailles aux attaques contre Quel’Thalas.',
    'On devrait permettre à un ancien membre de la Croisade écarlate repenti de soigner des réfugiés réprouvés.',
    'Les officiers qui ont participé à l’incendie de Teldrassil méritent la mort, même s’ils ont ensuite rejoint la rébellion.',
    'Un jeune Défias qui rend son butin devrait pouvoir apprendre un métier au lieu de finir aux Stocks.',
    'Même en temps de famine, le vol de vivres dans un grenier royal doit valoir une peine de prison.',
    'Un démoniste qui a mis son village en danger devrait pouvoir y revenir après un apprentissage sous surveillance.',
    'Les gardiens des camps d’internement orcs qui ont maltraité leurs prisonniers doivent être punis, même des décennies plus tard.',
    'Les chefs de guerre vaincus seraient plus utiles à réparer les dégâts de leurs campagnes qu’à croupir en cellule.',
    'La trahison d’un serment de paladin mérite une exclusion définitive de l’ordre.',
    'Un pirate qui sauve des naufragés pendant plusieurs années devrait pouvoir obtenir la grâce de Kul Tiras.',
    'La condamnation d’un criminel de guerre devrait rester exemplaire même si ses victimes lui pardonnent.'
  ],
  [
    'Les Sentinelles devraient ouvrir tous leurs grades aux hommes kaldorei.',
    'La couronne de Lordaeron devrait revenir de droit à la lignée Menethil.',
    'Les draeneï devraient laisser leurs jeunes remettre en cause les enseignements des naaru en public.',
    'À Forgefer, la parole des anciens clans devrait avoir davantage de poids que celle des nouveaux résidents.',
    'Les mariages entre vivants et morts-vivants consentants devraient être reconnus par les autorités civiles.',
    'Les lois de Lordaeron devraient s’inspirer avant tout des préceptes de la Lumière.',
    'Un troll devrait pouvoir refuser le loa de sa famille sans perdre sa place au sein du clan.',
    'Il faut préserver le mak’gora comme moyen légitime de régler une querelle de succession.',
    'Les elfes du Vide devraient pouvoir enseigner leurs découvertes à Lune-d’Argent.',
    'Les rites funéraires traditionnels doivent prévaloir sur le souhait d’un défunt de se faire relever.',
    'Une naine sans ascendance noble devrait pouvoir briguer le trône de Forgefer.',
    'Les pandarens devraient préserver l’enseignement de leurs monastères des influences étrangères.',
    'Une prêtresse d’Élune devrait pouvoir célébrer un mariage avec un officiant d’une autre foi.',
    'Les coutumes de chaque clan orc devraient primer sur les aspirations de ses jeunes membres.'
  ],
  [
    'Les Réprouvés sont des habitants légitimes de Lordaeron, au même titre que les exilés vivants qui y sont nés.',
    'Les survivants humains de Lordaeron devraient être les seuls à décider de l’avenir du royaume.',
    'Dalaran devrait accueillir des mages des deux factions même lorsqu’elles sont en guerre.',
    'Gilnéas avait raison de fermer le mur de Grisetête aux réfugiés pour protéger ses propres citoyens.',
    'Une épidémie à Orgrimmar justifierait que Hurlevent y envoie des guérisseurs, même en pleine guerre.',
    'Lune-d’Argent devrait réserver l’accès au Puits de soleil à ses propres ressortissants.',
    'Les Amani devraient avoir voix au chapitre dans le tracé des frontières de Quel’Thalas.',
    'En période de disette, les citoyens de Boralus doivent recevoir leur ration avant les réfugiés.',
    'La défense d’Azeroth devrait relever d’une armée permanente placée au-dessus des factions.',
    'Les clans chanteguerres doivent faire passer les besoins de la Horde avant tout traité avec les kaldorei.',
    'Les familles séparées par la guerre doivent pouvoir franchir les frontières, même en l’absence de traité de paix.',
    'Chaque royaume doit pouvoir refuser les décisions d’un tribunal commun aux peuples d’Azeroth.',
    'Un marin étranger installé depuis dix ans à Boralus devrait avoir les mêmes droits politiques qu’un natif.',
    'Les trésors découverts en Pandarie doivent rester en Pandarie, quels que soient ceux qui les ont mis au jour.'
  ],
  [
    'La mine de Ruisselune devrait appartenir collectivement aux mineurs qui y travaillent.',
    'Le marchand qui finance une expédition à ses risques devrait pouvoir garder l’intégralité des bénéfices après paiement des salaires.',
    'Les terres abandonnées par les nobles des marches de l’Ouest devraient revenir aux communautés paysannes.',
    'Un prince marchand a le droit de transmettre tout son empire commercial à ses enfants.',
    'Les ouvriers de Hurlevent auraient dû recevoir une part des bâtiments qu’ils ont reconstruits.',
    'Un inventeur gnome devrait pouvoir garder pour lui les profits de sa découverte, même si tout le quartier l’a aidé à la tester.',
    'Les navires d’une flotte marchande devraient appartenir aux équipages qui les font vivre.',
    'Un propriétaire de moulin devrait être libre de le vendre même si le village entier en dépend.',
    'Les fermes de Mulgore gagneraient à mettre en commun leurs récoltes pour les répartir selon les besoins.',
    'Un cartel gobelin qui découvre un gisement devrait en devenir propriétaire, même sans l’avoir encore exploité.',
    'Les artisans de Forgefer devraient se partager à parts égales les revenus de leur forge commune.',
    'Le capital investi dans un chantier naval devrait donner davantage de voix que le travail fourni sur place.',
    'Les bénéfices des zeppelins devraient alimenter une caisse commune à tous les habitants de la Horde.',
    'À Baie-du-Butin, la fortune personnelle est une bonne raison de confier la direction d’une compagnie à quelqu’un.'
  ],
  [
    'Le roi devrait plafonner le prix du pain lorsque les récoltes d’Elwynn sont mauvaises.',
    'Deux gobelins devraient pouvoir signer n’importe quel contrat, même si l’un y risque toute sa fortune.',
    'Les alchimistes devraient prouver l’innocuité de leurs potions avant de les vendre.',
    'Les hôtels des ventes devraient pouvoir fixer leurs commissions sans limite légale.',
    'Le Conseil de la Horde devrait imposer un salaire minimum à tous les cartels qui travaillent pour elle.',
    'Les marchands de portails devraient être libres de fixer leurs tarifs, même lors d’une évacuation.',
    'Une compagnie qui contrôle toutes les liaisons maritimes d’une île devrait être contrainte d’accepter des concurrents.',
    'Les gobelins de Gentepression devraient pouvoir ouvrir boutique à Hurlevent sans autorisation de la guilde locale.',
    'Le Kirin Tor devrait tenir un registre obligatoire des ventes d’artefacts magiques.',
    'Les aubergistes devraient pouvoir choisir la monnaie qu’ils acceptent sans intervention de la Couronne.',
    'Les chantiers de Boralus devraient subir des inspections obligatoires, même si cela ralentit les livraisons.',
    'Un maître artisan devrait négocier seul la durée du travail avec ses apprentis, sans règle imposée par la ville.',
    'Il faut interdire aux marchands d’acheter tout le stock de minerai de Forgefer pour le revendre plus cher.',
    'Les primes des chasseurs de monstres devraient être fixées exclusivement par l’offre et la demande.'
  ],
  [
    'La Horde devrait renoncer à abattre les arbres d’Orneval, même si le bois importé coûte deux fois plus cher.',
    'Les besoins en chauffage de Forgefer justifient d’ouvrir de nouvelles mines dans des montagnes encore intactes.',
    'Il faudrait laisser le temps aux terres blessées de Silithus de guérir avant d’en extraire la moindre azérite.',
    'Assécher une partie des Paluns serait un prix acceptable pour nourrir davantage de familles.',
    'Les druides du Cercle cénarien devraient pouvoir suspendre un chantier qui menace une espèce rare.',
    'Le développement du port de Baille-Fonds vaut bien la transformation des côtes d’Azshara.',
    'Une forêt sacrée devrait rester intacte même si sa coupe permettait de reloger des centaines de réfugiés.',
    'Les villageois devraient pouvoir détourner une rivière pour leurs cultures malgré l’opposition des esprits de l’eau.',
    'Les artisans de Gnomeregan devraient réduire leur production tant que leurs déchets contaminent les lacs voisins.',
    'Il est raisonnable d’exploiter les ressources d’Un’Goro malgré la disparition possible de certaines créatures.',
    'Mieux vaut allonger les routes commerciales que perturber les migrations des kodos.',
    'Une cité devrait pouvoir alimenter ses ateliers en puisant dans les lignes telluriques, même si la végétation alentour dépérit.',
    'Les habitants de la vallée des Quatre vents devraient laisser reposer une partie de leurs champs malgré la demande croissante des villes.',
    'Après une guerre, remettre les scieries en marche doit passer avant la restauration des forêts.'
  ],
  [
    'Les maçons de Hurlevent avaient raison de se soulever contre la noblesse qui refusait de les payer.',
    'La création du Conseil de la Horde était préférable à la dissolution pure et simple de la Horde après Sylvanas.',
    'À Suramar, seule une insurrection pouvait rendre le pouvoir aux habitants.',
    'Les sujets d’un mauvais roi devraient d’abord épuiser tous les recours de la loi avant de se rebeller.',
    'Les ouvriers de Kezan devraient renverser les princes marchands pour abolir le système des cartels.',
    'Le Conseil des Trois Marteaux devrait résoudre les désaccords entre clans par des concessions successives, même si cela prend des générations.',
    'Face à un ordre corrompu, les paladins ont le devoir de rompre leurs serments et de fonder un nouvel ordre.',
    'Pour combattre les privilèges des nobles, mieux vaut obtenir un siège au conseil de Hurlevent qu’abolir la monarchie.',
    'Les Réprouvés auraient dû rompre avec toutes les institutions du royaume de Lordaeron et repartir de zéro.',
    'Les dissidents du Kirin Tor devraient faire évoluer le Conseil des Six de l’intérieur, même si leurs propositions sont souvent rejetées.',
    'Les paysans des marches de l’Ouest devraient se constituer en commune indépendante sans attendre l’accord du roi.',
    'Pour mettre fin aux abus des cartels, une suite de petites victoires syndicales vaut mieux qu’une grève générale visant à renverser les princes marchands.',
    'Une rébellion reste légitime même si elle risque de plonger le royaume dans plusieurs années de chaos.',
    'Les peuples soumis par un empire devraient négocier une autonomie progressive avant d’envisager la sécession.'
  ],
  [
    'Si mon peuple devait choisir une faction aujourd’hui, je préférerais le voir rejoindre l’Alliance.',
    'Si mon peuple devait choisir une faction aujourd’hui, je préférerais le voir rejoindre la Horde.',
    'L’abandon des maçons de Hurlevent me fait douter que l’Alliance mérite la loyauté des gens du peuple.',
    'Après les règnes de Garrosh et de Sylvanas, la Horde ne mérite plus la confiance de ses alliés.',
    'J’aurais rejoint les rangs de l’Alliance pour reprendre Lordaeron après l’incendie de Teldrassil.',
    'J’aurais combattu aux côtés de la Horde pour repousser l’Alliance lors de la bataille de Dazar’alor.',
    'Azeroth serait plus sûre si l’Alliance cessait d’exister en tant que puissance militaire.',
    'Azeroth serait plus sûre si la Horde cessait d’exister en tant que puissance militaire.'
  ]
]

export const questions = groups.flatMap((texts, axis) => texts.map((text, i) => ({
  text, axis, id: axis * 14 + i, sign: i % 2 ? 1 : -1
})))
