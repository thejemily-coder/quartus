// S5E07 the_crossing — "The Crossing" — TIER-1 ★ (the user's final image, exact). Group B. sc 26, cap 2,200. SEASON FINALE: last scene.
// Sat Aug 28, 2010, 4:30 PM – a little before 6:00 PM EDT. The Lambda Nu porch, North Jordan. Warm, long light; the heat breaking (adjectives only).
// b1 Sully's 197, said in person across the rail (no 5:15 text: he slept through it). E6 read (§1.5 #18; real save 'count'): s5e6Sully (where | count | talk),
//    one clause. sully.bond +1 (guarded 30). s5SullyOneNinetySeven.
// b2 the street; the Zeta Chi couch (suspended; the notice; Cole on one end, arguing Indiana with Naveen: neither is a Lambda Nu brother per
//    SERIES_CANON, so they are on the Zeta walk, not the porch); the Cee Lo song, the clean one, once. Dani's second text, E6 read
//    (§1.5 #14): s5e6Dime (pay | lolla | k). s5DaniBack. Ruth Ann's washed-car sentence is in his pocket (the letter); not taken out.
// b3 roll-call, one line each: Lincoln (far side, a library book raised an inch); Isaiah and Simone on bikes; Rhett on his phone; Drew and the
//    chart; Teo. A WHITE LEXUS goes up Jordan once, slowly, windows up, and does not stop (camera only; unnamed; nobody else notes it).
//    Piper and Hannah are not on the page.
// b4 m13 s5e07m13_porch (sully | house | glider) -> s5e7Porch.
// b5-b7 THE SAAB: navy, TOP DOWN (the user's image as given in the task text and bible §7.7; the sheet's "top up" is not used: flagged), boxes
//    in the back seat, from the north, the FAR KERB, no door named (ruling 16). She gets out on the street side: white shirt, sleeves rolled,
//    the watch (no comment). E6 read (§1.5 #2; real save 'still'): s5e6Hands (still | down | hers), ONE sentence of the hill, same length each.
//    The look: a street's width; one minivan; eleven brothers and none of them in the sentence. He is standing in all.
// b8 c14 ★ s5e07c14_hand (hand | still) -> s5Final. wes.want +1 (guarded 25). b9 the flicker of a smile. b10 she shuts the door without
//    looking at it and steps off the kerb. b11 END OF SEASON FIVE. No stinger, no tag, no "Next:" card.
// HARD RULES: no dialogue between them; neither name is spoken, and neither name appears in this scene's narration at all ("he" / "she");
//    no touch (touches stay 47); no kiss or the idea of one; no Reid; no promise; the sweatshirt is in a box and is not seen; no other girl in the
//    frame; nobody else's reaction; no music under the look; nothing states what she has decided.
// Flags: s5Final, s5e7Porch, s5SullyOneNinetySeven, s5DaniBack.
PART('the_crossing', {
  title: "The Crossing",
  location: "Bloomington · the Lambda Nu porch, North Jordan",
  time: 'Sat Aug 28, 2010 · 4:30 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "No number had come at a quarter past five that morning. He had woken at six without it and lain looking at the phone, and then he had heard snoring through the wall, even and unhurried, and had gone back to sleep himself." },
    { t: 'p', text: "Sully delivered it at half past four in the afternoon, by hand. He came along the porch with a box of somebody’s trophies and set it on the rail between them." },
    { t: 'p', text: "“A hundred ninety-seven, Carmel.”" },
    { t: 'p', text: "“You didn’t send it.”" },
    { t: 'p', text: "“I slept through it. I woke up at nine and it was already a hundred ninety-seven. Nobody had done anything about it. It just was one.” He looked a little offended. He had red hair and Tack’s blue cap and a sunburn from a lumberyard, and he looked like a man who had been short-changed and could not find the mistake." },
    // E6 read (§1.5 #18): s5e6Sully. How the before-call at the beer tent went, in one clause. where | count | talk. Real save: 'count' (Wes: "Say the number.").
    { t: 'if', cond: "f.s5e6Sully === 'count'", then: [
      { t: 'p', text: "“Three weeks ago I’m behind a beer tent ringing you up, and the first thing out of you is the number. You made me say it. Today I overslept.” Sully turned one of the trophies so that the little brass batter faced the street. “That’s the whole report. It’s so boring. I can’t tell you.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6Sully === 'talk'", then: [
        { t: 'p', text: "“Three weeks ago I’m behind a beer tent ringing you up. You talked. Today I overslept.” Sully turned one of the trophies so that the little brass batter faced the street. “That’s the whole report. It’s so boring. I can’t tell you.”" }
      ], else: [
        { t: 'p', text: "“Three weeks ago I’m behind a beer tent ringing you up. You walked. Today I overslept.” Sully turned one of the trophies so that the little brass batter faced the street. “That’s the whole report. It’s so boring. I can’t tell you.”" }
      ] }
    ] },
    { t: 'p', text: "“A hundred ninety-seven.”" },
    { t: 'p', text: "“There he is.” Sully took the number back like change, and was fine. It was a thing that had not happened for a hundred and ninety-seven days, and it had no story in it at all. That was what they had been after since December." },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s5SullyOneNinetySeven: true } } },
    { t: 'p', text: "It was the last Saturday before classes, and North Jordan was a street of minivans. They stood double-parked up both sides with their back gates open and fathers bent into them. Every house on the row had a box fan in a window. The porch had one of its own, on the boards by the door, on an orange cord, blowing warm air at eleven brothers and Drew’s boxes. It had been hot since June. Today, for the first time, the air had begun to move a little without being made to, and the light had gone long and yellow in the maples." },
    { t: 'p', text: "Freshmen went by in new shirts with their mothers. A man in a Purdue cap stood in the road reading a parking sign all the way to the bottom, with his hands on his hips, and then read it again. A girl went up the walk of the house next door with a box fan under each arm and the cords dragging. All down the row people were being left somewhere, and you could tell which of them minded." },
    { t: 'p', text: "Across the way a couch was going up the Zeta Chi steps. There was a notice on that door, with a seal on it, and the couch got as far as the notice and came back down. Cole Mahler had one end. He set it on the walk and sat on the arm, in the fall, as he had said he would be, and went on telling Naveen Krishnamurthy about Indiana. Naveen had Coats by six. Cole had Ellsworth, on no evidence. Whoever had signed the notice did not come out, and neither did the man who was supposed to inherit the place." },
    { t: 'p', text: "A speaker in a second-floor window up the row had the Cee Lo song, the clean one, the one that could be played at a street of parents. It played it once." },
    { t: 'p', text: "He had answered Tanner at noon: *when you’ve got a floor.* He answered Dani now." },
    // E6 read (§1.5 #14; real save 'pay'): s5e6Dime. Dani's second text. pay | lolla | k.
    { t: 'if', cond: "f.s5e6Dime === 'lolla'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
        { from: 'wes', text: "back", time: 'Sat 4:52 PM' },
        { from: 'dani', text: "the pigeon died", time: 'Sat 4:53 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5e6Dime === 'k'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'wes', text: "back", time: 'Sat 4:52 PM' },
          { from: 'dani', text: "k.", time: 'Sat 4:53 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'wes', text: "back", time: 'Sat 4:52 PM' },
          { from: 'dani', text: "u owe me a sunday", time: 'Sat 4:53 PM' }
        ] }
      ] }
    ] },
    { t: 'set', fx: { flag: { s5DaniBack: true } } },
    { t: 'p', text: "He put the phone in his pocket. There was a letter in the other one, two pages in a round hand, folded in four. It had a sentence in it that he had by heart. *People wash a car when it is going somewhere that matters.* Ruth Ann Yoder had set that down in LaGrange County without one word of comment and gone on to the weather. He left it where it was." },
    { t: 'p', text: "People went by. Lincoln Zhou passed on the far walk with a library book. He did not cross and he did not call out; he raised the book an inch, as a man touches his hat, and kept his pace. Isaiah Booker and Simone came down the middle of the street on bicycles, not fast, and Isaiah took two fingers off the handlebar. Drew had the work chart and was crossing things off it." },
    { t: 'p', text: "On the top step Rhett Strand was reading his telephone with the look of a man whose notices were mixed. “Kokomo has not let it go,” he said, to the porch at large. “Strand has been asked a direct question, twice, by a woman with a camera. Strand has been unavailable for comment. It is a new sensation and he does not care for it.” Drew said, without turning round, that Strand could go on not caring for it." },
    { t: 'p', text: "Teo was entering the boxes. He got to the trophies, and counted them, and looked up. “Yesenia says there’s a cookout coming. She says what she said at the gate stands, and I’m to say it like that.” He wrote something. “I’ve said it.”" },
    { t: 'p', text: "“Tell her I heard.”" },
    { t: 'p', text: "At twenty past five a white Lexus came up Jordan from the south. It came slowly, in the one clear lane, with its windows up and the sun on the glass. It did not slow down any more at the porch, and it did not stop. He watched it to the corner. Nobody else had any reason to." },
    { t: 'choice', id: 's5e07m13_porch', style: 'action', prompt: "The porch, Saturday, a little before six.", options: [
      { tag: 'Sully', text: "The rail, with Sully.",
        fx: { flag: { s5e7Porch: 'sully' }, log: "Sat Aug 28. A little before six I was on the porch rail with Sully." },
        blocks: [
          { t: 'p', text: "He sat up on the rail beside the trophies, with his heels hooked on the lower bar. Sully had a lime and a pocketknife and was not talking. From the rail he could see the whole street, to the stop sign at the north end." }
        ] },
      { tag: 'House', text: "The steps, with Drew and Rhett.",
        fx: { flag: { s5e7Porch: 'house' }, log: "Sat Aug 28. A little before six I was on the porch steps with Drew and Rhett." },
        blocks: [
          { t: 'p', text: "He sat down on the steps, a step below Rhett and one above Drew. Drew read him a line off the chart and he said yes to it. From the steps he could see the whole street, to the stop sign at the north end." }
        ] },
      { tag: 'Alone', text: "The glider, alone.",
        fx: { flag: { s5e7Porch: 'glider' }, log: "Sat Aug 28. A little before six I was on the porch glider by myself." },
        blocks: [
          { t: 'p', text: "He sat down on his half of the glider. Nobody came and took the other half. It was not that kind of afternoon. From the glider he could see the whole street, to the stop sign at the north end." }
        ] }
    ] },
    { t: 'p', text: "Somebody turned the box fan off. It was not needed. The blades ran down, and then the porch could hear the street." },
    { t: 'p', text: "He was not waiting. He had told himself so at five, and at ten past, and when the Lexus had gone. It was Saturday on a porch, and there was a chart with his name on it, and he had carried what the chart said. He had the watch on. It had been wound twenty turns at midnight and it was right. Twice in the last hour he had looked at the stop sign at the north end of the street, and both times it had been a stop sign." },
    { t: 'p', text: "She had said he would be on this porch. She had said he always was. He had found that he did not mind being a thing she could count on finding. There were worse uses for a man. He had been asked for very little this summer and had given all of it, and the last of what he had been asked was to be where he was left. He could do that. He was good at it." },
    { t: 'p', text: "On Thursday he had done the subtraction and got half past six. It was not yet six." },
    { t: 'p', text: "The car came down North Jordan from the north. He knew it before he knew he was looking at it. It was navy blue, and low, and old, and it had two white headlamps where it had once had a white one and a yellow. She had changed the yellow herself, in January, with cold hands. It had been washed. The top was down. There were boxes in the back seat, built up above the doors and roped, and one more belted into the seat beside the driver. It came past the minivans without hurry and drew in at the far kerb, under the lamp. It was not in front of any door. It was across from his." },
    { t: 'p', text: "He had looked at that kerb from a window for six nights. On Wednesday at midnight he had walked past it and not looked." },
    { t: 'p', text: "The engine stopped. With the top down there was nothing over her, and he saw her before she had done anything about being seen. She sat for a second with both hands still on the wheel. Then she pulled up the brake." },
    { t: 'p', text: "She got out on the street side. She had on a white shirt with the sleeves rolled above the elbow, and the small gold watch. Her hair had two hundred and sixty miles of wind in it and she had not put it right. She had dark glasses on. She stood up out of the car with one hand on the top of the door, and she did not look along the porch for him. She looked at the porch, and he was what was on it. Then she took the glasses off, and folded them, and held them." },
    // E6 read (§1.5 #2; real save 'still'): s5e6Hands. One sentence of the hill; same length in each. still | down | hers.
    { t: 'if', cond: "f.s5e6Hands === 'down'", then: [
      { t: 'p', text: "He thought, once, of a rise of grass at dusk, and of his hands flat in the grass." }
    ], else: [
      { t: 'if', cond: "f.s5e6Hands === 'hers'", then: [
        { t: 'p', text: "He thought, once, of a rise of grass at dusk, and of her hand in both of his." }
      ], else: [
        { t: 'p', text: "He thought, once, of a rise of grass at dusk, and of his hands that had not moved." }
      ] }
    ] },
    { t: 'p', text: "He was standing. He did not know when he had done it." },
    { t: 'p', text: "Neither of them did anything. It went on longer than a look across a street is supposed to. He had been looked at by her over a table, and down a stair, and along the whole length of a blanket with somebody else between them, and each of those times one of them had had a remark ready. Nobody had one now. It was too far to say anything without calling out, and they were neither of them people who called across a street." },
    { t: 'p', text: "There was a street between them. It was two lanes and two rows of parked cars wide, and it had tar in the seams. A minivan with Ohio plates came down it and went between them, with a lamp lying across the back seat, and for the length of the van he could not see her. Then it was past. She had not moved. Nothing else came." },
    { t: 'p', text: "There were eleven brothers on that porch, and boxes, and a fan running down. The speaker up the row had gone on to something else. He did not hear it. He had talked to her nearly every night since May, and on every one of them she had been a voice at the height of his ear. He had last seen her at a gate in Chicago, twenty days ago, with a crowd going by on both sides. Now she was forty feet off, standing in the road beside a washed car, in the last of the heat, looking at him. She was browner than she had been at the gate. She looked tired from the road and she had not troubled to hide it, and he had never seen her let a street watch her be tired." },
    { t: 'choice', id: 's5e07c14_hand', style: 'action', prompt: "She has seen him. He is standing.", options: [
      { tag: 'Hand', text: "Lift one hand, shoulder high, and hold it.",
        fx: { flag: { s5Final: 'hand' }, log: "Sat Aug 28, North Jordan. She stopped at the far kerb and looked across. I stood up and lifted one hand." },
        blocks: [
          { t: 'p', text: "He lifted his right hand. He brought it up as high as his shoulder, open, and held it there. It was not a wave. It was a hand held up where it could be seen from across a street, by a man who wanted it known that he was there." }
        ] },
      { tag: 'Still', text: "Keep both hands where they are.",
        fx: { flag: { s5Final: 'still' }, log: "Sat Aug 28, North Jordan. She stopped at the far kerb and looked across. I stood up and kept my hands where they were." },
        blocks: [
          { t: 'p', text: "He kept his hands where they were, down at his sides, open. He did not wave and he did not call. He stood on a porch where he could be seen from across a street, like a man who wanted it known only that he was there." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'p', text: "She saw him." },
    { t: 'p', text: "Then there was the smile. It was small. It came at one side of her mouth and was gone, as if she had caught it starting. Then it was not gone. It came back to the same place and stayed there." },
    { t: 'p', text: "He knew the one she had for a room. He had watched it work on deans and on mothers and on eleven men at a dinner. It was a good smile, and it was level, and she could put it on in a doorway. This was not that one. This one was a little crooked, and she had not put it on. He did not know what it was for. He knew that he would have stood on that porch a year to get it." },
    { t: 'p', text: "She shut the car door behind her without looking at it." },
    { t: 'p', text: "She stepped off the kerb." },
    { t: 'card', kind: 'act', text: "END OF SEASON FIVE." },
    { t: 'end', summary: "A new telephone, and one word from it. A column, and a fight at two in the morning that was only about a column. A whole day at a fair, and an honest answer beside a wheel. A card in a mirror that says eight. One count out of twenty-four. A nail in wet concrete, a bottle of ink, a bag of ice handed out of a car window. A Sunday night that nobody saw, and the same back stair on a Wednesday. A porch on a map. Then a navy car at the far kerb, a street, and somebody stepping off into it. Season Six starts there." }
  ]
});
