// S6E11 door_open — "Door Open" — TIER-1 (Group A). sc 15, target ~2,500. No heat. NO KISS; the library door is OPEN all night.
// THU Nov 4, 2010, 7:30-9:40 PM. Lambda Nu, the second-floor library. DECISIONS S6E11-7 (he tells her; she advises EXACTLY what to say; HE declines the
//   dinner himself; she helps by NOT PUSHING; she never runs Piper down), the plain-truths pact, bible 7.11 C (the fifth Reade column).
// Caroline EXTERIOR ONLY, no contractions; never the cover; says nothing of what Piper does or does not know; scripts NO false sentence.
// The library is NOT repeated: nothing happens tonight but reading. She makes no reference to Sunday's library or Monday's lot.
// THREADS: the fifth *Letter*, "The Election from Downstate" by E. Reade (authorship never said in the hall's hearing: "Reade", third person);
//   Marisol (green ink; off the page since E6) as a marginal note read out as written and answered aloud; the Greek Life email: ONE line of hers.
// HER SIX INSTRUCTIONS (sheet beat 6, hers, in order): tonight / what is true and yours / no reason you will have to remember / she likes him, twice /
//   a hamburger / do not apologize more than once. Then HOW SHE HELPS ("I shall not rescue the evening and I shall not propose another.").
//   REV-3 fold: he says the hamburger can be tonight (brother_k is in person, over the burger); she allows it.
// Her small true thing, unprompted (beat 8): the calendar, the ninth, "I did try."
// Hand-offs used exactly: Tue Nov 9, 7:30, Tallent (session_ten); "three people pretending" / "the fake one, with bread" (nineteen) on *whole*.
// c12 s6e11c12_dinner (plain | whole | mine) -> s6DinnerHelp. m12 s6e11m12_column (line | cut) -> s6e11Column.
// Effects: s6FifthColumn, s6ToldCarolineDinner, s6CarolineAdvised. No stat (her meters frozen at 43).
PART('door_open', {
  title: "Door Open",
  location: "Lambda Nu · the second-floor library",
  time: 'Thu Nov 4, 2010 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was Thursday, and on Thursdays the library was theirs, with the door open." },
    { t: 'p', text: "Somebody had wedged it with a folded pizza-box lid. He suspected Teo. The dictionary was on its stand by the window, where it had been since Sunday morning, and he was not going to be the one to move it." },
    { t: 'if', cond: "f.s6LibraryAnswer === 'name'", then: [
      { t: 'p', text: "He had said her name in this room. He sat down in it tonight with his back to the shelves and his face to the hall, and kept that where he kept the bead." }
    ], else: [
      { t: 'p', text: "He sat down with his back to the shelves and his face to the hall. The room was a room tonight. He let it be one." }
    ] },
    { t: 'p', text: "The house went by the door. Naveen passed with a laptop open on one arm, reading as he walked. Two sophomores carried a couch cushion toward the stairs and did not explain it. Somebody below had a game going, and every so often the floor took a thump from a man landing." },
    { t: 'p', text: "Caroline came up the front stairs at half past seven with the *Daily Student* folded under her arm. She said “Sully” to Sully on the landing, and he heard Sully say “Desk” back. She came in and did not touch the door. She sat down across the corner of the long table from him, where anyone in the hall could see the whole of both of them, and drew a sheet out of the fold of the newspaper." },
    { t: 'p', text: "“It runs today,” she said. “This is the proof as it came back from Chicago on Tuesday. It has been written on.”" },
    { t: 'p', text: "It was page eleven of *The Lakefront Weekly,* and across the top it said *A LETTER FROM DOWNSTATE.* Under that: *The Election from Downstate.* The byline was the usual one. She did not read the byline aloud. She had not once, in this room." },
    { t: 'p', text: "She read him the piece. She kept her voice at the pitch of two people going over homework, and she read it straight, without performing it." },
    { t: 'p', text: "Reade had spent Tuesday night in a college town in southern Indiana, in a room with a television in it. Reade did not say which room. Reade reported that the district had sent home a congressman whom it had sent to Washington five times, and that on the courthouse square nobody had looked surprised. *They had been telling anyone who drove down to ask,* Caroline read, *and nobody had driven down.*" },
    { t: 'p', text: "Then the piece turned north, as her pieces did. It was about Illinois after all. *Downstate is not a place. It is a direction in which Chicago declines to look, and on one night every two years it is obliged to, because that is where the other half of the arithmetic is kept.* Chicago had gone to bed on Tuesday without a governor, Reade wrote, and had been startled to learn that the reason lived three hours south of it and had a vote. The last paragraph was four sentences about a county clerk reading figures down a telephone, twice, to a stranger. The clerk was not named. Neither was the stranger." },
    { t: 'p', text: "He knew who the stranger was. He had watched her stand up to take them down." },
    { t: 'p', text: "“There is a note,” Caroline said. She turned the page a little so that he could see the margin. It was a scan, and the handwriting in it had come out gray. “I shall read it as written.” She read it in a flat, faithful voice. “*In green, which your printer will murder. Para 5: Chicago does not know what a county clerk is. One line? Also I laughed at ‘declines to look.’ Do not tell anyone. —M.*”" },
    { t: 'p', text: "“That’s Marisol.”" },
    { t: 'p', text: "“That is Marisol. I had not had her handwriting since September. I had begun to think that she had been replaced by an email address.” She uncapped her pen. She answered the margin aloud, as if it were in the room. “A county clerk is the person who counts. That is the line. It is nine words, and she may have the tenth back.” She wrote it in. “She laughed. I am putting that in a drawer.”" },
    { t: 'p', text: "She set the page down between them and put her pen across it." },
    { t: 'p', text: "“Your one note,” Caroline said." },
    { t: 'choice', id: 's6e11m12_column', style: 'dialogue', prompt: "The fifth *Letter.* You get one note, and she has asked for it.", options: [
      { tag: 'Keep', text: "“Keep ‘nobody had driven down.’ Don’t let anybody touch it.”",
        fx: { flag: { s6e11Column: 'line' }, log: "Thu Nov 4, the library, door open. The fifth Letter. My one note: keep “nobody had driven down.”" },
        blocks: [
          { t: 'p', text: "“Keep ‘nobody had driven down,’” he said. “Don’t let anybody touch it.”" },
          { t: 'p', text: "“It was not in danger.” She looked at the line again, however, and he saw her like it a second time. “But I shall tell her that it is guarded. Taken.”" }
        ] },
      { tag: 'Cut', text: "“Cut ‘on one night every two years.’ You’ve got the arithmetic doing that job already.”",
        fx: { flag: { s6e11Column: 'cut' }, log: "Thu Nov 4, the library, door open. The fifth Letter. My one note: cut “on one night every two years.”" },
        blocks: [
          { t: 'p', text: "“Cut ‘on one night every two years,’” he said. “You’ve got the arithmetic doing that job already.”" },
          { t: 'p', text: "She read the sentence without it, under her breath. Her pen came down and went through six words in one stroke." },
          { t: 'p', text: "“Yes. It was counting twice. I dislike that in other people.” She capped the pen. “It has run already, so the cut is for the file. Taken, all the same.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6FifthColumn: true } } },
    { t: 'p', text: "Juice went by the door with a bowl of cereal, and looked in, and saw a newspaper and two people and a pen. He kept walking. He had the look of a man who had been spoken to." },
    { t: 'p', text: "“I am told,” Caroline said, squaring the proof on the table, “that I have been found unfounded. It is in writing, from an office.”" },
    { t: 'p', text: "“Rhett read it to the kitchen.”" },
    { t: 'p', text: "“I expect that everyone’s president read it to a kitchen. It is that kind of document.” She did not say whether the office had been right. She folded the *Daily Student* in half and laid her hand on it. That was all that she had to say about the email, then or afterward." },
    { t: 'p', text: "He had a true thing. He had carried it since one in the morning, and he had told her in a parked car two weeks ago that he would bring her those. He looked at the open door first. The hall was empty as far as the stairs." },
    { t: 'p', text: "“I’ve got one,” he said. “It’s about Tuesday. Tallent.”" },
    { t: 'p', text: "She took her hand off the newspaper and waited." },
    { t: 'choice', id: 's6e11c12_dinner', style: 'dialogue', prompt: "Reid’s dinner: Tuesday the ninth, 7:30, the four of you. Piper asked you last night not to take her. Tell Caroline, and ask.", options: [
      { tag: 'Plain', text: "“Piper asked me not to take her. I said yes. I need help making it not happen.”",
        fx: { flag: { s6DinnerHelp: 'plain' }, log: "Thu Nov 4, the library. I told Caroline that Piper asked me not to take her to Reid's dinner, that I said yes, and that I needed help making it not happen." },
        blocks: [
          { t: 'p', text: "“Piper asked me not to take her,” he said. “I said yes. I need help making it not happen.”" },
          { t: 'p', text: "He gave her the reason in a line, because she was owed it. It was not about Reid. Piper liked Reid. She would not sit at that table for two hours while people pretended." }
        ] },
      { tag: 'Her words', text: "Give her Piper’s reason, in Piper’s words.",
        fx: { flag: { s6DinnerHelp: 'whole' }, log: "Thu Nov 4, the library. I told Caroline that Piper asked me not to take her to Reid's dinner, and gave her Piper's reason in Piper's words. I asked for help." },
        blocks: [
          { t: 'p', text: "“Piper asked me last night not to take her. I said yes.” He kept to her order, as he had on Sunday. “She said it’s not about Reid. She likes Reid. She said she won’t sit through an evening of three people pretending. She said that dinner’s the fake one, for two hours, with bread.”" },
          { t: 'p', text: "Caroline’s eyes closed for about as long as a blink takes, and opened." },
          { t: 'p', text: "“I said yes,” he said. “I need help making it not happen.”" }
        ] },
      { tag: 'Own it', text: "“I don’t want to sit through it either. That part’s mine, not hers.”",
        fx: { flag: { s6DinnerHelp: 'mine' }, log: "Thu Nov 4, the library. I told Caroline that Piper asked me not to take her to Reid's dinner, and that I didn't want to sit through it either. I asked for help." },
        blocks: [
          { t: 'p', text: "“Piper asked me last night not to take her, and I said yes,” he said. “It’s not about Reid. She likes him. She won’t sit at that table for two hours while people pretend.” He made himself say the rest. “I don’t want to sit through it either. That part’s mine, not hers. I need help making it not happen.”" },
          { t: 'p', text: "“I am glad that you divided it,” Caroline said. “People seldom say which part is theirs.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6ToldCarolineDinner: true } } },
    { t: 'p', text: "Caroline closed the proof. She folded it once along its old crease and put it back inside the newspaper, and then she had nothing in her hands." },
    { t: 'p', text: "“She is right to ask it,” she said. “I should not wish to sit through it either, and I am one of the three.”" },
    { t: 'p', text: "She left it there. She did not say what Piper knew or did not know, and she did not wonder about it aloud. She did not say one word that made Piper smaller. He had not thought that she would. He noticed it anyway." },
    { t: 'p', text: "“You are going to tell him yourself,” she said. It was not a question. “Then I shall tell you how, since I have known him longer. I have six. You may count them.”" },
    { t: 'p', text: "She held up her left hand and touched the thumb." },
    { t: 'p', text: "“Tell him tonight. Do not let him hear it from me, and do not let it wait until Tuesday has a reservation and a mood.”" },
    { t: 'p', text: "The first finger. “Say what is true and is yours. That Piper would rather not. That it is not about him. That you are not going to make her.”" },
    { t: 'p', text: "The second. “Do not give him a reason that you will have to remember. If it is true, you will not need to. If you find yourself building one, stop building.”" },
    { t: 'p', text: "The third. “Say that she likes him. She does. He will need to hear that part twice. He will not hear it the first time, because he will be busy being wounded.”" },
    { t: 'p', text: "The fourth. “Then offer him something that is only the two of you. A hamburger. He will take a hamburger with you over a tablecloth with anyone, and he will think that it was his idea by Saturday.”" },
    { t: 'p', text: "She closed the hand and opened it again for the last one." },
    { t: 'p', text: "“Do not apologize more than once. If you apologize twice he will start looking for what you did.”" },
    { t: 'p', text: "She put the hand down on the table. Every one of the six was a thing that he could say with a straight back. She had not given him a single sentence that was not so. He went over them once in his head, in order, and found that he would not be able to use her words for any of it. He would have to find his own. He thought that she had built it that way on purpose." },
    { t: 'p', text: "“What if the hamburger’s tonight?” he said. “I tell him over it.”" },
    { t: 'p', text: "She considered that. “Then you have improved on me, and you are not to tell him so. He is very much easier with something in his hands.”" },
    { t: 'p', text: "A door banged on the third floor. Somebody ran down the back stairs in socks." },
    { t: 'p', text: "“And you?” he said. “When he tells you.”" },
    { t: 'p', text: "“When he tells me, I shall say that it is a pity and that the restaurant will still be there.” She said it as she would have read him a correction. “I shall not rescue the evening, and I shall not propose another. He will wait for me to. I am usually the one who does. That is the whole of what I can do, and I am doing it.”" },
    { t: 'set', fx: { flag: { s6CarolineAdvised: true } } },
    { t: 'p', text: "He understood what that cost. She arranged things. It was her gift and her trade, and Reid had been leaning his whole weight on it for as long as Wes had known him, without knowing that it was there. She was going to stand still and let an evening fall over. It would be the smallest thing that anyone on the row did all week, and Reid would not see it happen." },
    { t: 'p', text: "“Thank you,” Wes said." },
    { t: 'p', text: "She did not wave it off. She did not say that it was nothing. She nodded, once, and let him have thanked her." },
    { t: 'p', text: "Then she looked at the pen on the table and turned it so that it lay along the grain of the wood." },
    { t: 'p', text: "“I opened that calendar on Tuesday because he asked me three times,” Caroline said. Her voice had dropped. “I chose the ninth because it was the farthest I could put it without his noticing. I should like you to know that I did try.”" },
    { t: 'p', text: "He had read the text on Tuesday at noon, in capitals, with *she OPENED IT* in the middle of it. He had thought of the date as Reid’s. He had not once thought of her on the other end of that conversation, with a boy asking for the third time and a week of squares in front of her, looking for the last one that she could defend." },
    { t: 'p', text: "“I know you did,” he said. “I do now.”" },
    { t: 'p', text: "His hand was on the table. He moved it four inches and laid it over hers, in full view of the door, and she let it stay for the length of a breath. Then she turned hers over under it, pressed once, and took it back." },
    { t: 'p', text: "A pledge went by the open door with a laundry basket on his hip. He was looking at the basket. He went on looking at the basket all the way to the stairs, with great discipline, like a man carrying soup." },
    { t: 'p', text: "Caroline watched him go. One corner of her mouth went in." },
    { t: 'p', text: "“Your house is being very good,” she said. “Somebody has spoken to them.”" },
    { t: 'p', text: "“Teo.”" },
    { t: 'p', text: "“Naturally.” She looked at the clock on the mantel. It said twenty to ten. She stood and put the *Daily Student* under her arm and took the camel coat off the back of the chair. “I have a list to finish. For your sister. It is typed. Do not ask to see it.”" },
    { t: 'p', text: "“How long is it?”" },
    { t: 'p', text: "“That is asking to see it.” She buttoned the coat. “It is as long as it needs to be. She is a guest, and I intend that she should be treated like one.”" },
    { t: 'p', text: "She went out past the pizza-box lid without touching the door. He heard her on the front stairs, at her ordinary speed, and Sully’s voice in the hall below saying “’Night, Desk,” and her answer, which he could not make out." },
    { t: 'p', text: "Nobody had kissed anybody. The door had been open all night, and half the house had walked past it, and there had been a newspaper on the table the whole time. He sat for a minute in the lamp with six things to say and none of the words for them. Then he looked at the Hamilton. It was nearly ten." }
  ],
  next: 'brother_k'
});
