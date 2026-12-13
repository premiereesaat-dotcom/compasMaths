/* Module — Proportions et pourcentages : la partie des automatismes la plus fréquente. */
window.MODULES = window.MODULES || {};
(function () {
  const H = window.HASARD;
  const nb = H.nb;
  /* Deux barres : avant et après une évolution de t %. */
  const barres = t => {
    const cm = 1 + t / 100, L = 150 * cm;
    return `<svg viewBox="0 0 340 150" class="graphe" role="img" aria-label="Valeur de départ 100, valeur d'arrivée ${nb(100 * cm)}">
      <rect class="t plein" x="20" y="24" width="150" height="34"/><text class="et" x="20" y="18">Avant : 100</text>
      <rect class="t plein ${t >= 0 ? 's' : 'b'}" x="20" y="94" width="${Math.max(1, L)}" height="34"/><text class="et" x="20" y="88">Après : ${nb(100 * cm)}</text>
      <path class="t" d="M170 18v120" stroke-dasharray="4 4"/></svg>`;
  };

  window.MODULES['pourcentages'] = {
    intro: 'Soldes, hausses de prix, taux de remplissage d\'une palette, part d\'un budget de projet… Les pourcentages sont partout, et ils font à eux seuls une bonne partie des automatismes de l\'épreuve. Le secret tient en un mot : **coefficient multiplicateur**.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Le coefficient multiplicateur',
        consigne: 'Lis, puis refais les exemples sur ton brouillon.',
        blocs: [
          { titre: 'Une proportion', texte: 'La proportion d\'une partie dans un tout, c\'est **partie ÷ tout**. Elle s\'écrit en fraction, en décimal ou en pourcentage.',
            exemple: '9 filles dans une classe de 36 : 9/36 = 1/4 = 0,25 = 25 %' },
          { titre: 'Proportion d\'une proportion', texte: 'On multiplie les proportions.', exemple: '40 % des élèves font du dessin, et parmi eux 25 % font de la gravure.\n0,40 × 0,25 = 0,10 : 10 % des élèves font de la gravure.' },
          { titre: 'Augmenter ou baisser de t %', texte: 'Augmenter de t %, c\'est multiplier par **1 + t/100**. Baisser de t %, c\'est multiplier par **1 − t/100**. Ce nombre s\'appelle le coefficient multiplicateur (CM).',
            liste: ['+ 5 % : × 1,05', '+ 30 % : × 1,3', '− 20 % : × 0,8', '− 3 % : × 0,97', '+ 100 % : × 2 (on double)'], fig: barres(30) },
          { titre: 'Les trois calculs à savoir faire', liste: ['Valeur finale = valeur initiale × CM.', 'Valeur initiale = valeur finale ÷ CM.', 'Taux d\'évolution = (finale − initiale) ÷ initiale. On l\'écrit en %.'],
            exemple: 'Un prix passe de 40 € à 50 € : (50 − 40) ÷ 40 = 0,25, soit + 25 %.' },
          { titre: 'Évolutions successives', texte: 'On **multiplie** les coefficients, on n\'additionne pas les taux.', exemple: '+ 20 % puis − 20 % : 1,2 × 0,8 = 0,96, soit − 4 % au total (et pas 0 %).' },
          { titre: 'Évolution réciproque', texte: 'Pour revenir à la valeur de départ, on multiplie par **1 ÷ CM**.', exemple: 'Après une hausse de 25 % (× 1,25), il faut × 1/1,25 = × 0,8, soit une baisse de 20 %.' },
          { titre: 'Indice base 100', texte: 'On donne la valeur 100 à l\'année de référence. Indice = 100 × valeur ÷ valeur de référence.', exemple: 'Indice 112 en 2026 (base 100 en 2020) : + 12 % depuis 2020.' }
        ] },
      { id: 'explorer', type: 'explore', titre: 'Le curseur des soldes',
        consigne: 'Fais glisser le curseur et regarde le coefficient multiplicateur changer. Relève les défis.',
        curseurs: [{ nom: 't', label: 'Évolution en %', min: -80, max: 100, pas: 5, val: 0 }],
        dessin: v => barres(v.t),
        legende: v => `${v.t >= 0 ? 'Hausse' : 'Baisse'} de ${Math.abs(v.t)} % : on multiplie par **${nb(1 + v.t / 100)}**.`,
        defis: [
          { consigne: 'Trouve l\'évolution qui correspond à × 0,7.', test: v => v.t === -30, bravo: '− 30 % : 1 − 0,30 = 0,7.' },
          { consigne: 'Trouve l\'évolution qui double la valeur.', test: v => v.t === 100, bravo: '+ 100 % : × 2.' },
          { consigne: 'Trouve l\'évolution qui divise la valeur par 2.', test: v => v.t === -50, bravo: '− 50 % : × 0,5.' },
          { consigne: 'Trouve l\'évolution qui correspond à × 1,45.', test: v => v.t === 45, bravo: '+ 45 %.' }
        ] },
      { id: 'cm', type: 'association', titre: 'Taux et coefficients',
        consigne: 'Relie chaque évolution à son coefficient multiplicateur.',
        paires: [['Hausse de 5 %', '× 1,05'], ['Baisse de 5 %', '× 0,95'], ['Hausse de 50 %', '× 1,5'], ['Baisse de 50 %', '× 0,5'], ['Hausse de 120 %', '× 2,2'], ['Baisse de 12 %', '× 0,88'], ['Hausse de 0,5 %', '× 1,005']] },
      { id: 'calculs', type: 'calcul', titre: 'Les calculs de base',
        consigne: 'Sans calculatrice. Tape un nombre (le symbole % est facultatif).',
        questions: [
          { q: '15 élèves sur 25 ont validé le module. Quelle proportion, en % ?', rep: 60, unite: '%', pourquoi: '15/25 = 60/100.' },
          { q: 'Un carnet de croquis coûte 12 €. Il augmente de 25 %. Nouveau prix ?', rep: 15, unite: '€', pourquoi: '12 × 1,25 = 15. Ou : 25 % de 12, c\'est 3.' },
          { q: 'Une tablette graphique à 300 € est soldée à − 30 %. Prix soldé ?', rep: 210, unite: '€', pourquoi: '300 × 0,7 = 210.' },
          { q: 'Après une hausse de 10 %, un prix vaut 55 €. Prix de départ ?', rep: 50, unite: '€', pourquoi: '55 ÷ 1,1 = 50.' },
          { q: 'Un loyer passe de 500 € à 520 €. Taux d\'évolution en % ?', rep: 4, unite: '%', pourquoi: '(520 − 500) ÷ 500 = 20 ÷ 500 = 0,04.' },
          { q: '60 % des visiteurs d\'une expo ont moins de 25 ans, et la moitié d\'entre eux sont des lycéens. Quelle proportion de lycéens parmi tous les visiteurs, en % ?', rep: 30, unite: '%', pourquoi: '0,6 × 0,5 = 0,3.' },
          { q: 'Hausse de 10 % puis nouvelle hausse de 10 %. Taux global en % ?', rep: 21, unite: '%', pourquoi: '1,1 × 1,1 = 1,21, soit + 21 %.' }
        ] },
      { id: 'pieges', type: 'qcm', titre: 'Les pièges classiques',
        consigne: 'Ces questions tombent souvent. Lis bien les explications.',
        questions: [
          { q: 'Un prix baisse de 50 %, puis augmente de 50 %. Au total…', choix: ['il revient au prix de départ', 'il baisse de 25 %', 'il augmente de 25 %', 'il baisse de 50 %'], ok: 1, pourquoi: '0,5 × 1,5 = 0,75 : − 25 %.' },
          { q: 'Pour annuler une baisse de 20 %, il faut une hausse de…', choix: ['20 %', '25 %', '80 %', '120 %'], ok: 1, pourquoi: '1 ÷ 0,8 = 1,25 : + 25 %.' },
          { q: 'L\'indice des prix passe de 100 (en 2020) à 118 (en 2026). Les prix ont…', choix: ['augmenté de 118 %', 'augmenté de 18 %', 'été multipliés par 18', 'augmenté de 1,18 %'], ok: 1, pourquoi: '118/100 = 1,18 : + 18 %.' },
          { q: 'Une valeur vaut 80 en 2024 (indice 100). En 2026, elle vaut 92. Indice en 2026 ?', choix: ['92', '112', '115', '120'], ok: 2, pourquoi: '100 × 92 ÷ 80 = 115.' },
          { q: 'Trois hausses successives de 10 % font…', choix: ['+ 30 %', '+ 33,1 %', '+ 31 %', '+ 3 %'], ok: 1, pourquoi: '1,1³ = 1,331.' },
          { q: '« Multiplier par 0,97 », c\'est…', choix: ['baisser de 97 %', 'baisser de 3 %', 'baisser de 0,03 %', 'augmenter de 97 %'], ok: 1, pourquoi: '0,97 = 1 − 0,03.' }
        ] },
      { id: 'serie', type: 'serie', titre: 'Série express (au hasard)', n: 10,
        consigne: 'Dix calculs tirés au hasard. Une nouvelle série à chaque fois.',
        generateurs: [
          () => { const t = H.choix([2, 3, 5, 8, 10, 12, 15, 20, 25, 40, 60]), s = H.choix([1, -1]); return { q: `${s > 0 ? 'Augmenter' : 'Baisser'} de ${t} %, c'est multiplier par… ?`, rep: 1 + s * t / 100, pourquoi: `1 ${s > 0 ? '+' : '−'} ${nb(t / 100)}.` }; },
          () => { const p = H.choix([10, 20, 25, 50, 75]), v = H.choix([20, 40, 60, 80, 120, 200]); return { q: `Combien font ${p} % de ${v} ?`, rep: p * v / 100, pourquoi: `${nb(p / 100)} × ${v}.` }; },
          () => { const v = H.choix([20, 40, 50, 80, 200]), t = H.choix([10, 20, 25, 50]); return { q: `${v} € augmenté de ${t} % = ? €`, rep: v * (1 + t / 100), unite: '€', pourquoi: `${v} × ${nb(1 + t / 100)}.` }; },
          () => { const v = H.choix([20, 40, 50, 80, 200]), t = H.choix([10, 20, 25, 50]); return { q: `${v} € baissé de ${t} % = ? €`, rep: v * (1 - t / 100), unite: '€', pourquoi: `${v} × ${nb(1 - t / 100)}.` }; },
          () => { const a = H.choix([20, 40, 50, 80, 200]), t = H.choix([5, 10, 20, 25, 50]); return { q: `Une valeur passe de ${a} à ${nb(a * (1 + t / 100))}. Taux d'évolution en % ?`, rep: t, unite: '%', pourquoi: `(${nb(a * (1 + t / 100))} − ${a}) ÷ ${a} = ${nb(t / 100)}.` }; },
          () => { const n = H.choix([3, 6, 9, 12]), d = H.choix([12, 15, 20, 24, 30, 60].filter(x => x > n)); return { q: `${n} sur ${d}, c'est quelle proportion en % ?`, rep: 100 * n / d, unite: '%', tol: 0.05, pourquoi: `${n} ÷ ${d} = ${nb(Math.round(n / d * 1000) / 1000)}.` }; }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Dix questions mélangées, sans calculatrice. 70 % pour valider.',
        questions: [
          { q: 'Augmenter de 15 %, c\'est multiplier par…', choix: ['0,15', '1,15', '15', '0,85'], ok: 1 },
          { q: 'Baisser de 40 %, c\'est multiplier par…', choix: ['0,4', '1,4', '0,6', '0,96'], ok: 2 },
          { q: '20 % de 35 = ?', choix: ['5', '7', '15', '28'], ok: 1, pourquoi: '35 ÷ 5 = 7.' },
          { q: 'Un prix de 80 € baisse de 25 %. Nouveau prix ?', choix: ['55 €', '60 €', '64 €', '100 €'], ok: 1, pourquoi: '80 × 0,75 = 60.' },
          { q: 'Après une baisse de 50 %, un prix vaut 30 €. Prix de départ ?', choix: ['15 €', '45 €', '60 €', '80 €'], ok: 2, pourquoi: '30 ÷ 0,5 = 60.' },
          { q: 'De 200 à 260, le taux d\'évolution est…', choix: ['+ 6 %', '+ 30 %', '+ 60 %', '+ 23 %'], ok: 1, pourquoi: '60 ÷ 200 = 0,3.' },
          { q: '+ 50 % puis − 20 % donnent au total…', choix: ['+ 30 %', '+ 20 %', '+ 25 %', '− 10 %'], ok: 1, pourquoi: '1,5 × 0,8 = 1,2.' },
          { q: 'La réciproque d\'une hausse de 100 % est une baisse de…', choix: ['100 %', '50 %', '200 %', '25 %'], ok: 1, pourquoi: '1 ÷ 2 = 0,5.' },
          { q: 'Indice 95 (base 100 en 2020). Depuis 2020, la valeur a…', choix: ['baissé de 95 %', 'baissé de 5 %', 'augmenté de 95 %', 'baissé de 0,95 %'], ok: 1 },
          { q: '30 % des 1res STD2A suivent un atelier, et 50 % d\'entre eux font de la céramique. Part des céramistes ?', choix: ['80 %', '15 %', '20 %', '35 %'], ok: 1, pourquoi: '0,3 × 0,5 = 0,15.' }
        ] }
    ]
  };
})();
