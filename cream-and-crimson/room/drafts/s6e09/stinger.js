// S6E09 stinger — "Turn Four" (rides with Group A). sc 18, target ~450. ENDS THE EPISODE. DECISIONS S6E09-10: back to back, Sun Oct 24 night; HARD CUT between halves.
// (1) CAROLINE, EXTERIOR, 10:48 PM, the IDS basement (Sunday production night): her News Feed: *Reid Halloran likes Piper Stroud's photo.* (Wes and Caroline are
//   not Facebook friends; Reid's like is the mechanism.) She enlarges the garage photo (caption *rookie orientation.*, per seventeen) past the caption, past his
//   face, to HIS HANDS ON THE FENDER: the right one, the knuckle she turned over on her knee on Thursday. Pohl asks about the comma. She closes it. "The comma stays."
// (2) WES, 11:00 PM, third floor front: the watch wound at ten, on time; the pie plate; *Doug* (a car going by). Piper, booth voice (verbatim):
//   "And Kincaid comes out of turn four clean. For now." A joke. He laughs. She hangs up on her own punchline. He does not answer the line. Tack's note on the door.
// Effects: s6CarolineSawPhoto, s6TurnFour; caroline.jealous +1 (< 40). NEVER: her interior, a tear, a sigh, a line about Piper; narration joining the halves.
// End cards: END OF EPISODE NINE. / Next: “Costumes.”
PART('stinger', {
  title: "Turn Four",
  location: "Ernie Pyle Hall · the IDS basement",
  time: 'Sun Oct 24, 2010 · 10:48 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sunday was a production night. The basement of Ernie Pyle had every tube in the ceiling lit. Across the room Gretchen Pohl stood with her back turned, reading a page proof on the wall." },
    { t: 'p', text: "Caroline Whitlock had a proof of her own flat on the desk, with one comma on it circled in someone else’s ink. The BlackBerry lay beside it, face up. She had been reading the proof. Now she was reading the telephone." },
    { t: 'p', text: "It was the News Feed, and near the top of it, still riding on a dozen comments, was a line short enough to be read from behind her shoulder. *Reid Halloran likes Piper Stroud’s photo.*" },
    { t: 'p', text: "She touched it. The photograph opened and filled the glass. It was a shop with two bays, a stock car, a boombox on a shelf gone soft at the edges, and a boy standing half turned away with his sleeves shoved up. Under it were two words. *rookie orientation.*" },
    { t: 'p', text: "She put two fingers on the screen and drew them apart. She did it slowly. The caption went off the bottom. The shelf went. The picture grew past the boy’s shoulder and past the side of his face, and she did not stop it there. She kept on until there was nothing on the glass except two hands laid flat on a fender." },
    { t: 'p', text: "The right one was nearer. Its last knuckle sat lower than the other four. On Thursday, in a parked car, she had turned that hand over on her knee." },
    { t: 'p', text: "She looked at it for as long as it took Pohl to cross the room. Her face was the face that she kept for copy." },
    { t: 'p', text: "“Whitlock. Does the comma stay?”" },
    { t: 'p', text: "Caroline pressed one key. The hands went away. The screen showed a clock and a signal." },
    { t: 'p', text: "“The comma stays,” she said, and picked up the pen." },
    { t: 'set', fx: { flag: { s6CarolineSawPhoto: true } } },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'card', kind: 'time', text: "11:00 PM · Lambda Nu, third floor front" },
    { t: 'p', text: "He had wound the watch at ten, on time, at his desk. There was a pie plate on the desk, clean and empty, beside the Sheaffer. It belonged to a woman on 16th Street who expected it back." },
    { t: 'p', text: "The phone lit on the blanket and played a car going by." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Doug · incoming call", time: 'Sun 11:00 PM' }
    ] },
    { t: 'p', text: "He picked up. She did not say hello. She was already in the voice, the full one, low and quick and entirely delighted with itself." },
    { t: 'p', text: "“And Kincaid comes out of turn four *clean*,” Piper said. A beat, exactly as long as a beat should be. “For now.”" },
    { t: 'p', text: "He laughed. It was funny, and she had timed it, and he laughed out loud by himself in his room. The line went dead. She had hung up on her own punchline, as Doug would." },
    { t: 'set', fx: { flag: { s6TurnFour: true } } },
    { t: 'p', text: "He stood there with the phone in his hand and the laugh still on his face." },
    { t: 'p', text: "Across the room, on the inside of the door, under two strips of tape, a paper plate said what it had said all week. ***GOOD D. ASK HER TWICE.***" },
    { t: 'card', kind: 'act', text: "END OF EPISODE NINE." },
    { t: 'card', kind: 'act', text: "Next: “Costumes.”" },
    { t: 'end', summary: "A status at 8:02, read aloud over eggs. “I have a girlfriend.” A leaf for the table, and a law with two names in it. Brother K, with exclamation marks, and one sentence forwarded in quotation marks that worked on you for about a second. A report filed in the right order, and a line for the record that you did not answer. A cushion lost and a vote gained. A week that passed and does not begin. Hot coffee at a dorm desk, and “Huh.” Two hundred and fifty. A stool in a radio booth, one number on the air, and a girl asleep on your arm. A chained gate, a letter from downstate, eleven minutes, a hand flat on your chest, and an answer with every clause in it. One true thing each, told plain. One cup at the Union, a binder, and a sentence sent with a capital and a comma. A fender in Speedway, a man who looked at your hands, and a seven with room. Ten minutes in a driveway. “Yes.” A photograph enlarged until it was only your hands, and closed. Turn four, clean. For now." }
  ]
});
