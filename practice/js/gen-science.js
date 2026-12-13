// Randomized Sec 4 Science & Technology (ST / ATS) questions with worked solutions.
import { rnd, pick, fmt, fix, mc } from './util.js';

const BOTH = ['ST', 'ATS'];
const G = [];
const def = (id, topic, streams, difficulty, make) =>
  G.push({ id: `sci.${id}`, subject: 'science', topic, streams, difficulty, make });

// ---------------- Electricity ----------------

def('ohm', 'Electricity & Magnetism', BOTH, 1, () => {
  const R = pick([5, 10, 12, 15, 20, 25, 30, 40, 50, 60, 100]);
  const I = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 1, 1.2, 1.5, 2, 2.5, 3]);
  const V = +(R * I).toFixed(2);
  const ask = pick(['V', 'I', 'R']);
  const intro = 'A resistor is connected to a power source.';
  if (ask === 'V') return {
    type: 'num', answer: V, tol: 0.01, unit: 'V',
    stem: `${intro} Its resistance is ${R} Ω and the current through it is ${I} A. What is the potential difference across the resistor?`,
    explanation: `Ohm's law: V = R × I = ${R} Ω × ${I} A = <b>${fmt(V)} V</b>.`,
  };
  if (ask === 'I') return {
    type: 'num', answer: I, tol: 0.005, unit: 'A',
    stem: `${intro} Its resistance is ${R} Ω and the potential difference across it is ${fmt(V)} V. What current flows through it?`,
    explanation: `Ohm's law rearranged: I = V / R = ${fmt(V)} V / ${R} Ω = <b>${I} A</b>.`,
  };
  return {
    type: 'num', answer: R, tol: 0.05, unit: 'Ω',
    stem: `${intro} The potential difference across it is ${fmt(V)} V and the current is ${I} A. What is its resistance?`,
    explanation: `R = V / I = ${fmt(V)} V / ${I} A = <b>${R} Ω</b>.`,
  };
});

const APPLIANCES = [
  ['kettle', [1200, 1500]], ['toaster', [800, 1200]], ['hair dryer', [1000, 1800]],
  ['space heater', [1000, 1500]], ['microwave oven', [900, 1200]], ['TV', [100, 200]],
];

def('power', 'Electricity & Magnetism', BOTH, 1, () => {
  const [name, [lo, hi]] = pick(APPLIANCES);
  const V = 120;
  const P = Math.round(rnd(lo, hi) / 60) * 60; // multiple of 60 → nice current
  const I = P / V;
  if (Math.random() < 0.5) return {
    type: 'num', answer: +fix(I, 2), tol: 0.01, unit: 'A',
    stem: `A ${P} W ${name} is plugged into a 120 V outlet. What current does it draw? Round to the nearest hundredth.`,
    explanation: `Electrical power: P = V × I → I = P / V = ${P} W / 120 V = <b>${fix(I, 2)} A</b>.`,
  };
  const hours = pick([0.5, 1, 1.5, 2, 3, 4]);
  const E = (P / 1000) * hours;
  return {
    type: 'num', answer: +fix(E, 2), tol: 0.01, unit: 'kWh',
    stem: `A ${P} W ${name} runs for ${hours} h. How much electrical energy does it consume, in kWh?`,
    explanation: `E = P × Δt = ${P / 1000} kW × ${hours} h = <b>${fmt(E, 2)} kWh</b>. (In joules: ${P} W × ${hours * 3600} s = ${fmt(P * hours * 3600, 0)} J.)`,
  };
});

def('resistors', 'Electricity & Magnetism', BOTH, 2, () => {
  const R1 = pick([4, 6, 10, 12, 15, 20, 30, 40, 60]);
  const R2 = pick([4, 6, 10, 12, 15, 20, 30, 40, 60]);
  if (Math.random() < 0.5) {
    const V = pick([6, 9, 12, 24, 120]);
    const Req = R1 + R2, I = V / Req;
    return {
      type: 'num', answer: +fix(I, 2), tol: 0.01, unit: 'A',
      stem: `Two resistors of ${R1} Ω and ${R2} Ω are connected <b>in series</b> to a ${V} V source. What is the current in the circuit? Round to the nearest hundredth.`,
      explanation: `Series: R<sub>eq</sub> = R₁ + R₂ = ${R1} + ${R2} = ${Req} Ω.<br>I = V / R<sub>eq</sub> = ${V} / ${Req} ≈ <b>${fix(I, 2)} A</b> (same current everywhere in a series circuit).`,
    };
  }
  const Req = 1 / (1 / R1 + 1 / R2);
  return {
    type: 'num', answer: +fix(Req, 2), tol: 0.01, unit: 'Ω',
    stem: `Two resistors of ${R1} Ω and ${R2} Ω are connected <b>in parallel</b>. What is the equivalent resistance? Round to the nearest hundredth.`,
    explanation: `Parallel: 1/R<sub>eq</sub> = 1/R₁ + 1/R₂ = 1/${R1} + 1/${R2} → R<sub>eq</sub> ≈ <b>${fix(Req, 2)} Ω</b>.<br>Check: R<sub>eq</sub> in parallel is always smaller than the smallest resistor.`,
  };
});

// ---------------- Material World: solutions ----------------

const SOLUTES = [
  { n: 'sodium chloride (NaCl)', M: 58.44 }, { n: 'sodium hydroxide (NaOH)', M: 40.0 },
  { n: 'glucose (C₆H₁₂O₆)', M: 180.16 }, { n: 'potassium chloride (KCl)', M: 74.55 },
  { n: 'calcium chloride (CaCl₂)', M: 110.98 },
];

def('concentration', 'Material World', BOTH, 1, () => {
  const m = pick([2, 5, 7.5, 10, 12, 15, 20, 25, 30]);
  const VmL = pick([100, 200, 250, 400, 500, 750, 1000]);
  const C = m / (VmL / 1000);
  return {
    type: 'num', answer: +fix(C, 1), tol: 0.1, unit: 'g/L',
    stem: `${m} g of ${pick(SOLUTES).n} is dissolved in enough water to make ${VmL} mL of solution. What is the concentration in g/L?`,
    explanation: `C = m / V. Convert the volume: ${VmL} mL = ${fmt(VmL / 1000, 3)} L.<br>C = ${m} g / ${fmt(VmL / 1000, 3)} L = <b>${fmt(C, 1)} g/L</b>.`,
  };
});

def('dilution', 'Material World', BOTH, 2, () => {
  const C1 = pick([20, 40, 50, 60, 80, 100, 120]);
  const V1 = pick([25, 50, 100, 150, 200]);
  const f = pick([2, 4, 5, 8, 10]);
  const V2 = V1 * f, C2 = C1 / f;
  if (Math.random() < 0.5) return {
    type: 'num', answer: +fix(C2, 2), tol: 0.01, unit: 'g/L',
    stem: `Water is added to ${V1} mL of a ${C1} g/L solution until the volume reaches ${V2} mL. What is the new concentration?`,
    explanation: `Dilution: C₁V₁ = C₂V₂ → C₂ = (${C1} × ${V1}) / ${V2} = <b>${fmt(C2, 2)} g/L</b>. Adding water does not change the mass of solute.`,
  };
  return {
    type: 'num', answer: V2, tol: 0.5, unit: 'mL',
    stem: `You need to dilute ${V1} mL of a ${C1} g/L solution to a concentration of ${fmt(C2, 2)} g/L. What final volume of solution must you obtain?`,
    explanation: `C₁V₁ = C₂V₂ → V₂ = (${C1} × ${V1}) / ${fmt(C2, 2)} = <b>${V2} mL</b>. You would add ${V2 - V1} mL of water.`,
  };
});

def('ppm', 'Material World', BOTH, 1, () => {
  const mg = pick([0.5, 1.2, 2, 3.5, 4, 8, 15, 25, 40]);
  const L = pick([0.5, 1, 2, 4, 5, 10]);
  const ppm = mg / L;
  return {
    type: 'num', answer: +fix(ppm, 2), tol: 0.01, unit: 'ppm',
    stem: `A water sample of ${L} L contains ${mg} mg of dissolved lead. What is the lead concentration in ppm? (For water, 1 ppm = 1 mg/L.)`,
    explanation: `ppm = mg of solute per litre of water: ${mg} mg / ${L} L = <b>${fmt(ppm, 2)} ppm</b>.`,
  };
});

def('molarity', 'Material World', ['ST', 'ATS'], 2, () => {
  const s = pick(SOLUTES);
  const n = pick([0.05, 0.1, 0.2, 0.25, 0.5]);
  const m = +(n * s.M).toFixed(2);
  const VmL = pick([250, 500, 1000]);
  const C = n / (VmL / 1000);
  return {
    type: 'num', answer: +fix(C, 2), tol: 0.01, unit: 'mol/L',
    stem: `${m} g of ${s.n} (molar mass ${s.M} g/mol) is dissolved to make ${VmL} mL of solution. What is the molar concentration?`,
    explanation: `1) Moles: n = m / M = ${m} / ${s.M} = ${fmt(n, 3)} mol.<br>2) Volume: ${VmL} mL = ${VmL / 1000} L.<br>3) C = n / V = ${fmt(n, 3)} / ${VmL / 1000} = <b>${fmt(C, 2)} mol/L</b>.`,
  };
});

const ATOMIC = { H: 1.01, C: 12.01, N: 14.01, O: 16.0, Na: 22.99, Cl: 35.45, Ca: 40.08, S: 32.07, Mg: 24.31 };
const COMPOUNDS = [
  ['water', 'H₂O', { H: 2, O: 1 }], ['carbon dioxide', 'CO₂', { C: 1, O: 2 }],
  ['sodium chloride', 'NaCl', { Na: 1, Cl: 1 }], ['calcium carbonate', 'CaCO₃', { Ca: 1, C: 1, O: 3 }],
  ['sulfuric acid', 'H₂SO₄', { H: 2, S: 1, O: 4 }], ['glucose', 'C₆H₁₂O₆', { C: 6, H: 12, O: 6 }],
  ['ammonia', 'NH₃', { N: 1, H: 3 }], ['magnesium oxide', 'MgO', { Mg: 1, O: 1 }],
  ['methane', 'CH₄', { C: 1, H: 4 }], ['sodium hydroxide', 'NaOH', { Na: 1, O: 1, H: 1 }],
];

def('molar-mass', 'Material World', BOTH, 1, () => {
  const [name, f, parts] = pick(COMPOUNDS);
  const M = Object.entries(parts).reduce((s, [el, k]) => s + ATOMIC[el] * k, 0);
  const given = Object.keys(parts).map((el) => `${el} = ${ATOMIC[el]} g/mol`).join(', ');
  return {
    type: 'num', answer: +fix(M, 2), tol: 0.05, unit: 'g/mol',
    stem: `What is the molar mass of ${name} (${f})? Atomic masses: ${given}.`,
    explanation: `Add the atomic masses: ${Object.entries(parts).map(([el, k]) => `${k} × ${ATOMIC[el]}`).join(' + ')} = <b>${fmt(M, 2)} g/mol</b>.`,
  };
});

// ---------------- Material World: atoms ----------------

const ELEMENTS = [
  ['hydrogen', 'H', 1, 1, 1, 1], ['lithium', 'Li', 3, 7, 1, 2], ['carbon', 'C', 6, 12, 14, 2],
  ['nitrogen', 'N', 7, 14, 15, 2], ['oxygen', 'O', 8, 16, 16, 2], ['fluorine', 'F', 9, 19, 17, 2],
  ['sodium', 'Na', 11, 23, 1, 3], ['magnesium', 'Mg', 12, 24, 2, 3], ['aluminum', 'Al', 13, 27, 13, 3],
  ['silicon', 'Si', 14, 28, 14, 3], ['phosphorus', 'P', 15, 31, 15, 3], ['sulfur', 'S', 16, 32, 16, 3],
  ['chlorine', 'Cl', 17, 35, 17, 3], ['potassium', 'K', 19, 39, 1, 4], ['calcium', 'Ca', 20, 40, 2, 4],
]; // name, symbol, Z, mass number, group, period

const valence = (g) => (g <= 2 ? g : g - 10);
const ionCharge = (g) => ({ 1: 1, 2: 2, 13: 3, 15: -3, 16: -2, 17: -1 }[g]);

def('atom-particles', 'Material World', BOTH, 1, () => {
  const [name, sym, Z, A] = pick(ELEMENTS);
  const n = A - Z;
  const ask = pick(['neutrons', 'protons']);
  const right = ask === 'neutrons' ? n : Z;
  const o = mc(String(right), [String(A), String(ask === 'neutrons' ? Z : n), String(A + Z), String(right + 1)], () => String(rnd(0, A + 4)));
  return {
    type: 'mc',
    stem: `How many ${ask} are in the nucleus of an atom of ${name}-${A} (atomic number ${Z})?`,
    ...o,
    explanation: `Protons = atomic number = ${Z}. Neutrons = mass number − atomic number = ${A} − ${Z} = ${n}.<br>Answer: <b>${right} ${ask}</b>.`,
  };
});

def('atom-valence', 'Material World', BOTH, 1, () => {
  const [name, sym, Z, , g, period] = pick(ELEMENTS.filter((e) => e[1] !== 'H'));
  const v = valence(g);
  if (Math.random() < 0.5) {
    const o = mc(String(v), [String(period), String(Z), String(8 - v), String(v + 1)], () => String(rnd(1, 8)));
    return {
      type: 'mc',
      stem: `How many valence electrons does an atom of ${name} (${sym}, group ${g}) have? Use the Rutherford-Bohr model.`,
      ...o,
      explanation: `${name[0].toUpperCase() + name.slice(1)} has ${Z} electrons, placed in ${period} shells. For main-group elements, the number of valence electrons equals the group number (groups 13-18 → subtract 10). <b>${v} valence electrons</b>. Its Lewis notation shows ${v} dots.`,
    };
  }
  const o = mc(String(period), [String(v), String(Z), String(period + 1)], () => String(rnd(1, 7)));
  return {
    type: 'mc',
    stem: `In the Rutherford-Bohr model of ${name} (Z = ${Z}), how many electron shells are occupied?`,
    ...o,
    explanation: `The number of occupied shells equals the element's <b>period</b> in the periodic table. ${name[0].toUpperCase() + name.slice(1)} is in period ${period} → <b>${period} shells</b>.`,
  };
});

def('ion', 'Material World', BOTH, 2, () => {
  const [name, sym, Z, , g] = pick(ELEMENTS.filter((e) => ionCharge(e[4]) !== undefined && e[1] !== 'H'));
  const q = ionCharge(g);
  const e = Z - q;
  const sup = { 1: '', 2: '²', 3: '³' }[Math.abs(q)];
  const ionSym = `${sym}${sup}${q > 0 ? '⁺' : '⁻'}`;
  const o = mc(`${ionSym} with ${e} electrons`, [
    `${sym}${sup}${q > 0 ? '⁻' : '⁺'} with ${Z + q} electrons`,
    `${ionSym} with ${Z} electrons`,
    `${ionSym} with ${Z + q} electrons`,
  ]);
  return {
    type: 'mc',
    stem: `An atom of ${name} (Z = ${Z}) forms its most stable ion. Which ion forms, and how many electrons does it have?`,
    ...o,
    explanation: `${name[0].toUpperCase() + name.slice(1)} has ${valence(g)} valence electron(s). Atoms gain or lose electrons to get a full outer shell like a noble gas: it ${q > 0 ? `loses ${q}` : `gains ${-q}`} electron(s) → charge ${q > 0 ? '+' : '−'}${Math.abs(q)}.<br>Electrons = ${Z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ${e}. Answer: <b>${ionSym}, ${e} electrons</b>.`,
  };
});

def('ph', 'Material World', BOTH, 1, () => {
  const a = rnd(1, 5), b = rnd(a + 2, Math.min(a + 4, 7));
  const times = 10 ** (b - a);
  const o = mc(`${times.toLocaleString('en-CA')} times more acidic`, [
    `${b - a} times more acidic`, `${((b - a) * 10).toLocaleString('en-CA')} times more acidic`,
    `${times.toLocaleString('en-CA')} times less acidic`,
  ]);
  return {
    type: 'mc',
    stem: `Solution A has a pH of ${a} and solution B has a pH of ${b}. Compared with solution B, solution A is…`,
    ...o,
    explanation: `The pH scale is logarithmic: each unit is a factor of 10. A difference of ${b - a} units = 10^${b - a} = <b>${times.toLocaleString('en-CA')} times</b>. Lower pH = more acidic, so A is more acidic.`,
  };
});

def('mass-conservation', 'Material World', BOTH, 2, () => {
  const k = pick([0.5, 1, 1.5, 2, 2.5, 3]);
  const r = pick([
    { eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O', R: [['methane', 16.04], ['oxygen', 64.0]], P: [['carbon dioxide', 44.01], ['water', 36.03]] },
    { eq: '2Mg + O₂ → 2MgO', R: [['magnesium', 48.62], ['oxygen', 32.0]], P: [['magnesium oxide', 80.62]] },
    { eq: 'NaOH + HCl → NaCl + H₂O', R: [['sodium hydroxide', 40.0], ['hydrochloric acid', 36.46]], P: [['sodium chloride', 58.44], ['water', 18.02]] },
  ]);
  const R = r.R.map(([n, m]) => [n, +(m * k).toFixed(2)]);
  const P = r.P.map(([n, m]) => [n, +(m * k).toFixed(2)]);
  const total = R.reduce((s, x) => s + x[1], 0);
  const unknown = P[P.length - 1];
  const known = P.slice(0, -1);
  const ans = total - known.reduce((s, x) => s + x[1], 0);
  return {
    type: 'num', answer: +fix(ans, 2), tol: 0.02, unit: 'g',
    stem: `In a closed container: ${r.eq}.<br>${R.map(([n, m]) => `${fmt(m)} g of ${n}`).join(' reacts completely with ')}${known.length ? `, producing ${known.map(([n, m]) => `${fmt(m)} g of ${n}`).join(', ')}` : ''}. What mass of ${unknown[0]} is produced?`,
    explanation: `Law of conservation of mass: total mass of reactants = total mass of products.<br>${R.map((x) => fmt(x[1])).join(' + ')} = ${fmt(total)} g${known.length ? ` → ${fmt(total)} − ${known.map((x) => fmt(x[1])).join(' − ')}` : ''} = <b>${fmt(ans, 2)} g</b>.`,
  };
});

// ---------------- Energy ----------------

def('heat', 'Energy & Forces', BOTH, 2, () => {
  const m = pick([100, 150, 200, 250, 300, 500, 750, 1000]);
  const Ti = pick([10, 15, 18, 20, 22, 25]);
  const dT = pick([10, 15, 20, 25, 30, 40, 50, 60]);
  const c = 4.19;
  const Q = m * c * dT;
  if (Math.random() < 0.6) return {
    type: 'num', answer: Math.round(Q), tol: Math.max(2, Q * 0.002), unit: 'J',
    stem: `How much thermal energy is needed to heat ${m} g of water from ${Ti} °C to ${Ti + dT} °C? (c<sub>water</sub> = 4.19 J/g·°C)`,
    explanation: `Q = m·c·ΔT = ${m} g × 4.19 J/g·°C × (${Ti + dT} − ${Ti}) °C = <b>${fmt(Q, 0)} J</b> (≈ ${fmt(Q / 1000, 1)} kJ).`,
  };
  return {
    type: 'num', answer: +fix(Ti + dT, 1), tol: 0.2, unit: '°C',
    stem: `${m} g of water at ${Ti} °C absorbs ${fmt(Q, 0)} J of energy. What is its final temperature? (c<sub>water</sub> = 4.19 J/g·°C)`,
    explanation: `ΔT = Q / (m·c) = ${fmt(Q, 0)} / (${m} × 4.19) = ${dT} °C.<br>Final temperature = ${Ti} + ${dT} = <b>${Ti + dT} °C</b>.`,
  };
});

def('efficiency', 'Energy & Forces', BOTH, 1, () => {
  const dev = pick([
    ['an incandescent light bulb', 'light', [5, 10]], ['an LED bulb', 'light', [30, 45]],
    ['an electric motor', 'mechanical energy', [70, 90]], ['a car engine', 'mechanical energy', [20, 35]],
  ]);
  const Ein = pick([200, 500, 800, 1000, 1200, 2000, 2500]);
  const eff = rnd(dev[2][0], dev[2][1]);
  const useful = (Ein * eff) / 100;
  return {
    type: 'num', answer: eff, tol: 0.5, unit: '%',
    stem: `${dev[0][0].toUpperCase() + dev[0].slice(1)} consumes ${Ein} J of energy and produces ${fmt(useful)} J of ${dev[1]}. What is its energy efficiency?`,
    explanation: `Efficiency = (useful energy / energy consumed) × 100 = (${fmt(useful)} / ${Ein}) × 100 = <b>${eff}%</b>. The other ${fmt(Ein - useful)} J is mostly lost as heat.`,
  };
});

// ATS: forces and mechanical energy
def('weight', 'Energy & Forces', ['ATS'], 1, () => {
  const m = pick([0.5, 2, 5, 12, 25, 40, 55, 70, 80]);
  return {
    type: 'num', answer: +fix(m * 9.8, 1), tol: 0.1, unit: 'N',
    stem: `What is the gravitational force (weight) acting on a ${m} kg object on Earth? (g = 9.8 N/kg)`,
    explanation: `F<sub>g</sub> = m·g = ${m} kg × 9.8 N/kg = <b>${fmt(m * 9.8, 1)} N</b>. Mass is in kg; weight is a force, in newtons.`,
  };
});

def('work', 'Energy & Forces', ['ATS'], 1, () => {
  const F = pick([20, 35, 50, 80, 120, 150, 200, 250]);
  const d = pick([0.5, 1.2, 2, 3, 4.5, 6, 10]);
  return {
    type: 'num', answer: +fix(F * d, 1), tol: 0.1, unit: 'J',
    stem: `A student pushes a box with a constant horizontal force of ${F} N over a distance of ${d} m in the direction of the force. How much work is done?`,
    explanation: `W = F × Δd (force parallel to motion) = ${F} N × ${d} m = <b>${fmt(F * d, 1)} J</b>.`,
  };
});

def('mech-energy', 'Energy & Forces', ['ATS'], 2, () => {
  if (Math.random() < 0.5) {
    const m = pick([0.2, 0.5, 1, 2, 5, 10]), h = pick([1.5, 2, 3, 5, 8, 12, 20]);
    const E = m * 9.8 * h;
    return {
      type: 'num', answer: +fix(E, 1), tol: 0.1, unit: 'J',
      stem: `A ${m} kg object sits on a shelf ${h} m above the floor. What is its gravitational potential energy relative to the floor? (g = 9.8 N/kg)`,
      explanation: `E<sub>p</sub> = m·g·h = ${m} × 9.8 × ${h} = <b>${fmt(E, 1)} J</b>.`,
    };
  }
  const m = pick([0.06, 0.15, 0.5, 2, 60, 1200]), v = pick([2, 4, 5, 10, 15, 20, 25]);
  const E = 0.5 * m * v * v;
  return {
    type: 'num', answer: +fix(E, 1), tol: Math.max(0.1, E * 0.001), unit: 'J',
    stem: `What is the kinetic energy of a ${m} kg object moving at ${v} m/s?`,
    explanation: `E<sub>k</sub> = ½·m·v² = 0.5 × ${m} × ${v}² = <b>${fmt(E, 1)} J</b>. Note that v is squared: doubling the speed quadruples E<sub>k</sub>.`,
  };
});

// ---------------- Technological World ----------------

def('gears', 'Technological World', BOTH, 2, () => {
  const T1 = pick([12, 15, 18, 20, 24, 30, 36, 40, 48, 60]);
  let T2; do T2 = pick([12, 15, 18, 20, 24, 30, 36, 40, 48, 60]); while (T2 === T1);
  const n1 = pick([30, 60, 90, 120, 150, 180, 240]);
  const n2 = (n1 * T1) / T2;
  if (Math.random() < 0.5) {
    const o = mc(T1 < T2 ? 'The speed decreases' : 'The speed increases', [T1 < T2 ? 'The speed increases' : 'The speed decreases', 'The speed stays the same', 'It depends only on the input force']);
    return {
      type: 'mc',
      stem: `In a gear train, the driver gear has ${T1} teeth and the driven gear has ${T2} teeth. What happens to the speed of rotation of the driven gear compared with the driver?`,
      ...o,
      explanation: `When the driver is ${T1 < T2 ? 'smaller' : 'larger'} than the driven gear, the speed ${T1 < T2 ? '<b>decreases</b> (and torque/force increases)' : '<b>increases</b>'}. Speed ratio = driver teeth / driven teeth = ${T1}/${T2}.`,
    };
  }
  return {
    type: 'num', answer: +fix(n2, 1), tol: 0.1, unit: 'rpm',
    stem: `A driver gear with ${T1} teeth turns at ${n1} rpm. It drives a gear with ${T2} teeth. At what speed does the driven gear turn?`,
    explanation: `n₂ = n₁ × (teeth on driver / teeth on driven) = ${n1} × ${T1}/${T2} = <b>${fmt(n2, 1)} rpm</b>. ${T1 < T2 ? 'Small gear driving a large one → slower.' : 'Large gear driving a small one → faster.'}`,
  };
});

def('tolerance', 'Technological World', BOTH, 1, () => {
  const nominal = pick([25, 40, 50, 75, 80, 120, 150]);
  const t = pick([0.1, 0.2, 0.25, 0.5, 1]);
  const lo = +(nominal - t).toFixed(2), hi = +(nominal + t).toFixed(2);
  const o = mc(`${fmt(lo)} mm to ${fmt(hi)} mm`, [
    `${nominal} mm to ${fmt(hi)} mm`, `${fmt(lo)} mm to ${nominal} mm`, `${fmt(nominal - 2 * t)} mm to ${fmt(nominal + 2 * t)} mm`,
  ]);
  return {
    type: 'mc',
    stem: `On a technical drawing, a dimension is written as ${nominal} ± ${t} mm. Which manufactured parts are acceptable?`,
    ...o,
    explanation: `The tolerance is the acceptable variation: ${nominal} − ${t} = ${fmt(lo)} mm and ${nominal} + ${t} = ${fmt(hi)} mm. Any part from <b>${fmt(lo)} mm to ${fmt(hi)} mm</b> is acceptable.`,
  };
});

// ---------------- Living World ----------------

def('density', 'Living World', BOTH, 1, () => {
  const sp = pick(['white-tailed deer', 'moose', 'snowshoe hares', 'red foxes', 'beavers']);
  const area = pick([20, 40, 50, 80, 120, 250]);
  const d = pick([0.5, 1.5, 2, 3, 4, 6]);
  const N = area * d;
  return {
    type: 'num', answer: d, tol: 0.01, unit: 'per km²',
    stem: `Biologists count ${N} ${sp} in a ${area} km² territory. What is the population density?`,
    explanation: `Density = number of individuals / area = ${N} / ${area} km² = <b>${d} individuals per km²</b>.`,
  };
});

export default G;
