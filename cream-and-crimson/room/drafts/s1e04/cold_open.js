PART('cold_open', {
  title: "Day Eighteen",
  location: "Briscoe Quad · the north stairs, then the SRSC",
  time: "Thu Oct 1, 2009 · 5:14 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 0 }, flag: { hasDesk: true } } },
    { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'if', cond: "s['dani.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.bond': 10 } } } ] },
    { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
    { t: 'if', cond: "!has('numbersSwapped')", then: [ { t: 'set', fx: { flag: { deskSource: 'roster' } } } ] },
    { t: 'p', text: "October came in cold. Nobody had ever found the heat in the north stairwell, and at 5:14 on Thursday morning Wes could see his breath in it, and Isaiah’s, a half-flight down. He watched Isaiah’s." },
    { t: 'p', text: "Day eighteen of two-a-days. Two basketballs, a nod, the door eased shut on its closer; Kirk Franklin, tinny, out of one earbud. Nobody talked. That was the arrangement. Since Sunday it had a second clause, and nobody had read that one aloud either." },
    { t: 'p', text: "His watch said he had slept four hours and forty minutes. He had spent some of the rest listening to the bottom bunk. It was a new habit, and he didn’t like what it said about him. A man breathing in his sleep sounds like a man breathing in his sleep. He had listened anyway, like somebody waiting on a verdict in a language he didn’t speak." },
    { t: 'p', text: "Isaiah went down at the pace he had always gone down, the ball in his left hand, one tap on every landing. For a month Wes had thought that was just how the man took stairs. He understood now that it was a decision. Somebody had worked out exactly how fast a body could go and still have it look like nothing." },
    { t: 'p', text: "It was twelve steps from the fourth floor to the landing between four and three. He hadn’t known that a week ago. He had rebounded Monday, Tuesday and Wednesday, and he knew it now the way he knew the throw down to second. Isaiah came onto the landing and did not look at the rail. He did not look at it very thoroughly." },
    { t: 'choice', id: 'e4m1_landing', style: 'action', prompt: "*The landing between four and three.*", options: [
      { tag: 'Cover', text: "Stop on the landing and retie a shoe that doesn’t need it.",
        fx: { stat: { 'isaiah.bond': 1 }, log: "Retied a shoe on the north stairs." },
        blocks: [
          { t: 'p', text: "Wes went down on a knee on the landing and pulled out a lace that had been fine." },
          { t: 'p', text: "Isaiah waited on the step below, the ball on his hip, his free hand hanging nowhere near the rail. He waited exactly as long as a shoe takes." },
          { t: 'p', text: "“You tie like a catcher,” he said. “Double knot.”" },
          { t: 'p', text: "He knew what it was. He let it be a shoe." }
        ] },
      { tag: 'Ask', text: "“You good?”",
        fx: { flag: { askedOnStairs: true }, log: "Asked a question on the north stairs." },
        blocks: [
          { t: 'p', text: "“Slept right,” Isaiah said, and turned around to say it, with a smile that had his whole face in it. It closed the subject like a door on a spring." }
        ] },
      { tag: 'Silence', text: "Say nothing. Take the landing at his pace.",
        fx: { log: "Kept pace on the north stairs." },
        blocks: [
          { t: 'p', text: "Twelve steps. He counted all twelve. Then the landing, four strides of it, and Isaiah’s shoulders going down ahead of him, loose, unhurried, and the next twelve." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "The SRSC" },
    { t: 'p', text: "Two hundred makes. At half past five the gym belonged to a custodian’s cart and one sophomore doing something private with a jump rope. Wes stood under the rim and fed, and counted. He counted the breath between shots. He counted the color at the mouth, which was not a number, and he counted it anyway. Catching had been good practice for this. You spent eleven years watching one man’s body for the thing he wouldn’t tell you about his arm." },
    { t: 'p', text: "At a hundred and forty Isaiah put his hands on his knees." },
    { t: 'beat', text: "One. Two. Three." },
    { t: 'p', text: "It was the old three-count, the one from August, and it ended on three. Wes had the ball. He held it one second longer than a rebounder should." },
    { t: 'p', text: "“Feed me,” Isaiah said pleasantly, to the floor." },
    { t: 'p', text: "He fed him. One forty-one." },
    { t: 'p', text: "The envelope had gone in Monday. On the sill upstairs there was a clean rectangle in the dust where it had lain for two weeks. “A week from Monday, maybe,” Isaiah said at one-eighty, as though somebody had asked. “That’s what they’re saying. They’ll post it.” The net snapped. “Forty guys. One door.”" },
    { t: 'p', text: "They walked back in the first light, past the stadium, with their breath going up ahead of them. Isaiah had the towel on his neck and both balls under one arm. He was sunny. He said it without being asked and without turning his head." },
    { t: 'p', text: "“You been counting. I can hear you counting.” The grin, all of it. “Count the makes.”" },
    { t: 'p', text: "That was all he said. He held the door." },
    { t: 'card', kind: 'act', text: "CREAM & CRIMSON" },
    { t: 'card', kind: 'act', text: "Copenhagen" }
  ],
  next: 'grade_sheet'
});
