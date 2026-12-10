// S4E08 the_block — "Not a Friend" — TIER-1 (Group B; Kelsey by absence; Caroline by text).
// Briscoe 4N-12 (the sheet's "512" is a slip; the page has had 4N-12 since S1). Sun Apr 11 ~4:10 PM; 11:05 PM; Mon 1:48 AM. Wes, Isaiah.
// 4:10: Isaiah back from Warren Township, bag on his shoulder, looking at his own bed: "Whose is this." / "Mine." Two fingers, to Wes's
// desk chair. His one line: he is not grading anything tonight. m2 s4e8m2_sweatshirt (drawer / put it on / leave it): HIS plain gray
// sweatshirt, borrowed in MARCH (HOUSEKEEPING); smells like her loft in all three; sweatshirtKept true in all.
// 11:05: Facebook (fb2009: no notice; a blocker vanishes from friends, search and tags). Calls: voicemail, no ring, twice.
// m3 s4e8m3_voicemail (second call: hang up at the beep / hear the greeting out). Her GREETING plays (recorded in the fall); she does
// not. No message. NO THIRD TRY, said plainly. Isaiah: "Twice is the number." (new; not *dont measure it.*)
// 1:48 AM: CORRECTIONS DESK: *East door. The desk is on the stairs.* He is already dressed.
// NOT here: a text to Kelsey; Lindsay; Pam; Dani. Flags: sweatshirtKept, blockedByKelsey.
PART('the_block', {
  title: "Not a Friend",
  location: "Briscoe Quad · 4N-12",
  time: 'Sun Apr 11, 2010 · 4:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah Booker came back from Warren Township at ten past four with his church shoes in one hand and a duffel on his shoulder, and stopped one step inside the door." },
    { t: 'p', text: "He was looking at his own bed. He had made it on Saturday morning so that you could have bounced a quarter off it, and it was still made, except that the blanket from the foot of it was now on the other bed, and there was a dent in the middle of the spread where somebody had sat for a long time. And at the corner, square to the edge, there was a gray sweatshirt folded in thirds." },
    { t: 'p', text: "“Whose is this.”" },
    { t: 'p', text: "“Mine,” Wes said." },
    { t: 'p', text: "He was on his own bed with his back against the wall. He had been there since three, with the accounting book open on his knees to a page he could not have named. Isaiah looked at him. Then he looked round the room, once, the way he looked at a floor before a possession: the blanket, the dent, the phone face up on the spread beside Wes with nothing on it. He would have come in through the lobby. Briscoe had been telling it since nine." },
    { t: 'p', text: "He did not ask anything else. He set his shoes down. He picked the sweatshirt up off his bed with two fingers, by one folded edge, keeping it level, and carried it across the room like an exhibit and laid it on the seat of Wes’s desk chair. Then he smoothed the dent out of his bedspread with the flat of his hand and sat down where it had been and began to unlace his sneakers." },
    { t: 'p', text: "“You eat?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Mm.” He unzipped the duffel and took out a square of foil the size of a hymnal and put it on the open accounting book, on Wes’s knees. It was still warm. It was his mother’s, and it was half a chicken. He went back to his laces." },
    { t: 'p', text: "A while later, from flat on his back, with his arm over his eyes, he said, “I’m not grading anything tonight. I want you to know that. Whatever you turn in, I’m not marking it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Tomorrow I might.”" },
    { t: 'p', text: "The sweatshirt sat on the chair. It was his. He had owned it since high school, a plain gray one with nothing printed on it, and a girl had put it on in March and walked off in it and slept in it for a month. This morning she had taken it off in his doorway and folded it against her own chest. It was the only thing in the room that she had touched today." },
    { t: 'choice', id: 's4e8m2_sweatshirt', style: 'action', prompt: "*The gray sweatshirt, on the chair.*", options: [
      { tag: 'Put away', text: "Put it in the drawer.",
        fx: { flag: { sweatshirtKept: true, s4e8Sweatshirt: 'drawer' }, log: "Sun Apr 11. I put the gray sweatshirt in the bottom drawer, folded the way she left it." },
        blocks: [
          { t: 'p', text: "He got up and opened the bottom drawer of the dresser, the one with the things he did not wear, and laid it in on top of them. He did not unfold it. He put it in the way she had left it, in thirds, with the edges true, and when he bent over the drawer the smell came up off it: her detergent, her loft, the warm plain top of her head. He shut the drawer with his knee. It was a deep drawer. He stood there with his hand on the dresser a little longer than the job took." }
        ] },
      { tag: 'Wear', text: "Put it on.",
        fx: { flag: { sweatshirtKept: true, s4e8Sweatshirt: 'wore' }, log: "Sun Apr 11. I put the gray sweatshirt on." },
        blocks: [
          { t: 'p', text: "He picked it up and shook it out. It took one shake to undo it, and then he could not have folded it that way again if he had been paid. He pulled it over his head. It was softer than he had ever got it, and for a second, inside it, with the gray over his face, there was nothing but her: her detergent, her loft, the warm plain top of her head. Then his head came through the collar and it was his room. The sleeves had been pushed up so long they held the shape of her elbows. He pulled them down." },
          { t: 'p', text: "Isaiah moved his arm, looked, and put the arm back." },
          { t: 'p', text: "He wore it until dark. Then he took it off and laid it on the chair, folded badly, and put on a sweater of his own." }
        ] },
      { tag: 'Leave', text: "Leave it where Isaiah put it.",
        fx: { flag: { sweatshirtKept: true, s4e8Sweatshirt: 'left' }, log: "Sun Apr 11. I left the gray sweatshirt on the chair where Isaiah put it." },
        blocks: [
          { t: 'p', text: "He left it. He did not see what else there was to do with a thing folded like that. All evening it sat on the chair in thirds, four feet from the bed, and whenever the door opened the air moved and he got it again, faintly: her detergent, her loft, the warm plain top of her head. He did not sit at his desk that night. Around six Isaiah went to hang his church jacket on the back of that chair, and looked at the seat, and hung the jacket on the closet door instead." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:05 PM" },
    { t: 'p', text: "He had not sent her anything. He had started to, in the afternoon and again after dark, and each time he had looked at the two letters at the bottom of the thread, *ok,* and put the phone down. At five past eleven he pulled the laptop onto his knees, only to look at her page. He told himself that it was not the same as going over there." },
    { t: 'p', text: "Her name was not in the chat list at the bottom of the screen, where it had sat since January. He scrolled. He opened the whole list, four hundred and some people in alphabetical order, and went to the *A*s. There was an Arnett. It was Lindsay. There was not another one." },
    { t: 'p', text: "He typed her name into the search bar, all of it. *No results found.* He took out the middle name and tried again, and it offered him a Kelsey Arnold in Tulsa." },
    { t: 'p', text: "He went to his own photos. There was the one from Friday at the lake, the two of them on the lawn at Fourwinds with the water behind them, which somebody had put up on Saturday morning with both names on it. It was still there. She was still in it, in the yellow dress, with her chin up, laughing at whoever held the camera. When he moved the cursor over his own face a little box came up that said *Wes Kincaid.* He moved it over hers and nothing came up at all." },
    { t: 'p', text: "Facebook did not tell you. There was no message, no line in the feed. Nothing came with a date on it. It simply quit knowing her. As far as the machine could say, he had been to a formal on a lake on Friday night with nobody." },
    { t: 'set', fx: { flag: { blockedByKelsey: true } } },
    { t: 'p', text: "He picked up the phone and called her." },
    { t: 'p', text: "It did not ring. There was a click, and then her voice, bright, at once, and his whole chest turned over before he understood that it was the recording. He hung up on the second word." },
    { t: 'p', text: "He sat with the phone in his hand. Then he called again." },
    { t: 'choice', id: 's4e8m3_voicemail', style: 'action', prompt: "*A click. No ring.*", options: [
      { tag: 'Hang up', text: "Hang up at the beep.",
        fx: { flag: { s4e8Voicemail: 'beep' }, log: "Sun Apr 11, 11:10 PM. I called Kelsey twice. Voicemail both times. I hung up at the beep. I didn't try a third time." },
        blocks: [
          { t: 'p', text: "“Hi! You’ve reached Kelsey! I’m either at practice or I lost my phone *again,* so leave me a message, and have a *great* day! Okay. Okay, bye!”" },
          { t: 'p', text: "She had recorded it in the fall, in her first weeks here. There was a hallway behind it, and somebody laughing. He held on through all of it with his mouth already open. The tone sounded, one flat note, and the line was there in front of him, empty and running; and he found that he had nothing to put in it that she had not already walked past in a parking lot. He pressed the red bar. It could not have recorded more than a breath." }
        ] },
      { tag: 'Listen', text: "Listen to her greeting to the end. Then hang up.",
        fx: { flag: { s4e8Voicemail: 'listened' }, log: "Sun Apr 11, 11:10 PM. I called Kelsey twice. Voicemail both times. I listened to her greeting and hung up before the beep. I didn't try a third time." },
        blocks: [
          { t: 'p', text: "“Hi! You’ve reached Kelsey! I’m either at practice or I lost my phone *again,* so leave me a message, and have a *great* day! Okay. Okay, bye!”" },
          { t: 'p', text: "She had recorded it in the fall, in her first weeks here. There was a hallway behind it, and somebody laughing. He had not called to leave anything. He knew that by the second sentence. He had called to hear it, the *again* and the *great* and the two okays, at the volume she was meant to be at; and when she said *bye* he took the phone from his ear and pressed the red bar before the tone could come." }
        ] }
    ] },
    { t: 'p', text: "He left no message. He put the phone face down on the bedspread." },
    { t: 'p', text: "He did not try a third time. It was not strength. A third call would have gone to the same click and the same hallway, and somewhere in the first two he had finally heard what it was: not a phone that was off. A phone that had been told about him." },
    { t: 'p', text: "Across the room Isaiah was sitting up against the wall with a legal pad on his knees. He had not looked over once. He did not look over now." },
    { t: 'p', text: "“Twice is the number,” he said, and turned the page." },
    { t: 'card', kind: 'time', text: "Monday · 1:48 AM" },
    { t: 'p', text: "The room was dark and Isaiah was asleep. Wes was lying on top of his covers with his eyes open, in jeans and a sweater, with his shoes on the floor by the bed, laced." },
    { t: 'p', text: "The phone lit on his chest." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "East door. The desk is on the stairs.", time: 'Mon 1:48 AM' }
    ] },
    { t: 'p', text: "She had said two, three, four, whenever. It was twelve minutes short of the earliest of them." },
    { t: 'p', text: "He had his shoes on before the screen went dark. He was already dressed. He had been dressed since midnight, and had not asked himself what for." }
  ],
  next: 'east_stair'
});
