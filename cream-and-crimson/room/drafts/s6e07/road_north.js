// S6E07 road_north — "Road North" — TIER-1 ★ (DECISIONS S6E07-2: truths (b) Nonny and (a) teach; received, not parried). Group A. sc 3, target ~2,000.
// Sat Oct 9, 2010, 9:25-10:25 PM. The Saab, the hotel lot, east to Paoli, north on 37 toward Bedford.
// (b) NONNY, PRESENT TENSE, ALIVE (81; coach house; Tribune by nine, pencil in the cardigan pocket; mended-lid teapot; black telephone on the stairs; sugar
//   tongs). No reason given for the coach house. The record is UNNAMED (a woman and one piano; the sleeve has lost its corners); no track position claimed.
//   "You look fed." / "The state of Indiana, Nonny." / "Hm. It agrees with you.": ledger places it Sun May 9, 2010 at Lake Forest (one_oclock), so she says
//   "in May" (the sheet said August). Wes's reply uses her own Dec 2009 line to him ("repeats one's sentences back without inflection").
// Ten o'clock: SHE says "It is ten." He winds, twenty turns, on time; she counts; "There."
// (a) c4 s6e07c4_teach (flat | form | her) -> s6ToldTeach. She is the SECOND to hear it (s6RoomTrue 'major': Piper, Oct 2); he does not say so; one interior
//   paragraph. The *form* option uses the form the page HAS (the additional major, February; Lowell walked it over; she retied his tie that day), not a new one.
// Her "Wes": ONE ("Wes. Thank you for telling me before you told him."). His "Caroline": zero. No contractions from her.
// Effects: s6NonnyRecord true; s6ToldTeach; caroline.trust +1 (< 45).
// NEVER: Nonny in the past tense; why she lives apart; "your sister"; Sean explained; Wes reading Reid's texts; a joke in answer to either truth; "first to know".
PART('road_north', {
  title: "Road North",
  location: "The navy Saab · the hotel lot, then State Road 37 north",
  time: 'Sat Oct 9, 2010 · 9:25 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She did not turn the key at once. She sat in the dark lot with the engine off and took the BlackBerry out of her coat pocket, and read it." },
    { t: 'p', text: "He had been asked not to watch. He looked out of his own window instead. The dome stood up over the trees with all its lights on, like a lamp that somebody had left burning in a field." },
    { t: 'p', text: "He heard her thumbs. She typed two lines, quickly, and sent them. She did not put the phone on the console, where it rode on every other drive. She put it into her bag and shut the clasp, and set the bag behind her seat." },
    { t: 'p', text: "His own phone had been buzzing against his leg since the lobby. He took it out and held it low." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
      { from: 'Facebook', text: "Reid Halloran added 14 photos to the album BANNER NIGHT.", time: 'Sat 9:02 PM' },
      { from: 'Facebook', text: "Reid Halloran: with Sean Halloran and Tom Halloran. missing Caroline Whitlock, at home in Bloomington, working.", time: 'Sat 9:02 PM' }
    ] },
    { t: 'p', text: "He did not open the album. He read the caption once, down to the last word, and turned the phone over on his knee." },
    { t: 'p', text: "She started the car. The headlights came on across a row of sedans with ribbons on them, and she backed out and went down the long drive under the trees without looking in the mirror at what was behind them." },
    { t: 'p', text: "The road east to Paoli was dark, with hills close on both sides. The clock in the dash was green. He let two miles go." },
    { t: 'p', text: "“Tell me about the coach house,” he said." },
    { t: 'p', text: "She glanced at him. She had given him one line on the floor, and he could see that she had supposed that the line was the end of it." },
    { t: 'p', text: "“It is behind my parents’ house,” she said. “Across the court. There is a stair, and a black telephone on the stair with a cord. She is eighty-one. She has the *Tribune* read by nine every morning, with a pencil that she keeps in the pocket of her cardigan, and she writes in the margins, and the margins are not kind. She has a teapot with a lid that has been mended, and sugar tongs that she uses, by herself, for one person.”" },
    { t: 'p', text: "“And a record player.”" },
    { t: 'p', text: "“A record player, in a cabinet, with doors. She owns a good many records and plays about six.” She shifted up. “I was eight. Possibly nine. I had been sent across the court because there were people in the house and I had said something accurate at luncheon. She did not ask what I had said. She moved the kitchen table against the wall and told me to take my shoes off.”" },
    { t: 'p', text: "He did not say anything. He had never before heard her go on about that house without being asked a second time." },
    { t: 'p', text: "“The floor is linoleum. She put on a record. It was a woman’s voice and one piano and nothing else, and it was older than my mother. The sleeve has lost its corners. She stood me in front of her in my socks, and she took my right hand, and she counted with the pencil against the edge of the counter. One, two, three, four. She led. I trod on her twice, and she said that I would not improve by apologizing.”" },
    { t: 'p', text: "The road dipped and came up. A deer’s eyes showed green at the edge of the lights and were gone." },
    { t: 'p', text: "“She did not praise me,” Caroline said. “She does not, as a rule. But when I had it right for eight bars together she stopped counting. That was how I knew. I have been trying to make her stop counting ever since, in one way and another.”" },
    { t: 'p', text: "“It was that song,” she said. “On that record. It is the one that she puts on first. He played it tonight before I had been on my feet for ten seconds.” Her hands shifted on the wheel. “I did not arrange that. I should like to have. I should have liked to be a person who could.”" },
    { t: 'set', fx: { flag: { s6NonnyRecord: true } } },
    { t: 'p', text: "“I saw your face.”" },
    { t: 'p', text: "“Yes. I expect that you did. I had no notice.”" },
    { t: 'p', text: "The first lights of Paoli came up ahead. She slowed for them." },
    { t: 'p', text: "“She is the one person in that house who has never asked me how I am,” she said. “She looks. And then she says what she sees. In May, at my mother’s table, she looked at me through the soup, and she said, ‘You look fed. Who has been feeding you.’ I said, ‘The state of Indiana, Nonny.’ She said, ‘Hm. It agrees with you.’”" },
    { t: 'p', text: "The courthouse went by on its square, dark, with white columns, and a lit clock on it." },
    { t: 'p', text: "“She did not mean the state,” Caroline said." },
    { t: 'p', text: "She turned north out of the square onto 37. When she spoke again her voice was smaller, and she was plainly finding it out as she said it." },
    { t: 'p', text: "“I have not told her anything. Not a word, about any of it. I have never had to tell her anything. I think that is what I should say that she is, if I were asked. She is the person I have not had to tell.”" },
    { t: 'p', text: "He did not make a joke about Indiana. He could have. It was right there, and it would have let them both off. He looked at the side of her face in the green light. She had her chin up as she did when she had said more than she had planned to." },
    { t: 'p', text: "“She’s the one who repeats your sentences back,” he said. “Without inflection.”" },
    { t: 'p', text: "Her head came around." },
    { t: 'p', text: "“I said that to you on the telephone. Last December, from that house.”" },
    { t: 'p', text: "“You said it was the most frightening thing a person can do.”" },
    { t: 'p', text: "“You remembered that.”" },
    { t: 'p', text: "“I keep the ones about who raised you.”" },
    { t: 'p', text: "She looked back at the road. She did not answer him, and she did not correct the verb. She drove for some time with that. The town fell behind them. Once she took her right hand off the gearshift and laid it on his knee, palm down, and then put it back to change gear." },
    { t: 'p', text: "The clock in the dash turned over." },
    { t: 'p', text: "“It is ten,” she said." },
    { t: 'p', text: "She had said it before he moved. He pushed his cuff back and found the crown of the Hamilton with his thumb and first finger, and wound it. It was twenty turns, in the passenger seat, on time. On Thursday he had wound it in this seat an hour and twenty minutes late, and she had watched him do it and had said nothing. Tonight she watched the road. Her lips were moving. She was counting under her breath, and she was not quite keeping it from him." },
    { t: 'p', text: "He finished." },
    { t: 'p', text: "“There,” she said." },
    { t: 'p', text: "He pulled the cuff down. The road ran on ahead of the lights, two lanes and a yellow line, with a field on either side. It was his turn. Nobody had said so. She had gone across that court in her socks for him, and she had told him what her grandmother was, and it sat in the car between them like something that had been put into his hands to hold. He knew what he had that was the same size." },
    { t: 'choice', id: 's6e07c4_teach', style: 'dialogue', prompt: "Nobody at home knows what the History major is for. Tell her.", options: [
      { tag: 'Flat', text: "“I’m going to teach. History. That’s what it’s for.”",
        fx: { flag: { s6ToldTeach: 'flat' }, log: "Sat Oct 9, the road north. I told Caroline I'm going to teach history." },
        blocks: [
          { t: 'p', text: "“I’m going to teach,” he said. “History. High school, probably. That’s what the major’s for. It isn’t for law school, and it isn’t for nothing.”" }
        ] },
      { tag: 'The form', text: "“That form in February. I didn’t add History because I liked it.”",
        fx: { flag: { s6ToldTeach: 'form' }, log: "Sat Oct 9, the road north. I told Caroline what the form in February was for: I'm going to teach." },
        blocks: [
          { t: 'p', text: "“That form in February,” he said. “The second major.”" },
          { t: 'p', text: "“I recall the form. You were insufferable about the signature.”" },
          { t: 'p', text: "“I didn’t add History because I liked it. I do like it. That’s not why. I’m going to teach it. High school, probably. There’s a classroom on the other end of that form, and I’ve known that since before I signed it.”" }
        ] },
      { tag: 'What she has seen', text: "“You’ve watched me do it for a year. I’m going to do it for a living.”",
        fx: { flag: { s6ToldTeach: 'her' }, log: "Sat Oct 9, the road north. I told Caroline I'm going to teach: she has watched me do it for a year." },
        blocks: [
          { t: 'p', text: "“You’ve watched me argue with Lincoln for a year,” he said. “At that table. In Wells. I’m going to do that for a living. History. High school, probably. With people who haven’t read as much as Lincoln.”" }
        ] }
    ] },
    { t: 'p', text: "He heard it in the car. He had said it in his own room a week ago, with the door shut. It did not sound any smaller for having been said before." },
    { t: 'p', text: "She was not surprised. She did not act out being surprised for his sake, either. She nodded once at the windshield." },
    { t: 'p', text: "“Yes,” she said." },
    { t: 'p', text: "Then she said, “Of course you are. I have watched you take an argument apart on that table and hand it back to its owner assembled better than he brought it. You do it to Mr. Zhou weekly. You have done it to me, and I did not thank you. I wondered when you would notice that it was a trade.”" },
    { t: 'p', text: "“A while ago.”" },
    { t: 'p', text: "“And you have been sitting in an accounting lecture ever since, like a man waiting out a rain delay.” She said it gently. Then she asked the plain thing. “Does your father know?”" },
    { t: 'p', text: "“No. Nobody at home.”" },
    { t: 'p', text: "She took that in. She did not tell him that he ought to, or when. She asked him something else instead, and it was a real question. “What would you give them first? On the first morning, with thirty of them looking at you.”" },
    { t: 'p', text: "He had never been asked. He found that he had the answer anyway, and had had it for some time. “The hailstorm. July of 1788. What a loaf of bread cost in Paris the next spring.”" },
    { t: 'p', text: "“Naturally. I had it from you the first time, when you were eighteen and very sure.” She nearly smiled. “They will remember the bread when they are forty. I do.”" },
    { t: 'p', text: "“I’d like to be the one who tells my dad,” he said. “Not you, and not by accident.”" },
    { t: 'p', text: "“Then I shall not say it in front of him. Nor in front of your mother, who would have it out of me in a minute and a half.” She drove a little way farther. He saw her decide to say the next thing, and then say it, with his name at the front of it." },
    { t: 'p', text: "“Wes. Thank you for telling me before you told him.”" },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'p', text: "“Yeah,” he said. It was not much of an answer. It was all that would come out level." },
    { t: 'p', text: "She was the second. A week ago tonight he had said the same sentence to a girl in a quarter-zip who was sitting backward on his desk chair, and that girl had told him that he had been running a car he had not entered. *Before you told him* was true. He let it stand. He knew exactly what it was standing in front of." },
    { t: 'p', text: "Mitchell went by, a stoplight and a gas station. North of it the road emptied. There was not another pair of headlights in either direction, and the fields gave way to woods, and here and there a cut where the limestone showed white in the lights." },
    { t: 'p', text: "She had both hands on the wheel. She spoke as she did when she was reading him a schedule, and he had learned in thirteen months that it was the voice she kept for the things that mattered most." },
    { t: 'p', text: "“There is a place past the quarry road,” she said, “where the state has closed an overlook. I noticed it on the way down. There is a chain across the entrance.” She did not look at him. “The chain is on one post.”" }
  ],
  next: 'the_overlook'
});
