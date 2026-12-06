import en from '../content/en';
import he from '../content/he';

export type Lang = 'en' | 'he';
export const langs: Lang[] = ['en', 'he'];
const copy = { en, he };

export function t(lang: Lang) {
  return copy[lang] as typeof en;
}

/** Every page lives at /<path>/ in English and /he/<path>/ in Hebrew. */
export function getStaticPaths() {
  return [{ params: { lang: undefined } }, { params: { lang: 'he' } }];
}

export function langFrom(param: string | undefined): Lang {
  return param === 'he' ? 'he' : 'en';
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Build a link: url('he', 'formats/intro') -> /he/formats/intro/ */
export function url(lang: Lang, path = '') {
  const clean = path.replace(/^\/|\/$/g, '');
  const parts = [lang === 'he' ? 'he' : '', clean].filter(Boolean).join('/');
  return `${base}/${parts}${parts ? '/' : ''}`;
}

export function asset(path: string) {
  return `${base}/${path.replace(/^\//, '')}`;
}
