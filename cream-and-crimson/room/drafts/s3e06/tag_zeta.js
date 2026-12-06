// S3E06 tag_zeta — "Which Girl". Group C (Opus). Tag · cutaway · exterior, camera only, no interior. heat 0.
// Dated card steps back a night: TUESDAY, 11:50 PM. ZETA CHI. Strickland and the outside hitter from the match (the clipboard pledge;
// unnamed on every page, so unnamed here too). prattLine variants (held / skipped; shook adds nothing). Strickland is never loud and
// writes nothing in frame; he does not know the ruling and the Dean's notice has not come (Feb 12). Reid is not in the room.
// New fact: he asks about Kelsey by description again, and, for the first time, about Ruth Ann. End card: Next: "Macaroni."
PART('tag_zeta', {
  title: "Which Girl",
  location: "The Zeta Chi house, North Jordan Avenue · the chapter room",
  time: 'Tue Feb 9, 2010 · 11:50 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "TUESDAY, 11:50 PM. ZETA CHI." },
    { t: 'p', text: "The chapter room was emptying after something routine. Folding chairs in rows, half of them already stacked; the trophy cases lit along one wall; a whiteboard with somebody’s committee report not quite erased. The last brothers went out talking about a girl and a pizza, in that order." },
    { t: 'p', text: "A boy in a gold T-shirt stood by the door with a towel round his neck and his hair still wet from the gym. He was reporting because he had been asked to." },
    { t: 'p', text: "Garrett Strickland was straightening a stack of chairs that was already straight. He did it with both hands, squaring the edges, one chair at a time." },
    { t: 'p', text: "“We lost,” the boy said. “Two-oh. Pratt got loud with a girl on the other side and got taken apart for it.”" },
    { t: 'p', text: "Strickland squared a chair. “And Kincaid.”" },
    { t: 'p', text: "“He didn’t do anything.” The boy shrugged under the towel. “The girl did.”" },
    { t: 'if', cond: "f.prattLine === 'held'", then: [
      { t: 'p', text: "A pause. “He held Pratt’s hand a second long, after. In the line. That’s it. That’s all he did.”" },
      { t: 'p', text: "Strickland’s hands stopped on the chairs. Then they started again." }
    ], else: [
      { t: 'if', cond: "f.prattLine === 'skipped'", then: [
        { t: 'p', text: "A pause. “Wouldn’t shake with Pratt. In the line. That’s it.”" }
      ] }
    ] },
    { t: 'p', text: "“Which girl?” Strickland said, mildly." },
    { t: 'p', text: "“The tall one. Blonde. She’s his—the Tau. With the scarf.”" },
    { t: 'p', text: "Strickland nodded, as at a thing already filed. “Is she good?”" },
    { t: 'p', text: "“She’s really good.” It came out of the boy before he could make it sound like anything else. “She put four through Pratt’s hands. Straight. The last one he sat down.”" },
    { t: 'p', text: "Strickland appeared to find that interesting, and nothing more than interesting." },
    { t: 'p', text: "“And the other one,” he said. “The one he hit at.”" },
    { t: 'p', text: "“Little. Long skirt.” The boy thought about it and came up with nothing. “I don’t know her. She’s not anything.”" },
    { t: 'p', text: "“Everybody’s something,” Strickland said, pleasantly." },
    { t: 'p', text: "He set the last chair on the stack and squared it. He did not take out a pen. He did not take out his phone. He walked to the panel by the door, where the boy stood aside for him, and turned off half the lights, and the trophy cases went on shining in the half that was left." },
    { t: 'card', kind: 'act', text: "END OF EPISODE SIX. Next: “Macaroni.”" },
    { t: 'end', summary: "Sunday a white shirt, a third pew, a house that handed you things, and a football game the whole state had to sit through. Monday a number and a coffee from across the street. Tuesday a letter from Columbus, a bag of donuts at a front desk, and a ball hit at the smallest player in the gym. Wednesday nine minutes at a table, a bit, and some steps." }
  ]
});
