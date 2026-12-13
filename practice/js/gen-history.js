// History of Québec and Canada: timeline-based generators.
// Chronological ordering is a core "intellectual operation" on the ministry exam.
import { pick, shuffle, mc } from './util.js';
import { HISTORY_PERIODS } from './catalog.js';

// [year, event]. `np` = leave out of "which period" questions (year is ambiguous between periods).
export const TIMELINE = [
  [1534, 'Jacques Cartier takes possession of territory at Gaspé in the name of the King of France'],
  [1600, 'A trading post is set up at Tadoussac'],
  [1608, 'Samuel de Champlain founds Québec'],
  [1627, 'The Company of One Hundred Associates is created'],
  [1642, 'Ville-Marie (Montréal) is founded'],
  [1663, 'Royal government is established in New France'],
  [1665, 'Intendant Jean Talon arrives in New France'],
  [1670, 'The Hudson\'s Bay Company is founded'],
  [1701, 'The Great Peace of Montréal is signed'],
  [1713, 'The Treaty of Utrecht is signed'],
  [1755, 'The deportation of the Acadians begins'],
  [1759, 'Battle of the Plains of Abraham', true],
  [1760, 'Capitulation of Montréal'],
  [1763, 'The Royal Proclamation is issued'],
  [1774, 'The Québec Act is passed'],
  [1791, 'The Constitutional Act divides the province into Upper and Lower Canada'],
  [1806, 'The newspaper Le Canadien is founded'],
  [1812, 'War breaks out between Great Britain and the United States'],
  [1834, 'The House of Assembly adopts the 92 Resolutions'],
  [1837, 'The Patriote rebellions break out'],
  [1839, 'Lord Durham submits his report'],
  [1840, 'The Act of Union is passed'],
  [1848, 'Responsible government is granted'],
  [1854, 'The seigneurial system is abolished'],
  [1867, 'Confederation: the British North America Act creates the Dominion of Canada'],
  [1876, 'The Indian Act is passed'],
  [1879, 'The National Policy is adopted'],
  [1885, 'Louis Riel is hanged'],
  [1896, 'Wilfrid Laurier becomes Prime Minister of Canada'],
  [1899, 'Canada sends volunteers to the South African (Boer) War'],
  [1910, 'Henri Bourassa founds the newspaper Le Devoir'],
  [1912, 'Ontario adopts Regulation 17, restricting French-language schooling'],
  [1917, 'The Military Service Act imposes conscription'],
  [1929, 'The stock market crash marks the start of the Great Depression'],
  [1931, 'The Statute of Westminster is adopted'],
  [1940, 'Women obtain the right to vote in Québec provincial elections'],
  [1942, 'A federal plebiscite is held on conscription'],
  [1944, 'Hydro-Québec is created'],
  [1948, 'The Refus global manifesto is published'],
  [1949, 'The Asbestos Strike takes place'],
  [1954, 'Québec creates its own provincial income tax'],
  [1960, 'Jean Lesage\'s Liberals are elected: the Quiet Revolution begins'],
  [1964, 'The Ministère de l\'Éducation is created'],
  [1967, 'Montréal hosts Expo 67'],
  [1968, 'The Parti Québécois is founded'],
  [1970, 'The October Crisis takes place'],
  [1975, 'The James Bay and Northern Québec Agreement is signed'],
  [1977, 'The Charter of the French Language (Bill 101) is adopted'],
  [1980, 'First referendum on sovereignty-association'],
  [1982, 'The Constitution is patriated, with the Canadian Charter of Rights and Freedoms'],
  [1987, 'The Meech Lake Accord is signed'],
  [1990, 'The Oka Crisis takes place'],
  [1992, 'The Charlottetown Accord is rejected in a referendum'],
  [1995, 'Second referendum on sovereignty'],
  [2002, 'The Paix des Braves agreement is signed with the Cree'],
];

const periodOf = (year) => HISTORY_PERIODS.find((p) => year >= p.from && year < p.to);
const topicOf = (year) => periodOf(year).topic;

// Choose n events whose years are at least `gap` apart (avoids near-ties).
function pickSpaced(n, gap, pool = TIMELINE) {
  for (let tries = 0; tries < 200; tries++) {
    const s = shuffle(pool).slice(0, n);
    const ys = s.map((e) => e[0]).sort((a, b) => a - b);
    if (ys.every((y, i) => i === 0 || y - ys[i - 1] >= gap)) return s;
  }
  return shuffle(pool).slice(0, n);
}

const G = [];
const def = (id, topic, difficulty, make) =>
  G.push({ id: `hist.${id}`, subject: 'history', topic, streams: ['HQC'], difficulty, make });

def('order', 'Chronology', 2, () => {
  // Sometimes stay inside a narrower window so it is harder.
  const narrow = Math.random() < 0.5;
  let pool = TIMELINE;
  if (narrow) {
    const start = pick(TIMELINE)[0];
    pool = TIMELINE.filter((e) => e[0] >= start - 40 && e[0] <= start + 60);
    if (pool.length < 6) pool = TIMELINE;
  }
  const events = pickSpaced(4, narrow ? 3 : 8, pool);
  const letters = ['A', 'B', 'C', 'D'];
  const labelled = events.map((e, i) => ({ L: letters[i], y: e[0], t: e[1] }));
  const sorted = [...labelled].sort((a, b) => a.y - b.y).map((e) => e.L);
  const right = sorted.join(' – ');
  const perms = new Set();
  while (perms.size < 12) perms.add(shuffle(letters).join(' – '));
  perms.delete(right);
  const o = mc(right, [sorted.slice().reverse().join(' – '), [sorted[1], sorted[0], sorted[2], sorted[3]].join(' – '), ...perms]);
  return {
    type: 'mc',
    stem: `Put the following events in chronological order:<ul class="events">${labelled.map((e) => `<li><b>${e.L}</b> ${e.t}</li>`).join('')}</ul>`,
    ...o,
    explanation: `Correct order: <b>${right}</b><br>${[...labelled].sort((a, b) => a.y - b.y).map((e) => `${e.L}: ${e.y}, ${e.t}`).join('<br>')}`,
  };
});

// Chronological order inside one period (only for periods with enough dated events).
for (const p of HISTORY_PERIODS) {
  const pool = TIMELINE.filter((e) => e[0] >= p.from && e[0] < p.to);
  if (pool.length < 5) continue;
  def(`order-${p.from}`, p.topic, 2, () => {
    const events = pickSpaced(4, 2, pool);
    const labelled = events.map((e, i) => ({ L: 'ABCD'[i], y: e[0], t: e[1] }));
    const sorted = [...labelled].sort((a, b) => a.y - b.y);
    const right = sorted.map((e) => e.L).join(' – ');
    const perms = new Set();
    while (perms.size < 12) perms.add(shuffle(['A', 'B', 'C', 'D']).join(' – '));
    perms.delete(right);
    const o = mc(right, [...perms]);
    return {
      type: 'mc',
      stem: `These events all took place during the period "${p.name}". Put them in chronological order:<ul class="events">${labelled.map((e) => `<li><b>${e.L}</b> ${e.t}</li>`).join('')}</ul>`,
      ...o,
      explanation: `Correct order: <b>${right}</b><br>${sorted.map((e) => `${e.L}: ${e.y}, ${e.t}`).join('<br>')}`,
    };
  });
}

def('first', 'Chronology', 1, () => {
  const events = pickSpaced(4, 5);
  const earliest = [...events].sort((a, b) => a[0] - b[0])[0];
  const ask = Math.random() < 0.5 ? 'first' : 'last';
  const target = ask === 'first' ? earliest : [...events].sort((a, b) => b[0] - a[0])[0];
  const o = mc(target[1], events.filter((e) => e !== target).map((e) => e[1]));
  return {
    type: 'mc',
    stem: `Which of these events happened <b>${ask}</b>?`,
    ...o,
    explanation: `${[...events].sort((a, b) => a[0] - b[0]).map((e) => `${e[0]}: ${e[1]}`).join('<br>')}`,
  };
});

def('period', 'Chronology', 2, () => {
  const [year, text] = pick(TIMELINE.filter((e) => !e[2]));
  const p = periodOf(year);
  const near = HISTORY_PERIODS.indexOf(p);
  const others = shuffle(HISTORY_PERIODS.filter((q) => q !== p))
    .sort((a, b) => Math.abs(HISTORY_PERIODS.indexOf(a) - near) - Math.abs(HISTORY_PERIODS.indexOf(b) - near))
    .slice(0, 3);
  const o = mc(p.name, others.map((q) => q.name));
  return {
    type: 'mc',
    stem: `In which period of the History of Québec and Canada program does this event take place?<br><i>"${text}."</i>`,
    ...o,
    explanation: `This happened in <b>${year}</b>, during <b>${p.name}</b>.`,
  };
});

// Expose period-topic lookup so the app can tag timeline questions with a period when useful.
export { topicOf };
export default G;
