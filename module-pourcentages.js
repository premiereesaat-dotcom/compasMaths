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

  /* ---------- Calculs guidés pas à pas (même méthode que les bases) ---------- */
  const PAS = (d, palier) => window.COMPAS.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.COMPAS.reprendre(exo, tirer, window.COMPAS.palierDe(k, 6), k);
  const HZ = window.HASARD, nbz = HZ.nb, par = v => v < 0 ? `(${nbz(v)})` : nbz(v);
  const arr = v => Math.round(v * 1e6) / 1e6;
  const evo = t => t >= 0 ? `augmente de ${nbz(t)} %` : `baisse de ${nbz(-t)} %`;
  const cmTexte = t => `1 ${t >= 0 ? '+' : '−'} {${nbz(Math.abs(t))}|100}`;
  const pasCM = t => ({ q: `Le coefficient multiplicateur : ${cmTexte(t)} = ?`, rep: arr(1 + t / 100),
    fleche: t >= 0 ? `hausse de ${nbz(t)} % : on calcule 1 + ${nbz(t)}/100` : `baisse de ${nbz(-t)} % : on calcule 1 − ${nbz(-t)}/100`,
    ligne: `CM = [v:${nbz(1 + t / 100)}]`, aide: `${nbz(Math.abs(t))}/100 = ${nbz(Math.abs(t) / 100)}, et 1 ${t >= 0 ? '+' : '−'} ${nbz(Math.abs(t) / 100)} = ${nbz(1 + t / 100)}.` });
  function exoAppliquer(v, t, palier) {
    const cm = arr(1 + t / 100), f = arr(v * cm);
    return PAS({ q: `Un prix de ${nbz(v)} € ${evo(t)}. Quel est le nouveau prix ?`, depart: `Prix de départ : [b:${nbz(v)} €]`,
      pas: [pasCM(t),
        { q: `Nouveau prix : [b:${nbz(v)}] × [v:${nbz(cm)}] = ?`, rep: f, fleche: 'on multiplie le prix de départ par le CM', ligne: `[b:${nbz(v)}] × [v:${nbz(cm)}] = [r:${nbz(f)} €]` }],
      fin: { q: 'Nouveau prix (en €) :', rep: f, aide: `On multiplie par le coefficient : ${nbz(v)} × ${nbz(cm)} = ${nbz(f)}.` },
      bravo: `${nbz(v)} × ${nbz(cm)} = ${nbz(f)} €` }, palier);
  }
  function tirerAppliquer(k) {
    const prix = [20, 40, 50, 60, 80, 100, 120, 150, 200];
    if (k < 2) return [HZ.choix(prix), HZ.choix([10, 20, 50])];
    if (k < 4) return [HZ.choix(prix), -HZ.choix([10, 20, 25, 30, 50])];
    return [HZ.choix([40, 60, 80, 120, 200]), HZ.choix([5, 15, 12, -5, -15, -40])];
  }
  function exoTaux(v0, t, palier) {
    const v1 = arr(v0 * (1 + t / 100)), d = arr(v1 - v0), q = arr(d / v0);
    return PAS({ q: `Une valeur passe de ${nbz(v0)} à ${nbz(v1)}. Quel est le taux d'évolution ?`, depart: `De [b:${nbz(v0)}] à [r:${nbz(v1)}]`,
      pas: [{ q: `L'écart : [r:${nbz(v1)}] − [b:${nbz(v0)}] = ?`, rep: d, fleche: 'on calcule l\'écart : arrivée − départ', ligne: `écart = [v:${nbz(d)}]`, aide: `Arrivée moins départ : ${nbz(v1)} − ${nbz(v0)}. Si ça baisse, l'écart est négatif.` },
        { q: `On divise par la valeur de départ : [v:${nbz(d)}] ÷ [b:${nbz(v0)}] = ?`, rep: q, fleche: 'on divise l\'écart par la valeur de départ', ligne: `${nbz(d)} ÷ ${nbz(v0)} = [v:${nbz(q)}]` },
        { q: `En pourcentage : ${nbz(q)} × 100 = ?`, rep: t, fleche: 'on multiplie par 100 pour l\'écrire en %', ligne: `taux = [r:${t > 0 ? '+' : ''}${nbz(t)} %]` }],
      fin: { q: 'Taux d\'évolution en % (avec − si c\'est une baisse) :', rep: t, aide: `(arrivée − départ) ÷ départ : (${nbz(v1)} − ${nbz(v0)}) ÷ ${nbz(v0)} = ${nbz(q)}, soit ${nbz(t)} %.` },
      bravo: `De ${nbz(v0)} à ${nbz(v1)} : ${t > 0 ? '+' : ''}${nbz(t)} %` }, palier);
  }
  function tirerTaux(k) {
    let v0, t;
    do {
      if (k < 2) { v0 = HZ.choix([20, 40, 50, 80, 100, 200]); t = HZ.choix([10, 20, 25, 50]); }
      else if (k < 4) { v0 = HZ.choix([20, 40, 50, 80, 100, 200]); t = -HZ.choix([10, 20, 25, 50]); }
      else { v0 = HZ.choix([40, 60, 80, 120, 150, 250]); t = HZ.choix([5, 15, 30, 60, -15, -30, -40]); }
    } while (!Number.isInteger(arr(v0 * (1 + t / 100))));
    return [v0, t];
  }
  function exoSucc(t1, t2, palier) {
    const c1 = arr(1 + t1 / 100), c2 = arr(1 + t2 / 100), c = arr(c1 * c2), t = arr((c - 1) * 100);
    return PAS({ q: `Un prix ${evo(t1)}, puis ${evo(t2)}. Quelle est l'évolution globale ?`, depart: `${t1 > 0 ? '+' : '−'} ${nbz(Math.abs(t1))} % puis ${t2 > 0 ? '+' : '−'} ${nbz(Math.abs(t2))} %`,
      pas: [Object.assign(pasCM(t1), { q: `1ʳᵉ évolution, le coefficient : ${cmTexte(t1)} = ?`, ligne: `CM₁ = [v:${nbz(c1)}]` }),
        Object.assign(pasCM(t2), { q: `2ᵉ évolution, le coefficient : ${cmTexte(t2)} = ?`, ligne: `CM₂ = [v:${nbz(c2)}]` }),
        { q: `Coefficient global : [v:${nbz(c1)}] × [v:${nbz(c2)}] = ?`, rep: c, fleche: 'on multiplie les coefficients (on n\'additionne pas les taux)', ligne: `CM global = [r:${nbz(c)}]` },
        { q: `Évolution globale en % : (${nbz(c)} − 1) × 100 = ?`, rep: t, fleche: 'on revient à un pourcentage : (CM − 1) × 100', ligne: `soit [r:${t > 0 ? '+' : ''}${nbz(t)} %]`, aide: `${nbz(c)} − 1 = ${nbz(arr(c - 1))}, puis × 100. Si c'est négatif, c'est une baisse.` }],
      fin: { q: 'Évolution globale en % (avec − si c\'est une baisse) :', rep: t, aide: `On multiplie les coefficients : ${nbz(c1)} × ${nbz(c2)} = ${nbz(c)}, soit ${nbz(t)} %.` },
      bravo: `${nbz(c1)} × ${nbz(c2)} = ${nbz(c)} : ${t > 0 ? '+' : ''}${nbz(t)} %${t1 === -t2 ? ' (et pas 0 % !)' : ''}` }, palier);
  }
  function tirerSucc(k) {
    if (k < 2) return HZ.choix([[10, 10], [20, 10], [50, 20], [10, 50], [20, 20]]);
    if (k < 4) return HZ.choix([[20, -20], [10, -10], [50, -50], [25, -20], [50, -20]]);
    return HZ.choix([[-10, -10], [30, -10], [-20, 5], [-50, 10], [40, -25], [-20, -20]]);
  }
  function exoInitial(v0, t, palier) {
    const cm = arr(1 + t / 100), v1 = arr(v0 * cm);
    return PAS({ q: `Après ${t >= 0 ? 'une hausse' : 'une baisse'} de ${nbz(Math.abs(t))} %, un prix vaut ${nbz(v1)} €. Quel était le prix avant ?`, depart: `Prix après : [r:${nbz(v1)} €]`,
      pas: [pasCM(t),
        { q: `Pour revenir en arrière, on divise : [r:${nbz(v1)}] ÷ [v:${nbz(cm)}] = ?`, rep: v0, fleche: 'pour remonter le temps, on divise par le CM', ligne: `[r:${nbz(v1)}] ÷ [v:${nbz(cm)}] = [b:${nbz(v0)} €]`, aide: `Vérifie : ${nbz(v0)} × ${nbz(cm)} = ${nbz(v1)}.` }],
      fin: { q: 'Prix de départ (en €) :', rep: v0, aide: `On divise par le coefficient : ${nbz(v1)} ÷ ${nbz(cm)} = ${nbz(v0)}.` },
      bravo: `${nbz(v1)} ÷ ${nbz(cm)} = ${nbz(v0)} € (vérifie : ${nbz(v0)} × ${nbz(cm)} = ${nbz(v1)})` }, palier);
  }
  function tirerInitial(k) {
    if (k < 2) return [HZ.choix([20, 40, 50, 80, 100, 200]), HZ.choix([10, 20, 25, 50])];
    if (k < 4) return [HZ.choix([20, 40, 60, 80, 100, 200]), -HZ.choix([20, 25, 50])];
    return [HZ.choix([40, 60, 80, 100, 120, 200]), HZ.choix([5, 15, 60, -10, -30])];
  }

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
      { id: 'g-appliquer', type: 'guide', titre: 'Pas à pas · Appliquer une hausse ou une baisse', n: 6,
        consigne: 'Le coefficient [v:en vert], le prix de départ [b:en bleu], le résultat [r:en rouge]. Puis tu refais tout seul.',
        fabrique: GUIDE6(exoAppliquer, tirerAppliquer) },
      { id: 'g-taux', type: 'guide', titre: 'Pas à pas · Le taux d\'évolution', n: 6,
        consigne: 'Écart, division, pourcentage : trois petits calculs. Une baisse donne un taux négatif.',
        fabrique: GUIDE6(exoTaux, tirerTaux) },
      { id: 'g-succ', type: 'guide', titre: 'Pas à pas · Deux évolutions de suite', n: 6,
        consigne: 'On multiplie les coefficients, on n\'additionne jamais les taux.',
        fabrique: GUIDE6(exoSucc, tirerSucc) },
      { id: 'g-initial', type: 'guide', titre: 'Pas à pas · Retrouver le prix de départ', n: 6,
        consigne: 'Pour revenir en arrière, on divise par le coefficient.',
        fabrique: GUIDE6(exoInitial, tirerInitial) },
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
