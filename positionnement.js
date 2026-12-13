/* Test de positionnement : une ou deux questions par module, sans calculatrice.
   Ce n'est pas une note : le test montre par où commencer. Chaque question renvoie au module qui aide le plus. */
window.POSITIONNEMENT = [
  { module: 'nombres', q: '3 + 4 × 5 = ?', choix: ['35', '23', '60'], ok: 1 },
  { module: 'fractions', q: '1/2 + 1/4 = ?', choix: ['2/6', '3/4', '1/6'], ok: 1 },
  { module: 'fractions', q: '2/3 × 4/5 = ?', choix: ['8/15', '6/8', '8/5'], ok: 0 },
  { module: 'fractions', q: '1/2 ÷ 1/4 = ?', choix: ['1/8', '2', '4'], ok: 1 },
  { module: 'nombres', q: '0,0052 en écriture scientifique', choix: ['5,2 × 10⁻³', '52 × 10⁻⁴', '5,2 × 10³'], ok: 0 },
  { module: 'litteral', q: 'Développe 3(x − 4)', choix: ['3x − 4', '3x − 12', '3x + 12'], ok: 1 },
  { module: 'litteral', q: 'Solution de 2x + 5 = 11', choix: ['x = 8', 'x = 3', 'x = 16'], ok: 1 },
  { module: 'pourcentages', q: 'Augmenter de 20 %, c\'est multiplier par…', choix: ['0,2', '1,2', '20'], ok: 1 },
  { module: 'pourcentages', q: '+ 10 % puis − 10 %, au total…', choix: ['0 %', '− 1 %', '+ 1 %'], ok: 1 },
  { module: 'fonctions', q: 'La droite y = −2x + 3 coupe l\'axe des ordonnées en…', choix: ['−2', '3', '1,5'], ok: 1 },
  { module: 'fonctions', q: 'f(x) = x² − 1. f(−3) = ?', choix: ['8', '−10', '5'], ok: 0 },
  { module: 'statistiques', q: 'Médiane de 2 ; 9 ; 4 ; 7 ; 5 ?', choix: ['4', '5', '5,4'], ok: 1 },
  { module: 'logique', q: '[0 ; 4] ∩ [2 ; 6] = ?', choix: ['[0 ; 6]', '[2 ; 4]', '∅'], ok: 1 },
  { module: 'suites', q: 'u₀ = 5 et uₙ₊₁ = uₙ × 2. u₂ = ?', choix: ['9', '20', '10'], ok: 1 },
  { module: 'polynomes', q: 'Racines de (x − 2)(x + 3) ?', choix: ['2 et −3', '−2 et 3', '6'], ok: 0 },
  { module: 'derivation', q: 'Dérivée de x² ?', choix: ['2x', 'x', 'x³'], ok: 0 },
  { module: 'deux-variables', q: 'Point moyen de (1 ; 2), (3 ; 4), (5 ; 9) ?', choix: ['(3 ; 5)', '(9 ; 15)', '(3 ; 4)'], ok: 0 },
  { module: 'probas', q: 'P(A) = 0,5 et P_A(B) = 0,4. P(A ∩ B) = ?', choix: ['0,9', '0,2', '0,1'], ok: 1 },
  { module: 'polygones', q: 'Angle au centre d\'un hexagone régulier ?', choix: ['60°', '120°', '90°'], ok: 0 },
  { module: 'espace', q: 'En perspective cavalière, un cercle dessiné sur le dessus d\'un cube devient…', choix: ['un cercle', 'une ellipse', 'un carré'], ok: 1 }
];
