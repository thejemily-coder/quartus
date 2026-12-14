// S6E01 ask_him — "Ask Him" — ★ standard (user beat B2 / S6E01-7). Group E. sc 10, cap 1,500, target 1,400.
// Wed Sep 1, 2010, 3:40 PM. The front steps of Ballantine Hall. Daylight. Owen Renner, a sophomore; asked once.
// b1 the class change; Owen sees Wes, looks first for the exit, stays ("Kincaid."; "It's September." = his own calendar bit, knowing).
// b2 Wes's ground rules (interior): daylight, sober, Owen's ground, one time; if s5JulieAugust plan -> the plan he gave Julie; else Julie's two words.
//    Julie's winter "Not on the steps. He'd bolt." squared: she meant a house's steps; these belong to nobody and have nine doors.
// b3 ★ c5 s6e01c5_owen (plain | julie | joke) -> s6e1Owen; s6OwenAsked. owen.trust +1 (guarded < 30).
// b4 Owen's questions: who else (Lincoln, the category error); dollars ($650 a semester new member [M], payment plan, not rounded);
//    do they drink (honest: yes; not like that; somebody calls); the house across the street from the one (DEVIATION from the sheet's
//    "the house where the thing happened": Pit Night was at Zeta, so Owen asks if it is the one across from it); Cole (cond s5ColinInk).
// b5 (julie only) "She said that to you? In August?" / "She doesn't say things twice." b6 "I'll think about it." / open houses next week.
// b7 back up two steps: "Thanks for doing it out here." b8 a text to Julie drafted and not sent.
// NEVER: a bid or bid date; pressure; Cole on the page; the S4 incident retold; Julie contacted; a second ask.
// Flags: s6e1Owen, s6OwenAsked. fx owen.trust +1.
PART('ask_him', {
  title: "Ask Him",
  location: "Bloomington · the front steps of Ballantine Hall",
  time: 'Wed Sep 1, 2010 · 3:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Ballantine Hall was eleven stories of Indiana limestone with the College of Arts and Sciences stacked inside it like files, and at twenty to four on a Wednesday it emptied the way a stadium empties, all at once and in every direction. People came out of all the doors at the top of the broad front steps with their backpacks on one shoulder and their phones already out, as if the building had been holding their calls. Somebody was complaining about the elevators, which had made a person late to something in that building every hour of every weekday since 1959." },
    { t: 'p', text: "Wes was on the low wall at the side of the steps, out of the current, with his hands empty. He had been there since half past three. Owen Renner had put his whole fall schedule on Facebook in August, the way sophomores did, with the room numbers, and the Wednesday one let out of this building at twenty to four." },
    { t: 'p', text: "He had his rules, and they were his own. Daylight. Sober, both of them. Owen’s ground and not his, not a porch and not a door. One time. If it was no, it was no, and he would see to it himself that nobody came round behind him to ask it again." },
    { t: 'if', cond: "f.s5JulieAugust === 'plan'", then: [
      { t: 'p', text: "He had given Julie Renner the plan on the nineteenth of August, from a tailgate, with dates, and she had written it down square and slow. This was the plan. It was the first week, and a weekday, and the sun was out." }
    ], else: [
      { t: 'p', text: "Julie Renner had said two words to him on the telephone in August, from a car with its engine running, and then she had shut the engine off. These were the steps the two words were about." }
    ] },
    { t: 'p', text: "She had also told him once, in the winter, *not on the steps. He’ll bolt.* He had thought about that for a week. She had meant a house’s steps, with a house standing behind them and a porch full of people looking down. These steps belonged to nobody. They had a bus stop at the bottom and nine ways off them, and a man could leave in any direction he liked without its counting as anything." },
    { t: 'p', text: "Owen came out of the left-hand door with his backpack on both shoulders, both straps, the way he had worn it at eighteen, and a paperback in his hand with a yellow USED sticker on the spine. He saw Wes at about the second step. Wes watched him do what he did first in any room, which was look for the way out of it: the bus stop, the path to the Union, the door behind him. It took about a second. Then he came down the steps and stopped on the one above the wall." },
    { t: 'p', text: "He was a sophomore now. He had grown into about half of it. The freckles were the same, and the place above his ear where the hair went the wrong way, and he had a new pair of glasses that he kept touching as if to see if they were still there." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Owen.”" },
    { t: 'p', text: "Owen looked at him, and at the wall, and at the sky, which was the hard blue of a dry September. “It’s September,” he said." },
    { t: 'p', text: "“It’s September.”" },
    { t: 'p', text: "“Okay. That’s the one, then.” He did not sit. He put the paperback under his arm, which was as near as he came to taking his hands out of the way. “Go ahead.”" },
    { t: 'choice', id: 's6e01c5_owen', style: 'dialogue', prompt: "The Ballantine steps, 3:40, daylight. One time.", options: [
      { tag: 'Plain', text: "Ask it flat.",
        fx: { flag: { s6e1Owen: 'plain', s6OwenAsked: true }, log: "Wed Sep 1, the Ballantine steps. I asked Owen Renner to come through rush at Lambda Nu. I asked it flat, and once." },
        blocks: [
          { t: 'p', text: "“Rush is this month,” Wes said. “I’d like you to come through Lambda Nu. I’m asking you once and I won’t ask again.”" },
          { t: 'p', text: "Owen nodded slowly, the way he nodded at a number he meant to check later. “Once,” he said. “Okay. I heard it.”" }
        ] },
      { tag: 'His mother’s words', text: "In his mother’s two words: “I was told to ask you. So I’m asking.”",
        fx: { flag: { s6e1Owen: 'julie', s6OwenAsked: true }, log: "Wed Sep 1, the Ballantine steps. I asked Owen Renner to come through rush at Lambda Nu, in his mother's words: she told me to ask him." },
        blocks: [
          { t: 'p', text: "“Your mother told me to ask you,” Wes said. “Her words were ‘Ask him.’ So I’m asking. Come through rush. Lambda Nu.”" },
          { t: 'p', text: "Owen looked at him. “She said that to you? In August?”" },
          { t: 'p', text: "“On the nineteenth.”" },
          { t: 'p', text: "He was quiet for the length of two students going by between them, a girl with a cello case and a boy explaining something to her about his roommate. Then he said, not to Wes so much as to the steps, “She doesn’t say things twice.”" }
        ] },
      { tag: 'Joke', text: "A joke first, then the ask.",
        fx: { flag: { s6e1Owen: 'joke', s6OwenAsked: true }, log: "Wed Sep 1, the Ballantine steps. I asked Owen Renner to come through rush at Lambda Nu. I made a bad joke first and then asked it plain." },
        blocks: [
          { t: 'p', text: "Drew had issued every brother five blank rush cards on Monday with a laminated sheet of instructions, and Wes had five of them in his back pocket. He left them there." },
          { t: 'p', text: "“I have a rush card,” he said, “and a bad feeling about how this sounds.”" },
          { t: 'p', text: "One corner of Owen’s mouth went up and came down again, as if it had been let out by mistake. “It sounds bad.”" },
          { t: 'p', text: "“Yeah. So here it is plain. Rush is this month. I’d like you to come through Lambda Nu. I’m asking once.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
    { t: 'p', text: "Owen sat down then, on the step, with the backpack still on, so that he sat forward over his knees like a man on a bus. He had questions. He had clearly had them for some time. Wes answered them in order and did not make any of them sound better than it was." },
    { t: 'p', text: "“Who else.”" },
    { t: 'p', text: "“Lincoln Zhou. He’s had a card with his name on it since Monday. He’d like it minuted that he thinks mixers are a category error.”" },
    { t: 'p', text: "“Huh.” Owen considered that. “He’s not wrong.”" },
    { t: 'p', text: "“Half the house agrees with him.”" },
    { t: 'p', text: "“What’s it cost. In dollars.”" },
    { t: 'p', text: "“Six hundred and fifty a semester for a new member. More after. There’s a payment plan, three installments, and nobody asks why you’re on it.” Wes did not knock anything off it. He had heard men at rush tables round it down to “about six”." },
    { t: 'p', text: "Owen took out a pen and wrote *650* on the inside cover of the paperback, small, the way his mother wrote things. “She’ll want it in writing.”" },
    { t: 'p', text: "“I’ll put it in writing.”" },
    { t: 'p', text: "“Do they drink.”" },
    { t: 'p', text: "“Yes. Some of them a lot. Not like that.” He said the next part at the same speed as the rest, because it was not a selling point; it was a fact about a house. “If somebody’s on a floor at our house at two in the morning, somebody calls. I’d be the one calling. I’ve been the one finding. I’d rather be the one calling.”" },
    { t: 'p', text: "Owen looked down at the *650* for a while, as though it had been the answer to that one too." },
    { t: 'p', text: "“It’s the house across the street from it,” he said. It was not quite a question." },
    { t: 'p', text: "“Yes. Same street. The other side of it. I’m in it.”" },
    { t: 'p', text: "“So I’d be looking at it. From your porch.”" },
    { t: 'p', text: "“You’d be looking at it from our porch. It’s been looking at us for a year. We look back. It doesn’t seem to mind.”" },
    { t: 'p', text: "“Huh,” said Owen, which in Batesville was a whole paragraph." },
    { t: 'p', text: "“Does Cole know you’re asking me.”" },
    { t: 'if', cond: "f.s5ColinInk === 'both'", then: [
      { t: 'p', text: "“No,” Wes said. “And it isn’t Cole’s to know. It’s yours. If you want him told, you tell him.”" }
    ], else: [
      { t: 'p', text: "“No,” Wes said. “I haven’t told anybody I was coming. If you want him told, that’s yours to do.”" }
    ] },
    { t: 'p', text: "Owen nodded. He put the cap back on the pen. The bells in the Student Building tower, across the way, did the quarter hour as if it were somebody else’s business." },
    { t: 'p', text: "“I’ll think about it,” he said." },
    { t: 'p', text: "He meant it. Wes had heard the other kind, the polite kind that meant no and saved everybody the walk, and he had heard the kind that meant yes and wanted to be talked into it, and this was neither. It was a boy who had once had his own hair decided for him, and had decided his own day in a dean’s office after that, deciding this one too." },
    { t: 'p', text: "“When do I have to say.”" },
    { t: 'p', text: "“The open houses start next week. Come to one. Eat the food. That’s all the first one is.”" },
    { t: 'p', text: "“Eat the food.” Owen stood up and put the paperback in his bag, carefully, spine down, so the *650* would not smudge. “Okay.”" },
    { t: 'p', text: "He went down the steps toward the bus stop. At the bottom he stopped, with people going round him on both sides like water round a post, and stood there long enough that Wes thought he might have forgotten something in the building. Then he came back up two steps. Not all the way. Two." },
    { t: 'p', text: "“Thanks for doing it out here,” he said." },
    { t: 'p', text: "Then he went, and did not look back, and got on the bus that was there, which was not his bus, Wes was nearly sure. He got on it anyway. It was going somewhere." },
    { t: 'p', text: "Wes sat on the wall for a while after. He took out his phone and opened the thread under *Julie Renner* and typed *asked him. once. on the steps. daylight.* and looked at it. He deleted it a letter at a time, because he had done what she said, and telling her he had done it would be making it his, and it was not his. It belonged to a boy on the wrong bus with a number written in his book." }
  ],
  next: 'the_table'
})
