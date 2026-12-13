// Small helpers shared by the question generators and the app.

export const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Round and print without trailing zeros: fmt(3.50) -> "3.5", fmt(-0.004) -> "0".
export function fmt(x, d = 2) {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return (Object.is(r, -0) ? 0 : r).toString();
}

// Fixed number of decimals: fix(3.5, 2) -> "3.50".
export const fix = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d);

export const deg = (x) => (x * Math.PI) / 180;
export const rad2deg = (x) => (x * 180) / Math.PI;

const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

// Reduced fraction as text with a real minus sign: frac(6, -4) -> "−3/2".
export function frac(num, den) {
  if (den === 0) return 'undefined';
  if (num === 0) return '0';
  const g = gcd(num, den);
  let n = num / g, d = den / g;
  if (d < 0) { n = -n; d = -d; }
  const s = n < 0 ? '−' : '';
  return d === 1 ? `${s}${Math.abs(n)}` : `${s}${Math.abs(n)}/${d}`;
}

// Signed term for equations: term(-3) -> "− 3", term(4) -> "+ 4".
export const term = (n) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`);
export const neg = (s) => String(s).replace(/^-/, '−');
export const num = (x, d = 2) => neg(fmt(x, d));
// Number to substitute after an operator: negatives get brackets, e.g. 5 − (−2).
export const par = (x, d = 2) => (x < 0 ? `(${num(x, d)})` : num(x, d));

// y = mx + b as text, handling m = ±1, 0 and b = 0.
export function lineEq(m, b, y = 'y', x = 'x') {
  let mx;
  if (m === 0) mx = '';
  else if (m === 1) mx = x;
  else if (m === -1) mx = `−${x}`;
  else mx = `${neg(m)}${x}`;
  if (!mx) return `${y} = ${neg(b)}`;
  if (b === 0) return `${y} = ${mx}`;
  return `${y} = ${mx} ${term(b)}`;
}

/**
 * Build multiple-choice options from a correct answer and distractors.
 * Duplicates are dropped and refilled from `filler()` so there are always 4.
 */
export function mc(correct, distractors, filler) {
  const seen = new Set([correct]);
  const wrong = [];
  for (const d of distractors) {
    if (wrong.length >= 3) break;
    if (d === undefined || d === null || seen.has(d)) continue;
    seen.add(d); wrong.push(d);
  }
  let guard = 0;
  while (wrong.length < 3 && filler && guard++ < 50) {
    const d = filler();
    if (!seen.has(d)) { seen.add(d); wrong.push(d); }
  }
  return { choices: [correct, ...wrong], answer: 0 };
}

export function escapeHTML(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Plain text (e.g. from the AI endpoint) to safe HTML with line breaks.
export const textToHTML = (s) => escapeHTML(s).replace(/\n/g, '<br>');

// Parse a student's typed number. Accepts "3,5" (Québec decimal comma), "1 250", "−4".
export function parseNum(s) {
  if (s === undefined || s === null) return NaN;
  const t = String(s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(',', '.');
  if (!/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(t)) return NaN;
  return parseFloat(t);
}

// ---------- SVG figures ----------

const svgText = (x, y, t, extra = '') =>
  `<text x="${x}" y="${y}" ${extra}>${t}</text>`;

/**
 * Right triangle with the right angle at C (bottom right), angle θ at A (bottom left).
 * labels: { opp, adj, hyp, angle } - any can be '' or '?'.
 */
export function rightTriangleSVG({ opp = '', adj = '', hyp = '', angle = 'θ' } = {}) {
  const A = [40, 180], C = [280, 180], B = [280, 50];
  return `<svg class="fig" viewBox="0 0 330 215" role="img" aria-label="Right triangle">
    <polygon points="${A} ${C} ${B}" class="fig-shape"/>
    <polyline points="266,180 266,166 280,166" class="fig-mark"/>
    <path d="M 82 180 A 42 42 0 0 0 76 160" class="fig-mark"/>
    ${svgText(88, 172, angle, 'class="fig-angle"')}
    ${svgText(160, 202, adj, 'text-anchor="middle"')}
    ${svgText(292, 120, opp, 'text-anchor="start"')}
    ${svgText(145, 104, hyp, 'text-anchor="end"')}
    ${svgText(28, 196, 'A', 'class="fig-v"')}${svgText(286, 196, 'C', 'class="fig-v"')}${svgText(286, 44, 'B', 'class="fig-v"')}
  </svg><p class="fig-note">Figure not drawn to scale.</p>`;
}

/**
 * Oblique triangle ABC. Side a is opposite A (BC), b opposite B (AC), c opposite C (AB).
 * labels: { A, B, C, a, b, c } angle/side labels.
 */
export function triangleSVG(l = {}) {
  const A = [30, 185], B = [300, 185], C = [120, 45];
  return `<svg class="fig" viewBox="0 0 330 215" role="img" aria-label="Triangle ABC">
    <polygon points="${A} ${B} ${C}" class="fig-shape"/>
    ${svgText(16, 200, 'A', 'class="fig-v"')}${svgText(306, 200, 'B', 'class="fig-v"')}${svgText(112, 36, 'C', 'class="fig-v"')}
    ${l.A ? svgText(58, 176, l.A, 'class="fig-angle"') : ''}
    ${l.B ? svgText(270, 176, l.B, 'class="fig-angle" text-anchor="end"') : ''}
    ${l.C ? svgText(122, 76, l.C, 'class="fig-angle" text-anchor="middle"') : ''}
    ${l.c ? svgText(165, 206, l.c, 'text-anchor="middle"') : ''}
    ${l.a ? svgText(222, 106, l.a, 'text-anchor="start"') : ''}
    ${l.b ? svgText(64, 106, l.b, 'text-anchor="end"') : ''}
  </svg><p class="fig-note">Figure not drawn to scale.</p>`;
}
