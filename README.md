# WarScales

[Passer le test](https://elrapt.github.io/WarScales/) · [Inspiration, PolitiScales de Conobi](https://github.com/Conobi/politiscales)

Un test politique en français à remplir du point de vue d’un personnage de Warcraft. Sur 120 affirmations, 96 portent sur des principes généraux, notamment la guerre, le travail, le commerce, les rapports entre les peuples et la justice. Les 24 autres abordent directement Azeroth et ses factions. Des points de vue discriminatoires y figurent pour permettre le jeu de rôle. Ce projet de fans ne prétend ni établir le canon ni fournir une mesure scientifique.

## Utilisation

Le site est statique et sans dépendance d’exécution. Depuis la racine du dépôt, lancer `python -m http.server 8000`, puis ouvrir [localhost](http://localhost:8000). Les modules JavaScript nécessitent un serveur HTTP. Lancer `node --test test.mjs` avec Node 22 ou supérieur pour vérifier le moteur.

Les touches 1 à 5 correspondent aux cinq choix affichés, de l’accord au désaccord. La flèche gauche revient à la question précédente. Une sauvegarde locale permet de reprendre le parcours ou de le modifier après validation. « À propos » permet de l’effacer. Un nouveau test remplace la sauvegarde de la même édition. Les liens de la première édition restent lisibles. Un profil terminé sur cet appareil reste accessible depuis l’accueil. Les parties incomplètes de la première édition ne sont pas reprises car les affirmations ont changé.

## Équilibrage

Les huit axes de base de PolitiScales sont repris, avec le collectivisme comme équivalent de la propriété commune. Chacun comporte sept énoncés par pôle. Chaque série de cinq propose quatre questions générales et une référence à Warcraft. Les questions consécutives ne portent jamais sur le même axe. Huit des 24 références mesurent les allégeances.

Chaque réponse vaut deux points. Un accord complet attribue les deux points au pôle de l’énoncé, un accord modéré un seul. Le désaccord les attribue à l’autre pôle. Les points restants sont neutres. Les pourcentages utilisent toujours 28 points par axe, avec un ajustement du centre après arrondi. Un axe à 50/50 traduit des convictions contradictoires. Un axe à 0/0 traduit une absence de prise de position.

Les questions d’allégeance ne modifient aucun axe. Chaque camp a quatre énoncés, deux favorables et deux défavorables. Le badge exige au moins 4 sur 8, trois points d’avance et un bilan positif sur les deux énoncés favorables. Les huit autres badges nécessitent plusieurs réponses concordantes, parfois assorties de seuils sur les axes. Les critères détaillés sont dans [engine.mjs](engine.mjs).

Le premier badge dans l’ordre des règles détermine l’emblème et le champ du drapeau. Sans badge, le premier axe ayant au moins quatre points d’écart prend le relais, sinon la balance apparaît. La devise reprend jusqu’à trois valeurs. Le dessin est déterministe et exportable en SVG. L’image PNG comprend aussi les axes et les badges.

## Maintenance

- [questions.mjs](questions.mjs) contient les axes et les textes. Les indices servent aux règles et aux sauvegardes. Versionner le format en cas de réordonnancement ou de changement de sens.
- [engine.mjs](engine.mjs) calcule les scores et encode le fragment du lien partagé. Il transporte uniquement les totaux et les badges, sans identifiant ni réponse individuelle. Il peut être modifié et ne constitue pas une preuve.
- [art.mjs](art.mjs) dessine les symboles et drapeaux. [poster.mjs](poster.mjs) compose le PNG dans le navigateur.
- [app.mjs](app.mjs), [index.html](index.html) et [styles.css](styles.css) gèrent l’interface et la sauvegarde. Aucun service d’analyse intégré.
- Publication statique à la racine de la branche `gh-pages`, sans compilation.

## Crédits

Questionnaire, calcul, interface et dessins vectoriels propres à WarScales. Police [Cinzel](https://github.com/NDISCOVER/Cinzel) distribuée sous [SIL Open Font License 1.1](assets/OFL-Cinzel.txt). Warcraft et World of Warcraft appartiennent à Blizzard Entertainment. Projet non affilié à Blizzard Entertainment.
