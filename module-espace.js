/* Module — Perspective et espace (activités géométriques propres à la série STD2A). */
window.MODULES = window.MODULES || {};
(function () {
  const nb = window.HASARD.nb;
  const f1 = v => Math.round(v * 10) / 10;
  /* Perspective cavalière : la face avant est en vraie grandeur, les fuyantes font un angle a
     avec l'horizontale et sont réduites du coefficient k. Repère : x vers la droite, y en profondeur, z vers le haut. */
  const projeteur = (a, k, ox, oy, u) => (x, y, z) => [f1(ox + u * (x + k * y * Math.cos(a * Math.PI / 180))), f1(oy - u * (z + k * y * Math.sin(a * Math.PI / 180)))];
  const cube = (a, k, opts = {}) => {
    const P = projeteur(a, k, 70, 230, 150);
    const L = (p, q, cls = '') => { const A = P(...p), B = P(...q); return `<path class="t ${cls}" d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}"/>`; };
    const s = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
    let d = '';
    /* arêtes cachées en pointillé : celles qui partent du sommet arrière bas gauche (0,1,0) */
    d += L(s[3], s[0], 'tir') + L(s[3], s[2], 'tir') + L(s[3], s[7], 'tir');
    [[0, 1], [1, 2], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6]].forEach(([i, j]) => { d += L(s[i], s[j]); });
    if (opts.cercle) {
      /* cercle inscrit dans la face du dessus : son image est une ellipse inscrite dans un parallélogramme */
      const pts = Array.from({ length: 73 }, (_, t) => P(0.5 + 0.5 * Math.cos(t * Math.PI / 36), 0.5 + 0.5 * Math.sin(t * Math.PI / 36), 1));
      d += `<path class="t b" d="M${pts.map(p => p.join(' ')).join('L')}"/>`;
      const avant = Array.from({ length: 73 }, (_, t) => P(0.5 + 0.5 * Math.cos(t * Math.PI / 36), 0, 0.5 + 0.5 * Math.sin(t * Math.PI / 36)));
      d += `<path class="t e" d="M${avant.map(p => p.join(' ')).join('L')}"/>`;
    }
    if (opts.section) {
      const poly = opts.section.map(p => P(...p));
      d += `<path class="plein s t b" d="M${poly.map(p => p.join(' ')).join('L')}z"/>`;
    }
    return `<svg viewBox="0 0 340 260" class="graphe" role="img" aria-label="Cube en perspective cavalière">${d}</svg>`;
  };
  const cylindre = (coupe) => {
    let d = '<ellipse class="t" cx="150" cy="50" rx="70" ry="20"/><path class="t" d="M80 50V200M220 50V200"/><path class="t" d="M80 200A70 20 0 0 0 220 200"/><path class="t tir" d="M80 200A70 20 0 0 1 220 200"/>';
    if (coupe === 'ellipse') d += '<ellipse class="plein s t b" cx="150" cy="130" rx="80" ry="22" transform="rotate(-29.7 150 130)"/>';
    if (coupe === 'cercle') d += '<ellipse class="plein s t b" cx="150" cy="125" rx="70" ry="20"/>';
    if (coupe === 'rectangle') d += '<path class="plein s t b" d="M130 30V180L170 220V70z"/>';
    return `<svg viewBox="0 0 300 240" class="graphe" role="img" aria-label="Cylindre et section">${d}</svg>`;
  };
  const sectionTriangle = [[1, 0, 0.5], [1, 0.5, 1], [0.5, 0, 1]];
  const sectionRect = [[0.5, 0, 0], [0.5, 1, 0], [0.5, 1, 1], [0.5, 0, 1]];
  const sectionHexa = [[0.5, 0, 0], [1, 0, 0.5], [1, 0.5, 1], [0.5, 1, 1], [0, 1, 0.5], [0, 0.5, 0]];

  /* ---------- Calculs guidés pas à pas (même méthode que les bases) ---------- */
  const PAS = (d, palier) => window.COMPAS.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.COMPAS.reprendre(exo, tirer, window.COMPAS.palierDe(k, 6), k);
  const HZ = window.HASARD, nbz = HZ.nb, par = v => v < 0 ? `(${nbz(v)})` : nbz(v);
  const arr = v => Math.round(v * 1e6) / 1e6;
  function exoCylindre(r, h, palier) {
    const r2 = r * r, v = r2 * h;
    return PAS({ q: `Volume d'un cylindre de rayon ${nbz(r)} cm et de hauteur ${nbz(h)} cm (valeur exacte, avec π) ?`, depart: `V = π × [r:r]² × [b:h]`,
      pas: [{ q: `[r:${nbz(r)}]² = ?`, rep: r2, fleche: 'on met le rayon au carré : r × r', ligne: `r² = [r:${nbz(r2)}]`, aide: `${nbz(r)} × ${nbz(r)}.` },
        { q: `[r:${nbz(r2)}] × [b:${nbz(h)}] = ?`, rep: v, fleche: 'on multiplie par la hauteur', ligne: `r² × h = [v:${nbz(v)}]` },
        { q: 'Le volume exact (écris par exemple 12π) :', rep: `${v}*pi`, affiche: `${nbz(v)}π`, fleche: 'on garde π dans la réponse', ligne: `V = [v:${nbz(v)}π] cm³`, aide: `${nbz(v)} × π, qu'on écrit ${nbz(v)}π.` }],
      fin: { q: 'Volume exact en cm³ (avec π) :', rep: `${v}*pi`, affiche: `${nbz(v)}π`, aide: `π × ${nbz(r)}² × ${nbz(h)} = ${nbz(v)}π.` },
      bravo: `V = π × ${nbz(r)}² × ${nbz(h)} = ${nbz(v)}π cm³ (environ ${nbz(Math.round(v * Math.PI))} cm³)` }, palier);
  }
  const tirerCylindre = k => k < 2 ? [HZ.ent(1, 3), HZ.ent(2, 6)] : k < 4 ? [HZ.ent(3, 6), HZ.ent(2, 10)] : [HZ.choix([0.5, 1.5, 2.5, 4, 5, 7]), HZ.ent(4, 12)];

  window.MODULES['espace'] = {
    intro: 'Dessiner un objet en volume sur une feuille plate, c\'est le quotidien en arts appliqués. Ce module est propre à la **série STD2A** : la **perspective cavalière**, le repère de l\'espace, le cylindre, et les **sections planes** du cube et du cylindre, dont la fameuse ellipse.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'La perspective cavalière',
        consigne: 'Lis, puis vérifie chaque règle sur le dessin du cube.',
        blocs: [
          { titre: 'Le principe', liste: ['La **face avant** (le plan frontal) est dessinée en **vraie grandeur** : carrés, angles droits et cercles restent tels quels.', 'Les arêtes perpendiculaires à la face avant, les **fuyantes**, sont dessinées parallèles entre elles, avec un **angle de fuite** (souvent 30° ou 45°) et réduites d\'un **coefficient** k (souvent 0,5 ou 0,7).', 'Les arêtes cachées sont en **pointillés**.'], fig: cube(45, 0.5) },
          { titre: 'Ce qui est conservé… ou pas', liste: ['Conservés : le parallélisme, les milieux, l\'alignement, les points de contact, les rapports de longueurs sur une même droite (ou des droites parallèles).', 'Pas conservés : les longueurs des fuyantes, les angles hors de la face avant. Un carré du dessus devient un parallélogramme.'] },
          { titre: 'Le cercle devient une ellipse', texte: 'Un cercle dessiné sur une face fuyante (le dessus du cube) devient une **ellipse**. Pour la tracer : on dessine le carré circonscrit au cercle, qui devient un parallélogramme, puis on trace l\'ellipse qui touche ses côtés en leurs milieux (les milieux sont conservés !).', fig: cube(30, 0.7, { cercle: true }) },
          { titre: 'Repère de l\'espace', texte: 'Un point a trois coordonnées (x ; y ; z). Dans un repère orthonormé, la distance entre A et B est :',
            exemple: 'AB = √((xB − xA)² + (yB − yA)² + (zB − zA)²)\nA(1 ; 2 ; 0) et B(3 ; 4 ; 1) : AB = √(4 + 4 + 1) = √9 = 3.' },
          { titre: 'Le cylindre droit', liste: ['Deux disques de rayon r, parallèles, reliés par une surface latérale de hauteur h.', 'Volume : V = πr²h.', 'Aire latérale : 2πrh (c\'est un rectangle une fois déroulé : longueur 2πr, largeur h).'] },
          { titre: 'Sections planes', liste: ['Cube coupé par un plan parallèle à une face : un carré.', 'Cube coupé par un plan parallèle à une arête : un rectangle.', 'Cube coupé près d\'un sommet : un triangle. En passant par les milieux de 6 arêtes : un hexagone régulier !', 'Cylindre coupé parallèlement aux bases : un cercle. Parallèlement à l\'axe : un rectangle. En biais : une **ellipse**.'], fig: cube(45, 0.5, { section: sectionHexa }) }
        ] },
      { id: 'explorer', type: 'explore', titre: 'Règle ta perspective',
        consigne: 'Change l\'angle de fuite et le coefficient de réduction. Regarde le cube… et le cercle du dessus devenir ellipse.',
        curseurs: [{ nom: 'a', label: 'Angle de fuite (°)', min: 15, max: 75, pas: 15, val: 30 }, { nom: 'k', label: 'Coefficient de réduction k', min: 0.3, max: 1, pas: 0.1, val: 0.7 }],
        dessin: v => cube(v.a, Math.round(v.k * 10) / 10, { cercle: true }),
        legende: v => `Les fuyantes mesurent ${nb(Math.round(v.k * 10) / 10)} fois leur vraie longueur et partent à ${v.a}°. Le cercle de la face avant (en vert) reste un cercle, celui du dessus (en orange) devient une ellipse.`,
        defis: [
          { consigne: 'Règle la perspective la plus courante dans les manuels : 45° et k = 0,5.', test: v => v.a === 45 && Math.abs(v.k - 0.5) < 0.05 },
          { consigne: 'Écrase le dessus du cube au maximum.', test: v => v.a === 15 && Math.abs(v.k - 0.3) < 0.05, bravo: 'L\'ellipse devient très aplatie.' }
        ] },
      { id: 'vraifaux', type: 'qcm', titre: 'Conservé ou pas ?',
        consigne: 'En perspective cavalière, qu\'est-ce qui reste vrai sur le dessin ?',
        questions: [
          { q: 'Deux arêtes parallèles du cube sont dessinées…', choix: ['parallèles', 'pas forcément parallèles'], ok: 0 },
          { q: 'Le milieu d\'une arête fuyante est dessiné…', choix: ['au milieu de l\'arête dessinée', 'plus près de l\'avant', 'n\'importe où'], ok: 0 },
          { q: 'Une arête fuyante de 6 cm, avec k = 0,5, mesure sur le dessin…', choix: ['6 cm', '3 cm', '12 cm', '0,5 cm'], ok: 1 },
          { q: 'Le carré de la face du dessus est dessiné comme…', choix: ['un carré', 'un parallélogramme', 'un trapèze'], ok: 1 },
          { q: 'Un cercle de la face avant est dessiné comme…', choix: ['un cercle', 'une ellipse'], ok: 0, pourquoi: 'La face avant est en vraie grandeur.' },
          { q: 'Un angle droit du dessus du cube est dessiné…', choix: ['droit', 'pas droit en général'], ok: 1 }
        ] },
      { id: 'sections', type: 'association', titre: 'Les sections du cube et du cylindre',
        consigne: 'Relie chaque section dessinée à sa forme en vraie grandeur.', figures: true,
        paires: [
          [cube(45, 0.5, { section: sectionTriangle }), 'Un triangle équilatéral'],
          [cube(45, 0.5, { section: sectionRect }), 'Un carré (plan parallèle à une face)'],
          [cube(45, 0.5, { section: sectionHexa }), 'Un hexagone régulier'],
          [cylindre('ellipse'), 'Une ellipse (plan en biais)'],
          [cylindre('rectangle'), 'Un rectangle (plan parallèle à l\'axe)']
        ] },
      { id: 'calculs', type: 'calcul', titre: 'Calculs dans l\'espace',
        consigne: 'Tape un nombre. Les réponses exactes sont acceptées : écris par exemple 20pi (ou 20π) et 5√2 (ou 5racine(2)).',
        questions: [
          { q: 'A(0 ; 0 ; 0) et B(2 ; 3 ; 6). Distance AB ?', rep: 7, pourquoi: '√(4 + 9 + 36) = √49 = 7.' },
          { q: 'A(1 ; −1 ; 2) et B(1 ; 3 ; −1). Distance AB ?', rep: 5, pourquoi: '√(0 + 16 + 9) = √25 = 5.' },
          { q: 'Milieu de [AB] avec A(2 ; 0 ; 4) et B(6 ; 2 ; 0) : sa cote z ?', rep: 2, pourquoi: '(4 + 0) ÷ 2. Les milieux se calculent comme dans le plan, coordonnée par coordonnée.' },
          { q: 'Cylindre de rayon 2 cm et de hauteur 5 cm. Volume en cm³ ? (arrondi au dixième)', rep: 20 * Math.PI, affiche: '20π ≈ 62,8', tol: 0.1, unite: 'cm³', pourquoi: 'π × 2² × 5 = 20π.' },
          { q: 'Une boîte cylindrique de rayon 4 cm et de hauteur 10 cm. Longueur de l\'étiquette qui en fait le tour, en cm (au dixième) ?', rep: 8 * Math.PI, affiche: '8π ≈ 25,1', tol: 0.1, unite: 'cm', pourquoi: 'C\'est le périmètre du cercle : 2π × 4.' },
          { q: 'Dans un cube d\'arête 10 cm, une section passe par les milieux de 6 arêtes. C\'est un hexagone régulier de côté… (en cm, forme exacte acceptée : 5√2)', rep: 5 * Math.SQRT2, affiche: '5√2 ≈ 7,07', tol: 0.02, unite: 'cm', pourquoi: 'Chaque côté relie deux milieux d\'arêtes d\'une même face : c\'est l\'hypoténuse d\'un triangle rectangle de côtés 5 et 5.' }
        ] },
      { id: 'g-cylindre', type: 'guide', titre: 'Pas à pas · Le volume d\'un cylindre', n: 6,
        consigne: 'Le rayon [r:en rouge], la hauteur [b:en bleu]. On garde π dans la réponse.',
        fabrique: GUIDE6(exoCylindre, tirerCylindre) },
      { id: 'construire', type: 'ordre', titre: 'Dessiner un cercle en perspective',
        consigne: 'Remets dans l\'ordre la construction de l\'ellipse sur le dessus d\'un cube.',
        etapes: ['Dessiner le carré du dessus en perspective : c\'est un parallélogramme.', 'Placer les milieux des 4 côtés du parallélogramme.', 'Tracer les deux diagonales pour trouver le centre.', 'Tracer l\'ellipse en passant par les 4 milieux, tangente aux côtés.', 'Repasser l\'ellipse d\'un trait sûr et effacer les tracés de construction.'],
        bravo: 'C\'est la méthode du carré circonscrit : les milieux et les contacts sont conservés.' },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'En perspective cavalière, la face avant est…', choix: ['réduite', 'en vraie grandeur', 'déformée'], ok: 1 },
          { q: 'Les arêtes cachées sont dessinées…', choix: ['en pointillés', 'en gras', 'pas du tout'], ok: 0 },
          { q: 'k = 0,7 et une fuyante réelle de 10 cm : sur le dessin…', choix: ['7 cm', '10 cm', '3 cm', '14 cm'], ok: 0 },
          { q: 'Section d\'un cylindre par un plan parallèle aux bases ?', choix: ['un rectangle', 'un cercle', 'une ellipse'], ok: 1 },
          { q: 'Section d\'un cylindre par un plan en biais (qui ne coupe pas les bases) ?', choix: ['un cercle', 'une ellipse', 'un triangle'], ok: 1 },
          { q: 'A(0 ; 0 ; 0), B(1 ; 2 ; 2). AB = ?', choix: ['3', '5', '9', '√5'], ok: 0, pourquoi: '√(1 + 4 + 4) = 3.' },
          { q: 'Volume d\'un cylindre de rayon r et hauteur h ?', choix: ['2πrh', 'πr²h', 'πrh²', '2πr²'], ok: 1 },
          { q: 'Peut-on obtenir un hexagone en coupant un cube par un plan ?', choix: ['Oui', 'Non, au maximum 4 côtés'], ok: 0 }
        ] }
    ]
  };
})();
