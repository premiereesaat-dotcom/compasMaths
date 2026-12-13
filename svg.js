/* Dessins au trait, écrits à la main en SVG (aucune image générée).
   Chaque pictogramme tient dans une grille 64 x 64. Le trait prend la couleur du texte.
   Classes : "f" forme remplie du fond, "p" forme pleine, "s" surligneur jaune, "r" trait orange. */
window.DESSINS = {
  nombres: '<circle cx="32" cy="32" r="22"/><path d="M32 10v44M10 32h44"/><path class="p" d="M32 32V10a22 22 0 0 1 22 22z"/>',
  fractions: '<path d="M14 32h36" stroke-width="4"/><circle class="p" cx="32" cy="14" r="5"/><circle class="p" cx="32" cy="50" r="5"/><path class="r" d="M44 10c10 4 12 14 6 22M50 32l2-6M50 32l-6-1"/>',
  litteral: '<path d="M32 8v46M18 56h28M10 16h44"/><path d="M10 16l-6 14h12zM54 16l-6 14h12z"/><path d="M4 30c0 5 12 5 12 0M48 30c0 5 12 5 12 0"/><path class="r" d="M6 38l8 8M14 38l-8 8"/><circle cx="54" cy="42" r="4"/>',
  pourcentages: '<circle cx="16" cy="18" r="7"/><circle cx="40" cy="46" r="7"/><path d="M44 10L12 54"/><path class="r" d="M48 30l8-10 6 6M56 20v18"/>',
  fonctions: '<path d="M8 56h50M12 60V6"/><path d="M54 52l4 4-4 4M8 10l4-4 4 4"/><path class="r" d="M14 48c10-34 20-34 26-14s10 18 16 4"/>',
  statistiques: '<path d="M6 56h52"/><rect x="10" y="34" width="9" height="22"/><rect x="23" y="20" width="9" height="36"/><rect x="36" y="28" width="9" height="28"/><rect class="r" x="49" y="12" width="9" height="44"/>',
  logique: '<circle cx="24" cy="32" r="16"/><circle cx="40" cy="32" r="16"/><path class="p" d="M32 18a16 16 0 0 1 0 28 16 16 0 0 1 0-28z"/>',
  suites: '<path d="M6 58h52M8 62V6"/><circle class="p" cx="14" cy="52" r="3"/><circle class="p" cx="24" cy="48" r="3"/><circle class="p" cx="34" cy="42" r="3"/><circle class="p" cx="44" cy="32" r="3"/><circle class="p" cx="54" cy="14" r="3"/><path class="r" d="M14 52C30 48 44 38 54 14" stroke-dasharray="2 5"/>',
  polynomes: '<path d="M6 46h52M32 6v52" stroke-dasharray="2 5"/><path class="r" d="M10 10c6 40 38 40 44 0"/><circle class="p" cx="32" cy="40" r="3.5"/>',
  derivation: '<path d="M8 50c12 0 18-6 24-18s12-20 24-22"/><path class="r" d="M10 50l44-34"/><circle class="p" cx="31" cy="34" r="3.5"/><path d="M6 58h52" stroke-dasharray="2 5"/>',
  nuage: '<path d="M6 58h52M8 62V6"/><circle cx="16" cy="48" r="2.5"/><circle cx="22" cy="42" r="2.5"/><circle cx="26" cy="46" r="2.5"/><circle cx="32" cy="34" r="2.5"/><circle cx="38" cy="36" r="2.5"/><circle cx="44" cy="26" r="2.5"/><circle cx="50" cy="22" r="2.5"/><path class="r" d="M12 52L56 16"/>',
  probas: '<circle class="p" cx="8" cy="32" r="3"/><path d="M8 32l20-16M8 32l20 16M28 16l22-8M28 16l22 8M28 48l22-8M28 48l22 8"/><circle cx="28" cy="16" r="3"/><circle cx="28" cy="48" r="3"/><path class="r" d="M8 32l20 16 22 8"/>',
  polygones: '<path d="M32 6l20 12v24L32 54 12 42V18z"/><path d="M32 6v24M12 42l20-12 20 12"/><path class="r" d="M52 18l10-6M52 42l10 6M12 18L2 12M12 42L2 48"/>',
  espace: '<rect x="8" y="22" width="32" height="32"/><path d="M8 22l14-14h32L40 22M54 8v32L40 54"/><path d="M8 54l14-14h32M22 40V8" stroke-dasharray="3 4"/><ellipse class="r" cx="31" cy="31" rx="9" ry="5"/>',
  chrono: '<circle cx="32" cy="36" r="22"/><path d="M26 6h12M32 6v8M50 16l4-4"/><path class="r" d="M34 22l-8 16h12l-8 14"/>',
  terminale: '<path d="M6 58h52M8 62V6"/><path class="r" d="M10 54c22 0 34-6 42-40"/><path d="M48 18l4-6 4 6"/><path d="M14 18h16l-4 5 4 5H14zM14 18v22"/>',
  test: '<rect x="12" y="6" width="40" height="52" rx="3"/><path d="M20 20l4 4 8-8M20 36l4 4 8-8M38 20h8M38 36h8M20 50h26"/>',
  respire: '<circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="24" stroke-dasharray="3 5"/>',
  telephone: '<rect x="18" y="4" width="28" height="56" rx="5"/><path d="M28 10h8"/><rect x="24" y="18" width="7" height="7" rx="2"/><rect x="33" y="18" width="7" height="7" rx="2"/><rect x="24" y="28" width="7" height="7" rx="2"/><circle cx="32" cy="52" r="2"/>',
  calculette: '<rect x="14" y="6" width="36" height="52" rx="4"/><rect x="20" y="12" width="24" height="10"/><path d="M22 32h4M30 32h4M38 32h4M22 40h4M30 40h4M38 40h4M22 48h4M30 48h4"/><path class="r" d="M6 58L58 6"/>',
  crayon: '<path d="M14 50L46 18l6 6-32 32H14z"/><path d="M40 24l6 6M14 50l6 6"/><path class="r" d="M6 60h28"/>',
  ampoule: '<path d="M22 38c-6-5-8-10-8-16a18 18 0 0 1 36 0c0 6-2 11-8 16v6H22z"/><path d="M24 50h16M26 56h12"/><path class="r" d="M28 30l4 6 4-6"/>'
};

/* Petite boîte à outils pour dessiner des graphiques au trait.
   GRAPHE({ xmin, xmax, ymin, ymax, w, h, pasX, pasY, titre }, r => '…dessin…') renvoie un <svg>.
   Dans la fonction, r.X(x) et r.Y(y) donnent les positions, et r.courbe, r.droite, r.seg, r.pt, r.txt dessinent. */
(function () {
  let n = 0;
  const f1 = v => (Math.round(v * 10) / 10).toString();
  const nb = v => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−');
  window.GRAPHE = function (o, dessiner) {
    const w = o.w || 320, h = o.h || 240, m = 24;
    const px = o.pasX || 1, py = o.pasY || 1;
    const X = x => m + (x - o.xmin) * (w - 2 * m) / (o.xmax - o.xmin);
    const Y = y => h - m - (y - o.ymin) * (h - 2 * m) / (o.ymax - o.ymin);
    const id = 'cl' + (++n);
    const r = {
      X, Y,
      courbe(f, cls = '', a = o.xmin, b = o.xmax) {
        let d = '', lever = true;
        const N = 240, haut = o.ymax + (o.ymax - o.ymin), bas = o.ymin - (o.ymax - o.ymin);
        for (let i = 0; i <= N; i++) {
          const x = a + (b - a) * i / N, y = f(x);
          if (!isFinite(y) || y > haut || y < bas) { lever = true; continue; }
          d += (lever ? 'M' : 'L') + f1(X(x)) + ' ' + f1(Y(y)); lever = false;
        }
        return `<path class="crb ${cls}" clip-path="url(#${id})" d="${d}"/>`;
      },
      droite(a, b, cls = '') { return r.courbe(x => a * x + b, cls); },
      seg(x1, y1, x2, y2, cls = '') { return `<path class="${cls}" d="M${f1(X(x1))} ${f1(Y(y1))}L${f1(X(x2))} ${f1(Y(y2))}"/>`; },
      pt(x, y, nom = '', cls = '', dx = 6, dy = -6) {
        return `<circle class="pt ${cls}" cx="${f1(X(x))}" cy="${f1(Y(y))}" r="4"/>${nom ? `<text class="et" x="${f1(X(x) + dx)}" y="${f1(Y(y) + dy)}">${nom}</text>` : ''}`;
      },
      txt(x, y, s, cls = '') { return `<text class="et ${cls}" x="${f1(X(x))}" y="${f1(Y(y))}">${s}</text>`; },
      tirets(x, y) { return `<path class="tir" d="M${f1(X(x))} ${f1(Y(0))}V${f1(Y(y))}H${f1(X(0))}"/>`; },
      nb
    };
    let g = `<defs><clipPath id="${id}"><rect x="${m}" y="${m}" width="${w - 2 * m}" height="${h - 2 * m}"/></clipPath></defs>`;
    if (o.grille !== false) {
      for (let x = Math.ceil(o.xmin / px) * px; x <= o.xmax + 1e-9; x += px) g += `<path class="gr" d="M${f1(X(x))} ${m}V${h - m}"/>`;
      for (let y = Math.ceil(o.ymin / py) * py; y <= o.ymax + 1e-9; y += py) g += `<path class="gr" d="M${m} ${f1(Y(y))}H${w - m}"/>`;
    }
    const y0 = Math.min(Math.max(0, o.ymin), o.ymax), x0 = Math.min(Math.max(0, o.xmin), o.xmax);
    g += `<path class="axe" d="M${m - 6} ${f1(Y(y0))}H${w - m + 8}M${w - m + 2} ${f1(Y(y0) - 4)}l6 4-6 4"/>`;
    g += `<path class="axe" d="M${f1(X(x0))} ${h - m + 6}V${m - 8}M${f1(X(x0) - 4)} ${m - 2}l4-6 4 6"/>`;
    const lx = o.etiqX || px, ly = o.etiqY || py;
    if (o.etiquettes !== false) {
      for (let x = Math.ceil(o.xmin / lx) * lx; x <= o.xmax + 1e-9; x += lx) if (Math.abs(x) > 1e-9) g += `<text class="gd" x="${f1(X(x))}" y="${f1(Y(y0) + 15)}" text-anchor="middle">${nb(x)}</text>`;
      for (let y = Math.ceil(o.ymin / ly) * ly; y <= o.ymax + 1e-9; y += ly) if (Math.abs(y) > 1e-9) g += `<text class="gd" x="${f1(X(x0) - 6)}" y="${f1(Y(y) + 4)}" text-anchor="end">${nb(y)}</text>`;
      g += `<text class="gd" x="${f1(X(x0) - 6)}" y="${f1(Y(y0) + 15)}" text-anchor="end">0</text>`;
    }
    if (o.nomX) g += `<text class="gd" x="${w - m + 4}" y="${f1(Y(y0) - 8)}" text-anchor="end">${o.nomX}</text>`;
    if (o.nomY) g += `<text class="gd" x="${f1(X(x0) + 8)}" y="${m - 6}">${o.nomY}</text>`;
    return `<svg viewBox="0 0 ${w} ${h}" class="graphe" role="img" aria-label="${o.titre || 'Graphique'}">${g}${dessiner ? dessiner(r) : ''}</svg>`;
  };
})();

/* Grand dessin de l'accueil : une feuille quadrillée, un compas qui trace un arc,
   une parabole, un hexagone régulier et une règle. */
window.DESSIN_ACCUEIL = `<svg viewBox="0 0 420 300" class="dessin-accueil" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path class="f" d="M40 30h330v250H40z"/>
  <path class="gr" d="M40 60h330M40 90h330M40 120h330M40 150h330M40 180h330M40 210h330M40 240h330M70 30v250M100 30v250M130 30v250M160 30v250M190 30v250M220 30v250M250 30v250M280 30v250M310 30v250M340 30v250"/>
  <path d="M40 30h330v250H40z"/>
  <path d="M60 240h170M70 250V60" stroke-width="2.5"/>
  <path class="r" d="M80 90c20 160 120 160 140 0"/>
  <circle class="p" cx="150" cy="210" r="5"/>
  <path d="M150 210v30" stroke-dasharray="3 6" stroke-width="2"/>
  <path d="M150 52l19 11v22l-19 11-19-11V63z" stroke-width="2.5"/>
  <path d="M150 52v22M131 85l19-11 19 11" stroke-width="2"/>
  <path class="s" d="M232 232a60 60 0 0 1 116 0" stroke-width="10"/>
  <path d="M232 232a60 60 0 0 1 116 0"/>
  <circle class="p" cx="290" cy="246" r="3.5"/>
  <circle cx="312" cy="52" r="8"/>
  <path d="M307 59l-17 187M317 59l30 168"/>
  <path d="M347 227l-3 13"/>
  <path d="M296 140h36" stroke-width="2.5"/>
  <path d="M30 262l70 26M30 262l6-16 70 26-6 16" stroke-width="2.5"/>
  <path d="M46 256l-3 8M58 260l-2 5M70 265l-3 8M82 269l-2 5" stroke-width="2"/>
</svg>`;
