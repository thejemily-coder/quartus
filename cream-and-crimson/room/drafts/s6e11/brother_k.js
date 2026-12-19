// S6E11 brother_k — "Brother K" (sc 16; Group D; ~900). DECISIONS S6E11-7; S6E11-B6; REV-3 (IN PERSON, over a hamburger).
// Thu Nov 4, 2010, 10:00 – 10:50 PM. A late grill near campus (UNNAMED: no 2010 late-Thursday spot verified this session); the walk home.
// Ten o'clock: the Hamilton wound; he texts Reid *hungry?*; Reid answers in four seconds. Wes declines the dinner HIMSELF, in his own words
//   (no phrase of Caroline's six borrowed); says the "she likes you" part twice (the second time lands); ONE apology. Reid: a half-second of
//   hurt; "golden retriever in a canoe" (new; Caroline's, via Reid); "A girl tells you what she doesn't want, you listen, that's the whole job.";
//   "*This* is better. This is what I wanted anyway. Tallent has a *foam,* Brother K." Wes pays (at the counter, before Reid can). Reid will
//   tell Care; she picked the date; interior: she picked it because it was the farthest one. reid.radar: no move. PR line unspent.
// m13 s6e11m13_decline (straight | burger) -> s6e11Decline. Fixed: s6DinnerOff.
// The pencil from Assembly Hall is in a mug on Piper's desk (nineteen: she dropped it there), so the clean place on his desk stays clean.
// NEVER: a false reason; Piper blamed or made to look difficult; "three people pretending" said to Reid; Reid suspicious; a second apology.
PART('brother_k', {
  title: "Brother K",
  location: "A grill near campus · a booth",
  time: 'Thu Nov 4, 2010 · 10:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At ten he took the Hamilton off in the empty library and wound it, twenty turns, and put it back on. Then he took out the 3GS and typed one word." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'wes', text: "hungry?", time: 'Thu 10:01 PM' },
      { from: 'Reid', text: "ALWAYS. where", time: 'Thu 10:01 PM' }
    ] },
    { t: 'p', text: "Four seconds. Wes had watched the clock do it." },
    { t: 'card', kind: 'time', text: "10:18 PM" },
    { t: 'p', text: "The grill was a block off campus, a long low room with a flat-top behind the counter and the smell of it in the coats of everybody who came in. You ordered at the register and they called your name. There were six booths in red vinyl that had been patched with red tape, which did not match. A television in the corner had a ball game on with the sound off." },
    { t: 'p', text: "Reid came in loud, in the hunter-green quarter-zip, with his hair still wet from something. “Brother *K.* You *texted.* You’ve never once texted me a question. I screenshotted it.”" },
    { t: 'choice', id: 's6e11m13_decline', style: 'action', prompt: "Reid, at the register, reading the board like it owes him money.", options: [
      { tag: 'Straight', text: "Say it before the food.",
        fx: { flag: { s6e11Decline: 'straight' }, log: "Thu Nov 4, a grill off campus. I told Reid the dinner was off before we'd even ordered." },
        blocks: [
          { t: 'p', text: "Wes did not let him get to the register. He steered him into the nearest booth by the elbow and said it there, before either of them had anything to hold." }
        ] },
      { tag: 'Burger first', text: "Order first. Then say it.",
        fx: { flag: { s6e11Decline: 'burger' }, log: "Thu Nov 4, a grill off campus. I let Reid order and sit down before I told him the dinner was off." },
        blocks: [
          { t: 'p', text: "Wes ordered for both of them, and paid, while Reid was still arguing with the girl about whether the onion rings were really rings. Then he sat down across from him in the patched booth and said it there." }
        ] }
    ] },
    { t: 'p', text: "“Tuesday’s off,” Wes said. “For Piper and me. Tallent.”" },
    { t: 'p', text: "He watched it land. For about half a second Reid’s face did a thing it did not know how to hide, because nobody had ever asked it to learn. It was a kid’s face at a door. Then it was gone, and Reid was Reid again, and worried." },
    { t: 'p', text: "“She asked me not to bring her,” Wes said. “The four of us, the tablecloth. It’s not her thing. I told her I wouldn’t. And it’s not you. She thinks you’re great.”" },
    { t: 'p', text: "“Did I come on too strong?” Reid said. He was not listening yet. “I come on strong. I know I do. Care says I come on like a golden retriever in a canoe.” He put both hands flat on the table. “I texted in *capitals.* I said *dont fight me.* That’s a lot, from a guy she met once in a hat.”" },
    { t: 'p', text: "“Reid. Listen. It’s not you.” He said it slower. “She likes you. She told me you talked to her for seven minutes at the party and she’d have given you ten. She doesn’t say that about people. She keeps score.”" },
    { t: 'p', text: "That one got through. Wes saw it get through. Reid sat back against the red tape." },
    { t: 'p', text: "“Ten,” he said. “She said ten.”" },
    { t: 'p', text: "“She did.”" },
    { t: 'p', text: "“I’m sorry, man,” Wes said. “You set it up. I know you did.”" },
    { t: 'p', text: "It was the only one he gave. It was a true one, and he let it be enough." },
    { t: 'set', fx: { flag: { s6DinnerOff: true } } },
    { t: 'p', text: "Reid held up a hand. “Say no more. Seriously.” He shook his head at himself, at the canoe. “A girl tells you what she doesn’t want, you listen. That’s the whole job. My dad never learned that one. I’m learning it. I’m learning it right now, in a booth.”" },
    { t: 'if', cond: "f.s6e11Decline === 'straight'", then: [
      { t: 'p', text: "Wes went up to the register then and ordered for both of them, and paid, before Reid had got himself out of the booth." }
    ] },
    { t: 'p', text: "A girl behind the counter called *Kincaid* like a dare. Reid got up and came back with two red plastic baskets on paper, two burgers and one order of fries the size of a small dog, and set one basket in front of Wes as if he had cooked it." },
    { t: 'p', text: "He looked down at his, and then around the room, at the patched booths and the flat-top and the silent television. He picked up the burger with both hands." },
    { t: 'p', text: "“*This* is better,” Reid said, with his mouth already full. “This is what I wanted anyway. Tallent has a *foam,* Brother K. I looked at the menu. There’s a *foam* on the duck. I was going to have to have an opinion about a foam in front of your girlfriend.”" },
    { t: 'p', text: "They ate. Reid talked about his mother, who had voted in Winnetka in pearls as if somebody might check. Wes listened and ate and found that he was hungry, which surprised him." },
    { t: 'if', cond: "f.s6e11Decline === 'straight'", then: [
      { t: 'p', text: "When they went up for refills Reid found out, from the girl at the register, that both burgers had been paid for by the other guy. He turned around with his whole body." },
      { t: 'p', text: "“You *paid?* When did you *pay?*”" },
      { t: 'p', text: "“When you were learning it.”" }
    ], else: [
      { t: 'p', text: "When they went up for refills Reid found out, from the girl at the register, that both burgers had been paid for before he sat down. He turned around with his whole body." },
      { t: 'p', text: "“You *paid?* When did you *pay?*”" },
      { t: 'p', text: "“When you were fighting about the onion rings.”" }
    ] },
    { t: 'p', text: "“I said *dont fight me.* I said it in *writing.*” He pointed a fry at him. “Next one’s mine. That’s not a negotiation.”" },
    { t: 'p', text: "Out on the sidewalk at a quarter to eleven he zipped the quarter-zip to his chin and looked up the street toward the row." },
    { t: 'p', text: "“I’ll tell Care,” he said. “Don’t you call her, I’ll do it. She’s gonna be disappointed. She picked the date. She sat there with the calendar for like twenty minutes. She never takes twenty minutes on anything.”" },
    { t: 'p', text: "She had picked it because it was the farthest one." },
    { t: 'p', text: "“Tell her thanks,” Wes said. “For picking it.”" },
    { t: 'p', text: "“I will.” Reid clapped him on the shoulder, hard, the way he did, and went off up the block with his hands in his pockets, a man who had come out for a hamburger and gone home with one. Nothing in him had moved an inch. To Reid it was a couple being a couple, and a friend who had texted a question." },
    { t: 'card', kind: 'time', text: "10:50 PM" },
    { t: 'p', text: "Wes walked home the long way. The house was quiet under him when he came up the stairs, quieter than a Thursday had any right to be. Somebody had left the hall light on for him. His room was as he had left it: the Sheaffer, the lamp, the library book, and beside them the clean place in the dust where the plate had been." },
    { t: 'p', text: "He had come away from Assembly Hall last night with a pencil behind his ear, meaning to put it there. It was in a mug on Piper’s desk, where she had dropped it without turning around. He stood and looked at the clean place, and did not put anything on it." }
  ],
  next: 'stinger'
});
