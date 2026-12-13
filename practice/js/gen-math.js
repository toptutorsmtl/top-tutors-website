// Randomized Sec 4 math questions. Every call to make() gives new numbers,
// the answer, and a worked solution. Choices list the correct answer first;
// the app shuffles them.
import {
  rnd, pick, fmt, fix, num, par, frac, term, lineEq, mc, deg, rad2deg,
  rightTriangleSVG, triangleSVG,
} from './util.js';

const ALL = ['CST', 'TS', 'SN'];
const pt = (x, y) => `(${num(x)}, ${num(y)})`;
const axby = (a, b, c) =>
  `${a === 1 ? '' : a === -1 ? '−' : num(a)}x ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${num(c)}`;
const nz = (a, b) => { let v; do v = rnd(a, b); while (v === 0); return v; };

const G = [];
const def = (id, topic, streams, difficulty, make) =>
  G.push({ id: `math.${id}`, subject: 'math', topic, streams, difficulty, make });

// ---------------- Analytic geometry ----------------

def('slope', 'Analytic geometry', ALL, 1, () => {
  let x1, y1, x2, y2;
  do { x1 = rnd(-8, 8); y1 = rnd(-8, 8); x2 = rnd(-8, 8); y2 = rnd(-8, 8); }
  while (x1 === x2 || y1 === y2);
  const dy = y2 - y1, dx = x2 - x1;
  const o = mc(frac(dy, dx), [frac(dx, dy), frac(-dy, dx), x2 + x1 ? frac(y2 + y1, x2 + x1) : null, frac(-dx, dy)],
    () => frac(nz(-9, 9), nz(1, 6)));
  return {
    type: 'mc',
    stem: `What is the slope of the line passing through A${pt(x1, y1)} and B${pt(x2, y2)}?`,
    ...o,
    explanation: `Slope = Δy / Δx = (${num(y2)} − ${par(y1)}) / (${num(x2)} − ${par(x1)}) = ${num(dy)} / ${par(dx)} = <b>${frac(dy, dx)}</b>.<br>Common mistake: dividing Δx by Δy (that gives the reciprocal).`,
  };
});

def('line-two-points', 'Analytic geometry', ALL, 2, () => {
  const m = nz(-4, 4), b = rnd(-9, 9);
  let x1 = rnd(-5, 5), x2; do x2 = rnd(-5, 5); while (x2 === x1);
  const y1 = m * x1 + b, y2 = m * x2 + b;
  const o = mc(lineEq(m, b), [lineEq(m, -b), lineEq(-m, b), lineEq(m, y1), lineEq(-m, -b)],
    () => lineEq(nz(-5, 5), rnd(-9, 9)));
  return {
    type: 'mc',
    stem: `Which equation represents the line passing through ${pt(x1, y1)} and ${pt(x2, y2)}?`,
    ...o,
    explanation: `1) Slope: a = (${num(y2)} − ${par(y1)}) / (${num(x2)} − ${par(x1)}) = ${num(y2 - y1)} / ${par(x2 - x1)} = ${num(m)}.<br>2) Initial value: substitute ${pt(x1, y1)} in y = ${num(m)}x + b → ${num(y1)} = ${num(m)}(${num(x1)}) + b → b = ${num(b)}.<br>Equation: <b>${lineEq(m, b)}</b>.`,
  };
});

def('distance', 'Analytic geometry', ALL, 1, () => {
  let x1, y1, x2, y2;
  do { x1 = rnd(-9, 9); y1 = rnd(-9, 9); x2 = rnd(-9, 9); y2 = rnd(-9, 9); }
  while (x1 === x2 || y1 === y2);
  const d = Math.hypot(x2 - x1, y2 - y1);
  return {
    type: 'num', answer: +fix(d, 2), tol: 0.02, unit: 'units',
    stem: `Calculate the distance between P${pt(x1, y1)} and Q${pt(x2, y2)}. Round to the nearest hundredth.`,
    explanation: `d = √[(x₂ − x₁)² + (y₂ − y₁)²] = √[(${num(x2 - x1)})² + (${num(y2 - y1)})²] = √${(x2 - x1) ** 2 + (y2 - y1) ** 2} ≈ <b>${fix(d, 2)}</b> units.`,
  };
});

def('midpoint', 'Analytic geometry', ALL, 1, () => {
  const x1 = rnd(-9, 9), y1 = rnd(-9, 9), x2 = rnd(-9, 9), y2 = rnd(-9, 9);
  const M = (a, b) => num((a + b) / 2, 1);
  const right = `(${M(x1, x2)}, ${M(y1, y2)})`;
  const o = mc(right, [
    `(${num((x2 - x1) / 2, 1)}, ${num((y2 - y1) / 2, 1)})`,
    `(${M(y1, y2)}, ${M(x1, x2)})`,
    `(${num(x1 + x2)}, ${num(y1 + y2)})`,
  ], () => `(${num(rnd(-9, 9) / 2, 1)}, ${num(rnd(-9, 9) / 2, 1)})`);
  return {
    type: 'mc',
    stem: `What are the coordinates of the midpoint of segment AB, where A${pt(x1, y1)} and B${pt(x2, y2)}?`,
    ...o,
    explanation: `Midpoint M = ((x₁ + x₂)/2, (y₁ + y₂)/2) = ((${num(x1)} + ${par(x2)})/2, (${num(y1)} + ${par(y2)})/2) = <b>${right}</b>.`,
  };
});

def('division-point', 'Analytic geometry', ALL, 2, () => {
  const a = rnd(1, 4); let b; do b = rnd(1, 4); while (b === a);
  const n = a + b;
  const x1 = rnd(-8, 4), y1 = rnd(-8, 4);
  const x2 = x1 + n * pick([1, 2, -1, 2, 3]), y2 = y1 + n * pick([1, 2, 3, -1, -2]);
  const px = x1 + (a / n) * (x2 - x1), py = y1 + (a / n) * (y2 - y1);
  const qx = x1 + (b / n) * (x2 - x1), qy = y1 + (b / n) * (y2 - y1);
  const ax = x1 + (a / b) * (x2 - x1), ay = y1 + (a / b) * (y2 - y1);
  const o = mc(pt(px, py), [pt(qx, qy), pt(ax, ay), pt((x1 + x2) / 2, (y1 + y2) / 2)],
    () => pt(rnd(-9, 9), rnd(-9, 9)));
  return {
    type: 'mc',
    stem: `Point P is on segment AB, with A${pt(x1, y1)} and B${pt(x2, y2)}, such that AP : PB = ${a} : ${b}. What are the coordinates of P?`,
    ...o,
    explanation: `AP : PB = ${a} : ${b} means P is ${a}/${n} of the way from A to B.<br>x = ${num(x1)} + ${a}/${n}·(${num(x2)} − ${par(x1)}) = ${num(px)}<br>y = ${num(y1)} + ${a}/${n}·(${num(y2)} − ${par(y1)}) = ${num(py)}<br>P = <b>${pt(px, py)}</b>. Careful: the fraction is ${a}/(${a}+${b}), not ${a}/${b}.`,
  };
});

def('perpendicular-slope', 'Analytic geometry', ALL, 2, () => {
  let A, B; do { A = nz(-6, 6); B = nz(-6, 6); } while (Math.abs(A) === Math.abs(B));
  const C = rnd(-12, 12);
  const kind = pick(['perpendicular', 'parallel']);
  const m = frac(-A, B), mp = frac(B, A);
  const right = kind === 'perpendicular' ? mp : m;
  const o = mc(right, kind === 'perpendicular' ? [m, frac(-B, A), frac(A, B)] : [mp, frac(A, B), frac(-B, A)]);
  return {
    type: 'mc',
    stem: `What is the slope of a line ${kind} to the line ${axby(A, B, C)}?`,
    ...o,
    explanation: `Isolate y: ${num(B)}y = ${num(-A)}x ${term(C)} → slope = ${num(-A)}/${par(B)} = ${m}.<br>${kind === 'parallel' ? `Parallel lines have the <b>same slope</b>: <b>${m}</b>.` : `Perpendicular slopes are negative reciprocals (a₁ × a₂ = −1): <b>${mp}</b>.`}`,
  };
});

// ---------------- Systems of equations ----------------

const PLANS = [
  { what: 'gym memberships', unit: 'months', A: 'Gym A', B: 'Gym B', fee: 'a sign-up fee', per: 'per month' },
  { what: 'car rental companies', unit: 'kilometres', A: 'Company A', B: 'Company B', fee: 'a fixed daily fee', per: 'per km', small: true },
  { what: 'plumbers', unit: 'hours', A: 'Plumber A', B: 'Plumber B', fee: 'a travel fee', per: 'per hour' },
  { what: 'phone plans', unit: 'GB of data', A: 'Plan A', B: 'Plan B', fee: 'a base fee', per: 'per GB' },
];

def('system-plans', 'Systems of equations', ALL, 2, () => {
  const p = pick(PLANS);
  let ra, rb, x, fa, fb;
  if (p.small) {
    ra = pick([0.1, 0.15, 0.2]); rb = ra + pick([0.05, 0.1, 0.15]);
    x = pick([100, 120, 150, 200, 240, 300]);
    fb = pick([25, 30, 35, 40]); fa = +(fb + (rb - ra) * x).toFixed(2);
  } else {
    ra = rnd(8, 30); rb = ra + rnd(2, 12); x = rnd(4, 18);
    fb = rnd(2, 12) * 5; fa = fb + (rb - ra) * x;
  }
  const money = (v) => `$${Number.isInteger(v) ? v : v.toFixed(2)}`;
  return {
    type: 'num', answer: x, tol: 0.01, unit: p.unit,
    stem: `Two ${p.what} have different prices.<br>• ${p.A} charges ${p.fee} of ${money(fa)} plus ${money(ra)} ${p.per}.<br>• ${p.B} charges ${p.fee} of ${money(fb)} plus ${money(rb)} ${p.per}.<br>For how many ${p.unit} will the two cost exactly the same?`,
    explanation: `Let x = number of ${p.unit}.<br>${p.A}: y = ${ra}x + ${fa}<br>${p.B}: y = ${rb}x + ${fb}<br>Comparison method: ${ra}x + ${fa} = ${rb}x + ${fb} → ${fmt(fa - fb)} = ${fmt(rb - ra)}x → x = <b>${x}</b>.<br>Beyond ${x} ${p.unit}, ${p.A} is cheaper (lower rate).`,
  };
});

def('system-solve', 'Systems of equations', ALL, 2, () => {
  const x = rnd(-6, 8), y = rnd(-6, 8);
  let a1, b1, a2, b2; do { a1 = nz(-5, 5); b1 = nz(-5, 5); a2 = nz(-5, 5); b2 = nz(-5, 5); } while (a1 * b2 - a2 * b1 === 0);
  const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
  const o = mc(pt(x, y), [pt(y, x), pt(-x, y), pt(x, -y), pt(-x, -y)], () => pt(rnd(-6, 8), rnd(-6, 8)));
  return {
    type: 'mc',
    stem: `Solve the system:<br><span class="eq">${axby(a1, b1, c1)}<br>${axby(a2, b2, c2)}</span>`,
    ...o,
    explanation: `Use elimination or substitution. The solution is <b>${pt(x, y)}</b>.<br>Check: ${num(a1)}(${num(x)}) + ${par(b1)}(${num(y)}) = ${num(c1)} ✓ and ${num(a2)}(${num(x)}) + ${par(b2)}(${num(y)}) = ${num(c2)} ✓`,
  };
});

// ---------------- Algebra ----------------

def('inequality', 'Algebra', ALL, 1, () => {
  const a = nz(-6, 6), x0 = rnd(-6, 6), b = rnd(-10, 10);
  const op = pick(['<', '≤', '>', '≥']);
  const c = a * x0 + b;
  const flip = { '<': '>', '≤': '≥', '>': '<', '≥': '≤' };
  const res = a < 0 ? flip[op] : op;
  const o = mc(`x ${res} ${num(x0)}`, [`x ${flip[res]} ${num(x0)}`, `x ${res} ${num(-x0)}`, `x ${flip[res]} ${num(-x0)}`],
    () => `x ${pick(['<', '>', '≤', '≥'])} ${num(rnd(-9, 9))}`);
  return {
    type: 'mc',
    stem: `Solve the inequality: ${a === 1 ? '' : a === -1 ? '−' : num(a)}x ${term(b)} ${op} ${num(c)}`,
    ...o,
    explanation: `${num(a)}x ${op} ${num(c)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} → ${num(a)}x ${op} ${num(c - b)} → divide by ${num(a)}${a < 0 ? ' (negative, so <b>flip the sign</b>)' : ''}: <b>x ${res} ${num(x0)}</b>.`,
  };
});

def('factor-trinomial', 'Algebra', ['SN', 'TS'], 2, () => {
  let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q);
  const b = p + q, c = p * q;
  const f = (r, s) => `(x ${term(r)})(x ${term(s)})`;
  const o = mc(f(p, q), [f(-p, -q), f(p, -q), f(-p, q)]);
  return {
    type: 'mc',
    stem: `Factor completely: x² ${b === 0 ? '' : term(b).replace(/ 1$/, '') + 'x '}${term(c)}`,
    ...o,
    explanation: `Find two numbers whose product is ${num(c)} and whose sum is ${num(b)}: ${num(p)} and ${num(q)}.<br>x² ${term(b)}x ${term(c)} = <b>${f(p, q)}</b>. Expand to check.`,
  };
});

def('difference-squares', 'Algebra', ['SN', 'TS'], 1, () => {
  const a = rnd(1, 7), b = rnd(1, 9), k = pick([1, 1, 2, 3]);
  const A = k * a * a, B = k * b * b;
  const lead = k === 1 ? '' : `${k}`;
  const ax = a === 1 ? 'x' : `${a}x`;
  const right = `${lead}(${ax} − ${b})(${ax} + ${b})`;
  const o = mc(right, [`${lead}(${ax} − ${b})²`, `${lead}(${ax} + ${b})²`, `${lead}(${a * a === 1 ? '' : a * a}x − ${b})(x + ${b})`, `${lead}(${ax} + ${b})(${b} − ${ax})`]);
  return {
    type: 'mc',
    stem: `Factor completely: ${A === 1 ? '' : A}x² − ${B}`,
    ...o,
    explanation: `${k > 1 ? `Common factor first: ${k}(${a * a === 1 ? '' : a * a}x² − ${b * b}). ` : ''}Difference of squares: m² − n² = (m − n)(m + n), with m = ${ax}, n = ${b}.<br>Answer: <b>${right}</b>.`,
  };
});

// ---------------- Functions ----------------

def('quadratic-zeros', 'Functions', ['SN', 'TS'], 2, () => {
  let r1, r2; do { r1 = rnd(-7, 7); r2 = rnd(-7, 7); } while (r1 === r2 || r1 === -r2 || !r1 || !r2);
  const a = pick([1, -1, 2, -2]);
  const B = -a * (r1 + r2), C = a * r1 * r2;
  const s = `${a === 1 ? '' : a === -1 ? '−' : a}x² ${B ? term(B).replace(/ 1$/, '') + 'x ' : ''}${term(C)}`;
  const set = (u, v) => `x = ${num(Math.min(u, v))} and x = ${num(Math.max(u, v))}`;
  const o = mc(set(r1, r2), [set(-r1, -r2), set(r1, -r2), set(-r1, r2)]);
  return {
    type: 'mc',
    stem: `What are the zeros of f(x) = ${s}?`,
    ...o,
    explanation: `Factor: f(x) = ${a === 1 ? '' : a === -1 ? '−' : a}(x ${term(-r1)})(x ${term(-r2)}). Set each factor to 0: <b>${set(r1, r2)}</b>.<br>Tip: you can also use x = [−b ± √(b² − 4ac)] / 2a.`,
  };
});

def('projectile', 'Functions', ['SN', 'TS'], 3, () => {
  const a = pick([4.9, 5]), h = pick([1, 1.5, 2, 2.5, 3]), k = rnd(15, 45);
  const t = h + Math.sqrt(k / a);
  // ensure height at t = 0 is positive (launched from above ground)
  const h0 = -a * h * h + k;
  if (h0 < 0) return G.find((g) => g.id === 'math.projectile').make();
  return {
    type: 'num', answer: +fix(t, 2), tol: 0.02, unit: 's',
    stem: `The height h (in m) of a ball t seconds after it is thrown is modelled by h(t) = −${a}(t − ${h})² + ${k}. After how many seconds does the ball hit the ground? Round to the nearest hundredth.`,
    explanation: `Set h(t) = 0: −${a}(t − ${h})² + ${k} = 0 → (t − ${h})² = ${k}/${a} = ${fix(k / a, 4)} → t − ${h} = ±${fix(Math.sqrt(k / a), 4)}.<br>Keep the positive time: t = ${h} + ${fix(Math.sqrt(k / a), 4)} ≈ <b>${fix(t, 2)} s</b>. (Max height ${k} m at t = ${h} s.)`,
  };
});

def('ax2-rule', 'Functions', ['CST'], 2, () => {
  const x1 = pick([2, 3, 4, 5, 6, 8, 10]), aa = pick([-0.5, -0.25, -2, 0.5, 0.25, 2, 3, -3, 1.5]);
  const y1 = aa * x1 * x1;
  const x2 = pick([1, 3, 5, 7, 9, 12].filter((v) => v !== x1));
  const y2 = aa * x2 * x2;
  return {
    type: 'num', answer: y2, tol: 0.01,
    stem: `The parabola of a function with rule f(x) = ax² passes through the point (${x1}, ${num(y1)}). What is f(${x2})?`,
    explanation: `Find a: ${num(y1)} = a(${x1})² → a = ${num(y1)} / ${x1 * x1} = ${num(aa)}.<br>Then f(${x2}) = ${num(aa)}(${x2})² = <b>${num(y2)}</b>.`,
  };
});

def('exponential', 'Functions', ['CST'], 2, () => {
  const kind = pick(['grow', 'decay']);
  const P = pick([1500, 2000, 2500, 5000, 8000, 12000, 18000, 25000]);
  const r = kind === 'grow' ? pick([2, 3, 4, 5, 6]) : pick([10, 12, 15, 18, 20]);
  const t = rnd(3, 10);
  const base = kind === 'grow' ? 1 + r / 100 : 1 - r / 100;
  const v = P * base ** t;
  return {
    type: 'num', answer: Math.round(v), tol: 1.01, unit: '$',
    stem: kind === 'grow'
      ? `$${P} is invested at an annual interest rate of ${r}%, compounded once a year. What is the value of the investment after ${t} years? Round to the nearest dollar.`
      : `A car bought for $${P} loses ${r}% of its value every year. What is its value after ${t} years? Round to the nearest dollar.`,
    explanation: `Exponential rule: f(t) = ${P}(${fmt(base, 2)})ᵗ, since each year the value is multiplied by ${kind === 'grow' ? `1 + ${r / 100}` : `1 − ${r / 100}`}.<br>f(${t}) = ${P}(${fmt(base, 2)})^${t} ≈ <b>$${Math.round(v)}</b>.`,
  };
});

// ---------------- Statistics ----------------

const REG = [
  { x: 'hours of study', y: 'exam mark (%)', m: [3, 6], b: [45, 60], xs: [2, 8], d: 1 },
  { x: 'outdoor temperature (°C)', y: 'number of cold drinks sold', m: [4, 9], b: [20, 60], xs: [15, 32], d: 0 },
  { x: 'age of a car (years)', y: 'resale value (k$)', m: [-3, -2], b: [28, 35], xs: [1, 8], d: 1 },
];

def('regression', 'Statistics', ALL, 1, () => {
  const c = pick(REG);
  const m = +(rnd(c.m[0] * 10, c.m[1] * 10) / 10).toFixed(1);
  const b = rnd(c.b[0], c.b[1]);
  const x = rnd(c.xs[0], c.xs[1]);
  const y = m * x + b;
  return {
    type: 'num', answer: +fix(y, c.d), tol: c.d ? 0.1 : 0.5,
    stem: `A study compares ${c.x} (x) and ${c.y} (y). The regression line is y = ${num(m, 1)}x + ${b}. According to this model, what is the predicted ${c.y} when x = ${x}?${c.d ? ' Round to the nearest tenth.' : ''}`,
    explanation: `Substitute x = ${x}: y = ${num(m, 1)}(${x}) + ${b} = <b>${fix(y, c.d)}</b>.<br>Remember: the regression line gives a <i>prediction</i>, not a guaranteed value.`,
  };
});

// ---------------- Trigonometry ----------------

def('right-side', 'Trigonometry', ALL, 1, () => {
  const th = rnd(20, 70), known = pick(['hyp', 'adj', 'opp']);
  const L = rnd(5, 40);
  let ask = pick(['hyp', 'adj', 'opp'].filter((s) => s !== known));
  const t = deg(th);
  let hyp, adj, opp;
  if (known === 'hyp') { hyp = L; adj = L * Math.cos(t); opp = L * Math.sin(t); }
  if (known === 'adj') { adj = L; hyp = L / Math.cos(t); opp = L * Math.tan(t); }
  if (known === 'opp') { opp = L; hyp = L / Math.sin(t); adj = L / Math.tan(t); }
  const vals = { hyp, adj, opp };
  const labels = { opp: '', adj: '', hyp: '', angle: `${th}°` };
  labels[known] = `${L} cm`; labels[ask] = 'x';
  const pair = new Set([known, ask]);
  const fn = pair.has('hyp') ? (pair.has('opp') ? 'sin' : 'cos') : 'tan';
  const names = { opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse' };
  return {
    type: 'num', answer: +fix(vals[ask], 1), tol: 0.1, unit: 'cm',
    figure: rightTriangleSVG(labels),
    stem: `In right triangle ABC, m∠A = ${th}° and the ${names[known]} side measures ${L} cm. Find x (the ${names[ask]} side). Round to the nearest tenth.`,
    explanation: `Sides relative to ∠A: ${names[known]} = ${L}, unknown = ${names[ask]}. Use <b>${fn}</b> (SOH CAH TOA).<br>${fn}(${th}°) = ${fn === 'sin' ? 'opp/hyp' : fn === 'cos' ? 'adj/hyp' : 'opp/adj'} → x ≈ <b>${fix(vals[ask], 1)} cm</b>.`,
  };
});

def('right-angle', 'Trigonometry', ALL, 2, () => {
  const a = rnd(3, 20), b = rnd(3, 20); // a = opposite, b = adjacent
  const kind = pick(['tan', 'sin']);
  let labels, stem, ang;
  if (kind === 'tan') {
    ang = rad2deg(Math.atan(a / b));
    labels = { opp: `${a} m`, adj: `${b} m`, hyp: '', angle: 'θ' };
    stem = `In the right triangle, the side opposite θ measures ${a} m and the side adjacent to θ measures ${b} m. What is the measure of θ? Round to the nearest tenth of a degree.`;
  } else {
    const h = a + rnd(2, 12);
    ang = rad2deg(Math.asin(a / h));
    labels = { opp: `${a} m`, adj: '', hyp: `${h} m`, angle: 'θ' };
    stem = `In the right triangle, the side opposite θ measures ${a} m and the hypotenuse measures ${h} m. What is the measure of θ? Round to the nearest tenth of a degree.`;
  }
  return {
    type: 'num', answer: +fix(ang, 1), tol: 0.15, unit: '°',
    figure: rightTriangleSVG(labels), stem,
    explanation: `Use the inverse function: θ = ${kind === 'tan' ? `tan⁻¹(${a}/${b})` : `sin⁻¹(${labels.opp.replace(' m', '')}/${labels.hyp.replace(' m', '')})`} ≈ <b>${fix(ang, 1)}°</b>. Make sure your calculator is in DEGREE mode.`,
  };
});

def('sine-law', 'Trigonometry', ALL, 2, () => {
  const A = rnd(30, 80), B = rnd(30, 150 - A);
  const C = 180 - A - B;
  const a = rnd(8, 40);
  const b = (a * Math.sin(deg(B))) / Math.sin(deg(A));
  return {
    type: 'num', answer: +fix(b, 1), tol: 0.1, unit: 'cm',
    figure: triangleSVG({ A: `${A}°`, B: `${B}°`, a: `${a} cm`, b: 'x' }),
    stem: `In triangle ABC, m∠A = ${A}°, m∠B = ${B}° and side a (BC) = ${a} cm. Find side b (AC), labelled x. Round to the nearest tenth.`,
    explanation: `Sine law: a / sin A = b / sin B.<br>x = ${a} × sin ${B}° / sin ${A}° ≈ <b>${fix(b, 1)} cm</b>. (m∠C = ${C}°, not needed here.)`,
  };
});

def('cosine-law-side', 'Trigonometry', ['TS', 'SN'], 2, () => {
  const b = rnd(5, 30), c = rnd(5, 30), A = rnd(25, 140);
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(deg(A)));
  return {
    type: 'num', answer: +fix(a, 1), tol: 0.1, unit: 'cm',
    figure: triangleSVG({ A: `${A}°`, b: `${b} cm`, c: `${c} cm`, a: 'x' }),
    stem: `In triangle ABC, b = ${b} cm, c = ${c} cm and m∠A = ${A}°. Find side a (labelled x). Round to the nearest tenth.`,
    explanation: `Two sides and the contained angle → cosine law:<br>a² = b² + c² − 2bc·cos A = ${b}² + ${c}² − 2(${b})(${c})cos ${A}° ≈ ${fix(a * a, 2)}<br>a ≈ <b>${fix(a, 1)} cm</b>.`,
  };
});

def('cosine-law-angle', 'Trigonometry', ['TS', 'SN'], 3, () => {
  let a, b, c; do { a = rnd(5, 25); b = rnd(5, 25); c = rnd(5, 25); } while (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1);
  const A = rad2deg(Math.acos((b * b + c * c - a * a) / (2 * b * c)));
  return {
    type: 'num', answer: +fix(A, 1), tol: 0.15, unit: '°',
    figure: triangleSVG({ a: `${a} m`, b: `${b} m`, c: `${c} m`, A: '?' }),
    stem: `A triangle has sides a = ${a} m, b = ${b} m and c = ${c} m. What is the measure of angle A (opposite side a)? Round to the nearest tenth of a degree.`,
    explanation: `Cosine law solved for the angle: cos A = (b² + c² − a²) / (2bc) = (${b * b} + ${c * c} − ${a * a}) / ${2 * b * c} ≈ ${fix((b * b + c * c - a * a) / (2 * b * c), 4)}<br>A = cos⁻¹(…) ≈ <b>${fix(A, 1)}°</b>.`,
  };
});

def('heron', 'Trigonometry', ALL, 2, () => {
  let a, b, c; do { a = rnd(4, 20); b = rnd(4, 20); c = rnd(4, 20); } while (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1);
  const p = (a + b + c) / 2;
  const area = Math.sqrt(p * (p - a) * (p - b) * (p - c));
  return {
    type: 'num', answer: +fix(area, 1), tol: 0.1, unit: 'm²',
    figure: triangleSVG({ a: `${a} m`, b: `${b} m`, c: `${c} m` }),
    stem: `A triangular flower bed has sides measuring ${a} m, ${b} m and ${c} m. What is its area? Round to the nearest tenth.`,
    explanation: `Hero's formula. Half-perimeter p = (${a} + ${b} + ${c}) / 2 = ${fmt(p)}.<br>A = √[p(p − a)(p − b)(p − c)] = √[${fmt(p)}(${fmt(p - a)})(${fmt(p - b)})(${fmt(p - c)})] ≈ <b>${fix(area, 1)} m²</b>.`,
  };
});

def('area-sine', 'Trigonometry', ALL, 1, () => {
  const a = rnd(4, 25), b = rnd(4, 25), C = rnd(20, 160);
  const area = 0.5 * a * b * Math.sin(deg(C));
  return {
    type: 'num', answer: +fix(area, 1), tol: 0.1, unit: 'm²',
    figure: triangleSVG({ a: `${a} m`, b: `${b} m`, C: `${C}°` }),
    stem: `In triangle ABC, a = ${a} m, b = ${b} m and the angle between them, m∠C, is ${C}°. What is the area of the triangle? Round to the nearest tenth.`,
    explanation: `Area = (a × b × sin C) / 2 = (${a} × ${b} × sin ${C}°) / 2 ≈ <b>${fix(area, 1)} m²</b>.`,
  };
});

// ---------------- Geometry ----------------

def('similar', 'Geometry', ALL, 1, () => {
  const k = pick([1.5, 2, 2.5, 3, 0.5, 4]);
  const s1 = rnd(3, 12), s2 = rnd(3, 12);
  const ctx = pick(['shadow', 'plain']);
  if (ctx === 'shadow') {
    const pole = pick([1.5, 1.8, 2, 2.4]), shadow = pick([1.2, 2, 2.5, 3, 3.2]);
    const tshadow = rnd(6, 30);
    const h = (pole / shadow) * tshadow;
    return {
      type: 'num', answer: +fix(h, 1), tol: 0.1, unit: 'm',
      stem: `At the same moment of the day, a ${pole} m post casts a ${shadow} m shadow and a tree casts a ${tshadow} m shadow. The sun's rays form similar triangles. How tall is the tree? Round to the nearest tenth.`,
      explanation: `Similar triangles have proportional sides: tree / ${tshadow} = ${pole} / ${shadow}.<br>Tree = ${tshadow} × ${pole} / ${shadow} ≈ <b>${fix(h, 1)} m</b>.`,
    };
  }
  return {
    type: 'num', answer: +fix(s2 * k, 2), tol: 0.01,
    stem: `Triangles ABC and DEF are similar (ABC ~ DEF). AB = ${s1} cm, DE = ${fmt(s1 * k)} cm and BC = ${s2} cm. What is the length of EF, in cm?`,
    explanation: `Ratio of similarity k = DE / AB = ${fmt(s1 * k)} / ${s1} = ${k}.<br>EF = k × BC = ${k} × ${s2} = <b>${fmt(s2 * k)} cm</b>.<br>(Areas would scale by k² = ${fmt(k * k)}.)`,
  };
});

export default G;
