// How the entity in the music session listens and decides. Pure functions, no audio, no language model:
// once every round she looks at what the person played and picks the base for the next one.
export type Character = 'patient' | 'stubborn' | 'quiet';
export type Role = 'double' | 'mirror';
export type Note = { t: number; deg: number; vel: number; out: boolean };
export type PhraseNote = { beat: number; deg: number };
export type Plan = { density: number; loud: number; rests: number[]; colour: 0 | 1; reply: PhraseNote[] };
export type Heard = { count: number; level: number; loud: number; silentBars: number[]; busyBars: number[]; out: number; phrase: PhraseNote[] };
export type Line = [code: string, value?: string | number];
export type Decision = { plan: Plan; heard: Heard | null; lines: Line[]; changed: boolean };

export const BARS = 8;
export const BEATS = 4;
export const DEGREES = 10;
export const opening: Plan = { density: 1, loud: 0.6, rests: [], colour: 0, reply: [] };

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

export function answer(phrase: PhraseNote[], role: Role): PhraseNote[] {
  if (phrase.length < 3) return [];
  if (role === 'mirror') return phrase.map((p) => ({ ...p }));
  // The double starts where you stopped and carries the same gesture further.
  const a = phrase[phrase.length - 2].deg, b = phrase[phrase.length - 1].deg;
  const from = b + (Math.sign(b - a) || 1);
  return phrase.map((p) => ({ beat: p.beat, deg: fold(from + p.deg - phrase[0].deg) }));
}

export function decide(heard: Heard, prev: Plan, before: Heard | null, character: Character, role: Role): Decision {
  const plan: Plan = { ...prev, rests: [], reply: [] };
  const lines: Line[] = [];
  let changed = false;
  const say = (code: string, value?: string | number, change = true) => { lines.push(value === undefined ? [code] : [code, value]); if (change) changed = true; };
  const density = (to: number) => { if (to !== prev.density) { plan.density = to; say(to > prev.density ? 'denser' : 'sparser', to); } };

  if (character === 'patient') {
    density(prev.density + Math.sign(heard.level - prev.density));
    if (heard.count) {
      const to = Math.round((prev.loud + (heard.loud - prev.loud) / 2) * 100) / 100;
      if (Math.abs(to - prev.loud) >= 0.05) { plan.loud = to; say(to > prev.loud ? 'louder' : 'softer'); }
    }
  } else if (character === 'stubborn') {
    if (heard.level !== prev.density) {
      if (before && before.level === heard.level) density(heard.level); // you insisted twice, so she gives in
      else say(heard.count ? 'held' : 'keptOn', undefined, false);
    }
  } else {
    density(Math.max(0, Math.min(2, 3 - heard.level)));
    if (heard.busyBars.length) { plan.rests = heard.busyBars; say('rests', heard.busyBars.map((b) => b + 1).join(', ')); }
  }

  if (character !== 'stubborn') {
    const colour = heard.out >= 2 ? 1 : 0;
    if (colour !== prev.colour) { plan.colour = colour; say(colour ? 'darker' : 'lighter'); }
  } else if (heard.out) say('ignoredOut', undefined, false);

  plan.reply = answer(heard.phrase, role);
  if (plan.reply.length) say(role); else say('noPhrase', undefined, false);
  if (!changed) say('nothing', undefined, false);
  return { plan, heard, lines, changed };
}
