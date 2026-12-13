/* Module — Automatismes sans calculatrice et épreuve anticipée de mathématiques (juin 2027). */
window.MODULES = window.MODULES || {};
(function () {
  const H = window.HASARD, G = window.GRAPHE, nb = H.nb;
  const sg = n => n < 0 ? `− ${-n}` : `+ ${n}`;
  /* Les fabriques de questions, rangées par famille d'automatismes. */
  const proportions = [
    () => { const t = H.choix([2, 4, 5, 6, 10, 15, 20, 30, 40]), s = H.choix([1, -1]); return { q: `${s > 0 ? 'Augmenter' : 'Diminuer'} de ${t} % revient à multiplier par… ?`, rep: 1 + s * t / 100, pourquoi: `1 ${s > 0 ? '+' : '−'} ${nb(t / 100)}.` }; },
    () => { const v = H.choix([40, 60, 80, 120, 200, 300]), t = H.choix([10, 20, 25, 50]); return { q: `Un article à ${v} € est soldé à − ${t} %. Nouveau prix ?`, rep: v * (1 - t / 100), unite: '€', pourquoi: `${v} × ${nb(1 - t / 100)}.` }; },
    () => { const [f, cm] = H.choix([[110, 1.1], [120, 1.2], [150, 1.5], [90, 0.9], [75, 0.75], [120, 0.8], [150, 1.25], [60, 1.2]]); return { q: `Après une évolution de ${cm > 1 ? '+ ' : '− '}${Math.abs(Math.round((cm - 1) * 100))} %, une valeur vaut ${f}. Valeur initiale ?`, rep: f / cm, pourquoi: `${f} ÷ ${nb(cm)}.` }; },
    () => { const a = H.choix([1.1, 1.2, 0.8, 0.9, 1.5]), b = H.choix([1.1, 1.2, 0.8, 0.9, 0.5]); const t = Math.round((a * b - 1) * 1000) / 10; return { q: `Une évolution de ${a > 1 ? '+' : '−'} ${nb(Math.abs(Math.round((a - 1) * 100)))} % suivie d'une évolution de ${b > 1 ? '+' : '−'} ${nb(Math.abs(Math.round((b - 1) * 100)))} %. Taux global en % ? (une baisse s'écrit avec −)`, rep: t, unite: '%', pourquoi: `${nb(a)} × ${nb(b)} = ${nb(Math.round(a * b * 1000) / 1000)}.` }; },
    () => { const p = H.choix([0.2, 0.4, 0.5, 0.6, 0.8]), q = H.choix([0.25, 0.5, 0.1]); return { q: `${nb(p * 100)} % des élèves sont internes, et ${nb(q * 100)} % des internes font du sport. Proportion d'internes sportifs parmi tous les élèves, en % ?`, rep: Math.round(p * q * 1000) / 10, unite: '%', pourquoi: `${nb(p)} × ${nb(q)} = ${nb(Math.round(p * q * 1000) / 1000)}.` }; },
    () => { const r = H.choix([80, 125, 50, 200, 40]), i = H.choix([90, 110, 120, 150]); return { q: `Une valeur vaut ${r} l'année de référence (indice 100). L'indice est ${i} cette année. Valeur cette année ?`, rep: r * i / 100, pourquoi: `${r} × ${i} ÷ 100.` }; }
  ];
  const calcul = [
    () => { const d = H.choix([3, 4, 5, 6]), a = H.ent(1, d - 1), b = H.ent(1, d - 1); return { q: `${a}/${d} + ${b}/${2 * d} = ?`, rep: `${2 * a + b}/${2 * d}`, pourquoi: `${a}/${d} = ${2 * a}/${2 * d}.` }; },
    () => { const a = H.ent(2, 5), b = H.ent(2, 7), c = H.choix([2, 3, 4, 5, 6, 7, 8, 9].filter(n => n !== b && n !== a)); return { q: `${a}/${b} × ${b}/${c} = ? (simplifie avant de calculer)`, rep: `${a}/${c}`, pourquoi: `Le ${b} se simplifie.` }; },
    () => { const a = H.ent(2, 6), b = H.ent(-3, 4); return { q: `10^${a}^ × 10^${b}^ = 10 puissance… ? (tape l'exposant)`.replace('-', '−'), rep: a + b, pourquoi: 'On additionne les exposants.' }; },
    () => { const m = H.ent(12, 98), e = H.ent(2, 5); return { q: `Écris ${nb(m / 10)} × 10^${e}^ comme un nombre entier.`, rep: m * Math.pow(10, e - 1), pourquoi: `Décaler la virgule de ${e} rangs vers la droite.` }; },
    () => { const a = H.ent(2, 7), x = H.ent(-6, 8), b = H.nonNul(-9, 9); return { q: `Résous ${a}x ${sg(b)} = ${a * x + b}`, rep: x, pourquoi: `${a}x = ${a * x + b - b}, donc x = ${x}.`.replace(/-/g, '−') }; },
    () => { const k = H.ent(2, 9); return { q: `Résous x² = ${k * k}. Donne la solution négative.`, rep: -k, pourquoi: `x = ${k} ou x = −${k}.` }; },
    () => { const a = H.ent(1, 6), b = H.ent(1, 6); return { q: `Développe (x + ${a})(x − ${b})`, rep: `(x+${a})(x-${b})`, affiche: `x² ${sg(a - b)}x − ${a * b}`.replace('+ 0x ', ''), pourquoi: `x² − ${b}x + ${a}x − ${a * b}.` }; },
    () => { const v = H.choix([['d', 'v', 't', 'd = v × t'], ['A', 'L', 'l', 'A = L × l'], ['U', 'R', 'I', 'U = R × I']]), a = H.ent(2, 9), b = H.ent(2, 9); return { q: `${v[3]}. Si ${v[0]} = ${a * b} et ${v[1]} = ${a}, que vaut ${v[2]} ?`, rep: b, pourquoi: `${v[2]} = ${v[0]} ÷ ${v[1]}.` }; },
    () => { const c = H.ent(2, 9), u = H.choix([['m', 'cm', 100], ['km', 'm', 1000], ['L', 'mL', 1000]]); return { q: `${nb(c / 10)} ${u[0]} = ? ${u[1]}`, rep: c / 10 * u[2], unite: u[1], pourquoi: `1 ${u[0]} = ${u[2]} ${u[1]}.` }; }
  ];
  const fonctions = [
    () => { const m = H.nonNul(-2, 2), p = H.ent(-3, 3); return { q: 'Quel est le coefficient directeur de cette droite ?', fig: G({ xmin: -4, xmax: 4, ymin: -5, ymax: 5, w: 300, h: 260 }, r => r.droite(m, p) + r.pt(0, p, '', 'e') + r.pt(1, m + p, '', 'e')), rep: m, pourquoi: `Quand x avance de 1, y change de ${nb(m)}.` }; },
    () => { const m = H.nonNul(-2, 2), p = H.ent(-3, 3); return { q: 'Quelle est l\'ordonnée à l\'origine de cette droite ?', fig: G({ xmin: -4, xmax: 4, ymin: -5, ymax: 5, w: 300, h: 260 }, r => r.droite(m, p)), rep: p, pourquoi: `La droite coupe l'axe vertical en ${nb(p)}.` }; },
    () => { const a = H.ent(-3, 3), c = H.ent(-3, 3), dx = H.ent(1, 2), m = H.choix([-2, -1, 1, 2, 3]); return { q: `A(${a} ; ${c}) et B(${a + dx} ; ${c + m * dx}). Coefficient directeur de (AB) ?`.replace(/-/g, '−'), rep: m, pourquoi: `(yB − yA) ÷ (xB − xA) = ${m * dx} ÷ ${dx}.`.replace(/-/g, '−') }; },
    () => { const x1 = H.ent(-3, 0), x2 = H.ent(1, 3); const f = x => 0.5 * (x - x1) * (x - x2); const k = H.choix([x1, x2]); return { q: `Lis un antécédent de 0 par f. (Il y en a deux : donne ${k === x1 ? 'le plus petit' : 'le plus grand'}.)`, fig: G({ xmin: -4, xmax: 4, ymin: -4, ymax: 5, w: 300, h: 260 }, r => r.courbe(f)), rep: k, pourquoi: `La courbe coupe l'axe horizontal en ${nb(x1)} et ${nb(x2)}.` }; },
    () => { const a = H.ent(-2, 2), b = H.ent(-2, 3); const f = x => -0.5 * (x - a) * (x - a) + b; const x0 = a + H.choix([-2, 2]); return { q: `Lis l'image de ${nb(x0)} par f.`, fig: G({ xmin: -4, xmax: 4, ymin: -4, ymax: 4, w: 300, h: 260 }, r => r.courbe(f)), rep: f(x0), pourquoi: `Le point d'abscisse ${nb(x0)} est à la hauteur ${nb(f(x0))}.` }; },
    () => { const a = H.ent(-3, 3), b = H.nonNul(-4, 4), c = H.ent(-3, 3); return { q: `f(x) = ${a === 0 ? '' : nb(a) + 'x² '}${b < 0 ? '− ' + -b : (a === 0 ? '' : '+ ') + b}x ${sg(c)}. Calcule f(−2).`.replace('+ 0', '').replace('1x²', 'x²').replace(/(^|[^0-9])1x /, '$1x '), rep: 4 * a - 2 * b + c, pourquoi: `${a} × 4 + ${b} × (−2) + ${c}.`.replace(/-/g, '−') }; },
    () => { const m = H.nonNul(-4, 4), p = H.ent(-6, 6), ok = H.choix([0, 1]), y = 2 * m + p + (ok ? 0 : H.nonNul(-2, 2)); return { q: `Le point A(2 ; ${y}) est-il sur la droite y = ${nb(m)}x ${sg(p)} ? Tape 1 pour oui, 0 pour non.`.replace(/-/g, '−'), rep: ok, affiche: ok ? '1 (oui)' : '0 (non)', pourquoi: `${nb(m)} × 2 ${sg(p)} = ${2 * m + p}.`.replace(/-/g, '−') }; }
  ];
  const statsProbas = [
    () => { const v = [H.ent(2, 6), H.ent(7, 10), H.ent(11, 14), H.ent(15, 18)]; return { q: `Médiane de ${v.slice().sort(() => Math.random() - 0.5).join(' ; ')} ?`, rep: (v[1] + v[2]) / 2, pourquoi: `Dans l'ordre : ${v.join(' ; ')}. Moyenne des deux valeurs du milieu.` }; },
    () => { const m = H.ent(9, 14), d = H.ent(1, 4); return { q: `Moyenne de ${m - d} ; ${m} ; ${m + d} ; ${m} ?`, rep: m, pourquoi: `Somme ${4 * m}, divisée par 4.` }; },
    () => { const pa = H.choix([0.2, 0.4, 0.5, 0.6]), pb = H.choix([0.1, 0.5, 0.3]); return { q: `P(A) = ${nb(pa)} et P_A(B) = ${nb(pb)}. P(A ∩ B) = ?`, rep: Math.round(pa * pb * 1000) / 1000, pourquoi: `${nb(pa)} × ${nb(pb)}.` }; },
    () => { const p = H.choix([0.15, 0.3, 0.45, 0.62, 0.08]); return { q: `P(A) = ${nb(p)}. P(Ā) = ?`, rep: Math.round((1 - p) * 100) / 100, pourquoi: `1 − ${nb(p)}.` }; },
    () => { const a = H.choix([20, 30, 40]), b = H.choix([5, 10]); return { q: `Dans un groupe, ${a} élèves font de la photo, dont ${b} en club. On choisit au hasard un élève qui fait de la photo. Probabilité qu'il soit en club ?`, rep: `${b}/${a}`, pourquoi: `On se restreint aux ${a} photographes : ${b}/${a}.` }; },
    () => { const g = H.choix([[10, 0.2, 2, 0.3], [5, 0.4, 1, 0.5], [20, 0.1, 4, 0.25]]); return { q: `Un jeu rapporte ${g[0]} € avec probabilité ${nb(g[1])}, ${g[2]} € avec probabilité ${nb(g[3])}, et 0 € sinon. Espérance du gain ?`, rep: g[0] * g[1] + g[2] * g[3], unite: '€', pourquoi: `${g[0]} × ${nb(g[1])} + ${g[2]} × ${nb(g[3])}.` }; }
  ];
  const tout = [...proportions, ...calcul, ...fonctions, ...statsProbas];

  window.MODULES['automatismes'] = {
    intro: 'L\'épreuve anticipée de mathématiques a lieu le **lundi 21 juin 2027, de 8 h à 10 h**, **sans calculatrice**. Sa première partie, sur 6 points, ne teste que des automatismes : des questions courtes qu\'on réussit vite si on s\'est entraîné. Ici, les séries sont tirées au hasard : refais-les autant que tu veux, il y en a toujours de nouvelles.',
    activites: [
      { id: 'epreuve', type: 'lecon', titre: 'L\'épreuve en clair',
        consigne: 'Savoir exactement ce qui t\'attend enlève déjà la moitié du stress.',
        blocs: [
          { titre: 'Le cadre', liste: ['Une épreuve écrite de **2 heures**, coefficient 2, à la fin de la première. Elle compte pour le bac.', 'Date : **lundi 21 juin 2027, 8 h – 10 h**.', 'La **calculatrice est interdite** pendant toute l\'épreuve. Les calculs sont donc prévus pour être faits à la main.', 'Le sujet de la voie technologique porte sur le programme commun : automatismes, analyse (suites, fonctions, dérivation), statistiques et probabilités, vocabulaire des ensembles et logique. Pas de géométrie STD2A ni de programmation dans ce sujet.'] },
          { titre: 'Partie 1 : les automatismes, sur 6 points', texte: 'Des questions à réponse courte, sans justification longue : calculs, pourcentages, lecture graphique, probabilités… Exactement ce que tu travailles dans ce module.' },
          { titre: 'Partie 2 : les exercices, sur 14 points', texte: 'Deux ou trois exercices indépendants, avec des questions qui s\'enchaînent. On y attend des raisonnements rédigés. La maîtrise de la langue compte pour 2 points sur 20 : rédige des phrases claires.' },
          { titre: 'Les familles d\'automatismes', liste: ['Proportions et pourcentages.', 'Évolutions et variations (coefficients multiplicateurs, évolutions successives et réciproques, indices).', 'Calcul numérique et algébrique (fractions, puissances, équations, signes, formules).', 'Fonctions et représentations (lecture graphique, droites).', 'Statistiques et probabilités (diagrammes, indicateurs, tableaux croisés, arbres).'] },
          { titre: 'Les automatismes, ça s\'entretient', texte: 'Le programme le dit lui-même : les automatismes se travaillent toute l\'année, par petites séries régulières. Dix minutes trois fois par semaine valent mieux que deux heures la veille.' }
        ] },
      { id: 'serie-pourcentages', type: 'serie', titre: 'Série : proportions et évolutions', n: 8, generateurs: proportions,
        consigne: 'Huit questions tirées au hasard. Ton meilleur temps sans faute est enregistré.' },
      { id: 'serie-calcul', type: 'serie', titre: 'Série : calcul numérique et algébrique', n: 8, generateurs: calcul,
        consigne: 'Fractions, puissances, équations, formules. Huit questions au hasard.' },
      { id: 'serie-fonctions', type: 'serie', titre: 'Série : fonctions et graphiques', n: 7, generateurs: fonctions,
        consigne: 'Lecture graphique et calculs sur les fonctions. Les courbes changent à chaque série.' },
      { id: 'serie-stats', type: 'serie', titre: 'Série : statistiques et probabilités', n: 6, generateurs: statsProbas,
        consigne: 'Médiane, moyenne, probabilités conditionnelles, espérance.' },
      { id: 'pieges', type: 'qcm', titre: 'Les dix pièges les plus fréquents',
        consigne: 'Ces erreurs coûtent des points chaque année. Repère-les une bonne fois.',
        questions: [
          { q: '(a + b)² = ?', choix: ['a² + b²', 'a² + 2ab + b²', '2a + 2b'], ok: 1 },
          { q: '−3² = ?', choix: ['9', '−9', '−6'], ok: 1 },
          { q: '+ 10 % puis − 10 % =', choix: ['0 %', '− 1 %', '+ 1 %'], ok: 1, pourquoi: '1,1 × 0,9 = 0,99.' },
          { q: '1/2 + 1/3 = ?', choix: ['2/5', '5/6', '1/6'], ok: 1 },
          { q: '−2x > 4 ⟺ ?', choix: ['x > −2', 'x < −2', 'x < 2'], ok: 1 },
          { q: 'x² = 16 ⟺ ?', choix: ['x = 4', 'x = 4 ou x = −4', 'x = 8'], ok: 1 },
          { q: 'Dérivée de x³ ?', choix: ['3x²', 'x²', '3x³'], ok: 0 },
          { q: 'P_A(B) et P_B(A) sont…', choix: ['toujours égales', 'en général différentes'], ok: 1 },
          { q: 'Pour lire une image sur un graphique, on part…', choix: ['de l\'axe horizontal', 'de l\'axe vertical'], ok: 0 },
          { q: '2,5 × 10³ = ?', choix: ['250', '2 500', '25 000'], ok: 1 }
        ] },
      { id: 'jour-j', type: 'fiche', titre: 'Le jour J, sans panique',
        consigne: 'À relire la veille. Tu peux l\'imprimer.',
        sections: [
          { titre: 'Les semaines avant', lignes: [['Chaque semaine', '3 séries d\'automatismes de 10 minutes'], ['Chaque mois', 'un bilan de module refait à froid'], ['En mai', 'des sujets complets en 2 heures, sans calculatrice']] },
          { titre: 'La veille', lignes: [['Matériel', 'stylos, crayon, gomme, règle, convocation, pièce d\'identité'], ['Pas de calculatrice', 'elle est interdite'], ['Sommeil', 'on dort, on ne révise pas jusqu\'à minuit']] },
          { titre: 'Pendant l\'épreuve', lignes: [['Partie 1', 'environ 30 min : on avance, on revient aux questions sautées'], ['Partie 2', 'lire chaque exercice en entier avant de commencer'], ['Bloqué ?', 'admettre le résultat et continuer la suite'], ['Fin', '5 minutes pour relire les calculs et les phrases']] },
          { titre: 'Si le stress monte', lignes: [['Respirer', 'le bouton « Respirer » en haut de l\'appli, à tester avant'], ['Écrire', 'noter ce qu\'on sait, même partiel : ça rapporte des points'], ['Se rappeler', 'les questions sont prévues pour être faites à la main']] }
        ] },
      { id: 'bilan', type: 'serie', titre: 'Bilan : série mixte façon épreuve', final: true, n: 12, generateurs: tout,
        consigne: 'Douze automatismes de toutes les familles, comme dans la première partie de l\'épreuve. 70 % pour valider. Une nouvelle série à chaque essai.' }
    ]
  };
})();
