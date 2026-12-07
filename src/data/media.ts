// Videos from past workshops (YouTube). Playlists:
// Toy hacking  https://www.youtube.com/playlist?list=PLa6DWpGEZf8u9Ap5Ag0B7J7FfOwMpLgPl
// Animatronics https://www.youtube.com/playlist?list=PLa6DWpGEZf8szkGw7CD4jbKZqwODvIYBD
// `featured` videos also appear on the home page.
export type Video = { id: string; en: string; he: string; year: number; featured?: boolean };

export const animatronics: Video[] = [
  { id: '05yv8Sw_80w', en: 'Animatronix · Bezalel MDes, Design & Technology', he: 'אנימטרוניקס · בצלאל, תואר שני בעיצוב וטכנולוגיה', year: 2022, featured: true },
  { id: 'JQgZRI0f6DI', en: 'Animatronix · Bezalel MDes', he: 'אנימטרוניקס · בצלאל, תואר שני', year: 2021 },
  { id: 'L1GPujghdXw', en: 'Animatronix · Sapir', he: 'אנימטרוניקס · ספיר', year: 2021 },
  { id: 'RsQdfXkvQE0', en: 'Animal motion · physical computing, Musrara New Media', he: 'תנועה חייתית · תכנות פיזי, מוסררה, המחלקה לניו מדיה', year: 2015, featured: true },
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

export const featured = [...animatronics, ...toyHacking].filter((v) => v.featured);
