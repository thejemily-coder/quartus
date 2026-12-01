PART('bid_lincoln_out', {
  title: "Democracy",
  location: "Briscoe Quad · Lincoln and Naveen’s door, fourth floor",
  time: "Mon Oct 5, 2009 · 5:44 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Colin’s hands were empty now. He came back up the hall toward the stairs, past the door with the poster on it. He slowed. He did not stop. That was all it took." },
    { t: 'p', text: "The door was already open. Lincoln stood in it with the notebook in his hand and a finger in the page. He had watched four envelopes go down a hallway and had counted doors. He was good at counting doors." },
    { t: 'if', cond: "f.lincoln === 'asked'", then: [
      { t: 'p', text: "Colin stopped after all, two steps on, because he was not a coward on his good days, and he turned around." },
      { t: 'p', text: "“Mr. Zhou. I asked. It was asked for. It failed by two. I wanted you to have it from the chair, and not from a hallway.”" },
      { t: 'p', text: "Lincoln took that in, standing very straight. “Who asked for it to be asked?”" },
      { t: 'p', text: "Colin did not look at Wes. Lincoln did." },
      { t: 'p', text: "“Ah.” He nodded slowly, a man confirming a figure. “This is good information. A club that votes is a club that can vote no.” He opened the notebook. “This is a STRONG AUDIENCE. For democracy.”" },
      { t: 'p', text: "He wrote it down. Wes was close enough to see the pen. It was not quite steady, and Lincoln looked at it as if it belonged to somebody else, and finished the line anyway, and underlined it." },
      { t: 'p', text: "“I will still come to the porch,” he said. “I will be the press.” And he went in, and Naveen went in after him." },
      { t: 'p', text: "A minute later Naveen came out again and shut the door behind him, and for once turned the Flip off." }
    ], else: [
      { t: 'p', text: "Nobody stopped. Colin went on to the stairs, and the hall was a hall again." },
      { t: 'p', text: "Lincoln said to Naveen, lightly, in a voice pitched exactly to carry: “In China, when the list goes up and you are not on it, at least there is a list.”" },
      { t: 'p', text: "He shut the door without a sound." },
      { t: 'p', text: "A second later, through it, in the voice he used for the stage, to a room with nobody in it:" },
      { t: 'p', text: "“My friends are here.”" },
      { t: 'p', text: "Then nothing. A chair. The notebook, probably, being opened on a desk." },
      { t: 'p', text: "Wes stood in the hall with an index card in his hand that said *bring the dog a tie.* Naveen, beside him, looked at the shut door for a while, and for once turned the Flip off." }
    ] },
    { t: 'p', text: "“He’d have been good at it,” Naveen said. “He takes notes at *lunch.*”" },
    { t: 'p', text: "Down the hall Isaiah was still in their doorway with the ball on his hip. He had seen all of it. He was the kind of man who would have." },
    { t: 'if', cond: "f['isaiah.heart'] === 'trainer'", then: [
      { t: 'p', text: "He said it to the doorframe, not to Wes, and that did not make it less true. “That one’s gonna sit on you a while.”" }
    ], else: [
      { t: 'p', text: "“That one’s gonna sit on you a while,” he said, low." }
    ] },
    { t: 'p', text: "It was not a rebuke. It was information, from a man who was carrying his own." }
  ],
  next: 'bid_night'
});
