/* Module — Probabilités : conditionnelles, indépendance, arbres, variable aléatoire, loi de Bernoulli. */
window.MODULES = window.MODULES || {};
(function () {
  const G = window.GRAPHE, nb = window.HASARD.nb;
  /* Arbre pondéré à deux niveaux. p : les six probabilités en texte, de haut en bas (A, Ā, puis B et B̄ après A, puis B et B̄ après Ā). */
  const arbre = (p, noms) => {
    const [A, nA, B, nB] = noms || ['A', 'Ā', 'B', 'B̄'];
    const l = (x1, y1, x2, y2, t, dy) => `<path class="t" d="M${x1} ${y1}L${x2} ${y2}"/><text class="gd c" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + dy}">${t}</text>`;
    return `<svg viewBox="0 0 340 220" class="graphe" role="img" aria-label="Arbre pondéré">
      ${l(20, 110, 130, 55, p[0], -8)}${l(20, 110, 130, 165, p[1], 18)}
      ${l(150, 55, 280, 25, p[2], -6)}${l(150, 55, 280, 85, p[3], 16)}${l(150, 165, 280, 135, p[4], -6)}${l(150, 165, 280, 195, p[5], 16)}
      <circle class="pt" cx="20" cy="110" r="4"/><text class="et c" x="140" y="60">${A}</text><text class="et c" x="140" y="170">${nA}</text>
      <text class="et" x="288" y="30">${B}</text><text class="et" x="288" y="90">${nB}</text><text class="et" x="288" y="140">${B}</text><text class="et" x="288" y="200">${nB}</text></svg>`;
  };
  const tableau = `<table class="croise"><thead><tr><th></th><th>Malade (M)</th><th>Non malade</th><th>Total</th></tr></thead>
    <tbody><tr><th>Test positif (T)</th><td>95</td><td>45</td><td>140</td></tr><tr><th>Test négatif</th><td>5</td><td>855</td><td>860</td></tr><tr><th>Total</th><td>100</td><td>900</td><td>1 000</td></tr></tbody></table>`;
  /* Simulation : 60 échantillons de taille n d'une loi de Bernoulli de paramètre p. */
  const simuler = (p, n) => {
    const fr = [];
    for (let k = 0; k < 60; k++) { let s = 0; for (let i = 0; i < n; i++) if (Math.random() < p) s++; fr.push(s / n); }
    const e = Math.sqrt(p * (1 - p) / n);
    const dedans = fr.filter(f => Math.abs(f - p) <= 2 * e).length;
    return { fr, e, dedans };
  };
  let derniere = null;

  window.MODULES['probas'] = {
    intro: 'Le hasard se calcule. En première, on apprend surtout à **conditionner** : la probabilité d\'un événement change quand on sait déjà quelque chose. C\'est ce qui permet de comprendre un test médical, un contrôle qualité en atelier ou une enquête.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Savoir quelque chose change tout',
        consigne: 'Lis, puis refais les calculs avec le tableau.',
        blocs: [
          { titre: 'Rappels', liste: ['0 ≤ P(A) ≤ 1.', 'P(Ā) = 1 − P(A).', 'En situation d\'équiprobabilité : P(A) = nombre de cas favorables ÷ nombre de cas possibles.', 'A ∩ B : « A et B ». A ∪ B : « A ou B ».'] },
          { titre: 'Probabilité conditionnelle', texte: 'P_A(B), c\'est la probabilité de B **sachant que A est réalisé**. On se restreint aux cas où A a lieu.',
            liste: ['Avec des effectifs : P_A(B) = Card(A ∩ B) ÷ Card(A).', 'Avec des probabilités : P_A(B) = P(A ∩ B) ÷ P(A).'], fig: tableau,
            exemple: 'On choisit une personne au hasard parmi 1 000.\nP(M ∩ T) = 95/1 000 = 0,095\nP_M(T) = 95/100 = 0,95 : la **sensibilité** du test.\nP_T(M) = 95/140 ≈ 0,68 : parmi les tests positifs, 32 % sont des **faux positifs** !' },
          { titre: 'Ne pas confondre', texte: 'P(A ∩ B), P_A(B) et P_B(A) sont trois nombres différents. Demande-toi toujours : « sur quel total je divise ? »', piege: 'P_M(T) = 0,95 ne veut pas dire qu\'un test positif est sûr à 95 % !' },
          { titre: 'Indépendance', texte: 'A et B sont indépendants si savoir que A est réalisé ne change rien à la probabilité de B : P_A(B) = P(B). Cela revient à **P(A ∩ B) = P(A) × P(B)**.', exemple: 'Deux lancers de dé : obtenir 6 au premier ne change rien au second.' },
          { titre: 'Arbre pondéré', texte: 'Sur chaque branche, la probabilité (conditionnelle) de l\'événement. Les branches issues d\'un même nœud ont une somme égale à 1. La probabilité d\'un chemin est le **produit** des probabilités rencontrées.', fig: arbre(['0,3', '0,7', '0,8', '0,2', '0,4', '0,6']),
            exemple: 'P(A ∩ B) = 0,3 × 0,8 = 0,24\nP(B) = 0,3 × 0,8 + 0,7 × 0,4 = 0,24 + 0,28 = 0,52 (on additionne les chemins qui mènent à B)' },
          { titre: 'Variable aléatoire et espérance', texte: 'Une variable aléatoire X associe un nombre à chaque issue (un gain, un nombre de succès…). Sa loi donne P(X = k) pour chaque valeur. Son **espérance** E(X) est la moyenne des valeurs pondérée par les probabilités : la valeur moyenne sur un grand nombre d\'essais.',
            exemple: 'Jeu : on gagne 10 € avec probabilité 0,1, 2 € avec probabilité 0,3, et 0 € sinon.\nE(X) = 10 × 0,1 + 2 × 0,3 + 0 × 0,6 = 1,6 €.' },
          { titre: 'Loi de Bernoulli', texte: 'Une épreuve à deux issues : succès (X = 1) avec probabilité p, échec (X = 0) avec probabilité 1 − p. Son espérance vaut **p**. Répéter n fois une épreuve de Bernoulli de façon indépendante, c\'est un **schéma de Bernoulli** : on le représente par un arbre.' }
        ] },
      { id: 'notations', type: 'association', titre: 'Traduire les notations',
        consigne: 'Une personne est choisie au hasard. M : « malade », T : « test positif ». Relie chaque notation à sa phrase.',
        paires: [['P(M ∩ T)', 'être malade et avoir un test positif'], ['P_M(T)', 'avoir un test positif, sachant qu\'on est malade'], ['P_T(M)', 'être malade, sachant que le test est positif'], ['P(M̄)', 'ne pas être malade'], ['P(M ∪ T)', 'être malade ou avoir un test positif']] },
      { id: 'tableau', type: 'calcul', titre: 'Calculer avec un tableau',
        consigne: 'Utilise le tableau. Donne des fractions (par exemple 95/140) ou des décimaux.',
        questions: [
          { q: 'P(M) ?', fig: tableau, rep: 0.1, pourquoi: '100 ÷ 1 000.' },
          { q: 'P(M ∩ T) ?', fig: tableau, rep: 0.095, pourquoi: '95 ÷ 1 000.' },
          { q: 'P_M(T), la sensibilité du test ?', fig: tableau, rep: 0.95, pourquoi: 'Parmi les 100 malades, 95 ont un test positif.' },
          { q: 'P_T(M) ? (donne une fraction)', fig: tableau, rep: '95/140', pourquoi: 'Parmi les 140 tests positifs, 95 sont des malades.' },
          { q: 'Spécificité : probabilité d\'un test négatif sachant qu\'on n\'est pas malade ?', fig: tableau, rep: 0.95, pourquoi: '855 ÷ 900 = 0,95.' }
        ] },
      { id: 'arbre', type: 'calcul', titre: 'Calculer avec un arbre',
        consigne: 'Dans un atelier, 30 % des pièces viennent de la machine A, les autres de la machine B. 10 % des pièces de A sont défectueuses (D), et 5 % de celles de B.',
        questions: [
          { q: 'Complète : P_A(D̄) = ?', fig: arbre(['0,3', '0,7', '0,1', '?', '0,05', '0,95'], ['A', 'B', 'D', 'D̄']), rep: 0.9, pourquoi: 'Les branches issues de A ont une somme de 1 : 1 − 0,1.' },
          { q: 'P(A ∩ D) = ?', fig: arbre(['0,3', '0,7', '0,1', '0,9', '0,05', '0,95'], ['A', 'B', 'D', 'D̄']), rep: 0.03, pourquoi: '0,3 × 0,1.' },
          { q: 'P(B ∩ D) = ?', fig: arbre(['0,3', '0,7', '0,1', '0,9', '0,05', '0,95'], ['A', 'B', 'D', 'D̄']), rep: 0.035, pourquoi: '0,7 × 0,05.' },
          { q: 'P(D), probabilité qu\'une pièce soit défectueuse ?', fig: arbre(['0,3', '0,7', '0,1', '0,9', '0,05', '0,95'], ['A', 'B', 'D', 'D̄']), rep: 0.065, pourquoi: '0,03 + 0,035 : on additionne les deux chemins qui mènent à D.' }
        ] },
      { id: 'simulation', type: 'explore', titre: 'Le hasard fluctue… de moins en moins',
        consigne: 'Chaque point est la fréquence de succès dans un échantillon de taille n, pour une loi de Bernoulli de paramètre p. Augmente n et regarde les points se resserrer autour de p.',
        curseurs: [{ nom: 'p', label: 'Probabilité de succès p', min: 0.1, max: 0.9, pas: 0.05, val: 0.5 }, { nom: 'n', label: 'Taille de l\'échantillon n', min: 10, max: 1000, pas: 10, val: 20 }],
        dessin: v => {
          derniere = simuler(v.p, v.n);
          return G({ xmin: 0, xmax: 61, ymin: 0, ymax: 1, w: 340, h: 260, pasX: 10, pasY: 0.1, etiqY: 0.2, etiqX: 20, nomX: 'échantillon', nomY: 'fréquence', titre: '60 échantillons simulés' },
            r => r.droite(0, v.p, 'b') + r.droite(0, Math.min(1, v.p + 2 * derniere.e), 'fin') + r.droite(0, Math.max(0, v.p - 2 * derniere.e), 'fin') + derniere.fr.map((f, i) => r.pt(i + 1, f, '', 'e')).join(''));
        },
        legende: v => `Les traits fins sont à p ± 2σ, avec σ = √(p(1 − p)/n) ≈ ${nb(Math.round(derniere.e * 1000) / 1000)}. Ici, ${derniere.dedans} échantillons sur 60 sont entre les deux traits (on en attend environ 95 %).`,
        defis: [
          { consigne: 'Mets n à 1 000 : les fréquences sont-elles plus proches de p ?', test: v => v.n >= 1000, bravo: 'Oui : l\'écart typique est de l\'ordre de 1/√n. Avec n = 1 000, il est environ 7 fois plus petit qu\'avec n = 20.' },
          { consigne: 'Simule un lancer de pièce équilibrée (p = 0,5) avec n = 100.', test: v => Math.abs(v.p - 0.5) < 0.01 && v.n === 100, bravo: 'Les fréquences tournent autour de 0,5, presque toutes entre 0,4 et 0,6.' }
        ] },
      { id: 'raisonner', type: 'qcm', titre: 'Indépendance, Bernoulli, espérance',
        consigne: 'Raisonne avant de calculer.',
        questions: [
          { q: 'P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. A et B sont-ils indépendants ?', choix: ['Oui', 'Non'], ok: 0, pourquoi: '0,5 × 0,4 = 0,2 = P(A ∩ B).' },
          { q: 'On lance deux fois une pièce équilibrée. Probabilité d\'obtenir deux fois pile ?', choix: ['0,5', '0,25', '1', '0,75'], ok: 1, pourquoi: 'Lancers indépendants : 0,5 × 0,5.' },
          { q: 'Un tireur atteint la cible avec probabilité 0,8. Il tire 3 fois (tirs indépendants). Probabilité de rater les 3 fois ?', choix: ['0,2', '0,6', '0,008', '0,512'], ok: 2, pourquoi: '0,2 × 0,2 × 0,2 = 0,008.' },
          { q: 'Même tireur, 3 tirs. Probabilité de réussir au moins une fois ?', choix: ['0,992', '0,8', '0,512', '0,6'], ok: 0, pourquoi: 'Contraire de « rater les 3 fois » : 1 − 0,008.' },
          { q: 'X suit une loi de Bernoulli de paramètre 0,3. E(X) = ?', choix: ['0,7', '0,3', '1', '0,5'], ok: 1 },
          { q: 'Loi de X : P(X = 0) = 0,5 ; P(X = 4) = 0,25 ; P(X = 8) = 0,25. E(X) = ?', choix: ['4', '3', '12', '2'], ok: 1, pourquoi: '0 × 0,5 + 4 × 0,25 + 8 × 0,25 = 1 + 2 = 3.' },
          { q: 'Même loi. P(X ≤ 4) = ?', choix: ['0,25', '0,5', '0,75', '1'], ok: 2, pourquoi: 'P(X = 0) + P(X = 4) = 0,75.' }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'P(A) = 0,35. P(Ā) = ?', choix: ['0,35', '0,65', '0,75', '1,35'], ok: 1 },
          { q: '200 élèves, 80 font du volley, dont 20 en compétition. Sachant qu\'un élève fait du volley, proba qu\'il soit en compétition ?', choix: ['20/200', '20/80', '80/200', '60/80'], ok: 1 },
          { q: 'Sur un arbre, la somme des probabilités des branches issues d\'un même nœud vaut…', choix: ['0', '1', '100', 'ça dépend'], ok: 1 },
          { q: 'Probabilité d\'un chemin dans un arbre ?', choix: ['la somme des branches', 'le produit des branches', 'la plus grande branche'], ok: 1 },
          { q: 'P(A) = 0,6 et P_A(B) = 0,5. P(A ∩ B) = ?', choix: ['1,1', '0,3', '0,1', '0,83'], ok: 1, pourquoi: '0,6 × 0,5.' },
          { q: 'A et B indépendants, P(A) = 0,2, P(B) = 0,5. P(A ∩ B) = ?', choix: ['0,7', '0,1', '0,4', '0,25'], ok: 1 },
          { q: 'Un jeu rapporte 5 € avec probabilité 0,2 et 0 € sinon. Espérance du gain ?', choix: ['5 €', '1 €', '0,2 €', '4 €'], ok: 1 },
          { q: 'Quand la taille n de l\'échantillon augmente, la fréquence observée…', choix: ['s\'éloigne de p', 'fluctue de moins en moins autour de p', 'vaut exactement p'], ok: 1 }
        ] }
    ]
  };
})();
