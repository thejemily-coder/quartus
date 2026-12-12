// S5E04 twelve — "Twelve" — Thu Jun 24, 2010. 8:41 AM EDT, the site (a text); then 6:00 – 8:30 PM, the Kincaid kitchen and den. Group D. Cap 1,900.
// Reid, verbatim, 8:41 AM: "standing in line for the future bro. u getting one?" + a photo (Michigan Avenue storefront, a line, his father's assistant,
// unnamed, leaving it). m9 s5e04m9_line (calls | christmas | rebar) -> s5ReidLineText. Thread "(847) 555-0142" (Reid's number is unsaved in Wes's phone).
// Teddy is twelve (born Jun 24, 1998; first statement of his age this season). Supper his order. "California Gurls" twice over Nora's objection.
// Isner d. Mahut, 70-68 in the fifth, over three days (M: only the final-set score printed). m10 s5e04m10_card (box | pending | iou).
// Connor telephones from Columbus. The red hat: Teddy wants it; not given. E3 READ (§1.5 #18, s5RedHat) in ONE if-chain; canon = his (he paid the vendor ten dollars).
// Slide four ***PART FOUR: PRECEDENT*** with the yardstick. E3 READ (§1.5 #17, s5e3Slide): first bullet, ONE if-chain;
//   canon = rule (Mon Jun 7: "Responsibility's proven. Cost is still a problem." Wes signed it; Teddy: "Part two goes back to committee.").
// Exhibit: Wes's laptop, Reid Halloran tagged in a photo from the line, the new phone held up. Teddy, verbatim: "A grown man in Winnetka got one
// *the day I turned twelve.*" c3 s5e04c3_lobby (side | abstain | parents) -> s5e4Lobby; he loses on all three.
// The ruling, one sentence each: thirteen or high school, whichever the calendar reaches first; not before. LEDGER RECONCILE: S5E01 Jim said
// "Whichever's later." Teddy (the keeper of the record) catches the change; Jim: "Hm."; Ellen: one slide then, four now. The amendment is the
// precedent's only win; the motion (a phone now) loses. Fridge, orange, by bedtime: ***13 = 365 DAYS.*** (tag: 354 on Jul 5).
// Pacers draft Paul George (Fresno State) at ten (V). Teddy's "That's not a real school." (Jun 5, of IU: no mascot) is quoted knowingly and
// turned: Fresno State has a bulldog, so it IS a real school. ("Unlike some.")
// SPENT, not reused: "WES IS EXPENSIVE"; "TODAY IN CALIFORNIA"; "That's not a real school." as new.
// NEVER: a phone for Teddy; Nora's crush; Hannah's name; a white iPhone 4; Caroline named or alluded to by any Kincaid.
// Flags: s5TeddyTwelve, s5TeddyCountdown, s5TeddySlide4 (E3 convention: s5TeddySlide3; the numeric s5TeddySlide is not re-set), s5ReidLineText, s5e4Lobby.
PART('twelve', {
  title: "Twelve",
  location: "Noblesville · the clinic site; then Carmel",
  time: 'Thu Jun 24, 2010 · 8:41 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone went in his shirt pocket at 8:41, against a slab already warm enough to cook on. He finished the tie he was on before he looked. It was the number with no name on it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
      { from: 'reid', text: "[photo: a glass storefront on Michigan Avenue, a line around the corner, and at the front of it a man in a suit walking out of the frame with a folding chair under his arm]", time: 'Thu 8:41 AM' },
      { from: 'reid', text: "standing in line for the future bro. u getting one?", time: 'Thu 8:41 AM' }
    ] },
    { t: 'p', text: "The man with the folding chair did not look like a man who had ever stood in a line on his own account. He looked like a man who had stood in this one since five so that somebody else would not have to, and was now going back to an office. Reid was presumably the next one in. You could not see him. You could feel him, grinning, from four hours away." },
    { t: 'choice', id: 's5e04m9_line', style: 'phone', app: 'sms', thread: '(847) 555-0142', time: 'Thu 8:44 AM', prompt: "*u getting one?*", options: [
      { tag: 'Still works', text: "no. mine still makes calls.", sms: "no. mine still makes calls.", time: 'Thu 8:44 AM',
        fx: { flag: { s5ReidLineText: 'calls' }, log: "Thu Jun 24. Reid texted from the iPhone line. I told him mine still makes calls." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: 'reid', text: "haha ok grandpa. respect", time: 'Thu 8:46 AM' }
          ] }
        ] },
      { tag: 'Christmas', text: "ask me at christmas.", sms: "ask me at christmas.", time: 'Thu 8:44 AM',
        fx: { flag: { s5ReidLineText: 'christmas' }, log: "Thu Jun 24. Reid texted from the iPhone line. I told him to ask me at Christmas." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: 'reid', text: "christmas!! thats 6 months. u will crack by labor day i guarantee it", time: 'Thu 8:46 AM' }
          ] }
        ] },
      { tag: 'Rebar', text: "Send him a picture of the column cage instead.", sms: "[photo: a column cage of rebar on a slab, wire ties at every crossing, a work glove on top for scale]", time: 'Thu 8:44 AM',
        fx: { flag: { s5ReidLineText: 'rebar' }, log: "Thu Jun 24. Reid texted from the iPhone line. I sent him a picture of rebar." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: 'reid', text: "is that a building or a jail. lol. respect the grind", time: 'Thu 8:47 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He put the phone back in his pocket and tied the next one. Somewhere on Michigan Avenue the future was being handed over a counter. In Noblesville it was eighty-four degrees at a quarter to nine, and the steel did not care." },
    { t: 'card', kind: 'time', text: "6:00 PM · CARMEL" },
    { t: 'p', text: "Teddy was twelve." },
    { t: 'p', text: "He had been twelve since he woke up, and had informed everybody he met, including the mailman and a Henderson. Supper was his order, submitted in writing a week ago: sloppy joes, corn, and a cake in the shape of home plate, which was a pentagon, which he had pointed out to their mother was geometry. The music was his order too. Katy Perry, twice, on the kitchen radio, back to back. Nora entered an objection. Teddy overruled it. It was his birthday, and he was, for one day a year, the court." },
    { t: 'p', text: "He had the Wimbledon box score copied out by hand on a sheet of notebook paper, folded into his shirt pocket. The men’s match that had started on Tuesday had ended this morning. The fifth set had finished seventy games to sixty-eight. “Seventy,” Teddy said, to the table at large, the way other people said a prayer. “It took three days. It’s the best box score I have ever seen. It’s the best box score anybody’s ever seen.”" },
    { t: 'p', text: "“Hm,” said their father, who had heard the end of it on the radio in the car and appeared to agree." },
    { t: 'p', text: "Teddy made a mark on his forearm with the pen from the box score." },
    { t: 'p', text: "There were cards beside his plate. Wes’s was on top, because Wes had written it on the tailgate at lunch with Garland reading over his shoulder." },
    { t: 'choice', id: 's5e04m10_card', style: 'action', prompt: "*What he had written inside.*", options: [
      { tag: 'Box score', text: "A box score.",
        fx: { flag: { s5e4Card: 'box' }, log: "Thu Jun 24. Teddy's twelfth. In his card I wrote him a box score." },
        blocks: [
          { t: 'p', text: "A box score, ruled with the edge of a level: ***KINCAID, T. — AGE 12. AB 1, H 1. SEASON: PENDING.*** Teddy read it twice, the second time with his lips moving, and filed it in the back of his clipboard with the important ones." }
        ] },
      { tag: 'Results pending', text: "“12. Results pending.”",
        fx: { flag: { s5e4Card: 'pending' }, log: "Thu Jun 24. Teddy's twelfth. In his card I wrote: 12. Results pending." },
        blocks: [
          { t: 'p', text: "Inside, in block capitals: ***12. RESULTS PENDING.*** Teddy looked at it, and at Wes, with the gravity of a man whose intellectual property had been taken without asking." },
          { t: 'p', text: "“That’s mine,” he said. “That’s on the board.”" },
          { t: 'p', text: "“It’s a good line.”" },
          { t: 'p', text: "Teddy considered this. “You can use it,” he decided. “Under license.”" }
        ] },
      { tag: 'IOU', text: "An IOU: one ride, anywhere.",
        fx: { flag: { s5e4Card: 'iou' }, log: "Thu Jun 24. Teddy's twelfth. In his card I wrote him an IOU for one ride, anywhere." },
        blocks: [
          { t: 'p', text: "***IOU: ONE RIDE. ANYWHERE. — W.K.*** Teddy read it, turned it over, and wrote on the back of it with the box-score pen, without a pause, ***GREAT AMERICAN BALL PARK (REDS).***" },
          { t: 'p', text: "“That’s Ohio,” Wes said." },
          { t: 'p', text: "“It says anywhere.” Teddy slid the card into his shirt pocket behind the box score and buttoned the pocket. “It’s in writing.”" }
        ] }
    ] },
    { t: 'p', text: "Connor called at seven from Columbus, and their mother put him on speaker in the middle of the table among the plates. “Twelve, Ted,” Connor said, from somewhere with a television on. “That’s the year I got tall. Watch the doorframes. They don’t warn you.” There was a pause, and a distant thump, and Connor said, “Sorry,” to something in Columbus, and Teddy laughed so hard he had to put his fork down." },
    { t: 'p', text: "After cake Teddy went out to the mudroom and came back and stood in the kitchen door, and did not say anything, which was how you knew he was about to. He was looking at the hook by the back door. On the hook was a red hat with an Indian head on the front, where it had hung since Wes came home from Chicago." },
    { t: 'p', text: "“That hat,” said Teddy. “It would look good on a twelve-year-old.”" },
    // E3 READ (§1.5 #18: s5RedHat). Canon = 'his' (else-branch). Teddy is not given the hat on any value.
    { t: 'if', cond: "f.s5RedHat === 'hers'", then: [
      { t: 'p', text: "“She bought it,” Wes said. “It stays on the hook.”" },
      { t: 'p', text: "“Who’s she?”" },
      { t: 'p', text: "“Chicago,” Wes said, which was true and was not an answer. Teddy knew it was not an answer. He looked at the hat a while longer, the way he looked at a pitch that had been called a strike and was not one, and let it go." }
    ], else: [
      { t: 'if', cond: "f.s5RedHat === 'split'", then: [
        { t: 'p', text: "“It’s half mine,” Wes said." },
        { t: 'p', text: "“Which half?”" },
        { t: 'p', text: "“The half you can’t have.” Teddy looked at the hat a while longer, as though it could be divided along a line if someone would only find the line, and let it go." }
      ], else: [
        { t: 'p', text: "“It’s mine,” Wes said. “I paid a man ten dollars for it on a curb in Chicago. It stays on the hook.”" },
        { t: 'p', text: "“You could buy another one.”" },
        { t: 'p', text: "“Not here.” Teddy looked at the hat a while longer, the way he looked at a pitch that had been called a strike and was not one, and let it go." }
      ] }
    ] },
    { t: 'p', text: "He let it go because he had a bigger case. The board in the front hall had said so since Monday, in orange, underlined twice with a ruler: ***THURS. PART FOUR: PRECEDENT. ATTENDANCE MANDATORY. (BIRTHDAY.)***" },
    { t: 'p', text: "They attended. Nora ran her laptop to the big television in the den without being asked. Teddy had the yardstick from Menards and a fresh handout for each chair. He was in his birthday shirt. He clicked." },
    { t: 'p', text: "***PART FOUR: PRECEDENT.***" },
    // E3 READ (§1.5 #17: s5e3Slide). Slide four's first bullet answers what slide three's ruling left open. Canon = 'rule' (else-branch).
    { t: 'if', cond: "f.s5e3Slide === 'defer'", then: [
      { t: 'p', text: "The first bullet said ***1. TO THE COURT OF APPEALS (MOM): THIS IS AN APPEAL.*** Teddy tapped it with the yardstick and looked at the doorway, where their mother stood with a dish towel, as she had stood two weeks ago when appeals were closed." },
      { t: 'p', text: "“So it is,” said their mother. She did not leave this time. She leaned on the frame." }
    ], else: [
      { t: 'if', cond: "f.s5e3Slide === 'four'", then: [
        { t: 'p', text: "Before he clicked again he crossed the den and put a printed copy of the slide into Wes’s hands, stapled, warm. “In writing,” Teddy said, “as requested.” The first bullet said ***1. THIS SLIDE WAS PROVIDED IN ADVANCE (SEE W.K.).*** Wes had asked for it. He had it. He felt the weight of having asked." }
      ], else: [
        { t: 'p', text: "The first bullet said ***1. RETURNED FROM COMMITTEE: COST. THE NEW ONE CAME OUT TODAY. THE OLD ONES ARE CHEAPER TODAY. THE COMMITTEE CAN CHECK.*** Teddy tapped it with the yardstick and looked at Wes, whose signature was on the back of a handout from the seventh, under *COST IS STILL A PROBLEM,* in pencil. The committee had been Teddy’s idea. The signature was Wes’s. “That answers the committee,” Teddy said." }
      ] }
    ] },
    { t: 'p', text: "Then he clicked, and the den filled with Reid Halloran." },
    { t: 'p', text: "It was Wes’s laptop on the screen. Teddy had borrowed it at four for the Wimbledon box score, after Wes had closed everything else on it, and had been, in his own word, thorough. *Reid Halloran was tagged in a photo.* There he was on Michigan Avenue, eight feet wide on his parents’ television, holding the new phone up beside his face like a man holding up a fish, grinning at whoever had been behind him in line." },
    { t: 'p', text: "“Exhibit A,” Teddy said. He laid the end of the yardstick on Reid’s phone. “This is a grown man. He lives in Winnetka. That’s Illinois.” He let it sit. “A grown man in Winnetka got one *the day I turned twelve.*”" },
    { t: 'p', text: "Wes looked at Reid, in his parents’ den, holding up the future. He liked him there, too. That was always the trouble with Reid." },
    { t: 'p', text: "Teddy turned to him, as to the only member of the room who owned the old one. He did not have to say *witness.* It was on the handout." },
    { t: 'choice', id: 's5e04c3_lobby', style: 'dialogue', prompt: "*Every head in the den turned to him.*", options: [
      { tag: 'His side', text: "Take his side, out loud.",
        fx: { flag: { s5e4Lobby: 'side' }, log: "Thu Jun 24. Teddy's slide four, Precedent. I took his side out loud. He lost anyway." },
        blocks: [
          { t: 'p', text: "“He’s twelve,” Wes said. “He keeps every box score in the state. He’s never lost a shin guard. He’s made four slides and bought his own yardstick. I’d give it to him.”" },
          { t: 'p', text: "Teddy wrote it on the back of his handout, word for word, and held it up to the room like a petition with one signature on it. It was not enough. He had known it would not be. He wanted it on the record anyway." }
        ] },
      { tag: 'Abstain', text: "Abstain, as the witness.",
        fx: { flag: { s5e4Lobby: 'abstain' }, log: "Thu Jun 24. Teddy's slide four, Precedent. I abstained as the witness. He lost anyway." },
        blocks: [
          { t: 'p', text: "“The witness has the old one,” Wes said, “and no opinion.”" },
          { t: 'p', text: "“That’s an opinion,” said Teddy." },
          { t: 'p', text: "“It’s an abstention.”" },
          { t: 'p', text: "Teddy wrote *ABSTAINED (W.K.)* on the handout with visible contempt for the institution of abstaining, and underlined it twice." }
        ] },
      { tag: 'With them', text: "Side with Mom and Dad, and say why.",
        fx: { flag: { s5e4Lobby: 'parents' }, log: "Thu Jun 24. Teddy's slide four, Precedent. I sided with Mom and Dad and told him why. He lost." },
        blocks: [
          { t: 'p', text: "“I’m with them,” Wes said. “Once you have one, anybody can find you. Any time. Even at ten to midnight. You get one more year where nobody can. Take it.”" },
          { t: 'p', text: "Teddy looked at him as if he had stood up in court and recited a poem. “That’s not a reason,” he said. “That’s a feeling.”" },
          { t: 'p', text: "Their father looked at Wes for slightly longer than at the progress bar on Monday, and said nothing." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5TeddySlide4: true } } },
    { t: 'p', text: "The ruling came from the couch, their parents side by side, one sentence each, as if they had agreed the order in the kitchen. They probably had." },
    { t: 'p', text: "“Thirteen,” their father said, “or high school, whichever the calendar gets to first.”" },
    { t: 'p', text: "“And not one day before,” said their mother." },
    { t: 'p', text: "Teddy stood with the yardstick. He was the keeper of the record, and the record was in his head. “In May,” he said, “it was *whichever’s later.*”" },
    { t: 'p', text: "“Hm,” said their father." },
    { t: 'p', text: "“In May it was one slide,” said their mother." },
    { t: 'p', text: "He did the arithmetic, which was the whole of high school against the whole of one year, and understood what four slides had bought him, and what they had not. He nodded once, the way a manager nods at an umpire he intends to see again, and went back to his chair without arguing. That was how you knew he had won something." },
    { t: 'set', fx: { flag: { s5TeddyTwelve: true } } },
    { t: 'p', text: "The draft was on by half past seven. At the tenth pick the Pacers and took a forward from Fresno State, and Teddy, on the floor in front of the couch with the clipboard on his knees, wrote the name down and then sat up." },
    { t: 'p', text: "“Fresno State has a bulldog,” he announced. “A real one. It goes to the games. I looked it up.” He turned round and found Wes on the couch. “So that’s a real school.” He let it sit exactly as long as he had let Winnetka sit. “Unlike some.”" },
    { t: 'p', text: "By bedtime there was a new sheet on the refrigerator, held level with a strip of masking tape, in orange marker, underlined with a ruler." },
    { t: 'p', text: "***13 = 365 DAYS.***" },
    { t: 'set', fx: { flag: { s5TeddyCountdown: true } } }
  ],
  next: 'window_onto'
});
