/* Module — Calcul littéral et équations : développer, factoriser, résoudre, isoler une lettre. */
window.MODULES = window.MODULES || {};
(function () {
  const H = window.HASARD;
  const sg = n => n < 0 ? `− ${-n}` : `+ ${n}`;             /* « + 3 » ou « − 3 » */
  const coef = (a, l = 'x') => a === 1 ? l : a === -1 ? '−' + l : `${a}`.replace('-', '−') + l;
  /* Une balance au trait : ce qu'on fait d'un côté, on le fait de l'autre. */
  const balance = `<svg viewBox="0 0 320 170" class="graphe" role="img" aria-label="Balance en équilibre : 3x + 2 d'un côté, 11 de l'autre">
    <path class="t" d="M160 30v110M110 150h100M40 50h240"/><path class="t" d="M40 50l-24 50h48zM280 50l-24 50h48z"/>
    <path class="t" d="M16 100c0 14 48 14 48 0M256 100c0 14 48 14 48 0"/><circle class="t" cx="160" cy="30" r="5"/>
    <text class="et c" x="40" y="92">3x + 2</text><text class="et c" x="280" y="92">11</text></svg>`;

  /* ---------- Guidage : la distributivité avec des flèches ---------- */
  const N = v => String(v).replace('-', '−');
  const terme = (c, lettre) => lettre ? (c === 1 ? 'x' : c === -1 ? '−x' : N(c) + 'x') : N(c);
  const marq = `<defs>${['r', 'b'].map(c => `<marker id="fd-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk-${c}"/></marker>`).join('')}</defs>`;
  const txt = (x, s, c = '') => `<text x="${x}" y="86" class="sc ${c}" font-size="28" text-anchor="middle">${s}</text>`;
  const arcD = (x1, x2, c, h) => `<path class="sc-fl f${c}" d="M${x1} 60C${x1} ${60 - h} ${x2} ${60 - h} ${x2} 60" marker-end="url(#fd-${c})"/>`;
  /* k(x + b) : deux flèches partent de k. */
  const dessinSimple = (k, b, fleches) => `<svg viewBox="0 0 300 110" class="graphe schema-svg" role="img" aria-label="Distributivité : ${N(k)} multiplie chaque terme">${marq}
    ${txt(40, N(k), 'tv')}${txt(78, '(')}${txt(115, 'x', 'tr')}${txt(165, b < 0 ? '−' : '+')}${txt(210, Math.abs(b), 'tb')}${txt(245, ')')}
    ${fleches ? arcD(40, 112, 'r', 40) + arcD(44, 206, 'b', 62) : ''}</svg>`;
  /* (x + a)(x + b) : quatre flèches. */
  const dessinDouble = (a, b, fleches) => `<svg viewBox="0 0 380 120" class="graphe schema-svg" role="img" aria-label="Double distributivité">${marq}
    ${txt(30, '(')}${txt(60, 'x', 'tr')}${txt(100, a < 0 ? '−' : '+')}${txt(135, Math.abs(a), 'tb')}${txt(165, ')')}${txt(200, '(')}${txt(235, 'x')}${txt(275, b < 0 ? '−' : '+')}${txt(315, Math.abs(b))}${txt(345, ')')}
    ${fleches ? arcD(60, 232, 'r', 46) + arcD(60, 312, 'r', 70) + `<path class="sc-fl fb" d="M135 94C135 124 232 124 232 94" marker-end="url(#fd-b)"/><path class="sc-fl fb" d="M135 94C135 134 312 134 312 94" marker-end="url(#fd-b)"/>` : ''}</svg>`;
  const R = (...x) => window.COMPAS.reprendre(...x);
  function exoDev(k, b, palier) {
    const L = window.COMPAS.lignes, rep = `${k}x+${k * b}`.replace('+-', '-');
    const res = `${terme(k, true)} ${k * b < 0 ? '−' : '+'} ${Math.abs(k * b)}`;
    const produits = `[r:${N(k)} × x] ${b < 0 ? '+' : '+'} [b:${N(k)} × (${N(b)})]`.replace(`(${Math.abs(b)})`, `${Math.abs(b)}`);
    const q = `Développe ${N(k)}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)})`;
    if (palier === 3) return { palier, q, cache: true, schema: () => dessinSimple(k, b, true) + L([{ fleche: 'chaque flèche est une multiplication' }, produits, `[v:${res}]`]),
      etapes: [{ q: 'Forme développée :', rep, affiche: res, aide: `${N(k)} multiplie x, puis ${N(k)} multiplie ${N(b)}.` }] };
    return { palier, q, schema: i => dessinSimple(k, b, palier === 1) + L([{ fleche: palier === 1 ? `[v:${N(k)}] multiplie chaque terme de la parenthèse` : '' }, produits].concat(i >= 2 ? [`[v:${res}]`] : [])),
      etapes: [{ q: `Flèche rouge : [r:${N(k)} × x] = ?`, rep: `${k}x`, affiche: terme(k, true), aide: `${N(k)} fois x s'écrit ${terme(k, true)}.` },
        { q: `Flèche bleue : [b:${N(k)} × ${b < 0 ? '(' + N(b) + ')' : b}] = ?`, rep: k * b, aide: k * b < 0 ? 'Signes différents : le résultat est négatif.' : (k < 0 ? 'Moins par moins donne plus.' : `${k} × ${b}.`) }],
      bravo: `${q.replace('Développe ', '')} = ${res}` };
  }
  function exoDouble(a, b, palier) {
    const L = window.COMPAS.lignes, s = a + b, p = a * b;
    const res = `x² ${s === 0 ? '' : (s < 0 ? '− ' : '+ ') + terme(Math.abs(s), true) + ' '}${p < 0 ? '−' : '+'} ${Math.abs(p)}`;
    const q = `Développe (x ${a < 0 ? '−' : '+'} ${Math.abs(a)})(x ${b < 0 ? '−' : '+'} ${Math.abs(b)})`;
    const P = v => v < 0 ? `(${N(v)})` : `${v}`, sgn = v => v < 0 ? '−' : '+';
    const etapes4 = `[r:x × x] + [r:x × ${P(b)}] + [b:${N(a)} × x] + [b:${N(a)} × ${P(b)}]`;
    const quatre = `x² ${sgn(b)} ${terme(Math.abs(b), true)} ${sgn(a)} ${terme(Math.abs(a), true)} ${sgn(p)} ${Math.abs(p)}`;
    if (palier === 3) return { palier, q, cache: true, schema: () => dessinDouble(a, b, true) + L([etapes4, `[v:${res}]`]),
      etapes: [{ q: 'Forme développée et réduite :', rep: `(x+${a})(x+${b})`.replace(/\+-/g, '-'), affiche: res, aide: 'Quatre produits, puis on regroupe les termes en x.' }] };
    return { palier, q, schema: i => dessinDouble(a, b, palier === 1) + L([etapes4].concat(i >= 4 ? [quatre] : [], i >= 5 ? [`[v:${res}]`] : [])),
      etapes: [{ q: '[r:x × x] = ?', rep: 'x^2', affiche: 'x²', aide: 'x fois x, c\'est x au carré : x².' },
        { q: `[r:x × ${P(b)}] = ?`, rep: `${b}x`, affiche: terme(b, true), aide: `On écrit le nombre devant : ${terme(b, true)}.` },
        { q: `[b:${N(a)} × x] = ?`, rep: `${a}x`, affiche: terme(a, true) },
        { q: `[b:${N(a)} × ${P(b)}] = ?`, rep: p, aide: p < 0 ? 'Signes différents : négatif.' : 'Même signe : positif.' },
        { q: `On regroupe les x : ${terme(b, true)} ${a < 0 ? '−' : '+'} ${terme(Math.abs(a), true)} = ? (un nombre suivi de x)`, rep: `${s}x`, affiche: terme(s, true) || '0', aide: `${N(b)} ${a < 0 ? '−' : '+'} ${Math.abs(a)} = ${N(s)}.` }],
      bravo: `${q.replace('Développe ', '')} = ${res}` };
  }

  /* ---------- Guidage : les équations, en faisant la même chose des deux côtés ---------- */
  function exoEq(a, b, c, x, palier) {
    /* a·x + b = c·x + d, avec la solution x ; c = 0 pour les plus simples */
    const L = window.COMPAS.lignes, d = a * x + b - c * x, A = a - c, D = d - b;
    const g = c === 0 ? `${terme(a, true)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}` : `${terme(a, true)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;
    const dr = c === 0 ? N(d) : `${terme(c, true)} ${d < 0 ? '−' : '+'} ${Math.abs(d)}`;
    const q = `Résous ${g} = ${dr}`;
    const lig = [`${g} = ${dr}`];
    const ops = [];
    if (c !== 0) { ops.push({ f: `${c < 0 ? '+ ' + terme(-c, true) : '− ' + terme(c, true)}`, l: `${terme(A, true)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(d)}`, q: `On ${c < 0 ? 'ajoute ' + terme(-c, true) : 'enlève ' + terme(c, true)} des deux côtés. Combien de x reste-t-il à gauche ? (${N(a)} ${c < 0 ? '+' : '−'} ${Math.abs(c)})`, rep: A, aide: `${N(a)} ${c < 0 ? '+' : '−'} ${Math.abs(c)} = ${N(A)}.` }); }
    ops.push({ f: b < 0 ? `+ ${-b}` : `− ${b}`, l: `${terme(A, true)} = ${N(D)}`, q: `On ${b < 0 ? 'ajoute ' + -b : 'enlève ' + b} des deux côtés. À droite : ${N(d)} ${b < 0 ? '+ ' + -b : '− ' + b} = ?`, rep: D, aide: `Pour faire disparaître le ${b < 0 ? '−' : '+'} ${Math.abs(b)} de gauche, on fait l'inverse des deux côtés.` });
    if (A !== 1) ops.push({ f: `÷ ${N(A)}`, l: `x = ${N(x)}`, q: `On divise les deux côtés par ${N(A)}. x = ?`, rep: x, aide: `${N(D)} ÷ ${N(A)}.` });
    else ops[ops.length - 1].l = `x = ${N(x)}`;
    if (palier === 3) return { palier, q, cache: true, schema: () => L(lig.concat(...ops.map(o => [{ fleche: o.f, droite: o.f }, o.l]))),
      etapes: [{ q: 'x = ?', rep: x, aide: 'Fais la même chose des deux côtés, jusqu\'à avoir x tout seul.' }] };
    return { palier, q, schema: i => L(lig.concat(...ops.map((o, j) => j < i ? [{ fleche: `[v:${o.f}]`, droite: `[v:${o.f}]` }, o.l] : j === i && palier === 1 ? [{ fleche: `[v:${o.f}] ?`, droite: `[v:${o.f}] ?` }] : []))),
      etapes: ops.map(o => ({ q: o.q, rep: o.rep, aide: o.aide })),
      bravo: `x = ${N(x)}. Vérifie : remplace x par ${N(x)} des deux côtés, tu dois trouver le même nombre.` };
  }
  const tirerDev = k => { const kk = k < 2 ? H.ent(2, 5) : H.nonNul(-5, 6); const b = k < 2 ? H.ent(1, 9) : H.nonNul(-9, 9); return [kk, b]; };
  const tirerEq = k => {
    const x = k < 2 ? H.ent(1, 6) : H.ent(-4, 8);
    if (k < 2) return [H.ent(2, 5), H.ent(1, 9), 0, x];
    if (k < 4) return [H.ent(2, 6), H.nonNul(-9, 9), 0, x];
    const c = H.ent(1, 3); return [c + H.ent(1, 4), H.nonNul(-8, 8), c, x];
  };

  window.MODULES['litteral'] = {
    intro: 'Une lettre, c\'est juste un nombre qu\'on ne connaît pas encore. Ici on avance pas à pas, avec des flèches et des couleurs, pour **développer**, **factoriser**, **résoudre** et **isoler** une lettre dans une formule : quatre gestes qui servent dans tous les chapitres de première.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Les quatre gestes',
        consigne: 'Lis chaque bloc et refais les exemples sur ton brouillon.',
        blocs: [
          { titre: 'Développer : transformer un produit en somme', texte: 'On distribue : chaque terme de la première parenthèse multiplie chaque terme de la seconde.',
            exemple: '3(x + 4) = 3x + 12\n(x + 2)(x − 5) = x² − 5x + 2x − 10 = x² − 3x − 10' },
          { titre: 'Les trois identités remarquables', liste: ['(a + b)² = a² + 2ab + b²', '(a − b)² = a² − 2ab + b²', '(a + b)(a − b) = a² − b²'],
            piege: '(x + 3)² n\'est pas x² + 9 : il manque le double produit 6x.' },
          { titre: 'Factoriser : transformer une somme en produit', texte: 'On repère un facteur commun et on le « sort ».',
            exemple: '5x + 15 = 5(x + 3)\nx² − 4x = x(x − 4)\nx² − 9 = (x − 3)(x + 3)' },
          { titre: 'Résoudre une équation : la balance', texte: 'Ce qu\'on fait d\'un côté, on le fait de l\'autre, et l\'égalité reste vraie.', fig: balance,
            exemple: '3x + 2 = 11\n3x = 9   (on enlève 2 des deux côtés)\nx = 3   (on divise les deux côtés par 3)' },
          { titre: 'Produit nul', texte: 'Un produit est nul si et seulement si l\'un de ses facteurs est nul.', exemple: '(x − 2)(x + 5) = 0 ⟺ x = 2 ou x = −5' },
          { titre: 'x² = a', liste: ['Si a > 0 : deux solutions, √a et −√a.', 'Si a = 0 : une solution, 0.', 'Si a < 0 : aucune solution (un carré n\'est jamais négatif).'], exemple: 'x² = 25 ⟺ x = 5 ou x = −5' },
          { titre: 'Inéquations : attention au signe', texte: 'Comme une équation, sauf une règle : quand on multiplie ou divise par un nombre **négatif**, on retourne le sens de l\'inégalité.',
            exemple: '−2x < 6 ⟺ x > −3' }
        ] },
      { id: 'dev-1', type: 'guide', titre: 'Développer · 1. Avec les flèches', n: 5,
        consigne: 'Le nombre devant la parenthèse multiplie chaque terme : suis la flèche rouge, puis la flèche bleue.',
        fabrique: k => R(exoDev, tirerDev, 1, k) },
      { id: 'dev-2', type: 'guide', titre: 'Développer · 2. Avec les couleurs', n: 6,
        consigne: 'Plus d\'explication, mais les couleurs restent. Attention aux nombres négatifs.',
        fabrique: k => R(exoDev, tirerDev, 2, k + 1) },
      { id: 'dev-double', type: 'guide', titre: 'Développer · 3. Deux parenthèses', n: 5,
        consigne: 'Quatre flèches : chaque terme de la première parenthèse multiplie chaque terme de la seconde. À la fin, les flèches disparaissent.',
        fabrique: k => R(exoDouble, k => [H.ent(1, 5) * (k < 2 ? 1 : H.choix([1, -1])), H.ent(1, 5) * (k < 1 ? 1 : H.choix([1, -1]))], k < 2 ? 1 : k < 4 ? 2 : 3, k) },
      { id: 'eq-1', type: 'guide', titre: 'Résoudre · 1. Avec les flèches', n: 5,
        consigne: 'La balance : ce qu\'on fait à gauche, on le fait à droite. Les flèches vertes montrent l\'opération faite des deux côtés.',
        fabrique: k => R(exoEq, tirerEq, 1, k) },
      { id: 'eq-2', type: 'guide', titre: 'Résoudre · 2. Avec des x des deux côtés', n: 6,
        consigne: 'On commence comme avant, puis il y aura des x des deux côtés : on les rassemble à gauche.',
        fabrique: k => R(exoEq, tirerEq, 2, k + 1) },
      { id: 'eq-3', type: 'guide', titre: 'Résoudre · 3. Tout seul', n: 6,
        consigne: 'Écris directement la solution. Si tu hésites, « Montre-moi la méthode » affiche toutes les étapes.',
        fabrique: k => exoEq(...tirerEq(k), 3) },
      { id: 'egal', type: 'association', titre: 'Les expressions jumelles',
        consigne: 'Relie chaque expression à sa forme développée ou factorisée.',
        paires: [['2(x + 5)', '2x + 10'], ['x(x − 3)', 'x² − 3x'], ['(x + 1)²', 'x² + 2x + 1'], ['(x − 4)²', 'x² − 8x + 16'], ['(x − 6)(x + 6)', 'x² − 36'], ['−3(x − 2)', '−3x + 6'], ['(x + 2)(x + 3)', 'x² + 5x + 6']] },
      { id: 'developper', type: 'calcul', titre: 'Développer et factoriser',
        consigne: 'Tape l\'expression demandée. Pour x², écris x^2 (ou x²). Toutes les formes égales sont acceptées : c\'est la valeur qui compte.',
        questions: [
          { q: 'Développe 4(x − 3)', rep: '4x-12', pourquoi: '4 × x − 4 × 3.' },
          { q: 'Développe −2(3x + 1)', rep: '-6x-2', pourquoi: 'Le −2 multiplie les deux termes : −6x et −2.' },
          { q: 'Développe (x + 5)²', rep: 'x^2+10x+25', pourquoi: 'a² + 2ab + b² avec a = x et b = 5.' },
          { q: 'Développe (2x − 1)(x + 3)', rep: '2x^2+5x-3', pourquoi: '2x² + 6x − x − 3 = 2x² + 5x − 3.' },
          { q: 'Développe (x − 7)(x + 7)', rep: 'x^2-49', pourquoi: '(a − b)(a + b) = a² − b².' },
          { q: 'Factorise 6x + 18. (Le facteur commun est 6.)', rep: '6(x+3)', indice: '6(…)', pourquoi: '6x + 18 = 6 × x + 6 × 3.', aide: 'Écris 6( … ) et cherche ce qui va dans la parenthèse.' },
          { q: 'Factorise x² + 7x.', rep: 'x(x+7)', indice: 'x(…)', pourquoi: 'x est en facteur dans les deux termes.' }
        ] },
      { id: 'resoudre', type: 'ordre', titre: 'Résoudre dans l\'ordre',
        consigne: 'Remets les étapes de la résolution dans le bon ordre.',
        enonce: 'Résoudre 5x − 7 = 2x + 8',
        etapes: ['5x − 7 = 2x + 8', '5x − 2x − 7 = 8   (on enlève 2x des deux côtés)', '3x − 7 = 8', '3x = 15   (on ajoute 7 des deux côtés)', 'x = 5   (on divise par 3)', 'Vérification : 5 × 5 − 7 = 18 et 2 × 5 + 8 = 18. C\'est juste.'],
        bravo: 'Bravo. La vérification à la fin, c\'est 30 secondes qui évitent bien des erreurs.' },
      { id: 'equations', type: 'calcul', titre: 'Trouve x',
        consigne: 'Résous et tape la valeur de x. Quand il y a deux solutions, la question te dit laquelle donner.',
        questions: [
          { q: '2x + 9 = 15', rep: 3, pourquoi: '2x = 6 donc x = 3.' },
          { q: '7 − x = 10', rep: -3, pourquoi: '−x = 3 donc x = −3.' },
          { q: 'x/4 = 2,5', rep: 10, pourquoi: 'On multiplie les deux côtés par 4.' },
          { q: '3(x − 1) = x + 5', rep: 4, pourquoi: '3x − 3 = x + 5, donc 2x = 8 et x = 4.' },
          { q: 'x² = 49. Donne la solution **négative**.', rep: -7, pourquoi: 'x = 7 ou x = −7.' },
          { q: '(x − 4)(2x + 6) = 0. Donne la solution **négative**.', rep: -3, pourquoi: 'x − 4 = 0 donne 4 ; 2x + 6 = 0 donne −3.' }
        ] },
      { id: 'isoler', type: 'qcm', titre: 'Isoler une lettre dans une formule',
        consigne: 'En arts appliqués comme en physique, on retourne souvent une formule. Même règle que pour une équation.',
        questions: [
          { q: 'Aire d\'un rectangle : A = L × l. Donc l = ?', choix: ['A × L', 'A ÷ L', 'L ÷ A', 'A − L'], ok: 1, pourquoi: 'On divise les deux côtés par L.' },
          { q: 'Périmètre d\'un rectangle : P = 2(L + l). Donc L = ?', choix: ['P/2 − l', 'P − 2l', '2P − l', '(P − l)/2'], ok: 0, pourquoi: 'P/2 = L + l, puis on enlève l.' },
          { q: 'Vitesse : v = d / t. Donc t = ?', choix: ['v × d', 'd / v', 'v / d', 'd − v'], ok: 1, pourquoi: 'd = v × t, puis t = d / v.' },
          { q: 'Aire d\'un disque : A = πr². Donc r = ?', choix: ['A / π', '√(A / π)', '√A / π', 'A / (2π)'], ok: 1, pourquoi: 'r² = A / π, et r est positif donc r = √(A / π).' },
          { q: 'Prix TTC : T = 1,2 × H. Donc H = ?', choix: ['T − 1,2', 'T × 1,2', 'T / 1,2', '1,2 / T'], ok: 2, pourquoi: 'On divise par 1,2.' }
        ] },
      { id: 'inequations', type: 'qcm', titre: 'Signes et inéquations',
        consigne: 'Le sens de l\'inégalité, c\'est le piège classique. Garde l\'œil ouvert.',
        questions: [
          { q: '3x − 6 > 0 ⟺ ?', choix: ['x > 2', 'x < 2', 'x > −2', 'x > 6'], ok: 0, pourquoi: '3x > 6, puis on divise par 3 (positif) : x > 2.' },
          { q: '−4x ≤ 12 ⟺ ?', choix: ['x ≤ −3', 'x ≥ −3', 'x ≤ 3', 'x ≥ 3'], ok: 1, pourquoi: 'On divise par −4, négatif : le sens change.' },
          { q: 'Le signe de −2x + 8 : l\'expression est positive pour…', choix: ['x < 4', 'x > 4', 'x < −4', 'tout x'], ok: 0, pourquoi: '−2x + 8 > 0 ⟺ −2x > −8 ⟺ x < 4. Le coefficient de x est négatif : positif puis négatif.' },
          { q: '(x − 1)(x + 3) est négatif pour…', choix: ['x < −3 ou x > 1', '−3 < x < 1', 'x > 1', 'x < 1'], ok: 1, pourquoi: 'Entre les racines −3 et 1, les deux facteurs ont des signes contraires : le produit est négatif.' }
        ] },
      { id: 'serie', type: 'serie', titre: 'Série express (au hasard)', n: 8,
        consigne: 'Huit questions tirées au hasard. Prends ton temps, le chrono n\'est qu\'un jeu.',
        generateurs: [
          () => { const a = H.ent(2, 6), x = H.ent(-5, 9), b = H.nonNul(-9, 9); return { q: `Résous : ${a}x ${sg(b)} = ${a * x + b}`.replace(/-/g, '−'), rep: x, pourquoi: `${a}x = ${a * x}, donc x = ${x}.`.replace(/-/g, '−') }; },
          () => { const k = H.nonNul(-5, 6), a = H.nonNul(-6, 6); return { q: `Développe ${k}(x ${sg(a)})`.replace('-', '−'), rep: `${k}x+${k * a}`.replace('+-', '-'), pourquoi: `${k} × x et ${k} × (${a}).`.replace(/-/g, "−") }; },
          () => { const a = H.ent(1, 9); return { q: `Développe (x + ${a})²`, rep: `x^2+${2 * a}x+${a * a}`, pourquoi: `x² + 2 × ${a} × x + ${a}² = x² + ${2 * a}x + ${a * a}.` }; },
          () => { const a = H.ent(2, 9); return { q: `x² = ${a * a}. Donne la solution positive.`, rep: a, pourquoi: `${a}² = ${a * a}. L'autre solution est −${a}.` }; },
          () => { const a = H.ent(2, 9), b = H.ent(2, 9); return { q: `Factorise ${a}x + ${a * b}`, rep: `${a}(x+${b})`, indice: `${a}(…)`, pourquoi: `${a * b} = ${a} × ${b}.` }; }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Dix questions mélangées, sans calculatrice. 70 % pour valider.',
        questions: [
          { q: 'Développe 5(2x − 3)', choix: ['10x − 3', '10x − 15', '7x − 8', '10x + 15'], ok: 1, pourquoi: '5 × 2x et 5 × (−3).' },
          { q: '(x − 3)² = ?', choix: ['x² − 9', 'x² + 9', 'x² − 6x + 9', 'x² − 3x + 9'], ok: 2, pourquoi: 'a² − 2ab + b².' },
          { q: 'Factorise 4x² − 12x', choix: ['4(x² − 3)', '4x(x − 3)', 'x(4 − 12x)', '4x(x − 12)'], ok: 1, pourquoi: '4x est commun aux deux termes.' },
          { q: 'x² − 25 = ?', choix: ['(x − 5)²', '(x − 5)(x + 5)', '(x − 25)(x + 25)', 'x(x − 25)'], ok: 1, pourquoi: 'a² − b² = (a − b)(a + b).' },
          { q: 'Solution de 4x + 3 = 2x − 7', choix: ['x = 5', 'x = −5', 'x = −2', 'x = 2'], ok: 1, pourquoi: '2x = −10.' },
          { q: 'Solutions de x(x − 6) = 0', choix: ['6 seulement', '0 et 6', '0 et −6', '−6 seulement'], ok: 1, pourquoi: 'x = 0 ou x − 6 = 0.' },
          { q: 'Solutions de x² = −4', choix: ['2 et −2', '−2', 'aucune', '4'], ok: 2, pourquoi: 'Un carré n\'est jamais négatif.' },
          { q: '−3x > 9 ⟺ ?', choix: ['x > −3', 'x < −3', 'x > 3', 'x < 3'], ok: 1, pourquoi: 'On divise par −3 : le sens change.' },
          { q: 'U = R × I. Donc I = ?', choix: ['U × R', 'U / R', 'R / U', 'U − R'], ok: 1, pourquoi: 'On divise par R.' },
          { q: 'Le signe de 2x − 10 : négatif pour…', choix: ['x < 5', 'x > 5', 'x < −5', 'x > 10'], ok: 0, pourquoi: '2x − 10 < 0 ⟺ x < 5.' }
        ] }
    ]
  };
})();
