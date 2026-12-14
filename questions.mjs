// Les identifiants sont stables pour les sauvegardes. Ajouter une version si l’ordre change.
// Pour chaque paire, la première affirmation soutient la gauche et la seconde la droite.
export const axes = [
  ['Identité', 'Constructivisme', 'Essentialisme', 'Que doit-on à son éducation et que doit-on à sa naissance ?', 'Le vécu et le milieu façonnent les individus.', 'La nature d’un être détermine en grande partie sa conduite.'],
  ['Justice', 'Réhabilitation', 'Punition', 'À quoi doit servir une peine ?', 'Permettre au coupable de réparer ses torts et de retrouver sa place.', 'Faire subir au coupable une peine à la mesure de sa faute.'],
  ['Traditions', 'Progressisme', 'Conservatisme', 'Faut-il changer les coutumes héritées des anciens ?', 'Ouvrir les institutions et faire évoluer les usages.', 'Préserver les coutumes et l’autorité des anciens.'],
  ['Frontières', 'Internationalisme', 'Nationalisme', 'Jusqu’où va la solidarité entre les peuples ?', 'Partager les responsabilités au-delà des frontières.', 'Défendre en priorité les intérêts de son peuple.'],
  ['Propriété', 'Collectivisme', 'Capitalisme', 'À qui appartiennent les mines, les terres et les ateliers ?', 'Confier les ressources à ceux qui les exploitent ensemble.', 'Reconnaître le droit des propriétaires à disposer de leur capital.'],
  ['Commerce', 'Régulation', 'Laissez-faire', 'Jusqu’où faut-il encadrer le commerce ?', 'Encadrer les échanges pour protéger le bien commun.', 'Laisser les parties fixer librement les termes de leurs contrats.'],
  ['Nature', 'Écologie', 'Productivisme', 'Quelle place laisser à la nature face aux besoins de la population ?', 'Donner la priorité à la préservation des milieux vivants.', 'Privilégier la production et le développement des cités.'],
  ['Pouvoir', 'Révolution', 'Réformisme', 'Quand faut-il renverser le pouvoir en place ?', 'Rompre avec les institutions pour changer l’ordre établi.', 'Transformer les institutions par étapes et par la négociation.']
]

const groups = [
  [
    'L’éducation façonne davantage le caractère que les origines.',
    'La non-mort finit toujours par effacer la compassion.',
    'La méfiance envers les autres peuples s’apprend dès l’enfance.',
    'Certains peuples sont naturellement plus belliqueux que d’autres.',
    'Un enfant adopté peut appartenir pleinement au peuple qui l’a élevé.',
    'La non-mort suffit à disqualifier quelqu’un pour une fonction publique.',
    'La pauvreté explique mieux la criminalité que les origines des criminels.',
    'Certaines espèces sont par nature plus aptes à gouverner.',
    'Un chevalier de la mort peut redevenir un citoyen comme les autres.',
    'Le talent pour le commandement se transmet par le sang.',
    'Partager la même enfance rapproche davantage qu’appartenir à la même espèce.',
    'Le caractère d’un individu change très peu au cours de sa vie.',
    'Les préjugés entre peuples peuvent disparaître en quelques générations.',
    'Il est raisonnable de se fier à l’espèce d’un inconnu pour juger de ses intentions.'
  ],
  [
    'Un ancien ennemi qui aide à reconstruire le pays mérite une seconde chance.',
    'La Horde doit payer pour ses crimes envers l’Alliance, même si ses dirigeants ont changé.',
    'Après une guerre, indemniser les victimes compte davantage que punir les vaincus.',
    'Les sin’dorei ont eu raison de massacrer les Amani en représailles à leurs attaques.',
    'Un ancien membre de la Croisade écarlate peut se racheter en soignant des Réprouvés.',
    'Obéir aux ordres ne devrait jamais alléger la peine d’un criminel de guerre.',
    'Pour un premier vol, rembourser la victime devrait généralement suffire.',
    'La peine de mort est justifiée pour les crimes les plus graves.',
    'La faim peut excuser un vol de nourriture.',
    'La peur du châtiment est le meilleur moyen de prévenir le crime.',
    'La prison doit avant tout préparer le retour à la vie en société.',
    'Certains crimes doivent être punis même si les victimes ont pardonné.',
    'Il vaut mieux offrir une amnistie aux soldats qui se rendent que prolonger une guerre.',
    'Un traître ne devrait jamais retrouver tous ses droits.'
  ],
  [
    'Chaque génération devrait pouvoir redéfinir ce qui constitue une famille.',
    'La couronne de Lordaeron devrait revenir de droit à la lignée Menethil.',
    'Chacun doit pouvoir critiquer publiquement les croyances de son peuple.',
    'Les coutumes anciennes méritent d’être préservées même quand leur utilité nous échappe.',
    'Le mariage entre un vivant et un mort-vivant devrait être reconnu par la loi.',
    'Les préceptes de la Lumière devraient servir de fondement aux lois.',
    'Les enfants devraient pouvoir choisir leur métier sans tenir compte des traditions familiales.',
    'Les anciens devraient avoir le dernier mot dans les grandes décisions de la communauté.',
    'L’usage de la magie du Vide devrait être légal.',
    'L’armée doit préserver ses traditions, même si elles empêchent certaines recrues de la rejoindre.',
    'Les fonctions religieuses devraient être ouvertes à tous, sans distinction de sexe.',
    'Une société a besoin d’une foi commune pour rester unie.',
    'Il est bon que les coutumes évoluent au contact des nouveaux arrivants.',
    'La noblesse héréditaire a encore sa place dans la société.'
  ],
  [
    'Les Réprouvés sont des habitants légitimes de Lordaeron.',
    'Seuls les humains vivants devraient décider de l’avenir de Lordaeron.',
    'Dalaran devrait accueillir les mages des deux factions, même en temps de guerre.',
    'Un royaume a le droit de frapper le premier s’il se sent menacé.',
    'Les blessés du camp adverse ont autant droit aux soins que les nôtres.',
    'Un peuple devrait réserver ses connaissances magiques les plus précieuses à ses propres membres.',
    'Les populations qui vivent sur un territoire disputé devraient choisir leur camp par un vote.',
    'En cas de pénurie, les citoyens doivent être nourris avant les réfugiés.',
    'Une armée commune à plusieurs peuples serait préférable à des armées nationales rivales.',
    'La sécurité de mon peuple passe avant le respect des traités.',
    'Il faut accueillir les civils qui fuient la guerre, même quand ils viennent d’un pays ennemi.',
    'Un royaume ne devrait jamais laisser un tribunal international juger ses soldats.',
    'Un peuple a le devoir d’intervenir pour empêcher un massacre au-delà de ses frontières.',
    'Reprendre une terre ancestrale est une raison suffisante pour entrer en guerre.'
  ],
  [
    'Les terres devraient appartenir à ceux qui les cultivent.',
    'Celui qui investit sa fortune dans une entreprise mérite la plus grande part des bénéfices.',
    'Il faudrait redistribuer les terres des grands propriétaires aux familles sans terre.',
    'Chacun devrait pouvoir transmettre toute sa fortune à ses héritiers.',
    'Les travailleurs devraient décider ensemble de l’usage des bénéfices de leur atelier.',
    'L’espoir de s’enrichir est le meilleur moteur de l’innovation.',
    'Les ressources du sous-sol appartiennent à toute la population.',
    'Un propriétaire devrait pouvoir laisser ses terres en friche, même si d’autres en ont besoin.',
    'Chacun devrait recevoir selon ses besoins, quelle que soit sa contribution.',
    'Un cartel gobelin qui découvre un gisement devrait en devenir propriétaire.',
    'En temps de guerre, les grandes fortunes devraient financer l’essentiel de l’effort collectif.',
    'Les écarts de richesse sont acceptables si chacun peut améliorer sa condition.',
    'Les services indispensables, comme les soins, devraient être financés en commun.',
    'La propriété privée est indispensable à la liberté individuelle.'
  ],
  [
    'En période de famine, les autorités devraient plafonner le prix des aliments.',
    'Deux adultes devraient pouvoir conclure librement un contrat, même très désavantageux pour l’un d’eux.',
    'Les marchands devraient prouver que leurs produits sont sans danger avant de les vendre.',
    'La concurrence protège mieux les acheteurs que les règlements.',
    'La loi devrait fixer un salaire minimum.',
    'Un marchand devrait pouvoir vendre ses biens au plus offrant, même en temps de guerre.',
    'Il faut empêcher une seule compagnie de contrôler tout un marché.',
    'Chacun devrait pouvoir exercer un métier sans l’autorisation d’une guilde.',
    'La vente d’objets magiques devrait être soumise à autorisation.',
    'Les taxes sur le commerce font plus de mal que de bien.',
    'La sécurité au travail relève de la responsabilité des pouvoirs publics.',
    'La durée du travail devrait se négocier librement entre employeur et salarié.',
    'Les autorités devraient interdire le commerce avec les pays en guerre contre leurs alliés.',
    'Une entreprise qui fait faillite ne devrait recevoir aucune aide publique.'
  ],
  [
    'Il faut limiter l’abattage des arbres, même si le bois devient plus cher.',
    'Les besoins en chauffage de la population justifient l’ouverture de nouvelles mines.',
    'Les terres dévastées par la guerre devraient pouvoir se régénérer avant toute exploitation.',
    'Nourrir une population croissante justifie de sacrifier des espaces sauvages.',
    'Les druides du Cercle cénarien devraient pouvoir suspendre un chantier qui menace une espèce.',
    'La création d’emplois doit passer avant la protection des paysages.',
    'Certains lieux naturels devraient rester à jamais hors de portée des bâtisseurs.',
    'Détourner une rivière pour irriguer des champs est acceptable, même si des marais s’assèchent.',
    'Une activité qui empoisonne les eaux doit cesser, même si toute une ville en dépend.',
    'Le progrès technique finira par résoudre les problèmes causés par l’épuisement des ressources.',
    'Nous devrions consommer moins pour laisser davantage de ressources aux générations futures.',
    'Les besoins de l’industrie justifient de puiser dans les réserves de magie d’une région.',
    'Une armée devrait respecter les terres sacrées, même au prix d’un désavantage militaire.',
    'La prospérité d’un pays se mesure d’abord à la quantité de biens qu’il produit.'
  ],
  [
    'Les maçons défias avaient raison de se révolter pour leurs salaires impayés.',
    'Une paix imparfaite vaut mieux qu’une guerre civile pour changer de régime.',
    'Un peuple occupé a le droit de se soulever sans attendre l’échec des négociations.',
    'Il faut épuiser les recours légaux avant de désobéir à une loi injuste.',
    'Quand une minorité possède presque tout, seule une rupture avec le régime peut changer les choses.',
    'Les compromis durables sont plus utiles que les victoires politiques éclatantes.',
    'Des soldats devraient pouvoir renverser un souverain qui les entraîne dans une guerre injuste.',
    'Il vaut mieux limiter peu à peu les pouvoirs du monarque qu’abolir la couronne.',
    'Après la chute d’un tyran, il faut repartir sur de nouvelles institutions.',
    'Pour changer une institution injuste, mieux vaut la rejoindre et la réformer de l’intérieur.',
    'Une province exploitée a le droit de proclamer seule son indépendance.',
    'Pour les travailleurs, des avancées obtenues par la négociation valent mieux qu’une grève générale.',
    'La révolte contre un pouvoir injuste reste légitime même si elle risque de provoquer une guerre civile.',
    'Un mouvement politique doit savoir renoncer à une partie de son programme pour obtenir des réformes.'
  ],
  [
    'Si mon peuple devait choisir une faction, je préférerais le voir rejoindre l’Alliance.',
    'Si mon peuple devait choisir une faction, je préférerais le voir rejoindre la Horde.',
    'L’Alliance défend surtout les intérêts de ses royaumes les plus puissants.',
    'La Horde a trop souvent sacrifié ses peuples aux ambitions de ses chefs.',
    'Je prendrais les armes pour défendre une cité de l’Alliance, même loin de chez moi.',
    'Je prendrais les armes pour défendre une cité de la Horde, même loin de chez moi.',
    'La dissolution de l’Alliance rendrait Azeroth plus sûre.',
    'La dissolution de la Horde rendrait Azeroth plus sûre.'
  ]
]

// Ces cas font appel à des références propres à Warcraft. Les autres énoncés
// peuvent se juger sans connaissance d’un lieu, d’un peuple ou d’un événement précis.
const examples = new Set([1,5,8,15,17,18,29,32,33,36,42,43,44,65,88,98])
export const questions = groups.flatMap((texts, axis) => texts.map((text, i) => {
  const id = axis * 14 + i
  return {text, axis, id, sign: i % 2 ? 1 : -1, lore: axis === axes.length || examples.has(id)}
}))
