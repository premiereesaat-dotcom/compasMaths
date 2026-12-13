/* Module — Suites arithmétiques et géométriques : croissance linéaire ou exponentielle. */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, H = window.HASARD, nb = H.nb;
  const termes = (u0, f, n) => { const t = [u0]; for (let i = 1; i <= n; i++) t.push(f(t[i - 1])); return t; };
  const nuage = (t, cls, r) => t.map((v, i) => r.pt(i, v, '', cls)).join('');
  const deuxSuites = (u0, ra, q) => {
    const a = termes(u0, u => u + ra, 8), g = termes(u0, u => u * q, 8);
    const max = Math.max(12, ...a, ...g.filter(v => v < 80)), min = Math.min(0, ...a);
    return G({ xmin: -0.5, xmax: 8.5, ymin: Math.floor(min), ymax: Math.min(60, Math.ceil(max)), w: 340, h: 280, pasY: max > 30 ? 10 : 2, etiqY: max > 30 ? 10 : 4, nomX: 'n', titre: 'Termes des deux suites' },
      r => nuage(a, 'e', r) + nuage(g, '', r));
  };

  /* ---------- Calculs guidés pas à pas (même méthode que les bases) ---------- */
  const PAS = (d, palier) => window.COMPAS.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.COMPAS.reprendre(exo, tirer, window.COMPAS.palierDe(k, 6), k);
  const HZ = window.HASARD, nbz = HZ.nb, par = v => v < 0 ? `(${nbz(v)})` : nbz(v);
  const arr = v => Math.round(v * 1e6) / 1e6;
  const ind = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[+c]).join('');
  function exoArith(a, r, n, palier) {
    const nr = n * r, un = a + nr;
    return PAS({ q: `Suite arithmétique : u₀ = ${nbz(a)} et raison r = ${nbz(r)}. Calcule u${ind(n)}.`, depart: `u₀ = [b:${nbz(a)}], r = [r:${nbz(r)}]`,
      pas: [{ q: `Pour aller de u₀ à u${ind(n)}, combien de fois ajoute-t-on la raison ?`, rep: n, fleche: 'de u₀ à uₙ, on ajoute n fois la raison', ligne: `on ajoute [v:${n}] fois [r:${nbz(r)}]`, aide: `De u₀ à u₁ : 1 fois, de u₀ à u₂ : 2 fois… de u₀ à u${ind(n)} : ${n} fois.` },
        { q: `[v:${n}] × [r:${par(r)}] = ?`, rep: nr, fleche: 'n fois la raison : n × r', ligne: `${n} × ${par(r)} = [v:${nbz(nr)}]` },
        { q: `u${ind(n)} = [b:${nbz(a)}] + ${par(nr)} = ?`, rep: un, fleche: 'on ajoute au premier terme', ligne: `u${ind(n)} = [r:${nbz(un)}]` }],
      fin: { q: `u${ind(n)} = ?`, rep: un, aide: `uₙ = u₀ + n × r : ${nbz(a)} + ${n} × ${par(r)} = ${nbz(un)}.` },
      bravo: `u${ind(n)} = ${nbz(a)} + ${n} × ${par(r)} = ${nbz(un)}` }, palier);
  }
  function tirerArith(k) {
    if (k < 2) return [HZ.ent(1, 10), HZ.ent(2, 5), HZ.ent(3, 6)];
    if (k < 4) return [HZ.ent(10, 50), -HZ.ent(2, 6), HZ.ent(5, 10)];
    return [HZ.ent(-20, 30), HZ.choix([-1, 1]) * HZ.ent(3, 9), HZ.ent(10, 25)];
  }
  function exoGeo(u0, q, n, palier) {
    const t = [u0];
    for (let i = 1; i <= n; i++) t.push(arr(t[i - 1] * q));
    return PAS({ q: `Suite géométrique : u₀ = ${nbz(u0)} et raison q = ${nbz(q)}. Calcule u${ind(n)}.`, depart: `u₀ = [b:${nbz(u0)}], q = [r:${nbz(q)}]`,
      pas: t.slice(1).map((v, i) => ({ q: `u${ind(i + 1)} = ${i ? `[v:${nbz(t[i])}]` : `[b:${nbz(u0)}]`} × [r:${par(q)}] = ?`, rep: v,
        fleche: i ? 'encore × la raison' : 'pour passer au terme suivant, on multiplie par la raison', ligne: `u${ind(i + 1)} = [v:${nbz(v)}]` })),
      fin: { q: `u${ind(n)} = ?`, rep: t[n], aide: `On multiplie ${n} fois par ${nbz(q)} : ${t.map(nbz).join(' → ')}.` },
      bravo: `${t.map(nbz).join(' → ')} : u${ind(n)} = ${nbz(t[n])}` }, palier);
  }
  function tirerGeo(k) {
    if (k < 2) return [HZ.ent(1, 5), HZ.choix([2, 3]), 3];
    if (k < 4) return [HZ.choix([16, 32, 48, 64, 80]), 0.5, HZ.choix([3, 4])];
    return HZ.choix([[HZ.ent(1, 5), -2, 4], [HZ.ent(2, 9), 10, 3], [HZ.choix([100, 200, 500]), 1.1, 2], [HZ.ent(1, 3), 3, 4]]);
  }

  window.MODULES['suites'] = {
    intro: 'Une suite, c\'est une liste de nombres numérotés : u₀, u₁, u₂… Elles décrivent ce qui évolue étape par étape : une épargne, le nombre d\'abonnés d\'un compte, la taille d\'un motif qu\'on agrandit. Deux familles à connaître : **arithmétique** (on ajoute toujours la même chose) et **géométrique** (on multiplie toujours par la même chose).',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Ajouter ou multiplier',
        consigne: 'Lis, puis compare les deux suites sur la figure.',
        blocs: [
          { titre: 'Deux façons de définir une suite', liste: ['**Par une formule en n** : uₙ = 3n + 2. On calcule directement u₁₀ = 32.', '**Par récurrence** : on donne le premier terme et la règle pour passer d\'un terme au suivant. u₀ = 2 et uₙ₊₁ = uₙ + 3. Pour avoir u₃, on calcule u₁, puis u₂, puis u₃.'] },
          { titre: 'Suite arithmétique : on ajoute r', texte: 'uₙ₊₁ = uₙ + r. Le nombre r est la **raison**. La variation absolue est constante : c\'est une croissance **linéaire**, les points sont alignés.',
            liste: ['r > 0 : la suite est croissante.', 'r < 0 : la suite est décroissante.'], exemple: 'u₀ = 2, r = 3 : 2 ; 5 ; 8 ; 11 ; 14…' },
          { titre: 'Suite géométrique : on multiplie par q', texte: 'uₙ₊₁ = q × uₙ (ici avec des termes positifs et q > 0). Le nombre q est la **raison**. La variation relative est constante : c\'est une croissance **exponentielle**, les points s\'envolent (ou s\'écrasent vers 0).',
            liste: ['q > 1 : la suite est croissante.', '0 < q < 1 : la suite est décroissante.'], exemple: 'u₀ = 2, q = 1,5 : 2 ; 3 ; 4,5 ; 6,75…' },
          { titre: 'Les deux sur un dessin', texte: 'En vert, la suite arithmétique 2 ; 5 ; 8… En orange, la suite géométrique 2 ; 3 ; 4,5… Au début, l\'arithmétique est devant. Puis la géométrique la double très vite.', fig: deuxSuites(2, 3, 1.5) },
          { titre: 'Reconnaître une suite à partir de ses termes', liste: ['Les **différences** u₁ − u₀, u₂ − u₁… sont toutes égales : arithmétique.', 'Les **quotients** u₁ ÷ u₀, u₂ ÷ u₁… sont tous égaux : géométrique.'],
            exemple: '5 ; 10 ; 20 ; 40 : quotients tous égaux à 2, géométrique de raison 2.\n5 ; 10 ; 15 ; 20 : différences toutes égales à 5, arithmétique de raison 5.' },
          { titre: 'Pourcentages et suites', texte: 'Une hausse de t % à chaque étape, c\'est multiplier par 1 + t/100 : une suite **géométrique** de raison 1 + t/100.', exemple: '1 000 abonnés, + 10 % par mois : uₙ₊₁ = 1,1 × uₙ.' }
        ] },
      { id: 'explorer', type: 'explore', titre: 'La course des deux suites',
        consigne: 'Les deux suites partent du même u₀. Règle r (arithmétique, en vert) et q (géométrique, en orange), et observe la course.',
        curseurs: [{ nom: 'u0', label: 'Premier terme u₀', min: 1, max: 10, pas: 1, val: 2 }, { nom: 'r', label: 'Raison r (arithmétique)', min: -2, max: 6, pas: 0.5, val: 3 }, { nom: 'q', label: 'Raison q (géométrique)', min: 0.5, max: 2, pas: 0.1, val: 1.5 }],
        dessin: v => deuxSuites(v.u0, v.r, Math.round(v.q * 10) / 10),
        legende: v => { const q = Math.round(v.q * 10) / 10; return `Arithmétique : ${termes(v.u0, u => u + v.r, 3).map(nb).join(' ; ')}…  ·  Géométrique : ${termes(v.u0, u => u * q, 3).map(x => nb(Math.round(x * 100) / 100)).join(' ; ')}…`; },
        defis: [
          { consigne: 'Rends la suite arithmétique décroissante.', test: v => v.r < 0, bravo: 'Raison négative : on enlève à chaque étape.' },
          { consigne: 'Rends la suite géométrique décroissante.', test: v => v.q < 0.95, bravo: '0 < q < 1 : on prend une fraction du terme précédent à chaque étape.' },
          { consigne: 'Rends la suite géométrique constante.', test: v => Math.abs(v.q - 1) < 0.05, bravo: 'q = 1 : on multiplie par 1, rien ne bouge.' },
          { consigne: 'Avec u₀ = 4, fais en sorte que les deux suites aient le même u₁ = 6.', test: v => v.u0 === 4 && v.r === 2 && Math.abs(v.q - 1.5) < 0.05, bravo: '4 + 2 = 6 et 4 × 1,5 = 6. Mais regarde : ensuite, la géométrique gagne.' }
        ] },
      { id: 'reconnaitre', type: 'tri', titre: 'Arithmétique ou géométrique ?',
        consigne: 'Range chaque liste de termes. Calcule les différences, puis les quotients.',
        categories: ['Arithmétique', 'Géométrique', 'Ni l\'un ni l\'autre'],
        items: [
          { t: '3 ; 7 ; 11 ; 15', c: 0 }, { t: '3 ; 6 ; 12 ; 24', c: 1 }, { t: '100 ; 90 ; 80 ; 70', c: 0 },
          { t: '100 ; 50 ; 25 ; 12,5', c: 1 }, { t: '1 ; 4 ; 9 ; 16', c: 2, pourquoi: 'Les différences 3, 5, 7 changent, les quotients aussi : ce sont les carrés.' }, { t: '2 ; 2,2 ; 2,42 ; 2,662', c: 1 },
          { t: '1 ; 2 ; 4 ; 7', c: 2, pourquoi: 'Différences 1, 2, 3 : pas constantes. Quotients 2, 2, 1,75 : pas constants.' }, { t: '−5 ; −2 ; 1 ; 4', c: 0 }
        ] },
      { id: 'calculs', type: 'calcul', titre: 'Calculer des termes',
        consigne: 'Calcule de proche en proche, sur ton brouillon.',
        questions: [
          { q: 'u₀ = 5 et uₙ₊₁ = uₙ + 4. Calcule u₃.', rep: 17, pourquoi: '5 ; 9 ; 13 ; 17.' },
          { q: 'u₀ = 3 et uₙ₊₁ = 2uₙ. Calcule u₄.', rep: 48, pourquoi: '3 ; 6 ; 12 ; 24 ; 48.' },
          { q: 'u₀ = 1 000 et uₙ₊₁ = 0,9uₙ. Calcule u₂.', rep: 810, pourquoi: '1 000 ; 900 ; 810.' },
          { q: 'uₙ = 2n − 1. Calcule u₁₀.', rep: 19, pourquoi: '2 × 10 − 1.' },
          { q: '4 ; 7 ; 10 ; 13… est arithmétique. Quelle est sa raison ?', rep: 3, pourquoi: '7 − 4 = 3.' },
          { q: '80 ; 40 ; 20 ; 10… est géométrique. Quelle est sa raison ?', rep: 0.5, pourquoi: '40 ÷ 80 = 0,5.' },
          { q: 'Un compte a 500 abonnés et en gagne 5 % par mois. Combien en aura-t-il au bout d\'un mois ?', rep: 525, pourquoi: '500 × 1,05 = 525.' }
        ] },
      { id: 'g-arith', type: 'guide', titre: 'Pas à pas · Un terme d\'une suite arithmétique', n: 6,
        consigne: 'On compte combien de fois on ajoute la raison, puis on calcule. Le premier terme [b:en bleu], la raison [r:en rouge].',
        fabrique: GUIDE6(exoArith, tirerArith) },
      { id: 'g-geo', type: 'guide', titre: 'Pas à pas · Un terme d\'une suite géométrique', n: 6,
        consigne: 'Terme après terme, on multiplie par la raison. Puis tu refais tout seul.',
        fabrique: GUIDE6(exoGeo, tirerGeo) },
      { id: 'modeliser', type: 'qcm', titre: 'Modéliser une situation',
        consigne: 'Quelle suite décrit chaque situation ?',
        questions: [
          { q: 'Une imprimerie 3D a 40 bobines de filament et en consomme 3 par semaine. uₙ = nombre de bobines après n semaines.', choix: ['arithmétique de raison −3', 'géométrique de raison 3', 'arithmétique de raison 3', 'géométrique de raison 0,97'], ok: 0 },
          { q: 'Une œuvre vaut 2 000 € et prend 8 % par an. uₙ = valeur après n ans.', choix: ['arithmétique de raison 8', 'arithmétique de raison 160', 'géométrique de raison 1,08', 'géométrique de raison 0,08'], ok: 2 },
          { q: 'On agrandit un motif de 20 % à chaque photocopie. uₙ = largeur après n photocopies.', choix: ['arithmétique de raison 20', 'géométrique de raison 1,2', 'géométrique de raison 0,2', 'géométrique de raison 20'], ok: 1 },
          { q: 'Une suite géométrique de premier terme positif et de raison 0,7 est…', choix: ['croissante', 'décroissante', 'constante'], ok: 1, pourquoi: '0 < 0,7 < 1.' },
          { q: 'Les points (n ; uₙ) d\'une suite arithmétique sont…', choix: ['alignés', 'sur une courbe qui s\'envole', 'au hasard'], ok: 0, pourquoi: 'Croissance linéaire : on monte toujours de r.' },
          { q: 'Lequel de ces nuages de points représente une suite géométrique de raison 2 ?', fig: G({ xmin: -0.5, xmax: 5.5, ymin: 0, ymax: 34, w: 320, h: 220, pasY: 4, etiqY: 8, nomX: 'n', titre: 'Deux nuages de points' }, r => nuage(termes(1, u => u * 2, 5), '', r) + nuage(termes(1, u => u + 5, 5), 'e', r) + r.txt(4.2, 30, 'A') + r.txt(5.1, 22, 'B')), choix: ['Les points orange (A)', 'Les points verts (B)'], ok: 0, pourquoi: '1 ; 2 ; 4 ; 8 ; 16 ; 32 : on double à chaque fois.' }
        ] },
      { id: 'serie', type: 'serie', titre: 'Série express (au hasard)', n: 6,
        consigne: 'Six questions tirées au hasard.',
        generateurs: [
          () => { const u = H.ent(1, 9), r = H.nonNul(-4, 6), n = H.ent(2, 4); return { q: `u₀ = ${u} et uₙ₊₁ = uₙ ${r < 0 ? '− ' + -r : '+ ' + r}. Calcule u${'₀₁₂₃₄'[n]}.`, rep: u + n * r, pourquoi: termes(u, x => x + r, n).map(nb).join(' ; ') + '.' }; },
          () => { const u = H.ent(1, 5), q = H.choix([2, 3]), n = H.ent(2, 3); return { q: `u₀ = ${u} et uₙ₊₁ = ${q}uₙ. Calcule u${'₀₁₂₃₄'[n]}.`, rep: u * Math.pow(q, n), pourquoi: termes(u, x => x * q, n).join(' ; ') + '.' }; },
          () => { const a = H.ent(1, 20), r = H.nonNul(-5, 9); return { q: `${[0, 1, 2, 3].map(k => a + k * r).join(' ; ')}… Raison de cette suite arithmétique ?`.replace(/-/g, '−'), rep: r, pourquoi: `${a + r} − ${a} = ${r}.`.replace(/-/g, '−') }; },
          () => { const a = H.choix([1, 2, 3, 5]), q = H.choix([2, 3, 0.5]); const t = termes(a * 8, x => x * q, 3).map(nb); return { q: `${t.join(' ; ')}… Raison de cette suite géométrique ?`, rep: q, pourquoi: `${t[1]} ÷ ${t[0]} = ${nb(q)}.` }; }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'u₀ = 10, uₙ₊₁ = uₙ − 2. u₃ = ?', choix: ['4', '6', '8', '16'], ok: 0, pourquoi: '10 ; 8 ; 6 ; 4.' },
          { q: 'u₀ = 2, uₙ₊₁ = 3uₙ. u₃ = ?', choix: ['18', '54', '11', '27'], ok: 1, pourquoi: '2 ; 6 ; 18 ; 54.' },
          { q: '6 ; 9 ; 13,5 ; 20,25 est…', choix: ['arithmétique de raison 3', 'géométrique de raison 1,5', 'géométrique de raison 3', 'ni l\'un ni l\'autre'], ok: 1 },
          { q: 'Une baisse de 4 % par an se modélise par une suite géométrique de raison…', choix: ['0,04', '0,96', '1,04', '−4'], ok: 1 },
          { q: 'Une suite arithmétique de raison −0,5 est…', choix: ['croissante', 'décroissante', 'constante'], ok: 1 },
          { q: 'Croissance linéaire, c\'est…', choix: ['une suite arithmétique', 'une suite géométrique'], ok: 0 },
          { q: 'uₙ = n² + 1. u₃ = ?', choix: ['7', '10', '9', '16'], ok: 1 },
          { q: 'Une salle d\'exposition reçoit 200 visiteurs le 1er jour, puis 15 de plus chaque jour. C\'est une suite…', choix: ['arithmétique de raison 15', 'géométrique de raison 15', 'géométrique de raison 1,15', 'arithmétique de raison 200'], ok: 0 }
        ] }
    ]
  };
})();
