// Winnicott's Squiggle Game, a precedent for drawing one line at a time. Used on the OneLiner and drawing pages.
// Sources: D. W. Winnicott, "The Squiggle Game" (1968); Therapeutic Consultations in Child Psychiatry (1971).
type L = { en: string; he: string };
export const squiggle = {
  h: { en: 'A line before us: the Squiggle Game', he: 'קו שהיה לפנינו: משחק השרבוט' } as L,
  p: {
    en: ['The paediatrician and psychoanalyst Donald Winnicott drew with children in their first meeting. He made a free line with no plan, and the child turned it into something. Then the child made a line, and he turned it into something.', 'He described therapy as a place where two areas of playing overlap. That is very close to what we call the Third Space: the drawing belongs to neither side alone.', 'We borrow the game, not the therapy. Nobody here is interpreted or diagnosed.'],
    he: ['דונלד ויניקוט, רופא ילדים ופסיכואנליטיקאי, צייר עם ילדים בפגישה הראשונה. הוא שרטט קו חופשי, בלי תוכנית, והילד הפך אותו למשהו. אחר כך הילד שרטט קו, וויניקוט הפך אותו למשהו.', 'הוא תיאר את הטיפול כמקום שבו שני מרחבי משחק חופפים. זה קרוב מאוד למה שאנחנו קוראים לו המרחב השלישי: הציור לא שייך רק לאחד הצדדים.', 'אנחנו לוקחים מכאן את המשחק, לא את הטיפול. אף אחד כאן לא מפורש ולא מאובחן.'],
  },
  source: { en: 'D. W. Winnicott, “The Squiggle Game” (1968) · Therapeutic Consultations in Child Psychiatry (1971)', he: '\u2066D. W. Winnicott, “The Squiggle Game” (1968) · Therapeutic Consultations in Child Psychiatry (1971)\u2069' } as L,
  // The Squiggle mode in OneLiner. The drawing is from a test run, not a session with a participant.
  mode: {
    gamesH: { en: 'Two games', he: 'שני משחקים' } as L,
    games: [
      { href: '#sessions', h: { en: 'Line by line', he: 'קו אחרי קו' } as L, p: { en: 'One line each, on one shared drawing. Nobody decides alone where it goes.', he: 'קו אחד בכל תור, על ציור משותף אחד. אף צד לא מחליט לבד לאן הוא הולך.' } as L, more: { en: 'See the sessions', he: 'למפגשים' } as L },
      { href: '#squiggle', h: { en: 'Squiggle', he: 'שרבוט' } as L, p: { en: 'One side leaves a free line. The other turns it into something and names it. Then they swap.', he: 'צד אחד משאיר קו חופשי. השני הופך אותו למשהו ונותן לו שם. ואז מתחלפים.' } as L, more: { en: 'See how it works', he: 'איך זה עובד' } as L },
    ],
    h: { en: 'Now also a game in OneLiner', he: 'עכשיו גם משחק ב־OneLiner' } as L,
    p: { en: 'You draw a line with no plan. Claude builds a whole ink drawing around it, names it, and leaves you a line of its own. Now it is your turn: as many lines as you need, and a name.', he: 'מציירים קו בלי תוכנית. Claude בונה סביבו ציור דיו שלם, נותן לו שם ומשאיר קו משלו. עכשיו תורכם: כמה קווים שצריך, ושם.' } as L,
    before: { en: 'The line', he: 'הקו' } as L,
    after: { en: 'What Claude made of it: “a sea lion doing sunrise yoga”', he: 'מה ש־Claude עשה ממנו: “אריה ים עושה יוגה בזריחה”' } as L,
    note: { en: 'From a test run. The blue line stayed exactly as it was drawn.', he: 'מתוך הרצת בדיקה. הקו הכחול נשאר בדיוק כפי שצויר.' } as L,
  },
  tryH: { en: 'An exercise: the squiggle', he: 'תרגיל: השרבוט' } as L,
  tryP: {
    en: ['Look at the line she opened with. What could it become? Turn it into something with one line of your own.', 'Now leave her a line with no plan, and see where she takes it.', 'After a few turns, stop and give the drawing a name. She does not know what it became. You do.', 'With a friend and a sheet of paper it works too. What is different when the other side also sees a duck?'],
    he: ['הסתכלו על הקו שהיא פתחה בו. למה הוא יכול להפוך? הפכו אותו למשהו בקו אחד משלכם.', 'עכשיו השאירו לה קו בלי תוכנית, וראו לאן היא לוקחת אותו.', 'אחרי כמה תורות עצרו ותנו לציור שם. היא לא יודעת למה הוא הפך. אתם כן.', 'זה עובד גם עם חבר ודף נייר. מה משתנה כשגם הצד השני רואה ברווז?'],
  },
  tryFrom: { en: 'After the Squiggle Game of Donald Winnicott', he: 'בהשראת משחק השרבוט של דונלד ויניקוט' } as L,
  tryLink: { en: 'Try it with your entity', he: 'לנסות עם הישות שלכם' } as L,
  more: { en: 'More about it', he: 'עוד על המשחק' } as L,
};
