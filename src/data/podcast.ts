// It's Not You, It's AI. (/lab/its-not-you-its-ai/). Also on saronpaz.com; add new episodes in both places.
type L = { en: string; he: string };
export const podcast = {
  show: 'https://open.spotify.com/show/5m0ENjq25UtzfGFyEO0QaO',
  alt: { en: "Cover of It's Not You, It's AI.: a black speech bubble above a red one", he: "עטיפת הסדרה It's Not You, It's AI.: בועת דיבור שחורה מעל בועה אדומה" } as L,
  status: { en: 'A podcast series, in progress', he: 'סדרת פודקאסטים, בעבודה' } as L,
  lead: { en: 'A human and an artificial intelligence trying to figure each other out.', he: 'בן אדם ובינה מלאכותית מנסים להבין זה את זה.' } as L,
  voices: { en: ['Both voices are synthetic.', 'The relationship is real.'], he: ['שני הקולות סינתטיים.', 'מערכת היחסים אמיתית.'] },
  how: { en: "Short episodes, four to five minutes each, made from Saron's conversations with an AI. They are edited, partly imagined, and spoken by two generated voices.", he: 'פרקים קצרים, ארבע עד חמש דקות כל אחד, שנולדו מהשיחות של שראון עם בינה מלאכותית. הם ערוכים, חלקם מדומיינים, ומושמעים בשני קולות שנוצרו במחשב.' } as L,
  listen: { en: 'Listen on Spotify', he: 'להאזנה בספוטיפיי' } as L,
  play: { en: 'Play here', he: 'לנגן כאן' } as L,
  note: { en: 'Playing an episode here loads the Spotify player.', he: 'הפרקים באנגלית. ניגון פרק כאן טוען את הנגן של ספוטיפיי.' } as L,
  episodes: [
    { id: '6Mok0hts38dDTpvZGJ90vO', title: 'A Mind of Its Own',
      text: { en: "If I ask an AI to disagree with me and it does, hasn't it just given me exactly what I wanted?", he: 'אם אני מבקש מבינה מלאכותית לא להסכים איתי והיא עושה את זה, האם היא לא נתנה לי בדיוק את מה שרציתי?' } as L },
    { id: '4QvHbUZkTNbHYtWCZcnlNs', title: 'Who Gets the First Idea?',
      text: { en: 'If evolution depends on variation, what happens when we all ask the same intelligence for advice? Twelve people, twelve paper cups.', he: 'אם האבולוציה תלויה בשונות, מה קורה כשכולנו מתייעצים עם אותה בינה? שנים עשר אנשים, שתים עשרה כוסות נייר.' } as L },
  ],
};
