// Top Tutors Prep — Sec 4 ministry exam practice. Single-page app, no build step.
import { SUBJECTS, PASS_MARK } from './catalog.js';
import { shuffle, pick, escapeHTML, textToHTML, parseNum, fmt } from './util.js';
import mathGens from './gen-math.js';
import sciGens from './gen-science.js';
import histGens from './gen-history.js';
import bankMath from './bank-math.js';
import bankSci from './bank-science.js';
import bankHist from './bank-history.js';

const BANK = [...bankMath, ...bankSci, ...bankHist];
const GENS = [...mathGens, ...sciGens, ...histGens];
const LETTERS = 'ABCD';
const STORE_KEY = 'ttprep.v1';
const API_URL = '/api/generate';

const app = document.getElementById('app');

// ---------------------------------------------------------------- storage

const defaults = () => ({ topics: {}, sessions: [], missed: [], streak: { day: null, count: 0 }, prefs: {}, active: null, lastResult: null });
function load() {
  try { return { ...defaults(), ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}') }; } catch { return defaults(); }
}
let db = load();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch { /* storage full or blocked */ }
}

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
function bumpStreak() {
  const t = today();
  if (db.streak.day === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  db.streak.count = db.streak.day === y.toLocaleDateString('en-CA') ? db.streak.count + 1 : 1;
  db.streak.day = t;
}

// ---------------------------------------------------------------- questions

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

// Give a question its shuffled choices and a stable key.
function prepare(raw) {
  const q = { ...raw };
  if (q.type === 'mc') {
    const order = shuffle(q.choices.map((_, i) => i));
    q.choices = order.map((i) => raw.choices[i]);
    q.answer = order.indexOf(raw.answer);
  }
  q.key = hash(`${q.stem}|${q.type === 'mc' ? raw.choices[raw.answer] : q.answer}`);
  return q;
}

const matches = (item, subject, stream, topics) =>
  item.subject === subject && item.streams.includes(stream) && topics.includes(item.topic);

function contentCount(subject, stream, topic) {
  const b = BANK.filter((q) => matches(q, subject, stream, [topic])).length;
  const g = GENS.filter((q) => matches(q, subject, stream, [topic])).length;
  return { bank: b, gens: g };
}

function buildLocal(subject, stream, topics, count) {
  const byTopic = {};
  for (const t of topics) {
    byTopic[t] = {
      bank: shuffle(BANK.filter((q) => matches(q, subject, stream, [t]))),
      gens: GENS.filter((g) => matches(g, subject, stream, [t])),
    };
  }
  let open = topics.filter((t) => byTopic[t].bank.length || byTopic[t].gens.length);
  const out = [], seen = new Set(), genUses = {};
  let guard = 0;
  while (out.length < count && open.length && guard++ < count * 30) {
    const t = pick(open), pool = byTopic[t];
    const useGen = pool.gens.length && (!pool.bank.length || Math.random() < 0.55);
    let q;
    if (useGen) {
      const g = pick(pool.gens);
      if ((genUses[g.id] || 0) >= 2 && pool.bank.length) continue;
      genUses[g.id] = (genUses[g.id] || 0) + 1;
      q = prepare({ ...g.make(), subject, topic: g.topic, streams: g.streams, difficulty: g.difficulty, source: 'gen' });
    } else if (pool.bank.length) {
      q = prepare({ ...pool.bank.pop(), source: 'bank' });
    } else {
      open = open.filter((x) => x !== t);
      continue;
    }
    if (seen.has(q.key)) continue;
    seen.add(q.key);
    out.push(q);
  }
  return out;
}

let aiStatus = null; // null = unknown, true/false once checked
async function checkAI() {
  if (aiStatus !== null) return aiStatus;
  try {
    const r = await fetch(API_URL, { method: 'GET' });
    const j = await r.json();
    aiStatus = Boolean(r.ok && j.configured);
  } catch { aiStatus = false; }
  return aiStatus;
}

async function buildAI(subject, stream, topics, count) {
  const batches = [];
  for (let left = count; left > 0; left -= 10) batches.push(Math.min(10, left));
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 120000);
  try {
    const sets = await Promise.all(batches.map(async (n) => {
      const r = await fetch(API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ subject, stream, topics, count: n }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || `Server error ${r.status}`);
      return j.questions || [];
    }));
    return sets.flat().map((q) => prepare({
      subject, streams: [stream], topic: q.topic, difficulty: 2, type: 'mc', source: 'ai',
      stem: textToHTML(q.stem), choices: q.choices.map(escapeHTML), answer: q.answer_index,
      explanation: textToHTML(q.explanation),
    }));
  } finally { clearTimeout(timer); }
}

// ---------------------------------------------------------------- stats

const statKey = (subject, topic) => `${subject}|${topic}`;
function topicStat(subject, topic) { return db.topics[statKey(subject, topic)] || { n: 0, c: 0 }; }

function grade(q, r) {
  if (r.value === null || r.value === '') return false;
  if (q.type === 'num') {
    const v = parseNum(r.value);
    return !Number.isNaN(v) && Math.abs(v - q.answer) <= (q.tol ?? 0.01) + 1e-9;
  }
  return r.value === q.answer;
}

// Count one answer in the long-term stats (once per question per session).
function record(s, i) {
  const q = s.questions[i], r = s.responses[i];
  if (r.recorded) return;
  r.recorded = true;
  r.correct = grade(q, r);
  const k = statKey(q.subject, q.topic);
  const st = db.topics[k] || { n: 0, c: 0 };
  st.n++; if (r.correct) st.c++;
  db.topics[k] = st;
  bumpStreak();
  const idx = db.missed.findIndex((m) => m.key === q.key);
  if (!r.correct && idx === -1) {
    db.missed.unshift({ ...q, stream: s.stream });
    db.missed = db.missed.slice(0, 80);
  } else if (r.correct && idx !== -1) {
    db.missed.splice(idx, 1);
  }
}

// ---------------------------------------------------------------- helpers

function toast(msg, ms = 4000) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
const colorFor = (p) => (p >= 75 ? 'var(--green)' : p >= PASS_MARK ? 'var(--gold)' : 'var(--red)');
const clock = (sec) => {
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return `${h ? `${h}:` : ''}${String(m).padStart(h ? 2 : 1, '0')}:${String(s).padStart(2, '0')}`;
};
const streamName = (subject, stream) => SUBJECTS[subject]?.streams[stream] || stream;
function answerText(q) {
  if (q.type === 'num') return `${fmt(q.answer, 4).replace('-', '−')}${q.unit ? ` ${q.unit}` : ''}`;
  return `${LETTERS[q.answer]}. ${q.choices[q.answer]}`;
}
function yourText(q, r) {
  if (r.value === null || r.value === '') return 'No answer';
  if (q.type === 'num') return `${escapeHTML(r.value)}${q.unit ? ` ${q.unit}` : ''}`;
  return `${LETTERS[r.value]}. ${q.choices[r.value]}`;
}
function totals() {
  let n = 0, c = 0;
  for (const st of Object.values(db.topics)) { n += st.n; c += st.c; }
  return { n, c };
}

// ---------------------------------------------------------------- views: home

function viewHome() {
  const { n, c } = totals();
  const s = db.active;
  app.innerHTML = `<main>
    <section class="hero">
      <div>
        <p class="eyebrow">Free practice · Secondary 4 · Québec</p>
        <h1>Ace your Sec 4 <em>ministry exams</em>.</h1>
        <p class="lead">Unlimited ministry-style questions in Math, Science and History, written by our tutors and generated by AI. Get instant step-by-step explanations, take timed mock exams, and see exactly which topics to work on.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/subject/math">Start with Math</a>
          <a class="btn btn-ghost" href="#/progress">See my progress</a>
        </div>
      </div>
      <div class="stat-card">
        <h2>Your practice</h2>
        <div class="stats">
          <div><b>${n}</b><span>Questions</span></div>
          <div><b>${n ? `${pct(c, n)}%` : '–'}</b><span>Accuracy</span></div>
          <div><b>${db.streak.count || 0}</b><span>Day streak</span></div>
        </div>
        <p>${n ? `Pass mark on ministry exams: ${PASS_MARK}%. ${pct(c, n) >= PASS_MARK ? 'You are above it. Keep pushing!' : 'Keep practising to get above it.'}` : 'Your stats are saved on this device. No account needed.'}</p>
      </div>
    </section>

    ${s ? `<div class="resume"><div><b>You have a session in progress</b><br><span class="note">${SUBJECTS[s.subject]?.name || 'Mistake review'} · question ${s.current + 1} of ${s.questions.length}</span></div>
      <div style="display:flex;gap:.5rem"><button class="btn btn-ghost btn-small" data-act="discard">Discard</button><a class="btn btn-gold btn-small" href="#/session">Resume →</a></div></div>` : ''}

    <h2 class="section-title">Choose a subject</h2>
    <div class="subjects">
      ${Object.entries(SUBJECTS).map(([id, sub]) => {
        const st = sub.topics.map((t) => topicStat(id, t.id)).reduce((a, b) => ({ n: a.n + b.n, c: a.c + b.c }), { n: 0, c: 0 });
        return `<article class="subject">
          <div class="icon" aria-hidden="true">${sub.icon}</div>
          <h3>${sub.name}</h3><div class="fr">${sub.fr}</div>
          <p>${sub.blurb}</p>
          <div class="meta">${st.n ? `${st.n} answered · ${pct(st.c, st.n)}% correct` : `${sub.topics.length} topics`}</div>
          <a class="btn btn-primary" href="#/subject/${id}">Practise ${sub.name.split(' ')[0]} →</a>
        </article>`;
      }).join('')}
    </div>

    ${db.missed.length ? `<div class="resume" style="background:var(--white);border-color:var(--border)"><div><b>Review your mistakes</b><br><span class="note">${db.missed.length} question${db.missed.length > 1 ? 's' : ''} you got wrong. Get them right to clear them.</span></div>
      <button class="btn btn-primary btn-small" data-act="review-missed">Review mistakes →</button></div>` : ''}

    <h2 class="section-title">How it works</h2>
    <div class="how">
      <div><b>1. Pick a subject & program</b><span>CST, TS or SN in math; ST or ATS in science; History of Québec and Canada.</span></div>
      <div><b>2. Choose your topics</b><span>Focus on what you find hard, or mix everything like the real exam.</span></div>
      <div><b>3. Tutor or exam mode</b><span>Instant explanations after each question, or a timed mock exam.</span></div>
      <div><b>4. Track your progress</b><span>Mastery by topic, a list of your mistakes, and your daily streak.</span></div>
    </div>
    <p class="note">Practice questions are modelled on the Québec Secondary 4 programs. They are not official ministry exam questions. AI-generated questions can contain mistakes: if something looks wrong, ask your tutor.</p>
  </main>
  <footer class="site">© Top Tutors MTL · Montréal, QC · <a href="../index.html">toptutorsmtl.com</a></footer>`;
}

// ---------------------------------------------------------------- views: setup

function prefsFor(subject) {
  const sub = SUBJECTS[subject];
  const p = db.prefs[subject] || {};
  return {
    stream: sub.streams[p.stream] ? p.stream : Object.keys(sub.streams)[0],
    topics: (p.topics || sub.topics.map((t) => t.id)).filter((t) => sub.topics.some((x) => x.id === t)),
    count: p.count || 20,
    mode: p.mode || 'tutor',
    source: p.source || 'local',
  };
}

function viewSetup(subject) {
  const sub = SUBJECTS[subject];
  if (!sub) { location.hash = '#/'; return; }
  const p = prefsFor(subject);
  const streams = Object.entries(sub.streams);
  app.innerHTML = `<main>
    <a class="back" href="#/">← All subjects</a>
    <p class="eyebrow">${sub.fr}</p>
    <h1 class="section-title" style="font-size:2rem">${sub.name}</h1>
    <form class="setup" id="setup">
      <div>
        ${streams.length > 1 ? `<div class="panel"><h2>Your program</h2><div class="chips">
          ${streams.map(([id, label]) => `<label class="chip"><input type="radio" name="stream" value="${id}" ${id === p.stream ? 'checked' : ''}><span>${label}</span></label>`).join('')}
        </div></div>` : `<input type="hidden" name="stream" value="${streams[0][0]}">`}

        <div class="panel">
          <div class="row-between"><h2>Topics</h2><span><button type="button" class="link" data-act="all">All</button> · <button type="button" class="link" data-act="none">None</button></span></div>
          <div class="topics" id="topics"></div>
          ${subject === 'history' ? '<p class="note" style="margin-top:.8rem">Periods marked "Sec 3" are review from last year. Check with your teacher which periods your ministry exam covers.</p>' : ''}
        </div>

        <div class="panel">
          <h2>Mode</h2>
          <label class="option"><input type="radio" name="mode" value="tutor" ${p.mode === 'tutor' ? 'checked' : ''}><span><b>Tutor mode</b><small>Check each answer and read the explanation right away. Best for learning.</small></span></label>
          <label class="option"><input type="radio" name="mode" value="exam" ${p.mode === 'exam' ? 'checked' : ''}><span><b>Timed mock exam</b><small>${Math.round(sub.secondsPerQuestion / 6) / 10} min per question, no feedback until you submit. Best for exam practice.</small></span></label>
        </div>

        <div class="panel">
          <h2>Questions</h2>
          <div class="chips" style="margin-bottom:1rem">
            ${[10, 20, 30, 40].map((n) => `<label class="chip"><input type="radio" name="count" value="${n}" ${n === p.count ? 'checked' : ''}><span>${n} questions</span></label>`).join('')}
          </div>
          <label class="option"><input type="radio" name="source" value="local" ${p.source !== 'ai' ? 'checked' : ''}><span><b>Top Tutors question bank</b><small>Tutor-written questions plus auto-generated problems with new numbers every time. Instant.</small></span></label>
          <label class="option" id="ai-option"><input type="radio" name="source" value="ai" ${p.source === 'ai' ? 'checked' : ''}><span><b>Brand-new AI questions <span class="ai-badge">Claude</span></b><small id="ai-note">Claude writes a fresh set of ministry-style questions for you. Takes about 20–60 seconds.</small></span></label>
        </div>
      </div>

      <aside class="panel summary">
        <h2>Your session</h2>
        <dl id="summary"></dl>
        <button class="btn btn-gold" type="submit" id="start">Start practising →</button>
        <p class="note" style="margin-top:.8rem">Tip: use keys A–D to answer, Enter to continue, F to flag.</p>
      </aside>
    </form>
  </main>`;

  const form = document.getElementById('setup');
  const readForm = () => {
    const fd = new FormData(form);
    return {
      stream: fd.get('stream'), mode: fd.get('mode'), count: Number(fd.get('count')),
      source: fd.get('source'), topics: fd.getAll('topic'),
    };
  };
  const drawTopics = (keepChecked) => {
    const stream = new FormData(form).get('stream');
    const checked = keepChecked ?? p.topics;
    document.getElementById('topics').innerHTML = sub.topics.map((t) => {
      const c = contentCount(subject, stream, t.id);
      if (!c.bank && !c.gens) return '';
      const st = topicStat(subject, t.id);
      return `<label class="topic"><input type="checkbox" name="topic" value="${t.id}" ${checked.includes(t.id) ? 'checked' : ''}>
        <span style="flex:1"><b>${t.id}${t.sec3 ? ' <span class="note">(Sec 3)</span>' : ''}</b>
        <small>${t.fr} · ${c.gens ? 'unlimited' : `${c.bank} questions`}${st.n ? ` · ${pct(st.c, st.n)}% (${st.n})` : ''}</small>
        <span class="mastery"><i style="width:${st.n ? pct(st.c, st.n) : 0}%;background:${colorFor(pct(st.c, st.n))}"></i></span></span></label>`;
    }).join('');
  };
  const drawSummary = () => {
    const f = readForm();
    db.prefs[subject] = f; save();
    const time = f.mode === 'exam' ? clock(f.count * sub.secondsPerQuestion) : 'Untimed';
    document.getElementById('summary').innerHTML = `
      <dt>Program</dt><dd>${f.stream}</dd>
      <dt>Topics</dt><dd>${f.topics.length} of ${sub.topics.length}</dd>
      <dt>Questions</dt><dd>${f.count}</dd>
      <dt>Mode</dt><dd>${f.mode === 'exam' ? 'Mock exam' : 'Tutor'}</dd>
      <dt>Time</dt><dd>${time}</dd>
      <dt>Source</dt><dd>${f.source === 'ai' ? 'AI (Claude)' : 'Question bank'}</dd>`;
    document.getElementById('start').disabled = !f.topics.length;
  };
  drawTopics();
  drawSummary();

  form.addEventListener('change', (e) => {
    if (e.target.name === 'stream') drawTopics(readForm().topics);
    drawSummary();
  });
  form.addEventListener('click', (e) => {
    const act = e.target.dataset.act;
    if (act === 'all' || act === 'none') {
      form.querySelectorAll('input[name=topic]').forEach((i) => { i.checked = act === 'all'; });
      drawSummary();
    }
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = readForm();
    if (!f.topics.length) return;
    await startSession({ subject, ...f });
  });

  checkAI().then((ok) => {
    if (ok) return;
    const opt = document.getElementById('ai-option');
    if (!opt) return;
    const input = opt.querySelector('input');
    input.disabled = true;
    if (input.checked) { form.querySelector('input[name=source][value=local]').checked = true; drawSummary(); }
    opt.style.opacity = '.55';
    document.getElementById('ai-note').textContent = 'Not switched on for this website yet. The question bank works offline and never runs out.';
  });
}

async function startSession(cfg) {
  let questions;
  if (cfg.source === 'ai') {
    app.innerHTML = `<main><div class="loading"><div class="spinner"></div><h2 class="serif">Claude is writing your questions…</h2><p class="note">${cfg.count} ${SUBJECTS[cfg.subject].name} questions · ${cfg.stream}. This can take up to a minute.</p></div></main>`;
    try {
      questions = await buildAI(cfg.subject, cfg.stream, cfg.topics, cfg.count);
      if (!questions.length) throw new Error('No questions returned');
    } catch (err) {
      toast(`AI questions are unavailable right now (${err.message}). Using the question bank instead.`, 6000);
      questions = buildLocal(cfg.subject, cfg.stream, cfg.topics, cfg.count);
      cfg.source = 'local';
    }
  } else {
    questions = buildLocal(cfg.subject, cfg.stream, cfg.topics, cfg.count);
  }
  if (!questions.length) { toast('No questions match those topics yet. Pick more topics.'); viewSetup(cfg.subject); return; }
  if (questions.length < cfg.count) toast(`Only ${questions.length} questions are available for these topics. Add topics for a longer set.`);
  launch(cfg, questions);
}

function launch(cfg, questions) {
  const sub = SUBJECTS[cfg.subject];
  db.active = {
    id: Date.now(), subject: cfg.subject, stream: cfg.stream, mode: cfg.mode, source: cfg.source, topics: cfg.topics,
    questions, responses: questions.map(() => ({ value: null, checked: false, correct: null, flagged: false, struck: [] })),
    current: 0, elapsed: 0, timeLimit: cfg.mode === 'exam' ? questions.length * (sub?.secondsPerQuestion || 90) : null,
  };
  save();
  if (location.hash === '#/session') route(); else location.hash = '#/session';
}

// ---------------------------------------------------------------- views: session

let tick = null;
function stopTimer() { clearInterval(tick); tick = null; }
function startTimer() {
  stopTimer();
  tick = setInterval(() => {
    const s = db.active;
    if (!s) return stopTimer();
    s.elapsed++;
    if (s.elapsed % 5 === 0) save();
    drawTimer();
    if (s.timeLimit && s.elapsed >= s.timeLimit) { toast("Time's up! Your exam was submitted."); finish(); }
  }, 1000);
}
function drawTimer() {
  const el = document.getElementById('timer');
  const s = db.active;
  if (!el || !s) return;
  if (s.timeLimit) {
    const left = s.timeLimit - s.elapsed;
    el.textContent = `⏱ ${clock(left)}`;
    el.classList.toggle('low', left <= 60);
  } else {
    el.textContent = `⏱ ${clock(s.elapsed)}`;
  }
}

function viewSession() {
  if (!db.active) { location.hash = '#/'; return; }
  renderSession();
  startTimer();
}

function renderSession() {
  const s = db.active;
  const i = s.current, q = s.questions[i], r = s.responses[i];
  const n = s.questions.length;
  const tutor = s.mode === 'tutor';
  const locked = tutor && r.checked;
  const done = s.responses.filter((x) => (tutor ? x.checked : x.value !== null && x.value !== '')).length;
  const hasValue = r.value !== null && r.value !== '';

  let answerArea;
  if (q.type === 'mc') {
    answerArea = `<div class="choices" role="radiogroup" aria-label="Answer choices">${q.choices.map((c, k) => {
      const cls = ['choice'];
      if (r.value === k) cls.push('selected');
      if (locked && k === q.answer) cls.push('correct');
      if (locked && k === r.value && k !== q.answer) cls.push('wrong');
      if (r.struck.includes(k)) cls.push('struck');
      return `<div class="choice-wrap"><button type="button" class="${cls.join(' ')}" data-choice="${k}" role="radio" aria-checked="${r.value === k}" ${locked ? 'disabled' : ''}>
        <span class="letter">${LETTERS[k]}</span><span class="ctext">${c}</span></button>
        ${locked ? '' : `<button type="button" class="strike-btn" data-strike="${k}" title="Cross out this choice" aria-label="Cross out choice ${LETTERS[k]}">✕</button>`}</div>`;
    }).join('')}</div>`;
  } else {
    answerArea = `<div class="numeric ${locked ? (r.correct ? 'correct' : 'wrong') : ''}">
      <label class="sr-only" for="num-in">Your answer</label>
      <input id="num-in" inputmode="decimal" autocomplete="off" placeholder="Your answer" value="${escapeHTML(r.value ?? '')}" ${locked ? 'disabled' : ''}>
      ${q.unit ? `<span class="unit">${q.unit}</span>` : ''}</div>
      <p class="hint">Type a number. A comma or a period both work for decimals.</p>`;
  }

  let primary;
  if (tutor && !r.checked) primary = `<button class="btn btn-primary" data-act="check" ${hasValue ? '' : 'disabled'}>Check answer</button>`;
  else if (i === n - 1) primary = `<button class="btn btn-gold" data-act="${tutor ? 'finish' : 'nav'}">${tutor ? 'See my results' : 'Review & submit'}</button>`;
  else primary = `<button class="btn btn-primary" data-act="next">Next →</button>`;

  const exp = locked ? `<aside class="exp ${r.correct ? 'good' : 'bad'}">
      <h3 class="${r.correct ? 'verdict-good' : 'verdict-bad'}">${r.correct ? '✓ Correct!' : '✗ Not quite'}</h3>
      <div class="answer-line">Answer: <b>${answerText(q)}</b>${r.correct ? '' : `<br>You answered: ${yourText(q, r)}`}</div>
      <div class="body">${q.explanation}</div>
      ${q.source === 'ai' ? '<p class="ai-warn">This question was written by AI (Claude). If the answer looks wrong, tell your tutor.</p>' : ''}
    </aside>` : '';

  app.innerHTML = `<div class="exam">
    <div class="exam-bar">
      <div class="title">${SUBJECTS[s.subject]?.name || 'Review'}<small>${streamName(s.subject, s.stream)} · ${tutor ? 'Tutor mode' : 'Mock exam'}</small></div>
      <div class="center"><span>${i + 1} / ${n}</span><span class="timer" id="timer"></span></div>
      <div style="display:flex;gap:.4rem">
        <button class="bar-btn ${r.flagged ? 'on' : ''}" data-act="flag" aria-pressed="${r.flagged}">⚑ Flag</button>
        <button class="bar-btn" data-act="nav">Questions</button>
        <button class="bar-btn" data-act="exit">Exit</button>
      </div>
    </div>
    <div class="progress-line"><i style="width:${(done / n) * 100}%"></i></div>
    <div class="exam-body ${locked ? 'with-exp' : ''}">
      <section class="qcard" aria-label="Question ${i + 1}">
        <div class="qmeta"><span class="tag">${q.topic}</span>${q.source === 'ai' ? '<span class="tag gold">AI-generated</span>' : ''}${r.flagged ? '<span class="tag gold">⚑ Flagged</span>' : ''}</div>
        <div class="stem">${q.stem}</div>
        ${q.figure || ''}
        ${answerArea}
      </section>
      ${exp}
    </div>
    <div class="exam-foot">
      <button class="btn btn-ghost" data-act="prev" ${i === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="kbd-hint">A–D to choose · Enter to ${tutor ? 'check / continue' : 'continue'} · F to flag · right-click a choice to cross it out</span>
      <div class="mid">${primary}</div>
    </div>
  </div>`;
  drawTimer();
  const input = document.getElementById('num-in');
  if (input && !locked) {
    input.addEventListener('input', () => {
      r.value = input.value.trim() === '' ? null : input.value;
      const btn = app.querySelector('[data-act=check]');
      if (btn) btn.disabled = r.value === null;
      save();
    });
    if (!matchMedia('(hover: none)').matches) input.focus();
  }
  if (locked) app.querySelector('.exp')?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
}

function go(i) {
  const s = db.active;
  s.current = Math.max(0, Math.min(s.questions.length - 1, i));
  save();
  renderSession();
  window.scrollTo(0, 0);
}

function check() {
  const s = db.active, i = s.current, r = s.responses[i];
  if (r.value === null || r.value === '' || r.checked) return;
  if (s.questions[i].type === 'num' && Number.isNaN(parseNum(r.value))) { toast('Please enter a number (for example 12.5).'); return; }
  r.checked = true;
  record(s, i);
  save();
  renderSession();
}

function ask(message, okLabel = 'OK', danger = false) {
  return new Promise((resolve) => {
    document.querySelector('.modal-bg.ask')?.remove();
    const bg = document.createElement('div');
    bg.className = 'modal-bg ask';
    bg.innerHTML = `<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="ask-msg">
      <p id="ask-msg" style="font-size:1rem;color:var(--navy)">${escapeHTML(message)}</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" data-ans="0">Cancel</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-gold'}" data-ans="1">${escapeHTML(okLabel)}</button>
      </div></div>`;
    const done = (v) => { bg.remove(); document.removeEventListener('keydown', onKey, true); resolve(v); };
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); done(false); } };
    bg.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ans]');
      if (e.target === bg) done(false); else if (b) done(b.dataset.ans === '1');
    });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(bg);
    bg.querySelector('[data-ans="1"]').focus();
  });
}

function showNavigator() {
  const s = db.active, tutor = s.mode === 'tutor';
  const unanswered = s.responses.filter((r) => r.value === null || r.value === '').length;
  const flagged = s.responses.filter((r) => r.flagged).length;
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="nav-title">
    <h2 id="nav-title">${tutor ? 'Questions' : 'Review your exam'}</h2>
    <p>${unanswered ? `${unanswered} unanswered` : 'All questions answered'}${flagged ? ` · ${flagged} flagged` : ''}. Click a number to jump to it.</p>
    <div class="grid-nav">${s.responses.map((r, k) => {
      const cls = [];
      if (tutor && r.checked) cls.push(r.correct ? 'is-correct' : 'is-wrong');
      else if (r.value !== null && r.value !== '') cls.push('answered');
      if (r.flagged) cls.push('flagged');
      if (k === s.current) cls.push('current');
      return `<button class="${cls.join(' ')}" data-goto="${k}" aria-label="Question ${k + 1}${r.flagged ? ', flagged' : ''}">${k + 1}</button>`;
    }).join('')}</div>
    <div class="legend"><span>⚑ flagged</span>${tutor ? '<span style="color:var(--green)">■ correct</span><span style="color:var(--red)">■ incorrect</span>' : '<span style="color:var(--navy)">■ answered</span>'}<span>□ not answered</span></div>
    <div class="modal-actions">
      <button class="btn btn-ghost" data-act="close">Back to question</button>
      <button class="btn btn-gold" data-act="finish">${tutor ? 'End session' : 'Submit exam'}</button>
    </div></div>`;
  bg.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (e.target === bg || t?.dataset.act === 'close') bg.remove();
    else if (t?.dataset.goto) { bg.remove(); go(Number(t.dataset.goto)); }
    else if (t?.dataset.act === 'finish') {
      if (!tutor && unanswered) {
        ask(`You have ${unanswered} unanswered question(s). Submit anyway?`, 'Submit exam').then((ok) => { if (ok) { bg.remove(); finish(); } });
        return;
      }
      bg.remove(); finish();
    }
  });
  document.body.appendChild(bg);
  bg.querySelector('[data-act=close]').focus();
}

function finish() {
  const s = db.active;
  if (!s) return;
  stopTimer();
  s.questions.forEach((_, i) => {
    const r = s.responses[i];
    // In tutor mode, only questions the student checked count; skipped ones are just skipped.
    if (s.mode === 'exam' || r.checked) record(s, i);
    else r.correct = r.value === null || r.value === '' ? null : grade(s.questions[i], r);
  });
  const counted = s.responses.filter((r) => r.recorded);
  const correct = counted.filter((r) => r.correct).length;
  db.sessions.unshift({
    date: new Date().toISOString(), subject: s.subject, stream: s.stream, mode: s.mode, source: s.source,
    n: counted.length, correct, total: s.questions.length, elapsed: s.elapsed,
  });
  db.sessions = db.sessions.slice(0, 50);
  db.lastResult = s;
  db.active = null;
  save();
  location.hash = '#/results';
}

// ---------------------------------------------------------------- views: results

function viewResults() {
  const s = db.lastResult;
  if (!s) { location.hash = '#/'; return; }
  const counted = s.responses.filter((r) => r.recorded);
  const correct = counted.filter((r) => r.correct).length;
  const p = pct(correct, counted.length);
  const pass = p >= PASS_MARK;
  const byTopic = {};
  s.questions.forEach((q, i) => {
    const r = s.responses[i];
    if (!r.recorded) return;
    const t = (byTopic[q.topic] ||= { n: 0, c: 0 });
    t.n++; if (r.correct) t.c++;
  });
  const wrong = s.questions.filter((_, i) => s.responses[i].recorded && !s.responses[i].correct);
  const weakest = Object.entries(byTopic).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n)[0];
  const subName = SUBJECTS[s.subject]?.name || 'Review';

  app.innerHTML = `<main>
    <section class="result-hero">
      <div class="ring" style="background:conic-gradient(${colorFor(p)} ${p * 3.6}deg, var(--cream-dark) 0)"><b>${p}<small>%</small></b></div>
      <div>
        <span class="pill ${pass ? 'pass' : 'fail'}">${pass ? `Above the ${PASS_MARK}% pass mark` : `Below the ${PASS_MARK}% pass mark`}</span>
        <h1>${p >= 85 ? 'Excellent work!' : pass ? 'Nice job!' : 'Keep going, you\'re learning.'}</h1>
        <p>${correct} of ${counted.length} correct${counted.length < s.questions.length ? ` (${s.questions.length - counted.length} skipped)` : ''} · ${subName} · ${streamName(s.subject, s.stream)} · ${clock(s.elapsed)}${weakest && weakest[1].c < weakest[1].n ? `<br>Focus next on <b>${weakest[0]}</b>.` : ''}</p>
      </div>
    </section>
    <div class="actions">
      ${wrong.length ? '<button class="btn btn-primary" data-act="retry-wrong">Retry the ones I missed</button>' : ''}
      ${SUBJECTS[s.subject] ? `<a class="btn btn-gold" href="#/subject/${s.subject}">New practice set</a>` : ''}
      <a class="btn btn-ghost" href="#/">Home</a>
    </div>
    <div class="panel"><h2>By topic</h2><div class="bars">
      ${Object.entries(byTopic).map(([t, v]) => {
        const tp = pct(v.c, v.n);
        return `<div class="bar-row"><span>${t}</span><div class="track"><i style="width:${tp}%;background:${colorFor(tp)}"></i></div><span class="pct">${v.c}/${v.n}</span></div>`;
      }).join('') || '<p class="note">No answers recorded.</p>'}
    </div></div>
    <div class="panel"><h2>Review every question</h2><div class="review-list">
      ${s.questions.map((q, i) => {
        const r = s.responses[i];
        const state = !r.recorded ? 'skip' : r.correct ? 'ok' : 'no';
        const plain = q.stem.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        return `<details class="review-item"><summary><span class="mark ${state}">${state === 'ok' ? '✓' : state === 'no' ? '✗' : '–'}</span>
          <span class="q-preview"><small>Q${i + 1} · ${q.topic}${r.flagged ? ' · ⚑ flagged' : ''}</small>${escapeHTML(plain.length > 140 ? `${plain.slice(0, 140)}…` : plain)}</span></summary>
          <div class="detail"><div class="stem" style="font-size:.95rem;color:var(--text)">${q.stem}</div>${q.figure || ''}
          <div class="answer-line">Correct answer: <b>${answerText(q)}</b><br>Your answer: ${yourText(q, r)}</div>
          <div>${q.explanation}</div></div></details>`;
      }).join('')}
    </div></div>
    <div class="cta-band"><div><h3>Want to lock in that ${PASS_MARK}%+?</h3><p>Our Ministry Exam Prep Camp and 1-on-1 tutors go over exactly the topics you missed, with real exam strategies.</p></div>
      <a class="btn btn-gold" href="../index.html#contact">Book a tutor →</a></div>
  </main>`;
}

// ---------------------------------------------------------------- views: progress

function viewProgress() {
  const { n, c } = totals();
  app.innerHTML = `<main>
    <p class="eyebrow">Saved on this device</p>
    <h1 class="section-title" style="font-size:2rem">My progress</h1>
    <div class="stat-card" style="margin-bottom:1.5rem"><div class="stats">
      <div><b>${n}</b><span>Questions</span></div>
      <div><b>${n ? `${pct(c, n)}%` : '–'}</b><span>Accuracy</span></div>
      <div><b>${db.streak.count || 0}</b><span>Day streak</span></div>
    </div></div>
    ${Object.entries(SUBJECTS).map(([id, sub]) => {
      const rows = sub.topics.map((t) => ({ t, st: topicStat(id, t.id) })).filter((x) => x.st.n);
      if (!rows.length) return '';
      return `<div class="panel"><div class="row-between"><h2>${sub.name}</h2><a class="btn btn-ghost btn-small" href="#/subject/${id}">Practise</a></div><div class="bars">
        ${rows.map(({ t, st }) => {
          const tp = pct(st.c, st.n);
          return `<div class="bar-row"><span>${t.id}</span><div class="track"><i style="width:${tp}%;background:${colorFor(tp)}"></i></div><span class="pct">${tp}%</span></div>`;
        }).join('')}</div></div>`;
    }).join('') || '<div class="panel"><p>No answers yet. <a href="#/">Start a practice set</a> and your mastery by topic will show up here.</p></div>'}
    ${db.sessions.length ? `<div class="panel"><h2>Recent sessions</h2><div style="overflow-x:auto"><table class="table">
      <thead><tr><th>Date</th><th>Subject</th><th>Mode</th><th>Score</th><th>Time</th></tr></thead><tbody>
      ${db.sessions.slice(0, 15).map((x) => `<tr><td>${new Date(x.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}</td>
        <td>${SUBJECTS[x.subject]?.name || 'Mistake review'} <span class="note">${x.stream && SUBJECTS[x.subject] ? x.stream : ''}</span></td>
        <td>${x.mode === 'exam' ? 'Mock exam' : 'Tutor'}${x.source === 'ai' ? ' · AI' : ''}</td>
        <td><b style="color:${colorFor(pct(x.correct, x.n))}">${pct(x.correct, x.n)}%</b> <span class="note">${x.correct}/${x.n}</span></td><td>${clock(x.elapsed)}</td></tr>`).join('')}
      </tbody></table></div></div>` : ''}
    <p style="margin-top:1.5rem"><button class="link" data-act="reset">Reset all my progress</button></p>
  </main>`;
}

// ---------------------------------------------------------------- events

app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act],[data-choice],[data-strike]');
  if (!el) return;
  const s = db.active;
  if (el.dataset.choice !== undefined && s) {
    const r = s.responses[s.current];
    if (s.mode === 'tutor' && r.checked) return;
    const k = Number(el.dataset.choice);
    r.value = k;
    r.struck = r.struck.filter((x) => x !== k);
    save(); renderSession();
    return;
  }
  if (el.dataset.strike !== undefined && s) { toggleStrike(Number(el.dataset.strike)); return; }
  switch (el.dataset.act) {
    case 'check': check(); break;
    case 'next': go(s.current + 1); break;
    case 'prev': go(s.current - 1); break;
    case 'flag': s.responses[s.current].flagged = !s.responses[s.current].flagged; save(); renderSession(); break;
    case 'nav': showNavigator(); break;
    case 'finish': finish(); break;
    case 'exit':
      ask('Leave this session? Your answers are saved and you can resume from the home page.', 'Leave').then((ok) => { if (ok) { save(); location.hash = '#/'; } });
      break;
    case 'discard':
      ask('Discard the session in progress?', 'Discard', true).then((ok) => { if (ok) { db.active = null; save(); route(); } });
      break;
    case 'review-missed': {
      const qs = shuffle(db.missed).slice(0, 20).map((q) => ({ ...q }));
      launch({ subject: 'review', stream: 'Mixed', mode: 'tutor', source: 'review', topics: [] }, qs);
      break;
    }
    case 'retry-wrong': {
      const last = db.lastResult;
      const qs = last.questions.filter((_, i) => last.responses[i].recorded && !last.responses[i].correct).map((q) => ({ ...q }));
      launch({ subject: last.subject, stream: last.stream, mode: 'tutor', source: 'retry', topics: last.topics }, qs);
      break;
    }
    case 'reset':
      ask('Erase all your saved progress, stats and mistakes on this device?', 'Erase everything', true).then((ok) => {
        if (ok) { db = { ...defaults(), prefs: db.prefs }; save(); route(); }
      });
      break;
    default:
  }
});

function toggleStrike(k) {
  const s = db.active, r = s.responses[s.current];
  if (s.mode === 'tutor' && r.checked) return;
  r.struck = r.struck.includes(k) ? r.struck.filter((x) => x !== k) : [...r.struck, k];
  if (r.value === k && r.struck.includes(k)) r.value = null;
  save(); renderSession();
}

app.addEventListener('contextmenu', (e) => {
  const c = e.target.closest('[data-choice]');
  if (!c || !db.active) return;
  e.preventDefault();
  toggleStrike(Number(c.dataset.choice));
});

document.addEventListener('keydown', (e) => {
  if (!location.hash.startsWith('#/session') || !db.active || document.querySelector('.modal-bg')) {
    if (e.key === 'Escape') document.querySelector('.modal-bg')?.remove();
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const s = db.active, q = s.questions[s.current], r = s.responses[s.current];
  const inInput = e.target.tagName === 'INPUT';
  if (e.key === 'Enter') {
    if (e.target.tagName === 'BUTTON' && !inInput) return; // let the focused button act
    e.preventDefault();
    app.querySelector('.exam-foot .mid button:not([disabled])')?.click();
    return;
  }
  if (inInput) return;
  const key = e.key.toLowerCase();
  const idx = 'abcd'.indexOf(key) !== -1 ? 'abcd'.indexOf(key) : '1234'.indexOf(key);
  if (idx !== -1 && q.type === 'mc' && !(s.mode === 'tutor' && r.checked) && key.length === 1) {
    app.querySelector(`[data-choice="${idx}"]`)?.click();
  } else if (key === 'f') {
    app.querySelector('[data-act=flag]')?.click();
  } else if (e.key === 'ArrowRight' && s.current < s.questions.length - 1 && (s.mode === 'exam' || r.checked)) {
    go(s.current + 1);
  } else if (e.key === 'ArrowLeft' && s.current > 0) {
    go(s.current - 1);
  }
});

// ---------------------------------------------------------------- router

function route() {
  const [view, arg] = location.hash.replace(/^#\/?/, '').split('/');
  stopTimer();
  document.querySelector('.modal-bg')?.remove();
  document.body.classList.toggle('exam-mode', view === 'session');
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === (view || 'home')));
  if (view === 'subject') viewSetup(arg);
  else if (view === 'session') viewSession();
  else if (view === 'results') viewResults();
  else if (view === 'progress') viewProgress();
  else viewHome();
  if (view !== 'session') window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
window.addEventListener('pagehide', save);
route();
