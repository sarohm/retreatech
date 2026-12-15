// AI Arcade: a concept for a physical-digital arcade where people play against AI opponents
// on fair terms. Shown at /lab/ai-arcade/. Source: the AI Arcade concept document (Hebrew).
type L = { en: string; he: string };

export const arcade = {
  tag: { en: 'Can you beat AI?', he: 'Can you beat AI?' } as L,
  title: { en: 'A person against a machine, on one court', he: 'אדם מול מכונה במגרש אחד' } as L,
  scene: {
    en: 'Four big buttons light up. The screen says the machine has already chosen a colour. Your hand moves towards blue, and then the opponent remarks, calmly:',
    he: 'ארבעה כפתורים גדולים נדלקים. על המסך מופיעה הודעה שהמכונה כבר בחרה צבע. היד מתקרבת לכחול, ואז היריב מעיר בקול רגוע:',
  } as L,
  quote: { en: '“I noticed that after you lose, you always go for blue.”', he: '״שמתי לב שאחרי הפסד אתה תמיד הולך על הכחול.״' } as L,
  after: {
    en: 'Switch colour? Maybe that is exactly what it wants. This is the moment the game begins.',
    he: 'האם להחליף צבע? אולי זה בדיוק מה שהוא רוצה. ברגע הזה מתחיל המשחק.',
  } as L,
  idea: {
    en: 'AI Arcade is a compound of physical and digital games where every opponent has a personality, a memory and limits. Players can study the opponent, mislead it and beat it. Even the people waiting in line can watch the decisive move and argue about what should have been done.',
    he: 'הרעיון של AI Arcade הוא מתחם משחקים פיזיים ודיגיטליים שבו לכל יריב יש אישיות, זיכרון ומגבלות. השחקנים יכולים ללמוד את היריב, להטעות אותו ולנצח. גם מי שעומד בתור יכול לראות את המהלך המכריע ולהתווכח על מה היה כדאי לעשות.',
  } as L,
  status: {
    en: 'A concept in development, and a first answer to the open challenge of fair play against an AI.',
    he: 'קונספט בפיתוח, ותשובה ראשונה לאתגר הפתוח של משחק הוגן מול בינה מלאכותית.',
  } as L,

  principlesTitle: { en: 'Five principles of fair competition', he: 'חמישה עקרונות לתחרות הוגנת' } as L,
  principles: [
    { t: { en: 'Commit first', he: 'התחייבות מראש' },
      d: { en: 'The machine locks its choice before the human acts. The screen shows when the choice was locked and reveals it at the end of the turn.', he: 'המכונה נועלת את הבחירה לפני הפעולה האנושית. המסך מציג מתי הבחירה ננעלה וחושף אותה בסוף התור.' } },
    { t: { en: 'Partial information', he: 'מידע חלקי' },
      d: { en: 'Define what each side can see. In a card game, for example, the opponent gets only what a player sitting across the table could see.', he: 'מגדירים מה כל צד יכול לראות. במשחק קלפים, למשל, היריב מקבל רק את המידע שגלוי לשחקן שיושב מולו.' } },
    { t: { en: 'An action budget', he: 'תקציב פעולות' },
      d: { en: 'Limit time, speed, accuracy or the number of moves. The limits are visible and stay fixed for the whole game.', he: 'מגבילים זמן, מהירות, דיוק או מספר מהלכים. המגבלות גלויות ונשארות קבועות לאורך המשחק.' } },
    { t: { en: 'Complementary abilities', he: 'יכולות משלימות' },
      d: { en: 'The human can improvise, move and change tactics. The machine can remember sequences and spot habits. Each side needs a real way to win.', he: 'האדם יכול לאלתר, לנוע ולשנות טקטיקה. המכונה יכולה לזכור רצפים ולזהות הרגלים. לכל צד צריכה להיות דרך ממשית לנצח.' } },
    { t: { en: 'An outside verdict', he: 'הכרעה חיצונית' },
      d: { en: 'A visible score, a physical measurement or an anonymous vote decides who won. That way the machine can play to win without having to lose on purpose in secret.', he: 'ניקוד גלוי, מדידה פיזית או הצבעה אנונימית קובעים מי ניצח. כך אפשר לתת למכונה לשחק כדי לנצח בלי שתצטרך לוותר בסתר.' } },
  ],

  gamesTitle: { en: 'Ten games of prediction and deception', he: 'עשרה משחקים של חיזוי והטעיה' } as L,
  games: [
    { code: 'BE UNPREDICTABLE', t: { en: 'Surprise the machine', he: 'תפתיעו את המכונה' },
      d: { en: 'Each turn the AI secretly guesses which of four buttons you will press. After you press, it reveals its guess and now and then remarks on a habit it has spotted. Start with three points to the machine for a hit and one to the human for a miss: against a uniformly random choice, both sides then expect the same score.', he: 'בכל תור ה־AI מנחש בסתר על איזה מארבעה כפתורים תלחצו. אחרי הלחיצה הוא חושף את הניחוש ומדי פעם מעיר על הרגל שזיהה. אפשר להתחיל עם שלוש נקודות למכונה על פגיעה ונקודה לאדם על החטאה. כך, מול בחירה אקראית אחידה, לשני הצדדים אותה תוחלת ניקוד.' } },
    { code: 'FOOL ME', t: { en: 'An elephant from a banana and two sponges', he: 'פיל מבננה ושני ספוגים' },
      d: { en: 'You have 45 seconds, a camera and a table full of objects. The task: make the machine see an elephant using a banana, two sponges and a plastic cup. The screen shows what it recognises in real time; to win, the recognition has to hold for two seconds in a row. The audience watches a small nudge of the cup turn it into an ear.', he: 'יש לכם 45 שניות, מצלמה ושולחן מלא חפצים. המשימה היא לגרום למכונה לזהות פיל בעזרת בננה, שני ספוגים וכוס פלסטיק. המסך מציג מה היא מזהה בזמן אמת. כדי לנצח צריך שהזיהוי יחזיק שתי שניות רצופות. הקהל רואה איך הזזה קטנה של הכוס הופכת אותה לאוזן.' } },
    { code: 'HUMAN VS MACHINE', t: { en: 'A duel on one table', he: 'דו־קרב על שולחן אחד' },
      d: { en: 'Real pucks and projected pucks share a court, seen from above. Each turn you pick a direction and a force to take ground, block a lane or sink a pocket. In a first version, measure where the physical puck stopped and use that position to block the next digital move. Both sides get the same number of tries.', he: 'דסקיות אמיתיות ודסקיות מוקרנות חולקות מגרש במבט מלמעלה. בכל תור בוחרים כיוון ועוצמה כדי לכבוש שטח, לחסום מעבר או לקלוע לכיס. בגרסה ראשונה אפשר למדוד היכן נעצרה הדסקית הפיזית ולהשתמש במיקום לחסימת המהלך הדיגיטלי הבא. לשני הצדדים אותו מספר ניסיונות.' } },
    { code: 'POKER FACE', t: { en: 'Who is lying to whom', he: 'מי משקר למי' },
      d: { en: 'A player draws a secret card and announces what is on it. The opponent may ask three questions through the microphone and then decide whether to believe it. The card is revealed and the roles switch. In every pair of rounds each side gets a chance to bluff and a chance to catch a bluff.', he: 'שחקן מקבל קלף סודי ומכריז מה מופיע עליו. היריב רשאי לשאול שלוש שאלות דרך המיקרופון ואז להחליט אם להאמין לו. חושפים את הקלף ומחליפים תפקידים. בכל זוג סיבובים כל צד מקבל הזדמנות לבלף והזדמנות לחשוף בלוף.' } },
    { code: 'OUTSMART MY BODY', t: { en: 'Rock, paper, scissors with your whole body', he: 'אבן נייר ומספריים עם כל הגוף' },
      d: { en: 'On a lit floor the machine secretly marks the tiles it predicts you will pick. Once the prediction is locked you jump onto a tile and the colours are revealed. Landing outside the prediction wins you a point. The number of tiles the machine may mark is fixed and shown in advance.', he: 'על רצפה מוארת המכונה מסמנת בסתר משבצות שהיא צופה שתבחרו. אחרי נעילת התחזית קופצים למשבצת והצבעים נחשפים. נחיתה מחוץ לתחזית מזכה אתכם בנקודה. מספר המשבצות שהמכונה רשאית לסמן קבוע וגלוי מראש.' } },
    { code: 'THE HEIST', t: { en: 'Steal the diamond', he: 'לגנוב את היהלום' },
      d: { en: 'A diamond sits in the middle of the room. A virtual guard can switch on only some of the cameras, light zones and projected traps at any moment. One player draws its attention while another moves in. The guard answers out loud and changes strategy. The team wins if it gets out with the diamond before time runs out.', he: 'במרכז החדר מונח יהלום. שומר וירטואלי יכול להפעיל בכל רגע רק חלק ממצלמות המשחק, מאזורי האור ומהמלכודות המוקרנות. שחקן אחד מושך את תשומת ליבו בזמן שאחר מתקרב ליהלום. השומר מגיב בקול ומשנה אסטרטגיה. הקבוצה מנצחת אם היא חוזרת עם היהלום לפני תום הזמן.' } },
    { code: 'BUILD BATTLE', t: { en: 'A building battle', he: 'קרב בנייה' },
      d: { en: 'Both sides get identical brick sets, one physical and one digital. A depth camera scans the human build. Compete on the tallest tower, the strongest bridge or the closest match to a given shadow. To compare stability, both builds are tested in the same simulation with the same move budget.', he: 'שני הצדדים מקבלים ערכות זהות של לבנים, אחת פיזית ואחת דיגיטלית. מצלמת עומק סורקת את המבנה האנושי. אפשר להתחרות על המגדל הגבוה ביותר, על חוזק של גשר או על התאמה לצל נתון. כדי להשוות יציבות, בודקים את שתי הבניות באותה הדמיה ובאותו תקציב מהלכים.' } },
    { code: 'THE HUMAN TEST', t: { en: 'The audience decides', he: 'הקהל בוחר' },
      d: { en: 'Both contestants draw love in five lines, invent a new use for a toothbrush, caption a picture or make a face out of objects. The results are shown in the same format, in random order. Only after the audience votes for its favourite is it revealed who made what.', he: 'שני המתחרים מציירים אהבה בחמישה קווים, ממציאים שימוש חדש למברשת שיניים, נותנים כותרת מצחיקה לתמונה או יוצרים פרצוף מחפצים. התוצרים מוצגים באותו פורמט ובסדר אקראי. רק אחרי שהקהל מצביע לתוצר האהוב עליו מגלים מי יצר כל אחד מהם.' } },
    { code: 'AI GOALKEEPER', t: { en: 'The keeper who studies the kicker', he: 'השוער שלומד את הבועט' },
      d: { en: 'A life-size projected keeper stands in front of a real goal. It learns kicking patterns and body language, but must commit to a direction before the ball is struck. The replay shows when it committed and whether the feint worked. The same idea works for hockey and other shooting games.', he: 'מול שער אמיתי עומד שוער מוקרן בגודל טבעי. הוא לומד את דפוסי הבעיטה ואת שפת הגוף, אבל חייב לבחור כיוון לפני המגע בכדור. בהילוך החוזר רואים מתי התחייב לזינוק והאם ההטעיה עבדה. אפשר להתאים את העיקרון גם להוקי ולמשחקי קליעה.' } },
    { code: 'YOU VS YOU', t: { en: 'Play against yourself', he: 'לשחק נגד עצמך' },
      d: { en: 'For two minutes the system records your decisions, habits and mistakes in a physical game. Then you face a digital double that tries to copy the style it observed. Will you spot your own habit in time to exploit it? With consent, the double can be kept so friends can play against it after you leave.', he: 'במשך שתי דקות המערכת מתעדת החלטות, הרגלים וטעויות במשחק פיזי. אחר כך מתמודדים מול כפיל דיגיטלי שמנסה לחקות את הסגנון שנצפה. האם תזהו את ההרגל שלכם בזמן כדי לנצל אותו? בהסכמה אפשר לשמור את הכפיל ולאפשר לחברים להתחרות בו גם כשתלכו.' } },
  ],

  boardTitle: { en: 'One compound, one score', he: 'מתחם שלם עם תוצאה אחת' } as L,
  boardText: {
    en: 'At the entrance, a wall shows the running balance of the day. Every game that is decided adds one win to the shared board, so a single penalty kick can close a gap opened by players at the other end of the hall. In this example, six machine wins in a row would flip the result.',
    he: 'בכניסה למתחם רואים על הקיר את המאזן המצטבר של היום. כל משחק שהוכרע מוסיף ניצחון אחד ללוח המשותף, כך שגם פנדל בודד יכול לסגור פער שפתחו שחקנים בצד השני של האולם. בדוגמה הזאת מספיקים שישה ניצחונות רצופים של המכונות כדי להפוך את התוצאה.',
  } as L,
  board: { humans: '1,284', ai: '1,279' },

  opponentsTitle: { en: 'Six opponents you can meet', he: 'שישה יריבים שאפשר לפגוש במתחם' } as L,
  opponents: [
    { n: 'The Oracle', d: { en: 'Arrogant, and sure it knows which colour you will pick.', he: 'האורקל השחצן משוכנע שהוא יודע באיזה צבע תבחרו.' } },
    { n: 'The Eye', d: { en: 'Sure it recognises every object, until the sponge elephant shows up.', he: 'העין בטוחה שהיא מזהה כל חפץ, עד שמופיע הפיל מהספוגים.' } },
    { n: 'The Trickster', d: { en: 'Charismatic, and trying to sell you a story about the card in its hand.', he: 'התכסיסן הכריזמטי מנסה למכור לכם סיפור על הקלף שבידו.' } },
    { n: 'The Architect', d: { en: 'Meticulous, and daring you to build taller and more precisely.', he: 'האדריכל הקפדן מאתגר אתכם לבנות גבוה ומדויק יותר.' } },
    { n: 'The Shadow', d: { en: 'Copies even the mistake you keep making.', he: 'הצל מחקה אפילו את הטעות שאתם עושים שוב ושוב.' } },
    { n: 'The Beast', d: { en: 'A competitive athlete, sure it has already cracked your kick.', he: 'הספורטאי התחרותי בטוח שכבר פיצח את הבעיטה שלכם.' } },
  ],
  certificate: {
    en: 'On the way out, every player gets a Human Superpowers certificate with personal records, like the longest streak of feints or the fastest time to crack a recognition task.',
    he: 'ביציאה מקבלים תעודת Human Superpowers עם הישגים אישיים, כמו רצף ההטעיות הארוך ביותר או הזמן הקצר ביותר לפיצוח משימת זיהוי.',
  } as L,

  protoTitle: { en: 'Three prototypes to start with', he: 'שלושה אבות טיפוס להתחלה' } as L,
  protos: [
    { n: 'Be Unpredictable', d: { en: 'Four buttons and a screen are enough to test whether players understand the scoring and ask for a rematch after losing.', he: 'ארבעה כפתורים ומסך מספיקים כדי לבדוק אם השחקנים מבינים את הניקוד ומבקשים משחק חוזר אחרי הפסד.' } },
    { n: 'Fool Me', d: { en: 'A camera and everyday objects let us test whether the spectators start suggesting solutions and want a go themselves.', he: 'מצלמה וחפצים יומיומיים מאפשרים לבדוק אם גם הצופים מתחילים להציע פתרונות ורוצים לנסות בעצמם.' } },
    { n: 'You vs You', d: { en: 'Test whether players recognise a personal habit in their double, and can explain how they changed strategy to beat it.', he: 'בודקים אם השחקנים מזהים בכפיל הרגל אישי ויכולים להסביר איך שינו את האסטרטגיה כדי לנצח אותו.' } },
  ],
  links: {
    challenge: { en: 'The open challenge: fair play against an AI', he: 'האתגר הפתוח: משחק הוגן מול בינה מלאכותית' } as L,
    gamelab: { en: 'Design one yourself: the Relational Game Lab', he: 'לתכנן משחק כזה בעצמכם: מעבדת המשחק היחסי' } as L,
  },
};
