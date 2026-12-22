// How the entity draws. Pure geometry on a 400 x 300 page, no canvas and no language model: she looks at the line
// the person has just drawn and answers with one of her own, according to the same traits that guide her in music.
import type { Line as Note, PhraseNote, Traits } from './duet';

export type Pt = { x: number; y: number };
/** One continuous line. `from[i]` is true where the piece leading to point i was born from the person's line. */
export type Stroke = { pts: Pt[]; from: boolean[]; width: number };
export type Mine = { pts: Pt[]; ms: number };
export type Answer = { strokes: Stroke[]; lines: Note[] };
export const W = 400, H = 300, EDGE = 10, STEP = 4;

const d = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
export const length = (p: Pt[]) => p.reduce((s, q, i) => (i ? s + d(q, p[i - 1]) : 0), 0);

/** Points at an even distance along the line. */
export function even(p: Pt[], step = STEP): Pt[] {
  if (p.length < 2) return p.slice();
  const out = [p[0]]; let left = step;
  for (let i = 1; i < p.length; i++) {
    let a = p[i - 1]; let seg = d(a, p[i]);
    while (seg >= left) { const k = left / seg; a = { x: a.x + (p[i].x - a.x) * k, y: a.y + (p[i].y - a.y) * k }; out.push(a); seg = d(a, p[i]); left = step; }
    left -= seg;
  }
  return out;
}
const smooth = (p: Pt[], times: number): Pt[] => { let q = p; for (let t = 0; t < times; t++) q = q.length < 3 ? q : [q[0], ...q.slice(0, -1).flatMap((a, i) => { const b = q[i + 1]; return [{ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 }, { x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 }]; }), q[q.length - 1]]; return q; };

/** Her own line is her musical phrase, drawn: time runs across and pitch runs up. The same someone in sound and in line. */
export function signature(phrase: PhraseNote[], start: Traits['start'], size: number): Pt[] {
  const end = Math.max(1, phrase[phrase.length - 1]?.beat ?? 1);
  const raw = phrase.map((n) => ({ x: (n.beat / end) * 100, y: -n.deg * 11 }));
  const p = even(start === 'restless' ? raw : smooth(raw, 3), 2); const k = size / (length(p) || 1);
  return p.map((q) => ({ x: q.x * k, y: q.y * k }));
}

const inside = (p: Pt[]) => p.every((q) => q.x >= EDGE && q.x <= W - EDGE && q.y >= EDGE && q.y <= H - EDGE);
const near = (p: Pt, ink: Pt[]) => ink.reduce((m, q) => Math.min(m, d(p, q)), Infinity);
const crowd = (p: Pt[], ink: Pt[]) => p.reduce((s, q) => s + (near(q, ink) < 7 ? 1 : 0), 0) / (p.length || 1);
const box = (p: Pt[]) => { const x = p.map((q) => q.x), y = p.map((q) => q.y); return { x: Math.min(...x), y: Math.min(...y), w: Math.max(...x) - Math.min(...x), h: Math.max(...y) - Math.min(...y) }; };
const thin = (ink: Pt[]) => ink.filter((_, i) => i % 3 === 0);

/** Put a free-standing line where the page is emptiest. */
export function roomFor(p: Pt[], ink: Pt[]): Pt[] {
  let q = p; let b = box(q); const k = Math.min(1, (W - 2 * EDGE) / (b.w || 1), (H - 2 * EDGE) / (b.h || 1)); q = q.map((o) => ({ x: o.x * k, y: o.y * k })); b = box(q);
  const some = thin(ink); let best = q, score = -Infinity; const probe = q.filter((_, i) => i % 5 === 0);
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 6; j++) {
    const dx = EDGE + ((W - 2 * EDGE - b.w) * i) / 8 - b.x, dy = EDGE + ((H - 2 * EDGE - b.h) * j) / 6 - b.y;
    const moved = probe.map((o) => ({ x: o.x + dx, y: o.y + dy }));
    const c = { x: b.x + dx + b.w / 2, y: b.y + dy + b.h / 2 };
    const s = (some.length ? Math.min(90, Math.min(...moved.map((o) => near(o, some)))) : 0) - d(c, { x: W / 2, y: H / 2 }) * 0.08;
    if (s > score) { score = s; best = q.map((o) => ({ x: o.x + dx, y: o.y + dy })); }
  }
  return best;
}

/** Hang a gesture on a point, trying a few turns, flips and sizes until it stays on the page and away from the crowd. */
export function carry(shape: Pt[], at: Pt, heading: number, ink: Pt[]): Pt[] {
  if (shape.length < 2) return [];
  const o = shape[0]; const few = shape[Math.min(shape.length - 1, 4)]; const own = Math.atan2(few.y - o.y, few.x - o.x); const some = thin(ink);
  let best: Pt[] = []; let cost = Infinity;
  for (const k of [1, 0.8, 0.6, 0.4, 0.25]) for (const flip of [1, -1]) for (const turn of [0, 0.5, -0.5, 1.1, -1.1, 1.8, -1.8, 2.6, -2.6]) {
    const a = heading + turn; const p = shape.map((q) => { const x = (q.x - o.x) * k, y = (q.y - o.y) * k; const u = x * Math.cos(-own) - y * Math.sin(-own), v = (x * Math.sin(-own) + y * Math.cos(-own)) * flip; return { x: at.x + u * Math.cos(a) - v * Math.sin(a), y: at.y + u * Math.sin(a) + v * Math.cos(a) }; });
    if (!inside(p.slice(1))) continue;
    const c = Math.abs(turn) + (flip < 0 ? 0.3 : 0) + (1 - k) * 2.5 + crowd(p.slice(4).filter((_, i) => i % 3 === 0), some) * 3;
    if (c < cost) { cost = c; best = p; }
  }
  return best;
}

/** The person's gesture seen from the other side: across the page, or across the point where it ended. */
export function reflectLine(p: Pt[], ink: Pt[]): Pt[] {
  const b = box(p); const some = thin(ink); const flips: ((q: Pt) => Pt)[] = [
    (q) => ({ x: W - q.x, y: q.y }), (q) => ({ x: q.x, y: H - q.y }),
    (q) => ({ x: 2 * (b.x + b.w) + 14 - q.x, y: q.y }), (q) => ({ x: 2 * b.x - 14 - q.x, y: q.y }), (q) => ({ x: q.x, y: 2 * (b.y + b.h) + 14 - q.y }), (q) => ({ x: q.x, y: 2 * b.y - 14 - q.y }),
  ];
  return flips.map((f) => p.map(f)).filter(inside).sort((x, y) => crowd(x, some) - crowd(y, some))[0] ?? p.map(flips[0]);
}

const tail = (p: Pt[], len: number) => p.slice(-Math.max(3, Math.round(len / STEP) + 1));
export const force = (m: Mine[]) => Math.min(1, m.reduce((s, x) => s + length(x.pts), 0) / Math.max(1, m.reduce((s, x) => s + x.ms, 0)) / 0.7);

export function herLine(mine: Mine[], me: Traits, phrase: PhraseNote[], insisted: number, ink: Pt[]): Answer {
  const lines: Note[] = []; const size = { still: 70, calm: 130, restless: 220 }[me.start];
  const real = mine.filter((m) => length(m.pts) >= 6); const plain = 2.4;
  const free = (len: number, more: Pt[] = []) => { const pts = roomFor(signature(phrase, me.start, len), [...ink, ...more]); return { pts, from: pts.map(() => false), width: plain }; };
  if (!real.length) {
    if (me.silence === 'wait') return { strokes: [], lines: [['passed']] };
    lines.push([me.silence === 'fill' ? 'filled' : 'own']); return { strokes: [free(me.silence === 'fill' ? size * 1.8 : size)], lines };
  }
  // The rule of the page: one line each turn, without lifting the hand.
  const broke = real.length > 1;
  if (broke && me.breaks === 'withdraw') return { strokes: [], lines: [['gaveUp']] };
  if (broke && me.breaks === 'ignore') lines.push(['ignoredLift']);

  const f = force(real); let width = plain;
  if (me.loud !== 'steady') { width = me.loud === 'match' ? 1.5 + 3 * f : 4.3 - 3 * f; if (Math.abs(width - plain) > 0.5) lines.push([width > plain ? 'bold' : 'light']); }
  const last = even(real[real.length - 1].pts); const said = real.reduce((s, m) => s + length(m.pts), 0);
  const want = Math.max(24, Math.min(420, me.much === 'join' ? said : me.much === 'stay' ? size : said / 3)); if (me.much === 'room' && said > 90) lines.push(['little']);
  const strokes: Stroke[] = [];

  if (me.answer === 'listen' || (me.pace === 'insist' && insisted < 2)) {
    lines.push(...(me.answer === 'listen' ? [['listened'], ['own']] : [['held'], ['own']]) as Note[]); strokes.push({ ...free(want), width });
  } else {
    const share = me.pace === 'slow' ? want / 2 : want; const part = tail(last, share); let pts: Pt[]; let at: Pt; let turn: number;
    if (me.answer === 'mirror') pts = reflectLine(part, ink);
    else { const z = last[last.length - 1], y = last[Math.max(0, last.length - 4)]; pts = carry(part, z, Math.atan2(z.y - y.y, z.x - y.x), ink); }
    if (pts.length < 2) { lines.push(['noRoom']); strokes.push({ ...free(want / 2), width }); }
    else {
      lines.push([me.answer]); let from = pts.map(() => true);
      if (me.pace === 'slow') {
        at = pts[pts.length - 1]; const q = pts[Math.max(0, pts.length - 4)]; turn = Math.atan2(at.y - q.y, at.x - q.x);
        const own = carry(even(signature(phrase, me.start, Math.max(20, share))), at, turn, [...ink, ...pts]).slice(1);
        if (own.length) { lines.push(['half']); pts = [...pts, ...own]; from = [...from, ...own.map(() => false)]; }
      }
      strokes.push({ pts, from, width });
    }
  }
  if (broke && me.breaks === 'follow') { lines.push(['liftedToo']); strokes.push({ ...free(Math.max(30, size / 2), strokes.flatMap((s) => s.pts)), width }); }
  return { strokes, lines };
}
