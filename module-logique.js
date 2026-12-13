/* Module — Ensembles et logique : le vocabulaire transversal du programme de première. */
window.MODULES = window.MODULES || {};
(function () {
  /* Deux ensembles qui se chevauchent. zone : 'inter', 'union', 'A', 'nonA'. */
  const venn = zone => {
    let rempl = '';
    if (zone === 'inter') rempl = `<clipPath id="vA"><circle cx="150" cy="100" r="60"/></clipPath><circle class="plein s" cx="210" cy="100" r="60" clip-path="url(#vA)"/>`;
    if (zone === 'union') rempl = `<circle class="plein s" cx="150" cy="100" r="60"/><circle class="plein s" cx="210" cy="100" r="60"/>`;
    if (zone === 'A') rempl = `<circle class="plein s" cx="150" cy="100" r="60"/>`;
    if (zone === 'nonA') rempl = `<path class="plein s" fill-rule="evenodd" d="M40 20h280v160H40zM90 100a60 60 0 1 0 120 0a60 60 0 1 0-120 0z"/>`;
    return `<svg viewBox="0 0 360 200" class="graphe" role="img" aria-label="Diagramme de deux ensembles A et B">
      <rect class="t" x="40" y="20" width="280" height="160" rx="6"/>${rempl}
      <circle class="t" cx="150" cy="100" r="60"/><circle class="t e" cx="210" cy="100" r="60"/>
      <text class="et" x="100" y="54">A</text><text class="et" x="252" y="54">B</text><text class="gd" x="48" y="174">E</text></svg>`;
  };
  /* Un intervalle sur une droite graduée. */
  const intervalle = (a, b, fa, fb) => {
    const X = x => 30 + (x + 4) * 30;
    let s = '<path class="axe" d="M20 60H330"/>';
    for (let x = -4; x <= 6; x++) s += `<path class="axe" d="M${X(x)} 56v8"/><text class="gd c" x="${X(x)}" y="82">${String(x).replace('-', '−')}</text>`;
    const xa = a == null ? 20 : X(a), xb = b == null ? 330 : X(b);
    s += `<path class="t b" d="M${xa} 60H${xb}" stroke-width="5"/>`;
    if (a != null) s += `<path class="t b" d="M${X(a) + (fa ? -8 : 8)} 46L${X(a)} 46V74L${X(a) + (fa ? -8 : 8)} 74" stroke-width="3"/>`;
    if (b != null) s += `<path class="t b" d="M${X(b) + (fb ? 8 : -8)} 46L${X(b)} 46V74L${X(b) + (fb ? 8 : -8)} 74" stroke-width="3"/>`;
    return `<svg viewBox="0 0 350 100" class="graphe" role="img" aria-label="Intervalle sur une droite graduée">${s}</svg>`;
  };

  window.MODULES['logique'] = {
    intro: 'Pas un chapitre à part, mais une boîte à outils qui sert dans tous les exercices : savoir lire **∈, ∪, ∩**, utiliser un intervalle, distinguer « et » de « ou », trouver un **contre-exemple** ou une **réciproque**.',
    activites: [
      { id: 'memo', type: 'lecon', titre: 'Les symboles et les mots',
        consigne: 'Un symbole mathématique, c\'est juste une abréviation. Lis-les à voix haute.',
        blocs: [
          { titre: 'Appartenir et être inclus', liste: ['x ∈ A : « x appartient à A », x est un élément de A.', 'A ⊂ B : « A est inclus dans B », tous les éléments de A sont dans B.', '∅ : l\'ensemble vide, sans aucun élément.', 'Card(A) : le nombre d\'éléments de A (quand il est fini).'],
            exemple: '3 ∈ {1 ; 3 ; 5}   ·   {1 ; 3} ⊂ {1 ; 3 ; 5}   ·   Card({1 ; 3 ; 5}) = 3' },
          { titre: 'Intersection : « et »', texte: 'A ∩ B contient les éléments qui sont dans A **et** dans B.', fig: venn('inter') },
          { titre: 'Réunion : « ou »', texte: 'A ∪ B contient les éléments qui sont dans A **ou** dans B (ou dans les deux : en maths, « ou » n\'est pas exclusif).', fig: venn('union') },
          { titre: 'Complémentaire : « non »', texte: 'Ā (« A barre ») contient les éléments de E qui ne sont **pas** dans A.', fig: venn('nonA') },
          { titre: 'Les intervalles', liste: ['[2 ; 5] : de 2 à 5, bornes comprises (2 ≤ x ≤ 5).', ']2 ; 5[ : bornes exclues (2 < x < 5). Le crochet « tourne le dos » au nombre exclu.', '[2 ; +∞[ : x ≥ 2. Du côté de l\'infini, le crochet est toujours ouvert.'], fig: intervalle(-1, 3, false, true) },
          { titre: 'Raisonner', liste: ['Un **contre-exemple** suffit pour prouver qu\'une affirmation générale est fausse.', 'La **réciproque** de « si P, alors Q » est « si Q, alors P ». Elle n\'est pas toujours vraie !', '« P est une condition **suffisante** pour Q » : si P est vrai, Q l\'est aussi. « Q est une condition **nécessaire** pour P » : sans Q, pas de P.', 'Équivalence ⟺ : P et Q sont vrais en même temps (la proposition et sa réciproque sont vraies).'],
            exemple: '« Si un quadrilatère est un carré, alors il a quatre angles droits. » Vrai.\nRéciproque : « S\'il a quatre angles droits, c\'est un carré. » Faux : contre-exemple, un rectangle de 2 sur 5.' },
          { titre: 'Égalité, identité, équation', liste: ['Une **identité** est vraie pour toutes les valeurs : (x + 1)² = x² + 2x + 1.', 'Une **équation** n\'est vraie que pour certaines valeurs, qu\'on cherche : 2x + 1 = 7.', 'Une lettre peut être une **variable** (x dans f(x)), une **inconnue** (dans une équation) ou un **paramètre** (m et p dans y = mx + p).'] }
        ] },
      { id: 'symboles', type: 'association', titre: 'Symboles et sens',
        consigne: 'Relie chaque symbole ou écriture à sa traduction.',
        paires: [['∈', 'appartient à'], ['⊂', 'est inclus dans'], ['∩', 'et (intersection)'], ['∪', 'ou (réunion)'], ['∅', 'ensemble vide'], ['⟺', 'équivaut à'], [']−∞ ; 3]', 'x ≤ 3'], ['[0 ; 1[', '0 ≤ x < 1']] },
      { id: 'intervalles', type: 'qcm', titre: 'Intervalles et ensembles',
        consigne: 'Choisis la bonne écriture.',
        questions: [
          { q: 'Quel intervalle est dessiné ?', fig: intervalle(-1, 3, false, true), choix: ['[−1 ; 3]', '[−1 ; 3[', ']−1 ; 3]', ']−1 ; 3['], ok: 1, pourquoi: '−1 est compris (crochet tourné vers l\'intervalle), 3 est exclu.' },
          { q: 'x > 2 s\'écrit…', choix: ['[2 ; +∞[', ']2 ; +∞[', ']−∞ ; 2[', ']2 ; +∞]'], ok: 1, pourquoi: '2 exclu, et toujours un crochet ouvert du côté de l\'infini.' },
          { q: '[0 ; 5] ∩ [3 ; 8] = ?', choix: ['[0 ; 8]', '[3 ; 5]', '[5 ; 8]', '∅'], ok: 1, pourquoi: 'Les nombres qui sont dans les deux à la fois.' },
          { q: '[0 ; 5] ∪ [3 ; 8] = ?', choix: ['[0 ; 8]', '[3 ; 5]', '[0 ; 3]', '[5 ; 8]'], ok: 0, pourquoi: 'Les nombres qui sont dans l\'un ou dans l\'autre.' },
          { q: 'A = {2 ; 4 ; 6 ; 8} et B = {1 ; 2 ; 3 ; 4}. A ∩ B = ?', choix: ['{2 ; 4}', '{1 ; 2 ; 3 ; 4 ; 6 ; 8}', '{6 ; 8}', '∅'], ok: 0 },
          { q: 'Même A et B. Card(A ∪ B) = ?', choix: ['8', '6', '4', '2'], ok: 1, pourquoi: 'A ∪ B = {1 ; 2 ; 3 ; 4 ; 6 ; 8} : 6 éléments. On ne compte pas deux fois 2 et 4.' },
          { q: 'Dans le diagramme, quelle zone est coloriée ?', fig: venn('inter'), choix: ['A ∪ B', 'A ∩ B', 'Ā', 'B'], ok: 1 }
        ] },
      { id: 'raisonner', type: 'qcm', titre: 'Vrai, faux, contre-exemple',
        consigne: 'Un seul contre-exemple suffit à démolir une affirmation générale.',
        questions: [
          { q: '« Le carré d\'un nombre est toujours plus grand que ce nombre. » Un contre-exemple ?', choix: ['3', '0,5', '10', '−2'], ok: 1, pourquoi: '0,5² = 0,25, plus petit que 0,5.' },
          { q: 'Réciproque de « Si x = 3, alors x² = 9 » ?', choix: ['Si x² = 9, alors x = 3', 'Si x ≠ 3, alors x² ≠ 9', 'Si x = 9, alors x² = 3', 'x = 3 et x² = 9'], ok: 0, pourquoi: 'On échange l\'hypothèse et la conclusion.' },
          { q: 'Cette réciproque est-elle vraie ?', choix: ['Oui', 'Non : x = −3 est un contre-exemple'], ok: 1 },
          { q: '« Être un carré » est, pour « être un rectangle », une condition…', choix: ['nécessaire', 'suffisante', 'ni l\'un ni l\'autre'], ok: 1, pourquoi: 'Un carré est forcément un rectangle : être un carré suffit. Mais ce n\'est pas nécessaire.' },
          { q: '(x − 2)² = x² − 4x + 4 est…', choix: ['une équation', 'une identité, vraie pour tout x'], ok: 1 },
          { q: 'Dans y = mx + p, les lettres m et p sont…', choix: ['des inconnues', 'des paramètres', 'des variables'], ok: 1, pourquoi: 'Elles sont fixées pour une droite donnée, mais on peut les faire varier pour changer de droite.' },
          { q: '« x > 1 ou x < 3 » est vrai pour…', choix: ['les x entre 1 et 3 seulement', 'tous les nombres réels', 'aucun nombre'], ok: 1, pourquoi: 'Tout nombre est soit plus grand que 1, soit plus petit que 3 (souvent les deux).' }
        ] },
      { id: 'tri', type: 'tri', titre: 'Identité ou équation ?',
        consigne: 'Range chaque égalité.',
        categories: ['Identité (vraie pour tout x)', 'Équation (vraie pour certains x)'],
        items: [
          { t: '2(x + 3) = 2x + 6', c: 0 }, { t: '2x + 3 = 11', c: 1 }, { t: 'x² − 1 = (x − 1)(x + 1)', c: 0 },
          { t: 'x² = 16', c: 1 }, { t: '3x − x = 2x', c: 0 }, { t: '3x = x + 2', c: 1 }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: '−3 ≤ x < 1 s\'écrit…', choix: ['[−3 ; 1]', '[−3 ; 1[', ']−3 ; 1[', ']−3 ; 1]'], ok: 1 },
          { q: '[1 ; 4] ∩ [2 ; 7] = ?', choix: ['[2 ; 4]', '[1 ; 7]', '[4 ; 7]', '∅'], ok: 0 },
          { q: '[1 ; 2] ∩ [5 ; 7] = ?', choix: ['[2 ; 5]', '[1 ; 7]', '∅', '{2 ; 5}'], ok: 2, pourquoi: 'Aucun nombre n\'est dans les deux.' },
          { q: 'A ∪ B contient les éléments…', choix: ['de A et de B à la fois', 'de A ou de B', 'de A qui ne sont pas dans B'], ok: 1 },
          { q: 'Pour prouver qu\'une affirmation générale est fausse, il suffit…', choix: ['d\'un exemple où elle marche', 'd\'un contre-exemple', 'de dix exemples'], ok: 1 },
          { q: 'Contre-exemple à « tout nombre pair est divisible par 4 » ?', choix: ['8', '6', '12', '4'], ok: 1 },
          { q: 'Réciproque de « S\'il pleut, le sol est mouillé » ?', choix: ['S\'il ne pleut pas, le sol est sec', 'Si le sol est mouillé, il pleut', 'Il pleut et le sol est mouillé'], ok: 1, pourquoi: 'Et elle est fausse : quelqu\'un a peut-être arrosé.' },
          { q: 'Card({a ; b ; c ; d}) = ?', choix: ['1', '4', 'd', '0'], ok: 1 }
        ] }
    ]
  };
})();
