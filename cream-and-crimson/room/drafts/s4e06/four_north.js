// S4E06 four_north — "Thursdays" — Briscoe (Group D, the houses). Thu Apr 8, 2010, 6:40 – 7:25 PM; one-sentence close at 12:15 AM.
// 4N-12. Wes, Isaiah, Simone† (FIRST appearance: twenty, IU junior, social work, Thursdays at Banneker two years; dry, older, says a
// thing once and goes back to the scissors; calls Isaiah "Booker"; he lets her); Lincoln through the wall (one line). "You're Monday." /
// "You're Thursday." / "I'm Thursday." m12. Isaiah's Butler bruise (the 'loyalty and arithmetic' text is NOT re-used; keyed to
// s4e6Isaiah). In passing: Isaiah home Saturday (Joy's thing at church). 7:05 PM Kelsey's text (m11; *i wrote u on the list in PEN*).
// Lincoln re-issues his own "It is like watching a man park." as an offer. Close: #72 in one sentence (calls +1 -> 72; neither
// mentioned Wednesday). Flags: s4e6Simone, metSimone, s4e6Moms. No Dani, no Strickland, no Reid.
PART('four_north', {
  title: "Thursdays",
  location: "Briscoe Quad · 4 North, room 4N-12",
  time: 'Thu Apr 8, 2010 · 6:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was a woman at Isaiah’s desk." },
    { t: 'p', text: "Wes stopped in the door with the binder under his arm. She was cutting construction paper into strips with Isaiah’s good scissors, the pair with BOOKER on a strip of masking tape that nobody else was allowed to use, and laying the strips out on the desk in rows by color: a red one whole, two yellows end to end that came out exactly as long, three blues, four greens. Halves, thirds, quarters. A ruler squared beside them. Her hair was wrapped in a printed scarf and a pair of reading glasses was pushed up into it, and she had Isaiah’s chair turned sideways so that her back was to the window and her face was to the room, which was how you sat when you had sat there before." },
    { t: 'p', text: "Isaiah was on the bottom bunk with a legal pad on his knee and his shoes off, and he did not get up." },
    { t: 'p', text: "“Simone,” he said. “Simone, Wes.”" },
    { t: 'p', text: "She looked at Wes over the scissors, unhurried, the way a person looks at a form to see whether it has been filled in all the way down." },
    { t: 'p', text: "“You’re Monday,” she said. “I’ve seen your name on the sheet. You write the whole date.”" },
    { t: 'p', text: "He had seen hers. The sign-in clipboard at Banneker hung on a nail by the gym door, and on Mondays when he signed it the Thursday above was there in a narrow upright hand, *Simone — 3:30–5:30,* every week, the hours never rounded. He had pictured somebody older. He had been right, slightly. She was a junior, by the look of her, and had the face of a person who had already been told everything once by an eleven-year-old and had not been surprised." },
    { t: 'p', text: "“You’re Thursday,” he said." },
    { t: 'p', text: "“I’m Thursday.” She went back to the scissors. A green strip came off clean. “Two years.”" },
    { t: 'p', text: "He put the binder on his own desk. Isaiah watched it land." },
    { t: 'p', text: "It had been three days. On Monday night the ball had gone up from just past half court and come down off the backboard and the rim and out, and a team Isaiah had put in his bracket in March, in capitals, had lost the national title by two points, and Isaiah had not said one word about it out loud since. He had shot at five-fifteen on Tuesday and Wednesday and this morning. He had made his two hundred. He had not counted them aloud." },
    { t: 'if', cond: "f.s4e6Isaiah==='inches'", then: [
      { t: 'p', text: "“Don’t,” Isaiah said." },
      { t: 'p', text: "“I didn’t say anything.”" },
      { t: 'p', text: "“You were fixing to measure it again. You measured it Monday. I told you.”" },
      { t: 'p', text: "Wes held up both hands, empty, which was all the answer there was." }
    ], else: [
      { t: 'p', text: "“Don’t,” Isaiah said." },
      { t: 'p', text: "“I didn’t say anything.”" },
      { t: 'p', text: "“You were about to say two inches.”" },
      { t: 'p', text: "He had been. Wes held up both hands, empty, which was all the answer there was." }
    ] },
    { t: 'p', text: "Simone did not look up. “He’s been about to say it since Monday,” she said, to the strip. “Everybody has. He’s been very brave about it.” Isaiah looked at the ceiling of the bunk as if it owed him money, and Wes understood, from that and from nothing else, that this was not the first Thursday she had sat in that chair." },
    { t: 'p', text: "She nodded at the binder without lifting her head. She had read the spine upside down from six feet." },
    { t: 'p', text: "“That’s a lot of paper to say *don’t,*” she said." },
    { t: 'p', text: "“It’s a risk management plan.”" },
    { t: 'p', text: "“I know what it is. I’m social work. We write the other half.” A blue third came off and went into its row. Then she looked at him, properly, for the length of one strip, and turned to the bunk." },
    { t: 'p', text: "“He’s tired,” she said." },
    { t: 'p', text: "“He’s always tired on Thursday,” Isaiah said." },
    { t: 'p', text: "Neither of them said anything else about it. She had said it once, and that, apparently, was how many times she said things." },
    { t: 'p', text: "“Monday,” she said, squaring a row with the edge of the ruler. “You staying on? Or was that a semester thing?”" },
    { t: 'choice', id: 's4e6m12_simone', style: 'dialogue', prompt: "*“You staying on? Or was that a semester thing?”*", options: [
      { tag: 'Plain', text: "“Through May. Then we’ll see.”",
        fx: { flag: { s4e6Simone: 'may', metSimone: true }, log: "Thu Apr 8, 4N-12. Met Simone, who is Thursdays at Banneker. Said I’d stay on through May and see." },
        blocks: [
          { t: 'p', text: "“Through May,” he said. “Then we’ll see.”" },
          { t: 'p', text: "“Booker said you’d say that.” Snip. “Word for word. He does your voice. It’s not good.”" },
          { t: 'p', text: "“It’s a little good,” Isaiah said from the bunk." }
        ] },
      { tag: 'Warm', text: "“As long as they’ll have me.”",
        fx: { flag: { s4e6Simone: 'long', metSimone: true }, log: "Thu Apr 8, 4N-12. Met Simone, who is Thursdays at Banneker. Said I’d stay as long as they’ll have me." },
        blocks: [
          { t: 'p', text: "“As long as they’ll have me,” he said." },
          { t: 'p', text: "“Booker said you’d say that.” Snip. “He said, *he’ll say it like he means it, and he will.*”" },
          { t: 'p', text: "Isaiah turned a page on the legal pad that did not need turning." }
        ] }
    ] },
    { t: 'p', text: "*Booker.* Wes said it to him sometimes, in a doorway, as the answer to *Kincaid.* Nobody else used it as a name. She used it as one, and Isaiah let her, the way he let her have the scissors." },
    { t: 'p', text: "“I’m gone Saturday,” Isaiah said, to nobody in particular, writing. “Joy’s got a thing at church. I’m back Sunday.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "That was all that was said about it. Simone cut a red strip in half and laid the two halves under the whole, and they came out exactly as long." },
    { t: 'card', kind: 'time', text: "7:05 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "mom + mamaw sat 7. malibu grill. ur coming. i wrote u on the list in PEN", time: 'Thu 7:05 PM' }
    ] },
    { t: 'choice', id: 's4e6m11_moms', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Thu 7:05 PM', prompt: "*i wrote u on the list in PEN*", options: [
      { tag: 'Got it', text: "“In pen. Got it.”", sms: "In pen. Got it.",
        fx: { flag: { s4e6Moms: 'pen' }, log: "Thu Apr 8, 7:05 PM. Kelsey put me on the list for dinner Saturday with her mom and Mamaw Jean. In pen. I said got it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "ur PERMANENT", time: 'Thu 7:06 PM' }
          ] }
        ] },
      { tag: 'The tie', text: "“Should I wear the tie?”", sms: "Should I wear the tie?",
        fx: { flag: { s4e6Moms: 'tie' }, log: "Thu Apr 8, 7:05 PM. Kelsey put me on the list for dinner Saturday with her mom and Mamaw Jean. I asked about the tie." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "im doing ur tie friday. saturday u can dress urself", time: 'Thu 7:06 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "“Her mom’s coming Saturday,” he said. “And her grandmother.”" },
    { t: 'p', text: "Isaiah looked up from the pad. “The one with the shirts.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Iron Friday,” Isaiah said. “Don’t iron Saturday. You iron Saturday, you’re gonna be ironing at six-forty with your shoes on, and that’s how a man burns a collar.”" },
    { t: 'p', text: "Through the wall, from next door, in the voice of a man reading an entry into a ledger: “I will iron. It is like watching a man park.”" },
    { t: 'p', text: "He had said it before, over an ironing board, about Wes. He had meant it kindly then too." },
    { t: 'p', text: "Simone raised her eyebrows at the wall, and then at Wes." },
    { t: 'p', text: "“That’s Lincoln,” Wes said." },
    { t: 'p', text: "“I figured it was somebody.” She went back to the scissors. “Take him up on it.”" },
    { t: 'p', text: "At twenty past seven she slid the strips into a manila folder in their rows, put a rubber band round it the long way, and stood, and pushed the glasses back up into the scarf. On her way past the bunk she touched two fingers to the top of Isaiah’s head, the way you would touch a doorframe for luck, and he let her do that too. At the door she looked at Wes once more, the form checked to the bottom." },
    { t: 'p', text: "“Monday,” she said, meaning the sheet, and went." },
    { t: 'p', text: "Isaiah wrote three more fractions on the legal pad and did not look up. Wes opened the binder to section one and read the first sentence four times, and did not mark it." },
    { t: 'if', cond: "f.s4e6Moms==='tie'", then: [
      { t: 'p', text: "Kelsey was at the house until late tonight with forty sisters and the favors, and the formal was tomorrow, and she was doing his tie herself; she had told him so, in lowercase." }
    ], else: [
      { t: 'p', text: "Kelsey was at the house until late tonight with forty sisters and the favors, and the formal was tomorrow, and his name was on a list in pen." }
    ] },
    { t: 'p', text: "At 12:15 the Corrections Desk called, the seventy-second time, and they talked for nineteen minutes about nothing, a correction the *IDS* had run on page two and whether Lowell would ever hand back the essays, and neither of them mentioned Wednesday." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } }
  ],
  next: 'tag'
});
