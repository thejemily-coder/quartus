// S6E02 the_program — "The Program" — TIER-1 (Reid) ★ (S6E02-3: the cover worked; S6E02-6: "She's married to that paper."). Group C. sc 18, target 1,600, cap 1,700.
// Thu Sep 9, 2010, 12:10 to 1:05 PM. The Indiana Memorial Union, the Commons, a table by the window.
// In-episode read: s6KendraThree (go | stay), one clause. Lincoln: Caroline's 9:02 email (cc Wes), his 11:40 reply *Ambassador. Customary according to whom. Cite.*
//    (s6LincolnReads; lincoln.bond +1 guarded < 35). Hannah: Wes's 8 AM habit text; her reply in the sandwich line (s6HannahKendra; hannah.bond +1 guarded < 35).
// E1 READ P18: s6e1Habit (plain | more): whether a second line follows Hannah's reply.
// E1 READ P19 + P6: s6e1Union (play | flat | eat): Reid's call-back to last Friday's lunch; s6e1Cookout (step | stay; radar 8 | 9): where his eyes are
//    when the word comes. One marked region, two consecutive if-blocks; no stat change on any branch.
// m9 s6e02m9_noted (know | nothing) -> s6e2Hannah. m10 s6e02m10_program (play | flat | eat) -> s6e2Program; sets s6ReidProgram, s6CoverUsed.
// ★ verbatim: "Brother K is running a *program*." / "She's married to that paper." (Thursday only). One interior paragraph (the cover worked).
// Seam 17 -> 18: Hayes Albright's group text has been round the Zeta house since last night. Seam 18 -> 19: *Ten. The usual corner. I have the printed copy.* (1:02 PM).
// NEVER: Reid suspicious, sour or a fool; Reid on the physical side beyond "walked home"; Wes confirming a detail about Kendra; Kendra's name in Reid's mouth;
//    the column; Hannah told about Caroline; "avoid". reid.radar: no change. Reid "Brother K", "Care".
// S6E02-9 (user): Reid was at the lake for Labor Day weekend ONLY (Fri Sep 3 night to Sun Sep 5 night; E1: "The lake till Sunday night.") and is in
//    the Zeta house all fall. His stay-over complaint is SUNDAY night, which Wes saw from the porch and Reid already told him that night (her_own_room:
//    "I drove four hours with the good steaks in a cooler. She ate half of one and went home to work."), so here it is "You saw Sunday." Reid does
//    not know the piece is a column.
//    Akron (Sat Sep 25, per SERIES_CANON) is only a home-game tailgate. S6E02-14 seam: Wes's evidence for downstate is seen here twice: Reid's body settling at
//    this Union on Fri Sep 3 at *Pi Theta* (E1, published), and again today at *program*.
PART('the_program', {
  title: "The Program",
  location: "Bloomington · the Indiana Memorial Union, the Commons",
  time: 'Thu Sep 9, 2010 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    // In-episode read: s6KendraThree (go | stay). One clause.
    { t: 'if', cond: "f.s6KendraThree === 'stay'", then: [
      { t: 'p', text: "He sat through an eight o’clock on no sleep at all, straight from a kitchen on Tenth in yesterday’s shirt, and wrote down everything the man said, and could not afterward have told anyone what it was." }
    ], else: [
      { t: 'p', text: "He sat through an eight o’clock on three hours’ sleep, and wrote down everything the man said, and could not afterward have told anyone what it was." }
    ] },
    { t: 'p', text: "At two minutes past nine his phone had taken an email. It was from her, to Lincoln Zhou, and it had been copied to him. The subject line said *Customary.* It was four hundred words long, in five numbered paragraphs, and the fourth paragraph cited the minutes of the trustees’ own meeting by date and page, which she had gone and got. It began: *Mr. Zhou. I am told that you object to an adjective. Having looked, so do I. My reasons follow; the fourth is a citation, as I expect you will ask for one.* It was civil. It was very civil. It was the kind of civil that has been sharpened." },
    { t: 'p', text: "At eleven-forty the reply had come, to both of them. Wes read it at ten past twelve, standing in the line for a sandwich in the Commons with a tray against his hip. The Commons at that hour was everyone at the university with a one o’clock, eating as if lunch were a quiz. The light came in at the tall windows in long bars with the dust going round in them. Somewhere at the back a tray went over, and the room applauded it, as the room did every day." },
    { t: 'p', text: "The subject line said *RE: CUSTOMARY.* The body said, in full:" },
    { t: 'beat', text: "*Ambassador. Customary according to whom. Cite.*" },
    { t: 'p', text: "She had cited. She had cited in paragraph four, with the page. Lincoln had read paragraph four; Wes would have bet the house on it. He had read it and asked for it anyway, because that was what he had instead of a laugh, and because now there would have to be a second email, and Lincoln had been waiting all his life for somebody to write him a second email. Wes stood in the line and read it three times. It was the happiest email he had ever been copied on." },
    { t: 'set', fx: { flag: { s6LincolnReads: true } } },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "Then the phone moved again in his hand." },
    { t: 'p', text: "He had texted Hannah at eight, from the back of the eight o’clock, by habit. It was a habit. Since May he had told her what he did, plain, so that somebody alive had the true ledger and not the one he kept, which rounded. He had not told her for whom. He had told her the part that was his." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "kelley girl. wednesday. on purpose. that’s the bad part.", time: 'Thu 8:01 AM' },
      { from: 'hannah', text: "noted. the bad part’s the part you told me.", time: 'Thu 12:14 PM' }
    ] },
    // E1 READ P18 — s6e1Habit (plain | more): whether a second line follows hers. One block; both written.
    { t: 'if', cond: "f.s6e1Habit === 'more'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "was this one nice too. don’t answer. i know.", time: 'Thu 12:14 PM' }
      ] },
      { t: 'p', text: "The second one came in under the first, inside the same minute. Last Friday he had sent her a fourth line from the back row of an accounting section, *she was nice*, and she had written back that they usually were, and that that was the trouble. She had kept the line. She handed it back to him now with the answer already on it. He left that one where she had put it. It was the first that wanted something from him." }
    ], else: [
      { t: 'p', text: "That was all. She had answered it in her lunch, between whatever she was doing at Forest and whatever came next, and stopped where the answer stopped." }
    ] },
    { t: 'choice', id: 's6e02m9_noted', style: 'phone', app: 'sms', thread: 'hannah', prompt: "*the bad part’s the part you told me.*", time: 'Thu 12:15 PM', options: [
      { tag: 'Own it', text: "*i know*", sms: "i know",
        fx: { flag: { s6e2Hannah: 'know', s6HannahKendra: true }, log: "Thu Sep 9. Hannah said the bad part was the part I told her. I said I know." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "good. eat.", time: 'Thu 12:16 PM' }
          ] },
          { t: 'p', text: "Two words. One of them was a grade and the other was an order, and she had not wasted a letter on either." }
        ] },
      { tag: 'Nothing', text: "Read it twice. Send nothing.", noSend: true,
        fx: { flag: { s6e2Hannah: 'nothing', s6HannahKendra: true }, log: "Thu Sep 9. Hannah said the bad part was the part I told her. I read it twice and didn't answer." },
        blocks: [
          { t: 'p', text: "He read it twice. It did not get any kinder the second time, and it was not meant to. She had read four lines and found the one that was the point, as she would have found a pulse. He put the phone away." }
        ] }
    ] },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'p', text: "“Brother K!”" },
    { t: 'p', text: "Reid was at a table by the window with a tray for two men, waving the whole of one arm, as if Wes were a plane he was bringing in. He had the lake still on him: the tan, the white line where the sunglasses had been, a gray T-shirt gone soft at the neck. He had already bought Wes a cheeseburger. He had bought it, he said, because Wes could not be trusted with the menu." },
    { t: 'p', text: "Wes sat. Reid looked at him for a second with his whole face, the way he looked at a scoreboard when it was good news." },
    { t: 'p', text: "Hayes Albright had sent a group text round the Zeta house at twenty past twelve last night. By breakfast it had been round twice. Reid did not mention the text. He did not need to. He had the look of a man who had been handed a present in front of other people and could not wait to open it." },
    { t: 'p', text: "“Brother K,” Reid said again, softer, savoring it. “Thursday a Pi Theta. Wednesday a Kelley junior, off the *front steps,* Hayes says. Like a guy leaving church.”" },
    // E1 READ P19 + P6 — s6e1Union (play | flat | eat): his call-back to last Friday's lunch; s6e1Cookout (step | stay): where his eyes are when the word comes.
    { t: 'if', cond: "f.s6e1Union === 'flat'", then: [
      { t: 'p', text: "He shook his head. “‘It was a party,’ he says. Last week. ‘It was a party.’ That’s two parties.”" }
    ], else: [
      { t: 'if', cond: "f.s6e1Union === 'eat'", then: [
        { t: 'p', text: "He shook his head. “Last week he ate a tuna sandwich at me. Wouldn’t say a word. This week look at him.”" }
      ], else: [
        { t: 'p', text: "He shook his head. “Last week you said you learned from the best. I taught you *one.* One, Brother K.”" }
      ] }
    ] },
    { t: 'if', cond: "f.s6e1Cookout === 'stay'", then: [
      { t: 'p', text: "His eyes came down to Wes’s hands on the tray. They had done that at this Union last Friday, and before that on a lawn, over two chairs set a foot apart. On the lawn it had been a second. Last Friday it had been a moment, and it had ended in a chip. Today it was hardly a beat. Wes kept his hands where they were. He had learned on that lawn what keeping still was good for. The eyes came up again, easy, and the grin was all the way back before the word arrived." }
    ], else: [
      { t: 'p', text: "He picked up his sandwich, and he was looking at it, deciding where to start, when the word arrived." }
    ] },
    { t: 'p', text: "“Brother K is running a *program*.”" },
    { t: 'p', text: "He was delighted. It came off him like heat. He was proud of Wes the way an older brother is proud of a younger one who has finally done something the older brother understands." },
    { t: 'choice', id: 's6e02m10_program', style: 'dialogue', prompt: "“Brother K is running a *program*.”", options: [
      { tag: 'Play', text: "“It’s a pilot program. Funding’s uncertain.”",
        fx: { flag: { s6e2Program: 'play', s6ReidProgram: true, s6CoverUsed: true }, log: "Thu Sep 9, the Union. Reid said I was running a program. I said it was a pilot program and funding was uncertain." },
        blocks: [
          { t: 'p', text: "“It’s a pilot program,” Wes said. “Funding’s uncertain.”" },
          { t: 'p', text: "Reid put his head down on the table. He actually did it: his forehead on his forearm, next to the fries, shaking. When he came up his eyes were wet. “*Funding’s uncertain.* I’m telling Hayes. I’m telling the whole house. That’s going on the composite.”" }
        ] },
      { tag: 'Flat', text: "“It’s a Wednesday.”",
        fx: { flag: { s6e2Program: 'flat', s6ReidProgram: true, s6CoverUsed: true }, log: "Thu Sep 9, the Union. Reid said I was running a program. I said it was a Wednesday." },
        blocks: [
          { t: 'p', text: "“It’s a Wednesday,” Wes said." },
          { t: 'p', text: "“It’s a *Wednesday,*” said Reid, to the next table, which had not asked. “Every day of the week’s a day of the week to this guy. Thursday, Wednesday. What’s Friday, Brother K? What do we have on the calendar for Friday?”" }
        ] },
      { tag: 'Eat', text: "Say nothing. Eat.",
        fx: { flag: { s6e2Program: 'eat', s6ReidProgram: true, s6CoverUsed: true }, log: "Thu Sep 9, the Union. Reid said I was running a program. I ate my lunch and said nothing." },
        blocks: [
          { t: 'p', text: "Wes picked up the cheeseburger and ate some of it." },
          { t: 'p', text: "Reid watched him chew as if it were the finest answer he had ever been given. “Look at that. Nothing. Not one word.” He pointed a fry at him. “Still a gentleman. A *gentleman* with a *program.*”" }
        ] }
    ] },
    { t: 'p', text: "He wanted details. “Hayes says marketing. Hayes says she’s *sharp.* Hayes says you didn’t even look at the Zeta steps, you just walked her right on by like you were taking her to the car.” He leaned in. “So what’s she like?”" },
    { t: 'p', text: "“Hayes says a lot.”" },
    { t: 'p', text: "“Hayes says *everything.* That’s Hayes’s whole deal.” Reid sat back, beaming. “Fine. Don’t tell me. Don’t tell me anything. I’ll hear it from Hayes by dinner anyway.”" },
    { t: 'p', text: "He asked twice more and got nothing, and loved that too. Every no went into the same column as a yes. There was nothing Wes could have done at that table, short of telling him, that Reid would not have taken as proof." },
    { t: 'p', text: "Reid had never looked at him with less in it. That was the thing. Last Friday, at this Union, over a tuna sandwich, Wes had watched him say *Pi Theta* and set something down: the shoulders coming down, the arm along her chair going heavy. Today, at *program,* the rest of it went, and Wes watched it go and knew that he had come to lunch to watch it. There was no weight anywhere in Reid’s face now, nothing held back, nothing being kept an eye on." },
    { t: 'p', text: "It had worked. It had worked the first time, in under fifteen hours, on the one man it had to work on, and it would go on working, because every word of it was true. There had been a Kelley junior. There had been a front step. Wes had stood in a kitchen at midnight and picked the door, and here was the door, coming back to him across a lunch table as a joke he was being congratulated for. He had not known a thing could be a lie and have nothing false in it. He ate the cheeseburger. It was fine." },
    { t: 'p', text: "Reid ate a fry, and then three, and then his face changed by a degree, the way a man’s does when he moves on to his own news." },
    { t: 'p', text: "“Meanwhile,” he said, into the fries. “Meanwhile, Brother K. You saw Sunday. Four hours with the steaks in a cooler, I say stay, and she eats half of one and walks home to *work.* On a piece. Tuesday she’s on the desk till midnight. Last night she has to *file something,* and I call at ten and nothing. Nothing at ten.” He held up both hands. “I’m not complaining. I’m *observing.* She’s married to that paper. I’m the guy she’s seeing on the side.”" },
    { t: 'p', text: "He laughed at his own line. It was a good line and he knew it." },
    { t: 'p', text: "“She’s got, what, eleven inches on the school board. Some guy’s zoning thing. I don’t know.” He shook his head with enormous fondness. “I love her. She’s nuts.”" },
    { t: 'p', text: "Wes knew which Sunday. He had sat on a porch and watched her come down the Zeta walk alone. He knew which piece she had gone home to think about, and that its answer had been owed to Chicago, not to Ernie Pyle Hall. He knew which Tuesday, and which piece had been filed last night, and that it was not the school board, and where she had been at nine o’clock, and whose mouth she had had on hers in the dark where the paving stopped. Reid meant the *Daily Student*. There were two papers in her life, and Reid had heard of one." },
    { t: 'set', fx: { flag: { s6ReidObserved: true } } },
    { t: 'p', text: "Wes said, “It’s a lot of inches.”" },
    { t: 'p', text: "“It’s a *lot* of inches.” Reid looked at his watch, the big steel one, and stood, and stacked his tray on Wes’s. “Okay. Akron. Tailgate. I’m getting a cooler that plugs into the car, don’t ask me how, I don’t know how. Bring the program.”" },
    { t: 'p', text: "He put his hand on Wes’s shoulder on his way past, and left it there a second, heavy and fond, the whole weight of his arm in it. Then he was gone across the Commons, saying hey to two people by name." },
    { t: 'p', text: "Nothing in him had moved. Wes sat and felt the place on his shoulder where nothing had moved." },
    { t: 'p', text: "He was alone at the table with two trays. At two minutes past one the phone moved on the laminate." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Ten. The usual corner. I have the printed copy.", time: 'Thu 1:02 PM' }
    ] },
    { t: 'p', text: "A time, a place and a newspaper. It was the desk talking. He read it and could find nothing in it, and he read it again, and found that the nothing was a different shape from Monday’s nothing, and he could not have said how." }
  ],
  next: 'downstate'
});
