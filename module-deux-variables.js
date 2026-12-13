/* Module — Nuages de points : séries à deux variables, tableaux croisés, ajustement affine. */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, nb = window.HASARD.nb;
  /* Données : heures de pratique du dessin par semaine (x) et note au rendu d'atelier (y). */
  const X = [1, 2, 3, 4, 5, 6, 7, 8], Y = [7, 9, 8, 11, 12, 12, 14, 15];
  const mx = X.reduce((a, b) => a + b) / X.length, my = Y.reduce((a, b) => a + b) / Y.length; /* 4,5 et 11 */
  const nuage = (extra, opt) => G(Object.assign({ xmin: 0, xmax: 10, ymin: 0, ymax: 20, w: 340, h: 280, pasY: 2, etiqY: 4, nomX: 'heures', nomY: 'note', titre: 'Nuage de points' }, opt || {}), r => X.map((x, i) => r.pt(x, Y[i], '', 'e')).join('') + (extra ? extra(r) : ''));
  const tableau = `<table class="croise"><thead><tr><th></th><th>Externe</th><th>Demi-pension</th><th>Total</th></tr></thead>
    <tbody><tr><th>Première</th><td>30</td><td>90</td><td>120</td></tr><tr><th>Terminale</th><td>50</td><td>80</td><td>130</td></tr><tr><th>Total</th><td>80</td><td>170</td><td>250</td></tr></tbody></table>`;

  window.MODULES['deux-variables'] = {
    intro: 'Deux mesures sur les mêmes individus : la taille et la pointure, l\'âge et le temps d\'écran, les heures de pratique et la note. Est-ce qu\'elles sont liées ? Le **nuage de points** le montre, et une **droite d\'ajustement** permet de faire des prévisions… avec prudence.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Du tableau au nuage',
        consigne: 'Lis et repère chaque élément sur la figure.',
        blocs: [
          { titre: 'Tableau croisé et fréquences', texte: 'Un tableau croisé (ou tableau à double entrée) compte les individus selon deux critères.',
            liste: ['**Fréquence marginale** : un total divisé par l\'effectif total. Part des premières : 120/250 = 48 %.', '**Fréquence conditionnelle** : on se place dans une ligne ou une colonne. Parmi les premières, part des externes : 30/120 = 25 %.'], fig: tableau },
          { titre: 'Le nuage de points', texte: 'Chaque individu devient un point (xᵢ ; yᵢ). Ici, 8 élèves : heures de dessin par semaine et note au rendu.', fig: nuage(r => r.pt(mx, my, 'G')) },
          { titre: 'Le point moyen G', texte: 'G a pour coordonnées la moyenne des x et la moyenne des y.', exemple: 'x̄ = (1 + 2 + … + 8) ÷ 8 = 36 ÷ 8 = 4,5\nȳ = 88 ÷ 8 = 11. Donc G(4,5 ; 11).' },
          { titre: 'L\'ajustement affine', texte: 'Quand le nuage a une forme allongée, on le résume par une droite y = ax + b qui passe au plus près des points. On peut la tracer « à vue », avec la méthode de Mayer (deux points moyens), ou la donner par la calculatrice (moindres carrés). Une bonne droite passe par G.',
            exemple: 'Ici, la calculatrice donne y ≈ 1,12x + 5,96. On l\'arrondit à y = 1,1x + 6.' },
          { titre: 'Prévoir, avec prudence', liste: ['**Interpoler** : prévoir à l\'intérieur des données (x = 5,5 h : y ≈ 1,1 × 5,5 + 6 ≈ 12).', '**Extrapoler** : prévoir en dehors (x = 30 h ?). C\'est risqué : la note ne peut pas dépasser 20 ! Un modèle n\'est valable que dans un domaine limité.'] }
        ] },
      { id: 'ajuster', type: 'explore', titre: 'Ajuste la droite à vue',
        consigne: 'Règle la pente a et l\'ordonnée à l\'origine b pour que la droite passe au plus près des points.',
        curseurs: [{ nom: 'a', label: 'Pente a', min: 0, max: 2.5, pas: 0.1, val: 0.5 }, { nom: 'b', label: 'Ordonnée à l\'origine b', min: 0, max: 12, pas: 0.25, val: 4 }],
        dessin: v => nuage(r => r.droite(v.a, v.b, 'b') + r.pt(mx, my, 'G') + X.map((x, i) => r.seg(x, Y[i], x, v.a * x + v.b, 'tir')).join('')),
        legende: v => { const e = X.reduce((s, x, i) => s + (Y[i] - v.a * x - v.b) ** 2, 0); return `Somme des carrés des écarts (pointillés) : **${nb(Math.round(e * 10) / 10)}**. Plus elle est petite, mieux la droite colle au nuage. ${Math.abs(v.a * mx + v.b - my) < 0.2 ? 'La droite passe par G.' : ''}`; },
        defis: [
          { consigne: 'Fais passer la droite par le point moyen G.', test: v => Math.abs(v.a * mx + v.b - my) < 0.2, bravo: 'Une bonne droite d\'ajustement passe toujours par G.' },
          { consigne: 'Descends sous 5 pour la somme des carrés des écarts.', test: v => X.reduce((s, x, i) => s + (Y[i] - v.a * x - v.b) ** 2, 0) < 5, bravo: 'Tu es tout près de la droite des moindres carrés, y ≈ 1,12x + 5,96 (somme ≈ 3,4).' }
        ] },
      { id: 'tableau', type: 'calcul', titre: 'Le tableau croisé',
        consigne: 'Utilise le tableau (élèves d\'un lycée). Réponds en %.',
        questions: [
          { q: 'Part des demi-pensionnaires parmi tous les élèves ?', fig: tableau, rep: 68, unite: '%', pourquoi: '170 ÷ 250 = 0,68. C\'est une fréquence marginale.' },
          { q: 'Parmi les premières, part des externes ?', fig: tableau, rep: 25, unite: '%', pourquoi: '30 ÷ 120 = 0,25. C\'est une fréquence conditionnelle.' },
          { q: 'Parmi les externes, part des premières ?', fig: tableau, rep: 37.5, unite: '%', pourquoi: '30 ÷ 80 = 0,375. Ce n\'est pas la même chose que la question précédente !' },
          { q: 'Part des élèves qui sont en terminale et externes ?', fig: tableau, rep: 20, unite: '%', pourquoi: '50 ÷ 250 = 0,2.' }
        ] },
      { id: 'lire', type: 'qcm', titre: 'Lire et prévoir',
        consigne: 'Tout se lit sur le nuage et la droite d\'équation y = 1,1x + 6.',
        questions: [
          { q: 'Coordonnées du point moyen G ?', fig: nuage(), choix: ['(4 ; 11)', '(4,5 ; 11)', '(5 ; 12)', '(11 ; 4,5)'], ok: 1 },
          { q: 'Prévision de la note pour 6 h de pratique, avec y = 1,1x + 6 ?', fig: nuage(r => r.droite(1.1, 6, 'b')), choix: ['environ 11,5', 'environ 12,6', 'environ 14', 'environ 6'], ok: 1, pourquoi: '1,1 × 6 + 6 = 12,6.' },
          { q: 'La prévision pour 6 h est…', choix: ['une interpolation', 'une extrapolation'], ok: 0, pourquoi: '6 est dans le domaine des données (de 1 à 8).' },
          { q: 'Avec ce modèle, 15 h de pratique donneraient 22,5. Que penser ?', choix: ['C\'est une prévision fiable', 'C\'est une extrapolation absurde : la note est sur 20', 'Il faut arrondir à 23'], ok: 1, pourquoi: 'Un modèle affine n\'est valable que dans un domaine limité.' },
          { q: 'Ce nuage de points montre…', fig: nuage(), choix: ['aucun lien entre les deux variables', 'que les notes augmentent globalement avec les heures', 'que les notes baissent avec les heures'], ok: 1, pourquoi: 'Le nuage monte de gauche à droite. Attention : un lien statistique ne prouve pas une cause à lui seul.' }
        ] },
      { id: 'mayer', type: 'ordre', titre: 'La méthode de Mayer',
        consigne: 'Remets dans l\'ordre les étapes de cette méthode d\'ajustement à la main.',
        etapes: ['On range les points par abscisses croissantes.', 'On partage le nuage en deux groupes de même effectif.', 'On calcule le point moyen G₁ du premier groupe et G₂ du second.', 'On trace la droite (G₁G₂) : c\'est la droite de Mayer. Elle passe aussi par G.'],
        bravo: 'Ici : G₁(2,5 ; 8,75) et G₂(6,5 ; 13,25). Pente (13,25 − 8,75) ÷ 4 = 1,125.' },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Sept questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Points (1 ; 4), (3 ; 6), (5 ; 11). Point moyen ?', choix: ['(3 ; 7)', '(3 ; 6)', '(9 ; 21)', '(2 ; 7)'], ok: 0, pourquoi: '9 ÷ 3 = 3 et 21 ÷ 3 = 7.' },
          { q: 'Une droite d\'ajustement bien construite passe par…', choix: ['l\'origine', 'le point moyen', 'le premier point'], ok: 1 },
          { q: 'Tableau : 40 filles dont 10 en option. Parmi les filles, fréquence de l\'option ?', choix: ['10 %', '25 %', '40 %', '4 %'], ok: 1 },
          { q: 'Prévoir en dehors du domaine des données, c\'est…', choix: ['interpoler', 'extrapoler', 'ajuster'], ok: 1 },
          { q: 'y = 2x + 3. Prévision pour x = 4 ?', choix: ['11', '9', '14', '8'], ok: 0 },
          { q: 'Fréquence de A parmi B, c\'est…', choix: ['effectif de (A et B) ÷ effectif de B', 'effectif de (A et B) ÷ effectif de A', 'effectif de A ÷ effectif total'], ok: 0 },
          { q: 'Un nuage de points dispersé au hasard indique…', choix: ['un lien fort', 'qu\'un ajustement affine n\'est pas pertinent', 'une droite horizontale'], ok: 1 }
        ] }
    ]
  };
})();
