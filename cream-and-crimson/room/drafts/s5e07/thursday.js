// S5E07 thursday — "Thursday" — TIER-1 (Wes/Caroline, by telephone). Group B. sc 23, cap 1,400.
// Thu Aug 26, 2010, 10:05 PM – ~11:20 PM EDT. Lambda Nu, third floor front, the window on North Jordan. CALL #138, the last of the summer
//   (the number is never printed; calls.count +1).
// b1 m12 s5e07m12_habit (send | keep) -> s5HannahHabit true/false. *send* VERBATIM: "two nights this week. neither one's a monday. telling you
//    because i always did." / hers: "you don't owe me those anymore. 8." No names, no grading. (Mon Aug 23 + Wed Aug 25 = "two nights"; D's count.)
// b2 Sully through the wall: 195 (Aug 26). Immy, all caps (thread IMMY (FOOTNOTES)); Wes: "noted". s5ImmyCaps.
// b3 PROVISIONAL E6 (§1.5 #21): Reid placed for SUNDAY (Q5). s5ReidRelieved -> his 10:20 text (thread "(847) 555-0142": Reid's number is
//    unsaved in Wes's phone, as all summer); else -> her one line, from Tuesday's call (#137), "Reid drives down Sunday." s5ReidSunday.
// b3 PROVISIONAL E6 (§1.5 #16): s5e6Party === 'pie' -> her one line about the party she left ("There was pie."); here/weather: she does not return to it.
// b4-b6 the call: she drives down Saturday; leaves at one; will not say what time that makes it. "You'll be on that porch. You are always on
//    that porch." Her "Wes": TWO (budget 5 and 6 of 6), the second the last word of the call. His "Caroline": ONE (2 of 2): "Caroline. Drive careful."
//    "I don't know how to be in the same town as you. I've only done it badly." (contracted on purpose: her tell.)
// NEVER: a plan to meet; an hour named for Saturday; the call count aloud; the column; the promise; the word "move-in"; Monday or Wednesday told to her.
// Flags: s5HannahHabit, s5ReidSunday, s5ImmyCaps. fx: calls.count +1. No Caroline stat moves (bond and tension at cap).
PART('thursday', {
  title: "Thursday",
  location: "Bloomington · Lambda Nu, third floor front",
  time: 'Thu Aug 26, 2010 · 10:05 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The box fan was in the window with its back to the room, pulling Jordan Avenue in through the screen. It had been his window for four days. He sat on the floor under it with his back against the bed frame. The Hamilton was on the sill, and the telephone was on his knee, with half an hour to go before it would ring." },
    { t: 'p', text: "It had been a good week. He had looked at it from a few sides to see if it was anything else, and it was not. There had been Monday. There had been Wednesday, and a ladder. He had liked both of them, each for her own reason." },
    { t: 'p', text: "All summer there had been a rule about that, and it was not his. It had lived in a basement in Carmel. Whatever happened anywhere else got said there inside of seventy-two hours. By that arithmetic Monday ran out tonight, at about twenty to eleven. But the rule had a town in it, and on Saturday a Camry had backed out of a driveway with two taped boxes in the trunk." },
    { t: 'p', text: "He opened the thread anyway." },
    { t: 'choice', id: 's5e07m12_habit', style: 'phone', app: 'sms', thread: 'hannah', time: 'Thu 10:08 PM', prompt: "*A text he no longer owes.*", options: [
      { tag: 'Send', text: "Send it. No names.", sms: "two nights this week. neither one’s a monday. telling you because i always did.", time: 'Thu 10:08 PM',
        fx: { flag: { s5HannahHabit: true }, log: "Thu Aug 26. Carmel was closed and I told Hannah about the week anyway. No names. She said I didn't owe her those anymore." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "you don’t owe me those anymore. 8.", time: 'Thu 10:11 PM' }
          ] },
          { t: 'p', text: "It took her three minutes. She had not asked which nights, or how many people two nights made. She had told him he was square, and then she had told him how she was. He read the numeral twice. It was the one she had said to him over a taped box on Saturday, and it had held for five days. He put the phone back on his knee." }
        ] },
      { tag: 'Keep', text: "Don’t. That ended in Carmel.", noSend: true,
        fx: { flag: { s5HannahHabit: false }, log: "Thu Aug 26. I started a text to Hannah about the week and didn't send it. That arrangement ended in Carmel." },
        blocks: [
          { t: 'p', text: "He typed four words. He looked at them. They were true, and they were addressed to a basement that had nobody in it. He took them out again one letter at a time, and turned the phone over on his knee with its face down. The thread stayed as it had been on Saturday." }
        ] }
    ] },
    { t: 'p', text: "Something heavy went over in the next room, and was stood up again. Sully had come in at four that afternoon in Tack’s blue cap, with a duffel and a floor lamp." },
    { t: 'p', text: "“A hundred ninety-five, Carmel,” said the wall. “I’m told there’s plumbing.”" },
    { t: 'p', text: "“A hundred ninety-five.”" },
    { t: 'p', text: "“Like a bank,” said the wall, and went back to its lamp." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "KINCAID. BLOOMINGTON HAS BEEN NOTIFIED OF MY RETURN. THE 11TH STILL STANDS.", time: 'Thu 10:14 PM' },
      { from: 'wes', text: "noted", time: 'Thu 10:15 PM' }
    ] },
    { t: 'p', text: "He did not know which eleventh. With Imogen Daugherty you were not meant to." },
    { t: 'set', fx: { flag: { s5ImmyCaps: true } } },
    // PROVISIONAL E6 (§1.5 #21): Reid placed for Sunday. s5ReidRelieved (set in E6 brother_k) -> his own text; otherwise the same fact comes from her, Tuesday.
    { t: 'if', cond: "f.s5ReidRelieved", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
        { from: 'reid', text: "brother k. thanks for having an eye on her at lolla. down sunday, house needs a ladder and i need a beer", time: 'Thu 10:20 PM' },
        { from: 'wes', text: "sunday.", time: 'Thu 10:21 PM' }
      ] },
      { t: 'p', text: "The number still had no name on it. He read the message once, with the fan going on the back of his neck. It thanked him, and Reid had meant it. He gave it the one word in it that he could send back and have be true. Sunday, then. That left a Saturday." }
    ], else: [
      { t: 'p', text: "“Reid drives down Sunday,” she had said on Tuesday. She had put it between a trustee’s wife and the weather, in the voice she kept for timetables, and had said nothing more. He had not asked her anything. He sat with the fan going on the back of his neck. Sunday, then. That left a Saturday." }
    ] },
    { t: 'set', fx: { flag: { s5ReidSunday: true } } },
    { t: 'card', kind: 'time', text: "10:30 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 10:30 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“I own eleven boxes,” said Caroline. “I had believed myself to be a person with four. I have been standing among them since dinner like a woman at her own estate sale, and I should like to be talked to by somebody who is already unpacked.”" },
    { t: 'p', text: "“I’m not unpacked. I’ve got a fan in a window.”" },
    { t: 'p', text: "“Then you are ahead of me by one appliance. Tell me the street.”" },
    { t: 'p', text: "He had given it to her on Sunday kerb to kerb, so tonight he gave her only what had changed. There was a mattress on a lawn two doors down that nobody would own up to. Sully was back, and the number was a hundred and ninety-five." },
    { t: 'p', text: "“Then he has outlasted the summer. Tell Mr. Sullivan that I said so, and that I was not surprised, and that I still will not name the band.”" },
    { t: 'p', text: "“He’ll want that in writing.”" },
    { t: 'p', text: "“He may have it Saturday.” She let the word go by as though it were any other. “I drive down Saturday. I am going to leave at one. I am not telling you what time that makes it. You can subtract, and I have decided to let you.”" },
    { t: 'p', text: "He could subtract. An hour came off for the clocks, and then there was the whole length of Indiana, at whatever speed she drove it. It came out to half past six, about. He did not say the number. If he said it she would have to say something back, and then it would be a plan." },
    { t: 'p', text: "He knew one more thing about Saturday, and he was not supposed to. It had come down from LaGrange County in an envelope, in a round hand. The car had been washed. He kept that." },
    // PROVISIONAL E6 (§1.5 #16): s5e6Party. pie -> she returns once to the party she left; here / weather -> she does not return to it (no line).
    { t: 'if', cond: "f.s5e6Party === 'pie'", then: [
      { t: 'p', text: "“There was pie,” she said. “At the party I left. You asked me that from a back step, and I gave you the tart, because the tart was the better story. There was also a pie. Nobody had touched it. I should have said.” She did not tell him why it had come back to her tonight, among the boxes, and he did not ask. He put it away with the other things she had corrected late." }
    ] },
    { t: 'p', text: "“You’ll be on that porch,” said Caroline. It was not a question, and she did not make it sound like one. “You are always on that porch, Wes. I have never once come down that street and not found you on it. I used to think it was idleness.”" },
    { t: 'p', text: "“What do you think now?”" },
    { t: 'p', text: "“That it is a great convenience in a man, to be where he was left.”" },
    { t: 'p', text: "He could hear tape somewhere behind her, a long strip coming off the roll. She had put him on the desk, on the speaker, so that she could have her hands. It meant he was in the room with the eleven boxes, at about the height of a lamp." },
    { t: 'p', text: "Then the tape stopped, and the sound of the room changed. She had picked him up again." },
    { t: 'p', text: "“I don’t know how to be in the same town as you,” she said. “I’ve only done it badly.”" },
    { t: 'p', text: "She had contracted twice in one breath. She did that about as often as she ran. He sat and looked at the far side of the street, where there was a kerb, and a lamp above it, and nothing at all parked under the lamp." },
    { t: 'p', text: "All summer there had been a wire between them, and they had been very good on a wire. It had kept her two hundred miles off, where a person could say things. After Saturday there would be a town and a street, and both of them walking around in it with their hands at their sides. Neither of them had said one word tonight about what happened then. They were not going to. That belonged to the town." },
    { t: 'p', text: "“I’ve only done it one way too,” he said. “We’ll be bad at it for about a week.”" },
    { t: 'p', text: "“A week. That is an estimate from a man who pours floors. I shall hold you to it like a contractor.” But her voice had come back down to where she lived. “I have a great deal of tape left and nothing to put it on. I am going to stop before I begin on the furniture.”" },
    { t: 'p', text: "“Caroline.” He had spent it once on this telephone already, two weeks ago, in a fight. He spent it better now. “Drive careful.”" },
    { t: 'p', text: "“I drive beautifully. It has been remarked upon in three counties.” He could hear that she was smiling, and that she had not decided to. “I shall drive carefully as well. That is two things, and you are only owed one.”" },
    { t: 'p', text: "“I’ll take two.”" },
    { t: 'p', text: "“Yes. You do, now.” She was quiet for a moment. The fan turned. Down on Jordan a car went by with its windows open and somebody singing in it, badly and all the way. “Goodnight, Wes.”" },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'p', text: "Neither of them hung up. He counted, and he got to four. In those four seconds he could hear her room, and the tape set down on wood, and her breath, once. Then the line closed." },
    { t: 'p', text: "He took the phone from his ear and looked at it. It had rung nearly every night since May, on a back step, and in a hall with a family asleep round it, and once on a stair below a sidewalk in Chicago. He had kept a whole summer in it. It was warm from his face, and it was only a telephone now." },
    { t: 'p', text: "He set it on the sill beside the watch, and looked at the far kerb until the lamp over it had moths." }
  ],
  next: 'open_for_business'
});
