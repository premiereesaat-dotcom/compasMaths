/* Module — Paraboles et polynômes : fonctions de degré 2 et 3 (sans discriminant, comme le veut le programme). */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, nb = window.HASARD.nb;
  const cadre = { xmin: -5, xmax: 5, ymin: -6, ymax: 6, w: 340, h: 300 };
  const para = (a, x1, x2, extra) => G(Object.assign({ titre: 'Parabole' }, cadre), r => r.courbe(x => a * (x - x1) * (x - x2)) + r.pt(x1, 0, '', 'e') + r.pt(x2, 0, '', 'e') + r.pt((x1 + x2) / 2, a * ((x2 - x1) / 2) * (-(x2 - x1) / 2), 'S') + (extra ? extra(r) : ''));
  const petit = f => G({ xmin: -3, xmax: 3, ymin: -4, ymax: 4, w: 180, h: 160, etiquettes: false }, r => r.courbe(f));

  /* ---------- Calculs guidés pas à pas (même méthode que les bases) ---------- */
  const PAS = (d, palier) => window.COMPAS.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.COMPAS.reprendre(exo, tirer, window.COMPAS.palierDe(k, 6), k);
  const HZ = window.HASARD, nbz = HZ.nb, par = v => v < 0 ? `(${nbz(v)})` : nbz(v);
  const arr = v => Math.round(v * 1e6) / 1e6;
  const facteur = r => r === 0 ? 'x' : `(x ${r > 0 ? '−' : '+'} ${nbz(Math.abs(r))})`;
  const coefTxt = a => a === 1 ? '' : a === -1 ? '−' : nbz(a);
  function exoRacines(a, x1, x2, palier) {
    const f = x => a * (x - x1) * (x - x2), s = (x1 + x2) / 2, ys = f(s);
    const ftxt = `${coefTxt(a)}${facteur(x1)}${facteur(x2)}`;
    const resoudre = r => ({ q: `${facteur(r).replace(/[()]/g, '')} = 0 donne x = ?`, rep: r, fleche: 'un produit est nul quand un de ses facteurs est nul', aide: `x ${r > 0 ? '−' : '+'} ${nbz(Math.abs(r))} = 0 : on ${r > 0 ? 'ajoute' : 'enlève'} ${nbz(Math.abs(r))} des deux côtés.` });
    return PAS({ q: `f(x) = ${ftxt}. Racines, axe de symétrie et sommet de la parabole ?`, depart: `f(x) = ${coefTxt(a)}[r:${facteur(x1)}][b:${facteur(x2)}]`,
      pas: [Object.assign(resoudre(x1), { q: `[r:${facteur(x1).replace(/[()]/g, '')} = 0] donne x = ?`, ligne: `1ʳᵉ racine : x = [r:${nbz(x1)}]` }),
        Object.assign(resoudre(x2), { q: `[b:${facteur(x2).replace(/[()]/g, '')} = 0] donne x = ?`, fleche: 'pareil avec l\'autre facteur', ligne: `2ᵉ racine : x = [b:${nbz(x2)}]` }),
        { q: `Axe de symétrie, au milieu des racines : {[r:${nbz(x1)}] + [b:${par(x2)}]|2} = ?`, rep: s, fleche: 'l\'axe de symétrie passe au milieu des deux racines', ligne: `axe : x = [v:${nbz(s)}]` },
        { q: `Sommet : f([v:${nbz(s)}]) = ${coefTxt(a)}(${nbz(s)} − ${par(x1)})(${nbz(s)} − ${par(x2)}) = ?`, rep: ys, fleche: 'on calcule f au milieu : c\'est la hauteur du sommet', ligne: `sommet S([v:${nbz(s)}] ; [j:${nbz(ys)}])`, aide: `${nbz(s)} − ${par(x1)} = ${nbz(s - x1)} et ${nbz(s)} − ${par(x2)} = ${nbz(s - x2)}, puis on multiplie${a !== 1 ? ` (sans oublier le ${nbz(a)} devant)` : ''}.` }],
      fin: [{ q: 'La plus petite racine :', rep: Math.min(x1, x2), aide: 'Chaque facteur nul donne une racine.' },
        { q: 'La plus grande racine :', rep: Math.max(x1, x2) },
        { q: 'L\'abscisse du sommet :', rep: s, aide: 'Au milieu des deux racines : (x₁ + x₂) ÷ 2.' },
        { q: 'L\'ordonnée du sommet :', rep: ys, aide: `On calcule f(${nbz(s)}).` }],
      bravo: `Racines ${nbz(Math.min(x1, x2))} et ${nbz(Math.max(x1, x2))}, sommet S(${nbz(s)} ; ${nbz(ys)}). La parabole est tournée vers le ${a > 0 ? 'haut' : 'bas'} car a ${a > 0 ? '>' : '<'} 0.` }, palier);
  }
  function tirerRacines(k) {
    let x1, x2;
    do {
      x1 = k < 2 ? HZ.ent(1, 6) : HZ.ent(-6, 6); x2 = k < 2 ? HZ.ent(1, 8) : HZ.ent(-6, 8);
    } while (x1 === x2 || (x1 + x2) % 2 !== 0);
    return [k < 2 ? 1 : k < 4 ? HZ.choix([1, -1]) : HZ.choix([2, -1, -2, 3]), x1, x2];
  }

  window.MODULES['polynomes'] = {
    intro: 'La parabole, c\'est la courbe du jet d\'eau, de l\'arche, du faisceau d\'un phare. En première, on apprend à lire sa forme directement dans l\'écriture **a(x − x₁)(x − x₂)** : où elle coupe l\'axe, où est son sommet, si elle est « en U » ou « en ∩ ». Puis un petit tour du côté du degré 3.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Lire une parabole dans sa formule',
        consigne: 'Lis, puis repère chaque élément sur la figure.',
        blocs: [
          { titre: 'Degré 2 : f(x) = ax² + bx + c, avec a ≠ 0', texte: 'Sa courbe est une **parabole**. Le signe de a donne son allure :', liste: ['a > 0 : en forme de U, la fonction descend puis remonte. Le sommet est un **minimum**.', 'a < 0 : en forme de ∩, elle monte puis redescend. Le sommet est un **maximum**.'] },
          { titre: 'La forme factorisée dit tout', texte: 'Si f(x) = a(x − x₁)(x − x₂) :', liste: ['x₁ et x₂ sont les **racines** : f(x₁) = f(x₂) = 0. La parabole coupe l\'axe horizontal en x₁ et x₂.', 'L\'**axe de symétrie** est la droite verticale x = (x₁ + x₂) ÷ 2, à mi-chemin entre les racines.', 'Le **sommet** S est sur cet axe : son abscisse est (x₁ + x₂) ÷ 2, et son ordonnée est l\'image de ce nombre.'],
            exemple: 'f(x) = (x + 1)(x − 3) : racines −1 et 3, axe x = 1, sommet S(1 ; f(1)) = (1 ; −4).', fig: para(1, -1, 3, r => r.seg(1, -6, 1, 6, 'tir')) },
          { titre: 'Le signe', texte: 'Le polynôme a le **signe de a à l\'extérieur des racines**, et le signe contraire entre les racines.', exemple: '(x + 1)(x − 3) : a = 1 > 0. Positif si x < −1 ou x > 3, négatif entre −1 et 3.' },
          { titre: 'Résoudre x² = c', liste: ['c > 0 : deux solutions √c et −√c.', 'c = 0 : une solution, 0.', 'c < 0 : aucune solution.'] },
          { titre: 'Degré 3', liste: ['x ↦ ax³ : la courbe passe par l\'origine. Si a > 0, elle est croissante ; si a < 0, décroissante.', 'x ↦ ax³ + b : la même courbe, décalée de b vers le haut (ou le bas).', 'x³ = c a **une seule** solution, la racine cubique de c, notée ∛c ou c^1/3^. Par exemple x³ = 8 ⟺ x = 2, et x³ = −27 ⟺ x = −3.', 'f(x) = a(x − x₁)(x − x₂)(x − x₃) : racines x₁, x₂, x₃. On trouve le signe avec un tableau de signes, facteur par facteur.'],
            fig: G({ xmin: -2.5, xmax: 2.5, ymin: -5, ymax: 5, w: 280, h: 240, titre: 'Courbes de x³ et de −0,5x³ + 2' }, r => r.courbe(x => x * x * x) + r.courbe(x => -0.5 * x * x * x + 2, 'b') + r.txt(1.6, 4.4, 'x³') + r.txt(-2.4, 4.4, '−0,5x³ + 2')) }
        ] },
      { id: 'explorer', type: 'explore', titre: 'Sculpte ta parabole',
        consigne: 'f(x) = a(x − x₁)(x − x₂). Bouge les curseurs et regarde la parabole se transformer.',
        curseurs: [{ nom: 'a', label: 'a', min: -2, max: 2, pas: 0.5, val: 1 }, { nom: 'x1', label: 'Racine x₁', min: -4, max: 4, pas: 1, val: -1 }, { nom: 'x2', label: 'Racine x₂', min: -4, max: 4, pas: 1, val: 3 }],
        dessin: v => v.a === 0 ? G(Object.assign({ titre: 'Droite' }, cadre), r => r.droite(0, 0)) : para(v.a, v.x1, v.x2, r => r.seg((v.x1 + v.x2) / 2, -6, (v.x1 + v.x2) / 2, 6, 'tir')),
        legende: v => {
          if (v.a === 0) return 'a = 0 : ce n\'est plus un polynôme de degré 2, la courbe est l\'axe horizontal.';
          const m = (v.x1 + v.x2) / 2, s = v.a * (m - v.x1) * (m - v.x2);
          return `Axe de symétrie x = ${nb(m)} · sommet S(${nb(m)} ; ${nb(s)}) · ${v.a > 0 ? 'en U, le sommet est un minimum' : 'en ∩, le sommet est un maximum'}.`;
        },
        defis: [
          { consigne: 'Fais une parabole en ∩ (maximum).', test: v => v.a < 0, bravo: 'a négatif.' },
          { consigne: 'Place l\'axe de symétrie sur l\'axe vertical (x = 0).', test: v => v.a !== 0 && v.x1 + v.x2 === 0, bravo: 'Les racines sont opposées : f est paire, symétrique par rapport à l\'axe vertical.' },
          { consigne: 'Fais toucher l\'axe horizontal en un seul point.', test: v => v.a !== 0 && v.x1 === v.x2, bravo: 'Racine double : le sommet est sur l\'axe. f(x) = a(x − x₁)².' },
          { consigne: 'Mets le sommet en S(1 ; 4).', test: v => v.a === -1 && ((v.x1 === -1 && v.x2 === 3) || (v.x1 === 3 && v.x2 === -1)), bravo: 'f(x) = −(x + 1)(x − 3) : axe x = 1 et f(1) = −(2)(−2) = 4.' }
        ] },
      { id: 'allures', type: 'association', titre: 'Chaque courbe sa formule',
        consigne: 'Relie chaque courbe à sa formule. Regarde le signe de a et les racines.', figures: true,
        paires: [
          [petit(x => (x + 1) * (x - 2)), '(x + 1)(x − 2)'],
          [petit(x => -(x + 1) * (x - 2)), '−(x + 1)(x − 2)'],
          [petit(x => x * x - 3), 'x² − 3'],
          [petit(x => 0.5 * x * x * x), '0,5x³'],
          [petit(x => -0.5 * x * x * x + 1), '−0,5x³ + 1']
        ] },
      { id: 'lire', type: 'calcul', titre: 'Racines, axe, sommet',
        consigne: 'Tape ta réponse. Quand on demande deux nombres, la question précise lequel donner.',
        questions: [
          { q: 'f(x) = 2(x − 1)(x − 5). Abscisse de l\'axe de symétrie ?', rep: 3, pourquoi: '(1 + 5) ÷ 2 = 3.' },
          { q: 'Même f. Ordonnée du sommet, f(3) ?', rep: -8, pourquoi: '2 × 2 × (−2) = −8.' },
          { q: 'g(x) = −(x + 4)(x − 2). La plus petite racine ?', rep: -4, pourquoi: 'x + 4 = 0 ⟺ x = −4.' },
          { q: 'Même g. Abscisse du sommet ?', rep: -1, pourquoi: '(−4 + 2) ÷ 2 = −1.' },
          { q: 'Même g. Valeur maximale g(−1) ?', rep: 9, pourquoi: '−(3)(−3) = 9. a < 0, donc c\'est un maximum.' },
          { q: 'Résous x³ = 64.', rep: 4, pourquoi: '4 × 4 × 4 = 64.' },
          { q: 'Résous x³ = −8.', rep: -2, pourquoi: '(−2)³ = −8. Contrairement à x², il y a une solution même si c < 0.' },
          { q: 'Résous x² = 81. Donne la solution négative.', rep: -9 }
        ] },
      { id: 'g-racines', type: 'guide', titre: 'Pas à pas · Racines et sommet d\'une parabole', n: 6,
        consigne: 'Chaque facteur a sa couleur : on trouve sa racine, puis le milieu, puis le sommet.',
        fabrique: GUIDE6(exoRacines, tirerRacines) },
      { id: 'signes', type: 'qcm', titre: 'Signe d\'un produit',
        consigne: 'Pense au signe de a et à la position des racines. Un tableau de signes sur le brouillon aide beaucoup.',
        questions: [
          { q: '3(x − 2)(x + 1) est négatif pour…', choix: ['x < −1 ou x > 2', '−1 < x < 2', 'x > 2', 'jamais'], ok: 1, pourquoi: 'a = 3 > 0 : négatif entre les racines.' },
          { q: '−(x − 1)(x − 4) est positif pour…', choix: ['1 < x < 4', 'x < 1 ou x > 4', 'x > 4', 'x < 1'], ok: 0, pourquoi: 'a = −1 < 0 : signe de a (négatif) à l\'extérieur, positif entre les racines.' },
          { q: '(x − 2)² est…', choix: ['toujours positif ou nul', 'toujours négatif', 'positif seulement si x > 2'], ok: 0, pourquoi: 'Un carré n\'est jamais négatif.' },
          { q: 'x(x − 1)(x + 2) : combien de racines ?', choix: ['1', '2', '3', '0'], ok: 2, pourquoi: '0, 1 et −2.' },
          { q: 'x(x − 1)(x + 2) pour x = 3 est…', choix: ['positif', 'négatif', 'nul'], ok: 0, pourquoi: '3 × 2 × 5 = 30. Pour x plus grand que toutes les racines, tous les facteurs sont positifs.' },
          { q: 'x(x − 1)(x + 2) pour x = −1 est…', choix: ['positif', 'négatif', 'nul'], ok: 0, pourquoi: '(−1) × (−2) × 1 = 2.' },
          { q: 'Sur la figure, la parabole a pour équation…', fig: para(-1, -2, 2), choix: ['(x − 2)(x + 2)', '−(x − 2)(x + 2)', '−(x − 4)', 'x² + 4'], ok: 1, pourquoi: 'En ∩ (a < 0), racines −2 et 2, sommet (0 ; 4).' }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'f(x) = −2x² + 3x + 1. Sa parabole est…', choix: ['en U', 'en ∩'], ok: 1, pourquoi: 'a = −2 < 0.' },
          { q: 'Racines de 5(x − 3)(x + 7) ?', choix: ['3 et −7', '−3 et 7', '5, 3 et −7', '15 et −35'], ok: 0 },
          { q: 'Axe de symétrie de la parabole de (x − 3)(x + 7) ?', choix: ['x = 5', 'x = −2', 'x = 2', 'x = −5'], ok: 1, pourquoi: '(3 − 7) ÷ 2 = −2.' },
          { q: 'f(x) = (x − 1)(x − 5) admet…', choix: ['un maximum en x = 3', 'un minimum en x = 3', 'un minimum en x = 1'], ok: 1 },
          { q: 'Solutions de x³ = 27 ?', choix: ['3 et −3', '3', '9', 'aucune'], ok: 1 },
          { q: 'La courbe de x ↦ −x³ est…', choix: ['croissante', 'décroissante', 'en U'], ok: 1 },
          { q: '2(x + 3)(x − 1) < 0 pour…', choix: ['−3 < x < 1', 'x < −3 ou x > 1', 'x > 1'], ok: 0 },
          { q: 'Une parabole en U qui coupe l\'axe en −2 et 6 a son sommet à l\'abscisse…', choix: ['4', '2', '−2', '8'], ok: 1 }
        ] }
    ]
  };
})();
