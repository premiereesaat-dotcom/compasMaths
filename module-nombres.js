/* Module — Nombres et calculs : les bases du collège, sans calculatrice. */
window.MODULES = window.MODULES || {};
(function () {
  const H = window.HASARD;
  /* Une barre partagée en parts égales, pour voir une fraction. */
  const barre = (n, d, couleur) => {
    let s = '';
    for (let i = 0; i < d; i++) s += `<rect class="t ${i < n ? 'plein ' + (couleur || '') : ''}" x="${10 + i * 300 / d}" y="10" width="${300 / d}" height="40"/>`;
    return `<svg viewBox="0 0 320 60" class="graphe" role="img" aria-label="Barre partagée en ${d} parts, ${n} coloriées">${s}</svg>`;
  };
  const pgcd = (a, b) => b ? pgcd(b, a % b) : Math.abs(a);
  const n = v => String(v).replace('-', '−');

  /* Un calcul de priorités = une expression de départ et la liste des calculs à faire, dans l'ordre :
     [morceau à calculer, résultat, pourquoi]. Chaque ligne remplace le morceau par son résultat. */
  function exoPrio(p, palier) {
    const lignesTxt = [p.expr];
    p.ops.forEach(([m, r]) => lignesTxt.push(lignesTxt[lignesTxt.length - 1].replace(m, n(r))));
    const surligne = j => lignesTxt[j].replace(p.ops[j][0], `[j:${p.ops[j][0]}]`);
    const schema = i => {
      const items = [];
      for (let j = 0; j <= Math.min(i, p.ops.length - 1); j++) {
        items.push(j === i ? surligne(j) : lignesTxt[j]);
        if (j < i) items.push({ fleche: palier === 1 || palier === 3 ? `${p.ops[j][2]} : ${p.ops[j][0]} = ${n(p.ops[j][1])}` : `${p.ops[j][0]} = ${n(p.ops[j][1])}` });
      }
      if (i >= p.ops.length) items.push(`[v:${n(p.ops[p.ops.length - 1][1])}]`);
      else if (palier === 1) items.push({ fleche: p.ops[i][2] });
      return window.COMPAS.lignes(items);
    };
    const fin = p.ops[p.ops.length - 1][1];
    if (palier === 3) return { palier, q: `Calcule ${p.expr}`, cache: true, schema: () => schema(p.ops.length),
      etapes: [{ q: 'Résultat :', rep: fin, aide: `Dans l'ordre : ${p.ops.map(o => `${o[0]} = ${n(o[1])}`).join(', puis ')}.` }] };
    return { palier, q: `Calcule ${p.expr}`, schema, bravo: `${p.expr} = ${n(fin)}`,
      etapes: p.ops.map(([m, r, pq], j) => ({ q: `${j === 0 ? '' : 'Ensuite : '}[j:${m}] = ?`, rep: r, aide: `${pq} : ${m}.` })) };
  }
  /* Des calculs de plus en plus longs. */
  function tirerPrio(k) {
    const e = (a, b) => H.ent(a, b);
    const modeles = [
      () => { const a = e(2, 9), b = e(2, 5), c = e(2, 5); return { expr: `${a} + ${b} × ${c}`, ops: [[`${b} × ${c}`, b * c, 'd\'abord la multiplication'], [`${a} + ${b * c}`, a + b * c, 'puis l\'addition']] }; },
      () => { const a = e(2, 5), b = e(2, 5), c = e(1, 9); return { expr: `${a} × ${b} − ${c}`, ops: [[`${a} × ${b}`, a * b, 'd\'abord la multiplication'], [`${a * b} − ${c}`, a * b - c, 'puis la soustraction']] }; },
      () => { const a = e(1, 6), b = e(2, 6), c = e(2, 5); return { expr: `(${a} + ${b}) × ${c}`, ops: [[`(${a} + ${b})`, a + b, 'd\'abord la parenthèse'], [`${a + b} × ${c}`, (a + b) * c, 'puis la multiplication']] }; },
      () => { const c = e(2, 5), q = e(2, 6), a = e(10, 30); return { expr: `${a} − ${c * q} ÷ ${c}`, ops: [[`${c * q} ÷ ${c}`, q, 'd\'abord la division'], [`${a} − ${q}`, a - q, 'puis la soustraction']] }; },
      () => { const a = e(2, 5), b = e(2, 5), c = e(2, 5), d = e(2, 5); return { expr: `${a} × ${b} + ${c} × ${d}`, ops: [[`${a} × ${b}`, a * b, 'd\'abord la première multiplication'], [`${c} × ${d}`, c * d, 'puis la deuxième multiplication'], [`${a * b} + ${c * d}`, a * b + c * d, 'enfin l\'addition']] }; },
      () => { const a = e(2, 9), b = e(2, 4), c = e(5, 9), d = e(1, 4); return { expr: `${a} + ${b} × (${c} − ${d})`, ops: [[`(${c} − ${d})`, c - d, 'd\'abord la parenthèse'], [`${b} × ${c - d}`, b * (c - d), 'puis la multiplication'], [`${a} + ${b * (c - d)}`, a + b * (c - d), 'enfin l\'addition']] }; },
      () => { const a = e(2, 4), b = e(2, 5), c = e(1, 9); return { expr: `${b} × ${a}² + ${c}`, ops: [[`${a}²`, a * a, 'd\'abord la puissance'], [`${b} × ${a * a}`, a * a * b, 'puis la multiplication'], [`${a * a * b} + ${c}`, a * a * b + c, 'enfin l\'addition']] }; },
      () => { const a = e(2, 9), b = e(2, 5), c = e(2, 4); return { expr: `${a} − ${b} × ${c}`, ops: [[`${b} × ${c}`, b * c, 'd\'abord la multiplication'], [`${a} − ${b * c}`, a - b * c, 'puis la soustraction (le résultat peut être négatif)']] }; }
    ];
    return modeles[Math.min(k, modeles.length - 1)]();
  }

  window.MODULES['nombres'] = {
    intro: 'Les calculs de base reviennent dans **chaque** question de l\'épreuve anticipée, et la calculatrice y est interdite. On remet tout d\'aplomb, en partant de calculs très simples : les priorités pas à pas, puis les puissances, les grands et les petits nombres. Les fractions ont leur propre module guidé. Le bilan valide le module à partir de 70 %.',
    activites: [
      { id: 'priorites', type: 'lecon', titre: 'Dans quel ordre calculer ?',
        consigne: 'Lis tranquillement, avec un crayon et un brouillon à côté : refais les exemples toi-même. Les fractions ont leur propre module, « Les fractions pas à pas ».',
        blocs: [
          { titre: 'L\'ordre des opérations', etapes: ['D\'abord ce qu\'il y a entre parenthèses.', 'Puis les puissances.', 'Puis les multiplications et les divisions, de gauche à droite.', 'Enfin les additions et les soustractions, de gauche à droite.'] },
          { titre: 'La méthode du surligneur', texte: 'À chaque ligne, on [j:surligne] le seul calcul qu\'on a le droit de faire, on le fait, et on recopie tout le reste sans rien changer.',
            fig: () => window.COMPAS.lignes(['5 + [j:3 × 4]', { fleche: 'd\'abord la multiplication : 3 × 4 = 12' }, '[j:5 + 12]', { fleche: 'puis l\'addition' }, '[v:17]']) },
          { titre: 'Avec des parenthèses', fig: () => window.COMPAS.lignes(['[j:(5 + 3)] × 4', { fleche: 'd\'abord la parenthèse' }, '[j:8 × 4]', { fleche: 'puis la multiplication' }, '[v:32]']) },
          { titre: 'Les signes', liste: ['Plus par plus, moins par moins : le résultat est positif. (−3) × (−4) = 12.', 'Signes différents : le résultat est négatif. (−3) × 4 = −12.'], piege: '−3² = −9 : le carré ne porte que sur 3. Mais (−3)² = 9.' }
        ] },
      { id: 'prio-1', type: 'guide', titre: 'Priorités · 1. Avec les flèches', n: 5,
        consigne: 'Le calcul surligné en jaune est celui à faire maintenant. La flèche dit pourquoi. Remplis une case à la fois.',
        fabrique: k => window.COMPAS.reprendre(exoPrio, tirerPrio, 1, k) },
      { id: 'prio-2', type: 'guide', titre: 'Priorités · 2. Avec le surligneur', n: 6,
        consigne: 'Le surligneur est toujours là, mais plus d\'explication sur les flèches. Les calculs s\'allongent un peu.',
        fabrique: k => window.COMPAS.reprendre(exoPrio, tirerPrio, 2, k + 1) },
      { id: 'prio-3', type: 'guide', titre: 'Priorités · 3. Tout seul', n: 6,
        consigne: 'Écris directement le résultat. Si tu hésites, « Montre-moi la méthode » affiche les étapes surlignées.',
        fabrique: k => exoPrio(tirerPrio(k + 1), 3) },
      { id: 'fractions-jeu', type: 'association', titre: 'Fractions jumelles',
        consigne: 'Relie chaque fraction à son écriture décimale ou en pourcentage.',
        paires: [['1/2', '0,5'], ['1/4', '25 %'], ['3/4', '0,75'], ['1/5', '20 %'], ['1/10', '0,1'], ['3/2', '1,5'], ['2/5', '40 %'], ['1/3', 'environ 0,33']] },
      { id: 'puissances', type: 'cartes', titre: 'Les puissances en cartes',
        consigne: 'Retourne chaque carte. Ce sont les règles qui reviennent sans arrêt.',
        items: [
          { recto: 'aⁿ', verso: 'a multiplié n fois par lui-même.', ex: '2⁵ = 2 × 2 × 2 × 2 × 2 = 32' },
          { recto: 'aⁿ × aᵖ', verso: 'On additionne les exposants : aⁿ⁺ᵖ.', ex: '10³ × 10⁴ = 10⁷' },
          { recto: 'aⁿ ÷ aᵖ', verso: 'On soustrait les exposants : aⁿ⁻ᵖ.', ex: '10⁵ ÷ 10² = 10³' },
          { recto: '(aⁿ)ᵖ', verso: 'On multiplie les exposants : aⁿˣᵖ.', ex: '(10²)³ = 10⁶' },
          { recto: 'a⁰ et a¹', verso: 'a⁰ = 1 (si a ≠ 0) et a¹ = a.', ex: '7⁰ = 1' },
          { recto: '10⁻ⁿ', verso: 'Un divisé par 10ⁿ : 0,00…1 avec un 1 au n-ième rang après la virgule.', ex: '10⁻³ = 0,001' },
          { recto: 'Écriture scientifique', verso: 'a × 10ⁿ avec 1 ≤ a < 10 : un seul chiffre non nul avant la virgule.', ex: '45 000 = 4,5 × 10⁴ ; 0,0032 = 3,2 × 10⁻³' },
          { recto: 'Ordre de grandeur', verso: 'On arrondit grossièrement pour vérifier un calcul ou estimer un résultat.', ex: '49 × 205 ≈ 50 × 200 = 10 000' }
        ] },
      { id: 'scientifique', type: 'qcm', titre: 'Grands et petits nombres',
        consigne: 'Choisis la bonne réponse. Les puissances de 10 servent en design aussi : millimètres, microns, pixels…',
        questions: [
          { q: '0,00045 en écriture scientifique, c\'est…', choix: ['4,5 × 10⁻⁴', '45 × 10⁻⁵', '4,5 × 10⁻³', '4,5 × 10⁴'], ok: 0, pourquoi: 'On décale la virgule de 4 rangs vers la droite pour obtenir 4,5 : l\'exposant est −4.' },
          { q: '3 × 10⁵ × 2 × 10³ = ?', choix: ['6 × 10¹⁵', '6 × 10⁸', '5 × 10⁸', '6 × 10²'], ok: 1, pourquoi: '3 × 2 = 6 et 10⁵ × 10³ = 10⁸.' },
          { q: 'Une affiche fait 1,2 m de large. En millimètres, c\'est…', choix: ['12 mm', '120 mm', '1 200 mm', '12 000 mm'], ok: 2, pourquoi: '1 m = 1 000 mm, donc 1,2 m = 1 200 mm.' },
          { q: '2,5 dm² en cm², c\'est…', choix: ['25 cm²', '250 cm²', '2 500 cm²', '0,25 cm²'], ok: 1, pourquoi: 'Attention aux unités d\'aire : 1 dm² = 10 cm × 10 cm = 100 cm². Donc 2,5 dm² = 250 cm².' },
          { q: 'Un ordre de grandeur de 398 × 0,51 est…', choix: ['20', '200', '2 000', '20 000'], ok: 1, pourquoi: '398 ≈ 400 et 0,51 ≈ 0,5 : 400 × 0,5 = 200.' },
          { q: '1,5 L en cm³, c\'est…', choix: ['15 cm³', '150 cm³', '1 500 cm³', '15 000 cm³'], ok: 2, pourquoi: '1 L = 1 dm³ = 1 000 cm³.' },
          { q: '10⁻² × 10⁵ = ?', choix: ['10⁻¹⁰', '10³', '10⁷', '10⁻³'], ok: 1, pourquoi: '−2 + 5 = 3.' }
        ] },
      { id: 'serie', type: 'serie', titre: 'Série express (au hasard)', n: 10,
        consigne: 'Dix calculs tirés au hasard, différents à chaque fois. Le chrono est là pour le plaisir : prends ton temps.',
        generateurs: [
          () => { const a = H.ent(2, 9), b = H.ent(2, 9), c = H.ent(2, 9); return { q: `${a} + ${b} × ${c} = ?`, rep: a + b * c, pourquoi: `${b} × ${c} = ${b * c} d'abord.` }; },
          () => { const d = H.choix([3, 4, 5, 6, 8, 10]), n = H.ent(1, d - 1), k = H.ent(2, 6); return { q: n === 1 ? `Combien vaut 1/${d} de ${d * k} ?` : `Combien font les ${n}/${d} de ${d * k} ?`, rep: n * k, pourquoi: n === 1 ? `${d * k} ÷ ${d} = ${k}.` : `${d * k} ÷ ${d} = ${k}, puis ${k} × ${n} = ${n * k}.` }; },
          () => { const a = H.ent(1, 4), b = H.ent(1, 4); return { q: `10^${a}^ × 10^${b}^ = 10 puissance… ? (tape l'exposant)`, rep: a + b, pourquoi: 'On additionne les exposants.' }; },
          () => { const a = H.ent(2, 6), b = H.ent(1, a - 1); return { q: `10^${a}^ ÷ 10^${b}^ = 10 puissance… ? (tape l'exposant)`, rep: a - b, pourquoi: 'On soustrait les exposants.' }; },
          () => { const a = H.ent(2, 9); return { q: `(−${a})² = ?`, rep: a * a, pourquoi: 'Moins par moins donne plus.' }; },
          () => { const n = H.ent(2, 9) / 10, m = H.choix([10, 100, 1000]); return { q: `${H.nb(n)} × ${m} = ?`, rep: n * m, pourquoi: `Multiplier par ${m}, c'est décaler la virgule de ${String(m).length - 1} rang${m > 10 ? 's' : ''} vers la droite.` }; },
          () => { const c = H.ent(12, 95); return { q: `${c} cm = ? m`, rep: c / 100, unite: 'm', pourquoi: '1 m = 100 cm : on divise par 100.' }; }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Dix questions sans calculatrice, mélangées. 70 % pour valider. Tu peux refaire le bilan autant de fois que tu veux.',
        questions: [
          { q: '6 + 4 × 2 = ?', choix: ['20', '14', '12', '16'], ok: 1, pourquoi: 'La multiplication d\'abord.' },
          { q: '2/3 + 1/6 = ?', choix: ['3/9', '5/6', '3/6', '1/2'], ok: 1, pourquoi: '2/3 = 4/6, donc 4/6 + 1/6 = 5/6.' },
          { q: '3/5 de 40 = ?', choix: ['8', '24', '15', '30'], ok: 1, pourquoi: '40 ÷ 5 × 3 = 24.' },
          { q: '5/4 ÷ 5 = ?', choix: ['25/4', '1/4', '4', '5/9'], ok: 1, pourquoi: 'Diviser par 5, c\'est multiplier par 1/5 : 5/4 × 1/5 = 5/20 = 1/4.' },
          { q: '−4² = ?', choix: ['16', '−16', '−8', '8'], ok: 1, pourquoi: 'Le carré porte seulement sur 4 : −(4²) = −16.' },
          { q: '10³ × 10⁻⁵ = ?', choix: ['10⁻¹⁵', '10⁻²', '10⁸', '10²'], ok: 1, pourquoi: '3 + (−5) = −2.' },
          { q: '72 000 en écriture scientifique', choix: ['72 × 10³', '7,2 × 10⁴', '7,2 × 10³', '0,72 × 10⁵'], ok: 1, pourquoi: 'Un seul chiffre non nul avant la virgule : 7,2, et la virgule a bougé de 4 rangs.' },
          { q: '0,8 m² = ? cm²', choix: ['80 cm²', '800 cm²', '8 000 cm²', '80 000 cm²'], ok: 2, pourquoi: '1 m² = 100 cm × 100 cm = 10 000 cm².' },
          { q: 'Lequel est égal à 0,25 ?', choix: ['2/5', '1/4', '25/10', '1/25'], ok: 1, pourquoi: '1 ÷ 4 = 0,25.' },
          { q: 'Ordre de grandeur de 61 × 49', choix: ['300', '3 000', '30 000', '300 000'], ok: 1, pourquoi: '60 × 50 = 3 000.' }
        ] }
    ]
  };
})();
