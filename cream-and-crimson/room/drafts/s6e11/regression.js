// S6E11 regression — "Regression to the Mean" (sc 7; Group C; target ~1,400). Mon Nov 1, 2010, 8:45 – 11:20 PM. Lambda Nu, the TV room.
// World Series Game 5 at Texas, verified content only: Giants 3, Rangers 1; Edgar Renteria's three-run homer in the seventh; Lincecum; the Giants'
//   first title since the move west. The Hamilton at ten, on the floor. Piper (Doug) by text: she saw all of it and holds it; asks nothing else.
// TIER 1: Dani's two dimes (S6E11-11; her conclusion; "i can count") and Hannah's chart from the hospital (charting register; names nobody; carmel.).
// m4 s6e11m4_dani (did | owe) -> s6e11Dani; m5 s6e11m5_hannah (sign | water) -> s6e11Hannah; m3 s6e11m3_toast (mean | sox) -> s6e11Toast.
// Fixed: s6DaniSnap, s6HannahSnap, s6PiperSawSnap; hannah.bond +1 (<35); dani.anger +1 (<30). Reads s6e10Dani (meet), s6e10Hannah (chart).
// Gabe reads W3-5 (Tessa, 3:05 PM) for the room, not for Wes; Juice hears his own joke come back. 11:20: the kitchen chair is upright.
// NEVER: a game detail beyond the verified four; Hannah naming Caroline or "her"; Dani knowing anything physical; Piper on the dinner; Facebook for Wes.
PART('regression', {
  title: "Regression to the Mean",
  location: "Lambda Nu · the TV room",
  time: 'Mon Nov 1, 2010 · 8:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Rhett’s television was the biggest object the house owned that was not a couch, and on it, from Texas, two teams were playing what might be the last baseball of the year. Thirty men were on the floor in front of it, because the couches had been claimed by seniority at seven. Somebody had made a vat of Teo’s soup into chili. Herman B lay across three pairs of legs and was not asked to move." },
    { t: 'p', text: "Wes came in by the kitchen and sat on the floor with his back against the end of the couch, between Sully’s good leg and the arm of it that nobody ever sat on because it had a spring. He had his jacket still on, and the lake on him somewhere he could not have pointed to, and he left both where they were." },
    { t: 'p', text: "Nobody in the room was for Texas. Half the house was for San Francisco on the principle that it had not won anything in fifty years, and the other half was for nobody and here for the chili. Lincecum was pitching. Every time he came set, his hair came out from under his cap like something escaping, and every time, Dell said, “Look at that,” as though it were news." },
    { t: 'p', text: "Between innings his phone went against the floorboards." },
    { t: 'if', cond: "f.s6ThisDumb === 'short'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
        { from: 'Doug', text: "saw the status. \"done nothing to any of you.\" i'm keeping that one.", time: 'Mon 9:12 PM' },
        { from: 'Doug', text: "also saw a picture of teo hugging you from behind on north jordan. busy lunch.", time: 'Mon 9:12 PM' },
        { from: 'Doug', text: "you okay.", time: 'Mon 9:13 PM' },
        { from: 'wes', text: "yes.", time: 'Mon 9:14 PM' },
        { from: 'Doug', text: "ok. wednesday. bring a pencil. assembly hall.", time: 'Mon 9:14 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s6ThisDumb === 'list'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
          { from: 'Doug', text: "saw the status. number one. i'm keeping that one.", time: 'Mon 9:12 PM' },
          { from: 'Doug', text: "also saw a picture of teo hugging you from behind on north jordan. busy lunch.", time: 'Mon 9:12 PM' },
          { from: 'Doug', text: "you okay.", time: 'Mon 9:13 PM' },
          { from: 'wes', text: "yes.", time: 'Mon 9:14 PM' },
          { from: 'Doug', text: "ok. wednesday. bring a pencil. assembly hall.", time: 'Mon 9:14 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
          { from: 'Doug', text: "saw the status. \"isn't dumb.\" i'm keeping that one.", time: 'Mon 9:12 PM' },
          { from: 'Doug', text: "also saw a picture of teo hugging you from behind on north jordan. busy lunch.", time: 'Mon 9:12 PM' },
          { from: 'Doug', text: "you okay.", time: 'Mon 9:13 PM' },
          { from: 'wes', text: "yes.", time: 'Mon 9:14 PM' },
          { from: 'Doug', text: "ok. wednesday. bring a pencil. assembly hall.", time: 'Mon 9:14 PM' }
        ] }
      ] }
    ] },
    { t: 'set', fx: { flag: { s6PiperSawSnap: true } } },
    { t: 'p', text: "He waited, with the phone face up on his knee, through a whole half inning. Nothing else came. She had seen a sentence of his and a photograph of him, five hours apart, and she had said what she was keeping and named the second one exactly, and then she had asked one question and taken one word for the answer. She did not ask what the walk had been for. She did not ask anything." },
    { t: 'p', text: "He noticed that. He sat with it longer than he sat with the inning." },
    { t: 'card', kind: 'time', text: "9:41 PM" },
    { t: 'p', text: "The second buzz was a different weight, somehow, the way a dime is a different weight from a quarter. It was the prepaid Razr, from a fifth floor across campus, and it came in two parts, because she had decided it was worth two." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "heard it took two of them.", time: 'Mon 9:41 PM' },
      { from: 'dani', text: "i got \"on the calendar.\" she got north jordan. thats 20 cents to say i can count.", time: 'Mon 9:42 PM' }
    ] },
    { t: 'p', text: "She was not asking him anything. She did not use a question mark, because she did not have a question. She had a conclusion, and she had paid to deliver it, and she had had it a long time before tonight. She had had it since December." },
    { t: 'if', cond: "f.s6e10Dani === 'meet'", then: [
      { t: 'p', text: "On Saturday night, at his own party, she had looked at him across a room and he had held it, and she had initialed it like a line at the desk. He was not going to dodge this one either." }
    ], else: [
      { t: 'p', text: "He was not going to dodge it. There was nowhere in it to go." }
    ] },
    { t: 'set', fx: { flag: { s6DaniSnap: true } } },
    { t: 'if', cond: "(s['dani.anger'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.anger': 1 } } } ] },
    { t: 'choice', id: 's6e11m4_dani', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Mon 9:44 PM', prompt: "*thats 20 cents to say i can count.*", options: [
      { tag: 'Truth', text: "*you did.*", sms: "you did.",
        fx: { flag: { s6e11Dani: 'did' }, log: "Mon Nov 1. Dani spent two dimes to tell me she can count. I told her she did." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'wes', text: "you did.", time: 'Mon 9:44 PM' }
          ] },
          { t: 'p', text: "Nothing came back. A third text would have been thirty cents, and she had said what she had paid for." }
        ] },
      { tag: 'Owe', text: "*i owe you twenty cents.*", sms: "i owe you twenty cents.",
        fx: { flag: { s6e11Dani: 'owe' }, log: "Mon Nov 1. Dani spent two dimes to tell me she can count. I told her I owe her twenty cents." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'wes', text: "i owe you twenty cents.", time: 'Mon 9:44 PM' },
            { from: 'dani', text: "thirty now. keep counting.", time: 'Mon 9:47 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "He knew it by the wrist before the cable box did. He took the Hamilton off and wound it there on the floor, twenty turns, between Sully’s knee and the arm with the spring, and nobody looked down. Sully moved the peas, which he had brought to the game, to give him room." },
    { t: 'p', text: "At 10:17 the phone went again. It was Hannah, on a break, from a hospital floor where she was in blue and on her feet, and she had evidently found a minute by a nurses’ station and decided how to spend it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "pt: kincaid w. 19 m. presented n jordan approx 1240.", time: 'Mon 10:17 PM' },
      { from: 'hannah', text: "restrained x2 by friends. no injuries. pt ambulatory.", time: 'Mon 10:17 PM' },
      { from: 'hannah', text: "hx: one prior, 11/09. same trigger.", time: 'Mon 10:18 PM' },
      { from: 'hannah', text: "dx: same as march.", time: 'Mon 10:18 PM' },
      { from: 'hannah', text: "plan: none. there isnt one. drink water.", time: 'Mon 10:19 PM' },
      { from: 'hannah', text: "carmel.", time: 'Mon 10:19 PM' }
    ] },
    { t: 'p', text: "He read it the way she meant it to be read, top to bottom, like a chart handed over at a shift change. She did not use a name. She did not need one. She knew the November it called a prior, because he had told her himself. And March was a word that only the two of them used." },
    { t: 'set', fx: { flag: { s6HannahSnap: true } } },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'choice', id: 's6e11m5_hannah', style: 'phone', app: 'sms', thread: 'hannah', time: 'Mon 10:21 PM', prompt: "*plan: none. there isnt one. drink water.*", options: [
      { tag: 'Chart', text: "*sign it.*", sms: "sign it.",
        fx: { flag: { s6e11Hannah: 'sign' }, log: "Mon Nov 1. Hannah charted my afternoon from a hospital break. I told her to sign it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "sign it.", time: 'Mon 10:21 PM' },
            { from: 'hannah', text: "signed. student. doesnt count yet. still true.", time: 'Mon 10:23 PM' }
          ] }
        ] },
      { tag: 'Plain', text: "*drinking water.*", sms: "drinking water.",
        fx: { flag: { s6e11Hannah: 'water' }, log: "Mon Nov 1. Hannah charted my afternoon from a hospital break. I told her I was drinking water." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "drinking water.", time: 'Mon 10:21 PM' },
            { from: 'hannah', text: "noted. first compliant pt of the night. back on the floor.", time: 'Mon 10:23 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He did not drink any water. He sat on the floor with three women in his phone, each of whom had seen the same photograph and taken a different reading off it, and one of them had asked if he was okay, and he had said yes." },
    { t: 'p', text: "In the top of the seventh Edgar Renteria hit one out with two men on, and the room came up off the floor as one animal. Herman B barked at the ceiling. Somebody knocked over the chili and somebody else said to leave it. Juice stood on the coffee table until Rhett told him the coffee table was an heirloom." },
    { t: 'p', text: "It ended three to one. At the last out the room stood up again, slowly this time, the way a church stands, and the Giants were on top of each other in the infield in Arlington, and the man on television said it was the first time since they moved west, and Sully, who had watched the White Sox do this once and remembered every pitch, said “Good for them,” quietly, to nobody, and meant it." },
    { t: 'p', text: "Lincoln had been sitting on the stairs with a laptop and a cup the whole game. It was the mug with ***LINCOLN*** on it. He stood, and raised it to the room." },
    { t: 'p', text: "“To regression to the mean,” Lincoln said. He had the run differential up on the screen. Nobody asked to see it." },
    { t: 'p', text: "Sully lifted his own mug, which was coffee, because it was always coffee now. “To somebody else’s parade.”" },
    { t: 'choice', id: 's6e11m3_toast', style: 'dialogue', prompt: "Two mugs up. One of them is yours to clink.", options: [
      { tag: 'Toast', text: "Drink to Lincoln’s.",
        fx: { flag: { s6e11Toast: 'mean' }, log: "Mon Nov 1. The Giants won the Series. Lincoln toasted regression to the mean. I drank to that." },
        blocks: [
          { t: 'p', text: "He reached up from the floor and touched his can to the LINCOLN mug. “To the mean,” he said." },
          { t: 'p', text: "Lincoln inclined his head. “It always comes back,” he said, “whether or not it is invited.” He sat down on the stair again, satisfied, a statistician who had been agreed with in public." }
        ] },
      { tag: 'Toast', text: "Drink to Sully’s.",
        fx: { flag: { s6e11Toast: 'sox' }, log: "Mon Nov 1. The Giants won the Series. Sully toasted somebody else's parade with coffee. I drank to that." },
        blocks: [
          { t: 'p', text: "He touched his can to Sully’s coffee instead. “To somebody else’s parade.”" },
          { t: 'p', text: "Sully looked at him sideways. “That’s the best kind,” he said. “Nobody makes you clean up after it.” He drank, and made the face he made at the house coffee, and drank again." }
        ] }
    ] },
    { t: 'p', text: "Gabe was on the landing above Lincoln with his phone, and he read one for the room as the room was getting up. He did not read it toward Wes, and he did not read it twice. Wes had kept his word since one o’clock, and Gabe had decided that the house should hear this one and its brother should merely be present." },
    { t: 'p', text: "“Tessa Haverly. Alpha Delta Tau. Three-oh-five this afternoon.” Gabe’s voice did not change. “***nobody walks like that for a friend. sorry. #LambdaLies***”" },
    { t: 'p', text: "Juice, halfway to the kitchen with the chili pot, stopped. He had made that joke at the kitchen counter at a quarter to five, with two fingers of each hand, and the room had loved it. It had been sitting on the other side of the street since three, the same sentence with the joke taken out, and the word *sorry* put in where the laugh had been." },
    { t: 'p', text: "He set the pot down on the stair. He took his glasses off and held them, and did not say anything at all, which for Juice was a speech." },
    { t: 'card', kind: 'time', text: "11:20 PM" },
    { t: 'p', text: "Wes went up by the kitchen. The light over the stove was on, and the soup pot was soaking in the sink, and somebody had wiped the counter. The chair was upright at the table, pushed in, square, as though it had never been anything else." },
    { t: 'p', text: "Somebody had done that. He did not know who. He stood with his hand on the back of it for a second, and then he went up." }
  ],
  next: 'session_ten'
});
