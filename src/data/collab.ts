// Research collaborations page (/collaborate/). No partners are claimed: it is an open invitation.
type L = { en: string; he: string };
export const collab = {
  label: { en: 'Research collaborations', he: 'שיתופי פעולה מחקריים' } as L,
  title: { en: 'Research collaborations', he: 'שיתופי פעולה מחקריים' } as L,
  seo: {
    en: 'An invitation to universities, HCI labs, education and creativity researchers and innovation organisations to develop experiences and research on human–AI relationships together.',
    he: 'הזמנה לאוניברסיטאות, למעבדות HCI, לחוקרי חינוך ויצירתיות ולארגוני חדשנות לפתח יחד התנסויות ומחקר על יחסי אדם ובינה מלאכותית.',
  } as L,
  lead: {
    en: 'RetreaTech invites universities, HCI labs, researchers in education, creativity and human–AI relationships, and innovation organisations to develop experiences and research together.',
    he: 'RetreaTech מזמין אוניברסיטאות, מעבדות HCI, חוקרים בתחומי חינוך, יצירתיות ויחסי אדם ובינה מלאכותית, וארגוני חדשנות לפתח יחד התנסויות ומחקר.',
  } as L,
  status: {
    en: 'We are looking for first partners. Nothing here describes an existing partnership.',
    he: 'אנחנו מחפשים שותפים ראשונים. שום דבר כאן לא מתאר שותפות קיימת.',
  } as L,
  whoTitle: { en: 'Who we would like to work with', he: 'עם מי נשמח לעבוד' } as L,
  who: [
    { t: { en: 'HCI and interaction labs', he: 'מעבדות HCI ואינטראקציה' }, d: { en: 'Embodied interaction, physical computing, and how presence and character are designed.', he: 'אינטראקציה מגולמת, מחשוב פיזי, ואיך מעצבים נוכחות ואופי.' } },
    { t: { en: 'Education research', he: 'מחקר חינוכי' }, d: { en: 'Learning about AI through the hands, and making as a way into uncertainty.', he: 'למידה על בינה מלאכותית דרך הידיים, ומייקינג כדרך להתמודד עם אי־ודאות.' } },
    { t: { en: 'Creativity and design research', he: 'מחקר יצירתיות ועיצוב' }, d: { en: 'Co-creation between people and machines: what is made that neither side would make alone.', he: 'יצירה משותפת של אדם ומכונה: מה נוצר שאף צד לא היה יוצר לבד.' } },
    { t: { en: 'Human–AI relationships and social robotics', he: 'יחסי אדם–בינה ורובוטיקה חברתית' }, d: { en: 'Trust, agency, attribution of intention and fairness, studied in play and in encounter.', he: 'אמון, סוכנות, ייחוס כוונות והוגנות, נחקרים במשחק ובמפגש.' } },
    { t: { en: 'Innovation and cultural organisations', he: 'ארגוני חדשנות ותרבות' }, d: { en: 'Teams, museums and festivals that want to experiment with new forms of engagement.', he: 'צוותים, מוזיאונים ופסטיבלים שרוצים להתנסות בצורות מעורבות חדשות.' } },
  ],
  bringTitle: { en: 'What RetreaTech brings', he: 'מה RetreaTech מביא' } as L,
  bring: [
    { t: { en: 'A field setting', he: 'שדה מחקר' }, d: { en: 'Workshops, series and retreats where people build an entity and live with it for days or weeks.', he: 'סדנאות, סדרות וריטריטים שבהם אנשים בונים ישות וחיים איתה ימים או שבועות.' }, link: 'formats' },
    { t: { en: 'Defined experiments', he: 'ניסויים מוגדרים' }, d: { en: 'Nine experiments built into the three stages, from Body First to Fair Play and The Scene.', he: 'תשעה ניסויים שבנויים לתוך שלושת השלבים, מ־Body First ועד המשחק ההוגן והסצנה.' }, link: 'research' },
    { t: { en: 'Working instruments', he: 'כלים עובדים' }, d: { en: 'OneLiner, which logs every line and pause in shared drawing, and the Relational Game Lab canvas.', he: 'OneLiner, שמתעד כל קו וכל השהיה ברישום משותף, והמכוון של מעבדת המשחק היחסי.' }, link: 'lab/oneliner' },
    { t: { en: 'Open questions', he: 'שאלות פתוחות' }, d: { en: 'Open challenges for the workshops, led by fair play between a person and an AI.', he: 'אתגרים פתוחים לסדנאות, ובראשם משחק הוגן בין אדם לבינה מלאכותית.' }, link: 'challenges' },
  ],
  waysTitle: { en: 'Possible ways to work together', he: 'דרכים אפשריות לעבוד יחד' } as L,
  ways: [
    { en: 'Co-designing an experiment that runs inside a workshop cycle.', he: 'תכנון משותף של ניסוי שרץ בתוך מחזור סדנה.' },
    { en: 'A study that follows a full series or a retreat.', he: 'מחקר שמלווה סדרה מלאה או ריטריט.' },
    { en: 'Student projects and theses built on the method and the instruments.', he: 'פרויקטים ועבודות גמר של סטודנטים שנבנים על המתודה ועל הכלים.' },
    { en: 'Developing tools together: logging, canvases, entities.', he: 'פיתוח משותף של כלים: תיעוד, מכוונים, ישויות.' },
    { en: 'A workshop for a research group, as a shared starting point.', he: 'סדנה לקבוצת מחקר, כנקודת פתיחה משותפת.' },
  ],
  principlesTitle: { en: 'How we work', he: 'איך אנחנו עובדים' } as L,
  principles: [
    { en: 'Consent first: documentation only with approval, and participants can stop or opt out at any stage.', he: 'הסכמה קודם כול: תיעוד רק באישור, ומשתתפים יכולים לעצור או לפרוש בכל שלב.' },
    { en: 'Feedback and measured findings are kept apart, and each claim says what kind of evidence it rests on.', he: 'משוב וממצאים מדודים נשמרים בנפרד, וכל טענה מציינת על איזה סוג עדות היא נשענת.' },
    { en: 'No claims about machine consciousness: we study behaviour, perception and the relationship.', he: 'בלי טענות על תודעת מכונה: חוקרים התנהגות, תפיסה ואת היחסים עצמם.' },
    { en: 'Tools and findings are shared openly wherever possible.', he: 'כלים וממצאים משותפים בפתיחות ככל האפשר.' },
  ],
  cta: { en: 'Start a conversation', he: 'לפתוח שיחה' } as L,
  ctaText: {
    en: 'Tell us about your research question or your organisation, and what you would like to explore.',
    he: 'ספרו לנו על שאלת המחקר שלכם או על הארגון, ועל מה שהייתם רוצים לחקור.',
  } as L,
};
