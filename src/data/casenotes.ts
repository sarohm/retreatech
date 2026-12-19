// Case notes: a fixed structure for lab experiments (question, process, outputs, what was seen,
// difficulties, directions). Filled only from what is already documented; empty fields are hidden.
// Each observation carries its kind, so measured data, participants' words and interpretation stay apart.
type L = { en: string; he: string };
export type Kind = 'observed' | 'logged' | 'words' | 'reading';
export type Note = { question?: L; process?: L; outputs?: L; seen?: { kind: Kind; text: L }[]; hard?: L; next?: L };

export const labels = {
  title: { en: 'Case notes', he: 'רשימות מקרה' },
  question: { en: 'The question', he: 'השאלה' },
  process: { en: 'Process', he: 'תהליך' },
  outputs: { en: 'Outputs', he: 'תוצרים' },
  seen: { en: 'What we saw', he: 'מה ראינו' },
  hard: { en: 'Difficulties', he: 'קשיים' },
  next: { en: 'Directions', he: 'כיוונים' },
  kinds: {
    observed: { en: 'Observation', he: 'תצפית' },
    logged: { en: 'Logged data', he: 'נתונים מתועדים' },
    words: { en: 'In their words', he: 'במילים שלהם' },
    reading: { en: 'Interpretation', he: 'פרשנות' },
  },
  note: {
    en: 'Each note says what kind of evidence it is: what was observed, what was logged and counted, what someone said, and what is an interpretation. These are early experiments, not measured research findings. People appear with their consent.',
    he: 'כל רשימה מציינת איזה סוג של עדות היא: מה נצפה, מה תועד ונמדד, מה מישהו אמר, ומה פרשנות. אלה ניסויים ראשונים, לא ממצאי מחקר מדודים. אנשים מופיעים בהסכמתם.',
  },
};

export const notes: Record<string, Note> = {
  workshop: {
    question: { en: 'What different relationships form when different people build an entity?', he: 'אילו יחסים שונים נוצרים כשאנשים שונים בונים ישות?' },
    process: { en: 'Two participants, a woman and a child, each built one entity during the workshop tryouts in 2026.', he: 'שני משתתפים, אישה וילד, בנו כל אחד ישות אחת בהרצות הניסיון של הסדנה ב־2026.' },
    outputs: { en: 'A pixel flower in a vase, and a sleepy forest troll with a voice and moods.', he: 'פרח פיקסלים באגרטל, וטרול יער ישנוני עם קול ומצבי רוח.' },
    seen: [
      { kind: 'observed', text: { en: 'The woman talked to her flower, which did not answer at first; after some debugging it bent and bloomed.', he: 'האישה דיברה אל הפרח שלה, והוא לא ענה בהתחלה; אחרי קצת דיבאגינג הוא התכופף ופרח.' } },
      { kind: 'observed', text: { en: 'The child\'s troll got furious about bananas, until the child talked him round.', he: 'הטרול של הילד התעצבן על בננות, עד שהילד שכנע אותו להירגע.' } },
    ],
    hard: { en: 'Getting the flower to respond took debugging: the first conversation was one-sided.', he: 'כדי שהפרח יגיב נדרש דיבאגינג: השיחה הראשונה הייתה חד־צדדית.' },
  },
  oneliner: {
    question: { en: 'What is created that neither side would make alone?', he: 'מה נוצר שאף צד לא היה יוצר לבד?' },
    process: { en: 'A shared drawing surface: the person draws one line, Claude answers with one line. After a line the person can say what they see, and Claude says what it sees before adding its own.', he: 'משטח רישום משותף: האדם משרטט קו אחד, ו־Claude עונה בקו אחד. אחרי קו האדם יכול לומר מה הוא רואה, ו־Claude אומר מה הוא רואה לפני שהוא מוסיף את שלו.' },
    outputs: { en: 'Drawings, a full log of every line and sentence, time-lapses, and a review screen with Claude\'s insights.', he: 'רישומים, לוג מלא של כל קו וכל משפט, הילוכים מהירים, ומסך סיכום עם התובנות של Claude.' },
    seen: [
      { kind: 'logged', text: { en: '9 sessions in October–November 2026; Claude answers in about 5 seconds, and the median pause before the person\'s next line is about 8 seconds.', he: '9 מפגשים באוקטובר–נובמבר 2026; Claude עונה תוך כ־5 שניות, וההשהיה החציונית לפני הקו הבא של האדם היא כ־8 שניות.' } },
      { kind: 'reading', text: { en: 'Claude, after session 8: a fish drawn as a body became a character with feelings, a crown and a thought bubble, and the final question mark says the picture no longer knew its own story.', he: 'Claude, אחרי מפגש 8: דג שצויר כגוף הפך לדמות עם רגשות, כתר ובועת מחשבה, וסימן השאלה האחרון אומר שהתמונה כבר לא ידעה את הסיפור של עצמה.' } },
    ],
    next: { en: 'The first working instrument for the drawing track in the workshop\'s third stage.', he: 'הכלי העובד הראשון למסלול הציור בשלב השלישי של הסדנה.' },
  },
  mirrormirror: {
    question: { en: 'When the other side of the conversation is made of you, where does the person end and the entity begin?', he: 'כשהצד השני של השיחה עשוי ממך, איפה נגמר האדם ומתחילה הישות?' },
    process: { en: 'An interactive video mirror, first shown in 2016 at GeekPicnic and later at Hansen House, Jerusalem. The latest version adds AI: the reflection answers back.', he: 'מראה וידאו אינטראקטיבית, שהוצגה לראשונה ב־2016 ב־GeekPicnic ואחר כך בבית הנסן בירושלים. הגרסה האחרונה מוסיפה בינה מלאכותית: ההשתקפות עונה.' },
    outputs: { en: 'Two recorded sessions, edited into short videos: an omen told by a cast of characters made from the person\'s face, and an argument about whose shirt it is.', he: 'שני מפגשים מוקלטים, שנערכו לסרטונים קצרים: אות מבשר שמספר צוות של דמויות עשויות מהפנים של האדם, וויכוח על החולצה של מי זו.' },
    seen: [
      { kind: 'words', text: { en: 'The mirror, in the second session: “You\'ve been repeating everything I say like you\'re checking whether I\'m real.”', he: 'המראה, במפגש השני: ״אתה חוזר על כל מה שאני אומר כאילו אתה בודק אם אני אמיתי.״' } },
    ],
  },
};
