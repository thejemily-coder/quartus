// S4E01 one_text — "No Reply Requested" — TIER-1 (Group A, the desk; phone). Wed Mar 10, 11:52 PM. Teter, the loft; Kelsey asleep.
// Ruling 3: Caroline does not call; ONE INNOCENT TEXT at about their usual time, verbatim: "Item. Tuesdays and Thursdays, 12:15, the
// table under the clock. The desk has written it in ink. No reply requested." Nothing in it is for his night; only the schedule.
// s4e1m3_wedText: "Received." [canon; sent 11:54; no answer, as requested] / leave it unanswered (noSend) / "The source thanks the
// desk." DISPLAYED AND LOCKED (cond false on this save, itemReply:'thanks'; lockedHint "The desk is not owed thanks. It said so.").
// One interior sentence, sincere and uncorrected: it was nice of her not to call. calls.count stays 53. Kelsey: "...sunscreen", a foot.
// B's props (checked against birthday_two): the index cards, the paper plate with 19, the IU socks, the STUBS shoebox, the loft
// eighteen inches from the ceiling, Bree at Shayna's.
PART('one_text', {
  title: "No Reply Requested",
  location: "Teter Quad · Kelsey and Bree’s room",
  time: 'Wed Mar 10, 2010 · 11:52 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone was face down on the desk under the loft, on silent, where he had put it at seven, and at eight minutes to midnight it lit. He did not hear it. He saw it: a thin rim of light around the edges of the phone, laid out on the desk below him like a frame with nothing in it, and on the ceiling eighteen inches from his face a faint square of the same light, coming up through the gap between the loft and the wall." },
    { t: 'p', text: "Kelsey was asleep against his side with her mouth open a little and one hand closed on a fistful of the sheet. She had stopped in the middle of a sentence about SPF. She slept the way she did everything, completely." },
    { t: 'p', text: "He got the hand open one finger at a time and gave her the pillow instead, and she took it without waking and said something to it that was not a word. Then he went down the ladder backwards, watching the ceiling, because he had learned." },
    { t: 'p', text: "The floor was cold. He found the IU socks at the foot of the ladder, where they had ended up at some point in the evening, and put them back on, because she had been right about floors. The room smelled of pad thai and blown-out candle. On the desk the index cards were stacked where she had squared them, the paper plate with the *19* on it was on top of the stack, and the shoebox marked STUBS had its lid on." },
    { t: 'p', text: "He took the phone across to Bree’s side of the room, where the bed was made with the corners tucked and a Post-it on the pillow that said *SHAYNA’S. DON’T.*, and stood by the window and turned it over." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. Tuesdays and Thursdays, 12:15, the table under the clock. The desk has written it in ink. No reply requested.", time: 'Wed 11:52 PM' }
    ] },
    { t: 'p', text: "He read it by the light of the screen." },
    { t: 'p', text: "There was nothing in it for the night he was having. It did not ask how the night was. It did not say happy birthday, part anything. It did not say good night. It was the schedule, written down, sent at about the hour she would have called, so that the hour would have something in it; and that was what made it the right text, and that was all it was." },
    { t: 'choice', id: 's4e1m3_wedText', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Wed 11:54 PM', prompt: "*No reply requested.*", options: [
      { tag: 'Received', text: "“Received.”", sms: "Received.", time: 'Wed 11:54 PM',
        fx: { flag: { s4e1WedText: 'received' }, log: "Wed Mar 10, 11:52 PM. One text from the desk, the schedule. Received." },
        blocks: [
          { t: 'p', text: "It went at 11:54. He watched the word sit there under hers, small and blue." },
          { t: 'p', text: "Nothing came back. Nothing had been requested." }
        ] },
      { tag: 'Leave it', text: "Leave it unanswered.", noSend: true,
        fx: { flag: { s4e1WedText: 'none' }, log: "Wed Mar 10, 11:52 PM. One text from the desk, the schedule. I left it unanswered, as asked." },
        blocks: [
          { t: 'p', text: "He did not answer it. It had said not to, and she meant the things she put in writing. He turned the phone face down on Bree’s windowsill and left it there with its light going out against the paint." }
        ] },
      { tag: 'Thanks', text: "“The source thanks the desk.”", sms: "The source thanks the desk.",
        cond: "f.itemReply !== 'thanks'", lockedHint: "The desk is not owed thanks. It said so.",
        fx: { flag: { s4e1WedText: 'thanks' }, log: "Wed Mar 10, 11:52 PM. One text from the desk, the schedule. I thanked it." },
        blocks: [
          { t: 'p', text: "Nothing came back. Nothing had been requested." }
        ] }
    ] },
    { t: 'p', text: "It was nice of her not to call." },
    { t: 'p', text: "Outside, Teter’s courtyard was empty under its lamps, and somebody two floors down had a window open and a radio on, low, a man reading the weather to nobody. Warmer tomorrow. Warm for March. He stood there in the socks another minute, for no reason." },
    { t: 'p', text: "Then he put the phone back on Kelsey’s desk, face down, where it had been, and went up the ladder, watching the ceiling." },
    { t: 'p', text: "She had taken all of the bed while he was gone. He got back into the edge of it. Without waking up she said, very clearly, “...sunscreen,” as if settling an argument, and put one cold foot on his shin and left it there." }
  ],
  next: 'first_lunch'
});
