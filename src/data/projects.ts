// Projects shown on the lab index (/lab/) and on their own pages (/lab/<key>/), in this order.
// `kind` drives the filters. Cover images live in public/ or come from YouTube thumbnails.
export type Kind = 'experiment' | 'entity' | 'game' | 'workshop';
export type Project = {
  key: string;
  kind: Kind;
  years: string;
  cover: string; // a path under public/, or a YouTube id prefixed with "yt:"
  coverFit?: 'cover' | 'contain';
  title: { en: string; he: string };
  line: { en: string; he: string };
};

export const projects: Project[] = [
  { key: 'tamalulli', kind: 'experiment', years: '2026', cover: 'lab/tamalulli/cover.jpg',
    title: { en: 'Tamalulli', he: 'טמלולי' },
    line: { en: 'A pocket pet on a round screen that feels touch.', he: 'חיית כיס על מסך עגול, שמרגישה מגע.' } },
  { key: 'tamiyoshi', kind: 'experiment', years: '2026', cover: 'lab/tamiyoshi/cover.png', coverFit: 'contain',
    title: { en: 'Tamiyoshi', he: 'טמיושי' },
    line: { en: 'A pixel pet that lives in your phone, with needs and a temper.', he: 'חיית פיקסלים שגרה בטלפון, עם צרכים ומזג משלה.' } },
  { key: 'oneliner', kind: 'experiment', years: '2026', cover: 'lab/oneliner/2026-11-15_1948.jpg', coverFit: 'contain',
    title: { en: 'OneLiner', he: 'OneLiner' },
    line: { en: 'Drawing together with an entity, one line each.', he: 'רישום משותף עם ישות, קו אחרי קו.' } },
  { key: 'mirrormirror', kind: 'experiment', years: '2016–2026', cover: 'lab/mirrormirror/omen.jpg',
    title: { en: 'MirrorMirror', he: 'MirrorMirror' },
    line: { en: 'Talking to yourself through an entity.', he: 'לדבר עם עצמך דרך ישות.' } },
  { key: 'its-not-you-its-ai', kind: 'experiment', years: '2026', cover: 'lab/podcast/cover.webp', coverFit: 'contain',
    title: { en: "It's Not You, It's AI.", he: "It's Not You, It's AI.\u200e" },
    line: { en: 'A podcast: a human and an AI trying to figure each other out.', he: 'פודקאסט: בן אדם ובינה מלאכותית מנסים להבין זה את זה.' } },
  { key: 'workshop', kind: 'experiment', years: '2026', cover: 'lab/workshop/first-workshop.jpg',
    title: { en: 'Workshop tryouts', he: 'הרצות ניסיון' },
    line: { en: 'Two people, two entities, two relationships.', he: 'שני אנשים, שתי ישויות, שתי מערכות יחסים.' } },
  { key: 'doppelganger', kind: 'entity', years: '2014–2017', cover: 'yt:gI6PaABY3XQ',
    title: { en: 'DoppelGanger', he: 'דופלגנגר' },
    line: { en: 'An installation with several personalities, shown at Science Gallery Dublin.', he: 'מיצב עם כמה אישיויות, שהוצג ב־Science Gallery בדבלין.' } },
  { key: 'klara', kind: 'entity', years: '2017', cover: 'yt:4_8x-MhT5Mc',
    title: { en: 'BackOffice · Klara', he: 'BackOffice · קלרה' },
    line: { en: 'A BackOffice character: what she does and how she was made.', he: 'דמות של BackOffice: מה היא עושה ואיך היא נבנתה.' } },
  { key: 'ai-arcade', kind: 'game', years: '2026', cover: 'lab/arcade/cover.svg',
    title: { en: 'AI Arcade', he: 'AI Arcade' },
    line: { en: 'Physical games against AI opponents, built to be a fair fight.', he: 'משחקים פיזיים מול יריבי AI, שבנויים להיות קרב הוגן.' } },
  { key: 'cause-and-effect', kind: 'game', years: '2013–2018', cover: 'lab/games/causeandeffect.webp',
    title: { en: 'Cause&Effect', he: 'Cause&Effect' },
    line: { en: 'Rube Goldberg machines: pure experience, no practicality.', he: 'מכונות רוב גולדברג: חוויה טהורה, בלי תכלית מעשית.' } },
  { key: 'pacmanman', kind: 'game', years: '2014', cover: 'lab/games/pacmanman.webp',
    title: { en: 'PacManMan', he: 'PacManMan' },
    line: { en: 'A headset that turns the player into Pac-Man.', he: 'קסדה שהופכת את השחקן לפקמן.' } },
  { key: 'bitween', kind: 'game', years: '2014–2017', cover: 'lab/games/bitween.webp',
    title: { en: 'BitWeen', he: 'BitWeen' },
    line: { en: 'Pong played with light and with sound, at MadaTech.', he: 'פונג שמשחקים באור ובקול, במדעטק.' } },
  { key: 'animatronics', kind: 'workshop', years: '2015–2022', cover: 'yt:05yv8Sw_80w',
    title: { en: 'Animatronics', he: 'אנימטרוניקה' },
    line: { en: 'Mechanisms that move like living creatures.', he: 'מנגנונים שנעים כמו יצורים חיים.' } },
  { key: 'toy-hacking', kind: 'workshop', years: '2018–2024', cover: 'yt:7Oh1S4YTW98',
    title: { en: 'Toy hacking', he: 'האקינג לצעצועים' },
    line: { en: 'Toys taken apart and rewired with new behaviours.', he: 'צעצועים שמפורקים ומחווטים מחדש עם התנהגויות חדשות.' } },
];

export const kinds = {
  experiment: { en: 'Experiments', he: 'ניסויים', one: { en: 'Experiment', he: 'ניסוי' } },
  entity: { en: 'Earlier entities', he: 'ישויות קודמות', one: { en: 'Earlier entity', he: 'ישות קודמת' } },
  game: { en: 'Digi-physical games', he: 'משחקים דיגי־פיזיים', one: { en: 'Digi-physical game', he: 'משחק דיגי־פיזי' } },
  workshop: { en: 'Earlier workshops', he: 'סדנאות קודמות', one: { en: 'Earlier workshop', he: 'סדנה קודמת' } },
} as const;
