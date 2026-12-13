/* Module — Statistiques : lire des diagrammes, moyenne, médiane, quartiles, boîte à moustaches. */
window.MODULES = window.MODULES || {};
(function () {
  const H = window.HASARD, nb = H.nb;
  /* Diagramme en bâtons : valeurs (axe horizontal) et effectifs. */
  const batons = (vals, effs, titre, nomX) => {
    const w = 340, h = 220, m = 34, n = vals.length, max = Math.max(...effs);
    const pas = (w - 2 * m) / n, ech = (h - 2 * m) / (Math.ceil(max / 2) * 2);
    let s = '';
    for (let k = 0; k <= Math.ceil(max / 2) * 2; k += 2) s += `<path class="gr" d="M${m} ${h - m - k * ech}H${w - m}"/><text class="gd g" x="${m - 6}" y="${h - m - k * ech + 4}">${k}</text>`;
    vals.forEach((v, i) => {
      const x = m + pas * i + pas / 2;
      s += `<rect class="t plein ${i % 2 ? '' : 's'}" x="${x - pas * 0.3}" y="${h - m - effs[i] * ech}" width="${pas * 0.6}" height="${effs[i] * ech}"/><text class="gd c" x="${x}" y="${h - m + 16}">${v}</text>`;
    });
    s += `<path class="axe" d="M${m} ${h - m}H${w - m + 6}M${m} ${h - m}V${m - 10}"/><text class="gd" x="${m + 4}" y="${m - 14}">effectif</text><text class="gd g" x="${w - 4}" y="${h - 4}">${nomX || ''}</text>`;
    return `<svg viewBox="0 0 ${w} ${h}" class="graphe" role="img" aria-label="${titre}">${s}</svg>`;
  };
  /* Boîte à moustaches : [min, Q1, médiane, Q3, max] sur une graduation. */
  const boite = (q, a, b, pasG, titre) => {
    const w = 340, h = 130, m = 24, X = x => m + (x - a) * (w - 2 * m) / (b - a);
    let s = `<path class="axe" d="M${m} 100H${w - m}"/>`;
    for (let x = a; x <= b + 1e-9; x += pasG) s += `<path class="axe" d="M${X(x)} 96v8"/><text class="gd c" x="${X(x)}" y="120">${nb(x)}</text>`;
    s += `<path class="t" d="M${X(q[0])} 50H${X(q[1])}M${X(q[3])} 50H${X(q[4])}M${X(q[0])} 40v20M${X(q[4])} 40v20"/>`;
    s += `<rect class="t plein s" x="${X(q[1])}" y="30" width="${X(q[3]) - X(q[1])}" height="40"/><path class="t b" d="M${X(q[2])} 30v40" stroke-width="3"/>`;
    return `<svg viewBox="0 0 ${w} ${h}" class="graphe" role="img" aria-label="${titre}">${s}</svg>`;
  };
  /* Diagramme circulaire : parts en %. */
  const camembert = (parts, noms) => {
    let a0 = -Math.PI / 2, s = '';
    const cx = 110, cy = 100, r = 80, cls = ['s', '', 'b', 's'];
    parts.forEach((p, i) => {
      const a1 = a0 + p / 100 * 2 * Math.PI, g = p > 50 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      s += `<path class="t plein ${cls[i]}" d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${g} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}z"/>`;
      s += `<rect class="t plein ${cls[i]}" x="210" y="${30 + i * 32}" width="18" height="18"/><text class="et" x="236" y="${44 + i * 32}">${noms[i]}</text>`;
      a0 = a1;
    });
    return `<svg viewBox="0 0 340 200" class="graphe" role="img" aria-label="Diagramme circulaire">${s}</svg>`;
  };
  const notes = batons([8, 10, 12, 14, 16], [2, 5, 7, 4, 2], 'Notes d\'un devoir', 'note');

  window.MODULES['statistiques'] = {
    intro: 'Résumer une série de données en quelques nombres et la montrer en un dessin clair : c\'est le travail du statisticien… et un peu celui du designer graphique. On révise la lecture des diagrammes et les indicateurs : **moyenne**, **médiane**, **quartiles**.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Les indicateurs',
        consigne: 'Lis, puis vérifie les exemples sur le diagramme.',
        blocs: [
          { titre: 'Effectif et fréquence', texte: 'L\'effectif d\'une valeur, c\'est le nombre de fois où elle apparaît. Sa fréquence, c\'est effectif ÷ effectif total.', fig: notes,
            exemple: '20 élèves. La note 12 a pour effectif 7 et pour fréquence 7/20 = 0,35 = 35 %.' },
          { titre: 'La moyenne', texte: 'Somme de toutes les valeurs ÷ nombre de valeurs. Avec des effectifs : on multiplie chaque valeur par son effectif, on additionne, on divise par l\'effectif total.',
            exemple: '(8×2 + 10×5 + 12×7 + 14×4 + 16×2) ÷ 20 = 238 ÷ 20 = 11,9' },
          { titre: 'La médiane', texte: 'La valeur du milieu quand la série est rangée dans l\'ordre croissant : la moitié des valeurs est en dessous, la moitié au-dessus.',
            liste: ['Effectif impair, par exemple 7 valeurs : la médiane est la 4ᵉ.', 'Effectif pair, par exemple 20 valeurs : on prend la moyenne de la 10ᵉ et de la 11ᵉ.'], exemple: 'Sur le diagramme : 10ᵉ et 11ᵉ notes valent 12, médiane = 12.' },
          { titre: 'Quartiles et boîte à moustaches', liste: ['Q1 : la plus petite valeur telle qu\'au moins 25 % des valeurs lui sont inférieures ou égales.', 'Q3 : pareil avec 75 %.', 'Écart interquartile Q3 − Q1 : la largeur de la « boîte », où se trouve la moitié centrale des valeurs.', 'Étendue : max − min.'],
            fig: boite([8, 10, 12, 14, 16], 6, 18, 2, 'Boîte à moustaches des notes'), exemple: '20 × 0,25 = 5 : Q1 est la 5ᵉ valeur, 10. 20 × 0,75 = 15 : Q3 est la 15ᵉ valeur, 14.' },
          { titre: 'Moyenne ou médiane ?', texte: 'La moyenne est sensible aux valeurs extrêmes, la médiane non.', exemple: 'Salaires 1 800, 1 900, 2 000, 2 100 et 12 000 € : moyenne 3 960 €, médiane 2 000 €. La médiane décrit mieux le salaire « typique ».' }
        ] },
      { id: 'graphes', type: 'association', titre: 'Chaque diagramme son usage',
        consigne: 'Relie chaque type de graphique à ce qu\'il montre le mieux.',
        paires: [['Diagramme en bâtons', 'Les effectifs de valeurs isolées (notes, nombre d\'enfants…)'], ['Histogramme', 'Des données rangées en classes, comme [150 ; 160[ cm'], ['Diagramme circulaire', 'Les parts d\'un tout (100 % = le disque entier)'], ['Boîte à moustaches', 'Min, quartiles, médiane et max, pour comparer deux séries'], ['Courbe', 'Une évolution dans le temps']] },
      { id: 'lire', type: 'qcm', titre: 'Lire des diagrammes',
        consigne: 'Toutes les réponses se trouvent dans les figures.',
        questions: [
          { q: 'Combien d\'élèves ont eu 14 ou plus ?', fig: notes, choix: ['4', '6', '2', '13'], ok: 1, pourquoi: '4 élèves ont 14 et 2 ont 16.' },
          { q: 'Quelle part des élèves a eu moins de 12 ?', fig: notes, choix: ['7 %', '35 %', '70 %', '25 %'], ok: 1, pourquoi: '2 + 5 = 7 élèves sur 20, soit 35 %.' },
          { q: 'Dans ce sondage sur le logiciel préféré, quelle est la part de « Dessin vectoriel » ?', fig: camembert([50, 25, 15, 10], ['Dessin vectoriel', 'Retouche photo', 'Mise en page', 'Modélisation 3D']), choix: ['25 %', '50 %', '75 %', 'impossible à savoir'], ok: 1, pourquoi: 'C\'est la moitié du disque.' },
          { q: 'Même sondage : 40 élèves ont répondu. Combien préfèrent la retouche photo ?', fig: camembert([50, 25, 15, 10], ['Dessin vectoriel', 'Retouche photo', 'Mise en page', 'Modélisation 3D']), choix: ['25', '10', '4', '15'], ok: 1, pourquoi: 'Un quart du disque : 40 ÷ 4 = 10.' },
          { q: 'D\'après cette boîte à moustaches des temps de trajet (en minutes), la médiane vaut…', fig: boite([5, 15, 20, 35, 60], 0, 60, 10, 'Boîte à moustaches des temps de trajet'), choix: ['15', '20', '35', '32,5'], ok: 1, pourquoi: 'C\'est le trait au milieu de la boîte.' },
          { q: 'Même boîte : l\'écart interquartile vaut…', fig: boite([5, 15, 20, 35, 60], 0, 60, 10, 'Boîte à moustaches des temps de trajet'), choix: ['55', '20', '15', '35'], ok: 1, pourquoi: 'Q3 − Q1 = 35 − 15 = 20.' },
          { q: 'Même boîte : quelle affirmation est vraie ?', fig: boite([5, 15, 20, 35, 60], 0, 60, 10, 'Boîte à moustaches des temps de trajet'), choix: ['La moitié des élèves met au moins 20 minutes', 'Un quart des élèves met plus de 15 minutes', 'Tous les élèves mettent moins de 35 minutes', 'La moyenne vaut 20 minutes'], ok: 0, pourquoi: 'La médiane partage la série en deux moitiés. Une boîte ne donne pas la moyenne.' }
        ] },
      { id: 'calculs', type: 'calcul', titre: 'À toi de calculer',
        consigne: 'Sans calculatrice. Pense à ranger les valeurs dans l\'ordre pour la médiane.',
        questions: [
          { q: 'Moyenne de 12 ; 8 ; 15 ; 9 ; 11 ?', rep: 11, pourquoi: 'Somme 55, divisée par 5.' },
          { q: 'Médiane de 12 ; 8 ; 15 ; 9 ; 11 ?', rep: 11, pourquoi: 'Dans l\'ordre : 8 ; 9 ; 11 ; 12 ; 15. La 3ᵉ valeur est 11.' },
          { q: 'Médiane de 3 ; 7 ; 4 ; 10 ; 6 ; 8 ?', rep: 6.5, pourquoi: 'Dans l\'ordre : 3 ; 4 ; 6 ; 7 ; 8 ; 10. Moyenne de la 3ᵉ et de la 4ᵉ : (6 + 7) ÷ 2.' },
          { q: 'Étendue de 3 ; 7 ; 4 ; 10 ; 6 ; 8 ?', rep: 7, pourquoi: '10 − 3.' },
          { q: 'Une élève a 12 de moyenne sur 3 devoirs. Quelle note doit-elle avoir au 4ᵉ pour avoir 13 de moyenne ?', rep: 16, pourquoi: 'Il faut un total de 4 × 13 = 52 points. Elle en a 3 × 12 = 36. 52 − 36 = 16.' },
          { q: 'Moyenne pondérée : 10 coefficient 1 et 16 coefficient 2 ?', rep: 14, pourquoi: '(10 × 1 + 16 × 2) ÷ 3 = 42 ÷ 3 = 14.' }
        ] },
      { id: 'tri', type: 'tri', titre: 'Sensible aux extrêmes ?',
        consigne: 'Range chaque phrase sous l\'indicateur qu\'elle décrit.',
        categories: ['Moyenne', 'Médiane', 'Écart interquartile'],
        items: [
          { t: 'Change beaucoup si on ajoute une valeur énorme', c: 0 },
          { t: 'Somme des valeurs ÷ effectif', c: 0 },
          { t: 'Partage la série en deux moitiés', c: 1 },
          { t: 'Ne bouge pas si le maximum double', c: 1 },
          { t: 'Q3 − Q1', c: 2 },
          { t: 'Mesure la dispersion de la moitié centrale', c: 2 }
        ] },
      { id: 'serie', type: 'serie', titre: 'Série express (au hasard)', n: 6,
        consigne: 'Six calculs tirés au hasard, différents à chaque fois.',
        generateurs: [
          () => { const m = H.ent(8, 14), d = [H.ent(1, 3), H.ent(1, 3)]; const v = [m - d[0], m + d[0], m - d[1], m + d[1], m]; return { q: `Moyenne de ${H.choix([v, v.slice().reverse()]).join(' ; ')} ?`, rep: m, pourquoi: `Somme ${5 * m}, divisée par 5.` }; },
          () => { const v = [H.ent(1, 5), H.ent(6, 9), H.ent(10, 13), H.ent(14, 16), H.ent(17, 20)]; const t = v.slice().sort(() => Math.random() - 0.5); return { q: `Médiane de ${t.join(' ; ')} ?`, rep: v[2], pourquoi: `Dans l'ordre : ${v.join(' ; ')}. La 3ᵉ valeur est la médiane.` }; },
          () => { const n = H.choix([4, 5, 8, 10]), tot = H.choix([20, 40, 50]); return { q: `${n} élèves sur ${tot} ont choisi l'option. Fréquence en % ?`, rep: 100 * n / tot, unite: '%', pourquoi: `${n} ÷ ${tot} = ${nb(n / tot)}.` }; }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Moyenne de 4 ; 6 ; 8 ; 14 ?', choix: ['7', '8', '6', '32'], ok: 1, pourquoi: '32 ÷ 4.' },
          { q: 'Médiane de 4 ; 6 ; 8 ; 14 ?', choix: ['7', '8', '6', '10'], ok: 0, pourquoi: '(6 + 8) ÷ 2.' },
          { q: 'Dans une série de 40 valeurs rangées, Q1 est…', choix: ['la 10ᵉ valeur', 'la 4ᵉ valeur', 'la 20ᵉ valeur', 'la 30ᵉ valeur'], ok: 0, pourquoi: '40 × 0,25 = 10.' },
          { q: 'Quel indicateur ne change pas si la plus grande valeur double ?', choix: ['la moyenne', 'l\'étendue', 'la médiane', 'aucun'], ok: 2 },
          { q: 'Lis la médiane des notes', fig: notes, choix: ['10', '11,9', '12', '14'], ok: 2 },
          { q: 'Lis le nombre d\'élèves', fig: notes, choix: ['5', '16', '20', '60'], ok: 2, pourquoi: '2 + 5 + 7 + 4 + 2 = 20.' },
          { q: 'Boîte : min 2, Q1 6, médiane 9, Q3 12, max 20. Écart interquartile ?', choix: ['18', '6', '3', '9'], ok: 1, pourquoi: '12 − 6.' },
          { q: 'Dans un diagramme circulaire, un quart de disque représente…', choix: ['4 %', '25 %', '40 %', '90 %'], ok: 1 }
        ] }
    ]
  };
})();
