/* Module — Dérivation : de la sécante à la tangente, puis le tableau de variations. */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, nb = window.HASARD.nb;
  const f = x => 0.5 * x * x;                      /* courbe de la sécante qui devient tangente */
  const cadre = { xmin: -1, xmax: 5, ymin: -1, ymax: 9, w: 340, h: 300 };
  const tangente = (a, extra) => G(Object.assign({ titre: 'Courbe et tangente' }, cadre), r => r.courbe(f) + r.droite(a, f(a) - a * a, 'b') + r.pt(a, f(a), 'A') + (extra ? extra(r) : ''));
  /* g(x) = x³ − 3x : un maximum en −1, un minimum en 1. */
  const g = x => x * x * x - 3 * x;
  const courbeG = G({ xmin: -2.5, xmax: 2.5, ymin: -4, ymax: 4, w: 300, h: 260, titre: 'Courbe de x³ − 3x' }, r => r.courbe(g) + r.droite(0, 2, 'b fin') + r.droite(0, -2, 'b fin') + r.pt(-1, 2, 'max', '', -14, -10) + r.pt(1, -2, 'min', '', -10, 20));

  window.MODULES['derivation'] = {
    intro: 'Dériver, c\'est mesurer la **pente** d\'une courbe en un point. Grâce à elle, on sait si la fonction monte ou descend, et où elle atteint son maximum. C\'est l\'outil le plus puissant de l\'année, et les calculs restent simples : en première, on dérive des polynômes de degré 3 au plus.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'De la pente à la dérivée',
        consigne: 'Lis lentement. L\'activité suivante te fera voir la sécante devenir tangente.',
        blocs: [
          { titre: 'Le taux de variation', texte: 'Entre a et b, le taux de variation de f est (f(b) − f(a)) ÷ (b − a). C\'est le **coefficient directeur de la sécante**, la droite qui relie les deux points de la courbe.',
            exemple: 'f(x) = x². Entre 1 et 3 : (9 − 1) ÷ (3 − 1) = 4.' },
          { titre: 'Le nombre dérivé', texte: 'Quand b se rapproche de a, la sécante se rapproche d\'une droite limite : la **tangente** en a. Son coefficient directeur s\'appelle le **nombre dérivé** de f en a, noté f′(a).', fig: tangente(2) },
          { titre: 'Équation de la tangente en a', texte: '**y = f′(a)(x − a) + f(a)**', exemple: 'f(x) = x², a = 3 : f(3) = 9 et f′(3) = 6.\ny = 6(x − 3) + 9 = 6x − 9.' },
          { titre: 'Les dérivées à connaître', liste: ['Constante k : dérivée 0.', 'x : dérivée 1.', 'kx : dérivée k.', 'x² : dérivée 2x.', 'x³ : dérivée 3x².', 'Somme : on dérive chaque terme. k × u : k × u′.'],
            exemple: 'f(x) = 2x³ − 5x² + 4x − 7\nf′(x) = 2 × 3x² − 5 × 2x + 4 = 6x² − 10x + 4' },
          { titre: 'Signe de la dérivée et variations', liste: ['f′(x) > 0 sur un intervalle : f est **croissante**.', 'f′(x) < 0 : f est **décroissante**.', 'f′ s\'annule en changeant de signe : f a un **extremum** (maximum ou minimum) local.'],
            exemple: 'g(x) = x³ − 3x. g′(x) = 3x² − 3 = 3(x − 1)(x + 1).\ng′ > 0 si x < −1 ou x > 1, g′ < 0 entre −1 et 1.\nDonc g monte jusqu\'à −1 (maximum g(−1) = 2), descend jusqu\'à 1 (minimum g(1) = −2), puis remonte.', fig: courbeG }
        ] },
      { id: 'secante', type: 'explore', titre: 'La sécante qui devient tangente',
        consigne: 'La courbe est celle de f(x) = 0,5x². Le point A est fixe, en a = 2. Rapproche le point M de A avec le curseur h.',
        curseurs: [{ nom: 'h', label: 'Écart h entre A et M', min: 0.1, max: 2.5, pas: 0.1, val: 2.5 }],
        dessin: v => { const h = Math.round(v.h * 10) / 10, m = (f(2 + h) - f(2)) / h; return G(Object.assign({ titre: 'Sécante (AM)' }, cadre), r => r.courbe(f) + r.droite(2, -2, 'fin') + r.droite(m, f(2) - 2 * m, 'b') + r.pt(2, 2, 'A') + r.pt(2 + h, f(2 + h), 'M', 'e')); },
        legende: v => { const h = Math.round(v.h * 10) / 10; return `Pente de la sécante (AM) : (f(${nb(2 + h)}) − f(2)) ÷ ${nb(h)} = **${nb(Math.round((f(2 + h) - 2) / h * 100) / 100)}**. Le trait fin est la tangente en A, de pente 2.`; },
        defis: [
          { consigne: 'Rapproche M de A au plus près.', test: v => v.h < 0.15, bravo: 'La pente vaut 2,05 : elle se rapproche de 2. Le nombre dérivé f′(2) vaut 2.' },
          { consigne: 'Trouve h pour que la pente de la sécante vaille 3.', test: v => Math.abs(v.h - 2) < 0.05, bravo: 'Pour f(x) = 0,5x², la pente de la sécante vaut 2 + h/2. Avec h = 2 : 3.' }
        ] },
      { id: 'derivees', type: 'association', titre: 'Chaque fonction sa dérivée',
        consigne: 'Relie chaque fonction f à sa dérivée f′.',
        paires: [['5', '0'], ['3x', '3'], ['x²', '2x'], ['x³', '3x²'], ['4x² − x', '8x − 1'], ['−x³ + 6x', '−3x² + 6'], ['2x³ + x²', '6x² + 2x']] },
      { id: 'calculer', type: 'calcul', titre: 'Dériver et calculer',
        consigne: 'Tape la dérivée (écris x² comme x^2) ou le nombre demandé.',
        questions: [
          { q: 'f(x) = 3x² + 2x − 1. f′(x) = ?', rep: '6x+2', pourquoi: '3 × 2x + 2.' },
          { q: 'f(x) = x³ − 4x. f′(x) = ?', rep: '3x^2-4', pourquoi: '3x² − 4.' },
          { q: 'f(x) = −2x³ + 5. f′(x) = ?', rep: '-6x^2', pourquoi: '−2 × 3x², et la constante disparaît.' },
          { q: 'f(x) = x². Calcule f′(5).', rep: 10, pourquoi: 'f′(x) = 2x, donc f′(5) = 10.' },
          { q: 'f(x) = x³ − 3x. Calcule f′(2).', rep: 9, pourquoi: 'f′(x) = 3x² − 3, f′(2) = 12 − 3 = 9.' },
          { q: 'f(x) = x². Taux de variation entre 1 et 4 ?', rep: 5, pourquoi: '(16 − 1) ÷ (4 − 1) = 15 ÷ 3 = 5.' },
          { q: 'f(x) = x², a = 1. Équation de la tangente : y = ?', rep: '2x-1', indice: '…x + …', pourquoi: 'f(1) = 1, f′(1) = 2 : y = 2(x − 1) + 1 = 2x − 1.' }
        ] },
      { id: 'variations', type: 'ordre', titre: 'Étudier les variations, pas à pas',
        consigne: 'Remets dans l\'ordre la méthode complète.',
        enonce: 'Étudier les variations de f(x) = x² − 6x + 1 sur ℝ.',
        etapes: ['On calcule la dérivée : f′(x) = 2x − 6.', 'On cherche où elle s\'annule : 2x − 6 = 0 ⟺ x = 3.', 'On étudie son signe : f′(x) < 0 si x < 3, et f′(x) > 0 si x > 3.', 'On en déduit : f décroissante sur ]−∞ ; 3], croissante sur [3 ; +∞[.', 'On calcule l\'extremum : f(3) = 9 − 18 + 1 = −8, c\'est un minimum.', 'On résume tout dans le tableau de variations.'] },
      { id: 'comprendre', type: 'qcm', titre: 'Lire la dérivée',
        consigne: 'Pas de calcul ici, du raisonnement.',
        questions: [
          { q: 'Si f′(x) > 0 sur [0 ; 5], alors f est sur cet intervalle…', choix: ['croissante', 'décroissante', 'positive', 'nulle'], ok: 0, pourquoi: 'Attention : le signe de f′ donne les variations de f, pas le signe de f.' },
          { q: 'La tangente en A a pour équation y = −2x + 3. Alors f′(a) = ?', choix: ['3', '−2', '1', 'on ne peut pas savoir'], ok: 1, pourquoi: 'Le nombre dérivé est le coefficient directeur de la tangente.' },
          { q: 'Sur la figure, la tangente en A est…', fig: tangente(2), choix: ['de pente 2', 'horizontale', 'de pente −2', 'verticale'], ok: 0, pourquoi: 'Quand x avance de 1, la droite monte de 2.' },
          { q: 'Si f′(2) = 0, la tangente en 2 est…', choix: ['verticale', 'horizontale', 'confondue avec la courbe'], ok: 1 },
          { q: 'Sur cette courbe de g(x) = x³ − 3x, g′(x) est négatif pour…', fig: courbeG, choix: ['x < −1', '−1 < x < 1', 'x > 1', 'x < 0'], ok: 1, pourquoi: 'C\'est là que la courbe descend.' },
          { q: 'Le maximum local de g est…', fig: courbeG, choix: ['2, atteint en x = −1', '−1, atteint en x = 2', '4', '−2, atteint en x = 1'], ok: 0 }
        ] },
      { id: 'fiche', type: 'fiche', titre: 'Fiche mémo à garder',
        consigne: 'Tout le module sur une page. Tu peux l\'imprimer.',
        sections: [
          { titre: 'Dérivées', lignes: [['k', '0'], ['kx', 'k'], ['x²', '2x'], ['x³', '3x²'], ['u + v', 'u′ + v′'], ['k × u', 'k × u′']] },
          { titre: 'Tangente en a', lignes: [['Pente', 'f′(a)'], ['Équation', 'y = f′(a)(x − a) + f(a)'], ['f′(a) = 0', 'tangente horizontale']] },
          { titre: 'Variations', lignes: [['f′ > 0', 'f croissante'], ['f′ < 0', 'f décroissante'], ['f′ change de signe en a', 'extremum en a']] },
          { titre: 'Taux de variation', lignes: [['Entre a et b', '(f(b) − f(a)) ÷ (b − a)'], ['Sens', 'pente de la sécante']] }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Dérivée de 4x³ ?', choix: ['12x²', '4x²', '12x³', '3x²'], ok: 0 },
          { q: 'Dérivée de x² − 7x + 2 ?', choix: ['2x − 7', 'x − 7', '2x − 5', '2x²− 7'], ok: 0 },
          { q: 'f(x) = x³. f′(−2) = ?', choix: ['−8', '12', '−12', '6'], ok: 1, pourquoi: '3 × (−2)² = 12.' },
          { q: 'Si f′ est négative sur [1 ; 4], f y est…', choix: ['négative', 'décroissante', 'croissante'], ok: 1 },
          { q: 'Taux de variation de x³ entre 0 et 2 ?', choix: ['4', '8', '2', '6'], ok: 0, pourquoi: '(8 − 0) ÷ 2 = 4.' },
          { q: 'f(2) = 5 et f′(2) = 3. Tangente en 2 ?', choix: ['y = 3x − 1', 'y = 5x + 3', 'y = 3x + 5', 'y = 2x + 1'], ok: 0, pourquoi: 'y = 3(x − 2) + 5 = 3x − 1.' },
          { q: 'f(x) = −x² + 4x. Elle a un maximum en x = ?', choix: ['2', '4', '−2', '0'], ok: 0, pourquoi: 'f′(x) = −2x + 4 s\'annule en 2, positive avant, négative après.' },
          { q: 'Le nombre dérivé f′(a) est…', choix: ['l\'image de a', 'la pente de la tangente en a', 'l\'aire sous la courbe'], ok: 1 }
        ] }
    ]
  };
})();
