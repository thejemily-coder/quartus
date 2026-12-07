// S3E08 bunker — "Not a Book". Group C (Opus). TIER-1 care. heat 0.
// Thu Feb 18, 6:10 PM (dinner) and 10:50-11:30 PM (the bunker). The tradition†: on the eve of a pin a pledge gets a card from the dead
// card catalogue with a call number; the book has his Big's name on the flyleaf and is his to keep (the house could never afford
// paddles). Sully: a Zinn from Drew. Teo: a road atlas from Strand. Colin's card for Wes: no call number; BASEMENT. NOT A BOOK. Drew
// notices the knot: "Half-Windsor." and nothing else. The bunker (tack.bond 14: he does not have to ask what the key opens): Tack on
// the couch (new since January, one sentence) with seeds and the UK cap; the Big ledger: *Kincaid, W. / Tackett. 9 Nov 09.*; "Name don't
// change the job."; no speech, no embrace; the padlock key on a bootlace; the Carmel order ("Now I outrank you."). e8c5_bunker:
// sir ("Don't.") / november ("You knew in November.") / SAT [canon] (tack.bond +1, clamp; stop 17). The signature book: "Fact's ripe."
// *L. Tackett.* "Watch check." "On." "Good. Go to bed. Tomorrow's just true." Fixed: bigTack, bunkerKey; tack.bond +1 (clamp 17).
// Call #39: one retrospective sentence, verbatim; calls.count +1 (38 -> 39).
// Audit: gruff and earned; no hug, no tears from Tack; Denny is "that uncle of yours"; nothing of Sully's slip; Kelsey not mentioned.
PART('bunker', {
  title: "Not a Book",
  location: "Phi Lambda Nu · the dining room; then the bunker",
  time: 'Thu Feb 18, 2010 · 6:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lambda Nu had never been able to afford paddles, and so, on the night before a man was pinned, it handed him a library card." },
    { t: 'p', text: "The cards came out of the dead catalogue in the basement, and on each one a brother wrote a call number. The book was somewhere among the four thousand, and when the pledge found it, his big brother’s name was on the flyleaf, and the book was his to keep. In January Sully had got a Zinn from Drew, with *Read the footnotes, they’re the good part* written inside the cover. Teo had got a 1971 Rand McNally road atlas from Strand, inscribed *For the long way.*" },
    { t: 'p', text: "Thursday was chicken and rice. Colin waited until the plates were down, then stood, came round the long table, and laid a card face down beside Wes’s water glass, with a face so straight it might have been ruled." },
    { t: 'p', text: "Wes turned it over." },
    { t: 'p', text: "There was no call number on it. In block capitals, in carpenter’s pencil, pressed hard enough to dent the card, it said:" },
    { t: 'beat', text: "*BASEMENT. NOT A BOOK.*" },
    { t: 'p', text: "The table banged. Strand stood up to bang it better. Sully put his head down on his arms and laughed into his elbow. Nobody explained anything. That was the whole of the joke, and the whole house was in on it but one." },
    { t: 'p', text: "Across from him, Drew looked once at Wes’s collar, where the knot sat up straight and small and exactly in the middle, the way it had since a few minutes to five." },
    { t: 'p', text: "“Half-Windsor,” Drew said, and went back to his rice." },
    { t: 'card', kind: 'time', text: "10:50 PM" },
    { t: 'p', text: "The corridor light held. He went down it to the far door and did not knock, because he did not need to. It was open." },
    { t: 'p', text: "The bunker was the bunker: the cot made tight enough to bounce a quarter, the hot plate on its cinder block, the space heater ticking orange on the concrete, the lamp with the green glass shade. The television on the milk crate was off. There was a couch now, which was new since January, a brown corduroy thing that had lost a vote in the TV room and come down the inside stair on its side. Tack was on it, at one end, in the UK cap, with the seeds." },
    { t: 'p', text: "“Colin wanted it in a book,” Tack said. “I told him I ain’t hidin’ in a book.”" },
    { t: 'p', text: "On the arm of the couch lay a ledger. It was older than the signature book, bound in black, with the corners gone soft, and it was open to a page halfway through, where every line was two names: a little brother’s and then a big’s, and a date. The last line on the page was in a hand Wes knew from the backs of work orders, small and square and pressed in." },
    { t: 'beat', text: "*Kincaid, W. / Tackett. 9 Nov 09.*" },
    { t: 'p', text: "The Monday after the barn." },
    { t: 'p', text: "“Put in for you when we got back,” Tack said. He was looking at the television, which was off. “Supposed to hand you a card in January with the rest. Then they froze you, and you don’t hand a card to a man that’s froze.” A shell went into the cup. “So I did the job without the name on it.”" },
    { t: 'p', text: "He let that sit, the way he let a pot sit." },
    { t: 'p', text: "“Name don’t change the job.”" },
    { t: 'p', text: "There was no more than that. There was no speech coming and Wes knew better than to wait for one. Tack reached into the front pocket of his jeans and brought out a bootlace, an old black one, knotted in a loop, and on it a small brass padlock key, worn bright at the shoulders. He held it out across the couch without looking." },
    { t: 'p', text: "“Somebody’s gotta have it after May.” Wes took it. It was warm from the pocket. “Don’t let Brick near the heater.”" },
    { t: 'p', text: "Wes did not ask what it opened." },
    { t: 'p', text: "“One more thing.” Tack turned his head then, finally, and looked at him from under the cap. “That uncle of yours. Carmel. I said bring him by. I meant it then.” A seed. “Now I outrank you.”" },
    { t: 'choice', id: 'e8c5_bunker', style: 'dialogue', prompt: "*Your big brother. Since November.*", options: [
      { tag: 'Formal', text: "“Yes, sir.”",
        fx: { flag: { bunkerSaid: 'sir' } },
        blocks: [
          { t: 'p', text: "“Yes, sir.”" },
          { t: 'p', text: "“Don’t.” Tack said it without heat, the way you tell a man the stove is on. “I worked for a livin’. Sit down, Catcher.”" },
          { t: 'p', text: "Wes sat, on the bucket, because the cot was not for sitting on, and turned the key over in his fingers." }
        ] },
      { tag: 'Honest', text: "“You could’ve told me in November.”",
        fx: { flag: { bunkerSaid: 'november' } },
        blocks: [
          { t: 'p', text: "“You could’ve told me in November.”" },
          { t: 'p', text: "“You knew in November.”" },
          { t: 'p', text: "It was a fact, laid down on the concrete between them like a tool." },
          { t: 'p', text: "He sat, on the bucket, and turned the key over in his fingers." }
        ] },
      { tag: 'Sit', text: "Sit down at the other end of the couch and say nothing.",
        fx: { flag: { bunkerSaid: 'sat' } },
        blocks: [
          { t: 'p', text: "He sat down at the other end of the couch. The corduroy gave and settled. He put his elbows on his knees and held the key in both hands between them and said nothing at all." },
          { t: 'p', text: "Tack let it go on. He let it go on as long as a seed takes, which with Tack was a good while: in the cheek, worked, split, the shell into the cup, the seed kept. The heater ticked. Somewhere overhead a door went, and somebody laughed on the stairs, a long way off. Neither of them looked at the other. It was the most anybody had said to him all week." },
          { t: 'if', cond: "(s['tack.bond'] || 0) < 17", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "Tack reached down beside him and pulled a green cloth book out from under the couch cushion, where it had evidently been waiting the whole time. The signature book. He opened it on his knee to the last line, which was the only line on the page with nothing on it." },
    { t: 'p', text: "“Fact’s ripe,” he said." },
    { t: 'p', text: "He took a pen out of the cap’s band, uncapped it with his teeth, and signed, slowly, as a man signs for a delivery he has checked: *L. Tackett.* He blew on it, though it was ballpoint." },
    { t: 'p', text: "“You come down here and didn’t ask what the key was for,” he said. “That’s the fact.”" },
    { t: 'p', text: "He shut the book and handed it over. Wes held it on his knee with the key on top, and the lamp threw a green circle on the floor between their boots, and there was nothing in the room that needed saying, and nobody said it." },
    { t: 'p', text: "After a while Tack stood, and stretched until his back cracked, and looked down at him a moment." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Good. Go to bed.” He went to the hot plate and put the kettle on it, for himself, with his back to the room. “Tomorrow’s just true.”" },
    { t: 'p', text: "Wes went out by the green door and up the three steps into the cold. Somewhere along Jordan Avenue he put the bootlace over his head, under his shirt, and walked home to Briscoe with a key on his chest." },
    { t: 'set', fx: { flag: { bigTack: true, bunkerKey: true }, log: "Thu Feb 18. Tack. Since November. The key on a bootlace." } },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 17", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "*The desk called at twenty to twelve, said nothing about a stairwell, examined him on the chapter’s three founders for form, and reminded him that it would not call tomorrow.*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } }
  ],
  next: 'initiation'
});
