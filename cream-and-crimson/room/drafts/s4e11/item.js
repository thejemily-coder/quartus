// S4E11 item — "Ten Hours" — TIER-1 (Wes/Caroline). CALL #87. Briscoe 4N-12. Wed Apr 28, 12:06–12:24 AM. Wes; Caroline by phone.
// "Kincaid. The desk has been in a car." (back at Read; a stairwell). The banter comes back for one night, the realest she is all week:
// m8 s4e11m8_file (hearing | primary): the Senate subcommittee on Goldman (verified: Apr 27, ten in the morning into the night; the
// chairman reading a man's own email back to him); the primary (verified: May 4; five Republicans: Coats, Hostettler, Stutzman, Bates,
// Behney). THE ENVELOPE PAID: "Has the correspondent's envelope gone to Noblesville." / "Monday. From the box outside the police station."
// / "The desk declines to ask what else you posted there." Zeta's hearing in one exchange (Reid: "fine," "also his word for dentistry";
// Owen said it himself; "I am glad of it."). Then it closes: "I liked tonight." / "It was a good session." / "I have a piece to finish.
// Good night, Kincaid." Both know what tomorrow is; neither names it.
// NEVER: tomorrow night named; "Wes"; "Good."; a result of the primary or the hearing; an unverified candidate; a poll figure; the Gulf;
// the phrase. Flags: bantersBack, envelopePaid. Stats: calls.count +1 (-> 87).
PART('item', {
  title: "Ten Hours",
  location: "Briscoe Quad · 4N-12",
  time: 'Wed Apr 28, 2010 · 12:06 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "It rang at six minutes past, which was late for it. He was sitting on his bed with the masking tape on the lamp at eye level, telling him about sheets." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 12:06 AM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid. The desk has been in a car.”" },
    { t: 'p', text: "She was back at Read. He could hear the stairwell around her, the hard echo of it and a fire door settling on its closer somewhere below. She did not say whose car or where it had been. He did not ask." },
    { t: 'p', text: "“The desk has also been watching a subcommittee on a laptop in the passenger seat,” she said, “which is not a thing it recommends. There is a great deal to file tonight. The correspondent may go first.”" },
    { t: 'choice', id: 's4e11m8_file', style: 'dialogue', prompt: "*The correspondent may go first.*", options: [
      { tag: 'Hearing', text: "File the ten-hour hearing.",
        fx: { flag: { bantersBack: 'hearing' }, log: "Wed Apr 28, call #87. I filed the Senate hearing on the bank." },
        blocks: [
          { t: 'p', text: "“The correspondent files the hearing,” he said. “Ten in the morning. A bank’s officers in a room with a Senate subcommittee. Somebody told me at eight-thirty tonight it was still going. The correspondent would like to know whether they let anybody eat.”" },
          { t: 'p', text: "“They did not let anybody eat. They let the chairman read.” He could hear her settle on a stair. “He had found a word in an email that one of their own people had written about one of their own products, and he read it back to the man, aloud, and then he read it back to the next man. The desk lost count. The word cannot be repeated on this line.”" },
          { t: 'p', text: "“It was that kind of word.”" },
          { t: 'p', text: "“It was exactly that kind of word. The desk has opinions about a chairman who reads a man his own mail. On the one hand it is theater. On the other hand, the man wrote it.” A small pause. “The desk finds that it is mostly on the other hand.”" }
        ] },
      { tag: 'Primary', text: "File the primary, a week out.",
        fx: { flag: { bantersBack: 'primary' }, log: "Wed Apr 28, call #87. I filed the primary, a week out." },
        blocks: [
          { t: 'p', text: "“The correspondent files the primary,” he said. “Tuesday. A week.”" },
          { t: 'p', text: "“Six days. It was a week at dinner.” She did not miss a beat. “Five men for one Senate nomination in the correspondent’s party. Coats. Hostettler. Stutzman. Bates. Behney.” She said them like a roll she had taken more than once. “The desk can make four of them interesting at a dinner party. It has been working on the fifth since February and regards its failure as the desk’s and not his.”" },
          { t: 'p', text: "“Which one’s the fifth?”" },
          { t: 'p', text: "“The desk does not name the fifth. It would be unkind. He may yet be interesting on Tuesday.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { bantersBack: true } } },
    { t: 'p', text: "It was the old voice. It had been gone since Saturday. It was here tonight for a few minutes, quick and dry and pleased with itself, and he lay back on the bed and let it go on, and did not say anything that might make it look round." },
    { t: 'p', text: "“Six days,” she said then. “Has the correspondent’s envelope gone to Noblesville.”" },
    { t: 'p', text: "The absentee ballot. Hamilton County. It had ridden in his bag since the Tuesday before last." },
    { t: 'p', text: "“Monday,” he said. “From the box outside the police station.”" },
    { t: 'p', text: "There was a real pause on the line. Then, with something very like the old delight, the kind he had not heard on this line since Saturday afternoon:" },
    { t: 'p', text: "“The desk declines to ask what else you posted there.”" },
    { t: 'set', fx: { flag: { envelopePaid: true } } },
    { t: 'p', text: "He laughed out loud, at the ceiling. He heard her hear it." },
    { t: 'p', text: "“It was today,” he said. “Across the street.”" },
    { t: 'p', text: "“It was.” The voice went a degree more careful; it was a street she lived on both sides of. “Reid reports that it went fine. It is also his word for dentistry.”" },
    { t: 'p', text: "That was all she was going to say across that street. He did not push on the door." },
    { t: 'p', text: "“Mr. Renner?” she said." },
    { t: 'p', text: "“Said it himself. He texted me. Cole’s tomorrow.”" },
    { t: 'p', text: "“I am glad of it.”" },
    { t: 'p', text: "She meant it, and she said it plainly, and it was not the word she had used on Saturday night. He had not expected it to be." },
    { t: 'p', text: "For a moment neither of them said anything. He could hear the stairwell, and then a door, and then not the door. Somebody laughed on his own floor and was shushed." },
    { t: 'p', text: "“I liked tonight,” he said, because it was true, and because tomorrow was tomorrow." },
    { t: 'p', text: "Last Tuesday she had said it first, on a walk, with her shoulder near his. Tonight there was a very small pause." },
    { t: 'p', text: "“It was a good session,” Caroline said. It was pleasant. It was the door of it shut on its arm, quietly, the way the inner door at Read shut, without a sound until the very end. “I have a piece to finish. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "Eighteen minutes. He lay with the phone on his chest." },
    { t: 'p', text: "She knew what tomorrow was. She had said nothing about it for eighteen minutes, and neither had he. The night before last Tuesday’s walk, on a dark path, she had asked him not to think one particular thing of her. Since Saturday she had not said one sentence to him that anybody could have thought it of. For most of the eighteen it had been almost exactly like October." }
  ],
  next: 'whitlocks'
});
