// OpenSpace (/openspace/): AI entities for organisations. The English is Saron's copy; the Hebrew is a translation of it.
import type { Video } from './media';
type L = { en: string; he: string };
type Item = { t: L; d: L; link?: string; href?: string };
export const openspace = {
  name: 'OpenSpace',
  title: { en: 'Entities that live in your organisation.', he: 'ישויות שחיות בארגון שלכם.' } as L,
  seo: { en: 'OpenSpace develops AI entities for organisations: on every desk, around the office and out to visitors, built with an in-house team that we train.', he: 'OpenSpace מפתחת ישויות בינה מלאכותית לארגונים: על כל שולחן, ברחבי המשרד ומול מבקרים, עם צוות פנימי שאנחנו מכשירים.' } as L,
  lead: { en: 'Every organisation is bringing AI in. Most of it stays on screens and in chat windows, and changes little in how people work together. The best practice for living with it has not settled yet.', he: 'כל ארגון מכניס היום בינה מלאכותית. רובה נשארת על מסכים ובחלונות צ׳אט, וכמעט לא משנה את הדרך שבה אנשים עובדים יחד. עוד לא התגבשה הדרך הנכונה לחיות איתה.' } as L,
  about: { en: 'OpenSpace develops AI entities for organisations. Personal ones that sit on every desk, shared ones that move around the office, public ones that meet visitors. Each entity takes a place in the organisation and a place in the space. We build them with an in-house team that we train, so the organisation can keep making its own.', he: 'OpenSpace מפתחת ישויות בינה מלאכותית לארגונים. ישויות אישיות שיושבות על כל שולחן, משותפות שנעות במשרד, וציבוריות שפוגשות מבקרים. כל ישות תופסת מקום בארגון ומקום במרחב. אנחנו בונים אותן עם צוות פנימי שאנחנו מכשירים, כדי שהארגון יוכל להמשיך ליצור ישויות משלו.' } as L,
  belongH: { en: 'Where an entity belongs', he: 'איפה המקום של ישות' } as L,
  belong: [
    { t: { en: 'Value', he: 'ערך' }, d: { en: 'We find the points where an entity can give the most: a ritual, a bottleneck, a moment that keeps getting lost.', he: 'אנחנו מוצאים את הנקודות שבהן ישות יכולה לתת הכי הרבה: טקס, צוואר בקבוק, רגע שהולך לאיבוד שוב ושוב.' } },
    { t: { en: 'Junction', he: 'צומת' }, d: { en: 'We find the physical and structural junctions where it can also reflect something meaningful about how the organisation runs, like the entrance, the kitchen or the meeting-room door.', he: 'אנחנו מוצאים את הצמתים, במרחב ובמבנה, שבהם היא יכולה גם לשקף משהו משמעותי על הדרך שבה הארגון פועל, כמו הכניסה, המטבח או הדלת של חדר הישיבות.' } },
    { t: { en: 'Function', he: 'תפקיד' }, d: { en: 'We design what it does with the people who will live with it, and let it change as the organisation changes.', he: 'אנחנו מעצבים את מה שהיא עושה יחד עם האנשים שיחיו איתה, ונותנים לה להשתנות כשהארגון משתנה.' } },
  ] as Item[],
  labH: { en: 'The office as a living lab', he: 'המשרד כמעבדה חיה' } as L,
  lab: { en: 'Employees socialise with entities that come and go and grow together with the organisation. The entities ask questions, reflect patterns back and keep the organisation in motion. This is how an organisation needs to live today. The privilege of organisational stagnation no longer exists.', he: 'העובדים מתחברים עם ישויות שבאות והולכות וגדלות יחד עם הארגון. הישויות שואלות שאלות, משקפות דפוסים ושומרות על הארגון בתנועה. כך ארגון צריך לחיות היום. הפריבילגיה של קיפאון ארגוני כבר לא קיימת.' } as L,
  stagesH: { en: 'Three stages in the life of an entity', he: 'שלושה שלבים בחיים של ישות' } as L,
  stages: [
    { t: { en: 'Employees', he: 'עובדים' }, d: { en: 'It starts inside, built with the employees and for them. The entity learns the place, and the place learns to trust it.', he: 'היא מתחילה בפנים, נבנית עם העובדים ובשבילם. הישות לומדת את המקום, והמקום לומד לתת בה אמון.' } },
    { t: { en: 'Brand', he: 'מותג' }, d: { en: 'It grows into the organisation’s brand entity and steps outside to represent it. That takes a deeper level of trust.', he: 'היא גדלה והופכת לישות המותג של הארגון, ויוצאת החוצה לייצג אותו. זה דורש אמון עמוק יותר.' } },
    { t: { en: 'Clients', he: 'לקוחות' }, d: { en: 'It becomes a partner in real client relationships, finds its way into the product, and leaves the home base to serve as the organisation’s ambassador at its clients.', he: 'היא הופכת לשותפה ביחסים אמיתיים עם לקוחות, מוצאת את דרכה אל תוך המוצר, ויוצאת מהבית לשמש שגרירה של הארגון אצל הלקוחות שלו.' } },
  ] as Item[],
  builtH: { en: 'Entities we have built', he: 'ישויות שבנינו' } as L,
  built: [
    { t: { en: 'Klara, BackOffice (Klarna, 2017)', he: 'קלרה, BackOffice (Klarna, 2017)' }, d: { en: 'A robot that joined daily office life. In a makeathon, the employees built new features for it, made for their own workplace.', he: 'רובוט שהצטרף לחיי היום־יום במשרד. במייקתון העובדים בנו לו יכולות חדשות, שמתאימות למקום העבודה שלהם.' }, link: 'lab/klara' },
    { t: { en: 'Dusty, mondayMakers (monday.com)', he: 'Dusty, mondayMakers (monday.com)' }, d: { en: 'An office robot that greets guests, celebrates birthdays and plays.', he: 'רובוט משרדי שמקבל אורחים, חוגג ימי הולדת ומשחק.' } },
    { t: { en: 'FocusTime, LightHouse, TimeLine, RoboGong, mondayMakers', he: 'FocusTime, LightHouse, TimeLine, RoboGong, mondayMakers' }, d: { en: 'Desk and office entities that turn company culture into everyday moments and real-time data.', he: 'ישויות לשולחן ולמשרד, שהופכות את תרבות החברה לרגעים יומיומיים ולנתונים בזמן אמת.' }, href: 'https://saronpaz.com/portfolio/mondaymakers/' },
    { t: { en: 'MakeLab Abuja and Accra', he: 'MakeLab אבוג׳ה ואקרה' }, d: { en: 'Innovation centres built from empty halls and handed to the local teams who still run them. In one bootcamp, 28 fellows went from a drawing to a working prototype.', he: 'מרכזי חדשנות שנבנו מאולמות ריקים ונמסרו לצוותים המקומיים, שמפעילים אותם עד היום. בבוטקמפ אחד 28 משתתפים עברו משרטוט לאב־טיפוס עובד.' }, href: 'https://saronpaz.com/portfolio/makelab-global-network/' },
  ] as Item[],
  videos: [
    { id: '4_8x-MhT5Mc', en: 'BackOffice · Klara', he: 'BackOffice · קלרה', year: 2017 },
    { id: 'Mp_LGW0bY9E', en: 'mondayMakers · intro', he: 'mondayMakers · היכרות', year: '\u20662024–2026\u2069' },
    { id: '_vPXTlkKew0', en: 'FocusTime', he: 'FocusTime', year: '\u20662024–2026\u2069' },
    { id: '8inHYPOb-6o', en: 'LightHouse', he: 'LightHouse', year: '\u20662024–2026\u2069' },
    { id: 'IlOCu9bHONE', en: 'TimeLine', he: 'TimeLine', year: '\u20662024–2026\u2069' },
    { id: '7nq-DRixfrg', en: 'RoboGong', he: 'RoboGong', year: '\u20662024–2026\u2069' },
  ] as unknown as Video[],
  setupH: { en: 'How an OpenSpace is set up', he: 'איך מקימים OpenSpace' } as L,
  setup: [
    { t: { en: 'Listen', he: 'מקשיבים' }, d: { en: 'Map the organisation’s rhythms, values and junctions, and choose where the first entity belongs.', he: 'ממפים את הקצב, הערכים והצמתים של הארגון, ובוחרים איפה המקום של הישות הראשונה.' } },
    { t: { en: 'First entity', he: 'ישות ראשונה' }, d: { en: 'A pilot sprint: build one entity with a team and place it in the space.', he: 'ספרינט פיילוט: בונים ישות אחת עם צוות ומציבים אותה במרחב.' } },
    { t: { en: 'Train the team', he: 'מכשירים את הצוות' }, d: { en: 'In-house makers learn to build and evolve entities with AI.', he: 'מייקרים מתוך הארגון לומדים לבנות ישויות ולפתח אותן עם בינה מלאכותית.' } },
    { t: { en: 'Living lab', he: 'מעבדה חיה' }, d: { en: 'A space and a cycle in which entities are replaced, upgraded and grow.', he: 'מרחב ומחזוריות שבהם ישויות מתחלפות, משתדרגות וגדלות.' } },
    { t: { en: 'Reflect', he: 'משקפים' }, d: { en: 'What the entities see and hear becomes a mirror of the culture, and a way to measure how values live day to day.', he: 'מה שהישויות רואות ושומעות הופך למראה של התרבות, ולדרך למדוד איך הערכים חיים ביום־יום.' } },
  ] as Item[],
  forWho: { en: 'For schools and education, non-profits, public bodies and companies.', he: 'לבתי ספר ולחינוך, לעמותות, לגופים ציבוריים ולחברות.' } as L,
  startH: { en: 'Start with one conversation.', he: 'מתחילים בשיחה אחת.' } as L,
  price: { en: 'Pricing on request', he: 'מחיר לפי בקשה' } as L,
  cta: { en: 'Contact for a quote', he: 'לקבלת הצעת מחיר' } as L,
  more: { en: 'More', he: 'עוד' } as L,
};
