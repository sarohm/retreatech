// How the entity in the music session listens and decides. Pure functions, no audio, no language model:
// once every round she looks at what the person played and picks the base for the next one.
// Who she is comes from her maker: `Traits` are the maker's own answers about how she meets the world.
export type Traits = {
  start: 'still' | 'calm' | 'restless'; // how she is when nobody has touched her yet
  much: 'join' | 'stay' | 'room'; // when someone fills the space
  silence: 'wait' | 'fill' | 'keep'; // when someone goes quiet
  loud: 'match' | 'oppose' | 'steady'; // when someone is forceful
  breaks: 'follow' | 'ignore' | 'withdraw'; // when someone breaks a rule
  pace: 'now' | 'slow' | 'insist'; // how easily she lets herself be changed
  answer: 'double' | 'mirror' | 'listen'; // how she answers a phrase
};
export type Note = { t: number; deg: number; vel: number; out: boolean };
export type PhraseNote = { beat: number; deg: number };
export type Plan = { density: number; loud: number; rests: number[]; colour: 0 | 1; reply: PhraseNote[] };
export type Heard = { count: number; level: number; loud: number; silentBars: number[]; busyBars: number[]; out: number; phrase: PhraseNote[] };
export type Line = [code: string, value?: string | number];
export type Decision = { plan: Plan; heard: Heard | null; lines: Line[]; changed: boolean };

export const BARS = 8;
export const BEATS = 4;
export const DEGREES = 10;
/** Her first round. If you have met before, she opens with the phrase you ended with last time. */
export const opening = (t: Traits, last: PhraseNote[] = []): Plan => ({ density: { still: 0, calm: 1, restless: 2 }[t.start], loud: 0.6, rests: [], colour: 0, reply: last });

export function listen(notes: Note[], start: number, beat: number): Heard {
  const per = Array(BARS).fill(0) as number[];
  notes.forEach((n) => { per[Math.max(0, Math.min(BARS - 1, Math.floor((n.t - start) / (beat * BEATS))))]++; });
  const avg = notes.length / BARS;
  const level = notes.length === 0 ? 0 : avg <= 1.5 ? 1 : avg <= 4 ? 2 : 3;
  const loud = notes.length ? notes.reduce((s, n) => s + n.vel, 0) / notes.length : 0;
  // The last phrase: up to eight notes inside the final two bars of playing.
  const last = notes[notes.length - 1];
  const tail = last ? notes.filter((n) => last.t - n.t <= beat * 8).slice(-8) : [];
  const phrase = tail.map((n) => ({ beat: Math.min(7.5, Math.round(((n.t - tail[0].t) / beat) * 2) / 2), deg: n.deg }));
  return {
    count: notes.length, level, loud,
    silentBars: per.flatMap((c, i) => (c === 0 ? [i] : [])),
    busyBars: per.map((c, i) => [c, i]).filter(([c]) => c >= 3).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, i]) => i).sort((a, b) => a - b),
    out: notes.filter((n) => n.out).length, phrase,
  };
}

/** Reflect a scale degree back into range, so a phrase that climbs too high turns around. */
export const fold = (d: number) => { const top = DEGREES - 1; const m = ((d % (2 * top)) + 2 * top) % (2 * top); return m > top ? 2 * top - m : m; };

export function answer(phrase: PhraseNote[], how: Traits['answer']): PhraseNote[] {
  if (phrase.length < 3 || how === 'listen') return [];
  if (how === 'mirror') return phrase.map((p) => ({ ...p }));
  // The double starts where you stopped and carries the same gesture further.
  const a = phrase[phrase.length - 2].deg, b = phrase[phrase.length - 1].deg;
  const from = b + (Math.sign(b - a) || 1);
  return phrase.map((p) => ({ beat: p.beat, deg: fold(from + p.deg - phrase[0].deg) }));
}

export function decide(heard: Heard, prev: Plan, before: Heard | null, me: Traits): Decision {
  const plan: Plan = { ...prev, rests: [], reply: [] };
  const lines: Line[] = [];
  let changed = false;
  const say = (code: string, value?: string | number, change = true) => { lines.push(value === undefined ? [code] : [code, value]); if (change) changed = true; };

  // Where does this round pull her? First her nature, then how easily she lets herself be moved.
  const quiet = heard.count === 0;
  let pull = prev.density;
  if (quiet) pull = me.silence === 'wait' ? 0 : me.silence === 'fill' ? Math.min(3, prev.density + 1) : prev.density;
  else if (me.much === 'join') pull = heard.level;
  else if (me.much === 'room') pull = Math.max(0, Math.min(2, 3 - heard.level));
  if (pull !== prev.density) {
    const twice = !!before && (before.count === 0) === quiet && before.level === heard.level;
    if (me.pace === 'insist' && !twice) say('held', undefined, false);
    else {
      plan.density = me.pace === 'slow' ? prev.density + Math.sign(pull - prev.density) : pull;
      say(`${quiet ? 'quiet' : 'much'}_${plan.density > prev.density ? 'more' : 'less'}`);
    }
  } else if (quiet && me.silence === 'keep') say('keptOn', undefined, false);
  else if (!quiet && me.much === 'stay' && heard.level !== prev.density) say('stayed', undefined, false);
  if (me.much === 'room' && heard.busyBars.length) { plan.rests = heard.busyBars; say('rests', heard.busyBars.map((b) => b + 1).join(', ')); }

  if (!quiet && me.loud !== 'steady') {
    const to = me.loud === 'match' ? heard.loud : Math.max(0.25, 1.1 - heard.loud);
    const next = Math.round((prev.loud + (to - prev.loud) * (me.pace === 'now' ? 1 : 0.5)) * 100) / 100;
    if (Math.abs(next - prev.loud) >= 0.05) { plan.loud = next; say(next > prev.loud ? 'louder' : 'softer'); }
  }

  if (heard.out >= 2 && me.breaks === 'withdraw') { plan.rests = [...new Set([0, 1, ...plan.rests])]; say('withdrew'); }
  if (heard.out && me.breaks === 'ignore') say('ignoredOut', undefined, false);
  if (me.breaks === 'follow') {
    const colour = heard.out >= 2 ? 1 : 0;
    if (colour !== prev.colour) { plan.colour = colour; say(colour ? 'darker' : 'lighter'); }
  }

  plan.reply = answer(heard.phrase, me.answer);
  if (plan.reply.length) say(me.answer);
  else say(me.answer === 'listen' && heard.phrase.length >= 3 ? 'listened' : 'noPhrase', undefined, false);
  if (!changed) say('nothing', undefined, false);
  return { plan, heard, lines, changed };
}

/* ---------- playing in turns: each side adds one layer to a shared four-bar loop ---------- */
export const LOOP_BARS = 4;
const LOOP = LOOP_BARS * BEATS;
/** `from` is true when the note was born from something the person played. */
export type TurnNote = { beat: number; deg: number; vel: number; out: boolean; from: boolean };
export type Turn = { notes: TurnNote[]; lines: Line[]; colour: 0 | 1 };

/** A phrase of her own: always the same one for the same name, longer the more restless she is. */
export function motif(name: string, me: Traits): PhraseNote[] {
  let s = [...name].reduce((h, c) => Math.imul(h ^ c.codePointAt(0)!, 16777619) >>> 0, 2166136261);
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 2 ** 32; };
  const n = { still: 3, calm: 5, restless: 8 }[me.start]; let deg = 2 + Math.floor(rnd() * 5); let beat = 0;
  return Array.from({ length: n }, () => { const note = { beat, deg }; deg = fold(deg + [-2, -1, 1, 2][Math.floor(rnd() * 4)]); beat += (me.start === 'restless' ? [0.5, 1] : [1, 1.5, 2])[Math.floor(rnd() * (me.start === 'restless' ? 2 : 3))]; return note; });
}

/** Slide a phrase around the loop to where it covers the fewest notes, so both voices can be heard. */
export function place(phrase: PhraseNote[], taken: number[]): PhraseNote[] {
  let best = 0, cost = Infinity;
  for (let o = 0; o < LOOP; o += 0.5) {
    const c = phrase.reduce((sum, p) => sum + taken.filter((b) => { const d = Math.abs(((p.beat + o) % LOOP) - b); return Math.min(d, LOOP - d) < 0.4; }).length, 0);
    if (c < cost) { cost = c; best = o; }
  }
  return phrase.map((p) => ({ beat: (p.beat + best) % LOOP, deg: p.deg }));
}

export function herTurn(yours: TurnNote[], me: Traits, name: string, insisted: number, colour: 0 | 1): Turn {
  const lines: Line[] = []; const own = motif(name, me); const taken = yours.map((n) => n.beat);
  const vel = !yours.length || me.loud === 'steady' ? 0.6 : (() => { const v = yours.reduce((s, n) => s + n.vel, 0) / yours.length; return me.loud === 'match' ? v : Math.max(0.3, 1.1 - v); })();
  const make = (p: PhraseNote[], from: (i: number) => boolean) => place(p, taken).map((n, i) => ({ ...n, vel, out: false, from: from(i) }));
  if (!yours.length) {
    if (me.silence === 'wait') return { notes: [], lines: [['passed']], colour };
    lines.push([me.silence === 'fill' ? 'filled' : 'own']);
    return { notes: make(me.silence === 'fill' ? [...own, ...own.map((n) => ({ beat: (n.beat + LOOP / 2) % LOOP, deg: fold(n.deg + 2) }))] : own, () => false), lines, colour };
  }
  const outs = yours.filter((n) => n.out).length;
  if (outs >= 2 && me.breaks === 'withdraw') return { notes: [], lines: [['gaveUp']], colour };
  if (outs && me.breaks === 'ignore') lines.push(['ignoredOut']);
  if (me.breaks === 'follow') { const c = outs >= 2 ? 1 : 0; if (c !== colour) { lines.push([c ? 'darker' : 'lighter']); colour = c; } }

  const from0 = yours[0].beat; const phrase = answer(yours.slice(0, 12).map((n) => ({ beat: n.beat - from0, deg: n.deg })), me.answer);
  if (!phrase.length || (me.pace === 'insist' && insisted < 2)) {
    lines.push([!phrase.length ? 'own' : 'held']); if (phrase.length) lines.push(['own']);
    return { notes: make(own, () => false), lines, colour };
  }
  // How much she says: as much as you, as much as she always does, or just a little.
  const want = me.much === 'join' ? phrase.length : me.much === 'stay' ? Math.min(phrase.length, own.length) : Math.max(2, Math.round(phrase.length / 3));
  const said = phrase.slice(-want).map((n, _, a) => ({ beat: n.beat - a[0].beat, deg: n.deg }));
  if (me.much === 'room' && said.length < phrase.length) lines.push(['little']);
  if (me.pace === 'slow' && said.length > 1) {
    const half = Math.ceil(said.length / 2); lines.push([me.answer], ['half']);
    return { notes: make(said.map((n, i) => (i < half ? n : { beat: n.beat, deg: own[i % own.length].deg })), (i) => i < half), lines, colour };
  }
  lines.push([me.answer]);
  return { notes: make(said, () => true), lines, colour };
}
