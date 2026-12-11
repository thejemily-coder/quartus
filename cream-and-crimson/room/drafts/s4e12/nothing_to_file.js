// S4E12 nothing_to_file — "It'll Keep" — TIER-1 (Wes/Caroline). CALL #94. Briscoe 4N-12, the top bunk; Isaiah asleep below, a box
// already taped. Wed May 5, 11:59 PM – Thu 12:13 AM. Ten hours after the bench. He has told nobody (Q15).
// "Kincaid. Report the accounting." Four words. SHE HEARS IT AT ONCE (she does not go on to her next item; a second of nothing that
// is hers). "Are you well." / "Tired." / "That is not the word for it. The desk will not press." c7 s4e12c7_cant (exam | keep | silent;
// greyed: tell her, "It won't matter to her now."): on the first he gets as far as "Ruth Ann—" and THE LINE GOES STILL; he lands it
// on her pharmacology final; "How good." Q2: he cannot make himself. Q17: she is NOT SURE WHAT TO DO and does three things, none
// enough: does not close at her hour; reads him the WHOLE comics-page Item (the sentence that ended early last Thursday; the first
// complete desk sentence in eleven days); asks whether he has eaten, in new words. Fourteen minutes. The line held open SIX seconds.
// His lens: a gracious woman keeping a friendship in repair.
// NEVER: "Wes"; her asking about Ruth Ann; him saying it; "Noted."; "Eat, Kincaid."; the sweatshirt; tears.
// Flags: couldntTell, s4e12Cant, sheSawMisery. Stats: calls.count +1 (-> 94).
PART('nothing_to_file', {
  title: "It’ll Keep",
  location: "Briscoe Quad · 4N-12, the top bunk",
  time: 'Wed May 5, 2010 · 11:59 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He was on the top bunk in his clothes, on top of the blanket, with his shoes on. He had been there since a little after seven. Below him Isaiah slept the way he did everything, evenly and all the way through. At the foot of the bottom bunk a carton stood taped shut. It was the first one. The room had begun to come apart into the things two people had carried up to it in August." },
    { t: 'p', text: "He had not eaten since breakfast. He had not thought about it either, and that was how he knew how bad it was." },
    { t: 'p', text: "The phone was on his chest. He had been holding it there for an hour, so that when it rang it would ring into his shirt and not into the room." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 11:59 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid. Report the accounting.”" },
    { t: 'p', text: "“Friday at eight. Fine.”" },
    { t: 'p', text: "It was four words. On any night since December it would have been forty, and a complaint about depreciation, and she would have had the next item waiting behind it. She kept a list. He had heard it rustle." },
    { t: 'p', text: "The next item did not come. There was a second of nothing on the line, and it was hers, not his. He could tell them apart by now. His were holes. Hers were held, like a breath taken with the mouth shut." },
    { t: 'p', text: "“Are you well.”" },
    { t: 'p', text: "There was no question mark on it." },
    { t: 'p', text: "“Tired.”" },
    { t: 'p', text: "It was true. He had been tired on the bench, and walking the length of Kirkwood afterward with a newspaper in his back pocket and nowhere to take it, and tired on this bunk since seven. It was only not the whole of what he was." },
    { t: 'p', text: "“That is not the word for it.” A pause. He heard her decide something and then decide against it. “The desk will not press.”" },
    { t: 'set', fx: { flag: { sheSawMisery: true } } },
    { t: 'p', text: "At two o’clock that afternoon a girl in a gray dress had sat down in the middle of a bench and told him, in order, that she was stopping, and why. The why was at the other end of this telephone. It did not know it. Ruth Ann had said that she would tell Caroline herself and that she had not found the sentence. He could hear that she had not. Caroline had asked whether he was well in the voice of a person who believed she knew what kind of week he was having." },
    { t: 'p', text: "It was hers to know. It was about her. He looked at the ceiling, eighteen inches from his face, and opened his mouth." },
    { t: 'choice', id: 's4e12c7_cant', style: 'dialogue', prompt: "*He starts to tell her.*", options: [
      { tag: 'Start', text: "“Ruth Ann—”",
        fx: { flag: { s4e12Cant: 'exam', couldntTell: true }, log: "Wed May 5, call #94. I started to tell her. I got one name out and landed it on an exam." },
        blocks: [
          { t: 'p', text: "“Ruth Ann—” he said." },
          { t: 'p', text: "The line went absolutely still." },
          { t: 'p', text: "He had heard her telephone go quiet a hundred ways since December. This was not one of them. There was no pen in it, and no breath. It was the quiet of somebody standing very straight in a room with one hand on the back of a chair, waiting to be told a thing and meaning to take it well." },
          { t: 'p', text: "“—had her pharm final this morning,” he said. “She thinks it went.”" },
          { t: 'p', text: "A breath came down the line. It was one breath, let out." },
          { t: 'p', text: "“How good,” said Caroline." }
        ] },
      { tag: 'Almost', text: "“I had a thing to tell you.”",
        fx: { flag: { s4e12Cant: 'keep', couldntTell: true }, log: "Wed May 5, call #94. I told her I had a thing to tell her. She said to tell it. I said it would keep." },
        blocks: [
          { t: 'p', text: "“I had a thing to tell you,” he said." },
          { t: 'p', text: "The line went absolutely still. He had heard her telephone go quiet a hundred ways since December, and this was not one of them. There was no pen in it, and no breath. It was the quiet of somebody standing very straight in a room with one hand on the back of a chair." },
          { t: 'p', text: "“Then tell it.”" },
          { t: 'p', text: "It came very low. There was no desk in front of it at all. She sounded like a person who has asked for the bad news first and means to take it well." },
          { t: 'p', text: "He had the first word of it. It was a name. He lay there with it." },
          { t: 'p', text: "“It’ll keep,” he said." },
          { t: 'p', text: "A breath came down the line, one, let out. “Very well,” said Caroline. “Things do.”" }
        ] },
      { tag: 'Silence', text: "Say nothing. Let her fill it.",
        fx: { flag: { s4e12Cant: 'silent', couldntTell: true }, log: "Wed May 5, call #94. I had the first word of it and could not say it. I let her fill the quiet." },
        blocks: [
          { t: 'p', text: "He had the first word of it. It was a name. He drew the breath to say it, and held it for the length of that breath and the next, and it did not come out." },
          { t: 'p', text: "The line had gone absolutely still. She had heard him breathe in. He had heard her telephone go quiet a hundred ways since December, and this was not one of them: no pen in it, and no breath. It was the quiet of somebody standing very straight in a room with one hand on the back of a chair." },
          { t: 'p', text: "He let it go on until it was hers to end." },
          { t: 'p', text: "“You drew breath to say something,” she said at last, quite gently. “I heard it go back. The desk does not charge for those.”" }
        ] },
      { tag: 'Tell her', text: "Tell her what happened on the bench.", cond: 'false', lockedHint: "It won’t matter to her now." }
    ] },
    { t: 'set', fx: { flag: { couldntTell: true } } },
    { t: 'p', text: "He could not do it. He knew why, lying there." },
    { t: 'p', text: "It would not matter to her now. She had made up her mind, and at 9:31 on a Tuesday night she had been kind about it. Ruth Ann said that she minded, and Ruth Ann did not get such things wrong. So she minded, and she had sent him anyway. If he told her tonight what had happened on a bench, he would only be handing her one more thing to be gracious about. She would say something exactly right about Ruth Ann, and something exactly right about him, in the voice. He would have to lie here in his shoes and listen to how well she did it." },
    { t: 'p', text: "It was six minutes past midnight. All week she had closed at five minutes: shorter hours, as advertised. She did not close." },
    { t: 'p', text: "“I have an Item,” she said. “It is not a new one. I began it at a lunch table a week ago and mislaid the end. I have since found the end. I should like you to have all of it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She gave it in the desk’s voice, from the top." },
    { t: 'p', text: "“*Item. The comics page of the student newspaper has, in the last week of the term, retired the strip about the graduate student and his cat. In its place it has printed a strip about a parking meter that talks. The desk has read the parking meter four days running. It does not improve. The cat was not good either. But the cat was there every morning, and the desk finds that it had rather have the thing that was there.*” A beat. “*The desk has written to the editor. It expects no reply.*”" },
    { t: 'p', text: "Every clause had its end on. He had not heard her carry a desk sentence the whole way down since the afternoon of the race, eleven days ago. He noticed that. He noticed it as he might have noticed a porch light come on across a street, at a house that was not his." },
    { t: 'p', text: "“That’s a whole one,” he said." },
    { t: 'p', text: "“It is. I wished you to have a whole one.”" },
    { t: 'p', text: "She was filling the air for him. He understood that. It was what a gracious woman did for a correspondent she intended to keep through a summer, on a night he had nothing to file. She was keeping the friendship in repair. She was good at it, as she was at everything, and he lay under the ceiling and was grateful and felt like a house she was kindly continuing to visit." },
    { t: 'p', text: "“Kincaid. When did you last sit down in front of a plate? I should like a day of the week.”" },
    { t: 'p', text: "“Today. Breakfast.”" },
    { t: 'p', text: "“It has been Thursday for nine minutes. That was therefore yesterday, and I do not recognize it as a meal.” The voice came to the end of that and stayed there a moment. “Before you sleep you will find something in that building with salt on it. I am not instructing you. I am telling you what I should prefer.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You say that word a great deal this week.”" },
    { t: 'p', text: "“Sorry.”" },
    { t: 'p', text: "“I did not ask for the other one either.” It was nearly a joke. She let it lie there a second, to see whether he would pick it up. He could not find where to take hold of it." },
    { t: 'p', text: "She stayed on. She asked whether Mr. Booker was asleep, and when he said yes, she said that she would be quiet at him, then, and was, for the length of a sentence. She told him that a house full of women had discovered that afternoon that it owned one roll of packing tape, and that a list had been started for it, and that the list had a waiting list. He said the right things at the right times. Twice her voice came to the end of a sentence and stopped there without going on to another, like somebody at the foot of a bed who has straightened the blanket and filled the water glass and has nothing left to do with her hands. He heard both of them. He took them for a person running out of small talk." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The line did not close." },
    { t: 'p', text: "He counted, because he always did. On Monday it had been two seconds. Tonight he could hear the room at Read round her, and her in it, not speaking, for six. Then it closed." },
    { t: 'p', text: "Fourteen minutes. It was long for finals week. He looked at the number of seconds a while, and made nothing of it, and put the phone face down on his chest." },
    { t: 'p', text: "He did not go and find anything with salt on it. Below him Isaiah turned over once and went on sleeping." }
  ],
  next: 'second_recipe'
});
