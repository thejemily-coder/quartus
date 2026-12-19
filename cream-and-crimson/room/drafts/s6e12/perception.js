// S6E12 perception — "Perception" (sc 18; Group D; target ~900). DECISIONS S6E12-8; REID ON THE PIPER BREAKUP STORY (verbatim); REID'S RADAR: THE PR LINE IS A SEED.
// Sun Nov 7, 2010, 9:15 – 9:38 PM. Lambda Nu, third floor front; Reid by phone from his car on State Road 37 (NOT an interstate), south of Martinsville, northbound
//   home from the Zeta alumni dinner in Indianapolis. He had the feed read to him at a gas station. Amused and fond, in that order.
// VERBATIM: Reid "You wanted something more serious than she did, Brother K? *You?*" / Wes forces a grin (for the player; Reid cannot see it) /
//   Wes "I needed some different PR for once, Halloran. You're the one that taught me perception matters." Callback: Reid, S4E04 (Sun Mar 28, 2010, across
//   Jordan): "Perception matters, though, Brother Kincaid." Reid remembers saying it and is delighted to be quoted.
// ONE seeded line of doubt ("I'm going to need to see that with my own eyes before I buy it."), then s6Costume = towel ("a horse in a towel").
// m13 s6e12m13_burger (deal | fries) -> s6e12Burger (the hamburger is still owed: E13). Reid's sign-off: sorry about Piper; "Care said the party was fun."
// Interior: three sentences (THE THEME); ends on the decision NOT to answer her text by text. reid.radar +1 (< 15; 5 -> 6). Fixed: s6ReidPR, s6PerceptionMatters.
// Every sentence Wes says is true as words. NEVER: Reid suspicious beyond the one line; Reid asking about Caroline and Wes; Reid unkind about Piper; "You dog."
PART('perception', {
  title: "Perception",
  location: "Lambda Nu · third floor front",
  time: 'Sun Nov 7, 2010 · 9:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Reid', items: [
      { from: 'reid', text: "Reid · incoming call", time: 'Sun 9:15 PM' }
    ] },
    { t: 'p', text: "He let it ring twice. Caroline had said Reid would call him first. She had been right about that the way she was right about the weather." },
    { t: 'p', text: "“*Brother K.*”" },
    { t: 'p', text: "There was road under it, a steady roar, and a turn signal somebody had forgotten to cancel, ticking. Reid was on 37 somewhere south of Martinsville, by his own report, with a garment bag across the back seat and forty Zeta alumni’s worth of steak in him. He had stopped for gas in Indianapolis, and a brother at the next pump had read him the whole row off a phone, post by post, while the tank filled." },
    { t: 'p', text: "“First,” Reid said, “the dinner. You want to hear about the dinner. A guy from the class of seventy-nine, big ring, offered me a summer. At his *firm.* In the *Loop.* I said I’d think about it. I’m pretending I don’t care. I care so much, Brother K. I cut my steak into very small pieces so I’d look serious.” The turn signal ticked. “And the house is coming back in the spring. They didn’t say it. I can feel it. Forty old guys in a room with their wallets out, you can feel a thing like that.”" },
    { t: 'p', text: "“That’s good, Reid. That’s really good.”" },
    { t: 'p', text: "“It is good.” Then the voice changed. It did not get serious. It got delighted, the way it did when he had been saving something the whole drive." },
    { t: 'p', text: "“You wanted something more serious than she did, Brother K? *You?*”" },
    { t: 'p', text: "Wes forced a grin." },
    { t: 'p', text: "Nobody could see it. He was alone in his room on the third floor of a fraternity house on a Sunday night, with the light on and the door shut and a second mark on his ribs under his shirt, and he grinned at the wall, wide, with his whole face, for the benefit of a man doing sixty on a state road in the dark. It was a good grin. It would have worked on anybody." },
    { t: 'p', text: "“I needed some different PR for once, Halloran,” Wes said. “You’re the one that taught me perception matters.”" },
    { t: 'set', fx: { flag: { s6ReidPR: true, s6PerceptionMatters: true } } },
    { t: 'p', text: "Reid laughed for a long time. He laughed the way he did everything, with all of it, and the road roared under the laugh, and at one point he had to say “Hang on, hang on,” and Wes heard the car drift and come back." },
    { t: 'p', text: "“I *did* teach you that,” Reid said, when he could. “Across the street. In March. With the pictures. I said that, standing right in front of my car.” He sounded as proud as if Wes had quoted him in a commencement speech. “Perception *matters.* Look at you. You listened.”" },
    { t: 'p', text: "“I listen.”" },
    { t: 'p', text: "“You do. You do, man.” He was still laughing a little, coming down off it. Then, lightly, as lightly as anything he had said all night: “Seriously, though. You. Serious. I’m going to need to see that with my own eyes before I buy it.”" },
    { t: 'p', text: "There was a half second on the line where nobody said anything. Only the road. Wes stood still in the middle of his room and let it go by him, the way a man on a narrow shoulder stands still and lets a truck go by, and does not breathe until it has." },
    { t: 'if', cond: "(s['reid.radar'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'reid.radar': 1 } } } ] },
    { t: 'p', text: "“Week ago you were on a horse in a towel,” Reid said, and the half second was gone. “Now you’re Mr. Commitment. I can’t keep up. Next hamburger’s on me. You’re in mourning.”" },
    { t: 'choice', id: 's6e12m13_burger', style: 'dialogue', prompt: "*Next hamburger’s on me. You’re in mourning.* The road, the turn signal, a man who has never once doubted you.", options: [
      { tag: 'Plain', text: "“Deal.”",
        fx: { flag: { s6e12Burger: 'deal' }, log: "Sun Nov 7. Reid called from the road. He said the next hamburger was on him, since I'm in mourning. I said deal." },
        blocks: [
          { t: 'p', text: "“Deal,” Wes said." },
          { t: 'p', text: "“Deal, he says. One word. That’s grief, right there. That’s a man in a dark place.”" }
        ] },
      { tag: 'Joke', text: "“Fries too. I’m grieving.”",
        fx: { flag: { s6e12Burger: 'fries' }, log: "Sun Nov 7. Reid called from the road. He said the next hamburger was on him, since I'm in mourning. I said fries too, I'm grieving." },
        blocks: [
          { t: 'p', text: "“Fries too,” Wes said. “I’m grieving.”" },
          { t: 'p', text: "“The *big* fries. The dog-sized ones. Anything you want. Onion rings. I’ll fight the girl about the rings for you.”" }
        ] }
    ] },
    { t: 'p', text: "The signal stopped ticking. Reid had found it at last. When he spoke again it was the other voice, the one that went serious the way it went serious in church, briefly and all the way." },
    { t: 'p', text: "“She seemed great, man. Piper. I liked her. I’m sorry. Really.” A truck went by him, close, a long wall of sound. “And hey. Thanks for keeping an eye on things Saturday. Care said the party was fun.”" },
    { t: 'p', text: "“Yeah,” Wes said. “It was.”" },
    { t: 'p', text: "“Okay. I’m losing you, there’s a hill. Love you, Brother K. Go to bed.”" },
    { t: 'p', text: "The line went dead. The screen said nine thirty-eight." },
    { t: 'p', text: "He sat on the bed with the phone in his hand and the grin still on his face, where he had forgotten it, and he took it off." },
    { t: 'p', text: "Every word he had said to Reid was true, and the whole of it was a lie, and he had done it grinning, to the best friend he had on that street, not ten hours after a woman he had never told a single lie to walked out of this room with his secret in her pocket and no intention of ever spending it. He had thought he could date somebody and have it cost nobody, and he had been wrong about that every day for three weeks, and tonight it had cost Reid a laugh he did not know he was paying for. He looked at the thread with one line in it, *That was careless of me.*, and he knew he was not going to answer it there." }
  ],
  next: 'one_sixty'
});
