/* Module — Cap sur la terminale : un avant-goût, pour celles et ceux qui ont de l'avance.
   Les notions viennent du tronc commun de terminale technologique ; le programme de terminale
   peut évoluer après la réforme de la première : ce module reste un bonus. */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, nb = window.HASARD.nb;
  const expo = q => G({ xmin: -3, xmax: 4, ymin: -1, ymax: 9, w: 320, h: 280, titre: 'Courbe de x ↦ qˣ' }, r => r.courbe(x => Math.pow(q, x)) + r.pt(0, 1, '(0 ; 1)', 'e', 6, -6) + r.pt(1, q, '', ''));

  window.MODULES['terminale'] = {
    intro: 'Tu as de l\'avance, ou tu veux voir où mènent les notions de première ? Voici un avant-goût du tronc commun de terminale technologique. C\'est un **bonus** : rien ici n\'est attendu à l\'épreuve anticipée.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Ce qui t\'attend',
        consigne: 'Chaque notion prolonge un module de première.',
        blocs: [
          { titre: 'Le terme général d\'une suite', texte: 'En première, on calcule les termes de proche en proche. En terminale, on saute directement au rang voulu :',
            liste: ['Suite arithmétique : **uₙ = u₀ + n × r**.', 'Suite géométrique : **uₙ = u₀ × qⁿ**.'], exemple: 'u₀ = 500 abonnés, + 10 % par mois : u₁₂ = 500 × 1,1¹² ≈ 1 569.' },
          { titre: 'Les fonctions exponentielles x ↦ qˣ', texte: 'Elles prolongent les suites géométriques à tous les nombres réels (q > 0). La courbe passe toujours par (0 ; 1).', liste: ['q > 1 : croissante, elle s\'envole.', '0 < q < 1 : décroissante, elle s\'écrase vers 0.'], fig: expo(2) },
          { titre: 'La fonction inverse x ↦ 1/x', texte: 'Définie pour x ≠ 0. Sa courbe est une **hyperbole**, en deux morceaux. Elle est décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[. Sa dérivée est −1/x².',
            fig: G({ xmin: -4, xmax: 4, ymin: -4, ymax: 4, w: 300, h: 260, titre: 'Hyperbole' }, r => r.courbe(x => 1 / x, '', -4, -0.01) + r.courbe(x => 1 / x, '', 0.01, 4)) },
          { titre: 'Le logarithme décimal', texte: 'log(10ⁿ) = n. C\'est l\'outil qui « remet à plat » les grandes échelles : décibels, magnitude des séismes, pH en chimie.', exemple: 'log(1 000) = 3 ; log(0,01) = −2.' },
          { titre: 'Répéter une épreuve : la loi binomiale', texte: 'En première, on fait des arbres pour 2, 3 ou 4 répétitions. En terminale, on compte le nombre de succès X sur n répétitions indépendantes d\'une épreuve de Bernoulli de paramètre p : X suit la loi binomiale. Son espérance vaut **n × p**.',
            exemple: '20 tirs, probabilité 0,8 de réussite à chaque fois : en moyenne 20 × 0,8 = 16 tirs réussis.' }
        ] },
      { id: 'explorer', type: 'explore', titre: 'La courbe exponentielle',
        consigne: 'Fais varier q et observe la courbe de x ↦ qˣ.',
        curseurs: [{ nom: 'q', label: 'Base q', min: 0.2, max: 3, pas: 0.1, val: 1.5 }],
        dessin: v => expo(Math.round(v.q * 10) / 10),
        legende: v => { const q = Math.round(v.q * 10) / 10; return `q = ${nb(q)} : ${q > 1 ? 'croissante' : q < 1 ? 'décroissante' : 'constante (égale à 1)'}. Au point d'abscisse 1, la hauteur vaut q.`; },
        defis: [
          { consigne: 'Rends la courbe décroissante.', test: v => v.q < 0.95, bravo: '0 < q < 1.' },
          { consigne: 'Trouve q pour que la courbe passe par (2 ; 4).', test: v => Math.abs(v.q - 2) < 0.05, bravo: '2² = 4.' },
          { consigne: 'Trouve q pour que la courbe passe par (2 ; 9).', test: v => Math.abs(v.q - 3) < 0.05, bravo: '3² = 9.' }
        ] },
      { id: 'calculs', type: 'calcul', titre: 'Premiers calculs de terminale',
        consigne: 'Tape ta réponse. Les puissances s\'écrivent avec ^ : 2^10.',
        questions: [
          { q: 'u₀ = 7 et r = 3 (arithmétique). u₂₀ = ?', rep: 67, pourquoi: '7 + 20 × 3.' },
          { q: 'u₀ = 3 et q = 2 (géométrique). u₅ = ?', rep: 96, pourquoi: '3 × 2⁵ = 3 × 32.' },
          { q: 'log(100 000) = ?', rep: 5, pourquoi: '100 000 = 10⁵.' },
          { q: 'log(0,001) = ?', rep: -3, pourquoi: '0,001 = 10⁻³.' },
          { q: 'X suit la loi binomiale de paramètres n = 50 et p = 0,2. E(X) = ?', rep: 10, pourquoi: '50 × 0,2.' },
          { q: 'f(x) = 1/x. f(0,25) = ?', rep: 4, pourquoi: '1 ÷ 0,25 = 4.' }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan bonus', final: true,
        consigne: 'Six questions pour voir où tu en es. 70 % pour valider.',
        questions: [
          { q: 'Terme général d\'une suite géométrique ?', choix: ['uₙ = u₀ + nq', 'uₙ = u₀ × qⁿ', 'uₙ = qⁿ⁺¹'], ok: 1 },
          { q: 'La courbe de x ↦ 0,5ˣ est…', choix: ['croissante', 'décroissante', 'une droite'], ok: 1 },
          { q: 'Toutes les courbes x ↦ qˣ passent par…', choix: ['(0 ; 0)', '(0 ; 1)', '(1 ; 0)'], ok: 1, pourquoi: 'q⁰ = 1.' },
          { q: 'La fonction inverse est définie…', choix: ['partout', 'sauf en 0', 'seulement pour x > 0'], ok: 1 },
          { q: 'log(10) = ?', choix: ['0', '1', '10'], ok: 1 },
          { q: 'Espérance d\'une loi binomiale (n ; p) ?', choix: ['n + p', 'n × p', 'p ÷ n'], ok: 1 }
        ] }
    ]
  };
})();
