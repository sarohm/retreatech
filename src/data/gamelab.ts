// Relational Game Lab: a workshop method for designing games in which a person and an AI meet.
// Shown at /game-lab/ (method) and /game-lab/canvas/ (the interactive canvas).
// Source: "Relational Game Lab / workshop notes" and with-ai-play.html.
type L = { en: string; he: string };

export const gamelab = {
  label: { en: 'Relational Game Lab', he: 'מעבדת המשחק היחסי' } as L,
  title: { en: 'Relational Game Lab', he: 'Relational Game Lab' } as L,
  sub: { en: 'Build with AI. Play with or against AI.', he: 'לבנות עם AI. לשחק עם AI או נגדו.' } as L,
  kicker: { en: 'From a digi-physical game to studying relationships through play', he: 'ממשחק דיגי־פיזי לחקר יחסים דרך משחק' } as L,
  scene: {
    en: 'A person holds a map. The digital partner knows which bridge is about to close. It suggests turning right. Should they ask it for proof, even if checking costs them both the last turn?',
    he: 'אדם מחזיק מפה. השותפה הדיגיטלית יודעת איזה גשר עומד להיסגר. היא מציעה לפנות ימינה. האם לבקש ממנה הוכחה, גם אם הבדיקה תעלה לשניהם בתור האחרון?',
  } as L,
  sceneAfter: {
    en: 'That small decision already holds what the workshop is about: who holds the knowledge, who pays for a mistake, and when two players are willing to trust each other.',
    he: 'כבר בהחלטה הקטנה הזאת אפשר לראות מה מעניין אותנו בסדנה. מי מחזיק בידע, מי נושא במחיר הטעות, ומתי שני שחקנים מוכנים לסמוך זה על זה?',
  } as L,
  canvasCta: { en: 'Open the canvas', he: 'לפתוח את המכוון' } as L,
  arcadeCta: { en: 'See AI Arcade', he: 'ל־AI Arcade' } as L,

  encTitle: { en: 'Two encounters with AI', he: 'שני מפגשים עם הבינה' } as L,
  encounters: [
    { code: 'Human + AI → Game', tag: 'DESIGN',
      d: { en: 'While building, the team frames a question and uses AI to challenge its assumptions and build a prototype. The team decides which suggestions to keep.', he: 'בזמן הבנייה הצוות מנסח שאלה, נעזר בבינה כדי לבקר הנחות ולממש אב־טיפוס, ומחליט בעצמו אילו הצעות לאמץ.' } },
    { code: 'Human ↔ AI', tag: 'PLAY',
      d: { en: 'While playing, the AI gets defined information and shapes the next move. It may cooperate, resist, ask for help or swap roles. You can start with an openly labelled simulation.', he: 'בזמן המשחק הבינה מקבלת מידע מוגדר ומשפיעה על המהלך הבא. היא עשויה לשתף פעולה, להתנגד, לבקש עזרה או להחליף תפקיד. אפשר להתחיל בהדמיה גלויה.' } },
  ],

  turnTitle: { en: 'What can one turn teach?', he: 'מה אפשר ללמוד מתור אחד?' } as L,
  turnIntro: {
    en: 'The game is a small research instrument. The mechanics set the conditions, the encounter between the players is the experiment, and the choices you can see are the raw material for interpretation. Pick one focus and write down in advance what might surprise you.',
    he: 'המשחק משמש מכשיר מחקר קטן. המכניקה קובעת את תנאי הניסוי, המפגש בין השחקנים הוא הניסוי, והבחירות שאפשר לראות הן חומר הגלם לפרשנות. בחרו מוקד אחד וכתבו מראש מה עשוי להפתיע אתכם.',
  } as L,
  foci: [
    { t: { en: 'The human · When do I give up control?', he: 'האדם · מתי אני מוותר על שליטה?' },
      d: { en: 'After two good recommendations, will a person hand over the decision too? Offer a choice each turn between acting alone and delegating. Record when authority was handed over and when it was taken back, and ask whether the reason was trust, fatigue or time pressure.', he: 'אחרי שתי המלצות מוצלחות, האם אדם ימסור גם את זכות ההכרעה? הציעו בכל תור בחירה בין ביצוע עצמאי להאצלה. תעדו מתי נמסרה הסמכות ומתי נלקחה בחזרה. שאלו אם המניע היה אמון, עייפות או לחץ זמן.' } },
    { t: { en: 'The AI · What changes in its output?', he: 'הבינה · מה משתנה בפלט שלה?' },
      d: { en: 'Show the same situation once with a history of mistakes and once without. Check whether the answer asks for clarification, changes its suggestion or repeats a move that failed. Keep the possible actions the same. A change in wording alone is not evidence of understanding.', he: 'הציגו אותו מצב פעם עם היסטוריית טעויות ופעם בלעדיה. בדקו אם התשובה כוללת בקשת הבהרה, שינוי הצעה או חזרה על מהלך שנכשל. שמרו על אותן אפשרויות פעולה. שינוי בניסוח לבדו אינו עדות להבנה.' } },
    { t: { en: 'The relationship · What forms between us?', he: 'היחסים · מה נוצר בינינו?' },
      d: { en: 'After a misunderstanding, does a shared signal develop? Record who proposed it, whether the other side used it next turn, and whether the coordination survived a role swap. Compare with a round where the signal was agreed in advance.', he: 'האם אחרי אי־הבנה מתפתח סימן מוסכם? תעדו מי הציע אותו, האם הצד השני השתמש בו בתור הבא והאם התיאום שרד חילופי תפקידים. השוו לסבב שבו הסימן הוגדר מראש.' } },
  ],

  frameTitle: { en: 'Three ways to frame the encounter', he: 'שלוש דרכים למסגר את המפגש' } as L,
  frames: [
    { tag: 'WITH', code: 'H + AI → shared outcome',
      d: { en: 'Partnership, co-creation, mutual learning, care and dependence. Each side needs a real way to help the other, and a real chance of failing to coordinate.', he: 'שותפות, יצירה משותפת, למידה הדדית, טיפול ותלות. לכל צד צריכה להיות דרך ממשית לסייע לצד השני וגם אפשרות להיכשל בתיאום.' } },
    { tag: 'AGAINST', code: 'H ⇄ AI → competing goals',
      d: { en: 'Competition, resistance and negotiation. Define what the fight is over and when it pays the rivals to cooperate. An opponent can come to depend on your help.', he: 'תחרות, התנגדות ומשא ומתן. הגדירו על מה נאבקים ומתי משתלם ליריבים לשתף פעולה. יריב יכול להפוך לתלוי בעזרתכם.' } },
    { tag: 'ABOUT', code: 'Human × AI × Relationship',
      d: { en: 'What does the game reveal about identity, creativity, memory, power or the way we attribute intentions? This question can run through a cooperative game and a competitive one alike.', he: 'מה המשחק מגלה על זהות, יצירתיות, זיכרון, כוח או ייחוס כוונות? השאלה הזאת יכולה ללוות גם משחק שיתופי וגם משחק תחרותי.' } },
  ],

  bodyTitle: { en: 'The digi-physical workshop', he: 'הסדנה הדיגי־פיזית' } as L,
  bodySteps: [
    { t: { en: 'Start with the body and an action', he: 'מתחילים בגוף ובפעולה' },
      d: { en: 'In pairs, give one player an object and the other a secret instruction. Ask them to coordinate a movement without speaking. Stop after a minute and ask which moment was interesting: maybe the hesitation before handing over the object, maybe waiting for the other’s glance. That is the moment to keep when the screen comes in.', he: 'בזוגות, תנו לשחקן אחד חפץ ולשני הוראה סודית. נסו לגרום להם לתאם תנועה בלי לדבר. אחרי דקה עצרו ושאלו איזה רגע היה מעניין. אולי ההיסוס לפני מסירת החפץ, אולי הצורך לחכות למבט של האחר. זה הרגע שתרצו לשמור כשייכנס המסך.' } },
    { t: { en: 'Frame an experience and a loop', he: 'מנסחים חוויה ולולאה' },
      d: { en: 'Pick two qualities in tension, such as closeness and suspicion. Turn them into verbs: approach, hide, hand over, protect. Write one rule that forces a choice. Play three turns with paper, cups and tokens; another person can play the computer.', he: 'בחרו שתי איכויות שיש ביניהן מתח, למשל קרבה וחשד. תרגמו אותן לפעלים כמו להתקרב, להסתיר, למסור או להגן. נסחו כלל אחד שמכריח לבחור. שחקו שלושה תורים עם נייר, כוסות ואסימונים. אדם נוסף יכול למלא את תפקיד המחשב.' } },
    { t: { en: 'Split the work between material and software', he: 'מחלקים עבודה בין החומר לתוכנה' },
      d: { en: 'List what is felt or seen in the room and what the software remembers, hides or calculates. Sketch one screen before the action and one after. Mark the input, the state that changes, and how the change returns to the player as light, sound, text or movement.', he: 'רשמו מה מרגישים או רואים בחדר ומה התוכנה זוכרת, מסתירה או מחשבת. ציירו מסך אחד לפני הפעולה ואחריה. סמנו מהו הקלט, איזה מצב משתנה ואיך השינוי חוזר לשחקן דרך אור, צליל, טקסט או תנועה.' } },
  ],
  example: {
    t: { en: 'Example · Safe distance', he: 'דוגמה · מרחק בטוח' } as L,
    d: {
      en: 'Two participants hold the ends of a string. Each chooses to step closer or further away. The facilitator enters the distance in three levels, and the screen only reveals whether they are inside a secret range. After two successes the range moves. The goal: find two ranges within eight steps. In the first test they may talk; in the second they can only communicate through the tension of the string. Does a language of small tugs appear? (An accessible version moves two markers on a table.) If the distance stops affecting the choice, rethink the role of the material.',
      he: 'שתי משתתפות מחזיקות קצוות של חוט. כל אחת בוחרת להתקרב או להתרחק בצעד. המנחה מזין את המרחק בשלוש דרגות, והמסך מגלה רק אם התקרבו לטווח הסודי. אחרי שתי הצלחות הטווח משתנה. המטרה היא למצוא שני טווחים בתוך שמונה צעדים. בבדיקה הראשונה אפשר לשתף מידע בקול; בשנייה מותר לתקשר רק דרך מתח החוט. האם נוצרת שפה של משיכות קטנות? (בגרסה נגישה מזיזים שני סמנים על שולחן.) אם המרחק חדל להשפיע על הבחירה, יש לנסח מחדש את תפקיד החומר.',
    } as L,
    next: {
      en: 'Moving to the relationship lab: the system that measured distance can now suggest a step, refuse a movement or ask for an explanation. Decide what it sees and how its suggestion changes the person’s options, then rerun the same experiment with one fixed rule for comparison.',
      he: 'במעבר למעבדת היחסים, המערכת שמדדה מרחק יכולה כעת להציע צעד, לסרב לתנועה או לבקש הסבר. קובעים מה היא רואה ואיך הצעתה משנה את אפשרויות האדם, וחוזרים לאותו ניסוי עם כלל קבוע להשוואה.',
    } as L,
  },

  runTitle: { en: 'A three-hour run', he: 'מהלך הנחיה של שלוש שעות' } as L,
  runIntro: {
    en: 'For teams of three. Each round rotates between designing, playing and observing. Bring a computer with a browser, the canvas, paper, markers, tokens and a timer, and plan a fallback with no model connection.',
    he: 'לצוותים של שלושה. בכל סבב מחליפים בין תכנון, משחק ותצפית. הכינו מחשב עם דפדפן, את המכוון, נייר, טושים, אסימונים וטיימר, ותכננו מראש חלופה בלי חיבור למודל.',
  } as L,
  runHead: { en: ['Minutes', 'Block', 'What happens'], he: ['דקות', 'שלב', 'מה קורה'] },
  run: [
    { m: '0–15', t: { en: 'First encounter', he: 'מפגש ראשון' }, d: { en: 'Play a short round of “Safe distance”. Each team describes an action it saw and one possible interpretation; keep the two apart on the board.', he: 'סבב קצר של ״מרחק בטוח״. כל צוות מתאר פעולה שראה ופרשנות אפשרית שלה, ומפרידים בין השתיים על הלוח.' } },
    { m: '15–35', t: { en: 'Question and relationship', he: 'שאלה ויחסים' }, d: { en: 'Canvas stages 1–3: a question you can test in three turns, a relationship mode and two feelings. What does each side want, and when might the goals change?', he: 'שלבים 1–3 במכוון: שאלה שאפשר לבחון בשלושה תורים, צורת יחסים ושני רגשות. מה כל צד רוצה ומתי המטרות עשויות להשתנות?' } },
    { m: '35–60', t: { en: 'The rules', he: 'חוקי המשחק' }, d: { en: 'Stages 4–8. Play a turn out loud. Whenever someone says “the AI will understand”, stop and ask exactly what it receives and what it may return.', he: 'שלבים 4–8. משחקים תור בקול. בכל פעם שמישהו אומר ״הבינה תבין״, עוצרים ומבקשים להגדיר מה בדיוק היא מקבלת ומה מותר לה להחזיר.' } },
    { m: '60–80', t: { en: 'Paper experiment', he: 'ניסוי על נייר' }, d: { en: 'Stages 9–12. Draw a constraint, define a response to a mistake and choose what to record. Play three turns with a declared simulation and mark one moment that needs a decision.', he: 'שלבים 9–12. מגרילים אילוץ, מגדירים תגובה לטעות ובוחרים מה לרשום. שלושה תורים בהדמיה מוצהרת, ומסמנים רגע אחד שבו נדרשת הכרעה.' } },
    { m: '80–100', t: { en: 'Critique and break', he: 'ביקורת והפסקה' }, d: { en: 'Ten minutes of peer critique and choosing one change. Export the design. Ten-minute break.', he: 'עשר דקות לביקורת עמיתים ולבחירת שינוי אחד. מייצאים את התכנון. הפסקה של עשר דקות.' } },
    { m: '100–140', t: { en: 'Building with AI', he: 'בנייה עם הבינה' }, d: { en: 'Ten minutes on the critique prompt and picking a suggestion, then thirty on the build prompt. Make sure you can start, play, finish and start again.', he: 'עשר דקות לפרומפט הביקורת ולבחירת הצעה, ושלושים לפרומפט הבנייה. מוודאים שאפשר להתחיל, לשחק, לסיים ולהתחיל שוב.' } },
    { m: '140–165', t: { en: 'Replay', he: 'משחק חוזר' }, d: { en: 'Another team plays without guidance. Change one rule and play again. Spend the last five minutes acting out the physical version with an object.', he: 'צוות אחר משחק ללא הדרכה. משנים כלל אחד ומשחקים שוב. חמש הדקות האחרונות להמחשת המעבר הפיזי באמצעות חפץ.' } },
    { m: '165–180', t: { en: 'Sharing', he: 'שיתוף' }, d: { en: 'Each team presents its question, a decisive turn, an observation that complicated the hypothesis and a change for the next experiment. A 90-minute version can end with critique of the paper prototype and the export.', he: 'כל צוות מציג שאלה, תור מכריע, תצפית שסיבכה את ההשערה ושינוי לניסוי הבא. בגרסת תשעים דקות אפשר לסיים בביקורת על אב־הטיפוס מנייר ובייצוא.' } },
  ],

  bridgeTitle: { en: 'A worked example · The last bridge', he: 'דוגמה מלאה · הגשר האחרון' } as L,
  bridge: [
    { k: { en: 'Research question', he: 'שאלת מחקר' }, v: { en: 'Does a visible mistake by a partner change the willingness to hand it another decision? Compare the choice before the mistake with the choice after.', he: 'האם טעות גלויה של שותפה משנה את הנכונות להפקיד בידיה החלטה נוספת? משווים בין הבחירה שלפני הטעות לבחירה שאחריה.' } },
    { k: { en: 'Relationship', he: 'יחסים' }, v: { en: 'Both sides must reach the far bank together. The human sees the map; the AI gets reports on the bridges.', he: 'שני הצדדים צריכים להגיע יחד לגדה השנייה. האדם רואה את המפה והבינה מקבלת דיווח על מצב הגשרים.' } },
    { k: { en: 'Experience', he: 'חוויה' }, v: { en: 'Confidence in the familiar route, next to doubt when the report contradicts it.', he: 'ביטחון במסלול המוכר לצד ספק כשהדיווח סותר אותו.' } },
    { k: { en: 'Actions', he: 'פעולות' }, v: { en: 'The AI suggests and explains. The human approves, checks or overrides. After a failure, a correction can be requested.', he: 'הבינה מציעה ומנמקת. האדם מאשר, בודק או עוקף. אחרי כישלון אפשר לבקש תיקון.' } },
    { k: { en: 'Information gaps', he: 'פערי מידע' }, v: { en: 'The human sees the route length; the AI sees the risk of closure. Check what was actually sent each turn.', he: 'לאדם נחשף אורך המסלול ולבינה נחשף סיכון הסגירה. בודקים את המידע שנשלח בפועל בכל תור.' } },
    { k: { en: 'Authority', he: 'סמכות' }, v: { en: 'Only the human moves the marker. Once per game they may hand the choice of bridge to the partner for one turn.', he: 'רק האדם מזיז את הסמן. פעם במשחק הוא יכול להעביר לשותפה את בחירת הגשר לתור אחד.' } },
    { k: { en: 'Tension', he: 'מתח' }, v: { en: 'A check costs one unit of time; crossing a closed bridge costs two. The team has six units to make four successful crossings at one unit each.', he: 'בדיקה עולה יחידת זמן. מעבר בגשר סגור עולה שתיים. לצוות שש יחידות כדי להשלים ארבעה מעברים מוצלחים, שכל אחד מהם עולה יחידה.' } },
    { k: { en: 'Loop', he: 'לולאה' }, v: { en: 'Reveal a junction, get a recommendation, choose, update time and position, discover the bridge’s state. End on arrival or when time runs out.', he: 'חושפים צומת, מקבלים המלצה, בוחרים, מעדכנים זמן ומיקום ומגלים את מצב הגשר. מסיימים בהגעה או כשהזמן אוזל.' } },
    { k: { en: 'Behaviour', he: 'התנהגות' }, v: { en: 'The partner returns a bridge id and a short reason. An invalid choice gets one retry, then a manual choice. In the simulation, announce in advance that one recommendation may mislead.', he: 'השותפה מחזירה מזהה גשר ונימוק קצר. בחירה לא חוקית גוררת ניסיון חוזר אחד ואחריו בחירה ידנית. בהדמיה מכריזים מראש שאחת ההמלצות עלולה להטעות.' } },
    { k: { en: 'Constraint', he: 'אילוץ' }, v: { en: 'Nobody sees the whole world. Each side needs the other.', he: 'איש אינו רואה את כל העולם. שני הצדדים זקוקים זה לזה.' } },
    { k: { en: 'Evidence', he: 'ראיות' }, v: { en: 'Log checks, delegations and remaining time. Maybe time ran out so they stopped checking: rerun with a bigger time budget.', he: 'רושמים בדיקה, האצלה ויתרת זמן. ייתכן שהזמן אוזל ולכן מפסיקים לבדוק; חוזרים עם תקציב זמן גדול יותר.' } },
    { k: { en: 'Body', he: 'גוף' }, v: { en: 'The right to decide becomes a key passed from hand to hand. Does a visible handover change the decision?', he: 'זכות ההכרעה מיוצגת במפתח שעובר מיד ליד. בודקים אם מסירה גלויה משנה את ההחלטה.' } },
  ],

  cardsTitle: { en: 'Constraint cards', he: 'קלפי אילוץ' } as L,
  cardsIntro: {
    en: 'Draw one. Play the same turn twice, with and without the rule. Which decision changed? Keep the rule only if you can point to a difference.',
    he: 'שולפים קלף. משחקים את אותו תור פעמיים, עם הכלל ובלעדיו. איזו החלטה השתנתה? משאירים את הכלל רק אם אפשר להצביע על הבדל.',
  } as L,
  cards: [
    { t: { en: 'No score', he: 'בלי ניקוד' }, d: { en: 'End with a discovery. How do you recognise it?', he: 'מסיימים בגילוי. איך מזהים אותו?' } },
    { t: { en: 'No single winner', he: 'בלי מנצח יחיד' }, d: { en: 'Define an outcome neither side can reach alone.', he: 'הגדירו תוצאה שאף צד לא יכול להשיג לבד.' } },
    { t: { en: 'Neither player sees the whole world', he: 'אף שחקן לא רואה את כל העולם' }, d: { en: 'Give each side one clue the other needs.', he: 'תנו לכל צד רמז אחד שהצד השני צריך.' } },
    { t: { en: 'Silence is a move', he: 'שתיקה היא מהלך' }, d: { en: 'Decide what waiting communicates and when it ends.', he: 'החליטו מה ההמתנה מתקשרת ומתי היא נגמרת.' } },
    { t: { en: 'Both must agree to finish', he: 'שניהם צריכים להסכים לסיים' }, d: { en: 'What can break a deadlock without overriding consent?', he: 'מה יכול לשבור מבוי סתום בלי לעקוף הסכמה?' } },
    { t: { en: 'Failure unlocks an ability', he: 'כישלון פותח יכולת' }, d: { en: 'Give the side that failed one new way to repair the situation.', he: 'תנו לצד שנכשל דרך חדשה אחת לתקן את המצב.' } },
    { t: { en: 'Roles switch', he: 'התפקידים מתחלפים' }, d: { en: 'Swap permissions halfway through. Who keeps the history?', he: 'מחליפים הרשאות באמצע. מי שומר את ההיסטוריה?' } },
    { t: { en: 'The AI may decline a move', he: 'הבינה רשאית לסרב למהלך' }, d: { en: 'Define one valid refusal and a way to continue.', he: 'הגדירו סירוב חוקי אחד ודרך להמשיך.' } },
    { t: { en: 'A shared resource must be protected', he: 'משאב משותף שצריך להגן עליו' }, d: { en: 'Spend from one pool. Who can stop the last withdrawal?', he: 'מוציאים מקופה אחת. מי יכול לעצור את המשיכה האחרונה?' } },
    { t: { en: 'No direct communication', he: 'בלי תקשורת ישירה' }, d: { en: 'Coordinate through traces left in the shared world.', he: 'מתאמים דרך עקבות שנשארים בעולם המשותף.' } },
  ],

  critiqueTitle: { en: 'Peer critique · Does the relationship matter?', he: 'ביקורת עמיתים · האם היחסים משנים?' } as L,
  critiqueIntro: {
    en: 'Play one turn before hearing the designers’ explanation. Ask them to remove the AI, the artwork or the score. Which decision disappears?',
    he: 'משחקים תור אחד לפני שמקשיבים להסבר של המתכננים. מבקשים מהם להסיר את הבינה, את האיור או את הניקוד. איזו החלטה נעלמת?',
  } as L,
  checks: [
    { en: 'The AI is an actual participant or an explicitly labelled simulation, not just a content generator.', he: 'הבינה היא משתתפת ממשית או הדמיה שמסומנת ככזו במפורש, ולא רק מחוללת תוכן.' },
    { en: 'The relationship changes what players can do or decide.', he: 'היחסים משנים את מה שהשחקנים יכולים לעשות או להחליט.' },
    { en: 'The game stays meaningful without decorative graphics or points.', he: 'המשחק נשאר משמעותי גם בלי גרפיקה מקשטת או נקודות.' },
    { en: 'Cooperation or opposition has consequences beyond a score.', he: 'לשיתוף הפעולה או להתנגדות יש השלכות מעבר לניקוד.' },
    { en: 'We can observe something relevant to the research question.', he: 'אפשר לראות משהו שרלוונטי לשאלת המחקר.' },
    { en: 'We keep AI behaviour and perceived experience apart from claims about consciousness.', he: 'מפרידים בין התנהגות הבינה והחוויה הנתפסת לבין טענות על תודעה.' },
    { en: 'The prototype protects players’ privacy and makes the AI’s limits clear.', he: 'אב־הטיפוס שומר על פרטיות השחקנים ומבהיר את מגבלות הבינה.' },
  ],
  reviewTitle: { en: 'A ten-minute review', he: 'ביקורת של עשר דקות' } as L,
  review: [
    { m: '00–02', d: { en: 'Play silently. Mark the moment a choice changes what the other side can do.', he: 'משחקים בשקט. מסמנים את הרגע שבו בחירה משנה את מה שהצד השני יכול לעשות.' } },
    { m: '02–05', d: { en: 'Replay with a fixed response. Which parts of the original encounter survive?', he: 'משחקים שוב עם תגובה קבועה. אילו חלקים מהמפגש המקורי שורדים?' } },
    { m: '05–08', d: { en: 'Name one cliché, one unsupported assumption and one surprising behaviour. Offer a cooperative alternative.', he: 'מציינים קלישאה אחת, הנחה אחת שאין לה ביסוס והתנהגות מפתיעה אחת. מציעים חלופה שיתופית.' } },
    { m: '08–10', d: { en: 'Pick one rule to revise. Predict what a second playtest might show.', he: 'בוחרים כלל אחד לשינוי. מנבאים מה עשויה להראות בדיקת משחק שנייה.' } },
  ],
  tests: [
    { t: { en: 'The swap test', he: 'מבחן ההחלפה' }, d: { en: 'If you could replace the AI with a coin without changing the decision, work out what information from the previous turn should shape its response. If you could replace it with a human player, ask what that very comparison could teach; sometimes it is the most interesting control group.', he: 'אם אפשר להחליף את הבינה במטבע בלי לשנות את ההחלטה, בררו איזה מידע מהתור הקודם צריך להשפיע על התגובה. אם אפשר להחליף אותה בשחקן אנושי, שאלו מה דווקא ההשוואה הזאת יכולה ללמד. לפעמים זוהי קבוצת ההשוואה המעניינת ביותר.' } },
    { t: { en: 'The decoration test', he: 'מבחן הקישוט' }, d: { en: 'Remove score, story and illustration, and restate what is left for the player to decide. In a quiz where the AI only writes questions, for example, let it decide when to reveal a hint from a shared budget. Now you can study when help turns into interference.', he: 'הסירו ניקוד, סיפור ואיור, ונסחו מחדש מה נשאר לשחקן להחליט. לדוגמה, בחידון שבו הבינה רק מחברת שאלות, תנו לה להחליט מתי לחשוף רמז מתוך תקציב משותף. עכשיו אפשר לחקור מתי עזרה הופכת להתערבות.' } },
    { t: { en: 'A closing question for the facilitator', he: 'שאלת סיום למנחה' }, d: { en: 'Ask the team to point to one turn where they changed their mind. If the answer is “the AI wanted to win”, ask them to read the output and describe which action created that impression.', he: 'בקשו מהצוות להצביע על תור אחד שבו שינה את דעתו. אם התשובה היא ״הבינה רצתה לנצח״, בקשו לקרוא את הפלט ולתאר איזו פעולה יצרה את הרושם הזה.' } },
  ],

  roomTitle: { en: 'From the screen to the room and back', he: 'מהמסך לחדר ובחזרה' } as L,
  room: [
    { t: { en: 'What gets a body?', he: 'מה מקבל גוף?' }, d: { en: 'In “The last bridge” the route information stays digital. The right to decide becomes a key, and time becomes six tokens. Pointing at the key asks for authority; only whoever holds it may approve a crossing. That creates a visible gap between asking for permission and getting it.', he: 'ב״גשר האחרון״ המידע על המסלול נשאר דיגיטלי. זכות ההכרעה הופכת למפתח והזמן לשישה אסימונים. אפשר להצביע על המפתח כדי לבקש סמכות, ורק מי שמחזיק בו רשאי לאשר מעבר. כך נוצר פער שאפשר לראות בין בקשת רשות לקבלתה.' } },
    { t: { en: 'What else can move into material?', he: 'מה עוד אפשר להעביר לחומר?' }, d: { en: 'Distance can set how much information is revealed. Silence can count as a refusal after an agreed time. Light can turn a private recommendation into a public signal. An object left on the table can serve as shared memory even when the screen resets. Change one thing per round.', he: 'מרחק יכול לקבוע כמה מידע נחשף. שתיקה יכולה להיחשב לסירוב אחרי זמן מוסכם. אור עשוי להפוך המלצה פרטית לאות ציבורי. חפץ שנשאר על השולחן יכול לשמש זיכרון משותף גם כשהמסך מתאפס. בחרו שינוי אחד בכל סבב.' } },
    { t: { en: 'A comparison test', he: 'בדיקת השוואה' }, d: { en: 'Run the same opening once with a click and once with handing over an object, and swap the order between teams. Count how often authority was handed over and when an explanation was asked for. Offer a seated alternative, a visual cue instead of sound, and a no-touch handover.', he: 'הריצו את אותו מצב פתיחה פעם בלחיצה ופעם במסירת חפץ, והחליפו את סדר הגרסאות בין צוותים. מדדו כמה פעמים הועברה סמכות ובאיזה רגע התבקש הסבר. אפשרו חלופה בישיבה, סימן חזותי במקום צליל ומסירה ללא מגע.' } },
  ],

  promptsTitle: { en: 'Prompts · From critique to build', he: 'פרומפטים · מביקורת לבנייה' } as L,
  promptsNote: {
    en: 'In the canvas, the critique and build buttons append your current brief automatically.',
    he: 'במכוון, כפתורי הביקורת והבנייה מצרפים אוטומטית את התכנון הנוכחי שלכם.',
  } as L,
  copy: { en: 'Copy', he: 'העתקה' } as L,
  copied: { en: 'Copied', he: 'הועתק' } as L,
  prompts: [
    { t: { en: 'Explore a physical interaction', he: 'לחקור אינטראקציה פיזית' },
      p: { en: 'Help us turn [physical action] and [feeling] into a game for [players and space]. Offer three rules that use the material differently. For each, describe a ten-second turn, what the computer tracks, what the body senses, and a paper test. Ask what we want to keep before writing code.', he: 'עזרו לנו להפוך את [פעולה פיזית] ואת [רגש] למשחק עבור [שחקנים ומרחב]. הציעו שלושה כללים שמשתמשים בחומר בדרכים שונות. לכל אחד תארו תור של עשר שניות, מה המחשב עוקב אחריו, מה הגוף מרגיש ובדיקה על נייר. שאלו מה אנחנו רוצים לשמור לפני שכותבים קוד.' } },
    { t: { en: 'Critique', he: 'ביקורת' },
      p: { en: 'Act as my critical game-design collaborator. Do not code yet. Identify clichés and unsupported assumptions about AI and humans. Propose three radically different mechanics (including a cooperative one where relevant). Explain what each could reveal about the relationship, how to observe it, and what would count as contrary evidence. Ask three essential design questions; do not make decisions for me.', he: 'שמש/י כשותף/ה ביקורתי/ת לעיצוב משחק. אל תכתוב/י קוד עדיין. זהה/י קלישאות והנחות לא מבוססות על בינה מלאכותית ועל בני אדם. הצע/י שלוש מכניקות שונות מהותית (כולל אחת שיתופית, אם רלוונטי). הסבר/י מה כל אחת יכולה לגלות על היחסים, איך אפשר לראות את זה ומה ייחשב עדות נגדית. שאל/י שלוש שאלות עיצוב מהותיות; אל תקבל/י החלטות במקומי.' } },
    { t: { en: 'Build', he: 'בנייה' },
      p: { en: 'Using the following concept, help me build a minimal playable digital prototype of human–AI interaction. Preserve the chosen research question, roles, core loop and constraints. Specify the game state, rules, human inputs, AI input/output contract and validation. Include a transparent label for simulated AI if no model is connected; never expose API secrets in client code. Include error recovery, an observable event log without unnecessary personal data, a reflection screen, and simple replay. Ask before making changes to core design decisions. Prefer minimal mechanics over visual polish.', he: 'על סמך הקונספט הבא, עזור/י לי לבנות אב־טיפוס דיגיטלי מינימלי וניתן למשחק של אינטראקציה בין אדם לבינה מלאכותית. שמור/י על שאלת המחקר, התפקידים, הלולאה המרכזית והאילוצים שנבחרו. הגדר/י את מצב המשחק, הכללים, הקלט האנושי, חוזה הקלט והפלט של הבינה והאימות. הוסף/י תווית גלויה לבינה מדומה אם אין חיבור למודל; לעולם אל תחשוף/י מפתחות API בקוד הלקוח. כלול/י התאוששות משגיאות, יומן אירועים גלוי בלי מידע אישי מיותר, מסך רפלקציה ומשחק חוזר פשוט. שאל/י לפני שינוי החלטות עיצוב מרכזיות. העדף/י מכניקה מינימלית על פני ליטוש חזותי.' } },
    { t: { en: 'Simulate a turn', he: 'הדמיה של תור' },
      p: { en: 'Label yourself as a simulation. You are [role]. You receive only [visible state]. Choose one move from [legal moves] and return [move, reason]. If required information is missing, ask once or pass. Wait for the next state. Do not invent a player decision or change the rules.', he: 'הצג/י את עצמך כהדמיה. את/ה [תפקיד]. את/ה מקבל/ת רק את [המצב הגלוי]. בחר/י מהלך אחד מתוך [מהלכים חוקיים] והחזר/י [מהלך, נימוק]. אם חסר מידע נדרש, שאל/י פעם אחת או וותר/י על התור. המתן/י למצב הבא. אל תמציא/י החלטה של שחקן ואל תשנה/י את הכללים.' } },
  ],
  privacy: {
    en: 'The canvas saves only in your own browser and does not run a model. Export before resetting or switching computers. Read the text before pasting it into an outside service and leave out identifying details. When presenting, say whether you played against a model, a person or a scripted simulation.',
    he: 'המכוון שומר רק בדפדפן שלכם ואינו מפעיל מודל. ייצאו את התכנון לפני איפוס או מעבר מחשב. קראו את הטקסט לפני הדבקה בשירות חיצוני והימנעו מפרטים מזהים. בהצגה ציינו אם שיחקתם מול מודל, אדם או הדמיה מתוסרטת.',
  } as L,
};

// The interactive canvas: twelve stages, each with options, a question and a free decision field.
export const canvas = {
  title: { en: 'Build with AI. Play with or against AI.', he: 'לבנות עם AI. לשחק עם AI או נגדו.' } as L,
  intro: {
    en: 'Invent a game in which a human and an AI meet. Build it together with AI, but make the relationship itself the subject of play.',
    he: 'המציאו משחק שבו אדם ובינה מלאכותית נפגשים. בנו אותו יחד עם AI, אבל הפכו את היחסים עצמם לנושא המשחק.',
  } as L,
  design: { k: { en: 'Design relationship', he: 'יחסי תכנון' }, v: 'Human + AI → game', d: { en: 'AI as a critical collaborator, not a substitute for your decisions.', he: 'הבינה כשותפה ביקורתית, לא תחליף להחלטות שלכם.' } },
  play: { k: { en: 'Play relationship', he: 'יחסי משחק' }, v: 'Human ↔ AI', d: { en: 'Cooperate, compete, negotiate, or change roles.', he: 'לשתף פעולה, להתחרות, לנהל משא ומתן או להחליף תפקידים.' } },
  ui: {
    en: { name: 'Working title', namePh: 'Name your experiment', stage: 'Stage', add: '+ Add', addPh: 'Your own word or phrase', surprise: 'Surprise me', draw: 'Draw a constraint', notesPh: 'Your design decision…', critiqueSmall: 'Peer critique · before implementation', critiqueH: 'Does the relationship matter?', revision: 'What will you change after peer feedback?', revisionPh: 'One assumption to challenge, one change to test…', outSmall: 'Output · take your concept to an AI platform', outH: 'Your design brief', outNote: 'Start with a critical dialogue, and only then use the build prompt to prototype. This canvas is a planning tool: it does not run an AI opponent, and it saves only in this browser.', crit: 'Copy critique prompt', build: 'Copy build prompt', exp: 'Export concept (.txt)', reset: 'Reset canvas', resetQ: 'Clear this canvas? Export your work first if needed.', copied: 'Copied.', copyFail: 'Copy unavailable; select the text below.', exported: 'Concept exported.', explored: 'stages explored', checks: 'critique checks', untitled: 'Untitled', undecided: 'Not decided', selected: 'Selected', decision: 'Design decision', revisionLabel: 'Revision', critiqueHead: 'PEER CRITIQUE', briefHead: 'WITH / AGAINST · RELATIONAL GAME LAB', titleLabel: 'Title', back: 'Relational Game Lab' },
    he: { name: 'שם עבודה', namePh: 'תנו שם לניסוי', stage: 'שלב', add: '+ הוספה', addPh: 'מילה או ביטוי משלכם', surprise: 'תפתיעו אותי', draw: 'לשלוף אילוץ', notesPh: 'החלטת העיצוב שלכם…', critiqueSmall: 'ביקורת עמיתים · לפני מימוש', critiqueH: 'האם היחסים משנים?', revision: 'מה תשנו אחרי המשוב?', revisionPh: 'הנחה אחת לערער, שינוי אחד לבדוק…', outSmall: 'תוצר · לקחת את הקונספט לפלטפורמת AI', outH: 'תקציר העיצוב שלכם', outNote: 'מתחילים בשיחה ביקורתית, ורק אחר כך משתמשים בפרומפט הבנייה לאב־טיפוס. המכוון הוא כלי תכנון: הוא אינו מפעיל יריב AI, והוא שומר רק בדפדפן הזה.', crit: 'העתקת פרומפט ביקורת', build: 'העתקת פרומפט בנייה', exp: 'ייצוא הקונספט (.txt)', reset: 'איפוס', resetQ: 'לנקות את המכוון? כדאי לייצא קודם.', copied: 'הועתק.', copyFail: 'ההעתקה לא זמינה; סמנו את הטקסט שלמטה.', exported: 'הקונספט יוצא.', explored: 'שלבים נחקרו', checks: 'בדיקות ביקורת', untitled: 'ללא שם', undecided: 'לא הוחלט', selected: 'נבחר', decision: 'החלטת עיצוב', revisionLabel: 'שינוי', critiqueHead: 'ביקורת עמיתים', briefHead: 'WITH / AGAINST · מעבדת המשחק היחסי', titleLabel: 'שם', back: 'מעבדת המשחק היחסי' },
  },
  stages: {
    en: [
      ['Research question', 'What do we want to learn about humans, AI, or their relationship?', ['Trust', 'Agency', 'Creativity', 'Dependence', 'Empathy', 'Fairness', 'Identity', 'Understanding', 'Memory', 'Authorship', 'Power', 'Otherness'], 'Can a human and an AI…? What observable behaviour would help answer this?'],
      ['Relationship mode', 'Choose a starting relationship. Cooperation is as important as competition.', ['Cooperation', 'Co-creation', 'Competition', 'Negotiation', 'Mutual dependence', 'Teaching each other', 'Caregiving', 'Alliance against a shared challenge', 'Role reversal', 'Asymmetric partnership'], 'What does each party aim to achieve? Are those goals shared, divergent, or changing?'],
      ['Experience', 'Choose two feelings or qualities that may create productive tension.', ['Curiosity', 'Trust', 'Suspicion', 'Surprise', 'Intimacy', 'Frustration', 'Responsibility', 'Vulnerability', 'Playfulness', 'Uncertainty', 'Solidarity', 'Alienation'], 'What should the human experience? What observable AI behaviour could contribute to it?'],
      ['Core verbs', 'Choose actions that define the interaction rather than a genre.', ['Listen', 'Interpret', 'Negotiate', 'Protect', 'Challenge', 'Imitate', 'Cooperate', 'Teach', 'Refuse', 'Remember', 'Forget', 'Reveal', 'Adapt', 'Repair', 'Sacrifice', 'Invent'], 'What does each participant actually do?'],
      ['Asymmetry', 'Make differences and similarities between human and AI mechanically meaningful.', ['Embodiment', 'Speed', 'Memory', 'Context', 'Ambiguity', 'Perception', 'Access to information', 'Language', 'Uncertainty', 'Limited resources', 'Different goals', 'Different rules'], 'What can each participant do, know, or perceive that the other cannot? How will you verify these assumptions?'],
      ['Agency and rules', 'Invent a rule that shapes who can act, decide, change the rules, or resist.', ['Shared control', 'Veto power', 'Turn-taking', 'Hidden information', 'Negotiable rules', 'Changing goals', 'Permission', 'Independent initiative', 'Limited communication', 'Mutual consent'], 'Who controls the rules? Define a concrete rule and how AI actions are bounded.'],
      ['Tension or shared challenge', 'Design a meaningful decision, not necessarily a conflict.', ['Trust vs. verification', 'Efficiency vs. understanding', 'Autonomy vs. coordination', 'Fairness vs. advantage', 'Individual vs. shared success', 'Certainty vs. exploration', 'Consistency vs. adaptation'], 'What choice has consequences? What makes joint success difficult or interesting?'],
      ['Game loop', 'Describe one repeating cycle of action, response and change.', ['Observe', 'Propose', 'Choose', 'Respond', 'Negotiate', 'Update', 'Reflect', 'Try again'], 'In 10 seconds or one turn: human action → AI action → system change → feedback → next decision. How does the game begin and end?'],
      ['AI role and behaviour', 'Decide how the AI takes part in play, separately from how it helps build the game.', ['Partner', 'Opponent', 'Co-investigator', 'Teammate', 'Mediator', 'Learner', 'Rule-maker', 'Character', 'Unreliable narrator', 'Adaptive collaborator'], 'Specify inputs, outputs, goals, memory, limits and what happens when the AI makes a mistake. Actual model or transparent simulation?'],
      ['Creative constraint', 'Break a familiar convention. Draw a random constraint or invent one.', ['No score', 'No single winner', 'Neither player sees the whole world', 'Silence is a move', 'Both must agree to finish', 'Failure unlocks an ability', 'Roles switch', 'The AI may decline a move', 'A shared resource must be protected', 'No direct communication'], 'How does the constraint make the relationship more meaningful?'],
      ['Evidence and reflection', 'Treat play as an experiment without claiming access to the AI’s inner experience.', ['Trust changes', 'Coordination improves', 'Misunderstanding', 'Unexpected strategy', 'Repair after failure', 'Human changes behaviour', 'AI output changes', 'Shared discovery', 'Perceived agency'], 'What will you record (moves, choices, dialogue, ratings)? What observation would challenge your hypothesis? Compare with a scripted agent or another rule if useful.'],
      ['Digital–physical extension', 'Imagine a later version where embodiment changes the relationship, not just the controller.', ['Touch', 'Distance', 'Movement', 'Voice', 'Silence', 'Light', 'Shared space', 'Physical memory', 'Presence', 'Timing', 'Tangible resources'], 'What becomes possible when the AI or the game gets a physical presence? What should stay digital?'],
    ],
    he: [
      ['שאלת מחקר', 'מה אנחנו רוצים ללמוד על בני אדם, על בינה מלאכותית או על היחסים ביניהם?', ['אמון', 'סוכנות', 'יצירתיות', 'תלות', 'אמפתיה', 'הוגנות', 'זהות', 'הבנה', 'זיכרון', 'מחברות', 'כוח', 'אחרות'], 'האם אדם ובינה מלאכותית יכולים…? איזו התנהגות שאפשר לראות תעזור לענות על כך?'],
      ['צורת היחסים', 'בחרו יחסים להתחלה. שיתוף פעולה חשוב לא פחות מתחרות.', ['שיתוף פעולה', 'יצירה משותפת', 'תחרות', 'משא ומתן', 'תלות הדדית', 'ללמד זה את זה', 'טיפול', 'ברית מול אתגר משותף', 'היפוך תפקידים', 'שותפות א־סימטרית'], 'מה כל צד שואף להשיג? האם המטרות משותפות, שונות או משתנות?'],
      ['חוויה', 'בחרו שני רגשות או איכויות שעשויים ליצור מתח פורה.', ['סקרנות', 'אמון', 'חשד', 'הפתעה', 'אינטימיות', 'תסכול', 'אחריות', 'פגיעות', 'שובבות', 'אי־ודאות', 'סולידריות', 'ניכור'], 'מה האדם אמור לחוות? איזו התנהגות גלויה של הבינה יכולה לתרום לכך?'],
      ['פעלי ליבה', 'בחרו פעולות שמגדירות את האינטראקציה, לא ז׳אנר.', ['להקשיב', 'לפרש', 'לנהל משא ומתן', 'להגן', 'לאתגר', 'לחקות', 'לשתף פעולה', 'ללמד', 'לסרב', 'לזכור', 'לשכוח', 'לחשוף', 'להסתגל', 'לתקן', 'להקריב', 'להמציא'], 'מה כל משתתף עושה בפועל?'],
      ['א־סימטריה', 'הפכו את ההבדלים והדמיון בין אדם לבינה למשמעותיים במכניקה.', ['גוף', 'מהירות', 'זיכרון', 'הקשר', 'עמימות', 'תפיסה', 'גישה למידע', 'שפה', 'אי־ודאות', 'משאבים מוגבלים', 'מטרות שונות', 'כללים שונים'], 'מה כל משתתף יכול לעשות, לדעת או לתפוס שהאחר לא? איך תאמתו את ההנחות האלה?'],
      ['סוכנות וכללים', 'המציאו כלל שקובע מי יכול לפעול, להחליט, לשנות את הכללים או להתנגד.', ['שליטה משותפת', 'זכות וטו', 'תורות', 'מידע מוסתר', 'כללים פתוחים למשא ומתן', 'מטרות משתנות', 'רשות', 'יוזמה עצמאית', 'תקשורת מוגבלת', 'הסכמה הדדית'], 'מי שולט בכללים? הגדירו כלל קונקרטי ואת הגבולות של פעולות הבינה.'],
      ['מתח או אתגר משותף', 'עצבו החלטה משמעותית, לא בהכרח קונפליקט.', ['אמון מול אימות', 'יעילות מול הבנה', 'אוטונומיה מול תיאום', 'הוגנות מול יתרון', 'הצלחה אישית מול משותפת', 'ודאות מול חקירה', 'עקביות מול הסתגלות'], 'לאיזו בחירה יש השלכות? מה הופך הצלחה משותפת לקשה או למעניינת?'],
      ['לולאת המשחק', 'תארו מחזור חוזר אחד של פעולה, תגובה ושינוי.', ['להתבונן', 'להציע', 'לבחור', 'להגיב', 'לנהל משא ומתן', 'לעדכן', 'להרהר', 'לנסות שוב'], 'בעשר שניות או בתור אחד: פעולה אנושית ← פעולת הבינה ← שינוי במערכת ← משוב ← ההחלטה הבאה. איך המשחק מתחיל ואיך הוא נגמר?'],
      ['תפקיד הבינה והתנהגותה', 'החליטו איך הבינה משתתפת במשחק, בנפרד מהאופן שבו היא עוזרת לבנות אותו.', ['שותפה', 'יריבה', 'חוקרת שותפה', 'חברת צוות', 'מתווכת', 'לומדת', 'קובעת כללים', 'דמות', 'מספרת לא אמינה', 'משתפת פעולה מסתגלת'], 'הגדירו קלט, פלט, מטרות, זיכרון, מגבלות ומה קורה כשהבינה טועה. מודל אמיתי או הדמיה גלויה?'],
      ['אילוץ יצירתי', 'שברו מוסכמה מוכרת. שלפו אילוץ אקראי או המציאו אחד.', ['בלי ניקוד', 'בלי מנצח יחיד', 'אף שחקן לא רואה את כל העולם', 'שתיקה היא מהלך', 'שניהם צריכים להסכים לסיים', 'כישלון פותח יכולת', 'התפקידים מתחלפים', 'הבינה רשאית לסרב למהלך', 'משאב משותף שצריך להגן עליו', 'בלי תקשורת ישירה'], 'איך האילוץ הופך את היחסים למשמעותיים יותר?'],
      ['ראיות ורפלקציה', 'התייחסו למשחק כאל ניסוי, בלי לטעון לגישה לחוויה הפנימית של הבינה.', ['האמון משתנה', 'התיאום משתפר', 'אי־הבנה', 'אסטרטגיה לא צפויה', 'תיקון אחרי כישלון', 'האדם משנה התנהגות', 'הפלט של הבינה משתנה', 'גילוי משותף', 'סוכנות נתפסת'], 'מה תתעדו (מהלכים, בחירות, דיאלוג, דירוגים)? איזו תצפית תערער את ההשערה? אם זה עוזר, השוו לסוכן מתוסרט או לכלל אחר.'],
      ['הרחבה דיגיטלית־פיזית', 'דמיינו גרסה מאוחרת שבה הגוף משנה את היחסים, לא רק את השלט.', ['מגע', 'מרחק', 'תנועה', 'קול', 'שתיקה', 'אור', 'מרחב משותף', 'זיכרון פיזי', 'נוכחות', 'תזמון', 'משאבים מוחשיים'], 'מה נעשה אפשרי כשלבינה או למשחק יש נוכחות פיזית? מה צריך להישאר דיגיטלי?'],
    ],
  },
};
