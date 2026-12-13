# top-tutors-website

The Top Tutors MTL website (`index.html`) and **Top Tutors Prep** (`practice/`), a free
practice tool for the Québec Secondary 4 ministry exams.

## Top Tutors Prep (`/practice/`)

DATprep-style practice for Sec 4 ministry exams:

| Subject | Programs | Content |
|---|---|---|
| Mathematics | CST, TS, SN | Algebra, systems, functions, analytic geometry, trigonometry, geometry, statistics |
| Science & Technology | ST, ATS | Material, Living, Earth & Space and Technological worlds, electricity, energy & forces |
| History of Québec & Canada | — | All nine program periods plus chronology |

Features: tutor mode (instant step-by-step explanations), timed mock exams with a
question navigator and flags, crossing out choices (right-click), keyboard shortcuts,
mastery by topic, a "review my mistakes" deck and a daily streak. Progress is saved in
the browser (`localStorage`), so no accounts or database are needed.

Questions come from three places:

1. **Question bank**: hand-written concept questions (`practice/js/bank-*.js`).
2. **Generators**: randomized problems with new numbers and a worked solution every
   time (`practice/js/gen-*.js`), so practice never runs out.
3. **Live AI** (optional): Claude writes a brand-new set on demand through
   `api/generate.js`.

The page is plain HTML/CSS/JS with no build step. Open it through any static web server
(ES modules don't load from `file://`):

```bash
python3 -m http.server 8000   # then visit http://localhost:8000/practice/
```

### Turning on live AI questions

`api/generate.js` is a Vercel serverless function. To enable it:

1. Deploy the repository on Vercel (it installs `package.json` dependencies automatically).
2. In the Vercel project settings, add the environment variable `ANTHROPIC_API_KEY`.
3. Optional: `ANTHROPIC_MODEL` (default `claude-opus-5-5`) and `GENERATE_RATE_LIMIT`
   (requests per visitor per 10 minutes, default 12).

Without the key or on a static host, the "Brand-new AI questions" option is greyed out
and everything else works.

### Adding questions

- Bank question: add a `q(topic, …)` line in the matching `bank-*.js`. Put the correct
  answer **first**; the app shuffles choices.
- Generator: add a `def(id, topic, streams, difficulty, () => ({ … }))` in `gen-*.js`
  returning a `type: 'mc'` question (correct choice first) or `type: 'num'` question
  (`answer`, `tol`, `unit`).
- Topic names must match `practice/js/catalog.js`.
