// S6E09 second_hand — "Second-Hand" — TIER-1 (Group A). sc 4, target ~1,500.
// MON Oct 18, 2010. (1) CUTAWAY, exterior, 6:10 PM, Kappa Rho chapter dinner (S6E09-11): Bernie announces it; Caroline: "How lovely for him." (same
//   three words, same pitch); KASIA LOOKS, the length of the salt; says nothing; third talk is E10.
// (2) 11:35-11:52 PM, call #157 (his; third floor front; Tack's note inside the door under the tape). c4 s6e09c4_secondhand (got | good | wait) -> s6SecondHand.
// FIXED, every option (the true exchange; exterior; no contractions): "I know that he did. He held the telephone up to show me that he had." /
//   "I wrote it to him. I did not write it to you. I should like you to keep those apart, if you are able, because I am finding that I can." /
//   "It worked on me. For about a second." / "Yes. It is meant to work." / "I am sorry that it does." ("I am sorry that", about a fact; not a plain apology.)
// RECEIVED (vulnerability rule): he tells her which second; "Thank you for telling me which second." Nothing clever after it.
// One line keyed to s6DinnerForward (love | ha | late): what Reid showed her of his reply.
// FLAG NOTE: the sheet's `s6KasiaLook` COLLIDES with S6E03's s6KasiaLook ("meet"); this scene sets `s6KasiaDinnerLook` instead.
// Effects: s6KasiaDinnerLook, s6SecondHand, calls.count +1 (-> 157). No caroline stat. NEVER: endorsing the cover; Kasia speaking; Reid on the call; the dinner scheduled.
PART('second_hand', {
  title: "Second-Hand",
  location: "Kappa Rho · the dining room",
  time: 'Mon Oct 18, 2010 · 6:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "6:10 PM · Kappa Rho, chapter dinner" },
    { t: 'p', text: "Forty women at three long tables, in the good sweaters that Monday required, under a chandelier that had been dusted for Homecoming and would not be dusted again until spring. There was chicken. There were rolls in baskets with a napkin over them. At the head table the president was working through the announcements with a spoon held ready against a glass." },
    { t: 'p', text: "Bernie Travers had her news from Reid Halloran’s wall, as she had most of her news, and she gave it to her end of the middle table the way she would have given it the forecast." },
    { t: 'p', text: "“Wes Kincaid has a girlfriend,” she said. “It’s on Facebook. A Sig Theta. The one who calls the races on the radio.”" },
    { t: 'p', text: "A fork stopped. A junior two seats down said, “On *purpose*?” and a sophomore across from her said that she gave it until Thanksgiving, and was asked by a third whether she meant the girl or the concept. Somebody wanted to know what a person even called at a race. Bernie said that the girl had a show, an actual show, on Wednesdays, and that she had listened to it once by accident and it was good." },
    { t: 'p', text: "Caroline Whitlock sat mid-table in a navy cardigan with the pearls at her collar. She was cutting a piece of chicken into three, and she finished cutting it." },
    { t: 'p', text: "“How lovely for him,” she said." },
    { t: 'p', text: "It was the same three words that she had typed to a telephone at nine that morning, and she gave them the same pitch, level and warm and a little amused. Then she looked up the table. “Might someone pass the salt?”" },
    { t: 'p', text: "The salt started down. It went hand to hand, past the sophomore, past Bernie, who gave it along without breaking her sentence." },
    { t: 'p', text: "Kasia Kowalczyk sat across from Caroline and one place up, with the ring in and ink in the creases of her right hand. She had not said anything about the news. She had put her knife down when Bernie said the name. Now she looked at Caroline. She did it openly, across the rolls, for as long as it took a salt shaker to pass six women, and her face had nothing arranged on it at all." },
    { t: 'p', text: "Caroline met it. She met it for exactly as long as it is polite to look at a friend across a dinner table, which is not long. Her face did not ask for anything, and it did not give anything back. Then the salt arrived at her left hand. She said thank you to the girl who had brought it the last foot, and salted the chicken, and returned to her plate." },
    { t: 'p', text: "Kasia picked her knife back up. She said nothing. Between the two of them Bernie was telling the table that the show was called something with *laps* in it." },
    { t: 'set', fx: { flag: { s6KasiaDinnerLook: true } } },
    { t: 'card', kind: 'time', text: "11:35 PM · Lambda Nu, third floor front" },
    { t: 'p', text: "He had wound the watch at ten, on the bed, twenty turns. It had been right all day. He had noticed that it was right more times than a man ought to notice a watch." },
    { t: 'p', text: "Now he sat on the floor with his back against the bed frame and his knees up. From down there the inside of the door was at eye level, with the half of a paper plate under two strips of tape, and the carpenter’s capitals on it. ***GOOD D. ASK HER TWICE.*** He had asked her twice. That had been yesterday. He looked at it, and then he pressed the name at the top of his recents and put the phone to his ear." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Mon 11:35 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "She answered on the second ring. He heard a stair creak under her, and a door closed somewhere on her end, softly, by a hand that knew how. She was on the second-floor landing, then. He knew that stair by its sound." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock. Third floor. Door’s shut.”" },
    { t: 'p', text: "“Then we are both indoors, and it is not yet midnight. We are improving.” A pause, a short one. “You had a public day.”" },
    { t: 'choice', id: 's6e09c4_secondhand', style: 'dialogue', prompt: "It has been on your phone since 9:31 this morning, in quotation marks. She does not know yet that you are going to raise it.", options: [
      { tag: 'Say it', text: "“I got your invitation. Second-hand.”",
        fx: { flag: { s6SecondHand: 'got' }, log: "Mon Oct 18, call #157. I told her I'd gotten her dinner invitation second-hand, from Reid." },
        blocks: [
          { t: 'p', text: "“I got your invitation,” he said. “Second-hand.”" },
          { t: 'p', text: "He had meant it to come out dry. It came out about half dry. She heard the other half, and she did not pretend that she had not." }
        ] },
      { tag: 'Sideways', text: "“You’re good at it.”",
        fx: { flag: { s6SecondHand: 'good' }, log: "Mon Oct 18, call #157. I told her she was good at it. She knew what I meant." },
        blocks: [
          { t: 'p', text: "“You’re good at it,” he said." },
          { t: 'p', text: "He did not say at what. There was a silence in which she could have asked, and she did not waste either of their time by asking." },
          { t: 'p', text: "“The dinner,” she said." },
          { t: 'p', text: "“The dinner.”" }
        ] },
      { tag: 'Wait', text: "Tell her about the day. Let her get there.",
        fx: { flag: { s6SecondHand: 'wait' }, log: "Mon Oct 18, call #157. I talked about my day and stopped. She raised the dinner line herself." },
        blocks: [
          { t: 'p', text: "“Pretty public,” he said. “Gabe read it off Rhett’s laptop at breakfast. Twice. Juice gave a eulogy. I went to class and learned about a bank.” He heard himself run out. “That’s about it.”" },
          { t: 'p', text: "He stopped there. The line stayed open between a landing and a floor." },
          { t: 'p', text: "“He sent it to you,” she said." },
          { t: 'p', text: "It was not a question. He said, “Yeah.”" }
        ] }
    ] },
    { t: 'p', text: "“I know that he did,” Caroline said. “He held the telephone up to show me that he had.”" },
    { t: 'if', cond: "f.s6DinnerForward === 'love'", then: [
      { t: 'p', text: "“And he showed me your answer. You wrote that you would love to. I read the pronoun, Kincaid. I expect that you did as well.”" }
    ], else: [
      { t: 'if', cond: "f.s6DinnerForward === 'ha'", then: [
        { t: 'p', text: "“And he showed me your answer. It was two words long. He took them for enthusiasm. I did not correct him.”" }
      ], else: [
        { t: 'p', text: "“And he showed me your answer, when it came. It took you an hour and six minutes. He did not count the hour. I did.”" }
      ] }
    ] },
    { t: 'p', text: "He heard her breathe. It was one breath, let out through the nose, the kind she took before she read something aloud." },
    { t: 'p', text: "“I wrote it to him,” she said. “I did not write it to you. I should like you to keep those apart, if you are able, because I am finding that I can.”" },
    { t: 'p', text: "He looked at the paper plate on the door. He could have told her that he had kept them apart. He had, by about ten of ten. That was not the whole of it, and she had not rung off, and he was tired of handing her the part of a thing that was easy to carry." },
    { t: 'p', text: "“It worked on me,” he said. “For about a second.”" },
    { t: 'p', text: "She did not turn it. He had given her room to. She could have said that she had not sent it to him, which was true, or that a second was not long, which was also true, and she did not say either." },
    { t: 'p', text: "“Yes,” she said. “It is meant to work.”" },
    { t: 'p', text: "Then her voice went lower than a landing required." },
    { t: 'p', text: "“I am sorry that it does.”" },
    { t: 'p', text: "He let that be all that it was. It was a sentence about a fact. She was not asking him to say that it was all right, and he was not going to tell her that it was." },
    { t: 'p', text: "“It was the second where I was just some guy you were happy for,” he said. “I read it and I thought, she’s glad. That’s all. It was gone by the next line. I’m not asking you to do anything about it.”" },
    { t: 'p', text: "The stair creaked again. She had sat down on it. He knew the sound of her sitting down on a step. He had sat one below her on a different set not twenty-four hours ago." },
    { t: 'p', text: "“Thank you,” Caroline said, “for telling me which second.”" },
    { t: 'p', text: "She did not put anything clever after it. Neither did he. They stayed on the line with it for a while, a few hundred yards of Jordan Avenue apart, and he listened to the Kappa Rho house settle around her, and it was not uncomfortable." },
    { t: 'p', text: "“Teo’s putting a leaf in the table,” he said eventually. “Friday.”" },
    { t: 'p', text: "“So I understand. I have also been told about the arm of the couch.” Some of the dryness had come back, like color. “Bernadette has spies. I believe that one of them is your Mr. Fairbanks, and that he is paid in cookies.”" },
    { t: 'p', text: "“What are you going to do about the arm?”" },
    { t: 'p', text: "“I am at the Faculty Council tomorrow, all afternoon, for Pohl,” she said, which was not an answer, and which he took as one. “They intend to vote upon the calendar. I shall have filed by evening. After that I may come and be insufferable about it.” A beat. “Leave the library door open.”" },
    { t: 'p', text: "“It’s always open.”" },
    { t: 'p', text: "“Yes. That is rather the point of it. Did you wind your watch?”" },
    { t: 'p', text: "“At ten.”" },
    { t: 'p', text: "“On time. Twice running.” He could not tell from her voice what she made of that. “Go to sleep, Kincaid. You have had four hours, by my arithmetic, and tomorrow is a Tuesday.”" },
    { t: 'p', text: "She hung up first. He took the phone away from his ear and looked at it. *Seventeen minutes.* It was the one hundred and fifty-seventh. He had not set out to keep that count, any more than a man sets out to know how many stairs are in his own house." },
    { t: 'p', text: "He did not sleep at once. He lay on top of the covers with the lamp off and the door in front of him, and he could not read the plate in the dark, and he did not need to." }
  ],
  next: 'session_eight'
});
