# Compas · maths en première STD2A

Site statique (HTML, CSS, JavaScript), sans serveur ni compte élève.
Tous les fichiers sont à la racine : il n'y a aucun dossier.

## Mettre en ligne sur GitHub Pages
1. Sur l'ordinateur, **dézippe** le fichier zip (clic droit, « Extraire tout »). Ne dépose jamais le zip lui-même sur GitHub.
2. Crée un **nouveau** dépôt sur GitHub, séparé d'Escalera et d'Encre, par exemple `maths` : bouton « New », coche « Public », puis « Create repository ».
3. Clique sur « uploading an existing file » (ou « Add file » → « Upload files »).
4. Sélectionne tous les fichiers extraits (28 fichiers) et glisse-les ensemble dans la fenêtre. Clique sur « Commit changes ».
5. Dans le dépôt : Settings → Pages → Source « Deploy from a branch », branche `main`, dossier `/ (root)`. Enregistre.
6. Après une ou deux minutes, le site est à l'adresse `https://<ton-identifiant>.github.io/maths/`.

## Les fichiers
- `index.html` : la page. Chaque module a sa propre adresse (`#pourcentages`, `#pourcentages-act-3`…), et `#test` ouvre le test de départ.
- `style.css` : la mise en page.
- `app.js` : le fonctionnement (quiz, calculs à taper, séries tirées au hasard, graphiques à manipuler, progression, bouton « Respirer »).
- `plan.js` : la liste des quinze modules et la date de l'épreuve anticipée.
- `positionnement.js` : les 18 questions du test de départ.
- `svg.js` : les dessins au trait et l'outil qui trace les graphiques, écrits à la main en SVG.
- `manifest.json`, `sw.js`, `icone.svg`, `icone-192.png`, `icone-512.png`, `apple-touch-icon.png` : ce qui permet d'installer le site comme une appli et de l'utiliser sans réseau. L'icône est un compas dessiné au trait ; les PNG en sont de simples copies à la bonne taille.
- Les quinze modules, un fichier chacun, avec leurs propres dessins :
  - Les bases du collège et de la seconde : `module-nombres.js`, `module-litteral.js`, `module-pourcentages.js`, `module-fonctions.js`, `module-statistiques.js`.
  - Le programme de première : `module-logique.js`, `module-suites.js`, `module-polynomes.js`, `module-derivation.js`, `module-deux-variables.js`, `module-probas.js`.
  - Géométrie pour les arts appliqués (partie propre à la série STD2A) : `module-polygones.js`, `module-espace.js`.
  - L'épreuve et la suite : `module-automatismes.js` (épreuve anticipée et séries d'automatismes), `module-terminale.js` (bonus).

La progression est enregistrée dans le navigateur de chaque élève (localStorage). Rien n'est bloqué : tous les modules sont ouverts, et chaque activité peut être passée.

## Ajouter un module plus tard
Chaque module est **un seul fichier** `module-<nom>.js`.
1. Dans le dépôt GitHub : « Add file » → « Upload files ».
2. Dépose le nouveau fichier, puis clique sur « Commit changes ».
3. Pour un module **déjà prévu** (une nouvelle version d'un des quinze), c'est tout : GitHub remplace l'ancien fichier, la progression des élèves est conservée.
4. Pour un module **nouveau**, il faut aussi ajouter une ligne dans `plan.js` (et son nom dans la liste de `sw.js` pour qu'il marche hors ligne). La mise à jour te fournira alors ces deux fichiers prêts à déposer.

## Bon à savoir
- Après un dépôt sur GitHub, le site met quelques minutes à se mettre à jour en ligne.
- Sur le téléphone, l'installation de l'appli peut prendre de 2 à 10 minutes : ne pas relancer, rester connecté (wifi de préférence). Ce message est aussi affiché dans l'appli, sous les instructions d'installation.
- Quand tu mets un fichier à jour, les élèves voient la nouvelle version à la deuxième ouverture de l'appli.
- Pour tester sur ton ordinateur avant de mettre en ligne : double-clic sur `index.html`. Tout marche, sauf l'installation et le mode hors ligne, qui demandent l'adresse en https de GitHub Pages.
- Programme vérifié : programme de mathématiques de première technologique en vigueur à la rentrée 2026 (arrêté du 26 février 2026, BO n° 14 du 2 avril 2026). La partie « algorithmique et programmation » y est remplacée, pour la série STD2A, par des « activités géométriques » : ce sont les deux modules de géométrie.
- Épreuve anticipée de mathématiques : lundi 21 juin 2027, 8 h – 10 h, sans calculatrice ; partie 1 automatismes sur 6 points, partie 2 exercices sur 14 points (note de service du BO spécial n° 4 du 17 septembre 2026).
