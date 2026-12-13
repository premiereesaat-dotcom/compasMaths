/* Module — Polygones, frises et pavages (activités géométriques propres à la série STD2A). */
window.MODULES = window.MODULES || {};
(function () {
  const nb = window.HASARD.nb;
  const f1 = v => Math.round(v * 10) / 10;
  /* Polygone régulier à n côtés, inscrit dans un cercle de centre (cx ; cy) et de rayon r. */
  const sommets = (n, cx, cy, r, rot = -90) => Array.from({ length: n }, (_, k) => { const a = (rot + 360 * k / n) * Math.PI / 180; return [f1(cx + r * Math.cos(a)), f1(cy + r * Math.sin(a))]; });
  const polygone = (n, avecCercle = true, rayons = true) => {
    const s = sommets(n, 150, 120, 95);
    return `<svg viewBox="0 0 300 240" class="graphe" role="img" aria-label="Polygone régulier à ${n} côtés">
      ${avecCercle ? '<circle class="t" cx="150" cy="120" r="95" stroke-dasharray="4 5"/>' : ''}
      ${rayons ? s.map(p => `<path class="t e" d="M150 120L${p[0]} ${p[1]}" stroke-width="1.2"/>`).join('') : ''}
      <path class="t plein s" d="M${s.map(p => p.join(' ')).join('L')}z"/>
      ${rayons ? `<path class="t b" d="M${150 + 26 * Math.cos(-Math.PI / 2)} ${120 + 26 * Math.sin(-Math.PI / 2)}A26 26 0 0 1 ${f1(150 + 26 * Math.cos((-90 + 360 / n) * Math.PI / 180))} ${f1(120 + 26 * Math.sin((-90 + 360 / n) * Math.PI / 180))}"/>` : ''}
      <circle class="pt" cx="150" cy="120" r="3"/>${s.map(p => `<circle class="pt e" cx="${p[0]}" cy="${p[1]}" r="3"/>`).join('')}</svg>`;
  };
  /* Un motif de base sans aucune symétrie (une boucle et un point), dans une case de 40 x 40 :
   on voit tout de suite s'il a glissé, tourné ou été retourné. */
  const motif = '<path class="t" d="M8 36V6h16a9 9 0 0 1 0 18H8"/><path class="t b" d="M8 36h10"/><circle class="pt" cx="31" cy="34" r="3"/>';
  const regles = [
    { nom: 'Translation', t: i => `translate(${i * 44} 0)` },
    { nom: 'Symétrie axiale (axes verticaux)', t: i => i % 2 ? `translate(${i * 44 + 40} 0) scale(-1 1)` : `translate(${i * 44} 0)` },
    { nom: 'Rotation d\'un demi-tour (symétrie centrale)', t: i => i % 2 ? `translate(${i * 44 + 40} 40) rotate(180)` : `translate(${i * 44} 0)` },
    { nom: 'Symétrie glissée (axe horizontal)', t: i => i % 2 ? `translate(${i * 44} 80) scale(1 -1)` : `translate(${i * 44} 0)` }
  ];
  const frise = k => `<svg viewBox="-4 -6 360 ${k === 3 ? 100 : 56}" class="graphe" role="img" aria-label="Frise">${k === 3 ? '<path class="t e" d="M-4 40H356" stroke-dasharray="4 5" stroke-width="1"/>' : ''}${Array.from({ length: 8 }, (_, i) => `<g transform="${regles[k].t(i)}">${motif}</g>`).join('')}</svg>`;
  /* Pavages réguliers. */
  const pavage = type => {
    let s = '';
    if (type === 'carre') for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) s += `<rect class="t ${(i + j) % 2 ? 'plein s' : ''}" x="${10 + i * 40}" y="${10 + j * 40}" width="40" height="40"/>`;
    if (type === 'triangle') for (let j = 0; j < 4; j++) for (let i = -1; i < 14; i++) { const h = 34.64, x = 10 + i * 20 + (j % 2) * 20, y = 10 + j * h; const haut = i % 2 === 0; s += `<path class="t ${haut ? 'plein s' : ''}" d="${haut ? `M${x} ${y + h}L${x + 20} ${y}L${x + 40} ${y + h}z` : `M${x} ${y}L${x + 40} ${y}L${x + 20} ${y + h}z`}"/>`; }
    if (type === 'hexagone') for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const r = 24, cx = 20 + i * r * 1.5, cy = 20 + j * r * 1.732 + (i % 2) * r * 0.866; const p = sommets(6, cx, cy, r, 0); s += `<path class="t ${(i + j) % 3 === 0 ? 'plein s' : ''}" d="M${p.map(q => q.join(' ')).join('L')}z"/>`; }
    if (type === 'pentagone') { [[60, 70], [170, 70], [115, 150], [225, 150]].forEach(([x, y]) => { const p = sommets(5, x, y, 50); s += `<path class="t plein s" d="M${p.map(q => q.join(' ')).join('L')}z"/>`; }); }
    return `<svg viewBox="0 0 300 160" class="graphe" role="img" aria-label="Pavage"><defs><clipPath id="pv-${type}"><rect x="10" y="10" width="280" height="140"/></clipPath></defs><g clip-path="url(#pv-${type})">${s}</g><rect class="t" x="10" y="10" width="280" height="140"/></svg>`;
  };

  /* ---------- Calculs guidés pas à pas (même méthode que les bases) ---------- */
  const PAS = (d, palier) => window.COMPAS.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.COMPAS.reprendre(exo, tirer, window.COMPAS.palierDe(k, 6), k);
  const HZ = window.HASARD, nbz = HZ.nb, par = v => v < 0 ? `(${nbz(v)})` : nbz(v);
  const arr = v => Math.round(v * 1e6) / 1e6;
  const NOMS = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier', 9: 'ennéagone régulier', 10: 'décagone régulier', 12: 'dodécagone régulier', 18: 'polygone régulier à 18 côtés', 20: 'polygone régulier à 20 côtés' };
  function exoAngles(n, palier) {
    const c = 360 / n, i = 180 - c;
    return PAS({ q: `Pour un ${NOMS[n]} (${n} côtés) : angle au centre et angle intérieur ?`, depart: `[b:${n}] côtés`,
      pas: [{ q: `Angle au centre : [r:360] ÷ [b:${n}] = ?`, rep: c, fleche: 'un tour complet (360°) partagé en n angles égaux', ligne: `angle au centre = [v:${nbz(c)}°]` },
        { q: `Angle intérieur : 180 − [v:${nbz(c)}] = ?`, rep: i, fleche: 'l\'angle intérieur et l\'angle au centre font 180° ensemble', ligne: `angle intérieur = [r:${nbz(i)}°]` }],
      fin: [{ q: 'Angle au centre (en degrés) :', rep: c, aide: '360 ÷ nombre de côtés.' }, { q: 'Angle intérieur (en degrés) :', rep: i, aide: '180 − l\'angle au centre.' }],
      bravo: `${NOMS[n]} : ${nbz(c)}° au centre, ${nbz(i)}° à chaque sommet` }, palier);
  }
  const tirerAngles = k => [HZ.choix(k < 2 ? [3, 4, 6] : k < 4 ? [5, 8, 10] : [9, 12, 18, 20])];

  window.MODULES['polygones'] = {
    intro: 'Rosaces, carrelages, papiers peints, motifs textiles : le design graphique est plein de géométrie. Ce module est propre à la **série STD2A** : construire des polygones réguliers, trouver le motif de base d\'une frise ou d\'un pavage, et nommer les transformations qui le répètent.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Polygones réguliers',
        consigne: 'Prends un compas et une feuille : tu peux construire chaque figure en même temps.',
        blocs: [
          { titre: 'Définition', texte: 'Un polygone régulier a tous ses côtés de même longueur et tous ses angles égaux. Ses sommets sont sur un cercle, de centre O.', fig: polygone(6) },
          { titre: 'Les deux angles à connaître (n côtés)', liste: ['**Angle au centre** (entre deux rayons consécutifs) : 360° ÷ n. C\'est l\'angle de la rotation de centre O qui fait « tourner » le polygone sur lui-même.', '**Angle intérieur** (entre deux côtés) : 180° − 360° ÷ n.'],
            exemple: 'Hexagone : angle au centre 360 ÷ 6 = 60°, angle intérieur 180 − 60 = 120°.\nCarré : 90° et 90°. Triangle équilatéral : 120° et 60°. Octogone : 45° et 135°.' },
          { titre: 'Construire au compas', etapes: ['Trace un cercle de centre O.', 'Hexagone : garde le même écartement (le rayon) et reporte-le 6 fois sur le cercle. Il tombe juste, car l\'hexagone est fait de 6 triangles équilatéraux.', 'Triangle équilatéral : prends un sommet sur deux de l\'hexagone.', 'Carré : trace deux diamètres perpendiculaires ; leurs 4 extrémités sont les sommets.', 'Octogone : trace en plus les bissectrices des angles droits.'] },
          { titre: 'Périmètre et aire', liste: ['Périmètre = n × côté.', 'Hexagone de côté c : 6 triangles équilatéraux de côté c. Hauteur d\'un triangle : c√3 ÷ 2. Aire = 6 × (c × c√3 ÷ 2) ÷ 2 = 3√3 c² ÷ 2.', 'Carré inscrit dans un cercle de rayon r : diagonale 2r, côté r√2, aire 2r².'] },
          { titre: 'Raccordements', texte: 'Pour raccorder sans cassure un segment et un arc de cercle (une poignée, un logo arrondi), le segment doit être **tangent** au cercle : perpendiculaire au rayon au point de contact.' }
        ] },
      { id: 'explorer', type: 'explore', titre: 'L\'atelier des polygones',
        consigne: 'Change le nombre de côtés. Observe l\'angle au centre (en orange) et la forme.',
        curseurs: [{ nom: 'n', label: 'Nombre de côtés n', min: 3, max: 12, pas: 1, val: 6 }],
        dessin: v => polygone(v.n),
        legende: v => `Angle au centre : 360 ÷ ${v.n} = **${nb(f1(360 / v.n))}°** · angle intérieur : **${nb(f1(180 - 360 / v.n))}°**. ${360 % (180 - 360 / v.n) === 0 ? 'Ce polygone pave le plan tout seul.' : 'Ce polygone ne pave pas le plan tout seul.'}`,
        defis: [
          { consigne: 'Trouve le polygone dont l\'angle au centre vaut 72°.', test: v => v.n === 5, bravo: 'Le pentagone : 360 ÷ 5 = 72.' },
          { consigne: 'Trouve le polygone dont l\'angle intérieur vaut 135°.', test: v => v.n === 8, bravo: 'L\'octogone, comme les panneaux stop.' },
          { consigne: 'Trouve les trois polygones réguliers qui pavent le plan seuls (passe par chacun).', test: (() => { const vus = new Set(); return v => { if ([3, 4, 6].includes(v.n)) vus.add(v.n); return vus.size === 3; }; })(), bravo: 'Triangle (60°), carré (90°), hexagone (120°) : leur angle intérieur divise 360°.' }
        ] },
      { id: 'angles', type: 'calcul', titre: 'Calculer des angles et des longueurs',
        consigne: 'Tape un nombre (en degrés ou en cm). Les racines s\'écrivent √3 ou racine(3).',
        questions: [
          { q: 'Angle au centre d\'un décagone régulier (10 côtés), en degrés ?', rep: 36, unite: '°', pourquoi: '360 ÷ 10.' },
          { q: 'Angle intérieur d\'un décagone régulier ?', rep: 144, unite: '°', pourquoi: '180 − 36.' },
          { q: 'Un polygone régulier a un angle au centre de 40°. Combien de côtés ?', rep: 9, pourquoi: '360 ÷ 40 = 9.' },
          { q: 'Périmètre d\'un hexagone régulier inscrit dans un cercle de rayon 5 cm ?', rep: 30, unite: 'cm', pourquoi: 'Le côté est égal au rayon : 6 × 5.' },
          { q: 'Côté d\'un carré inscrit dans un cercle de rayon 3 cm ? (forme exacte acceptée)', rep: 3 * Math.SQRT2, affiche: '3√2 ≈ 4,24', tol: 0.01, unite: 'cm', pourquoi: 'La diagonale vaut 6, et côté × √2 = diagonale.' },
          { q: 'Hauteur d\'un triangle équilatéral de côté 2 cm ?', rep: Math.sqrt(3), affiche: '√3 ≈ 1,73', tol: 0.01, unite: 'cm', pourquoi: 'Pythagore : 2² = 1² + h², donc h² = 3.' }
        ] },
      { id: 'g-angles', type: 'guide', titre: 'Pas à pas · Les angles d\'un polygone régulier', n: 6,
        consigne: 'D\'abord l\'angle au centre, puis l\'angle à chaque sommet. Puis tu refais tout seul.',
        fabrique: GUIDE6(exoAngles, tirerAngles) },
      { id: 'frises', type: 'qcm', titre: 'Quelle transformation dans la frise ?',
        consigne: 'Regarde comment on passe d\'un motif au suivant.',
        questions: [
          { q: 'Quelle transformation répète ce motif ?', fig: frise(0), choix: regles.map(r => r.nom), ok: 0, pourquoi: 'Le motif glisse sans se retourner ni tourner.' },
          { q: 'Quelle transformation fait passer d\'un motif au suivant ?', fig: frise(1), choix: regles.map(r => r.nom), ok: 1, pourquoi: 'Le motif est retourné comme dans un miroir vertical, une fois sur deux.' },
          { q: 'Et ici ?', fig: frise(2), choix: regles.map(r => r.nom), ok: 2, pourquoi: 'Le motif est tourné de 180° : il a la tête en bas, mais il n\'est pas retourné comme dans un miroir.' },
          { q: 'Et ici ? (l\'axe de la frise est en pointillé)', fig: frise(3), choix: regles.map(r => r.nom), ok: 3, pourquoi: 'Le motif est retourné par rapport à l\'axe horizontal, puis décalé.' },
          { q: 'Dans une frise, le motif de base est…', choix: ['le plus petit morceau qui, répété par translation, redonne toute la frise', 'le premier dessin à gauche, quel qu\'il soit', 'n\'importe quelle partie de la frise'], ok: 0 }
        ] },
      { id: 'pavages', type: 'qcm', titre: 'Paver le plan',
        consigne: 'Un pavage recouvre le plan sans trou ni chevauchement.',
        questions: [
          { q: 'Pourquoi l\'hexagone régulier pave-t-il le plan ?', fig: pavage('hexagone'), choix: ['Parce qu\'il a 6 côtés', 'Parce que 3 angles de 120° font 360° autour d\'un sommet', 'Parce qu\'il est grand'], ok: 1 },
          { q: 'Le pentagone régulier pave-t-il le plan ?', fig: pavage('pentagone'), choix: ['Oui', 'Non : 108° ne divise pas 360°, il reste des trous'], ok: 1, pourquoi: '3 × 108 = 324 et 4 × 108 = 432 : jamais 360.' },
          { q: 'Autour d\'un sommet de ce pavage de triangles équilatéraux, combien de triangles ?', fig: pavage('triangle'), choix: ['3', '4', '6', '8'], ok: 2, pourquoi: '6 × 60° = 360°.' },
          { q: 'Dans ce damier, quelle transformation envoie une case jaune sur la case jaune voisine en diagonale ?', fig: pavage('carre'), choix: ['une translation', 'une rotation de 45°', 'une homothétie'], ok: 0 },
          { q: 'Quels polygones réguliers pavent le plan seuls ?', choix: ['triangle, carré, hexagone', 'carré et octogone', 'tous', 'triangle et pentagone'], ok: 0 }
        ] },
      { id: 'vocabulaire', type: 'association', titre: 'Les transformations',
        consigne: 'Relie chaque transformation à son effet sur un motif.',
        paires: [['Translation', 'fait glisser le motif, sans le tourner ni le retourner'], ['Symétrie axiale', 'retourne le motif comme dans un miroir'], ['Symétrie centrale', 'fait faire un demi-tour au motif autour d\'un point'], ['Rotation de 60°', 'fait tourner le motif d\'un sixième de tour'], ['Homothétie', 'agrandit ou réduit le motif']] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Angle au centre d\'un octogone régulier ?', choix: ['45°', '135°', '60°', '36°'], ok: 0 },
          { q: 'Angle intérieur d\'un hexagone régulier ?', choix: ['60°', '108°', '120°', '135°'], ok: 2 },
          { q: 'Pour construire un hexagone régulier au compas, on reporte sur le cercle…', choix: ['le diamètre', 'le rayon', 'le côté d\'un carré'], ok: 1 },
          { q: 'Un polygone régulier d\'angle au centre 30° a…', choix: ['10 côtés', '12 côtés', '30 côtés', '6 côtés'], ok: 1 },
          { q: 'Un raccordement sans cassure entre un segment et un arc : le segment est…', choix: ['parallèle au rayon', 'perpendiculaire au rayon au point de contact', 'quelconque'], ok: 1 },
          { q: 'Ce polygone peut paver le plan seul :', choix: ['le pentagone régulier', 'l\'octogone régulier', 'le carré'], ok: 2 },
          { q: 'Quelle transformation ?', fig: frise(1), choix: regles.map(r => r.nom), ok: 1 },
          { q: 'Périmètre d\'un octogone régulier de côté 3 cm ?', choix: ['24 cm', '18 cm', '27 cm', '12 cm'], ok: 0 }
        ] }
    ]
  };
})();
