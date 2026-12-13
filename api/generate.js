// POST /api/generate — asks Claude to write fresh Sec 4 ministry-style questions.
// Runs as a Vercel serverless function. Needs ANTHROPIC_API_KEY in the project's
// environment variables. The practice page falls back to its built-in question
// bank when this endpoint is missing or fails.
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5';
const MAX_PER_REQUEST = 10;

const PROGRAMS = {
  math: {
    label: 'Secondary 4 Mathematics (Québec)',
    streams: {
      CST: 'Cultural, Social and Technical (CST)',
      TS: 'Technical and Scientific (TS)',
      SN: 'Science (SN)',
    },
    topics: ['Algebra', 'Systems of equations', 'Functions', 'Analytic geometry', 'Trigonometry', 'Geometry', 'Statistics'],
  },
  science: {
    label: 'Secondary 4 Science and Technology (Québec)',
    streams: {
      ST: 'Science and Technology (ST)',
      ATS: 'Applied Science and Technology (ATS)',
    },
    topics: ['Material World', 'Electricity & Magnetism', 'Energy & Forces', 'Living World', 'Earth & Space', 'Technological World'],
  },
  history: {
    label: 'History of Québec and Canada, Secondary 3-4 program (Québec)',
    streams: { HQC: 'History of Québec and Canada' },
    topics: ['Chronology', 'Origins to 1608', '1608–1760', '1760–1791', '1791–1840', '1840–1896', '1896–1945', '1945–1960', '1960–1980', '1980–today'],
  },
};

const QuestionSet = z.object({
  questions: z.array(
    z.object({
      topic: z.string(),
      stem: z.string(),
      choices: z.array(z.string()),
      answer_index: z.number().int(),
      explanation: z.string(),
    }),
  ),
});

const SYSTEM = `You write practice questions for Québec Secondary 4 students preparing for their end-of-year ministry exams (épreuves uniques du Ministère de l'Éducation du Québec), in English.

Follow the Québec curriculum (Progression des apprentissages) for the requested subject and program. Match the style and difficulty of real ministry exam multiple-choice questions: realistic contexts, precise wording, one unambiguous correct answer, and three plausible distractors built from common student mistakes.

Rules:
- Every question is multiple choice with exactly 4 choices and exactly one correct answer. Put the correct answer at a random position.
- Use only facts and methods you are certain of. Work out every calculation yourself and check that the correct choice matches your result. For history, use only well-established dates, people and events.
- Plain text only: no LaTeX, no Markdown, no HTML. Use Unicode for math (x², √, π, ≤, ≥, °, ·, −, θ) and Québec interval notation where relevant (e.g. ]−∞, 5]).
- Each stem stands alone: include every value the student needs. Do not refer to figures or documents that are not included in the text.
- The explanation teaches: show the method step by step (formulas, substitutions, result) or the historical reasoning, and say why the most tempting wrong choice is wrong. Keep it under 90 words.
- "topic" must be one of the requested topics, copied exactly.
- Vary the questions: different topics from the list, contexts and difficulty (easy to hard).`;

// Best-effort per-instance rate limit so one visitor can't run up the API bill.
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = Number(process.env.GENERATE_RATE_LIMIT || 12);
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_HITS;
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return {}; }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, configured: Boolean(process.env.ANTHROPIC_API_KEY) });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: 'AI generation is not configured on this server.' });
  }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: 'Too many requests. Try again in a few minutes.' });

  const body = readBody(req);
  const program = PROGRAMS[body.subject];
  if (!program) return res.status(400).json({ error: 'Unknown subject.' });
  const stream = program.streams[body.stream] ? body.stream : Object.keys(program.streams)[0];
  const topics = Array.isArray(body.topics) ? body.topics.filter((t) => program.topics.includes(t)) : [];
  const useTopics = topics.length ? topics : program.topics;
  const count = Math.max(1, Math.min(MAX_PER_REQUEST, parseInt(body.count, 10) || 5));

  const prompt = `Subject: ${program.label}
Program: ${program.streams[stream]}
Topics (use these exact names in "topic"): ${useTopics.join(' | ')}
Number of questions: ${count}

Write ${count} new practice questions.`;

  const client = new Anthropic();
  try {
    const response = await client.beta.messages.parse({
      model: MODEL,
      max_tokens: 16000,
      // If the model declines for policy reasons, let the API retry on its default fallback model.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium', format: betaZodOutputFormat(QuestionSet) },
      system: SYSTEM,
      messages: [{ role: 'user', content: prompt }],
    });

    if (response.stop_reason === 'refusal') {
      return res.status(502).json({ error: 'The model declined to write these questions.' });
    }
    const parsed = response.parsed_output;
    if (!parsed) return res.status(502).json({ error: 'The model returned an unreadable answer.' });

    // Keep only well-formed questions.
    const questions = parsed.questions
      .filter((q) => q.choices.length === 4 && q.answer_index >= 0 && q.answer_index < 4 && q.stem.trim())
      .map((q) => ({ ...q, topic: useTopics.includes(q.topic) ? q.topic : useTopics[0] }))
      .slice(0, count);

    if (!questions.length) return res.status(502).json({ error: 'No usable questions were generated.' });
    return res.status(200).json({ questions, model: response.model });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: 'The AI service is busy. Try again shortly.' });
    }
    if (error instanceof Anthropic.AuthenticationError) {
      console.error('Anthropic authentication failed: check ANTHROPIC_API_KEY');
      return res.status(503).json({ error: 'AI generation is not configured correctly.' });
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`Anthropic API error ${error.status}:`, error.message);
      return res.status(502).json({ error: 'The AI service returned an error.' });
    }
    console.error(error);
    return res.status(500).json({ error: 'Unexpected server error.' });
  }
}
