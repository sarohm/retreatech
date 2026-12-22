// Copy for the playable music session (/arts/session/).
type L = { en: string; he: string };
export const session = {
  title: { en: 'A session with an entity', he: 'סשן עם ישות' } as L,
  seo: { en: 'Record a few sounds of your own, play them with your hands in front of the camera, and improvise over a base that listens to you. Then compare what you felt with what the entity logged.', he: 'מקליטים כמה צלילים משלכם, מנגנים בהם בידיים מול המצלמה ומאלתרים על בסיס שמקשיב לכם. אחר כך משווים בין מה שהרגשתם לבין מה שהישות רשמה.' } as L,
  lead: { en: 'She holds the base. You improvise on it with your own sounds. Every eight bars she thinks about what she heard, and changes.', he: 'היא מחזיקה את הבסיס. אתם מאלתרים מעליו עם הצלילים שלכם. כל שמונה תיבות היא חושבת על מה ששמעה, ומשתנה.' } as L,
  note: { en: 'First prototype. This entity follows simple rules, with no language model, and the rules are in her log.', he: 'אב־טיפוס ראשון. הישות הזו פועלת לפי כללים פשוטים, בלי מודל שפה, והכללים כתובים ביומן שלה.' } as L,
  privacy: { en: 'Your sounds, your camera image and the recording stay in this browser tab and are never uploaded. They disappear when you close it. The camera is optional; turning it on downloads the hand-tracking model from Google (about 8 MB).', he: 'הצלילים, תמונת המצלמה וההקלטה נשארים בלשונית הזו ולא עולים לשום מקום. הם נעלמים כשסוגרים אותה. המצלמה היא רשות. כשמפעילים אותה, מודל מעקב הידיים יורד מהשרתים של גוגל (כ־8 מ״ב).' } as L,
  back: { en: 'The five arts', he: 'חמש האומנויות' } as L,
  soundsH: { en: 'Your sounds', he: 'הצלילים שלכם' } as L,
  soundsQ: { en: 'What is a sound?', he: 'מהו צליל?' } as L,
  soundsP: { en: 'Record up to five: a key, a cup, a breath, a voice. A sound with a clear pitch is tuned to the scale. A sound without one stays as it is and works like a drum. You can also skip this and use the built-in voice.', he: 'הקליטו עד חמישה: מפתח, כוס, נשימה, קול. צליל עם גובה ברור יכוון לסולם. צליל בלי גובה יישאר כמו שהוא ויעבוד כמו תוף. אפשר גם לדלג ולנגן בקול המובנה.' } as L,
  meetH: { en: 'Who are you playing with?', he: 'עם מי אתם מנגנים?' } as L,
  characterL: { en: 'Her character', he: 'האופי שלה' } as L,
  roleL: { en: 'How she answers you', he: 'איך היא עונה לכם' } as L,
  characters: [
    { k: 'patient', t: { en: 'Patient', he: 'סבלנית' }, d: { en: 'Moves towards you one step at a time.', he: 'מתקרבת אליכם צעד אחד בכל פעם.' } },
    { k: 'stubborn', t: { en: 'Stubborn', he: 'עקשנית' }, d: { en: 'Keeps her own way until you insist.', he: 'נשארת בשלה עד שאתם מתעקשים.' } },
    { k: 'quiet', t: { en: 'A lover of silence', he: 'אוהבת שתיקות' }, d: { en: 'Makes room when you play, fills in when you stop.', he: 'מפנה מקום כשאתם מנגנים, ומתמלאת כשאתם שותקים.' } },
  ] as { k: string; t: L; d: L }[],
  roles: [
    { k: 'double', t: { en: 'As a double', he: 'ככפיל' }, d: { en: 'Continues what you hinted at.', he: 'ממשיכה את מה שרמזתם.' } },
    { k: 'mirror', t: { en: 'As a mirror', he: 'כראי' }, d: { en: 'Gives back what you played.', he: 'מחזירה לכם את מה שניגנתם.' } },
  ] as { k: string; t: L; d: L }[],
  playH: { en: 'The session', he: 'הסשן' } as L,
  how: {
    en: ['With hands: pinch thumb and index finger to play, and move while pinching. Left and right is pitch, up is louder.', 'To leave the scale on purpose, pinch thumb and middle finger.', 'Without a camera: drag on the stage, or use the keys A to ; on the keyboard. Hold Shift to leave the scale.'],
    he: ['בידיים: מצמידים אגודל לאצבע המורה כדי לנגן, וזזים תוך כדי. ימינה ושמאלה זה גובה הצליל, למעלה זה חזק יותר.', 'כדי לצאת מהסולם בכוונה, מצמידים אגודל לאמה.', 'בלי מצלמה: גוררים על הבמה, או מנגנים במקשי השורה האמצעית במקלדת. Shift יוצא מהסולם.'],
  },
  talkH: { en: 'What happened here?', he: 'מה קרה פה בעצם?' } as L,
  talkWait: { en: 'Play at least one round and stop. The conversation opens here.', he: 'נגנו לפחות סיבוב אחד ועצרו. השיחה תיפתח כאן.' } as L,
  ui: {
    en: {
      rec: 'Record', recStop: 'Stop', file: 'From a file', empty: 'empty', tuned: 'tuned to the scale', drum: 'plays like a drum', del: 'Delete', hear: 'Listen', tooQuiet: 'I could not hear anything. Try closer to the microphone.', micNo: 'No access to the microphone. You can choose a file, or play with the built-in voice.', fileNo: 'This file could not be opened as sound.', builtin: 'Built-in voice', slot: 'Sound',
      camOn: 'Turn on the camera', camOff: 'Turn off the camera', camLoad: 'Loading hand tracking…', camReady: 'Camera on. Show your hands.', camNo: 'The camera is not available. Dragging and the keyboard still work.', modelNo: 'Hand tracking could not load. Dragging and the keyboard still work.',
      start: 'Begin', stop: 'End the session', out: 'Leave the scale', stage: 'Stage: drag to play, or use the keys A to semicolon', round: 'Round', opened: 'She opens. Listen first, then join.', you: 'You', she: 'Entity',
      ask1: 'Before you listen back: when did you feel heard? Who led?', ask1ph: 'A few words, for yourself or for the people next to you', listen: 'Return to the recording and mark the moments that mattered.', mark: 'Mark this moment', noAudio: 'This browser could not record the session, so only the timeline is here.', openLog: 'We talked. Open her log', logH: 'Her log', logNote: 'These are fixed rules written as sentences. They describe what she did, not what she felt.',
      cmpH: 'Your moments, next to her log', cmpNone: 'You have not marked any moments yet.', cmpQuiet: 'In this round she had changed nothing. What did you feel, then?', cmpDid: 'For this round she had written:', again: 'Now change one thing, and play again.', againBtn: 'Back to the session', exp: 'Save the notes', dl: 'Save the recording', short: 'The session was too short for a full round. Try again and give her time to listen.', remove: 'Remove',
      heard: 'Heard', notes: 'notes', quietBars: 'quiet bars', outside: 'outside the scale', yourWords: 'Your words', file2: 'session-notes',
      l_open: 'I opened. I had not heard you yet.', l_denser: 'I played more.', l_sparser: 'I played less.', l_louder: 'I came closer to your volume: louder.', l_softer: 'I came closer to your volume: softer.', l_held: 'You played differently from me. I kept to mine and waited to see if you meant it.', l_keptOn: 'You were silent. I kept going.', l_rests: 'You filled bars {v}, so I went silent there.', l_darker: 'You left the scale, so I changed the harmony to a darker one.', l_lighter: 'You came back to the scale, so I returned to the first harmony.', l_ignoredOut: 'You left the scale. I did not follow.', l_double: 'I took your last phrase and continued it from where you stopped.', l_mirror: 'I gave your last phrase back to you.', l_noPhrase: 'I did not hear a phrase I could answer.', l_nothing: 'I changed nothing.',
    },
    he: {
      rec: 'להקליט', recStop: 'לעצור', file: 'מקובץ', empty: 'ריק', tuned: 'מכוון לסולם', drum: 'מנגן כמו תוף', del: 'למחוק', hear: 'להאזין', tooQuiet: 'לא נשמע כלום. נסו קרוב יותר למיקרופון.', micNo: 'אין גישה למיקרופון. אפשר לבחור קובץ, או לנגן בקול המובנה.', fileNo: 'לא הצלחנו לפתוח את הקובץ הזה כצליל.', builtin: 'קול מובנה', slot: 'צליל',
      camOn: 'להפעיל מצלמה', camOff: 'לכבות מצלמה', camLoad: 'טוען מעקב ידיים…', camReady: 'המצלמה פועלת. הראו את הידיים.', camNo: 'המצלמה לא זמינה. אפשר לגרור על הבמה או לנגן במקלדת.', modelNo: 'מעקב הידיים לא נטען. אפשר לגרור על הבמה או לנגן במקלדת.',
      start: 'להתחיל', stop: 'לסיים את הסשן', out: 'לצאת מהסולם', stage: 'במה: גוררים כדי לנגן, או מנגנים במקשי השורה האמצעית', round: 'סיבוב', opened: 'היא פותחת. קודם מקשיבים, ואז מצטרפים.', you: 'אתם', she: 'הישות',
      ask1: 'לפני שמאזינים: מתי הרגשתם שמקשיבים לכם? מי הוביל?', ask1ph: 'כמה מילים, לעצמכם או למי שלידכם', listen: 'חזרו להקלטה וסמנו את הרגעים שהיו חשובים.', mark: 'לסמן את הרגע הזה', noAudio: 'הדפדפן הזה לא הצליח להקליט את הסשן, ולכן יש כאן רק ציר זמן.', openLog: 'דיברנו. לפתוח את היומן שלה', logH: 'היומן שלה', logNote: 'אלה כללים קבועים שכתובים כמשפטים. הם מתארים מה היא עשתה, לא מה היא הרגישה.',
      cmpH: 'הרגעים שלכם, ליד היומן שלה', cmpNone: 'עוד לא סימנתם רגעים.', cmpQuiet: 'בסיבוב הזה היא לא שינתה כלום. אז מה הרגשתם?', cmpDid: 'על הסיבוב הזה היא כתבה:', again: 'עכשיו משנים דבר אחד, ומנגנים שוב.', againBtn: 'חזרה לסשן', exp: 'לשמור את הרשימות', dl: 'לשמור את ההקלטה', short: 'הסשן היה קצר מסיבוב שלם. נסו שוב ותנו לה זמן להקשיב.', remove: 'להסיר',
      heard: 'נשמע', notes: 'צלילים', quietBars: 'תיבות שקטות', outside: 'מחוץ לסולם', yourWords: 'המילים שלכם', file2: 'session-notes',
      l_open: 'פתחתי. עוד לא שמעתי אתכם.', l_denser: 'ניגנתי יותר.', l_sparser: 'ניגנתי פחות.', l_louder: 'התקרבתי לעוצמה שלכם: חזק יותר.', l_softer: 'התקרבתי לעוצמה שלכם: חלש יותר.', l_held: 'ניגנתם אחרת ממני. נשארתי בשלי וחיכיתי לראות אם התכוונתם.', l_keptOn: 'שתקתם. אני המשכתי.', l_rests: 'מילאתם את התיבות {v}, אז שתקתי שם.', l_darker: 'יצאתם מהסולם, אז עברתי להרמוניה כהה יותר.', l_lighter: 'חזרתם לסולם, אז חזרתי להרמוניה הראשונה.', l_ignoredOut: 'יצאתם מהסולם. לא הלכתי אחריכם.', l_double: 'לקחתי את המשפט האחרון שלכם והמשכתי אותו מהמקום שבו עצרתם.', l_mirror: 'החזרתי לכם את המשפט האחרון שלכם.', l_noPhrase: 'לא שמעתי משפט שאפשר לענות עליו.', l_nothing: 'לא שיניתי כלום.',
    },
  } as Record<'en' | 'he', Record<string, string>>,
};
