// Engine for /arts/session/. Audio is Web Audio, hand tracking is MediaPipe (loaded only when the camera is turned on).
// tasks-vision is pinned to 0.10.14 on purpose: later versions send usage metrics to Google.
import { BARS, BEATS, DEGREES, LOOP_BARS, decide, herTurn, listen, motif, opening, type Decision, type Heard, type Note, type PhraseNote, type Plan, type Traits, type TurnNote } from '../lib/duet';
import wasmLoader from '../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url';
import wasmBinary from '../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url';

const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const { lang, ui: U } = JSON.parse(document.getElementById('ss-data')!.textContent!) as { lang: string; ui: Record<string, string> };
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, txt = '', cls = '') => { const x = document.createElement(tag); x.textContent = txt; x.className = cls; return x; };
const btn = (txt: string, fn: () => void, cls = 'btn ghost small') => { const b = el('button', txt, cls); b.type = 'button'; b.onclick = fn; return b; };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- music ---------- */
const BEAT = 60 / 84;
const ROUND = BEAT * BEATS * BARS;
const MAX_ROUNDS = 12;
const LOOP = BEAT * BEATS * LOOP_BARS;
const TURNS = 10; // five each; she opens
// Who made it: blue for the person and red for the machine, as in OneLiner; violet for what was born between them.
type Who = 'you' | 'she' | 'both';
const GLOW: Record<Who, string> = { you: '#7ea6ee', she: '#ee6b7b', both: '#c08cf0' }; // on the dark stage
const INK: Record<Who, string> = { you: '#26467d', she: '#c8485a', both: '#8147a8' }; // on paper
const fadeTo = (hex: string, a: number) => hex + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
const SCALE = [0, 3, 5, 7, 10]; // D minor pentatonic
const midiOf = (deg: number) => 62 + 12 * Math.floor(deg / 5) + SCALE[deg % 5];
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
// Two harmonies, one chord every two bars: [bass, ...voices]
const CHORDS = [
  [[38, 57, 60, 65], [41, 57, 60, 67], [43, 59, 62, 65], [45, 57, 60, 64]],
  [[38, 57, 60, 65], [46, 58, 62, 65], [39, 58, 63, 67], [38, 57, 60, 65]],
];

let ctx: AudioContext | null = null;
let master: GainNode, entityBus: GainNode, youBus: GainNode;
const taps: Partial<Record<'all' | 'you' | 'she', MediaStreamAudioDestinationNode>> = {};
function audio() {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' });
    master = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp); comp.connect(ctx.destination);
    const tapOff = (k: 'all' | 'you' | 'she', from: AudioNode) => { try { const d = ctx!.createMediaStreamDestination(); from.connect(d); taps[k] = d; } catch {} };
    tapOff('all', comp);
    // Each side has its own path (place in space, echo, recording), so the two can always be told apart.
    const side = (k: 'you' | 'she', where: number, gain: number) => {
      const c = ctx!; const into = c.createGain(); into.gain.value = gain; const out = c.createStereoPanner(); out.pan.value = where;
      const delay = c.createDelay(2); delay.delayTime.value = BEAT * 0.75; const fb = c.createGain(); fb.gain.value = 0.32; const wet = c.createGain(); wet.gain.value = 0.28;
      const soft = c.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 2200;
      into.connect(out); into.connect(delay); delay.connect(soft); soft.connect(fb); fb.connect(delay); soft.connect(wet); wet.connect(out); out.connect(master); tapOff(k, out);
      return into;
    };
    youBus = side('you', 0.4, 0.9); entityBus = side('she', -0.4, 1);
  }
  if (ctx.state !== 'running') void ctx.resume();
  return ctx;
}

function tone(out: AudioNode, t: number, midi: number, vel: number, len: number, type: OscillatorType, cutoff: number, attack = 0.005) {
  const c = ctx!; const o = c.createOscillator(); const f = c.createBiquadFilter(); const g = c.createGain();
  o.type = type; o.frequency.value = hz(midi); f.type = 'lowpass'; f.frequency.value = cutoff;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.05);
}
function pad(t: number, midi: number, vel: number, len: number) {
  const c = ctx!; const f = c.createBiquadFilter(); const g = c.createGain();
  f.type = 'lowpass'; f.frequency.setValueAtTime(350, t); f.frequency.linearRampToValueAtTime(900, t + len / 2); f.frequency.linearRampToValueAtTime(350, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.7); g.gain.setValueAtTime(vel, t + len - 0.4); g.gain.linearRampToValueAtTime(0, t + len + 0.6);
  [-6, 6].forEach((cents) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(midi); o.detune.value = cents; o.connect(f); o.start(t); o.stop(t + len + 0.7); });
  f.connect(g); g.connect(entityBus);
}

/* ---------- the player's sounds ---------- */
type Sound = { buf: AudioBuffer; base: number | null };
const sounds: (Sound | null)[] = [null, null, null, null, null];
let voice = -1; // -1 is the built-in voice

/** Pitch by autocorrelation over several windows; null when the windows do not agree (a knock, a breath, a slam). */
function pitch(d: Float32Array, rate: number): number | null {
  const size = 2048; const found: number[] = []; let windows = 0;
  const peak = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  for (let at = 0; at + size * 2 < d.length && windows < 24; at += Math.max(size, Math.floor(d.length / 24))) {
    let e = 0; for (let i = 0; i < size; i++) e += d[at + i] ** 2;
    if (Math.sqrt(e / size) < peak * 0.08) continue;
    windows++;
    const lo = Math.floor(rate / 1200), hi = Math.min(size - 1, Math.floor(rate / 70));
    const r = new Float32Array(hi + 1);
    for (let lag = lo; lag <= hi; lag++) {
      let s = 0, b = 0; for (let i = 0; i < size; i++) { s += d[at + i] * d[at + i + lag]; b += d[at + i + lag] ** 2; }
      r[lag] = s / Math.sqrt(e * b || 1);
    }
    let best = 0; for (let lag = lo; lag <= hi; lag++) best = Math.max(best, r[lag]);
    if (best < 0.86) continue;
    for (let lag = lo + 1; lag < hi; lag++) if (r[lag] > best * 0.95 && r[lag] >= r[lag - 1] && r[lag] >= r[lag + 1]) { found.push(rate / lag); break; }
  }
  if (!windows || found.length < Math.max(2, windows * 0.5)) return null;
  found.sort((a, b) => a - b); const mid = found[found.length >> 1];
  return found.filter((f) => Math.abs(12 * Math.log2(f / mid)) < 1).length >= found.length * 0.6 ? mid : null;
}

function trim(src: AudioBuffer): AudioBuffer | null {
  const c = audio(); const ch = src.getChannelData(0);
  let peak = 0; for (const v of ch) peak = Math.max(peak, Math.abs(v));
  if (peak < 0.008) return null;
  let a = ch.findIndex((v) => Math.abs(v) > peak * 0.06); a = Math.max(0, a - Math.floor(src.sampleRate * 0.005));
  let b = ch.length - 1; while (b > a && Math.abs(ch[b]) < peak * 0.03) b--;
  const n = Math.min(b - a + 1, Math.floor(src.sampleRate * 3));
  const out = c.createBuffer(1, Math.max(n, 256), src.sampleRate); const o = out.getChannelData(0);
  const fade = Math.min(Math.floor(src.sampleRate * 0.02), n >> 2);
  for (let i = 0; i < n; i++) o[i] = (ch[a + i] / peak) * 0.9 * Math.min(1, (n - i) / fade);
  return out;
}

async function take(i: number, blob: Blob) {
  try {
    const buf = trim(await audio().decodeAudioData(await blob.arrayBuffer()));
    if (!buf) { $('ss-snd').textContent = U.tooQuiet; return; }
    sounds[i] = { buf, base: pitch(buf.getChannelData(0), buf.sampleRate) }; voice = i; $('ss-snd').textContent = '';
    drawSlots(); play(4, 0.8, false, i, false);
  } catch { $('ss-snd').textContent = U.fileNo; }
}

let recording: { i: number; stop: () => void } | null = null;
async function record(i: number) {
  if (recording) { recording.stop(); return; }
  audio();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const mr = new MediaRecorder(stream); const parts: Blob[] = [];
    const timer = setTimeout(() => recording?.stop(), 3000);
    recording = { i, stop: () => { clearTimeout(timer); if (mr.state !== 'inactive') mr.stop(); } };
    mr.ondataavailable = (e) => parts.push(e.data);
    mr.onstop = () => { stream.getTracks().forEach((x) => x.stop()); recording = null; drawSlots(); void take(i, new Blob(parts, { type: mr.mimeType })); };
    mr.start(); drawSlots();
  } catch { recording = null; $('ss-snd').textContent = U.micNo; }
}

function drawSlots() {
  const wrap = $('ss-slots'); wrap.replaceChildren();
  sounds.forEach((s, i) => {
    const c = el('div', '', `cell ss-slot${voice === i ? ' on' : ''}`); const rec = recording?.i === i;
    c.append(el('h3', `${U.slot} ${i + 1}`), el('p', s ? (s.base ? U.tuned : U.drum) : U.empty));
    const row = el('div', '', 'ss-row');
    const r = btn(rec ? U.recStop : U.rec, () => void record(i), rec ? 'btn small' : 'btn ghost small'); r.disabled = !!recording && !rec; row.append(r);
    if (s) row.append(btn(U.hear, () => { audio(); play(4, 0.8, false, i, false); }), btn(U.del, () => { sounds[i] = null; if (voice === i) voice = -1; drawSlots(); }));
    else {
      const l = el('label', U.file, 'btn ghost small'); const f = el('input'); f.type = 'file'; f.accept = 'audio/*,video/*';
      f.onchange = () => { if (f.files?.[0]) void take(i, f.files[0]); }; l.append(f); row.append(l);
    }
    c.append(row); wrap.append(c);
  });
  const v = $('ss-voices'); v.replaceChildren();
  [-1, 0, 1, 2, 3, 4].filter((i) => i < 0 || sounds[i]).forEach((i) => {
    const b = btn(i < 0 ? U.builtin : `${U.slot} ${i + 1}`, () => { voice = i; drawSlots(); }, ''); b.setAttribute('aria-pressed', String(voice === i)); v.append(b);
  });
}

/* ---------- playing ---------- */
type Spark = { x: number; y: number; at: number; who: Who };
const sparks: Spark[] = [];
let outside = false;
function voiceNote(t: number, deg: number, vel: number, out: boolean, s: Sound | null) {
  const c = ctx!; const midi = midiOf(deg) + (out ? 1 : 0);
  if (s) {
    const n = c.createBufferSource(); const g = c.createGain(); n.buffer = s.buf;
    if (s.base) { const oct = Math.round(Math.log2(hz(69) / s.base)); n.playbackRate.value = hz(midi) / (s.base * 2 ** oct); }
    else n.playbackRate.value = (0.75 + deg * 0.06) * (out ? 0.5 : 1);
    g.gain.value = vel; n.connect(g); g.connect(youBus); n.start(t);
  } else {
    tone(youBus, t, midi, vel * 0.85, 1.4, 'triangle', 3200); tone(youBus, t, midi + 12, vel * 0.2, 0.5, 'sine', 6000);
  }
}
const spark = (deg: number, y: number, who: Who, t = 0) => { setTimeout(() => sparks.push({ x: (deg + 0.5) / DEGREES, y, at: performance.now(), who }), t ? Math.max(0, (t - ctx!.currentTime) * 1000) : 0); };
function play(deg: number, vel: number, out: boolean, v = voice, log = true) {
  const t = audio().currentTime; const s = v >= 0 ? sounds[v] : null;
  if (log && run?.mode === 'turns') {
    // Only the side whose turn it is can add. What you add stays in the loop, in your colour.
    const mine = run.layers.find((l) => l.who === 'you' && t >= l.start - 0.12 && t < l.start + LOOP);
    if (!mine) { $('ss-status').textContent = U.notNow; return; }
    const beat = (Math.round(Math.max(0, (t - mine.start) / BEAT) * 4) / 4) % (LOOP_BARS * BEATS);
    mine.notes.push({ beat, deg, vel, out, from: false, sound: s });
  }
  voiceNote(t, deg, vel, out, s); if (!log) return;
  spark(deg, 1 - vel, 'you');
  if (run) { const note = { t, deg, vel, out }; run.notes.push(note); run.all.push(note); }
}

/* ---------- who she is, and what has been between you ---------- */
type Meeting = { at: string; len: number; felt: string; self: Record<string, string> };
type Being = { v: 1; name: string; past: string; want: string; fear: string; bond: string; traits: Partial<Traits>; meetings: Meeting[]; last: PhraseNote[] };
const STORE = 'rt-entity-v1';
const TRAITS = ['start', 'much', 'silence', 'loud', 'breaks', 'pace', 'answer'] as const;
const FIELDS = ['name', 'past', 'want', 'fear', 'bond'] as const;
const unborn = (): Being => ({ v: 1, name: '', past: '', want: '', fear: '', bond: '', traits: {}, meetings: [], last: [] });
let being = unborn();
try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s?.v === 1) being = { ...being, ...s }; } catch {}
const keep = () => { try { localStorage.setItem(STORE, JSON.stringify(being)); } catch {} };
const quote = (v: string) => (v.length > 160 ? `${v.slice(0, 160).trim()}…` : v);
const radio = (k: string) => document.querySelectorAll<HTMLInputElement>(`input[name="ss-t-${k}"]`);
const question = (k: string) => radio(k)[0].closest('fieldset')!.querySelector('legend')!.textContent!;
const chosen = (k: string) => [...radio(k)].find((r) => r.checked)?.parentElement!.textContent ?? '';

function portrait() {
  const n = being.meetings.length;
  $('ss-met').textContent = !being.name ? '' : n === 0 ? U.met0 : n === 1 ? U.met1 : U.met.replace('{v}', String(n));
  $('ss-bye').hidden = !being.name && !Object.keys(being.traits).length;
  const c = $('ss-card'); c.hidden = !being.name; c.replaceChildren();
  if (being.name) {
    c.append(el('span', U.readH, 'label'), el('h3', being.name));
    [being.past, being.want, being.fear, being.bond].filter(Boolean).forEach((v) => c.append(el('p', v, 'muted')));
    const told = TRAITS.filter((k) => being.traits[k]).map((k) => `${question(k)} ${chosen(k)}`);
    if (told.length) c.append(el('p', `${told.join('. ')}.`));
  }
}
function fill() {
  FIELDS.forEach((k) => { $<HTMLInputElement>(`ss-f-${k}`).value = being[k]; });
  TRAITS.forEach((k) => radio(k).forEach((r) => { r.checked = being.traits[k] === r.value; }));
  portrait();
}
FIELDS.forEach((k) => { $(`ss-f-${k}`).oninput = (e) => { being[k] = (e.target as HTMLInputElement).value; keep(); portrait(); }; });
TRAITS.forEach((k) => radio(k).forEach((r) => { r.onchange = () => { being.traits = { ...being.traits, [k]: r.value }; keep(); portrait(); }; }));
$('ss-bye').onclick = () => { if (!confirm(U.byeQ)) return; being = unborn(); try { localStorage.removeItem(STORE); } catch {} fill(); };
/** She has to be someone before you can play with her. */
function missing(): boolean {
  const open = TRAITS.filter((k) => !being.traits[k]); const st = $('ss-status');
  if (being.name.trim() && !open.length) return false;
  st.textContent = `${being.name.trim() ? U.needTraits.replace('{v}', String(open.length)) : U.needName} `;
  const a = el('a', U.goBuild); a.href = being.name.trim() ? '#world' : '#who'; st.append(a); return true;
}

/* ---------- the session ---------- */
type Run = {
  t0: number; recAt: number; step: number; plan: Plan; notes: Note[]; all: Note[]; before: Heard | null; rounds: Decision[];
  she: { t: number; deg: number; who: Who }[]; me: Traits; met: number; timer: number; recs: Rec[];
  mode: 'turns' | 'live'; span: number; layers: Layer[]; colour: 0 | 1; own: PhraseNote[];
};
type Rec = { k: 'all' | 'you' | 'she'; mr: MediaRecorder; parts: Blob[] };
/** One turn: everything it holds was added by one side. */
type Layer = { who: 'you' | 'she'; start: number; notes: (TurnNote & { sound?: Sound | null })[] };
let run: Run | null = null;
type Result = Omit<Run, 'timer' | 'recs'> & { len: number; url: Partial<Record<Rec['k'], string>> };
let result: Result | null = null;
let marks: number[] = [];
let meeting: Meeting | null = null;

const degOf = (midi: number) => Math.max(0, Math.min(DEGREES - 1, ((midi - 57) / 24) * DEGREES));

const mode = () => document.querySelector<HTMLInputElement>('input[name="ss-mode"]:checked')!.value as Run['mode'];
function begin() {
  if (missing()) return;
  const me = being.traits as Traits; const met = being.meetings.length; const first = opening(me, being.last);
  const c = audio(); const t0 = c.currentTime + 0.35;
  master.gain.cancelScheduledValues(c.currentTime); master.gain.setValueAtTime(0.8, c.currentTime);
  run = {
    t0, recAt: c.currentTime, step: 0, plan: first, notes: [], all: [], before: null, she: [], timer: 0, recs: [], layers: [], colour: 0, own: motif(being.name.trim(), me),
    mode: mode(), span: mode() === 'turns' ? LOOP : ROUND,
    rounds: mode() === 'turns' ? [] : [{ plan: first, heard: null, lines: [[met && first.reply.length ? 'remember' : 'open']], changed: false }], me, met,
  };
  const r = run;
  if ('MediaRecorder' in window) (Object.keys(taps) as Rec['k'][]).forEach((k) => {
    try { const parts: Blob[] = []; const mr = new MediaRecorder(taps[k]!.stream); mr.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); }; mr.start(1000); r.recs.push({ k, mr, parts }); } catch {}
  });
  r.timer = window.setInterval(tick, 25);
  $('ss-go').textContent = U.stop; $('ss-status').textContent = U.opened; $('ss-canvas').focus({ preventScroll: true });
}

function tick() {
  const r = run; if (!r) return;
  const unit = r.mode === 'turns' ? BEAT / 4 : BEAT / 2; const go = r.mode === 'turns' ? turnStep : step;
  while (run && r.t0 + r.step * unit < ctx!.currentTime + 0.15) { go(r, r.t0 + r.step * unit); r.step++; }
}

function banner(who: Who, text: string) { const b = $('ss-turn'); b.hidden = false; b.className = `ss-turn ${who}`; b.textContent = text; }
/** Turns: a four-bar loop. She adds a layer, you add a layer, and every layer keeps playing. */
function turnStep(r: Run, t: number) {
  const s = r.step % (LOOP_BARS * BEATS * 4); const k = Math.floor(r.step / (LOOP_BARS * BEATS * 4)); const beat = s / 4;
  if (s === 0) {
    if (k > TURNS) { void end(); return; }
    if (k > 0 && k % 2 === 0) { const n = r.layers[k - 1].notes.length; r.rounds[k - 1].lines = [n ? ['yours', n] : ['yoursNone']]; }
    if (k === TURNS) { r.rounds.push({ plan: r.plan, heard: null, lines: [['closing']], changed: true }); banner('both', U.lastPass); }
    else if (k % 2) { r.layers.push({ who: 'you', start: t, notes: [] }); r.rounds.push({ plan: r.plan, heard: null, lines: [['yoursNone']], changed: true }); banner('you', U.yourTurn); }
    else {
      const first = k === 0; const again = first && r.met > 0 && being.last.length >= 3; const mine = r.layers.filter((l) => l.who === 'you');
      const d = first
        ? { notes: (again ? being.last : r.own).map((n) => ({ ...n, vel: 0.6, out: false, from: again })), lines: [[again ? 'remember' : 'open']] as Decision['lines'], colour: 0 as const }
        : herTurn([...mine[mine.length - 1].notes].sort((a, b) => a.beat - b.beat), r.me, being.name.trim(), mine.filter((l) => l.notes.length).length, r.colour);
      r.colour = d.colour; r.layers.push({ who: 'she', start: t, notes: d.notes }); r.rounds.push({ plan: r.plan, heard: null, lines: d.lines, changed: true }); banner('she', first ? U.opened : U.herTurn);
    }
    $('ss-status').textContent = k < TURNS ? `${U.turn} ${k + 1} / ${TURNS}` : '';
  }
  // The pulse belongs to neither side, so it is left out of the separate recordings and of the score.
  if (s % 16 === 0) tone(master, t, CHORDS[r.colour][Math.floor(beat / 4)][0], 0.22, 1.8, 'triangle', 420, 0.02);
  if (s % 4 === 0) tone(master, t, 98, 0.018, 0.05, 'sine', 5000);
  r.layers.forEach((l, i) => {
    if (l.who === 'you' && i === k) return; // you are playing it right now
    const g = Math.max(0.4, 0.82 ** (Math.min(k, TURNS - 1) - i)) * (k === TURNS ? 1.15 : 1);
    l.notes.filter((n) => n.beat === beat).forEach((n) => {
      const who: Who = l.who === 'you' ? 'you' : n.from ? 'both' : 'she';
      if (l.who === 'you') voiceNote(t, n.deg, n.vel * g, n.out, n.sound ?? null);
      else { tone(entityBus, t, midiOf(n.deg) - 12, (0.12 + 0.2 * n.vel) * g, 1.1, 'square', 1200, 0.02); if (i === k) r.she.push({ t, deg: n.deg, who }); }
      spark(n.deg, l.who === 'you' ? 1 - n.vel * g : 0.5, who, t);
    });
  });
}

function step(r: Run, t: number) {
  const perBar = BEATS * 2; const s = r.step % (BARS * perBar); const bar = Math.floor(s / perBar); const e = s % perBar;
  if (s === 0 && r.step > 0) {
    if (r.step / (BARS * perBar) >= MAX_ROUNDS) { void end(); return; }
    const heard = listen(r.notes, t - ROUND, BEAT); const d = decide(heard, r.plan, r.before, r.me);
    r.plan = d.plan; r.before = heard; r.notes = []; r.rounds.push(d);
    $('ss-status').textContent = `${U.round} ${r.rounds.length}`;
  }
  const p = r.plan; const chord = CHORDS[p.colour][Math.floor(bar / 2)]; const L = p.loud;
  const she = (deg: number, who: Who = 'she') => { r.she.push({ t, deg, who }); spark(deg, 0.5, who, t); };
  if (bar % 2 === 0 && e === 0) chord.slice(1).forEach((m) => pad(t, m, 0.035 + 0.035 * L, BEAT * 8));
  if (e === 0 || (e === 5 && p.density > 1)) tone(entityBus, t, chord[0], 0.28 + 0.2 * L, 1.6, 'triangle', 500, 0.02);
  // Plucks: none, half notes, quarters or eighths. She goes silent in the bars she decided to leave to you.
  const every = [0, 4, 2, 1][p.density];
  if (every && e % every === 0 && !p.rests.includes(bar)) {
    const voices = chord.slice(1); const m = voices[[0, 2, 1, 2, 0, 1, 2, 1][(e + bar) % 8]] + (e % 3 === 0 ? 12 : 0);
    tone(entityBus, t, m, (0.1 + 0.16 * L) * (e === 0 ? 1.2 : 0.85), 0.7, 'sine', 4000); she(degOf(m));
  }
  // Her answer to your last phrase, in a voice of its own, from the third bar.
  const at = (s - perBar * 2) / 2;
  p.reply.filter((n) => n.beat === at).forEach((n) => { tone(entityBus, t, midiOf(n.deg) - 12, 0.15 + 0.14 * L, 1.1, 'square', 1100, 0.03); she(n.deg, 'both'); });
}

async function end() {
  const r = run; if (!r) return; run = null; clearInterval(r.timer);
  const now = ctx!.currentTime; const len = now - r.recAt;
  master.gain.setValueAtTime(0.8, now); master.gain.linearRampToValueAtTime(0, now + 0.8);
  $('ss-go').textContent = U.start;
  await new Promise((ok) => setTimeout(ok, 900));
  $('ss-turn').hidden = true;
  await Promise.all(r.recs.map(({ mr }) => new Promise<void>((ok) => { if (mr.state === 'inactive') ok(); else { mr.onstop = () => ok(); mr.stop(); } })));
  if (!run) master.gain.setValueAtTime(0.8, ctx!.currentTime);
  if (r.rounds.length < 2) { $('ss-status').textContent = U.short; return; }
  // A turn that was cut in the middle still says what you managed to add.
  if (r.mode === 'turns' && r.layers.length === r.rounds.length && r.layers.at(-1)!.who === 'you') { const n = r.layers.at(-1)!.notes.length; r.rounds.at(-1)!.lines = [n ? ['yours', n] : ['yoursNone']]; }
  Object.values(result?.url ?? {}).forEach((u) => URL.revokeObjectURL(u));
  const url: Result['url'] = {}; r.recs.forEach(({ k, mr, parts }) => { if (parts.length) url[k] = URL.createObjectURL(new Blob(parts, { type: mr.mimeType || 'audio/webm' })); });
  const type = r.recs[0]?.mr.mimeType || 'audio/webm';
  result = { ...r, len, url };
  // The meeting becomes part of who she is: she keeps the last phrase you played.
  const last = listen(r.all, 0, BEAT).phrase; if (last.length >= 3) being.last = last;
  meeting = { at: new Date().toISOString(), len, felt: '', self: {} }; being.meetings.push(meeting); keep(); portrait();
  marks = []; $('ss-status').textContent = '';
  $('ss-wait').hidden = true; $('ss-after').hidden = false; $('ss-logbox').hidden = true; $('ss-open').hidden = false;
  $<HTMLTextAreaElement>('ss-words').value = '';
  const has = !!url.all; $('ss-audio').hidden = $('ss-dl').hidden = $('ss-mark').hidden = $('ss-solo').hidden = !has;
  $('ss-listen').textContent = has ? U.listen : U.noAudio;
  if (has) { const dl = $<HTMLAnchorElement>('ss-dl'); dl.href = url.all!; dl.download = `session.${type.includes('mp4') ? 'm4a' : 'webm'}`; solo('all', 0, false); }
  const born = r.she.filter((n) => n.who === 'both').length;
  $('ss-who').textContent = `${U.whoH}. ${U.whoSum.replace('{a}', String(r.all.length)).replace('{b}', String(r.she.length - born)).replace('{c}', String(born))}`;
  drawMarks(); $('after').scrollIntoView();
}

/* ---------- afterwards ---------- */
/** Hear the whole, or one side alone, from the same moment. */
function solo(k: Rec['k'], from: number, playing: boolean) {
  if (!result) return; const a = $<HTMLAudioElement>('ss-audio'); a.ontimeupdate = null; a.src = result.url[k]!;
  const ready = () => { a.ontimeupdate = line; a.currentTime = from; if (playing) void a.play(); };
  // Recorded files often have no length until they are read to the end once.
  a.onloadedmetadata = () => { if (a.duration === Infinity) { a.ontimeupdate = ready; a.currentTime = 1e7; } else ready(); };
  const names: [Rec['k'], string][] = [['all', U.soloAll], ['you', U.soloYou], ['she', U.soloShe]];
  $('ss-solo').replaceChildren(...names.filter(([x]) => result!.url[x]).map(([x, name]) => { const b = btn(name, () => solo(x, a.currentTime, !a.paused), ''); b.setAttribute('aria-pressed', String(x === k)); return b; }));
}
/** Your notes are round, hers are square, and what was born between you is a diamond. */
function mark(g: CanvasRenderingContext2D, who: Who, x: number, y: number, r: number) {
  g.beginPath();
  if (who === 'you') g.arc(x, y, r, 0, 7); else if (who === 'she') g.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
  else { g.moveTo(x, y - r * 1.35); g.lineTo(x + r * 1.35, y); g.lineTo(x, y + r * 1.35); g.lineTo(x - r * 1.35, y); g.closePath(); }
  g.fill();
}
const title = (i: number) => (result!.mode === 'turns' ? `${U.turn} ${i + 1} · ${i >= TURNS ? U.soloAll : i % 2 ? U.you : U.she}` : `${U.round} ${i + 1}`);
function drawMarks() {
  $('ss-marks').replaceChildren(...marks.map((m) => { const li = el('li'); const b = btn(`${clock(m)} ×`, () => { marks = marks.filter((x) => x !== m); drawMarks(); }, ''); b.setAttribute('aria-label', `${U.remove} ${clock(m)}`); li.append(b); return li; }));
  line(); compare();
}
const roundAt = (sec: number) => Math.max(0, Math.min(result!.rounds.length - 1, Math.floor((sec + result!.recAt - result!.t0) / result!.span)));
const say = ([code, v]: [string, (string | number)?]) => U[`l_${code}`].replace('{v}', String(v ?? ''));
const heardText = (h: Heard) => `${U.heard} · ${U.notes}: ${h.count} · ${U.quietBars}: ${h.silentBars.length}${h.out ? ` · ${U.outside}: ${h.out}` : ''}`;

function line() {
  if (!result) return; const cv = $<HTMLCanvasElement>('ss-line'); const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
  const dpr = devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr; const g = cv.getContext('2d')!; g.scale(dpr, dpr);
  const r = result; const X = (t: number) => ((t - r.recAt) / r.len) * w; const half = h / 2;
  g.direction = 'ltr'; g.textAlign = 'left'; g.font = '12px "IBM Plex Sans Hebrew", sans-serif'; g.strokeStyle = '#2c2b28'; g.fillStyle = '#8f8b82';
  g.beginPath(); g.moveTo(0, half); g.lineTo(w, half);
  r.rounds.forEach((_, i) => { const x = X(r.t0 + i * r.span); g.moveTo(x, 0); g.lineTo(x, h); g.fillText(String(i + 1), x + 5, 14); }); g.stroke();
  g.fillText(U.you, 5, half - 6); g.fillText(U.she, 5, h - 6);
  g.fillStyle = GLOW.you; r.all.forEach((n) => mark(g, 'you', X(n.t), half - 20 - (n.deg / DEGREES) * (half - 40), n.out ? 4 : 2.5));
  r.she.forEach((n) => { g.fillStyle = GLOW[n.who]; mark(g, n.who, X(n.t), h - 20 - (n.deg / DEGREES) * (half - 34), 2.5); });
  g.strokeStyle = '#ffb340'; marks.forEach((m) => { const x = (m / r.len) * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); });
  const a = $<HTMLAudioElement>('ss-audio'); g.strokeStyle = '#ebe8e0'; const x = (a.currentTime / r.len) * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
}
function compare() {
  if (!result) return; const r = result;
  $('ss-cmp').replaceChildren(...(marks.length ? marks.map((m) => {
    const i = roundAt(m); const d = r.rounds[i]; const li = el('li'); li.append(el('b', `${clock(m)} · ${title(i)}`));
    if (!d.changed && i > 0 && r.mode === 'live') li.append(el('p', U.cmpQuiet)); else { if (r.mode === 'live' || i % 2 === 0) li.append(el('small', U.cmpDid)); d.lines.forEach((x) => li.append(el('p', say(x)))); }
    return li;
  }) : [el('li', U.cmpNone)]));
}
function openLog() {
  if (!result) return;
  $('ss-log').replaceChildren(...result.rounds.map((d, i) => { const li = el('li'); li.append(el('b', title(i))); if (d.heard) li.append(el('small', heardText(d.heard))); d.lines.forEach((x) => li.append(el('p', say(x)))); return li; }));
  $('ss-logbox').hidden = false; $('ss-open').hidden = true; compare(); reflect();
}
/** The way back to the person: her story, quoted from the maker's own words, turned into questions about them. */
const asks = () => ['apart', ...(result!.met ? ['since'] : []), ...(['past', 'want', 'fear', 'bond'] as const).filter((k) => being[k].trim()), 'self'];
const ask = (k: string) => U[`q_${k}`].replace('{v}', () => quote((being as unknown as Record<string, string>)[k] ?? ''));
function reflect() {
  $('ss-qs').replaceChildren(...asks().flatMap((k) => {
    const l = el('label', ask(k), 'ss-l'); l.htmlFor = `ss-q-${k}`; const x = el('textarea', '', 'ss-in ss-two'); x.id = l.htmlFor;
    x.oninput = () => { if (meeting) { meeting.self[k] = x.value; keep(); } }; return [l, x];
  }));
  const past = being.meetings.filter((m) => m !== meeting); $('ss-hist').hidden = !past.length;
  $('ss-histl').replaceChildren(...past.map((m) => {
    const li = el('li'); li.append(el('b', `${new Date(m.at).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB')} · ${clock(m.len)}`));
    [m.felt, ...Object.values(m.self)].filter(Boolean).forEach((t) => li.append(el('p', t))); return li;
  }));
}
function save() {
  if (!result) return; const r = result;
  const txt = [`${being.name} · ${clock(r.len)}`, $('ss-who').textContent!, ...[being.past, being.want, being.fear, being.bond].filter(Boolean), '', ...TRAITS.map((k) => `${question(k)}: ${chosen(k)}`), '',
    `${U.yourWords}:`, $<HTMLTextAreaElement>('ss-words').value || '—', '', `${U.logH}:`,
    ...r.rounds.flatMap((d, i) => [`${title(i)}${d.heard ? ` (${heardText(d.heard)})` : ''}`, ...d.lines.map((x) => `  ${say(x)}`)]), '', `${U.cmpH}:`,
    ...marks.map((m) => `${clock(m)} · ${title(roundAt(m))}`), '', `${U.mirrorH}`, ...asks().flatMap((k) => [ask(k), meeting?.self[k] || '—'])].join('\n');
  const href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })); const a = el('a'); a.href = href; a.download = `${U.file2}-${lang}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(href), 1000);
}

/* ---------- stage: drag, keys, hands ---------- */
const stage = $<HTMLCanvasElement>('ss-canvas'); const video = $<HTMLVideoElement>('ss-video');
type Finger = { x: number; y: number; down: boolean; deg: number; out: boolean };
const hands = new Map<string, Finger>();
/** One finger, hand or mouse: sounds when it goes down and again each time it crosses to another note. */
function move(id: string, x: number, y: number, down: boolean, out: boolean) {
  const f = hands.get(id) ?? { x, y, down: false, deg: -1, out: false }; const deg = Math.max(0, Math.min(DEGREES - 1, Math.floor(x * DEGREES)));
  if (down && (!f.down || deg !== f.deg || out !== f.out)) {
    let v = voice; if (id === 'hand1') { const mine = sounds.flatMap((s, i) => (s && i !== voice ? [i] : [])); if (mine.length) v = mine[0]; }
    play(deg, Math.max(0.2, Math.min(1, 1 - y * 0.85)), out, v);
  }
  hands.set(id, { x, y, down, deg, out });
}
const at = (e: PointerEvent) => { const b = stage.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height] as const; };
stage.onpointerdown = (e) => { stage.setPointerCapture(e.pointerId); const [x, y] = at(e); move(`p${e.pointerId}`, x, y, true, outside || e.shiftKey); };
stage.onpointermove = (e) => { if (hands.get(`p${e.pointerId}`)?.down) { const [x, y] = at(e); move(`p${e.pointerId}`, x, y, true, outside || e.shiftKey); } };
stage.onpointerup = stage.onpointercancel = (e) => { hands.delete(`p${e.pointerId}`); };
const KEYS = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'];
addEventListener('keydown', (e) => {
  const i = KEYS.indexOf(e.code);
  if (i < 0 || e.repeat || e.metaKey || e.ctrlKey || e.altKey || !(run || document.activeElement === stage) || (e.target as HTMLElement).matches('textarea, input:not([type=radio])')) return;
  e.preventDefault(); play(i, 0.75, outside || e.shiftKey);
});
$('ss-out').onclick = () => { outside = !outside; $('ss-out').setAttribute('aria-pressed', String(outside)); };

let cam: MediaStream | null = null; let landmarker: import('@mediapipe/tasks-vision').HandLandmarker | null = null; let lastFrame = -1; const seenAt: number[] = [];
type P = { x: number; y: number };
const dist = (a: P, b: P, r: number) => Math.hypot((a.x - b.x) * r, a.y - b.y);
async function camera() {
  const b = $<HTMLButtonElement>('ss-cam'); const status = $('ss-status');
  if (cam) { cam.getTracks().forEach((x) => x.stop()); cam = null; video.hidden = true; video.srcObject = null; ['hand0', 'hand1'].forEach((k) => hands.delete(k)); b.textContent = U.camOn; status.textContent = ''; return; }
  audio(); b.disabled = true; status.textContent = U.camLoad;
  try { cam = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' } }); }
  catch { status.textContent = U.camNo; b.disabled = false; return; }
  video.srcObject = cam; video.hidden = false; await video.play().catch(() => {});
  try {
    if (!landmarker) {
      const { HandLandmarker } = await import('@mediapipe/tasks-vision');
      landmarker = await HandLandmarker.createFromOptions({ wasmLoaderPath: wasmLoader, wasmBinaryPath: wasmBinary }, { baseOptions: { modelAssetPath: MODEL, delegate: 'GPU' }, runningMode: 'VIDEO', numHands: 2 });
    }
    status.textContent = U.camReady;
  } catch (err) { console.error(err); status.textContent = U.modelNo; }
  b.textContent = U.camOff; b.disabled = false;
}
function track() {
  if (!cam || !landmarker || video.readyState < 2 || video.currentTime === lastFrame) return; lastFrame = video.currentTime;
  const seen = landmarker.detectForVideo(video, performance.now()).landmarks; const r = video.videoWidth / video.videoHeight;
  // The picture is cropped to the stage (object-fit: cover), so map the hand the same way.
  const sr = stage.clientWidth / stage.clientHeight; const kx = r > sr ? r / sr : 1; const ky = r > sr ? 1 : sr / r;
  const order = seen.map((h) => ({ h, x: 0.5 + (0.5 - h[8].x) * kx })).sort((a, b) => b.x - a.x);
  [0, 1].forEach((i) => {
    const id = `hand${i}`; const o = order[i]; if (!o) { if (performance.now() - (seenAt[i] ?? 0) > 200) hands.delete(id); return; } // forgive a dropped frame
    seenAt[i] = performance.now();
    const h = o.h; const palm = dist(h[0], h[9], r) || 1; const was = hands.get(id); const lim = was?.down ? 0.44 : 0.3; // open hand ≈ 1.3, near but apart ≈ 0.38, touching ≈ 0.13
    const idx = dist(h[4], h[8], r) / palm, mid = dist(h[4], h[12], r) / palm; const down = Math.min(idx, mid) < lim;
    const out = down && (was?.down ? was.out : mid < idx); const tip = { x: (h[4].x + h[8].x) / 2, y: (h[4].y + h[8].y) / 2 };
    const c = (v: number) => Math.max(0, Math.min(0.999, v));
    move(id, c(0.5 + (0.5 - tip.x) * kx), c(0.5 + (tip.y - 0.5) * ky), down, outside || out);
  });
}

function draw() {
  requestAnimationFrame(draw); try { track(); } catch (e) { console.error(e); landmarker = null; $('ss-status').textContent = U.modelNo; }
  const w = stage.clientWidth, h = stage.clientHeight; const dpr = Math.min(2, devicePixelRatio || 1);
  if (stage.width !== Math.round(w * dpr)) { stage.width = Math.round(w * dpr); stage.height = Math.round(h * dpr); }
  const g = stage.getContext('2d')!; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); const now = performance.now();
  g.strokeStyle = 'rgba(235,232,224,.13)'; g.beginPath(); for (let i = 1; i < DEGREES; i++) { g.moveTo((i / DEGREES) * w, 0); g.lineTo((i / DEGREES) * w, h); } g.stroke();
  // Her ring: how far through the round we are, and a pulse on every note she plays.
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.16; while (sparks.length && now - sparks[0].at > 1500) sparks.shift();
  const beat = sparks.filter((s) => s.who !== 'you').reduce((m, s) => Math.max(m, 1 - (now - s.at) / 500), 0);
  g.lineWidth = 1.5; const turn: Who = run?.mode === 'turns' ? run.layers.length > TURNS - 1 && (ctx!.currentTime - run.t0) / LOOP >= TURNS ? 'both' : run.layers.at(-1)?.who ?? 'she' : 'she';
  g.strokeStyle = fadeTo(GLOW[turn], 0.35); g.beginPath(); g.arc(cx, cy, R + beat * 8, 0, 7); g.stroke();
  if (run && ctx) { const f = Math.max(0, ((ctx.currentTime - run.t0) % run.span) / run.span); g.lineWidth = 4; g.strokeStyle = GLOW[turn]; g.beginPath(); g.arc(cx, cy, R + beat * 8, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); g.stroke(); }
  sparks.forEach((s) => { const k = (now - s.at) / 1500; if (k >= 1 || k < 0) return; g.lineWidth = 2; g.strokeStyle = fadeTo(GLOW[s.who], 1 - k); g.beginPath(); g.arc(s.x * w, s.y * h, 6 + k * (s.who === 'you' ? 70 : 36), 0, 7); g.stroke(); });
  hands.forEach((f) => { g.fillStyle = f.down ? GLOW.you : 'rgba(235,232,224,.8)'; g.beginPath(); g.arc(f.x * w, f.y * h, f.down ? 14 : 8, 0, 7); g.fill(); if (f.down && f.out) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); } });
  score();
}

/** The shared page: like the drawing, it is built in front of you, and every mark keeps the colour of whoever made it. */
function score() {
  const cv = $<HTMLCanvasElement>('ss-score'); const r = run ?? result; const w = cv.clientWidth, h = cv.clientHeight; const dpr = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const g = cv.getContext('2d')!; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); if (!r || !ctx) return;
  const now = run ? ctx.currentTime : Infinity; const Y = (d: number, top: number, tall: number) => top + tall - 12 - (d / (DEGREES - 1)) * (tall - 24);
  const stroke = (pts: { x: number; y: number; who: Who }[], thick: number, a: number) => {
    // A line joins the notes of one phrase, and each piece of it is in the colour of the note it leads to.
    g.lineWidth = thick; g.lineCap = 'round';
    pts.forEach((p, i) => { if (!i || p.x < pts[i - 1].x) return; g.strokeStyle = fadeTo(INK[p.who], a * 0.55); g.beginPath(); g.moveTo(pts[i - 1].x, pts[i - 1].y); g.lineTo(p.x, p.y); g.stroke(); });
    pts.forEach((p) => { g.fillStyle = fadeTo(INK[p.who], a); mark(g, p.who, p.x, p.y, 2.5 + thick); });
  };
  if (r.mode === 'turns') {
    g.strokeStyle = '#ddd9cf'; g.lineWidth = 1; for (let b = 1; b < LOOP_BARS; b++) { g.beginPath(); g.moveTo((b / LOOP_BARS) * w, 0); g.lineTo((b / LOOP_BARS) * w, h); g.stroke(); }
    const live = r.layers.filter((l) => l.start <= now); const X = (b: number) => 8 + (b / (LOOP_BARS * BEATS)) * (w - 16);
    live.forEach((l, i) => {
      const newest = i === live.length - 1; const seen = l.notes.filter((n) => l.who === 'you' || !newest || l.start + n.beat * BEAT <= now);
      stroke([...seen].sort((a, b) => a.beat - b.beat).map((n) => ({ x: X(n.beat), y: Y(n.deg, 0, h), who: (l.who === 'you' ? 'you' : n.from ? 'both' : 'she') as Who })), newest ? 3 : 1.8, newest ? 1 : 0.7);
    });
  } else {
    // Real time: one strip for every round, the newest at the bottom; you above the line and she below it.
    const total = run ? Math.max(1, Math.floor((now - r.t0) / r.span) + 1) : r.rounds.length; const first = Math.max(0, total - 3); const tall = h / 3;
    for (let i = first; i < total; i++) {
      const top = (i - first) * tall; const from = r.t0 + i * r.span; const X = (t: number) => 8 + ((t - from) / r.span) * (w - 16); const inside = (n: { t: number }) => n.t >= from && n.t < from + r.span && n.t <= now;
      g.strokeStyle = '#ddd9cf'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, top); g.lineTo(w, top); g.stroke();
      const rows: [{ t: number; deg: number }[], (n: never) => Who, number][] = [[r.all.filter(inside), () => 'you', 0], [r.she.filter((n) => n.who === 'she' && inside(n)), () => 'she', tall / 2], [r.she.filter((n) => n.who === 'both' && inside(n)), () => 'both', tall / 2]];
      rows.forEach(([ns, who, dy]) => { let part: { x: number; y: number; who: Who }[] = []; let last = -9; ns.forEach((n) => { if (n.t - last > BEAT * 1.6) { stroke(part, 1.2, 1); part = []; } last = n.t; part.push({ x: X(n.t), y: Y(n.deg, top + dy, tall / 2) , who: who(n as never) }); }); stroke(part, 1.2, 1); });
    }
  }
  if (run) { const f = (((now - r.t0) % r.span) + r.span) % r.span / r.span; g.strokeStyle = '#a39e92'; g.lineWidth = 1; g.beginPath(); g.moveTo(8 + f * (w - 16), 0); g.lineTo(8 + f * (w - 16), h); g.stroke(); }
}
document.querySelectorAll<HTMLInputElement>('input[name="ss-mode"]').forEach((m) => { m.onchange = () => document.querySelectorAll<HTMLElement>('[data-mode]').forEach((p) => { p.hidden = p.dataset.mode !== mode(); }); });

$('ss-go').onclick = () => { if (run) void end(); else begin(); };
$('ss-cam').onclick = () => void camera();
$('ss-mark').onclick = () => { const t = $<HTMLAudioElement>('ss-audio').currentTime; if (!marks.some((m) => Math.abs(m - t) < 0.5)) { marks = [...marks, t].sort((a, b) => a - b); drawMarks(); } };
$('ss-open').onclick = openLog; $('ss-exp').onclick = save;
$('ss-line').onclick = (e) => { if (!result) return; const b = $('ss-line').getBoundingClientRect(); $<HTMLAudioElement>('ss-audio').currentTime = ((e.clientX - b.left) / b.width) * result.len; line(); };
addEventListener('resize', line);
document.addEventListener('visibilitychange', () => { if (document.hidden && run) void end(); }); // background timers cannot keep time
$('ss-words').oninput = (e) => { if (meeting) { meeting.felt = (e.target as HTMLTextAreaElement).value; keep(); } };
fill(); drawSlots(); draw();
