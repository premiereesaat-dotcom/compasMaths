/* Le plan du parcours Compas : un module = un fichier module-<id>.js.
   Un module apparaît tout seul dès que son fichier est en ligne. Tout est ouvert :
   on travaille dans l'ordre qu'on veut. "niveau" indique d'où vient la notion. */
window.PLAN = [
  { id: 'nombres', famille: 'Les bases du collège et de la seconde', niveau: 'Collège', titre: 'Nombres et calculs', dessin: 'nombres',
    resume: 'Les priorités de calcul pas à pas, puis puissances, écriture scientifique, ordres de grandeur et conversions. Sans calculatrice.' },
  { id: 'fractions', famille: 'Les bases du collège et de la seconde', niveau: 'Collège', titre: 'Les fractions pas à pas', dessin: 'fractions',
    resume: 'Multiplier, diviser, simplifier, additionner : chaque calcul guidé par des flèches et des couleurs, puis de plus en plus seul.' },
  { id: 'litteral', famille: 'Les bases du collège et de la seconde', niveau: 'Collège · seconde', titre: 'Calcul littéral et équations', dessin: 'litteral',
    resume: 'Développer et résoudre pas à pas, avec des flèches et des couleurs. Puis factoriser, les inéquations, isoler une lettre.' },
  { id: 'pourcentages', famille: 'Les bases du collège et de la seconde', niveau: 'Seconde · première', titre: 'Proportions et pourcentages', dessin: 'pourcentages',
    resume: 'Proportions, hausses et baisses, coefficient multiplicateur, évolutions successives et réciproques, indices base 100.' },
  { id: 'fonctions', famille: 'Les bases du collège et de la seconde', niveau: 'Seconde', titre: 'Fonctions et droites', dessin: 'fonctions',
    resume: 'Lire un graphique : images, antécédents, signe, variations. Tracer une droite et trouver son coefficient directeur.' },
  { id: 'statistiques', famille: 'Les bases du collège et de la seconde', niveau: 'Collège · seconde', titre: 'Statistiques', dessin: 'statistiques',
    resume: 'Lire un diagramme, calculer une moyenne, une médiane, des quartiles. La boîte à moustaches sans mystère.' },

  { id: 'logique', famille: 'Le programme de première', niveau: 'Première', titre: 'Ensembles et logique', dessin: 'logique',
    resume: 'Intervalles, « et », « ou », réunion, intersection, contre-exemple, réciproque : le vocabulaire qui sert partout.' },
  { id: 'suites', famille: 'Le programme de première', niveau: 'Première', titre: 'Suites arithmétiques et géométriques', dessin: 'suites',
    resume: 'Croissance linéaire ou exponentielle : calculer des termes, reconnaître une suite, la représenter.' },
  { id: 'polynomes', famille: 'Le programme de première', niveau: 'Première', titre: 'Paraboles et polynômes', dessin: 'polynomes',
    resume: 'Les fonctions de degré 2 et 3 : allure, sommet, axe de symétrie, racines et signe d\'une forme factorisée.' },
  { id: 'derivation', famille: 'Le programme de première', niveau: 'Première', titre: 'Dérivation', dessin: 'derivation',
    resume: 'Taux de variation, tangente, nombre dérivé, fonction dérivée, et le tableau de variations qui en découle.' },
  { id: 'deux-variables', famille: 'Le programme de première', niveau: 'Première', titre: 'Nuages de points', dessin: 'nuage',
    resume: 'Tableaux croisés, fréquences conditionnelles, nuage de points, point moyen, ajustement affine et prévisions.' },
  { id: 'probas', famille: 'Le programme de première', niveau: 'Première', titre: 'Probabilités', dessin: 'probas',
    resume: 'Probabilités conditionnelles, indépendance, arbres, variable aléatoire, espérance et loi de Bernoulli.' },

  { id: 'polygones', famille: 'Géométrie pour les arts appliqués', niveau: 'Première STD2A', titre: 'Polygones, frises et pavages', dessin: 'polygones',
    resume: 'Construire des polygones réguliers, trouver le motif d\'une frise ou d\'un pavage, les transformations qui les créent.' },
  { id: 'espace', famille: 'Géométrie pour les arts appliqués', niveau: 'Première STD2A', titre: 'Perspective et espace', dessin: 'espace',
    resume: 'Perspective cavalière, repère de l\'espace, cube et cylindre, sections planes et ellipses.' },

  { id: 'automatismes', famille: 'L\'épreuve et la suite', niveau: 'Épreuve anticipée', titre: 'Automatismes sans calculatrice', dessin: 'chrono',
    resume: 'L\'épreuve anticipée en clair, puis des séries d\'automatismes tirées au hasard, à refaire autant qu\'on veut.' },
  { id: 'terminale', famille: 'L\'épreuve et la suite', niveau: 'Vers la terminale', titre: 'Cap sur la terminale', dessin: 'terminale',
    resume: 'Un avant-goût de la terminale : terme général d\'une suite, fonctions exponentielles, fonction inverse, répétitions.' }
];

/* Épreuve anticipée de mathématiques de juin 2027 (bac 2028) : lundi 21 juin 2027, de 8 h à 10 h. */
window.DATES = { epreuve: '2027-06-21' };
