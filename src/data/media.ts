// Videos from past workshops (YouTube). Playlists:
// Toy hacking  https://www.youtube.com/playlist?list=PLa6DWpGEZf8u9Ap5Ag0B7J7FfOwMpLgPl
// Animatronics https://www.youtube.com/playlist?list=PLa6DWpGEZf8szkGw7CD4jbKZqwODvIYBD
// DoppelGanger https://www.youtube.com/playlist?list=PLVFHt_u7b7bGriRHce8GBIDgBDPLjIj0p
// BackOffice   https://www.youtube.com/playlist?list=PLVFHt_u7b7bEpw1M9TMAX1x2154CUGq_W
// `featured` videos also appear on the home page.
export type Video = { id: string; en: string; he: string; year: number; featured?: boolean };

export const mirrorEarlier: Video[] = [
  { id: 'cvXMRDofOlI', en: 'MirrorMirror · tryout', he: 'MirrorMirror · ניסיון ראשון', year: 2016 },
  { id: 'qLfrBTCDRhw', en: 'MirrorMirror', he: 'MirrorMirror', year: 2016 },
  { id: '5pukUs2WP5I', en: 'MirrorMirror · Hansen House, a glimpse', he: 'MirrorMirror · בית הנסן, הצצה', year: 2018 },
  { id: 'xNkbHbYQTxc', en: 'MirrorMirror · Hansen House', he: 'MirrorMirror · בית הנסן', year: 2019 },
];

export const doppelganger: Video[] = [
  { id: 'gI6PaABY3XQ', en: 'DoppelGanger · Science Gallery Dublin', he: 'דופלגנגר · Science Gallery דבלין', year: 2017, featured: true },
  { id: 'AZ-Czyu6cOo', en: 'DoppelGanger · live show', he: 'דופלגנגר · מופע חי', year: 2015 },
  { id: 'funwBjEWyzM', en: 'DoppelGanger · set up', he: 'דופלגנגר · הקמה', year: 2017 },
];

export const doppelgangerClips: Video[] = [
  { id: '1hFgxRXSCxk', en: 'Personality · the dancer', he: 'אישיות · הרקדן', year: 2014 },
  { id: '34vB191eZQQ', en: 'Personality · neurotic', he: 'אישיות · נוירוטי', year: 2014 },
  { id: 'KePhjsnCpnU', en: 'Personality · snapshot', he: 'אישיות · תמונת בזק', year: 2014 },
  { id: '8dfWkjarHsk', en: 'Personality · stop motion', he: 'אישיות · סטופ מושן', year: 2014 },
  { id: '_etYu8Y2yU0', en: 'DoppelGanger', he: 'דופלגנגר', year: 2014 },
  { id: 'c5e8hlZefwg', en: 'We are live', he: 'אנחנו באוויר', year: 2014 },
  { id: 'zvw2tEadcfw', en: 'v2 · test before Dublin', he: 'גרסה 2 · בדיקה לפני דבלין', year: 2017 },
  { id: 'GhWi3cscbTY', en: 'Taking life', he: 'מתעורר לחיים', year: 2017 },
];

export const klara: Video[] = [
  { id: '4_8x-MhT5Mc', en: 'BackOffice · Klara · intro', he: 'BackOffice · קלרה · היכרות', year: 2017, featured: true },
  { id: 'fWMs9Jm4juk', en: 'BackOffice · Klara · making of', he: 'BackOffice · קלרה · מאחורי הקלעים', year: 2017 },
];

export const klaraClips: Video[] = [
  { id: 'EvQlcpUETb0', en: 'Feature · mail', he: 'יכולת · דואר', year: 2017 },
  { id: 'Y4dNcecEigI', en: 'Feature · happy birthday', he: 'יכולת · יום הולדת שמח', year: 2017 },
  { id: 'zaYPFNfkfFs', en: 'Feature · play digital', he: 'יכולת · משחק דיגיטלי', year: 2017 },
  { id: '62CbaZLPa3g', en: 'Feature · play physical', he: 'יכולת · משחק פיזי', year: 2017 },
];

export const animatronics: Video[] = [
  { id: '05yv8Sw_80w', en: 'Animatronix · Bezalel MDes, Design & Technology', he: 'אנימטרוניקס · בצלאל, תואר שני בעיצוב וטכנולוגיה', year: 2022, featured: true },
  { id: 'JQgZRI0f6DI', en: 'Animatronix · Bezalel MDes', he: 'אנימטרוניקס · בצלאל, תואר שני', year: 2021 },
  { id: 'L1GPujghdXw', en: 'Animatronix · Sapir', he: 'אנימטרוניקס · ספיר', year: 2021 },
  { id: 'RsQdfXkvQE0', en: 'Animal motion · physical computing, Musrara New Media', he: 'תנועה חייתית · תכנות פיזי, מוסררה, המחלקה לניו מדיה', year: 2015 },
];

export const toyHacking: Video[] = [
  { id: '7Oh1S4YTW98', en: 'Toy hacking workshop · SAP', he: 'סדנת האקינג לצעצועים · SAP', year: 2022, featured: true },
  { id: 'XgUY2p-blnM', en: 'Toy hacking · Bezalel MDes', he: 'האקינג לצעצועים · בצלאל, תואר שני', year: 2020 },
];

export const toyClips: Video[] = [
  { id: 'K-484fUCw4c', en: 'Workshop 2024', he: 'סדנה 2024', year: 2024 },
  { id: 'bj5xeztxbAo', en: 'Workshop 2024 · #2', he: 'סדנה 2024 · 2#', year: 2024 },
  { id: '2JHZ8Xs1K_c', en: 'Blow trigger', he: 'הפעלה בנשיפה', year: 2020 },
  { id: '5iXKpZOit90', en: 'Mix & match', he: 'ערבוב והתאמה', year: 2020 },
  { id: '_4QFjAugCys', en: 'Mix & match 2', he: 'ערבוב והתאמה 2', year: 2020 },
  { id: 'NEDIivczcW8', en: 'Mix & match 3', he: 'ערבוב והתאמה 3', year: 2020 },
  { id: 'rHbnKibGpU8', en: 'Alarm cow', he: 'פרה מעוררת', year: 2018 },
  { id: 'nsqtWXEzpEY', en: 'Alarm cow · take 2', he: 'פרה מעוררת · טייק 2', year: 2018 },
  { id: 'CONEH7-xefc', en: 'Dinosaur bell', he: 'פעמון דינוזאור', year: 2018 },
  { id: 'lBtU1Bky7Wo', en: 'Dino doorbell', he: 'פעמון דלת דינוזאור', year: 2018 },
];

// Groups shown on the lab page, in order. To add a project (e.g. from monday.com days),
// add its videos above and one block here; the page and its numbering follow.
export type Group = {
  key: string;
  title: { en: string; he: string };
  intro: { en: string; he: string };
  films: Video[];
  clips?: Video[];
  clipsTitle?: { en: string; he: string };
  playlist?: string;
};

export const groups: Group[] = [
  {
    key: 'doppelganger',
    title: { en: 'DoppelGanger', he: 'דופלגנגר' },
    intro: { en: 'An installation by the ForReal team with several personalities, shown at Science Gallery Dublin.', he: 'מיצב של צוות ForReal עם כמה אישיויות, שהוצג ב־Science Gallery בדבלין.' },
    films: doppelganger,
    clips: doppelgangerClips,
    clipsTitle: { en: 'Personalities and tests', he: 'אישיויות ובדיקות' },
    playlist: 'PLVFHt_u7b7bGriRHce8GBIDgBDPLjIj0p',
  },
  {
    key: 'klara',
    title: { en: 'BackOffice · Klara', he: 'BackOffice · קלרה' },
    intro: { en: 'Klara, a BackOffice character by the ForReal team: what she does, and how she was made.', he: 'קלרה, דמות של BackOffice מאת צוות ForReal: מה היא עושה ואיך היא נבנתה.' },
    films: klara,
    clips: klaraClips,
    clipsTitle: { en: 'Features', he: 'יכולות' },
    playlist: 'PLVFHt_u7b7bEpw1M9TMAX1x2154CUGq_W',
  },
  {
    key: 'animatronics',
    title: { en: 'Animatronics', he: 'אנימטרוניקה' },
    intro: { en: 'Mechanisms, motors and code that move like living creatures.', he: 'מנגנונים, מנועים וקוד שנעים כמו יצורים חיים.' },
    films: animatronics,
    playlist: 'PLa6DWpGEZf8szkGw7CD4jbKZqwODvIYBD',
  },
  {
    key: 'toy-hacking',
    title: { en: 'Toy hacking', he: 'האקינג לצעצועים' },
    intro: { en: 'Taking toys apart and rewiring them with new triggers and behaviours.', he: 'מפרקים צעצועים ומחווטים אותם מחדש עם טריגרים והתנהגויות חדשים.' },
    films: toyHacking,
    clips: toyClips,
    clipsTitle: { en: 'Short clips', he: 'קטעים קצרים' },
    playlist: 'PLa6DWpGEZf8u9Ap5Ag0B7J7FfOwMpLgPl',
  },
];

export const featured = groups.flatMap((g) => g.films).filter((v) => v.featured);
