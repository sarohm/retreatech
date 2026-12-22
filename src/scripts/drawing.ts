// Engine for /arts/drawing/: one shared page, line after line. She is the same entity as in the music session.
import { motif, type Line, type Traits } from '../lib/duet';
import { H, W, even, herLine, length, roomFor, signature, type Mine, type Pt, type Stroke } from '../lib/line';
import { $, INK, U, asks, ask, being, btn, chosen, el, keep, lang, mark, meet, meeting, missing, portrait, question, reflect, TRAITS, type Who } from './entity';
import { watchHands } from './hands';

const MAX_TURNS = 24; // a page can only hold so much
const LIFT = 1300; // after this long without a new line, your turn is over
type Turn = { who: 'you' | 'she'; strokes: Stroke[]; lines: Line[] };
type Page = { me: Traits; met: number; turns: Turn[]; started: number };
let page: Page | null = null; // the page in front of you
let open = false; // is it still being drawn?
let phase: 'she' | 'you' | null = null;
let pen: { pts: Pt[]; t0: number } | null = null; let mine: Mine[] = []; let lift = 0; let cursor: Pt | null = null;
let hers: { strokes: Stroke[]; shown: number; speed: number; from: number } | null = null;

const canvas = $<HTMLCanvasElement>('ss-canvas'); const again = $<HTMLCanvasElement>('dr-replay');
const whoOf = (t: Turn, from: boolean): Who => (t.who === 'you' ? 'you' : from ? 'both' : 'she');
const size = (s: Stroke[]) => s.reduce((n, x) => n + x.pts.length, 0);
const ink = () => page!.turns.flatMap((t) => t.strokes.flatMap((s) => s.pts));

/* ---------- drawing on paper ---------- */
/** Draw up to `count` points of a turn. Each line starts with its maker's sign: round for you, square for her, diamond for both. */
function put(g: CanvasRenderingContext2D, t: Turn, count = Infinity) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const s of t.strokes) {
    if (count <= 0) return; const n = Math.min(s.pts.length, Math.ceil(count)); count -= s.pts.length; g.lineWidth = s.width;
    for (let i = 1; i < n;) {
      const from = s.from[i]; g.strokeStyle = INK[whoOf(t, from)]; g.beginPath(); g.moveTo(s.pts[i - 1].x, s.pts[i - 1].y);
      while (i < n && s.from[i] === from) { g.lineTo(s.pts[i].x, s.pts[i].y); i++; } g.stroke();
    }
    const first = whoOf(t, s.from[0]); g.fillStyle = INK[first]; mark(g, first, s.pts[0].x, s.pts[0].y, s.width * 0.6 + 1.8);
  }
}
function paper(cv: HTMLCanvasElement, w = cv.clientWidth, dpr = Math.min(2, devicePixelRatio || 1)) {
  const px = Math.round(w * dpr); if (cv.width !== px) { cv.width = px; cv.height = Math.round((px * H) / W); }
  const g = cv.getContext('2d')!; g.setTransform(px / W, 0, 0, px / W, 0, 0); g.fillStyle = '#f7f6f2'; g.fillRect(0, 0, W, H); return g;
}
function banner(who: Who, text: string) { const b = $('ss-turn'); b.hidden = false; b.className = `ss-turn ${who}`; b.textContent = text; }

function frame(now: number) {
  requestAnimationFrame(frame); eyes.track(); if (!canvas.clientWidth) return;
  if (hers) { hers.shown = Math.max(0, (now - hers.from) * hers.speed); if (hers.shown >= size(hers.strokes)) { hers = null; yourTurn(); } }
  const g = paper(canvas); if (!page) return;
  page.turns.forEach((t, i) => put(g, t, hers && i === page!.turns.length - 1 ? hers.shown : Infinity));
  if (pen || mine.length) put(g, { who: 'you', lines: [], strokes: [...mine.map((m) => m.pts), ...(pen ? [pen.pts] : [])].map(asStroke) });
  if (cursor && phase === 'you') { g.strokeStyle = INK.you; g.lineWidth = 1; g.beginPath(); g.arc(cursor.x, cursor.y, pen ? 4 : 7, 0, 7); g.stroke(); }
}
const asStroke = (pts: Pt[]): Stroke => ({ pts, from: pts.map(() => false), width: 2.6 });

/* ---------- turns ---------- */
function begin() {
  if (missing()) return; const me = being.traits as Traits;
  page = { me, met: being.meetings.length, turns: [], started: performance.now() }; open = true; mine = []; pen = null;
  $('ss-go').textContent = U.stop; if ($('ss-status').textContent === U.short) $('ss-status').textContent = '';
  const own = motif(being.name.trim(), me); const calm = { still: 90, calm: 150, restless: 230 }[me.start];
  // She opens with whatever you left her last: a line, or a phrase of music turned into a line. If you have never met, with herself.
  const line = being.line?.length ? being.line : null; const phrase = !line && page.met && being.last.length >= 3 ? being.last : null;
  const pts = roomFor(line ?? signature(phrase ?? own, me.start, calm), []); const known = !!(line || phrase);
  sheDraws([{ pts, from: pts.map(() => known), width: 2.4 }], [[line ? 'remember' : phrase ? 'rememberMusic' : 'open']], U.opened);
}
function sheDraws(strokes: Stroke[], lines: Line[], text = U.herTurn) {
  phase = 'she'; canvas.classList.remove('mine'); $('ss-pass').hidden = true; banner('she', text); page!.turns.push({ who: 'she', strokes, lines });
  // Her pace is part of her: a still one draws slowly. She also takes a moment before she starts, or before she lets a turn go.
  hers = { strokes, shown: 0, speed: { still: 0.022, calm: 0.032, restless: 0.055 }[page!.me.start], from: performance.now() + (strokes.length ? 650 : 1200) };
  if (!strokes.length) { const h = hers; h.speed = 0; setTimeout(() => { if (hers === h) { hers = null; yourTurn(); } }, 1300); h.strokes = [asStroke([{ x: 0, y: 0 }])]; }
}
function yourTurn() {
  if (!open || !page) return; if (page.turns.length >= MAX_TURNS) { finish(); return; }
  phase = 'you'; mine = []; pen = null; canvas.classList.add('mine'); $('ss-pass').hidden = false; banner('you', U.yourTurn);
}
function handOver() {
  if (phase !== 'you' || !page) return; clearTimeout(lift);
  const drawn = mine; mine = []; pen = null; keepMine(drawn);
  const insisted = page.turns.filter((t) => t.who === 'you' && t.strokes.length).length;
  const a = herLine(drawn, page.me, motif(being.name.trim(), page.me), insisted, ink()); sheDraws(a.strokes, a.lines);
}
function keepMine(drawn: Mine[]) { page!.turns.push({ who: 'you', strokes: drawn.map((m) => asStroke(even(m.pts, 2))).filter((s) => s.pts.length > 1), lines: [drawn.length ? ['yours', drawn.length] : ['yoursNone']] }); }

function down(p: Pt) { if (phase !== 'you' || pen) return; clearTimeout(lift); pen = { pts: [p], t0: performance.now() }; }
function go(p: Pt) { if (!pen) return; const q = pen.pts[pen.pts.length - 1]; if (Math.hypot(p.x - q.x, p.y - q.y) > 0.8) pen.pts.push(p); }
function up() {
  if (!pen) return; const m = { pts: pen.pts, ms: performance.now() - pen.t0 }; pen = null;
  if (length(m.pts) >= 6) mine.push(m); // a stray touch is not a line
  clearTimeout(lift); if (mine.length) lift = window.setTimeout(handOver, LIFT);
}

const at = (e: PointerEvent): Pt => { const b = canvas.getBoundingClientRect(); const c = (v: number) => Math.max(0.004, Math.min(0.996, v)); return { x: c((e.clientX - b.left) / b.width) * W, y: c((e.clientY - b.top) / b.height) * H }; };
let pointer = -1;
canvas.onpointerdown = (e) => { if (pen || e.button) return; pointer = e.pointerId; canvas.setPointerCapture(pointer); down(at(e)); };
canvas.onpointermove = (e) => { if (e.pointerId === pointer) (e.getCoalescedEvents?.() ?? [e]).concat(e).forEach((x) => go(at(x))); };
canvas.onpointerup = canvas.onpointercancel = (e) => { if (e.pointerId === pointer) { pointer = -1; up(); } };
let hand = false;
const eyes = watchHands({
  video: $<HTMLVideoElement>('ss-video'), stage: canvas, count: 1,
  move(_, x, y, isDown) {
    const p = { x: x * W, y: y * H }; cursor = cursor ? { x: cursor.x + (p.x - cursor.x) * 0.45, y: cursor.y + (p.y - cursor.y) * 0.45 } : p; // steady the hand a little
    if (isDown && !hand) down(cursor); else if (isDown) go(cursor); else if (hand) up(); hand = isDown;
  },
  lost() { if (hand) up(); hand = false; cursor = null; },
});

/* ---------- finished: back over how it was built ---------- */
let done: Page | null = null; let side: 'all' | 'you' | 'she' = 'all'; let marks: number[] = []; let playing = 0;
function finish() {
  if (!page || !open) return; clearTimeout(lift);
  if (pen) { mine.push({ pts: pen.pts, ms: performance.now() - pen.t0 }); pen = null; } if (phase === 'you' && mine.length) keepMine(mine); mine = [];
  open = false; phase = null; hers = null; canvas.classList.remove('mine'); $('ss-pass').hidden = true; $('ss-go').textContent = U.againBtn;
  const yours = page.turns.filter((t) => t.who === 'you' && t.strokes.length);
  if (!yours.length) { $('ss-turn').hidden = true; $('ss-status').textContent = U.short; $('ss-go').textContent = U.start; return; }
  banner('both', U.done); done = page; marks = []; side = 'all';
  being.line = even(yours[yours.length - 1].strokes.at(-1)!.pts, 4).slice(-140).map((p) => ({ x: Math.round(p.x), y: Math.round(p.y) }));
  meet('drawing', (performance.now() - page.started) / 1000); portrait();
  $('ss-wait').hidden = true; $('ss-after').hidden = false; $('ss-logbox').hidden = true; $('ss-open').hidden = false; $<HTMLTextAreaElement>('ss-words').value = '';
  const part = { you: 0, she: 0, both: 0 };
  done.turns.forEach((t) => t.strokes.forEach((s) => s.pts.forEach((p, i) => { if (i) part[whoOf(t, s.from[i])] += Math.hypot(p.x - s.pts[i - 1].x, p.y - s.pts[i - 1].y); })));
  const all = part.you + part.she + part.both; const pc = (n: number) => `${Math.round((n / all) * 100)}%`;
  $('ss-who').textContent = `${U.whoH}. ${U.whoSum.replace('{a}', pc(part.you)).replace('{b}', pc(part.she)).replace('{c}', pc(part.both))}`;
  $<HTMLInputElement>('dr-at').value = '1'; buttons(); show(1); compare(); $('after').scrollIntoView();
}
const total = () => done!.turns.reduce((n, t) => n + size(t.strokes), 0);
function show(k: number, cv = again, px?: number) {
  if (!done) return; const g = px ? paper(cv, px, 1) : paper(cv); let left = k * total();
  done.turns.forEach((t) => { const n = size(t.strokes); if (left > 0 && (side === 'all' || side === t.who)) put(g, t, left); left -= n; });
}
const title = (i: number) => `${U.turn} ${i + 1} · ${done!.turns[i].who === 'you' ? U.you : U.she}`;
const say = ([code, v]: Line) => U[`l_${code}`].replace('{v}', String(v ?? ''));
function buttons() {
  $('ss-solo').replaceChildren(...([['all', U.soloAll], ['you', U.soloYou], ['she', U.soloShe]] as const).map(([k, name]) => { const b = btn(name, () => { side = k; buttons(); show(+$<HTMLInputElement>('dr-at').value); }, ''); b.setAttribute('aria-pressed', String(side === k)); return b; }));
  $('ss-marks').replaceChildren(...done!.turns.flatMap((t, i) => {
    if (!t.strokes.length) return []; const b = btn(String(i + 1), () => {
      marks = marks.includes(i) ? marks.filter((m) => m !== i) : [...marks, i].sort((a, z) => a - z); cancelAnimationFrame(playing);
      const k = done!.turns.slice(0, i + 1).reduce((n, x) => n + size(x.strokes), 0) / total(); $<HTMLInputElement>('dr-at').value = String(k); buttons(); show(k); compare();
    }, ''); b.setAttribute('aria-pressed', String(marks.includes(i))); b.setAttribute('aria-label', `${U.markLine} ${i + 1}`); b.title = title(i); return [b];
  }));
}
function replay() {
  if (!done) return; cancelAnimationFrame(playing); const t0 = performance.now(); const ms = Math.min(14000, 2500 + total() * 5);
  const tick = () => { const k = Math.min(1, (performance.now() - t0) / ms); $<HTMLInputElement>('dr-at').value = String(k); show(k); if (k < 1) playing = requestAnimationFrame(tick); }; tick();
}
function compare() {
  if (!done) return; const d = done;
  $('ss-cmp').replaceChildren(...(marks.length ? marks.map((i) => { const li = el('li'); li.append(el('b', title(i))); d.turns[i].lines.forEach((x) => li.append(el('p', say(x)))); const next = d.turns[i + 1]; if (d.turns[i].who === 'you' && next) { li.append(el('small', U.cmpDid)); next.lines.forEach((x) => li.append(el('p', say(x)))); } return li; }) : [el('li', U.cmpNone)]));
}
function openLog() {
  if (!done) return; $('ss-log').replaceChildren(...done.turns.map((t, i) => { const li = el('li'); li.append(el('b', title(i))); t.lines.forEach((x) => li.append(el('p', say(x)))); return li; }));
  $('ss-logbox').hidden = false; $('ss-open').hidden = true; compare(); reflect(done.met > 0);
}
function give(blob: Blob, name: string) { const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
function save() {
  if (!done) return; const d = done;
  const txt = [being.name, $('ss-who').textContent!, ...[being.past, being.want, being.fear, being.bond].filter(Boolean), '', ...TRAITS.map((k) => `${question(k)}: ${chosen(k)}`), '',
    `${U.yourWords}:`, $<HTMLTextAreaElement>('ss-words').value || '—', '', `${U.logH}:`, ...d.turns.flatMap((t, i) => [title(i), ...t.lines.map((x) => `  ${say(x)}`)]), '',
    `${U.cmpH}:`, ...marks.map(title), '', U.mirrorH, ...asks(d.met > 0).flatMap((k) => [ask(k), meeting?.self[k] || '—'])].join('\n');
  give(new Blob([txt], { type: 'text/plain;charset=utf-8' }), `${U.file2}-${lang}.txt`);
}

$('ss-go').onclick = () => { if (open) finish(); else begin(); };
$('ss-pass').onclick = handOver; $('ss-open').onclick = openLog; $('ss-exp').onclick = save; $('dr-play').onclick = replay;
$('dr-at').oninput = (e) => { cancelAnimationFrame(playing); show(+(e.target as HTMLInputElement).value); };
$('ss-dl').onclick = () => { const cv = document.createElement('canvas'); show(1, cv, 2000); cv.toBlob((b) => { if (b) give(b, 'drawing.png'); }); };
addEventListener('resize', () => show(+$<HTMLInputElement>('dr-at').value));
requestAnimationFrame(frame);
