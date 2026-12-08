// S4E01 the_window — "A Window" — TIER-1 (Group A, the desk). Wed Mar 10, 3:15-6:40 PM.
// ★ s4e1c3_window sets the place (KIRKWOOD canon: an unbranded coffee shop's window counter / WELLS: the bench beside the bronze
// Herman B Wells, Old Crescent / GATES: through the Sample Gates and around, no destination). ~300 words of each road are place-specific
// (option.blocks); the talk is common. DECISIONS: a public meet-up, overwhelmed that she is no longer restricted; the standing lunches
// agreed (s4e1c4_lunch; Tue/Thu 12:15, the Commons, the table under the clock; first one tomorrow); fixture-1 interior on every road
// ("just their schedules lining up"); hugRationalized re-filed in one sentence, uncorrected; Dani passes ~5:10 on every road (half a
// second of her face; "she saw us"; Caroline does not see); s4e1m2_kCall at 6:31 ("Hey, Soul Sister"; Kelsey's lines per B's brief);
// ruling 3 verbatim at 6:40: "The desk will not ring tonight. You are spoken for after seven. The desk can tell time." Wes goes directly
// to Teter. No touch. "Kincaid" only. No meter moves. Flags: s4e1Window, s4e1LunchHow, s4e1KCall.
PART('the_window', {
  title: "A Window",
  location: "Kirkwood Avenue and the Old Crescent",
  time: 'Wed Mar 10, 2010 · 3:15 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had told her at the Union door, at half past one, in front of Bernie and Kasia and a tray of somebody’s cold fries: three-fifteen, and where. He had said it fast, the way you give directions to somebody who already knows the town, so that it would sound like nothing. Bernie had looked at Kasia. Caroline had said “Noted,” and gone." },
    { t: 'p', text: "Kelsey had come and gone since then with her index card, and the house had gone back to its afternoon. He had the card in his back pocket. He had an hour and three-quarters, and then four, and the four were spoken for." },
    { t: 'choice', id: 's4e1c3_window', style: 'action', prompt: "*Three-fifteen. You told her where.*", options: [
      { tag: 'Window', text: "The window seat on Kirkwood.",
        fx: { flag: { s4e1Window: 'kirkwood' }, log: "Wed Mar 10. Met Caroline in the afternoon. A window seat on Kirkwood." },
        blocks: [
          { t: 'card', kind: 'location', text: "Kirkwood Avenue · 3:15 PM" },
          { t: 'p', text: "The coffee place was halfway down the block from the gates, a narrow room with a long counter and a chalkboard nobody had erased since the fall, and a girl with a ring through her eyebrow steaming milk as if it had insulted her. Along the front window ran a high ledge with two stools pulled up to it, facing the street. He had walked down from Jordan too fast and got there at five past. He put his coat on one stool and sat on the other, and watched Kirkwood go downhill toward the square: bikes chained to everything, a guy in shorts in March because it was not freezing, two girls in Uggs carrying a lamp between them as if it were wounded." },
          { t: 'p', text: "He saw her before the door did. She went by outside the glass in the camel coat, not looking in, a yard from him with the window between, and then the bell over the door went, and she was at the counter ordering something that took her two full sentences and made the girl with the eyebrow ring look at her with respect." },
          { t: 'p', text: "She came over with the cup in both hands. He moved his coat. She got up onto the stool the way she got into the Saab, all at once and correctly, and set the cup on the ledge, and looked out through the glass at Kirkwood Avenue at a quarter past three on a Wednesday, with people going by it who could see her if they turned their heads." },
          { t: 'p', text: "“Item one,” she said, to the window." },
          { t: 'p', text: "He did not know what that meant yet. He found out at four." }
        ] },
      { tag: 'Bench', text: "The bench by the Wells statue.",
        fx: { flag: { s4e1Window: 'wells' }, log: "Wed Mar 10. Met Caroline in the afternoon. The bench by the Wells statue." },
        blocks: [
          { t: 'card', kind: 'location', text: "The Old Crescent · 3:15 PM" },
          { t: 'p', text: "Herman B Wells sat at one end of his bench in the Old Crescent in bronze, in a suit, with his hand up, the way he had sat there through every football weekend and every freshman who had climbed into his lap for a picture: as if he had just seen somebody he knew across the lawn and was about to call out to them, and had been about to for years. The limestone buildings stood around him at a respectful distance. A squirrel was going through a trash can with the seriousness of an auditor." },
          { t: 'p', text: "Wes got there at five past with two coffees from the Union in a cardboard tray and stood holding them, because sitting down on the bench next to a statue by yourself felt like something you would have to explain." },
          { t: 'p', text: "She came along the path from the gates in the camel coat. She took one of the coffees out of the tray without asking which, because she knew which, and looked at the bench, and at the man on it, and at his hand." },
          { t: 'p', text: "“We are interrupting a man,” she said." },
          { t: 'p', text: "“He doesn’t mind. He ran this place for a quarter of a century. He’s seen worse.”" },
          { t: 'p', text: "“Then we shall sit at the other end and not look at him.” She sat. She put both of her hands flat on the slat beside her, as if the bench might go somewhere. “Item one,” she said, to the lawn." },
          { t: 'p', text: "He did not know what that meant yet. He found out at four." }
        ] },
      { tag: 'Gates', text: "The Sample Gates, and around.",
        fx: { flag: { s4e1Window: 'gates' }, log: "Wed Mar 10. Met Caroline in the afternoon. Through the Sample Gates and around." },
        blocks: [
          { t: 'card', kind: 'location', text: "The Sample Gates · 3:15 PM" },
          { t: 'p', text: "The gates stood where Kirkwood ran into campus, two limestone pillars and their wings with the town on one side and the Old Crescent on the other, and everybody who had ever had a picture taken at IU had had it taken there. He was there at five past with two coffees in a cardboard tray, leaning on the stone on the town side, which felt like the right side to wait on." },
          { t: 'p', text: "She came down Indiana Avenue in the camel coat, on time to the minute, and took one of the coffees out of the tray without asking which, because she knew which." },
          { t: 'p', text: "“Where are we going?”" },
          { t: 'p', text: "“Nowhere.”" },
          { t: 'p', text: "She considered it, the way she considered a headline. “The desk has never been nowhere,” she said. “Lead on.”" },
          { t: 'p', text: "So they went through the gates and down Kirkwood toward the square, past the bars with their doors propped open to the mild air and the record store and a man selling incense off a card table, and turned at the bottom and came back up the other side, and went through the gates again and along the walk past the Student Building and around the edge of Dunn Meadow, where somebody was throwing a Frisbee for a dog that did not want it, and back, and then again. They did not stop anywhere. They had nowhere to stop, which was the point." },
          { t: 'p', text: "“Item one,” she said, at the corner by the gates, the second time round, looking in through the window of a pizza place at a booth with nobody in it." },
          { t: 'p', text: "He did not know what that meant yet. He found out at four." }
        ] }
    ] },
    { t: 'p', text: "It was the first afternoon since August that was not something else." },
    { t: 'p', text: "He worked it out somewhere in the first ten minutes, while she was taking the lid off her coffee to let it cool and putting the lid back on because it had cooled too fast. Everything they had had since August had been something else first. A call at an hour she set, counted. A study group with Lincoln for a chaperone. A Wednesday table she left at one o’clock sharp to sign a book. A stair. A pay telephone on Tenth Street at two in the morning. A registered function, with a guest list and a sign. All of it had been late, or listed, or stolen from somebody’s rule. This was a quarter past three on a Wednesday in daylight, and nobody had it written down." },
    { t: 'p', text: "He kept checking anyway. He caught himself at it twice: a look at the street for a boy in a parka with a clipboard. In December Cole Mahler had told him on a deck in Carmel that a Zeta pledge kept a clipboard, and that his Tuesdays were on it. There was no parka. There was a woman with a stroller and a guy on a skateboard eating an apple. It was allowed. He checked again." },
    { t: 'p', text: "“I keep waiting for somebody to tell us to leave,” he said." },
    { t: 'p', text: "“Who?”" },
    { t: 'p', text: "“I don’t know. Somebody with a clipboard.”" },
    { t: 'p', text: "“The desk has met everybody in this town with a clipboard,” she said. “None of them are here. The desk looked.” She held the cup with both hands. She looked down at them, holding it. “**The desk is not accustomed to being without a schedule. It has found that it does not know what to do with its hands.**”" },
    { t: 'p', text: "She showed him: both of them, around the cup, holding on. Then she put the cup down and did not know what to do with them again, and put them in the pockets of the coat, and took them out." },
    { t: 'p', text: "“There’s a board at the house,” she said. “By the door. Name, destination, time out, time back. The pledge column had a box for the escort. It has been painted over since Saturday, in a white that does not match. The desk signed itself out at five past three. It wrote down a time out. It left the time back empty.” She turned the cup a quarter turn on the ledge, the way you would turn a valve. “Nobody has telephoned to ask.”" },
    { t: 'p', text: "“Nobody’s going to.”" },
    { t: 'p', text: "“No.” Then, in her own voice, out of the desk’s, the way she spoke only when the desk could not carry a thing by itself: “I could go to the library at midnight. I won’t. But I *could.*”" },
    { t: 'p', text: "He laughed, and she looked pleased that he had, and then pleased with herself, and then she took a drink of the coffee to put a stop to all of it." },
    { t: 'p', text: "“You could sit in the Union till it closes.”" },
    { t: 'p', text: "“The desk has sat in the Union until one o’clock every Wednesday since September. It is very familiar with the Union. It would like to see the Union at two.”" },
    { t: 'p', text: "“It’s the same.”" },
    { t: 'p', text: "“It is *not* the same, Kincaid. At two the desk would not be leaving it.”" },
    { t: 'p', text: "“What else?”" },
    { t: 'p', text: "She thought about it seriously, as she thought about everything. “The desk could walk into a building without looking first to see who was in it.” A pause. “The desk could wear the wrong shoes.”" },
    { t: 'p', text: "“You don’t own the wrong shoes.”" },
    { t: 'p', text: "“The desk could *acquire* the wrong shoes, Kincaid. That is the point. The point is the option.”" },
    { t: 'p', text: "He was as bad as she was. He kept noticing it. He kept noticing the noticing. It came up through him every few minutes like hiccups: that she was on the other stool, or the other end of the bench, or a step ahead of him on the curb, at a quarter to four in the afternoon, and that a person could see it from the street, and that the person would see two people with coffee, which was what it was. Every time it came up he made himself sit in it a second longer before he let it go, the way you hold your hand under a tap to be sure it has run warm." },
    { t: 'p', text: "At twenty to four a girl from her pledge class went by, a Kappa Rho girl with a ponytail and a Kelley binder against her chest, and saw them, and lifted the hand that was not holding the binder. Caroline lifted hers back. The girl kept going. That was all that happened. Nobody stopped. Nobody wrote anything down. Caroline watched nothing happen with the face he had seen her wear for a fire drill: polite, upright, waiting for the bell that meant it was over, and the bell not coming, because there was no fire." },
    { t: 'card', kind: 'time', text: "4:00 PM" },
    { t: 'p', text: "At four she took out the black notebook, the one with no dates in it, and opened it to a page near the back, and turned it round on her knee so he could read it. She had made a list. Of course she had." },
    { t: 'p', text: "It said, in her hand, in ink:" },
    { t: 'p', text: "***1. Sit somewhere with a window.***" },
    { t: 'p', text: "***2.***" },
    { t: 'p', text: "There was nothing after the two. She had put the period in." },
    { t: 'if', cond: "f.s4e1Window === 'kirkwood'", then: [
      { t: 'p', text: "He looked at it, and at the glass in front of them, and at Kirkwood on the other side of it. “That’s done, then.”" },
      { t: 'p', text: "“It is in progress. The desk will tick it on the way out.”" }
    ] },
    { t: 'if', cond: "f.s4e1Window === 'wells'", then: [
      { t: 'p', text: "He looked at it, and at the lawn, and at the bronze man at the far end of the bench with his hand up. “This is a bench.”" },
      { t: 'p', text: "“The desk is aware it is a bench. The desk will count it as a draft.”" }
    ] },
    { t: 'if', cond: "f.s4e1Window === 'gates'", then: [
      { t: 'p', text: "He thought of the pizza place, the empty booth, the glass. “You keep looking in windows.”" },
      { t: 'p', text: "“The desk has passed forty-one of them since three-fifteen. It is counting them as partial.”" }
    ] },
    { t: 'p', text: "“What’s two?”" },
    { t: 'p', text: "“**The desk is working on two.**”" },
    { t: 'p', text: "She closed the notebook before he could think of anything for it." },
    { t: 'p', text: "Then she asked about tonight, which she had been going to do since three-fifteen; he could see her get there by stages, like a reporter coming round to the question she had actually come for. She asked it as the desk asked about Kelsey, which was the way a beat reporter asks about a story she follows closely and likes: with interest, and in order. What was the program. He did not know the program. He took the index card out of his back pocket and gave it to her." },
    { t: 'p', text: "She read it. ***BIRTHDAY PART TWO. 7:00 PM. TETER. BRING NOTHING.*** The last two words had been underlined twice." },
    { t: 'p', text: "“The desk admires the underlining.”" },
    { t: 'p', text: "“I asked her not to tell me the rest.”" },
    { t: 'p', text: "“Good. A source should not know the shape of the story in advance. It ruins the quotes.” She gave him the card back by the corner. “Will she sing?”" },
    { t: 'p', text: "“Probably. Badly.”" },
    { t: 'p', text: "“The desk hopes so. A birthday that is sung well is a performance. One that is sung badly is a present.” She thought about it. “On Tuesday, at the party—” she said, and stopped, and finished somewhere else: “—Travis Arnett told the desk you were a catcher. He said one can tell by the feet.”" },
    { t: 'p', text: "Tuesday came back for a second with the word, the porch and the cold wool of the coat, and he filed it where he had filed it Tuesday night at the sink: good friends, the kind of thing you didn’t say in front of people. It went back into its place without any trouble." },
    { t: 'p', text: "“He’s right,” Wes said. “You can.”" },
    { t: 'p', text: "“The desk looked. It could not tell.” She drank the last of the coffee and set the cup down and looked at her hands again, which had nothing to hold now, and folded them. “The desk is going to want this again,” she said. “Not *this.* A version of this that can be scheduled. The desk does better with a schedule. It has just discovered that about itself, at some expense.”" },
    { t: 'choice', id: 's4e1c4_lunch', style: 'dialogue', prompt: "*A version of this that can be scheduled.*", options: [
      { tag: 'Schedules', text: "“Tuesdays and Thursdays. Our schedules line up.”",
        fx: { flag: { s4e1LunchHow: 'line' }, log: "Wed Mar 10. Caroline and I agreed to lunch Tuesdays and Thursdays. Our schedules line up." },
        blocks: [
          { t: 'p', text: "“Tuesdays and Thursdays,” he said. “Our schedules line up.”" },
          { t: 'p', text: "He believed it as he said it, because it was true: he was out of class by noon both days, and she came out of Ballantine at noon both days, which he knew because he had seen her come out of it. He had never looked it up. He just knew it, the way you know which stair creaks." },
          { t: 'p', text: "“They do line up,” she said. “**The desk checked.**”" }
        ] },
      { tag: 'Until', text: "“Every Tuesday and Thursday until somebody graduates.”",
        fx: { flag: { s4e1LunchHow: 'grad' }, log: "Wed Mar 10. Caroline and I agreed to lunch every Tuesday and Thursday until somebody graduates." },
        blocks: [
          { t: 'p', text: "“Every Tuesday and Thursday,” he said, “until somebody graduates.”" },
          { t: 'p', text: "“**That is a long schedule, Kincaid.**”" },
          { t: 'p', text: "“It’s a long time till somebody graduates.”" },
          { t: 'p', text: "She looked at him for as long as it took to read a short paragraph twice. “**The desk accepts the terms.**”" }
        ] },
      { tag: 'Her call', text: "Let her propose it.",
        fx: { flag: { s4e1LunchHow: 'hers' }, log: "Wed Mar 10. Caroline proposed a standing lunch. I seconded it." },
        blocks: [
          { t: 'p', text: "He waited. She had come to the edge of something, and she liked to be the one who went over it." },
          { t: 'p', text: "She sat up straighter, which on her was a gavel. “**The desk proposes a standing item. Tuesdays and Thursdays. Twelve-fifteen. The table under the clock in the Commons, because it is never taken; the clock is too loud.**”" },
          { t: 'p', text: "“Seconded.”" },
          { t: 'p', text: "“**This is not Lincoln’s table.**”" },
          { t: 'p', text: "“Then it carries.”" },
          { t: 'p', text: "“It carries,” she agreed, and wrote it down." }
        ] }
    ] },
    { t: 'if', cond: "f.s4e1LunchHow !== 'hers'", then: [
      { t: 'p', text: "“Twelve-fifteen,” she said. “The Commons. The table under the clock.”" },
      { t: 'p', text: "“Nobody sits there.”" },
      { t: 'p', text: "“Nobody sits there because the clock is too loud. It ticks as if it has been asked to testify. The desk can work under a loud clock.” She opened the notebook again and wrote it in, in ink, under the list, where there was room. “Tomorrow.”" }
    ] },
    { t: 'p', text: "“Tomorrow,” he said." },
    { t: 'p', text: "It was just their schedules lining up. That was all a standing lunch was: two people who ate at the same hour in the same building, and had noticed." },
    { t: 'card', kind: 'time', text: "5:10 PM" },
    { t: 'if', cond: "f.s4e1Window === 'kirkwood'", then: [
      { t: 'p', text: "The light went long down Kirkwood and turned the bricks the color of a flowerpot. At ten past five Dani went by outside the glass with Jess, heading toward the square, in the peacoat with the one button missing, talking with her hands. She looked in. It was the kind of look you give a window you are passing, and it found them, and he saw it find them: half a second of her face through the glass, a yard from his, and nothing on it at all. Then her back. She did not stop, or wave, or slow down. Jess kept talking." }
    ] },
    { t: 'if', cond: "f.s4e1Window === 'wells'", then: [
      { t: 'p', text: "The light went long across the Old Crescent and turned the limestone the color of weak tea. At ten past five Dani came along the path from Kirkwood with Jess, in the peacoat with the one button missing, talking with her hands. The path ran within ten feet of the bench. She looked over, the way you look at a statue you have passed a hundred times, and found them at the other end of it, and he saw it find them: half a second of her face, and nothing on it at all. Then her back. She did not stop, or wave, or slow down. Jess kept talking." }
    ] },
    { t: 'if', cond: "f.s4e1Window === 'gates'", then: [
      { t: 'p', text: "The light went long down Indiana Avenue and turned the gates the color of bread. At ten past five, coming back through them for the third time, they met Dani coming the other way with Jess, in the peacoat with the one button missing, talking with her hands. There was a pillar’s width between them. She saw them and he saw her see: half a second of her face, close enough to touch, and nothing on it at all. Then her back. She did not stop, or wave, or slow down. Jess kept talking." }
    ] },
    { t: 'p', text: "*She saw us,* he thought. He did not think anything after it." },
    { t: 'p', text: "Caroline had been looking at her notebook, and had not seen anyone." },
    { t: 'p', text: "The afternoon went on without asking. She told him about a professor of hers who said *irregardless* on purpose to find out who in the room would flinch, and how she had flinched, and how he had marked her down as a flincher in some book of his own. He told her about Teo’s laminated card of his mother’s rules for her minivan, which nobody had seen yet but which Teo had described, rule by rule, with the reverence of a man reciting a creed. She asked for rule five. He did not know rule five. She said the desk would await rule five as a nation awaits a verdict." },
    { t: 'p', text: "At twenty past six she asked him what time it was, and he told her." },
    { t: 'p', text: "“The desk has been here three hours.”" },
    { t: 'p', text: "“Is that bad?”" },
    { t: 'p', text: "“It is unprecedented.”" },
    { t: 'p', text: "“Is that bad?”" },
    { t: 'p', text: "“The desk has not decided,” she said, and he understood from the way she said it that she had, and that it was not bad, and that she was not going to enter it." },
    { t: 'card', kind: 'time', text: "6:31 PM" },
    { t: 'p', text: "His phone went off in his jacket with the first bars of “Hey, Soul Sister,” loud, the way Kelsey had set it, which was the way Kelsey set everything." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "KELSEY (SCOREBOARD) · incoming call", time: '6:31 PM' }
    ] },
    { t: 'p', text: "Caroline looked at the phone, and at him, and at the street, with exactly the same face for all three." },
    { t: 'choice', id: 's4e1m2_kCall', style: 'action', prompt: "*Kelsey. Out of lab.*", options: [
      { tag: 'Here', text: "Answer it where you sit.",
        fx: { flag: { s4e1KCall: 'table' } },
        blocks: [
          { t: 'p', text: "“Hey.”" },
          { t: 'p', text: "“*Are you on your way?* Don’t be early. Don’t be late. Be *exactly.*” He could hear the chemistry building around her, a door, somebody’s keys. Then she stopped. “Wait. Who’s that? Is that—is that *Caroline?* HI CAROLINE.”" },
          { t: 'p', text: "Caroline leaned an inch toward the phone, no more, and said in her clearest voice, the one for porches and parents, “Good evening, Kelsey.”" },
          { t: 'p', text: "“*Tell her she’s the best.* Bye. Seven.”" },
          { t: 'p', text: "She was gone. Caroline was already standing up, buttoning the coat from the bottom, all of the buttons." }
        ] },
      { tag: 'Step away', text: "Step away to take it.",
        fx: { flag: { s4e1KCall: 'outside' } },
        blocks: [
          { t: 'p', text: "He held up a finger, and got up, and took it a few steps off, with his back to her, to the curb, where the evening was coming down blue over the street." },
          { t: 'p', text: "“Hey.”" },
          { t: 'p', text: "“*Are you on your way?* Don’t be early. Don’t be late. Be *exactly.*”" },
          { t: 'p', text: "“I’m leaving in ten.”" },
          { t: 'p', text: "“*Exactly* ten?”" },
          { t: 'p', text: "“Exactly ten.”" },
          { t: 'p', text: "“Okay. Okay, because I’m doing the thing with the—never mind. You didn’t hear that. Don’t come *early,* bud. If you come early you’ll ruin a thing. Bye. Seven.”" },
          { t: 'p', text: "It took ninety seconds. When he turned round Caroline was already standing, with the coat buttoned from the bottom up, all of the buttons." }
        ] },
      { tag: 'Let it ring', text: "Let it ring. Call her back in a minute.",
        fx: { flag: { s4e1KCall: 'later' } },
        blocks: [
          { t: 'p', text: "He let it ring out. It took a long time; Kelsey had set that too. Then he got up and went a few steps off, to the curb, where the evening was coming down blue over the street, and called her back." },
          { t: 'p', text: "“*You let me ring.* Rude. Are you on your way? Don’t be early. Don’t be late. Be *exactly.*”" },
          { t: 'p', text: "“Ten minutes.”" },
          { t: 'p', text: "“Exactly ten. Rude. Love you. *Seven.*”" },
          { t: 'p', text: "When he turned round Caroline was already standing, with the coat buttoned from the bottom up, all of the buttons." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "She put her gloves on, one and then the other, and pressed the fingers down. She had the notebook in her pocket, with the list in it, and the period after the two, and under it, in ink, Tuesdays and Thursdays." },
    { t: 'p', text: "“**The desk will not ring tonight,**” she said. “**You are spoken for after seven. The desk can tell time.**”" },
    { t: 'p', text: "She was not hurt saying it, and she was not brave about it. She said it the way she said the time, because it was the time. It was a fact and she had filed it." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Tomorrow. Twelve-fifteen. The clock.” She looked once up the street and once down it, the way you look before you cross, though she was not crossing. “Good night, Kincaid.”" },
    { t: 'p', text: "“Night, Whitlock.”" },
    { t: 'p', text: "She went one way and he went the other. He did not watch her go. He had somewhere to be in twenty minutes, and it was across campus, and he walked it fast with his hands in his jacket and the index card in his back pocket, north past the dark Old Crescent and the lit library and up toward the Teter lights, which were on, all of them, in every window, the way dorms are at seven on a Wednesday." },
    { t: 'p', text: "It was a good afternoon. He was going to a better night." }
  ],
  next: 'birthday_two'
});
