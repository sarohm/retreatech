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
