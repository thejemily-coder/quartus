// S6E01 the_answer — "The Answer" — TIER-1 ★ (DECISIONS S6E01-1: the Kappa Rho corner line, verbatim). Group A. sc 22, cap 1,100.
// Fri Sep 3, 2010, about 9:50 to 10:20 PM. The gate; the road back; the Kappa Rho curb; the corner of Jordan and Tenth.
// c13 ★ s6e01c13_after (nothing | okay | name) -> s6KissAfter. fx (fixed, guarded): caroline.trust +1 (<45), wes.belief +1 (<10).
// Reads s6TruePart (sc 12): on okay + okay she returns her own "the right size for it" knowingly (seam 12 -> 22).
// "That was the answer. Don’t make me say it as well." is her ONLY contraction of the week; she hears it and lets it stand. His one line: "I won’t."
// NEVER: a second kiss in town; "Goodnight, Wes."; a promise or a plan for tomorrow; "I'm sorry" from him; Courtney; her saying what she wants in words;
//    a look back; the matchbook; music (the radio stays off from corner to corner). Caroline exterior only.
PART('the_answer', {
  title: "The Answer",
  location: "Monroe County · the gate; the road back; North Jordan",
  time: 'Fri Sep 3, 2010 · 9:50 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She had both hands on the wheel. They were steady now. She had still not turned the key." },
    { t: 'choice', id: 's6e01c13_after', style: 'dialogue', prompt: "After. She has both hands back on the wheel.", options: [
      { tag: 'Wait', text: "Say nothing until she does.",
        fx: { flag: { s6KissAfter: 'nothing' }, log: "Fri Sep 3. After, at the gate, I said nothing until she did." },
        blocks: [
          { t: 'p', text: "He said nothing. He had asked his question and he had been answered. He did not see what a word of his could do for it now but make it smaller." },
          { t: 'p', text: "She turned the key." }
        ] },
      { tag: 'Plain', text: "“Okay.”",
        fx: { flag: { s6KissAfter: 'okay' }, log: "Fri Sep 3. After, at the gate, I said okay." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'if', cond: "f.s6TruePart === 'okay'", then: [
            { t: 'p', text: "“Yes.” She let out a breath that was very nearly a laugh. “That is still the right size for it. You have used that word twice in two days. It is holding up.”" }
          ], else: [
            { t: 'p', text: "“Yes.” She let out a breath that was very nearly a laugh. “That will do. I should not have known what to do with a larger one.”" }
          ] },
          { t: 'p', text: "She turned the key." }
        ] },
      { tag: 'Truth', text: "“Caroline.”",
        fx: { flag: { s6KissAfter: 'name' }, log: "Fri Sep 3. After, at the gate, I said her name." },
        blocks: [
          { t: 'p', text: "“Caroline,” he said." },
          { t: 'p', text: "“I know.” She turned the key, and the engine caught. “I was there.”" }
        ] }
    ] },
    { t: 'p', text: "She reached into the back without looking, and brought the shade over the seat, and put it in his lap." },
    { t: 'p', text: "“Both hands.”" },
    { t: 'p', text: "He took hold of it by the rim. It was the most ridiculous object in Monroe County. He held it like a thing that could be dropped." },
    { t: 'p', text: "He had carried it all the way from Ellettsville with both hands and had not known what he was carrying it toward. He knew now, and it weighed the same. The linen was cool. There was a place on his breastbone, the size of a palm, that was not." },
    { t: 'p', text: "She put the headlamps on and backed off the gravel. The gate went out of the light, and the white board with it. The stone stayed where it was a moment longer, and then that was gone too." },
    { t: 'p', text: "She drove exactly at the limit. She did not turn the radio on." },
    { t: 'if', cond: "f.s6KissAfter === 'nothing'", then: [
      { t: 'p', text: "A mile up the road she spoke, to the windshield." },
      { t: 'p', text: "“Thank you for not reviewing it.”" },
      { t: 'p', text: "He did not review that, either. After it nothing was said for eleven minutes." }
    ], else: [
      { t: 'p', text: "Nothing was said for eleven minutes." }
    ] },
    { t: 'p', text: "It was not the silence they had had on the way down. That one had been shut, with a zipper. This one had the top off it. The hay smell came over the glass again, and the houses began. Twice she took her right hand from the wheel and held it an inch above her own knee, and put it back on the wheel. Both times he saw it, and looked at the road." },
    { t: 'p', text: "He did not try to think it over. He had asked her a thing in four pieces, and she had turned round in her seat and answered it without a word, and it had been the most exact thing anybody had ever said to him. He had spent a year learning to read what she did not say. It had not prepared him for her saying it. He sat with a lamp shade on his knees and let the road come." },
    { t: 'p', text: "South of town a car came toward them with its lights up, and for the length of it he could see the side of her face. He looked once. Her mouth was not the mouth she had had at lunch." },
    { t: 'p', text: "Then there were streetlamps, and Third Street. It was full of the first Friday of the term: a line outside a bar, girls walking in the road in threes, a boy asleep sitting up on a wall. She drove through it at the limit with a lamp shade riding beside her in a man’s lap, and nobody on the sidewalk looked twice. It was a college town. People carried stranger things." },
    { t: 'p', text: "She turned north. She did not go up Jordan the straight way. She went round and came down onto it from above, past the stop sign." },
    { t: 'card', kind: 'location', text: "NORTH JORDAN · 10:14 PM" },
    { t: 'p', text: "She stopped at the curb a house short of her own walk. She left the engine running. The top was down, and the Kappa Rho porch light was forty feet off, with nobody under it. She looked straight ahead through the windshield." },
    { t: 'p', text: "On the second floor, at the front, the blind was dark. Somewhere in the house a girl was running a hair dryer. Caroline’s thumbs lay along the top of the wheel, side by side. He waited. He had learned at a gate, half an hour before, what waiting for her was worth." },
    { t: 'p', text: "“That was the answer,” said Caroline. “Don’t make me say it as well.”" },
    { t: 'p', text: "It was a contraction. It was the only one he had heard from her all week, and he had heard every word she said. She heard it too. He saw her hear it. Her lips closed on it, and for a second she might have gone back and set it right, as she would have for anybody’s copy. She let it stand." },
    { t: 'p', text: "“I won’t,” he said." },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'if', cond: "(s['wes.belief'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.belief': 1 } } } ] },
    { t: 'p', text: "It was two words. He did not often give her his word, and she had not often asked for it. She would get no speech out of him about a gate, and he would not ask her to put a name to it on a telephone or a porch. He meant it. He found that it cost him nothing, because he had the thing itself." },
    { t: 'p', text: "She nodded once, at the windshield. Then she held out her hands for the shade. He lifted it across by the wire ring at the top, and she took it there, and for a second her fingers were over his on the wire. He let go. She turned and stood it on the back seat." },
    { t: 'p', text: "“I shall drop you a block from yours. Not at it.”" },
    { t: 'p', text: "She did. She went down Jordan past his own porch, where there were people on the steps and a speaker going in a window. She did not turn her head, and neither did he. She stopped at the corner of Tenth, in the dark between two streetlamps, where she had collected him at a quarter past eight." },
    { t: 'p', text: "He got out. He shut the door with two fingers, as a door is shut on a sleeping house. She did not say goodnight, and neither did he." },
    { t: 'p', text: "The Saab turned in the width of the street and went back up Jordan, past the porch, two hundred yards. He stood on the corner with his hands empty and watched its brake lights come on. They stayed on for a moment, red, at the top of the street. Then they went out, and it was only Jordan on a Friday night, with a speaker going and somebody laughing on his steps, and nothing about it to show that anything had happened." }
  ],
  next: 'stinger'
});
