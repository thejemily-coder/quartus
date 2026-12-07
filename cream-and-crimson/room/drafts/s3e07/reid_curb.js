// S3E07 reid_curb — "A Straight Answer". Group E (Opus). heat 0. reid.radar holds at 7; no meter moves.
// Sat Feb 13, 4:35 PM, North Jordan, the curb between the two houses. A florist's van backed up Zeta's drive; two pledges with
// white buckets, faces turned from Kappa Rho. Reid, no coffee, the white iPhone in his fist: "We got served yesterday."
// He quotes Wes's Monday answer exactly ("He's okay. He's got his reasons. Ask him.") and: "That was a straight answer and I didn't hear it."
// e7m6_letter: reidLetter 'reasons' | 'notmine'; [LOCKED] "He went to the Dean." (hint: It is still Owen's to say.)
// "Not today's problem." Nineteen reasons. "What are you doing for Arnett?" "Macaroni." "Like, at a place?" "At a card table."
// "That's better than mine. Don't tell Care I said that. ...Seriously. You two are the only people on this street doing it right."
// Wes neither lies nor gives Owen away; answers the direct question about Sunday and nothing more (no Kelsey used to manage Reid).
// Interior: two sentences, both halves, no "but". The mirror: Reid reads reticence as discretion, the week Kelsey reads the nap's
// telling as honesty. "March. I'll do burgers." not repeated. Nothing sealed; nothing of the clipboard.
PART('reid_curb', {
  title: "A Straight Answer",
  location: "North Jordan Avenue · the curb between the two houses",
  time: 'Sat Feb 13, 2010 · 4:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came out onto the porch with the library on him: dust in the creases of his knuckles, two gray patches on his jeans where he had knelt to the bottom shelves." },
    { t: 'p', text: "Across Jordan a florist’s van was backed up Zeta’s drive with its rear doors open. Two pledges in blazers were carrying white plastic buckets from the van into the garage, one bucket each, both hands, with their faces turned away from the street, toward Kappa Rho, as if whatever was in the buckets might go off if it were looked at." },
    { t: 'p', text: "Reid Halloran saw him and came down his own steps and crossed." },
    { t: 'p', text: "No coffee today. He had the white iPhone in his fist, not looking at it, and he came up to the Lambda Nu curb and stopped there, in the gutter slush, as if the curb were a line he had decided not to step over." },
    { t: 'p', text: "“We got served yesterday,” he said. He said it straight out, to a pledge of the house across the street, because in his head the pledge across the street was a friend, and you told a friend. “Conduct notice. Dean’s office. Strick had to sign for it on the porch.”" },
    { t: 'p', text: "Wes waited." },
    { t: 'p', text: "“It’s Pit Night. Somebody gave a statement.” A breath, and the breath was not steady, and he let it not be. “I asked you Monday if he was okay. You said, ‘He’s okay. He’s got his reasons. Ask him.’ I’ve been hearing that for a day and a half. In the shower. In *econ.*” He shook his head at the slush. “That was a straight answer and I didn’t hear it.”" },
    { t: 'choice', id: 'e7m6_letter', style: 'dialogue', prompt: "*He is not asking you anything. He is telling you he should have.*", options: [
      { tag: 'Truth', text: "“I said he had reasons.”",
        fx: { flag: { reidLetter: 'reasons' }, log: "Sat Feb 13. Reid got the letter. I didn’t say more than I had." },
        blocks: [
          { t: 'p', text: "“I said he had reasons.”" },
          { t: 'p', text: "“You did. Word for word.” Reid looked up at him. “I’m not mad at you, Kincaid. I’m mad I didn’t ask *him.* In October.”" }
        ] },
      { tag: 'Plain', text: "“It wasn’t mine to say, Reid.”",
        fx: { flag: { reidLetter: 'notmine' }, log: "Sat Feb 13. Reid got the letter. I told him it wasn’t mine." },
        blocks: [
          { t: 'p', text: "“It wasn’t mine to say, Reid.”" },
          { t: 'p', text: "“No. It wasn’t. That’s what I mean.” Something that was nearly a smile. “You’re the only guy on this street who knows whose a thing is.”" }
        ] },
      { tag: 'Tell', text: "“He went to the Dean.”", cond: "false",
        lockedHint: "It is still Owen’s to say." }
    ] },
    { t: 'p', text: "“I vouched for that kid.” He turned the phone over in his hand, once. “I’d do it again. I’m going to have to sit in a room in March and hear what my house did to him while I was upstairs picking a playlist.”" },
    { t: 'p', text: "He was not performing it. There was nobody on the street to perform it for. He stood there with it a second longer. Then he put it down, visibly, the way he put things down, like a man setting a bag on a porch to deal with later." },
    { t: 'p', text: "“Not today’s problem.”" },
    { t: 'p', text: "He looked back over his shoulder at the van, and the grin came back. It came back all at once, the whole thing, the way it always did, as if somebody had opened a door on a lit room." },
    { t: 'p', text: "“Do me a favor. Tomorrow, six o’clock, nobody parks in front of Kappa Rho. Tell your guys. I’ve got nineteen reasons.”" },
    { t: 'p', text: "“Nineteen.”" },
    { t: 'p', text: "“One for every year.” He held up a finger. “Don’t tell her. Don’t tell *anybody.* Half the row already knows, Jimmy can’t hold water.” And then, because he was generous, and it did not occur to him not to be: “What are you doing for Arnett?”" },
    { t: 'p', text: "“Macaroni.”" },
    { t: 'p', text: "“Like, at a place?”" },
    { t: 'p', text: "“At a card table.”" },
    { t: 'p', text: "Reid laughed out loud. It went up off the street and bounced off Zeta’s portico, and the two pledges flinched with their buckets. It was not at him. It was delight, plain and entire, a man hearing a good idea he had not had." },
    { t: 'p', text: "“That’s better than mine,” he said. “Don’t tell Care I said that.” He pointed the phone at Wes. “…Seriously. You two are the only people on this street doing it right.”" },
    { t: 'p', text: "He went back across without looking either way, and up his drive, and put a hand on the van’s back door in passing, the way you pat a horse." },
    { t: 'p', text: "Wes stood at the curb with it. He hated the van, and the buckets, and the faces turned away so carefully from the house up the street. He liked the man, and he liked him more for the last thing he had said, which he had not had to say, and had meant." }
  ],
  next: 'serenade_six'
});
