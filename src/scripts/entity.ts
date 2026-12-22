// The entity the visitor builds, shared by every art. She lives in this browser only (localStorage) and brings her
// character, her story and her memory of past meetings from one art to the next.
import type { PhraseNote, Traits } from '../lib/duet';
import type { Pt } from '../lib/line';

export const { lang, ui: U } = JSON.parse(document.getElementById('ss-data')!.textContent!) as { lang: string; ui: Record<string, string> };
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, txt = '', cls = '') => { const x = document.createElement(tag); x.textContent = txt; x.className = cls; return x; };
export const btn = (txt: string, fn: () => void, cls = 'btn ghost small') => { const b = el('button', txt, cls); b.type = 'button'; b.onclick = fn; return b; };
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;


// Who made it: blue for the person and red for the machine, as in OneLiner; violet for what was born between them.
export type Who = 'you' | 'she' | 'both';
export const GLOW: Record<Who, string> = { you: '#7ea6ee', she: '#ee6b7b', both: '#c08cf0' }; // on the dark stage
export const INK: Record<Who, string> = { you: '#26467d', she: '#c8485a', both: '#8147a8' }; // on paper
export const fadeTo = (hex: string, a: number) => hex + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
/** Your notes are round, hers are square, and what was born between you is a diamond. */
export function mark(g: CanvasRenderingContext2D, who: Who, x: number, y: number, r: number) {
  g.beginPath();
  if (who === 'you') g.arc(x, y, r, 0, 7); else if (who === 'she') g.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
  else { g.moveTo(x, y - r * 1.35); g.lineTo(x + r * 1.35, y); g.lineTo(x, y + r * 1.35); g.lineTo(x - r * 1.35, y); g.closePath(); }
  g.fill();
}

/* ---------- who she is, and what has been between you ---------- */
export type Meeting = { art?: 'music' | 'drawing'; at: string; len: number; felt: string; self: Record<string, string> };
export type Being = { v: 1; name: string; past: string; want: string; fear: string; bond: string; traits: Partial<Traits>; meetings: Meeting[]; last: PhraseNote[]; line?: Pt[] };
export const STORE = 'rt-entity-v1';
export const TRAITS = ['start', 'much', 'silence', 'loud', 'breaks', 'pace', 'answer'] as const;
export const FIELDS = ['name', 'past', 'want', 'fear', 'bond'] as const;
export const unborn = (): Being => ({ v: 1, name: '', past: '', want: '', fear: '', bond: '', traits: {}, meetings: [], last: [] });
export let being = unborn();
try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s?.v === 1) being = { ...being, ...s }; } catch {}
export const keep = () => { try { localStorage.setItem(STORE, JSON.stringify(being)); } catch {} };
export const quote = (v: string) => (v.length > 160 ? `${v.slice(0, 160).trim()}…` : v);
export const radio = (k: string) => document.querySelectorAll<HTMLInputElement>(`input[name="ss-t-${k}"]`);
export const question = (k: string) => radio(k)[0].closest('fieldset')!.querySelector('legend')!.textContent!;
export const chosen = (k: string) => [...radio(k)].find((r) => r.checked)?.parentElement!.textContent ?? '';

export function portrait() {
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
export function fill() {
  FIELDS.forEach((k) => { $<HTMLInputElement>(`ss-f-${k}`).value = being[k]; });
  TRAITS.forEach((k) => radio(k).forEach((r) => { r.checked = being.traits[k] === r.value; }));
  portrait();
}
FIELDS.forEach((k) => { $(`ss-f-${k}`).oninput = (e) => { being[k] = (e.target as HTMLInputElement).value; keep(); portrait(); }; });
TRAITS.forEach((k) => radio(k).forEach((r) => { r.onchange = () => { being.traits = { ...being.traits, [k]: r.value }; keep(); portrait(); }; }));
$('ss-bye').onclick = () => { if (!confirm(U.byeQ)) return; being = unborn(); try { localStorage.removeItem(STORE); } catch {} fill(); };
/** She has to be someone before you can play with her. */
export function missing(): boolean {
  const open = TRAITS.filter((k) => !being.traits[k]); const st = $('ss-status');
  if (being.name.trim() && !open.length) return false;
  st.textContent = `${being.name.trim() ? U.needTraits.replace('{v}', String(open.length)) : U.needName} `;
  const a = el('a', U.goBuild); a.href = being.name.trim() ? '#world' : '#who'; st.append(a); return true;
}

/** A meeting becomes part of who she is. */
export let meeting: Meeting | null = null;
export function meet(art: Meeting['art'], len: number) { meeting = { art, at: new Date().toISOString(), len, felt: '', self: {} }; being.meetings.push(meeting); keep(); }

/** The way back to the person: her story, quoted from the maker's own words, turned into questions about them. */
export const asks = (met: boolean) => ['apart', ...(met ? ['since'] : []), ...(['past', 'want', 'fear', 'bond'] as const).filter((k) => being[k].trim()), 'self'];
export const ask = (k: string) => U[`q_${k}`].replace('{v}', () => quote((being as unknown as Record<string, string>)[k] ?? ''));
export function reflect(met: boolean) {
  $('ss-qs').replaceChildren(...asks(met).flatMap((k) => {
    const l = el('label', ask(k), 'ss-l'); l.htmlFor = `ss-q-${k}`; const x = el('textarea', '', 'ss-in ss-two'); x.id = l.htmlFor;
    x.oninput = () => { if (meeting) { meeting.self[k] = x.value; keep(); } }; return [l, x];
  }));
  const past = being.meetings.filter((m) => m !== meeting); $('ss-hist').hidden = !past.length;
  $('ss-histl').replaceChildren(...past.map((m) => {
    const li = el('li'); li.append(el('b', `${new Date(m.at).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB')} · ${U[m.art ?? 'music']} · ${clock(m.len)}`));
    [m.felt, ...Object.values(m.self)].filter(Boolean).forEach((t) => li.append(el('p', t))); return li;
  }));
}
$('ss-words').oninput = (e) => { if (meeting) { meeting.felt = (e.target as HTMLTextAreaElement).value; keep(); } };
fill();
