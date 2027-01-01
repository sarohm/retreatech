// Live talks (/talks/). Source: Saron's LIVE 2027 catalogue (Hebrew); the English is a translation of it.
// Written in Saron's own voice. Follow-ups without a link are formats that have not run yet, and say so.
import type { Video } from './media';
type L = { en: string; he: string };
type Follow = { name: L; facts: L; text: L; link?: string };
export type Talk = {
  key: string; title: L; question: L; hook: L; seo: L; image: string; fit?: 'contain'; alt: L;
  stage: L; demo: L; who: L; home: L; run: { time: string; stage: L; screen: L }[];
  follow: Follow[]; host: L; videos: Video[]; links: { label: L; link?: string; href?: string }[];
};
const P = 'https://saronpaz.com/portfolio/';
const v = (id: string, en: string, he: string, year: number | string) => ({ id, en, he, year }) as unknown as Video;
const intro: Follow = { name: { en: 'Meet an Entity', he: 'היכרות עם ישות' }, facts: { en: '4 hours · 8–16 people', he: '4 שעות · \u20668–16\u2069 משתתפים' }, text: { en: 'In pairs, you build an entity that performs an emotional monologue in light, sound and movement.', he: 'בזוגות בונים ישות שמבצעת מונולוג רגשי באור, בקול ובתנועה.' }, link: 'formats/intro' };

export const talks: Talk[] = [
  {
    key: 'age-of-entities', image: 'lab/oneliner/2026-11-15_1948.jpg', fit: 'contain',
    title: { en: 'The Age of Entities', he: 'עידן הישויות' },
    question: { en: 'What happens between us and a machine that begins to take initiative?', he: 'מה קורה בינינו לבין מכונה שמתחילה ליזום?' },
    hook: { en: 'The AI, the audience and I make one drawing. Which of us was leading?', he: 'אני, הבינה והקהל מציירים ציור אחד. מי מאיתנו הוביל?' },
    seo: { en: 'A live talk in which Saron Paz, an AI and the audience make one drawing together, and ask what it means when a machine takes initiative.', he: 'הרצאה חיה שבה שראון פז, בינה מלאכותית והקהל מציירים יחד ציור אחד, ושואלים מה קורה כשמכונה מתחילה ליזום.' },
    alt: { en: 'A drawing made in turns in OneLiner: blue lines by a person, red lines by the AI', he: 'ציור שנוצר בתורות ב־OneLiner: קווים כחולים של אדם, אדומים של הבינה' },
    stage: { en: 'One drawing grows from the beginning of the talk to its end. I draw a line, the AI answers with a line, and the audience chooses what happens next. On a separate table, a small entity responds to the room with light, sound and movement. Towards the end we vote on whether to switch it off.', he: 'ציור אחד נבנה מתחילת ההרצאה ועד סופה. אני מצייר קו, הבינה עונה בקו, והקהל בוחר מה יקרה בתור הבא. על שולחן נפרד ישות קטנה מגיבה לאולם באור, בקול ובתנועה. לקראת הסוף נצביע אם לכבות אותה.' },
    demo: { en: 'OneLiner is a drawing program for two that I built. My lines are blue and the AI’s are red. It keeps every line, and the hesitation before it.', he: 'OneLiner היא תוכנת ציור לשניים שבניתי. הקווים שלי כחולים ושל הבינה אדומים. התוכנה שומרת כל קו וגם את ההיסוס שלפניו.' },
    who: { en: 'Technology and design conferences, companies bringing AI into their work, academia and the general public.', he: 'כנסי טכנולוגיה ועיצוב, חברות שמשלבות בינה מלאכותית בעבודה, אקדמיה וקהל רחב.' },
    home: { en: 'This week, try one creative task with an AI and write down: who suggested, who decided, and when did you change your mind?', he: 'נסו השבוע משימה יצירתית אחת עם בינה ורשמו: מי הציע, מי החליט ומתי שיניתם את דעתכם?' },
    run: [
      { time: '00–08', stage: { en: 'Whose fish is this? After a few turns we stop and ask the audience who is drawing, and what to add.', he: 'של מי הדג הזה? אחרי כמה תורות עוצרים ושואלים את הקהל מי מצייר ומה כדאי להוסיף.' }, screen: { en: 'The drawing, live, line by line.', he: 'הציור בשידור חי, קו אחרי קו.' } },
      { time: '08–25', stage: { en: 'How does an object become someone? From robots that mirror movement to an office robot. Four signs of an entity: character, dialogue, story and body.', he: 'איך חפץ הופך למישהו? מרובוטים שמשקפים תנועות ועד רובוטית משרדית. ארבעה סימנים לישות: אופי, דיאלוג, סיפור וגוף.' }, screen: { en: 'DoppelGänger at Science Gallery Dublin, and Klara of BackOffice at Klarna.', he: 'DoppelGänger ב־Science Gallery בדבלין, וקלרה של BackOffice במשרדי Klarna.' } },
      { time: '25–43', stage: { en: 'The audience draws. A volunteer takes my place and the room guesses what the AI will add. Then we swap: it begins and we answer. What changed?', he: 'הקהל מצייר. מתנדב או מתנדבת מחליפים אותי, והאולם מנחש מה הבינה תוסיף. אחר כך הופכים סדר: היא מתחילה ואנחנו עונים. מה השתנה?' }, screen: { en: 'Drawing in real time, led by the audience.', he: 'ציור בזמן אמת, בהובלת הקהל.' } },
      { time: '43–50', stage: { en: 'Switch it off? We vote, and reveal what was programmed in advance and what was decided in the moment.', he: 'לכבות אותה? מצביעים, וחושפים מה תוכנת מראש ומה נקבע בזמן אמת.' }, screen: { en: 'The drawing in fast motion, hesitations included.', he: 'הציור בהילוך מהיר, כולל ההיסוסים.' } },
    ],
    follow: [intro,
      { name: { en: 'Building Entities', he: 'בניית ישויות' }, facts: { en: '8 sessions · 8–14 people', he: '8 מפגשים · \u20668–14\u2069 משתתפים' }, text: { en: 'The entity gains senses and a character, goes home between sessions and creates with whoever built it.', he: 'הישות מקבלת חושים ואופי, חוזרת הביתה בין המפגשים ויוצרת עם מי שבנה אותה.' }, link: 'formats/series' },
      { name: { en: 'The Third Space', he: 'המרחב השלישי' }, facts: { en: '3-day retreat · 10–16 people', he: 'ריטריט של 3 ימים · \u206610–16\u2069 משתתפים' }, text: { en: 'The whole series, out of town. The nights are part of the experiment too.', he: 'הסדרה כולה מחוץ לעיר. גם הלילות הם חלק מהניסוי.' }, link: 'formats/retreat' }],
    host: { en: 'A table for the drawing and a second one for the entity.', he: 'שולחן לציור ושולחן נוסף לישות.' },
    videos: [v('gI6PaABY3XQ', 'DoppelGänger', 'DoppelGänger', '\u20662014–2017\u2069'), v('4_8x-MhT5Mc', 'BackOffice · Klara', 'BackOffice · קלרה', 2017)],
    links: [{ label: { en: 'OneLiner in the lab', he: 'OneLiner במעבדה' }, link: 'lab/oneliner' }, { label: { en: 'Draw with an entity', he: 'לצייר עם ישות' }, link: 'arts/drawing' }, { label: { en: 'DoppelGänger', he: 'DoppelGänger' }, link: 'lab/doppelganger' }, { label: { en: 'Klara', he: 'קלרה' }, link: 'lab/klara' }],
  },
  {
    key: 'culture-you-can-touch', image: 'talks/culture.jpg',
    title: { en: 'Company Culture You Can Touch', he: 'תרבות ארגונית שאפשר לגעת בה' },
    question: { en: 'How do you get employees and clients to take part, and how do you know it worked?', he: 'איך גורמים לעובדים וללקוחות להשתתף, ואיך יודעים שזה עבד?' },
    hook: { en: 'A whole room drives one car. Each person has only one direction.', he: 'אולם שלם נוהג במכונית אחת. לכל אחד יש רק כיוון אחד.' },
    seo: { en: 'A live talk on company culture: a whole room drives one small car from their phones, each with a single direction, and learns to work together.', he: 'הרצאה חיה על תרבות ארגונית: אולם שלם נוהג במכונית קטנה אחת מהטלפון, כל אחד עם כיוון אחד, ולומד לעבוד יחד.' },
    alt: { en: 'Klara, the office robot of BackOffice, at the reception desk of Klarna', he: 'קלרה, הרובוטית המשרדית של BackOffice, ליד דלפק הקבלה של Klarna' },
    stage: { en: 'A small car and an obstacle course. Everyone scans a code and gets a single button on their phone: forward, back, right or left. Nobody drives alone. To reach the finish line, the whole room has to find a way to work together.', he: 'מכונית קטנה ומסלול מכשולים. כל אחד סורק קוד ומקבל בטלפון כפתור אחד בלבד: קדימה, אחורה, ימינה או שמאלה. אף אחד לא נוהג לבד. כדי להגיע לקו הסיום, האולם כולו צריך למצוא דרך לעבוד יחד.' },
    demo: { en: 'We drive three times. Each run measures the time, the number of collisions and how many people took part. On screen, you see the group learning to coordinate.', he: 'נוהגים שלוש פעמים. בכל נסיעה מודדים זמן, מספר התנגשויות וכמה אנשים השתתפו. על המסך רואים איך הקבוצה לומדת לתאם פעולות.' },
    who: { en: 'Management, HR, wellbeing, innovation, learning and internal communications teams.', he: 'הנהלות וצוותי משאבי אנוש, רווחה, חדשנות, למידה ותקשורת פנים־ארגונית.' },
    home: { en: 'Choose one value of your organisation, find an action that expresses it, and decide how to check whether it happens.', he: 'בוחרים ערך אחד של הארגון, מוצאים פעולה שמבטאת אותו ומחליטים איך לבדוק אם היא מתרחשת.' },
    run: [
      { time: '00–08', stage: { en: 'Driving with no instructions. Scan, press, and see what happens when a car gets orders from every direction.', he: 'נוהגים בלי הסבר. סורקים, לוחצים ורואים מה קורה כשהמכונית מקבלת פקודות מכל הכיוונים.' }, screen: { en: 'The course from above, and the presses in each direction.', he: 'המסלול מלמעלה ומספר הלחיצות לכל כיוון.' } },
      { time: '08–25', stage: { en: 'Three examples from mondayMakers. How do you invite people to take part? What we wanted, what happened, and what could be measured.', he: 'שלוש דוגמאות מ־mondayMakers. איך מזמינים השתתפות? נשווה בין מה שרצינו, מה שקרה ומה שניתן למדוד.' }, screen: { en: 'mFocus for focus time, mPong for a game played with a phone’s flashlight, and RoboGong for announcing a deal.', he: 'mFocus לזמן ריכוז, mPong למשחק עם פנס הטלפון, RoboGong להכרזה על עסקה.' } },
      { time: '25–33', stage: { en: 'Driving again, with a plan. The room has two minutes to decide how to work together, and then we compare.', he: 'נוהגים שוב, עם תוכנית. לאולם יש שתי דקות להחליט איך לעבוד יחד, ואז משווים.' }, screen: { en: 'The results of both runs.', he: 'תוצאות שתי הנסיעות.' } },
      { time: '33–43', stage: { en: 'Changing the rules. The audience suggests a new one, for example that the car moves only when everyone takes part. I change the code with AI and off we go.', he: 'משנים את החוקים. הקהל מציע חוק חדש, למשל שנוסעים רק כשכולם משתתפים. אני משנה את הקוד בעזרת בינה ויוצאים לדרך.' }, screen: { en: 'The change in the code, then the car on the course.', he: 'השינוי בקוד, ואז המכונית על המסלול.' } },
      { time: '43–50', stage: { en: 'What did we learn about working together? What the data explains, what it leaves out, and how to test value in your own organisation.', he: 'מה למדנו על שיתוף פעולה? מה הנתונים מסבירים, מה נשאר בחוץ ואיך בודקים ערך בארגון שלכם.' }, screen: { en: 'The three runs, alongside Loren Carpenter’s 1991 audience experiment.', he: 'שלוש הנסיעות, לצד ניסוי הקהל של לורן קרפנטר מ־1991.' } },
    ],
    follow: [
      { name: { en: 'Team day', he: 'יום לצוות' }, facts: { en: '6 hours · up to 16 people', he: '6 שעות · עד 16 משתתפים' }, text: { en: 'Choose a value, build an object that expresses it and invite colleagues to try it.', he: 'בוחרים ערך, בונים חפץ שמבטא אותו ומזמינים עובדים להתנסות בו.' }, link: 'formats/organisations' },
      { name: { en: 'An experiment in your organisation', he: 'ניסוי בארגון' }, facts: { en: '4–8 sessions · up to 16 people', he: '\u20664–8\u2069 מפגשים · עד 16 משתתפים' }, text: { en: 'The object works in the office. We collect data openly, improve it and decide whether to go on.', he: 'החפץ פועל במשרד. אוספים נתונים בשקיפות, משפרים ומחליטים אם להמשיך.' }, link: 'formats/organisations' },
      { name: { en: 'Team retreat', he: 'ריטריט צוות' }, facts: { en: '3 days · 10–16 people', he: '3 ימים · \u206610–16\u2069 משתתפים' }, text: { en: 'Building entities away from the office, and seeing through them how the team decides and works with AI.', he: 'בונים ישויות מחוץ למשרד, ובודקים דרכן איך הצוות מחליט ועובד עם בינה.' }, link: 'formats/organisations' }],
    host: { en: 'Clear floor space for the course, an overhead camera and a network the audience can join.', he: 'שטח פנוי למסלול, מצלמה עליונה ורשת שהקהל יכול להתחבר אליה.' },
    videos: [v('Mp_LGW0bY9E', 'mondayMakers · intro', 'mondayMakers · היכרות', '\u20662024–2026\u2069'), v('_vPXTlkKew0', 'mFocus', 'mFocus', '\u20662024–2026\u2069'), v('7nq-DRixfrg', 'RoboGong', 'RoboGong', '\u20662024–2026\u2069')],
    links: [{ label: { en: 'mondayMakers', he: 'mondayMakers' }, href: `${P}mondaymakers/` }, { label: { en: 'Klara at Klarna', he: 'קלרה ב־Klarna' }, link: 'lab/klara' }, { label: { en: 'OpenSpace: entities for organisations', he: 'OpenSpace: ישויות לארגונים' }, link: 'openspace' }, { label: { en: 'CreativeEngagers', he: 'CreativeEngagers' }, href: 'https://creativeengagers.com' }],
  },
  {
    key: 'public-space', image: 'talks/public-space.jpg',
    title: { en: 'Public Space Belongs to the Public', he: 'המרחב הציבורי שייך לציבור' },
    question: { en: 'How do interactive installations turn passers-by into partners?', he: 'איך מיצבים אינטראקטיביים הופכים עוברי אורח לשותפים?' },
    hook: { en: 'The audience appears inside a clock, and builds an installation that responds to movement.', he: 'הקהל מופיע בתוך שעון ובונה מיצב שמגיב לתנועה.' },
    seo: { en: 'A live talk on public space: the audience becomes the digits of a clock, and then builds an interactive installation on stage.', he: 'הרצאה חיה על המרחב הציבורי: הקהל הופך לספרות של שעון, ואז בונה על הבמה מיצב אינטראקטיבי.' },
    alt: { en: 'TimeFrame, a clock whose digits are six videos', he: 'TimeFrame, שעון שהספרות שלו הן שישה סרטונים' },
    stage: { en: 'At the entrance, people scan a code and film a short video. Every digit of the clock on stage is a video of someone in the audience. Later we build a new installation: a camera faces the room, and the audience picks a movement and decides what happens when the camera sees it.', he: 'בכניסה סורקים קוד ומצלמים סרטון קצר. כל ספרה בשעון שעל הבמה היא סרטון של מישהו מהקהל. בהמשך נבנה מיצב חדש: מצלמה מופנית לאולם, והקהל בוחר תנועה וקובע מה יקרה כשהמצלמה תזהה אותה.' },
    demo: { en: 'TimeFrame is a clock made of community videos. After it, we write the code for a camera installation on stage, from an idea that comes from the audience.', he: 'TimeFrame הוא שעון שעשוי מסרטוני קהילה. אחריו נכתוב על הבמה קוד למיצב מצלמה, לפי רעיון מהקהל.' },
    who: { en: 'Municipalities, government offices, urban development companies, planners, architects and cultural institutions.', he: 'עיריות, משרדי ממשלה, חברות לפיתוח עירוני, מתכננים, אדריכלים ומוסדות תרבות.' },
    home: { en: 'Three questions for any public place: What do people already do here? What would make them stop? Who looks after the installation once it opens?', he: 'שלוש שאלות לכל מקום ציבורי: מה אנשים כבר עושים בו? מה יגרום להם לעצור? מי ידאג למיצב אחרי הפתיחה?' },
    run: [
      { time: '00–08', stage: { en: 'The room’s clock. The videos enter the clock and people look for themselves. What changes when a place shows the people in it?', he: 'השעון של האולם. הסרטונים נכנסים לשעון ואנשים מחפשים את עצמם. מה משתנה כשהמקום מראה את מי שנמצא בו?' }, screen: { en: 'The clock, live.', he: 'השעון בשידור חי.' } },
      { time: '08–25', stage: { en: 'Four works in the city: a message sign, a tunnel that responds to noise, a memory game in a park, and lighthouses that link cities. What did we ask of residents, and what did they do?', he: 'ארבע עבודות בעיר: שלט הודעות, מנהרה שמגיבה לרעש, משחק זיכרון בפארק ומגדלורים שמחברים בין ערים. מה ביקשנו מהתושבים, ומה הם עשו?' }, screen: { en: 'LetraSet at Hansen House in Jerusalem, HexagonShifters in Haifa’s Balfour tunnel, SimonSays in Kiryat Gat, and PointOfView, between Haifa and San Francisco.', he: 'LetraSet בבית הנסן בירושלים, HexagonShifters במנהרת בלפור בחיפה, SimonSays בקריית גת, ו־PointOfView בין חיפה לסן פרנסיסקו.' } },
      { time: '25–43', stage: { en: 'Building an installation in front of the audience. We pick a movement and a response, for example hands that turn on a light, describe it to the AI, write code, try it and change it.', he: 'בונים מיצב מול הקהל. בוחרים תנועה ותגובה, למשל ידיים שמדליקות אור, מתארים לבינה, כותבים קוד, מנסים ומשנים.' }, screen: { en: 'The description, the code, and then the room operating the screen.', he: 'התיאור, הקוד ואז האולם שמפעיל את המסך.' } },
      { time: '43–50', stage: { en: 'From the room to the street. What else does it take? Residents as partners, safety, privacy and upkeep.', he: 'מהאולם לרחוב. מה עוד נדרש? שותפות עם תושבים, בטיחות, פרטיות ותחזוקה.' }, screen: { en: 'The clock, full of the people in the room.', he: 'השעון, מלא באנשים שבאולם.' } },
    ],
    follow: [
      { name: { en: 'Street lab', he: 'מעבדת רחוב' }, facts: { en: '3 hours · up to 16 people', he: '3 שעות · עד 16 משתתפים' }, text: { en: 'Go out to a public place, observe, and build a model that is tried on site.', he: 'יוצאים למקום ציבורי, מתבוננים ובונים דגם שמנסים בשטח.' } },
      { name: { en: 'Prototype on site', he: 'אב טיפוס במקום' }, facts: { en: '2 days · with residents', he: 'יומיים · עם תושבים' }, text: { en: 'Build a temporary work, open it to the public and document how it is used.', he: 'בונים עבודה זמנית, פותחים אותה לציבור ומתעדים איך משתמשים בה.' } },
      { name: { en: 'City retreat', he: 'ריטריט עירוני' }, facts: { en: '3 days · 10–16 people', he: '3 ימים · \u206610–16\u2069 משתתפים' }, text: { en: 'City staff, artists and residents build an entity that responds to people, and show it on the last evening.', he: 'אנשי רשות, אמנים ותושבים בונים ישות שמגיבה לאנשים, ומציגים אותה בערב האחרון.' } }],
    host: { en: 'A camera facing the audience, a network and a code to scan at the entrance. People are told about the filming in advance, there are seats out of the camera’s view, and we agree together how the videos are kept and when they are deleted.', he: 'מצלמה שפונה לקהל, רשת וקוד לסריקה בכניסה. מודיעים מראש על הצילום, שומרים מקומות מחוץ לפריים, ומסכמים יחד איך הסרטונים נשמרים ומתי הם נמחקים.' },
    videos: [v('COHKPUVP8UM', 'LetraSet', 'LetraSet', 2014), v('yIzMQjL3AqI', 'SimonSays', 'SimonSays', 2017), v('c66_xwVtrpc', 'PointOfView', 'PointOfView', 2018)],
    links: [{ label: { en: 'TimeFrame, live demo', he: 'TimeFrame, הדגמה חיה' }, href: 'https://sarohm.github.io/timeframe-live/' }, { label: { en: 'TimeFrame', he: 'TimeFrame' }, href: `${P}timeframe/` }, { label: { en: 'LetraSet', he: 'LetraSet' }, href: `${P}letraset/` }, { label: { en: 'SimonSays', he: 'SimonSays' }, href: `${P}simonsays/` }, { label: { en: 'PointOfView', he: 'PointOfView' }, href: `${P}pointofview/` }, { label: { en: 'ForReal', he: 'ForReal' }, href: 'https://forreal.team/' }],
  },
  {
    key: 'raising-humans', image: 'talks/raising-humans.jpg',
    title: { en: 'Raising Humans in the Age of AI', he: 'לגדל בני אדם בעידן הבינה המלאכותית' },
    question: { en: 'What should a child learn to do alone, and what should we learn to let go of?', he: 'מה כדאי שילד ילמד לעשות בעצמו, ומה כדאי שנלמד אנחנו לשחרר?' },
    hook: { en: 'We invent a game with a button, light and sound, and build it on stage.', he: 'ממציאים משחק עם כפתור, אור וצליל ובונים אותו על הבמה.' },
    seo: { en: 'A live talk for parents and educators: the audience turns a boring game into a good one with an AI, and asks what children should learn to do alone.', he: 'הרצאה חיה להורים ולאנשי חינוך: הקהל הופך משחק משעמם למשחק טוב בעזרת בינה, ושואל מה כדאי שילדים ילמדו לעשות בעצמם.' },
    alt: { en: 'SpacedOut: a player in a moving chair aims at a formation of drones', he: 'SpacedOut: שחקן על כיסא נע מכוון אל מבנה של רחפנים' },
    stage: { en: 'A big button, a ring of lights and a speaker. The game is rather boring. The audience suggests a new rule, a surprise or a sound, I describe it to the AI, and the game changes in front of us. The button travels between the rows and people play from their seats.', he: 'כפתור גדול, טבעת אורות ורמקול. המשחק די משעמם. הקהל מציע חוק חדש, הפתעה או צליל, אני מתאר את ההצעות לבינה והמשחק משתנה מולנו. הכפתור עובר בין השורות ומשחקים מהכיסא.' },
    demo: { en: 'We invent a game from beginning to end: suggest an idea, try it, hit a problem and fix it. The AI writes code and the audience decides what is fun.', he: 'ממציאים משחק מתחילתו ועד סופו: מציעים רעיון, מנסים, נתקלים בתקלה ומתקנים. הבינה כותבת קוד והקהל מחליט מה כיף.' },
    who: { en: 'Parents, educators, community centres, libraries and parents’ evenings at companies. Also suits parents and children together.', he: 'הורים, צוותי חינוך, מתנ״סים, ספריות וערבי הורים בחברות. מתאים גם להורים וילדים יחד.' },
    home: { en: 'An activity sheet for the weekend: invent a game with a child, and let them set one rule alone before asking the AI for help.', he: 'דף פעילות לסוף השבוע: ממציאים משחק עם ילד או ילדה, ונותנים להם לקבוע חוק אחד בעצמם לפני שמבקשים עזרה מהבינה.' },
    run: [
      { time: '00–08', stage: { en: 'A boring game. A light runs in a circle and you press when it reaches the right spot. We play a few rounds. What is missing to make us want more?', he: 'משחק משעמם. האור רץ במעגל ולוחצים כשהוא מגיע למקום הנכון. משחקים כמה סיבובים. מה חסר כדי שנרצה עוד?' }, screen: { en: 'The game, enlarged.', he: 'המשחק בהגדלה.' } },
      { time: '08–25', stage: { en: 'Five skills: to feel, to explore, to take responsibility, to build, and to move between screen and material. Each comes with a story from a project, or from things my son and I make together.', he: 'חמש מיומנויות: להרגיש, לחקור, לקחת אחריות, לבנות ולעבור בין המסך לחומר. לכל מיומנות יש סיפור מפרויקט, או מדברים שהבן שלי ואני יוצרים יחד.' }, screen: { en: 'ActionPainter, for painting with the whole body, and SpacedOut, a drone game built in 48 hours.', he: 'ActionPainter לציור עם כל הגוף, ו־SpacedOut, משחק רחפנים שנבנה ב־48 שעות.' } },
      { time: '25–43', stage: { en: 'Reinventing it. We take a suggestion from the audience, try it, find what doesn’t work and move on. What did the AI do, and what did we decide?', he: 'ממציאים מחדש. בוחרים הצעה מהקהל, מנסים, מגלים מה לא עובד וממשיכים. מה הבינה עשתה, ומה אנחנו החלטנו?' }, screen: { en: 'The suggestion, the code and the changing game.', he: 'ההצעה, הקוד והמשחק המשתנה.' } },
      { time: '43–50', stage: { en: 'Playing our version. We go back to the first game and compare. What does a child learn when they set the rules?', he: 'משחקים בגרסה שלנו. חוזרים למשחק ההתחלתי ומשווים. מה ילדים לומדים כשהם קובעים את החוקים?' }, screen: { en: 'Both versions, side by side.', he: 'שתי הגרסאות זו לצד זו.' } },
    ],
    follow: [
      { name: { en: 'The family game', he: 'המשחק של המשפחה' }, facts: { en: '3 hours · up to 12 families', he: '3 שעות · עד 12 משפחות' }, text: { en: 'Every family invents a game with a button, light and sound, and takes it home.', he: 'כל משפחה ממציאה משחק עם כפתור, אור וצליל ולוקחת אותו הביתה.' } },
      { name: { en: 'Training for education teams', he: 'השתלמות לצוות חינוכי' }, facts: { en: 'A day or a short series · up to 16 people', he: 'יום או סדרה קצרה · עד 16 משתתפים' }, text: { en: 'The team builds a game, plans one classroom activity and tries it out.', he: 'הצוות בונה משחק, מתכנן פעילות אחת לכיתה ומנסה אותה.' } },
      { name: { en: 'Family retreat', he: 'ריטריט משפחות' }, facts: { en: 'A two-day weekend', he: 'סוף שבוע של יומיים' }, text: { en: 'Each family builds one entity, gives it a character and takes it home.', he: 'כל משפחה בונה ישות אחת, נותנת לה אופי ולוקחת אותה הביתה.' } }],
    host: { en: 'A way to pass the button between the rows, and a speaker connection for the game.', he: 'מעבר בין השורות כדי להעביר את הכפתור, וחיבור לרמקולים בשביל המשחק.' },
    videos: [v('L3tiKLB0OBg', 'ActionPainter', 'ActionPainter', 2013), v('6g3ro0qnd-I', 'SpacedOut', 'SpacedOut', 2016)],
    links: [{ label: { en: 'ActionPainter', he: 'ActionPainter' }, href: `${P}actionpainter/` }, { label: { en: 'SpacedOut', he: 'SpacedOut' }, href: `${P}spacedout/` }, { label: { en: 'Relational Game Lab', he: 'מעבדת המשחק היחסי' }, link: 'game-lab' }],
  },
];

export const ui = {
  label: { en: 'Talks', he: 'הרצאות' } as L,
  title: { en: 'Not just talks. Live experiments.', he: 'לא רק הרצאות. ניסויים חיים.' } as L,
  lead: { en: 'Every talk is an invitation to think, make and explore together.', he: 'כל הרצאה היא הזמנה לחשוב, ליצור ולחקור יחד.' } as L,
  me: { en: 'I am Saron Paz, a designer of experiences and installations. I have built labs in companies, in academia and in communities. To every talk I bring works I have made, and build something new on stage together with the audience.', he: 'אני שראון פז, מעצב חוויות ומיצבים. בניתי מעבדות בחברות, באקדמיה ובקהילה. בכל הרצאה אני מביא עבודות שיצרתי ובונה משהו חדש על הבמה יחד עם הקהל.' } as L,
  seo: { en: 'Four live talks by Saron Paz on AI, company culture, public space and raising children. In each one, something new is built on stage with the audience.', he: 'ארבע הרצאות חיות של שראון פז על בינה מלאכותית, תרבות ארגונית, המרחב הציבורי וגידול ילדים. בכל אחת נבנה על הבמה משהו חדש יחד עם הקהל.' } as L,
  seoTitle: { en: 'Live talks', he: 'הרצאות חיות' } as L,
  four: { en: 'Four talks', he: 'ארבע הרצאות' } as L,
  forWho: { en: 'For whom', he: 'למי' } as L,
  lengthH: { en: 'How long', he: 'כמה זמן' } as L,
  lengths: [
    { t: { en: '60 minutes', he: '60 דקות' } as L, d: { en: 'The full talk, 50 minutes, and 10 minutes of conversation with the audience.', he: 'ההרצאה המלאה, 50 דקות, ועוד 10 דקות של שיחה עם הקהל.' } as L },
    { t: { en: '90 minutes', he: '90 דקות' } as L, d: { en: 'The full talk, 30 minutes of work in groups, and 10 minutes to show what came out.', he: 'ההרצאה המלאה, 30 דקות של עבודה בקבוצות ו־10 דקות להצגת מה שיצא.' } as L },
  ],
  price: { en: 'To the price list', he: 'למחירון' } as L,
  hostH: { en: 'For hosts', he: 'למארחים' } as L,
  hostAll: {
    en: ['A steady table with power', 'A large screen, visible from the last row', 'A connection to the sound system', 'A head microphone, to keep both hands free', 'Stable internet', 'An hour to set up and test'],
    he: ['שולחן יציב עם חשמל', 'מסך גדול שרואים מהשורה האחרונה', 'חיבור למערכת ההגברה', 'מיקרופון ראש, כדי שהידיים יהיו פנויות', 'אינטרנט יציב', 'שעה להקמה ולבדיקה'],
  },
  hostNote: { en: 'Each demo also has a filmed backup.', he: 'לכל הדגמה יש גם גיבוי מצולם.' } as L,
  hostThis: { en: 'For this talk', he: 'להרצאה הזאת' } as L,
  meH: { en: 'The speaker', he: 'על המרצה' } as L,
  bio: { en: 'Saron Paz is an experience and interaction designer, an educator and a founder of labs. He led mondayMakers, headed a track at Bezalel, set up innovation centres in Abuja and Accra, and makes art in public space with Zvika Markfeld as part of ForReal Team. His works have been shown at Science Gallery Dublin, at Madatech and at Dutch Design Week.', he: 'שראון פז הוא מעצב חוויה ואינטראקציה, מחנך ומקים מעבדות. הוביל את mondayMakers, עמד בראש מסלול בבצלאל, הקים מרכזי חדשנות באבוג׳ה ובאקרה ויוצר עם צביקה מרקפלד אמנות במרחב הציבורי במסגרת ForReal Team. עבודותיו הוצגו ב־Science Gallery Dublin, במדעטק ובשבוע העיצוב ההולנדי.' } as L,
  aboutLink: { en: 'More about Saron', he: 'עוד על שראון' } as L,
  bookH: { en: 'Book a talk', he: 'להזמנת הרצאה' } as L,
  bookP: { en: 'Tell me who the audience is, how much time there is, and what you would like to happen afterwards.', he: 'כתבו לי מי הקהל, כמה זמן יש ומה הייתם רוצים שיקרה אחר כך.' } as L,
  book: { en: 'Book this talk', he: 'להזמנת ההרצאה' } as L,
  prefill: { en: 'Talk', he: 'הרצאה' } as L,
  stageH: { en: 'On stage', he: 'על הבמה' } as L,
  demoH: { en: 'The live demo', he: 'ההדגמה החיה' } as L,
  homeH: { en: 'What you take home', he: 'מה לוקחים הביתה' } as L,
  runH: { en: 'How the 50 minutes go', he: 'מהלך 50 הדקות' } as L,
  runHead: { en: ['Minutes', 'On stage', 'On screen'], he: ['דקות', 'על הבמה', 'על המסך'] },
  worksH: { en: 'Works in the talk', he: 'עבודות שמופיעות בהרצאה' } as L,
  followH: { en: 'If you want to go on', he: 'אם רוצים להמשיך' } as L,
  followP: { en: 'Each of these also stands on its own.', he: 'כל אחד מאלה עומד גם בפני עצמו.' } as L,
  dev: { en: 'In development', he: 'בפיתוח' } as L,
  details: { en: 'Details', he: 'לפרטים' } as L,
  all: { en: 'All talks', he: 'כל ההרצאות' } as L,
};
