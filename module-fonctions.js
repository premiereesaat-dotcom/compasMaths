/* Module — Fonctions et droites : lire un graphique, tracer une droite. */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, nb = window.HASARD.nb;
  /* La courbe « fil rouge » du module : f(x) = 0,25(x + 1)(x − 3)(x − 5), sur [−2 ; 6]. */
  const f = x => 0.25 * (x + 1) * (x - 3) * (x - 5);
  const cadre = { xmin: -2, xmax: 6, ymin: -4, ymax: 5, w: 340, h: 260 };
  const courbeF = (extra = () => '') => G(Object.assign({ titre: 'Courbe de la fonction f' }, cadre), r => r.courbe(f) + r.txt(5.3, 4.2, 'Cf') + extra(r));
  /* Une courbe simple pour la lecture d'images et d'antécédents : g(x) = (x − 1)² − 3 sur [−2 ; 4]. */
  const g = x => (x - 1) * (x - 1) - 3;
  const courbeG = extra => G({ xmin: -2, xmax: 4, ymin: -4, ymax: 6, w: 320, h: 260, titre: 'Courbe de la fonction g' }, r => r.courbe(g) + r.txt(3.3, 5.2, 'Cg') + (extra ? extra(r) : ''));

  /* ---------- Calculs guidés pas à pas (même méthode que les bases) ---------- */
  const PAS = (d, palier) => window.COMPAS.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.COMPAS.reprendre(exo, tirer, window.COMPAS.palierDe(k, 6), k);
  const HZ = window.HASARD, nbz = HZ.nb, par = v => v < 0 ? `(${nbz(v)})` : nbz(v);
  const arr = v => Math.round(v * 1e6) / 1e6;
  const sgn = v => v < 0 ? `− ${nbz(-v)}` : `+ ${nbz(v)}`;
  const ecrFrac = (a, b) => { const g = (x, y) => y ? g(y, x % y) : Math.abs(x); const d = g(a, b) * Math.sign(b); return b / d === 1 ? nbz(a / d) : `${nbz(a / d)}/${b / d}`; };
  const droiteTxt = (m, p, mt) => `${m === 1 ? '' : m === -1 ? '−' : mt}x${p ? ' ' + sgn(p) : ''}`;
  function pasCoef(xa, ya, xb, yb) {
    const dy = yb - ya, dx = xb - xa;
    return [{ q: `Écart des ordonnées : [r:${nbz(yb)}] − [r:${par(ya)}] = ?`, rep: dy, fleche: 'on soustrait les y : y_B − y_A'.replace(/_/g, ''), ligne: `écart des y = [r:${nbz(dy)}]`, aide: `Le y de B moins le y de A : ${nbz(yb)} − ${par(ya)}.` },
      { q: `Écart des abscisses : [b:${nbz(xb)}] − [b:${par(xa)}] = ?`, rep: dx, fleche: 'on soustrait les x, dans le même ordre', ligne: `écart des x = [b:${nbz(dx)}]`, aide: `Le x de B moins le x de A : ${nbz(xb)} − ${par(xa)}.` },
      { q: `Coefficient directeur : m = {${nbz(dy)}|${nbz(dx)}} = ?`, rep: dy / dx, affiche: ecrFrac(dy, dx), fleche: 'on divise : écart des y ÷ écart des x', ligne: `m = [v:${ecrFrac(dy, dx)}]`, aide: `${nbz(dy)} ÷ ${nbz(dx)}. Le résultat peut être une fraction ou négatif.` }];
  }
  const ptsTxt = (xa, ya, xb, yb) => `A([b:${nbz(xa)}] ; [r:${nbz(ya)}]) et B([b:${nbz(xb)}] ; [r:${nbz(yb)}])`;
  function exoCoef(xa, ya, xb, yb, palier) {
    const m = (yb - ya) / (xb - xa);
    return PAS({ q: `Coefficient directeur de la droite (AB), avec A(${nbz(xa)} ; ${nbz(ya)}) et B(${nbz(xb)} ; ${nbz(yb)}) ?`, depart: ptsTxt(xa, ya, xb, yb),
      pas: pasCoef(xa, ya, xb, yb), fin: { q: 'm = ?', rep: m, affiche: ecrFrac(yb - ya, xb - xa), aide: `m = (y_B − y_A) ÷ (x_B − x_A) = ${nbz(yb - ya)} ÷ ${nbz(xb - xa)}.`.replace(/_/g, '') },
      bravo: `m = {${nbz(yb - ya)}|${nbz(xb - xa)}} = ${ecrFrac(yb - ya, xb - xa)}` }, palier);
  }
  /* Deux points d'une droite y = mx + p, avec m = mn/md. */
  function tirerPoints(k) {
    let mn, md, p;
    if (k < 2) { mn = HZ.ent(1, 3); md = 1; p = HZ.ent(-3, 5); }
    else if (k < 4) { mn = -HZ.ent(1, 4); md = 1; p = HZ.ent(-5, 8); }
    else { mn = HZ.choix([1, -1, 3, -3]); md = 2; p = HZ.ent(-4, 4); }
    const xa = md * HZ.ent(k < 2 ? 0 : -2, 2), xb = xa + md * HZ.ent(1, 3);
    return [xa, mn / md * xa + p, xb, mn / md * xb + p];
  }
  function exoEqDroite(xa, ya, xb, yb, palier) {
    const dy = yb - ya, dx = xb - xa, m = dy / dx, mxa = m * xa, p = ya - mxa, mt = ecrFrac(dy, dx);
    const eqTxt = droiteTxt(m, p, mt.includes('/') ? `{${mt.replace('/', '|')}}` : mt), rep = `(${dy}/${dx})*x+(${p})`;
    return PAS({ q: `Équation de la droite (AB), avec A(${nbz(xa)} ; ${nbz(ya)}) et B(${nbz(xb)} ; ${nbz(yb)}) ?`, depart: ptsTxt(xa, ya, xb, yb) + ' · on cherche y = [v:m]x + [j:p]',
      pas: pasCoef(xa, ya, xb, yb).concat([
        { q: `On utilise A : [v:${mt}] × [b:${par(xa)}] = ?`, rep: mxa, fleche: 'A est sur la droite : on calcule m × x_A'.replace(/_/g, ''), ligne: `m × x_A = ${nbz(mxa)}`.replace(/_/g, '') },
        { q: `Ordonnée à l'origine : p = [r:${nbz(ya)}] − ${par(mxa)} = ?`, rep: p, fleche: 'p = y_A − m × x_A'.replace(/_/g, ''), ligne: `p = [j:${nbz(p)}]`, aide: `Comme y_A = m × x_A + p, on a p = y_A − m × x_A = ${nbz(ya)} − ${par(mxa)}.`.replace(/_/g, '') },
        { q: 'L\'équation : y = ?', rep, affiche: eqTxt, fleche: 'on assemble y = mx + p', ligne: `y = [r:${eqTxt}]`, aide: `On remplace m par ${mt} et p par ${nbz(p)} dans y = mx + p.` }]),
      fin: { q: 'Équation : y = ?', rep, affiche: eqTxt, aide: `m = ${mt} (écart des y ÷ écart des x), puis p = y_A − m × x_A = ${nbz(p)}.`.replace(/_/g, '') },
      bravo: `(AB) : y = ${eqTxt}` }, palier);
  }

  window.MODULES['fonctions'] = {
    intro: 'Une fonction, c\'est une machine : on entre un nombre x, il en sort un seul nombre f(x). Sa courbe la montre en entier, d\'un coup d\'œil. Savoir **lire** une courbe et **tracer** une droite, c\'est un quart des automatismes de l\'épreuve.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Lire une courbe',
        consigne: 'Regarde bien les figures : tout se lit avec les deux axes.',
        blocs: [
          { titre: 'Image et antécédent', liste: ['**L\'image** de 3 par g, c\'est g(3) : on part de 3 sur l\'axe horizontal, on monte jusqu\'à la courbe, on lit la hauteur.', '**Un antécédent** de 1 par g, c\'est un x tel que g(x) = 1 : on part de 1 sur l\'axe vertical, on va jusqu\'à la courbe, on redescend lire x. Il peut y en avoir plusieurs, ou aucun.'],
            exemple: 'g(3) = 1. Les antécédents de 1 sont −1 et 3.', fig: courbeG(r => r.tirets(3, 1) + r.tirets(-1, 1) + r.pt(3, 1, '') + r.pt(-1, 1, '')) },
          { titre: 'Résoudre graphiquement', liste: ['g(x) = k : les abscisses des points de la courbe à la hauteur k.', 'g(x) > k : les x pour lesquels la courbe est **au-dessus** de la droite horizontale y = k.', 'g(x) < k : là où la courbe est **en dessous**.'],
            exemple: 'g(x) < 1 pour x entre −1 et 3 : S = ]−1 ; 3[.' },
          { titre: 'Signe et variations', liste: ['Signe : f(x) > 0 quand la courbe est au-dessus de l\'axe horizontal, f(x) < 0 en dessous.', 'Variations : la fonction est croissante quand la courbe monte (de gauche à droite), décroissante quand elle descend.', 'On résume tout dans un tableau de variations, avec des flèches.'],
            fig: courbeF() },
          { titre: 'Un point est-il sur la courbe ?', texte: 'Le point A(a ; b) est sur la courbe de f si et seulement si f(a) = b. On remplace et on calcule.', exemple: 'f(x) = x² − 1. A(3 ; 8) : f(3) = 9 − 1 = 8, donc A est sur la courbe.' },
          { titre: 'Les droites : y = mx + p', liste: ['**p**, l\'ordonnée à l\'origine : la droite coupe l\'axe vertical à la hauteur p.', '**m**, le coefficient directeur : quand x avance de 1, y change de m. Si m > 0, la droite monte ; si m < 0, elle descend ; si m = 0, elle est horizontale.', 'Avec deux points A et B : m = (yB − yA) ÷ (xB − xA).'],
            fig: G({ xmin: -1, xmax: 5, ymin: -1, ymax: 6, w: 300, h: 240, titre: 'Droite y = 2x − 1' }, r => r.droite(2, -1) + r.seg(1, 1, 2, 1, 't b') + r.seg(2, 1, 2, 3, 't b') + r.txt(1.3, 0.5, '+1') + r.txt(2.2, 1.8, '+2') + r.pt(0, -1, 'p = −1', 'e', 6, 14) + r.txt(2.6, 5.4, 'y = 2x − 1')) }
        ] },
      { id: 'lecture', type: 'qcm', titre: 'Lecture graphique',
        consigne: 'Toutes les réponses se lisent sur la courbe de g. Prends le temps de suivre la grille.',
        questions: [
          { q: 'Que vaut g(0) ?', fig: courbeG(), choix: ['−3', '−2', '0', '1'], ok: 1, pourquoi: 'En x = 0, la courbe passe à la hauteur −2.' },
          { q: 'Que vaut g(1) ?', fig: courbeG(), choix: ['−3', '−2', '1', '0'], ok: 0, pourquoi: 'C\'est le point le plus bas de la courbe : (1 ; −3).' },
          { q: 'Quels sont les antécédents de 6 par g ?', fig: courbeG(), choix: ['−2 et 4', '6', '−2 seulement', 'il n\'y en a pas'], ok: 0, pourquoi: 'La courbe atteint la hauteur 6 en x = −2 et en x = 4.' },
          { q: 'Combien de solutions a l\'équation g(x) = −4 ?', fig: courbeG(), choix: ['0', '1', '2', '3'], ok: 0, pourquoi: 'La courbe ne descend jamais sous −3.' },
          { q: 'Sur quel intervalle g est-elle croissante ?', fig: courbeG(), choix: ['[−2 ; 1]', '[1 ; 4]', '[−3 ; 6]', '[−2 ; 4]'], ok: 1, pourquoi: 'La courbe monte à partir de x = 1. Attention : on donne des valeurs de x, pas de y.' },
          { q: 'Solutions de g(x) ≥ 1 ?', fig: courbeG(r => r.droite(0, 1, 'b fin')), choix: ['[−1 ; 3]', '[−2 ; −1] ∪ [3 ; 4]', '[1 ; 6]', '[−2 ; 4]'], ok: 1, pourquoi: 'La courbe est au-dessus de la droite y = 1 à gauche de −1 et à droite de 3.' }
        ] },
      { id: 'droite', type: 'explore', titre: 'Pilote une droite',
        consigne: 'Change m et p avec les curseurs. Regarde comment la droite bouge, puis relève les défis.',
        curseurs: [{ nom: 'm', label: 'Coefficient directeur m', min: -3, max: 3, pas: 0.5, val: 1 }, { nom: 'p', label: 'Ordonnée à l\'origine p', min: -4, max: 4, pas: 1, val: 0 }],
        dessin: v => G({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, w: 340, h: 300, titre: 'Droite d\'équation y = mx + p' }, r => r.droite(v.m, v.p) + r.pt(2, 3, 'A', 'e') + r.pt(-2, -1, 'B', 'e') + r.pt(0, v.p, '', '')),
        legende: v => {
          const mx = v.m === 0 ? '' : v.m === 1 ? 'x' : v.m === -1 ? '−x' : nb(v.m) + 'x';
          const p = v.m === 0 ? nb(v.p) : v.p > 0 ? ' + ' + nb(v.p) : v.p < 0 ? ' − ' + nb(-v.p) : '';
          return `**y = ${mx}${p}**` + (v.m > 0 ? ' · la droite monte.' : v.m < 0 ? ' · la droite descend.' : ' · la droite est horizontale.');
        },
        defis: [
          { consigne: 'Fais passer la droite par A(2 ; 3) et B(−2 ; −1).', test: v => v.m === 1 && v.p === 1, bravo: 'm = (3 − (−1)) ÷ (2 − (−2)) = 4 ÷ 4 = 1, et p = 1.' },
          { consigne: 'Trace une droite horizontale passant par A.', test: v => v.m === 0 && v.p === 3, bravo: 'y = 3 : m = 0.' },
          { consigne: 'Trace la droite qui passe par l\'origine et par A.', test: v => v.m === 1.5 && v.p === 0, bravo: 'y = 1,5x : une fonction linéaire, et m = 3 ÷ 2.' },
          { consigne: 'Trace la droite de coefficient directeur −1 qui passe par B.', test: v => v.m === -1 && v.p === -3, bravo: 'y = −x − 3 : on vérifie que −(−2) − 3 = −1.' }
        ] },
      { id: 'droites', type: 'association', titre: 'Chaque droite son équation',
        consigne: 'Relie chaque droite dessinée à son équation.', figures: true,
        paires: [
          [G({ xmin: -3, xmax: 3, ymin: -3, ymax: 3, w: 180, h: 150, etiquettes: false }, r => r.droite(2, 0)), 'y = 2x'],
          [G({ xmin: -3, xmax: 3, ymin: -3, ymax: 3, w: 180, h: 150, etiquettes: false }, r => r.droite(-1, 1)), 'y = −x + 1'],
          [G({ xmin: -3, xmax: 3, ymin: -3, ymax: 3, w: 180, h: 150, etiquettes: false }, r => r.droite(0, -2)), 'y = −2'],
          [G({ xmin: -3, xmax: 3, ymin: -3, ymax: 3, w: 180, h: 150, etiquettes: false }, r => r.droite(0.5, 1)), 'y = 0,5x + 1']
        ] },
      { id: 'calculs', type: 'calcul', titre: 'Calculs sur les droites et les fonctions',
        consigne: 'Tape ta réponse.',
        questions: [
          { q: 'f(x) = 3x − 5. Calcule f(4).', rep: 7, pourquoi: '3 × 4 − 5 = 7.' },
          { q: 'f(x) = x² − 2x. Calcule f(−3).', rep: 15, pourquoi: '(−3)² − 2 × (−3) = 9 + 6 = 15.' },
          { q: 'A(1 ; 2) et B(3 ; 8). Coefficient directeur de (AB) ?', rep: 3, pourquoi: '(8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.' },
          { q: 'A(0 ; 4) et B(2 ; 0). Coefficient directeur de (AB) ?', rep: -2, pourquoi: '(0 − 4) ÷ (2 − 0) = −2.' },
          { q: 'La droite y = −2x + 6 coupe l\'axe des abscisses en x = ?', rep: 3, pourquoi: '−2x + 6 = 0 ⟺ x = 3.' },
          { q: 'Équation réduite de la droite de coefficient directeur 2 passant par A(1 ; 5) : y = ?', rep: '2x+3', indice: '…x + …', pourquoi: '5 = 2 × 1 + p donc p = 3.' }
        ] },
      { id: 'g-coef', type: 'guide', titre: 'Pas à pas · Le coefficient directeur', n: 6,
        consigne: 'Les abscisses [b:en bleu], les ordonnées [r:en rouge]. On fait les deux écarts, puis on divise.',
        fabrique: GUIDE6(exoCoef, tirerPoints) },
      { id: 'g-eq', type: 'guide', titre: 'Pas à pas · L\'équation d\'une droite', n: 6,
        consigne: 'D\'abord m, puis p avec le point A, puis on écrit y = mx + p.',
        fabrique: GUIDE6(exoEqDroite, tirerPoints) },
      { id: 'signe', type: 'qcm', titre: 'Signe et variations',
        consigne: 'Cette fois, on regarde la courbe de f.',
        questions: [
          { q: 'Sur quel intervalle f(x) est-il négatif ?', fig: courbeF(), choix: ['[−2 ; −1] ∪ [3 ; 5]', '[−1 ; 3]', '[3 ; 6]', '[−2 ; 3]'], ok: 0, pourquoi: 'La courbe est sous l\'axe horizontal entre −2 et −1, puis entre 3 et 5.' },
          { q: 'Combien de fois f change-t-elle de sens de variation sur [−2 ; 6] ?', fig: courbeF(), choix: ['0', '1', '2', '3'], ok: 2, pourquoi: 'Elle monte, redescend, puis remonte : deux changements, donc un maximum et un minimum.' },
          { q: 'Le maximum de f sur [−2 ; 3] est atteint vers…', fig: courbeF(), choix: ['x = 0,6', 'x = 3', 'x = −2', 'x = 4,1'], ok: 0, pourquoi: 'C\'est le sommet de la « bosse », un peu après 0.' },
          { q: 'Le point A(1 ; 4) est-il sur la courbe de f, avec f(x) = 0,25(x + 1)(x − 3)(x − 5) ?', choix: ['Oui', 'Non'], ok: 0, pourquoi: 'f(1) = 0,25 × 2 × (−2) × (−4) = 0,25 × 16 = 4. Oui.' }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Lis g(3).', fig: courbeG(), choix: ['1', '3', '−1', '6'], ok: 0 },
          { q: 'Antécédents de −2 par g ?', fig: courbeG(), choix: ['0 et 2', '0 seulement', '−2', '1'], ok: 0, pourquoi: 'g(0) = g(2) = −2.' },
          { q: 'g est décroissante sur…', fig: courbeG(), choix: ['[−2 ; 1]', '[1 ; 4]', '[−3 ; 6]', '[0 ; 2]'], ok: 0 },
          { q: 'La droite y = −3x + 2…', choix: ['monte', 'descend', 'est horizontale', 'passe par l\'origine'], ok: 1, pourquoi: 'm = −3 est négatif.' },
          { q: 'Coefficient directeur de la droite passant par (−1 ; 1) et (1 ; 5) ?', choix: ['2', '4', '3', '−2'], ok: 0, pourquoi: '(5 − 1) ÷ (1 − (−1)) = 4 ÷ 2.' },
          { q: 'f(x) = 2x² + 1. f(−2) = ?', choix: ['−7', '9', '17', '−15'], ok: 1, pourquoi: '2 × 4 + 1.' },
          { q: 'La droite y = 4x − 3 coupe l\'axe des ordonnées en…', choix: ['4', '−3', '3/4', '3'], ok: 1, pourquoi: 'C\'est l\'ordonnée à l\'origine p.' },
          { q: 'Le point (2 ; 5) est sur la droite…', choix: ['y = 2x + 1', 'y = 3x − 2', 'y = x + 2', 'y = −x + 5'], ok: 0, pourquoi: '2 × 2 + 1 = 5.' }
        ] }
    ]
  };
})();
