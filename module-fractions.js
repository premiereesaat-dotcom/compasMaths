/* Module — Les fractions pas à pas : multiplier, diviser, simplifier, additionner.
   Chaque calcul est guidé par un schéma : flèches et couleurs (rouge en haut, bleu en bas, vert pour ce qui change),
   puis le guidage s'efface peu à peu. */
window.MODULES = window.MODULES || {};
(function () {
  const H = window.HASARD;
  const pgcd = (a, b) => b ? pgcd(b, a % b) : Math.abs(a);
  const ppcm = (a, b) => a * b / pgcd(a, b);
  const ecrire = (n, d) => d === 1 ? `${n}` : `${n}/${d}`;
  const irreductible = (n, d) => { const g = pgcd(n, d); return [n / g, d / g]; };
  const exactes = (n, d) => d === 1 ? [`${n}`, `${n}/1`] : [`${n}/${d}`];

  /* ---------- Dessins des schémas (SVG) ---------- */
  const Y = { num: 84, barre: 96, den: 126, hautFl: 56, basFl: 136 };
  const T = (x, y, s, c = '', taille = 26) => `<text x="${x}" y="${y}" class="sc ${c}" font-size="${taille}" text-anchor="middle">${s}</text>`;
  const frac = (x, n, d, cn = 'tr', cd = 'tb', larg = 44) => T(x, Y.num, n, cn) + `<path class="sc-barre" d="M${x - larg / 2} ${Y.barre}H${x + larg / 2}"/>` + T(x, Y.den, d, cd);
  const marqueurs = `<defs>${['r', 'b', 'v'].map(c => `<marker id="fl-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk-${c}"/></marker>`).join('')}</defs>`;
  const arc = (x1, x2, haut, c, creux = 34) => haut
    ? `<path class="sc-fl f${c}" d="M${x1} ${Y.hautFl}C${x1} ${Y.hautFl - creux} ${x2} ${Y.hautFl - creux} ${x2} ${Y.hautFl}" marker-end="url(#fl-${c})"/>`
    : `<path class="sc-fl f${c}" d="M${x1} ${Y.basFl}C${x1} ${Y.basFl + creux} ${x2} ${Y.basFl + creux} ${x2} ${Y.basFl}" marker-end="url(#fl-${c})"/>`;
  const svg = (w, contenu, label) => `<svg viewBox="0 0 ${w} 200" class="graphe schema-svg" role="img" aria-label="${label}">${marqueurs}${contenu}</svg>`;

  /* a/b × c/d. etat = nombre d'étapes déjà réussies : 1 haut, 2 bas, 3 simplification. */
  function dessinMul(a, b, c, d, etat, fleches, titre) {
    const N = a * c, D = b * d, [n2, d2] = irreductible(N, D), simp = n2 !== N;
    let s = frac(50, a, b) + T(105, 106, '×', 'op') + frac(160, c, d) + T(215, 106, '=', 'op')
      + frac(300, `${a} × ${c}`, `${b} × ${d}`, 'tr', 'tb', 110) + T(385, 106, '=', 'op')
      + frac(440, etat >= 1 ? N : '?', etat >= 2 ? D : '?', etat >= 1 ? 'tr' : 'tq', etat >= 2 ? 'tb' : 'tq', 54);
    if (fleches) {
      s += arc(50, 280, true, 'r') + arc(160, 320, true, 'r', 26) + T(215, 16, 'en haut : on multiplie', 'tr', 15)
        + arc(50, 280, false, 'b') + arc(160, 320, false, 'b', 26) + T(215, 196, 'en bas : on multiplie', 'tb', 15);
    }
    if (simp) {
      const g = N / n2;
      s += T(495, 106, '=', 'op') + frac(550, etat >= 3 ? n2 : '?', etat >= 3 ? d2 : '?', etat >= 3 ? 'tv' : 'tq', etat >= 3 ? 'tv' : 'tq', 54);
      if (fleches && etat >= 2) s += arc(440, 545, true, 'v', 24) + T(495, 28, `÷ ${g}`, 'tv', 16) + arc(440, 545, false, 'v', 24) + T(495, 186, `÷ ${g}`, 'tv', 16);
    }
    return svg(simp ? 600 : 490, s, titre || 'Schéma de la multiplication de deux fractions');
  }
  /* a/b ÷ c/d : on retourne la deuxième fraction, puis on multiplie. */
  function dessinDiv(a, b, c, d, etat, fleches) {
    let s = frac(50, a, b) + T(105, 106, '÷', 'op') + frac(160, c, d, 'tv', 'tv') + T(215, 106, '=', 'op')
      + frac(270, a, b) + T(325, 106, '×', 'op') + frac(390, etat >= 1 ? d : '?', etat >= 1 ? c : '?', etat >= 1 ? 'tv' : 'tq', etat >= 1 ? 'tv' : 'tq');
    if (fleches) s += arc(160, 390, true, 'v', 30) + arc(160, 390, false, 'v', 30) + T(275, 16, 'on retourne la 2ᵉ fraction', 'tv', 15) + T(275, 196, 'le haut et le bas échangent leur place', 'tv', 15);
    const haut = svg(440, s, 'Diviser, c\'est multiplier par l\'inverse');
    return etat >= 1 ? haut + dessinMul(a, b, d, c, etat - 1, fleches) : haut;
  }
  /* n/d simplifiée en divisant en haut et en bas par g. */
  function dessinSimp(n, d, g, etat, fleches, montrerG) {
    let s = frac(70, n, d, 'tr', 'tb', 54) + T(160, 106, '=', 'op') + frac(250, etat >= 1 ? n / g : '?', etat >= 2 ? d / g : '?', etat >= 1 ? 'tr' : 'tq', etat >= 2 ? 'tb' : 'tq', 54);
    if (fleches) s += arc(70, 245, true, 'v', 30) + arc(70, 245, false, 'v', 30) + T(160, 22, montrerG ? `÷ ${g} en haut` : '÷ ? en haut', 'tv', 16) + T(160, 192, montrerG ? `÷ ${g} en bas` : '÷ ? en bas', 'tv', 16);
    return svg(320, s, 'Simplifier une fraction');
  }
  /* a/b + c/d : même dénominateur, puis on additionne les numérateurs. */
  const suiteAdd = (b, d) => { const m = ppcm(b, d); return ['m'].concat(m / b !== 1 ? ['n1'] : [], m / d !== 1 ? ['n2'] : [], ['s']); };
  function dessinAdd(a, b, c, d, etat, fleches) {
    if (b === d) {
      let s = frac(50, a, b) + T(105, 106, '+', 'op') + frac(160, c, d) + T(215, 106, '=', 'op')
        + frac(300, `${a} + ${c}`, b, 'tr', 'tb', 110) + T(385, 106, '=', 'op') + frac(440, etat >= 2 ? a + c : '?', etat >= 1 ? b : '?', etat >= 2 ? 'tr' : 'tq', etat >= 1 ? 'tb' : 'tq', 54);
      if (fleches) s += arc(50, 280, true, 'r') + arc(160, 320, true, 'r', 26) + T(215, 16, 'en haut : on additionne', 'tr', 15)
        + arc(50, 290, false, 'b') + arc(160, 310, false, 'b', 26) + T(215, 196, 'en bas : on garde le même nombre', 'tb', 15);
      return svg(490, s, 'Addition de deux fractions de même dénominateur');
    }
    const m = ppcm(b, d), k1 = m / b, k2 = m / d, vu = suiteAdd(b, d).slice(0, etat);
    const v = x => vu.includes(x);
    const n1 = k1 === 1 ? a : (v('n1') ? a * k1 : '?'), n2 = k2 === 1 ? c : (v('n2') ? c * k2 : '?');
    let s = frac(50, a, b) + T(105, 106, '+', 'op') + frac(160, c, d) + T(215, 106, '=', 'op')
      + frac(280, n1, v('m') ? m : '?', n1 === '?' ? 'tq' : 'tr', v('m') ? 'tb' : 'tq') + T(335, 106, '+', 'op')
      + frac(390, n2, v('m') ? m : '?', n2 === '?' ? 'tq' : 'tr', v('m') ? 'tb' : 'tq') + T(445, 106, '=', 'op')
      + frac(510, v('s') ? a * k1 + c * k2 : '?', v('s') ? m : '?', v('s') ? 'tr' : 'tq', v('s') ? 'tb' : 'tq', 54);
    if (fleches) {
      if (k1 !== 1) s += arc(50, 275, true, 'v', 28) + arc(50, 275, false, 'v', 28) + T(150, 22, `× ${k1} en haut et en bas`, 'tv', 15);
      if (k2 !== 1) s += arc(160, 385, true, 'v', 44) + arc(160, 385, false, 'v', 44) + T(330, 10, `× ${k2} en haut et en bas`, 'tv', 15);
    }
    return svg(560, s, 'Mettre au même dénominateur, puis additionner');
  }

  /* ---------- Fabriques d'exercices ---------- */
  function exoMul(a, b, c, d, palier, intro) {
    const N = a * c, D = b * d, [n2, d2] = irreductible(N, D), simp = n2 !== N;
    const q = intro || `Calcule {${a}|${b}} × {${c}|${d}}`;
    if (palier === 3) return { palier, q, cache: true, schema: i => dessinMul(a, b, c, d, i ? 3 : 0, true),
      etapes: [{ q: `Résultat, sous forme de fraction${simp ? ' simplifiée' : ''} :`, exact: exactes(n2, d2), presque: 'simplifie-la : divise le haut et le bas par le même nombre.', aide: `En haut ${a} × ${c} = ${N}, en bas ${b} × ${d} = ${D}${simp ? `, puis on divise les deux par ${N / n2}` : ''}.`, affiche: ecrire(n2, d2) }] };
    const etapes = [
      { q: `En haut, [r:${a} × ${c}] = ?`, rep: N, aide: `On multiplie les deux nombres du haut : ${a} × ${c}.` },
      { q: `En bas, [b:${b} × ${d}] = ?`, rep: D, aide: `On multiplie les deux nombres du bas : ${b} × ${d}.` }
    ];
    if (simp) etapes.push({ q: `On simplifie {${N}|${D}} : divise le haut et le bas par [v:${N / n2}]. Résultat ?`, exact: exactes(n2, d2), presque: `il faut diviser par ${N / n2} en haut et en bas.`, aide: `${N} ÷ ${N / n2} = ${n2} et ${D} ÷ ${N / n2} = ${d2}.`, affiche: ecrire(n2, d2) });
    return { palier, q, schema: i => dessinMul(a, b, c, d, i, palier === 1), etapes, bravo: `{${a}|${b}} × {${c}|${d}} = ${ecrire(n2, d2).replace(/^(\d+)\/(\d+)$/, '{$1|$2}')}` };
  }
  function exoDiv(a, b, c, d, palier) {
    const N = a * d, D = b * c, [n2, d2] = irreductible(N, D), simp = n2 !== N;
    const q = `Calcule {${a}|${b}} ÷ {${c}|${d}}`;
    if (palier === 3) return { palier, q, cache: true, schema: i => dessinDiv(a, b, c, d, i ? 4 : 0, true),
      etapes: [{ q: `Résultat, sous forme de fraction${simp ? ' simplifiée' : ''} :`, exact: exactes(n2, d2), presque: 'simplifie-la.', aide: `On retourne {${c}|${d}} en {${d}|${c}}, puis {${a}|${b}} × {${d}|${c}} = {${N}|${D}}${simp ? ` = {${n2}|${d2}}` : ''}.`, affiche: ecrire(n2, d2) }] };
    const etapes = [
      { q: `On retourne la 2ᵉ fraction. L'inverse de {${c}|${d}} est ?`, exact: [`${d}/${c}`].concat(c === 1 ? [`${d}`] : []), presque: `écris-la sous la forme ${d}/${c}.`, aide: `Le haut passe en bas, le bas passe en haut : {[v:${d}]|[v:${c}]}.`, affiche: `${d}/${c}` },
      { q: `En haut, [r:${a} × ${d}] = ?`, rep: N, aide: `${a} × ${d}.` },
      { q: `En bas, [b:${b} × ${c}] = ?`, rep: D, aide: `${b} × ${c}.` }
    ];
    if (simp) etapes.push({ q: `On simplifie {${N}|${D}} en divisant par [v:${N / n2}]. Résultat ?`, exact: exactes(n2, d2), presque: `divise par ${N / n2} en haut et en bas.`, aide: `${N} ÷ ${N / n2} = ${n2} et ${D} ÷ ${N / n2} = ${d2}.`, affiche: ecrire(n2, d2) });
    return { palier, q, schema: i => dessinDiv(a, b, c, d, i, palier === 1), etapes };
  }
  function exoSimp(n, d, palier) {
    const g = pgcd(n, d), [n2, d2] = [n / g, d / g];
    const q = `Simplifie {${n}|${d}}`;
    if (palier === 3) return { palier, q, cache: true, schema: () => dessinSimp(n, d, g, 2, true, true),
      etapes: [{ q: 'Fraction simplifiée au maximum :', exact: exactes(n2, d2), presque: 'tu peux encore simplifier : cherche un nombre qui divise le haut et le bas.', aide: `${n} et ${d} sont tous les deux dans la table de ${g}.`, affiche: ecrire(n2, d2) }] };
    return { palier, q, schema: i => dessinSimp(n, d, g, i, true, palier === 1 || i >= 1),
      etapes: (palier === 1 ? [] : [{ q: `Quel est le plus grand nombre qui divise à la fois ${n} et ${d} ?`, rep: g, affiche: String(g), aide: `Cherche dans les tables : ${n} et ${d} sont tous les deux dans la table de ${g}.` }]).concat([
        { q: `En haut, [r:${n} ÷ ${g}] = ?`, rep: n2, aide: `${n} ÷ ${g}.` },
        { q: `En bas, [b:${d} ÷ ${g}] = ?`, rep: d2, aide: `${d} ÷ ${g}.` }]),
      bravo: `{${n}|${d}} = {${n2}|${d2}}`, decale: palier !== 1 };
  }
  function exoAdd(a, b, c, d, palier) {
    const m = ppcm(b, d), k1 = m / b, k2 = m / d, S = a * k1 + c * k2, [n2, d2] = irreductible(S, m);
    const q = `Calcule {${a}|${b}} + {${c}|${d}}`;
    if (palier === 3) return { palier, q, cache: true, schema: () => dessinAdd(a, b, c, d, 9, true),
      etapes: [{ q: 'Résultat (une fraction) :', rep: `${S}/${m}`, affiche: ecrire(n2, d2) === `${S}/${m}` ? `${S}/${m}` : `${S}/${m} = ${ecrire(n2, d2)}`, aide: b === d ? `Même dénominateur : on additionne seulement les numérateurs.` : `On met tout en ${m}ᵉ : ${a}/${b} = ${a * k1}/${m} et ${c}/${d} = ${c * k2}/${m}.` }] };
    if (b === d) return { palier, q, schema: i => dessinAdd(a, b, c, d, i, palier === 1),
      etapes: [{ q: 'Le dénominateur (en bas) du résultat ?', rep: b, aide: `Les deux fractions ont déjà le même dénominateur, [b:${b}] : on le garde.` },
        { q: `En haut, [r:${a} + ${c}] = ?`, rep: a + c, aide: `${a} + ${c}.` }],
      bravo: `Le dénominateur ne change pas : {${a}|${b}} + {${c}|${b}} = {${a + c}|${b}}.` };
    const et = { m: { q: `Il faut le même nombre en bas. Quel est le plus petit nombre qui est à la fois dans la table de ${b} et dans celle de ${d} ?`, rep: m, aide: `Récite les tables : ${[1, 2, 3, 4, 5].map(x => b * x).join(', ')}… et ${[1, 2, 3, 4, 5].map(x => d * x).join(', ')}… Le premier nombre commun est ${m}.` },
      n1: { q: `{${a}|${b}} devient {?|${m}} : on multiplie le haut et le bas par [v:${k1}]. En haut, ${a} × ${k1} = ?`, rep: a * k1, aide: `${b} × ${k1} = ${m}, donc on fait pareil en haut : ${a} × ${k1}.` },
      n2: { q: `{${c}|${d}} devient {?|${m}} : on multiplie le haut et le bas par [v:${k2}]. En haut, ${c} × ${k2} = ?`, rep: c * k2, aide: `${d} × ${k2} = ${m}, donc en haut : ${c} × ${k2}.` },
      s: { q: `Maintenant on additionne les hauts : [r:${a * k1} + ${c * k2}] = ?`, rep: S, aide: `Le bas reste ${m}.` } };
    return { palier, q, schema: i => dessinAdd(a, b, c, d, i, palier === 1), etapes: suiteAdd(b, d).map(x => et[x]), bravo: `{${a}|${b}} + {${c}|${d}} = {${S}|${m}}${n2 !== S ? ` = {${n2}|${d2}}` : ''}` };
  }
  /* Le schéma de simplification commence avec une étape « chercher g » aux paliers 2 et 3 : on décale l'affichage. */
  const R = (...x) => window.COMPAS.reprendre(...x);
  const simpEtapes = e => e.decale ? Object.assign({}, e, { schema: (s => i => s(Math.max(0, i - 1)))(e.schema) }) : e;

  /* Tirages de difficulté croissante (k = numéro du calcul, de 0 à n − 1).
     Chaque fraction de départ est déjà simplifiée, pour ne pas embrouiller. */
  const fr = (dmin, dmax) => { let n, d; do { d = H.ent(dmin, dmax); n = H.ent(1, d - 1); } while (pgcd(n, d) !== 1); return [n, d]; };
  const tirerMul = k => {
    if (k < 2) return [1, H.ent(2, 5), 1, H.ent(2, 5)];
    if (k < 4) { const [a, b] = fr(2, 5), [c, d] = fr(3, 7); return pgcd(a * c, b * d) === 1 ? [a, b, c, d] : tirerMul(k); }
    /* un nombre commun en croix (haut de l'une, bas de l'autre) : il faudra simplifier */
    let a, b, c, d;
    do { const x = H.choix([2, 3]); a = H.ent(1, 4); b = x * H.ent(1, 3); c = x * H.ent(1, 2); d = H.ent(3, 7); } while (pgcd(a, b) !== 1 || pgcd(c, d) !== 1 || b < 2 || pgcd(a * c, b * d) === 1);
    return [a, b, c, d];
  };
  const tirerDiv = k => {
    if (k < 2) { const b = H.ent(2, 4); let d; do { d = H.ent(2, 5); } while (d === b); return [1, b, 1, d]; }
    const [a, b] = fr(k < 4 ? 3 : 4, k < 4 ? 5 : 9), [c, d] = fr(k < 4 ? 3 : 4, k < 4 ? 7 : 9);
    return [a, b, c, d];
  };
  const tirerSimp = k => { const g = k < 2 ? H.choix([2, 3]) : k < 4 ? H.choix([4, 5, 6]) : H.choix([6, 8, 9, 12]); const [a, b] = fr(2, 9); return [a * g, b * g]; };
  const tirerAdd = k => {
    if (k < 2) { let a, b, c; do { b = H.ent(3, 9); a = H.ent(1, b - 2); c = H.ent(1, b - a - 1); } while (pgcd(a, b) !== 1 || pgcd(c, b) !== 1); return [a, b, c, b]; }
    if (k < 4) { const [a, b] = fr(2, 5), f = H.ent(2, 3); let c; do { c = H.ent(1, b * f - 1); } while (pgcd(c, b * f) !== 1); return [a, b, c, b * f]; }
    const p = H.choix([[2, 3], [3, 4], [2, 5], [4, 5], [3, 5], [4, 6], [6, 8]]);
    let a, c; do { a = H.ent(1, p[0] - 1); c = H.ent(1, p[1] - 1); } while (pgcd(a, p[0]) !== 1 || pgcd(c, p[1]) !== 1);
    return [a, p[0], c, p[1]];
  };

  window.MODULES['fractions'] = {
    intro: 'On reprend les fractions **depuis le début**, un petit pas à la fois. Chaque calcul est guidé par un schéma : le [r:rouge] pour le haut (le numérateur), le [b:bleu] pour le bas (le dénominateur), le [v:vert] pour ce qui change. Les flèches montrent quoi faire. Puis, peu à peu, on retire les flèches, et tu fais seul, avec une aide toujours à portée de main. Les calculs changent à chaque essai : refais-les autant que tu veux.',
    activites: [
      { id: 'cest-quoi', type: 'lecon', titre: 'Une fraction, c\'est quoi ?',
        consigne: 'Lis doucement. Tout le module s\'appuie sur ces deux mots : le haut et le bas.',
        blocs: [
          { titre: 'Le haut et le bas', texte: 'Dans {[r:3]|[b:4]}, le [b:4 du bas] dit en combien de parts égales on coupe l\'unité (le **dénominateur**). Le [r:3 du haut] dit combien de parts on prend (le **numérateur**).',
            fig: `<svg viewBox="0 0 320 70" class="graphe" role="img" aria-label="Barre coupée en 4, 3 parts coloriées">${[0, 1, 2, 3].map(i => `<rect class="t ${i < 3 ? 'plein s' : ''}" x="${10 + i * 75}" y="10" width="75" height="40"/>`).join('')}<text class="et c" x="160" y="66">3 parts sur 4</text></svg>` },
          { titre: 'Un entier, c\'est aussi une fraction', texte: '5 = {5|1}. Pratique pour multiplier un entier par une fraction : 5 × {2|3} = {5|1} × {2|3}.' },
          { titre: 'Les quatre règles, en couleurs', liste: [
            '**Multiplier** : [r:haut × haut] et [b:bas × bas]. {2|3} × {4|5} = {[r:2 × 4]|[b:3 × 5]} = {8|15}.',
            '**Diviser** : on [v:retourne] la deuxième fraction, puis on multiplie. {2|3} ÷ {4|5} = {2|3} × {[v:5]|[v:4]}.',
            '**Simplifier** : on divise [v:le haut et le bas par le même nombre]. {6|8} = {6 ÷ 2|8 ÷ 2} = {3|4}.',
            '**Additionner** : d\'abord [b:le même bas], ensuite [r:on additionne les hauts]. {1|4} + {2|4} = {3|4}.'] },
          { titre: 'Le piège de l\'addition', texte: 'Pour multiplier, on multiplie en haut ET en bas. Pour additionner, on ne touche JAMAIS au bas une fois qu\'il est commun.', piege: '{1|2} + {1|3} n\'est pas {2|5} ! On ne fait pas « haut + haut » et « bas + bas ».' }
        ] },
      { id: 'mul-1', type: 'guide', titre: 'Multiplier · 1. Avec les flèches', n: 5,
        consigne: 'Suis les flèches : rouge en haut, bleu en bas. Remplis une case à la fois. Le bouton « Un coup de pouce » est là pour toi.',
        fabrique: k => k === 2 ? Object.assign(exoMul(3, 1, 2, 7, 1, 'Calcule 3 × {2|7}. (Un entier, c\'est une fraction sur 1 : 3 = {3|1}.)'), { entier: exoMul(3, 1, 2, 7, 3, 'Calcule 3 × {2|7}'), autre: () => exoMul(H.ent(2, 5), 1, ...fr(3, 9), 3) }) : R(exoMul, tirerMul, 1, k) },
      { id: 'mul-2', type: 'guide', titre: 'Multiplier · 2. Avec les couleurs', n: 6,
        consigne: 'Plus de flèches, mais les couleurs sont toujours là. Les calculs deviennent un peu plus grands.',
        fabrique: k => R(exoMul, tirerMul, 2, k + 1) },
      { id: 'mul-3', type: 'guide', titre: 'Multiplier · 3. Tout seul', n: 6,
        consigne: 'Tu écris directement le résultat. Si tu hésites, « Montre-moi la méthode » affiche le schéma.',
        fabrique: k => exoMul(...tirerMul(k + 1), 3) },
      { id: 'div-1', type: 'guide', titre: 'Diviser · 1. Avec les flèches', n: 5,
        consigne: 'Diviser par une fraction, c\'est multiplier par son inverse. D\'abord on [v:retourne] la deuxième fraction, puis on multiplie comme avant.',
        fabrique: k => R(exoDiv, tirerDiv, 1, k) },
      { id: 'div-2', type: 'guide', titre: 'Diviser · 2. Avec les couleurs', n: 6,
        consigne: 'Même méthode, sans les flèches.',
        fabrique: k => R(exoDiv, tirerDiv, 2, k + 1) },
      { id: 'div-3', type: 'guide', titre: 'Diviser · 3. Tout seul', n: 6,
        consigne: 'Écris directement le résultat. La méthode reste disponible.',
        fabrique: k => exoDiv(...tirerDiv(k + 1), 3) },
      { id: 'simp', type: 'guide', titre: 'Simplifier, pas à pas', n: 6,
        consigne: 'Les deux premiers calculs te donnent le nombre par lequel diviser. Ensuite, c\'est toi qui le cherches. Les deux derniers, tu les fais seul.',
        fabrique: k => simpEtapes(R(exoSimp, tirerSimp, k < 2 ? 1 : k < 4 ? 2 : 3, k)) },
      { id: 'add', type: 'guide', titre: 'Additionner, pas à pas', n: 6,
        consigne: 'On commence avec le même dénominateur. Puis il faudra d\'abord trouver un bas commun (les flèches vertes), et les flèches disparaissent à la fin.',
        fabrique: k => R(exoAdd, tirerAdd, k < 4 ? 1 : k < 5 ? 2 : 3, k) },
      { id: 'bilan', type: 'guide', titre: 'Bilan : un peu de tout, tout seul', final: true, n: 8,
        consigne: 'Huit calculs mélangés, sans flèches. La méthode reste disponible sur demande. 70 % pour valider.',
        fabrique: k => [() => exoMul(...tirerMul(4), 3), () => exoDiv(...tirerDiv(3), 3), () => simpEtapes(exoSimp(...tirerSimp(2), 3)), () => exoAdd(...tirerAdd(4), 3)][k % 4]() }
    ]
  };
})();
