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

// Digi-physical games (from saronpaz.com projects).
export const causeEffect: Video[] = [
  { id: '2wqqlfAAxho', en: 'BallsAway · a digi-physical marble run', he: 'BallsAway · מסלול גולות דיגי־פיזי', year: 2018 },
  { id: 'RpQ9nuL8Qgo', en: 'Rube Goldberg machine · Jerusalem Design Week, 360°', he: 'מכונת רוב גולדברג · שבוע העיצוב בירושלים, 360°', year: 2016 },
  { id: '7xW72XDePOI', en: 'Rube Goldberg machine · Jerusalem Design Week', he: 'מכונת רוב גולדברג · שבוע העיצוב בירושלים', year: 2016 },
];
export const pacmanman: Video[] = [
  { id: 'ts5i1hsiFsQ', en: 'PacManMan · test with Android', he: 'PacManMan · בדיקה עם אנדרואיד', year: 2014 },
  { id: 'j_BgUoO_d_c', en: 'PacManMan · test subject', he: 'PacManMan · נבדק', year: 2014 },
];
export const pacmanmanClips: Video[] = [
  { id: 'mcuSmjXJY2k', en: 'Early testing', he: 'בדיקות ראשונות', year: 2014 },
  { id: '65ZguInKsls', en: 'Test', he: 'בדיקה', year: 2014 },
  { id: 'EsKmwE4498s', en: 'Test', he: 'בדיקה', year: 2014 },
];
export const bitween: Video[] = [
  { id: 'wedSnCyItuA', en: 'BitWeen · LightPong', he: 'BitWeen · LightPong', year: 2016 },
  { id: 'wei84eNnUeU', en: 'BitWeen · SonicPong', he: 'BitWeen · SonicPong', year: 2016 },
];
export const bitweenClips: Video[] = [
  { id: '-afUnE9xX7k', en: 'LightPong · field test', he: 'LightPong · ניסוי בשטח', year: 2016 },
  { id: 'aNwPdb7d0TA', en: 'LightPong · hanging', he: 'LightPong · תלייה', year: 2016 },
  { id: 'vrgc51qw6-k', en: 'SonicPong · hanging', he: 'SonicPong · תלייה', year: 2016 },
  { id: '7jiuIHM7EYU', en: 'SonicPong · field test', he: 'SonicPong · ניסוי בשטח', year: 2014 },
];
export const spacedout: Video[] = [
  { id: 'IQ7-QoXTu68', en: 'SpacedOut · real Space Invaders', he: 'SpacedOut · Space Invaders אמיתי', year: 2016 },
  { id: '6g3ro0qnd-I', en: 'SpacedOut · the making of', he: 'SpacedOut · מאחורי הקלעים', year: 2016 },
];
export const boomshack: Video[] = [
  { id: 'agfozWNexCs', en: 'BoomShack · Sounds of the Old City', he: 'BoomShack · צלילים בעיר העתיקה', year: 2017 },
];
export const simonsays: Video[] = [
  { id: 'yIzMQjL3AqI', en: 'SimonSays · preview', he: 'SimonSays · הצצה', year: 2018 },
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
    key: 'cause-and-effect',
    title: { en: 'Cause&Effect', he: 'Cause&Effect' },
    intro: { en: 'Rube Goldberg machines: pure experience and joy, and no practicality whatsoever. BallsAway, a digi-physical marble run commissioned for Microsoft BlueHat; PlayBall, a mechanical front for a school that made play its speciality; and machines built in a few hours with design students and professionals at Jerusalem Design Week.', he: 'מכונות רוב גולדברג: חוויה ושמחה טהורות, בלי שום תכלית מעשית. BallsAway, מסלול גולות דיגי־פיזי שהוזמן לכנס BlueHat של מיקרוסופט; PlayBall, חזית מכנית לבית ספר שבחר במשחק כהתמחות; ומכונות שנבנו בתוך כמה שעות עם סטודנטים ואנשי עיצוב בשבוע העיצוב בירושלים.' },
    films: causeEffect,
  },
  {
    key: 'pacmanman',
    title: { en: 'PacManMan', he: 'PacManMan' },
    intro: { en: 'A Pac-Man headset that turns the player into Pac-Man: chew to eat the dots and move forward, tilt your head to turn. A tangible take on a virtual game, made at the Geekcon hackathon.', he: 'קסדת פקמן שהופכת את השחקן לפקמן: לועסים כדי לאכול את הנקודות ולהתקדם, ומטים את הראש כדי לפנות. גרסה מוחשית למשחק וירטואלי, שנבנתה בהאקתון Geekcon.' },
    films: pacmanman, clips: pacmanmanClips, clipsTitle: { en: 'Tests', he: 'בדיקות' },
  },
  {
    key: 'bitween',
    title: { en: 'BitWeen', he: 'BitWeen' },
    intro: { en: 'Pong as an experience. LightPong drives a ball of light along a parabola; SonicPong sends your shout through 30 speakers to the other player. Both speed up as you play. On permanent display at MadaTech, the Israel National Museum of Science.', he: 'פונג כחוויה. LightPong מניע כדור של אור במסלול פרבולי; SonicPong שולח את הצעקה שלכם דרך 30 רמקולים אל השחקן השני. שניהם מאיצים ככל שמשחקים. מוצג דרך קבע במדעטק, המוזיאון הלאומי למדע.' },
    films: bitween, clips: bitweenClips, clipsTitle: { en: 'Tests and installation', he: 'ניסויים והקמה' },
  },
  {
    key: 'spacedout',
    title: { en: 'SpacedOut', he: 'SpacedOut' },
    intro: { en: 'Space Invaders in real life: drones with lights fly in formation under autonomous control, and the player shoots lasers from a gunner station that moves on rails. Made at the Geekcon makethon.', he: 'Space Invaders בעולם האמיתי: רחפנים עם תאורה טסים במבנה בשליטה אוטונומית, והשחקן יורה לייזר מעמדת תותחן שנעה על מסילה. נבנה במייקתון Geekcon.' },
    films: spacedout,
  },
  {
    key: 'boomshack',
    title: { en: 'BoomShack', he: 'BoomShack' },
    intro: { en: 'A social percussion instrument. Electronic drumsticks play the beats hidden in everyday objects, and the audience joins in, one rhythm at a time, until it becomes group harmony. Commissioned by the Sounds in the Old City festival, Jerusalem.', he: 'כלי הקשה חברתי. מקלות תיפוף אלקטרוניים מנגנים את המקצבים שחבויים בחפצים יומיומיים, והקהל מצטרף, מקצב אחר מקצב, עד להרמוניה קבוצתית. הוזמן לפסטיבל צלילים בעיר העתיקה, ירושלים.' },
    films: boomshack,
  },
  {
    key: 'simonsays',
    title: { en: 'SimonSays', he: 'SimonSays' },
    intro: { en: 'The classic Simon memory game stretched over an entire field. Cameras read the players\' moves, and the game turns into a group, physical, cooperative one. Made for Intel\'s Urban Experience initiative.', he: 'משחק הזיכרון הקלאסי סיימון, פרוש על פני מגרש שלם. מצלמות מזהות את תנועות השחקנים, והמשחק הופך לקבוצתי, גופני ושיתופי. נבנה במסגרת יוזמת Urban Experience של אינטל.' },
    films: simonsays,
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
