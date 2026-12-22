// The five arts (/arts/): one process, five partnerships. A living draft: status says what exists and what is still an idea.
export type L = { en: string; he: string };
export type Status = 'play' | 'draft';
export type Art = {
  key: string; status: Status; name: L; partner: L; question: L;
  steps: L[]; // follows `skeleton` one to one
  ask: L[]; // design questions for the instrument
  after: L; // the question for the talk afterwards
};

export const arts = {
  label: { en: 'The five arts', he: 'חמש האומנויות' } as L,
  title: { en: 'An entity is a partner', he: 'ישות היא שותפה' } as L,
  seo: {
    en: 'One process for five arts. Build an instrument of your own, then meet an entity that is a partner in harmony, line, movement, drama or rules.',
    he: 'תהליך אחד לחמש אומנויות. בונים כלי משלכם, ואז פוגשים ישות ששותפה להרמוניה, לקו, לתנועה, לדרמה או לכלל.',
  } as L,
  lead: {
    en: 'An entity is not a tool that carries out orders, and not an artist that works instead of you. It is a partner in something that happens between two. In music that something is harmony. In dance it is movement. In theatre it is drama.',
    he: 'ישות היא לא כלי שמבצע הוראות, וגם לא אמנית שיוצרת במקומכם. היא שותפה למשהו שקורה בין שניים. במוסיקה זו ההרמוניה, בריקוד זו התנועה, בתיאטרון זו הדרמה.',
  } as L,
  offer: {
    en: 'What you get: an instrument that carries your own voice, a partner with a voice of her own, and a way to talk about what happened between you.',
    he: 'מה מקבלים: כלי שנושא את הקול שלכם, שותפה שיש לה קול משלה, ודרך לדבר על מה שקרה ביניכם.',
  } as L,
  live: {
    en: 'A living lab: this page is built while we think. It has not been run with a group yet, and it will change.',
    he: 'מעבדה חיה: הדף הזה נבנה תוך כדי חשיבה. התהליך עוד לא רץ עם קבוצה, והוא ישתנה.',
  } as L,
  play: { en: 'Play a session now', he: 'לנגן סשן עכשיו' } as L,
  talk: { en: 'Join the thinking', he: 'להצטרף לחשיבה' } as L,
  statuses: { play: { en: 'Playable prototype', he: 'אב־טיפוס שאפשר לנגן בו' }, draft: { en: 'Draft process', he: 'טיוטת תהליך' } } as Record<Status, L>,

  mapTitle: { en: 'Partner in what?', he: 'שותפה למה?' } as L,
  mapText: {
    en: 'Each art begins with a founding question, and each gives the entity something different to share.',
    he: 'כל אומנות נפתחת בשאלת יסוד, ובכל אחת הישות שותפה למשהו אחר.',
  } as L,
  partnerIn: { en: 'Partner in', he: 'שותפה ל' } as L,

  skeletonTitle: { en: 'Five steps, the same in every art', he: 'חמישה צעדים, אותם צעדים בכל אומנות' } as L,
  skeletonText: {
    en: 'You find your own voice first. Only then do you meet an entity that has one too, so it is a meeting of two players and not of an operator and a device.',
    he: 'קודם מוצאים את הקול שלכם. רק אז פוגשים ישות שגם לה יש קול, וכך זה מפגש של שני נגנים ולא של מפעיל ומכשיר.',
  } as L,
  skeleton: [
    { t: { en: 'A founding question', he: 'שאלת יסוד' }, d: { en: 'We start by noticing, with materials that are personal to you.', he: 'מתחילים בהתבוננות ובהקשבה, עם חומרים אישיים שלכם.' } },
    { t: { en: 'An instrument from the body', he: 'כלי מהגוף' }, d: { en: 'A camera or a microphone and your own movement. No hardware yet.', he: 'מצלמה או מיקרופון והתנועה שלכם. עדיין בלי חומרה.' } },
    { t: { en: 'An instrument from material', he: 'כלי מחומר' }, d: { en: 'Electronics you can hold. The gesture you found decides which sensor it needs.', he: 'אלקטרוניקה שאפשר להחזיק ביד. המחווה שמצאתם קובעת איזה חיישן צריך.' } },
    { t: { en: 'An entity with a character', he: 'ישות עם אופי' }, d: { en: 'She listens, keeps something of her own, and answers in her own way.', he: 'היא מקשיבה, שומרת על משהו משלה, ועונה בדרך שלה.' } },
    { t: { en: 'A live encounter', he: 'מפגש חי' }, d: { en: 'In front of others, and documented. Then we talk about what happened.', he: 'מול אנשים, ומתועד. ואז מדברים על מה שקרה.' } },
  ] as { t: L; d: L }[],

  rolesTitle: { en: 'How can she be a partner?', he: 'איך היא יכולה להיות שותפה?' } as L,
  rolesText: {
    en: 'Three roles inspired by psychodrama. They work in every art, so the same kind of partnership can be tried in sound, in movement and on stage, and compared.',
    he: 'שלושה תפקידים בהשראת הפסיכודרמה. הם עובדים בכל אומנות, ולכן אפשר לנסות את אותה שותפות בצליל, בתנועה ועל הבמה, ולהשוות.',
  } as L,
  roles: [
    { t: { en: 'The double', he: 'הכפיל' }, d: { en: 'She stands beside you and continues what you only hinted at.', he: 'היא עומדת לצידכם וממשיכה את מה שרק רמזתם.' }, q: { en: 'Did she say something you meant?', he: 'האם היא אמרה משהו שהתכוונתם אליו?' } },
    { t: { en: 'The mirror', he: 'הראי' }, d: { en: 'She gives back what you did, so you can meet it from the outside.', he: 'היא מחזירה לכם את מה שעשיתם, כדי שתפגשו אותו מבחוץ.' }, q: { en: 'Did you recognise yourself?', he: 'האם זיהיתם את עצמכם?' } },
    { t: { en: 'Role reversal', he: 'היפוך תפקידים' }, d: { en: 'You play the entity, and the entity plays you.', he: 'אתם משחקים את הישות, והישות משחקת אתכם.' }, q: { en: 'How does each side imagine the other?', he: 'איך כל צד מדמיין את האחר?' } },
  ],
  playbackTitle: { en: 'A story, and a troupe that answers', he: 'סיפור, ולהקה שעונה' } as L,
  playback: {
    en: 'From playback theatre we borrow a structure for the encounter. Someone tells a small moment from their life. Others give it a form on the spot, without rehearsal, and the entity is one of the troupe: she answers in sound, movement or light. Then we return to the teller and ask what was heard, and what was missed.',
    he: 'מתיאטרון פלייבק אנחנו שואלים מבנה למפגש. מישהו מספר רגע קטן מחייו. אחרים נותנים לו צורה במקום, בלי חזרות, והישות היא אחת מהלהקה: היא עונה בצליל, בתנועה או באור. ואז חוזרים אל מי שסיפר ושואלים מה נשמע, ומה התפספס.',
  } as L,

  labels: {
    question: { en: 'The founding question', he: 'שאלת היסוד' },
    ask: { en: 'Questions for designing it', he: 'שאלות שיעזרו לתכנן' },
    after: { en: 'To talk about afterwards', he: 'לשיחה שאחרי' },
  } as Record<string, L>,

  items: [
    {
      key: 'music', status: 'play',
      name: { en: 'Music', he: 'מוסיקה' }, partner: { en: 'harmony', he: 'הרמוניה' }, question: { en: 'What is a sound?', he: 'מהו צליל?' },
      steps: [
        { en: 'Bring or record five to eight sounds: a key, a stairwell, a breath, a voice you love. When does a noise become a sound? What does it remember?', he: 'מביאים או מקליטים חמישה עד שמונה צלילים: מפתח, חדר מדרגות, נשימה, קול שאוהבים. מתי רעש הופך לצליל? מה הוא זוכר?' },
        { en: 'An instrument in the air. The camera follows your hands, and your movement plays the sounds you collected.', he: 'כלי באוויר. המצלמה עוקבת אחרי הידיים, והתנועה מנגנת את הצלילים שאספתם.' },
        { en: 'The same gesture, now in material: light, breath, touch, distance or tilt.', he: 'אותה מחווה, עכשיו בחומר: אור, נשיפה, מגע, מרחק או הטיה.' },
        { en: 'The entity lays down a base: a scale, a pulse, a mood. She listens to how you play and changes the next round.', he: 'הישות מניחה בסיס: סולם, דופק, מצב רוח. היא מקשיבה לאיך שאתם מנגנים ומשנה את הסיבוב הבא.' },
        { en: 'A live session. One holds the base and the other improvises on it: entity and person, or two people. Later, swap.', he: 'סשן חי. אחד מחזיק בסיס והשני מאלתר מעליו: ישות ואדם, או שני אנשים. בהמשך מתחלפים.' },
      ],
      ask: [
        { en: 'What movement wakes it, and what happens when you are still?', he: 'איזו תנועה מעירה אותו, ומה קורה כשלא זזים?' },
        { en: 'What is hard to play on it?', he: 'מה קשה לנגן בו?' },
        { en: 'Can it surprise the person who built it?', he: 'האם הוא יכול להפתיע את מי שבנה אותו?' },
        { en: 'Can the audience see where the sound comes from?', he: 'האם הקהל רואה מאיפה הצליל בא?' },
      ],
      after: { en: 'When does a base become a partner?', he: 'מתי בסיס הופך לשותף?' },
    },
    {
      key: 'drawing', status: 'draft',
      name: { en: 'Drawing', he: 'ציור' }, partner: { en: 'the line', he: 'קו' }, question: { en: 'What is a line?', he: 'מהו קו?' },
      steps: [
        { en: 'Collect lines: a crack, a signature, a route you walk every day. When is a mark a line, and whose is it?', he: 'אוספים קווים: סדק, חתימה, מסלול שהולכים בו כל יום. מתי סימן הוא קו, ושל מי הוא?' },
        { en: 'Draw with the whole body in front of a camera, before any pen.', he: 'מציירים עם כל הגוף מול מצלמה, לפני שיש עט.' },
        { en: 'Build a device that leaves a mark, with a will of its own: it drifts, shakes or resists.', he: 'בונים מכשיר שמשאיר סימן ויש לו רצון משלו: הוא סוטה, רועד או מתנגד.' },
        { en: 'An entity with a hand: hesitant, bold, or one that leaves empty space alone.', he: 'ישות שיש לה יד: מהססת, נועזת, או כזו ששומרת על הריק.' },
        { en: 'One sheet, drawn together, line after line.', he: 'דף אחד שמציירים יחד, קו אחרי קו.' },
      ],
      ask: [
        { en: 'What does the device do that your hand would not?', he: 'מה המכשיר עושה שהיד שלכם לא הייתה עושה?' },
        { en: 'Who decides that the drawing is finished?', he: 'מי מחליט שהציור גמור?' },
        { en: 'May one side erase the other?', he: 'האם מותר לצד אחד למחוק את האחר?' },
      ],
      after: { en: 'Which line belongs to neither of you?', he: 'איזה קו לא שייך לאף אחד מכם?' },
    },
    {
      key: 'dance', status: 'draft',
      name: { en: 'Dance', he: 'ריקוד' }, partner: { en: 'movement', he: 'תנועה' }, question: { en: 'What is a movement?', he: 'מהי תנועה?' },
      steps: [
        { en: 'Bring a movement that is yours, or that you inherited: how someone at home closes a door.', he: 'מביאים תנועה שהיא שלכם, או שירשתם: איך מישהו בבית סוגר דלת.' },
        { en: 'The camera reads the body and gives something back in light or sound. You learn what it notices and what it misses.', he: 'המצלמה קוראת את הגוף ומחזירה משהו באור או בצליל. לומדים למה היא שמה לב ומה היא מפספסת.' },
        { en: 'A prop or a costume that responds to the body wearing it.', he: 'אביזר או תלבושת שמגיבים לגוף שלובש אותם.' },
        { en: 'An entity with a weight and a rhythm: she follows, delays or contradicts.', he: 'ישות עם משקל וקצב: היא עוקבת, מתעכבת או סותרת.' },
        { en: 'A duet in which either side can lead, and either side can stop.', he: 'דואט שבו כל צד יכול להוביל, וכל צד יכול לעצור.' },
      ],
      ask: [
        { en: 'How does a body with no legs dance?', he: 'איך רוקד גוף שאין לו רגליים?' },
        { en: 'What does stillness say to her?', he: 'מה חוסר תנועה אומר לה?' },
        { en: 'How close may she come?', he: 'כמה קרוב מותר לה להגיע?' },
      ],
      after: { en: 'Who was leading, and how did you know?', he: 'מי הוביל, ואיך ידעתם?' },
    },
    {
      key: 'theatre', status: 'draft',
      name: { en: 'Theatre', he: 'תיאטרון' }, partner: { en: 'drama', he: 'דרמה' }, question: { en: 'What is presence?', he: 'מהי נוכחות?' },
      steps: [
        { en: 'Put an object on stage and wait. When does it stop being an object?', he: 'שמים חפץ על הבמה ומחכים. מתי הוא מפסיק להיות חפץ?' },
        { en: 'Lend your voice, your gaze and your timing to something that is not you.', he: 'משאילים קול, מבט ותזמון למשהו שהוא לא אתם.' },
        { en: 'Build a mask, a puppet or a talking object.', he: 'בונים מסכה, בובה או חפץ מדבר.' },
        { en: 'An entity who wants something. She can agree, refuse or stay silent.', he: 'ישות שרוצה משהו. היא יכולה להסכים, לסרב או לשתוק.' },
        { en: 'An improvised scene, or a story from the audience that the troupe plays back.', he: 'סצנה מאולתרת, או סיפור מהקהל שהלהקה מחזירה.' },
      ],
      ask: [
        { en: 'What does she want, and what does she hide?', he: 'מה היא רוצה, ומה היא מסתירה?' },
        { en: 'What can she say without words?', he: 'מה היא יכולה לומר בלי מילים?' },
        { en: 'What would make her leave the stage?', he: 'מה יגרום לה לרדת מהבמה?' },
      ],
      after: { en: 'What did she hear in the story, and what did she miss?', he: 'מה היא שמעה בסיפור, ומה היא פספסה?' },
    },
    {
      key: 'game', status: 'draft',
      name: { en: 'Game', he: 'משחק' }, partner: { en: 'the rules', he: 'כללים' }, question: { en: 'What is a rule?', he: 'מהו כלל?' },
      steps: [
        { en: 'Bring a childhood game and the rule everyone argued about.', he: 'מביאים משחק ילדות ואת הכלל שכולם רבו עליו.' },
        { en: 'Play with the body alone: distance, balance, a look.', he: 'משחקים רק עם הגוף: מרחק, שיווי משקל, מבט.' },
        { en: 'Build a board, a controller or an arena.', he: 'בונים לוח, שלט או זירה.' },
        { en: 'An entity with a way of playing. She commits to her move before you act.', he: 'ישות עם סגנון משחק. היא מתחייבת למהלך שלה לפני שאתם פועלים.' },
        { en: 'A match in front of others, together or against each other.', he: 'משחק מול אנשים, יחד או זה מול זה.' },
      ],
      ask: [
        { en: 'What makes it fair?', he: 'מה הופך אותו להוגן?' },
        { en: 'May the rules change in the middle, and who asks?', he: 'האם הכללים יכולים להשתנות באמצע, ומי מבקש?' },
        { en: 'What do you learn about her when she loses?', he: 'מה לומדים עליה כשהיא מפסידה?' },
      ],
      after: { en: 'Did you play with her, or against her?', he: 'שיחקתם איתה, או נגדה?' },
    },
  ] as Art[],

  sensorTitle: { en: 'The gesture chooses the sensor', he: 'המחווה בוחרת את החיישן' } as L,
  sensorHead: { en: ['The gesture', 'The sensor', 'What it can sound like'], he: ['המחווה', 'החיישן', 'איך זה יכול להישמע'] },
  sensors: {
    en: [
      ['Covering and revealing', 'Light', 'A sound that opens as your hand moves away'],
      ['Blowing', 'Breath: a microphone or a pressure sensor', 'A note that lives as long as the breath'],
      ['Touching, stroking', 'Capacitive touch', 'A texture that wakes under the fingers'],
      ['Coming closer, moving away', 'Distance', 'Pitch or tension in the space between two bodies'],
      ['Tilting, rocking', 'Motion and tilt', 'A sound that spills from side to side'],
    ],
    he: [
      ['לכסות ולגלות', 'אור', 'צליל שנפתח כשהיד מתרחקת'],
      ['לנשוף', 'נשיפה: מיקרופון או חיישן לחץ', 'צליל שחי כל עוד הנשימה נמשכת'],
      ['לגעת, ללטף', 'מגע קיבולי', 'מרקם שמתעורר מתחת לאצבעות'],
      ['להתקרב, להתרחק', 'מרחק', 'גובה או מתח במרחב שבין שני גופים'],
      ['להטות, לנדנד', 'תנועה והטיה', 'צליל שנשפך מצד לצד'],
    ],
  },

  talkTitle: { en: 'Then we stop and ask: what happened here?', he: 'ואז עוצרים ושואלים: מה קרה פה בעצם?' } as L,
  talkText: { en: 'The order matters, so that the data does not tell people what they experienced.', he: 'הסדר חשוב, כדי שהנתונים לא יכתיבו לאנשים מה הם חוו.' } as L,
  talkSteps: [
    { t: { en: 'Talk first', he: 'קודם מדברים' }, d: { en: 'Without listening back. When did you feel heard? Who led?', he: 'בלי להאזין. מתי הרגשתם שמקשיבים לכם? מי הוביל?' } },
    { t: { en: 'Return to the recording', he: 'חוזרים להקלטה' }, d: { en: 'Mark the moments that mattered.', he: 'מסמנים את הרגעים שהיו חשובים.' } },
    { t: { en: "Open the entity's log", he: 'פותחים את היומן של הישות' }, d: { en: 'What she picked up, what she changed, and why.', he: 'מה היא קלטה, מה היא שינתה, ולמה.' } },
    { t: { en: 'Compare', he: 'משווים' }, d: { en: 'The interesting part is the gap: a moment that felt like listening, while the log says nothing changed.', he: 'החלק המעניין הוא הפער: רגע שהרגיש כמו הקשבה, כשהיומן אומר שלא השתנה כלום.' } },
    { t: { en: 'Change one thing', he: 'משנים דבר אחד' }, d: { en: 'And play again.', he: 'ומנגנים שוב.' } },
  ] as { t: L; d: L }[],

  careTitle: { en: 'Care', he: 'זהירות' } as L,
  care: [
    { en: 'Inspired by psychodrama and playback theatre. This is an artistic practice, not therapy.', he: 'בהשראת פסיכודרמה ותיאטרון פלייבק. זו פרקטיקה אמנותית, לא טיפול.' },
    { en: 'We work with small moments. Anyone can pass, and anyone can stop.', he: 'עובדים עם רגעים קטנים. כל אחד יכול לוותר על תורו, וכל אחד יכול לעצור.' },
    { en: 'Recording only with consent, agreed before we begin.', he: 'מקליטים רק בהסכמה, שסוכמה לפני שמתחילים.' },
    { en: 'Before personal stories are used with a group, we want to consult practitioners of both fields.', he: 'לפני שעובדים עם סיפורים אישיים בקבוצה, נרצה להתייעץ עם אנשי מקצוע משני התחומים.' },
  ] as L[],

  openTitle: { en: 'Still open', he: 'עדיין פתוח' } as L,
  openText: { en: 'Thoughts we do not want to lose. Each one is an invitation to argue, build or try.', he: 'מחשבות שלא רוצים לאבד. כל אחת היא הזמנה להתווכח, לבנות או לנסות.' } as L,
  openHead: { en: ['Thought', 'Where it stands'], he: ['מחשבה', 'איפה זה עומד'] },
  open: {
    en: [
      ['Real-time response is hard for a large model. So the entity holds the base and prepares the next round while you play.', 'Built into the prototype, with simple visible rules and no language model'],
      ['A locked scale is comfortable. Too comfortable? One gesture leaves it on purpose.', 'Built into the prototype'],
      ['Swap: the person holds the base and the entity improvises.', 'Next version'],
      ['Role reversal: play the entity while she plays you.', 'Idea'],
      ['A language model that shapes her character between rounds, and can explain her choices in words.', 'Idea'],
      ['Two people and one entity: does she take sides?', 'Idea'],
      ['One entity that moves between arts: is she the same someone in sound and in movement?', 'Question'],
      ['Does an encounter change when everyone knows it is being recorded?', 'Question'],
    ],
    he: [
      ['למודל גדול קשה להגיב בזמן אמת. לכן הישות מחזיקה את הבסיס ומכינה את הסיבוב הבא בזמן שאתם מנגנים.', 'קיים באב־הטיפוס, עם כללים פשוטים וגלויים ובלי מודל שפה'],
      ['סולם נעול הוא נוח. אולי נוח מדי? מחווה אחת יוצאת ממנו בכוונה.', 'קיים באב־הטיפוס'],
      ['חילופים: האדם מחזיק בסיס והישות מאלתרת.', 'הגרסה הבאה'],
      ['היפוך תפקידים: לשחק את הישות בזמן שהיא משחקת אתכם.', 'רעיון'],
      ['מודל שפה שמעצב את האופי שלה בין הסיבובים, ויכול להסביר את הבחירות שלה במילים.', 'רעיון'],
      ['שני אנשים וישות אחת: האם היא תופסת צד?', 'רעיון'],
      ['ישות אחת שעוברת בין אומנויות: האם היא אותה מישהי בצליל ובתנועה?', 'שאלה'],
      ['האם מפגש משתנה כשכולם יודעים שמקליטים אותו?', 'שאלה'],
    ],
  },
  homeText: {
    en: 'In music she is a partner in harmony, in dance in movement, in theatre in drama. One process for five arts, and a first session you can play right now in the browser.',
    he: 'במוסיקה היא שותפה להרמוניה, בריקוד לתנועה, בתיאטרון לדרמה. תהליך אחד לחמש אומנויות, וסשן ראשון שאפשר לנגן כבר עכשיו בדפדפן.',
  } as L,
  homeLink: { en: 'See the process', he: 'לתהליך המלא' } as L,
  methodLink: { en: 'The full process for each art', he: 'התהליך המלא לכל אומנות' } as L,
};
