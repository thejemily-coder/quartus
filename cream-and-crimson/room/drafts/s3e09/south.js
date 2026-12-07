// S3E09 south — "Love You" — TIER-1 (Group B, Kelsey). Sun Feb 28, 8:30 PM - Mon Mar 1, 12:12 AM. Heat 5 (tender; unhurried).
// SR 37 SOUTH (~600): quiet six miles; Ruth Ann's Pyrex level in both hands, taped finger out; "Need You Now" once, no lyric: "Not that
// one. That's a sad one." Off; nothing else on. Then, knowingly (DECISIONS): "You'd be a good one. When you tell him." e9m12_whentell
// (teachSaidByK; whenTell summer|fact|hand). THE MARTINSVILLE LIGHT (a red light in Martinsville; no intersection named): "Love you."
// e9c13_martinsville (ilyAgain; ilyAgainHow back|first|score; kelsey.bond +1 fixed, clamp 26). Her hands are on the plate: he cannot
// take them (the joke, unspoken). She sleeps with the plate level to the Bloomington exits; he drives without the radio.
// TETER LOT 10:05 (~150): Hannah. e9m11_hannah (hannahSmall tomorrow|teddy|did).
// LEAD-IN (~450): Bree at Shayna's (Post-it); the Pyrex into the mini-fridge; the lamp on, low, to see the plate; "Tomorrow."
// EXPLICIT PASSAGE (from "She undressed him first" to "She laughed, once, quietly, at the ceiling" excluded; ≤900 words, counted):
// BOTH ARE ADULTS (Kelsey b. Jun 14, 1991, 18; Wes b. Mar 9, 1991, 18). Fully explicit, anatomically frank, tender, unhurried. The
// T-shirt laugh is the one light moment and comes first. The watch stays on. The taped finger held away like a dancer's. He goes down on
// her. She is on top; she wants his face in the light. She comes first, with his name; he comes after, her forehead on his. "Love you"
// once each, after. Condom from her drawer. No consent-formula beat. No duration phrasing reaching before 18. NO CAROLINE INTERIOR.
// AFTER (~300): asleep in ninety seconds; one sentence of interior, about the table. pastIt/cameBack do not move. Phone silent to 12:20.
PART('south', {
  title: "Love You",
  location: "State Road 37 south · Teter Quad, Kelsey’s room",
  time: 'Sun Feb 28, 2010 · 8:30 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "South of Indianapolis the road went dark all at once, the way it always did, as if somebody had pulled the plug on the suburbs at a particular exit. Then it was fields, and the reflectors on the posts, and now and then a farmhouse a long way back with one light on in the kitchen." },
    { t: 'p', text: "Kelsey had the Pyrex on her lap. She held it in both hands, level, by the rim, with the foil crimped down tight and the taped fingers sticking out to one side, stiff, like a lady holding a teacup. She had not said anything since the 465 interchange. It was six miles now. He had never known her quiet for six miles. He looked over once, at a mile marker, to see whether something was wrong, and nothing was wrong. She was looking out at the dark fields with the dash lights on her face and she was only full. She was full of the day, the way you are full of a meal." },
    { t: 'p', text: "The radio was on low, because it had come on with the car. Somewhere past the county line “Need You Now” came on, which he knew from every gas station in Indiana since August, a man and a woman taking turns being lonely on the radio." },
    { t: 'p', text: "Kelsey took one hand off the plate and turned it off." },
    { t: 'p', text: "“Not that one,” she said. “That’s a sad one.”" },
    { t: 'p', text: "She put her hand back on the plate, level, and did not turn anything else on, and the car was the tires and the heater after that. Teddy’s box score was folded in her coat pocket, the page torn off the clipboard at the table. Every so often she took her good hand off the plate and touched the pocket to see that it was still there, and put the hand back." },
    { t: 'p', text: "Another mile. Then she said it to the windshield, easily, as if she were picking up something she had set down at the table three hours ago and come back for." },
    { t: 'p', text: "“You’d be a good one,” she said. “When you tell him.”" },
    { t: 'p', text: "She had sat on her hands all day. She had sat on them through a box score and a roast and *What do you do with it,* and she had sat on them on purpose, with a bounce, in a dorm room on Monday, so that he would see her do it. She had waited till it was just the car." },
    { t: 'set', fx: { flag: { teachSaidByK: true } } },
    { t: 'choice', id: 'e9m12_whentell', style: 'dialogue', prompt: "*“When you tell him.”*", options: [
      { tag: 'Summer', text: "“Summer.”",
        fx: { flag: { whenTell: 'summer' }, log: "Sun Feb 28. Kelsey said I’d be a good one. When I tell him. I said summer." },
        blocks: [
          { t: 'p', text: "“Summer,” he said." },
          { t: 'p', text: "She nodded at the road, as though summer were a town coming up on a sign. “Summer’s good,” she said. “Summer, he’s outside.”" }
        ] },
      { tag: 'A fact', text: "“When I can say it like a fact.”",
        fx: { flag: { whenTell: 'fact' }, log: "Sun Feb 28. Kelsey said I’d be a good one. When I tell him. When I can say it like a fact." },
        blocks: [
          { t: 'p', text: "“When I can say it like a fact.”" },
          { t: 'p', text: "“You said it like a fact to me.”" },
          { t: 'p', text: "“You’re not him.”" },
          { t: 'p', text: "“No,” she agreed, and settled the plate. “I’m *easier.*”" }
        ] },
      { tag: 'Her hand', text: "Take one hand off the wheel and put it on hers, on the plate.",
        fx: { flag: { whenTell: 'hand' }, log: "Sun Feb 28. Kelsey said I’d be a good one. When I tell him. I put my hand on hers." },
        blocks: [
          { t: 'p', text: "He took one hand off the wheel and put it over hers, on the rim of the plate." },
          { t: 'p', text: "The plate wobbled. She caught it with both hands and a gasp and saved it, and held it out level in front of her like something she had just pulled from a fire." },
          { t: 'p', text: "“*Bud.*” She was laughing. “It’s *Ruth Ann’s.*”" }
        ] }
    ] },

    { t: 'p', text: "Martinsville came up out of the dark in the usual way, a gas station and a lit sign and a car lot with its flags hanging dead in the cold, and the light ahead went yellow and then red, and he stopped at it. It was the only car at the light. The red came in through the windshield and lay across the foil on her lap." },
    { t: 'p', text: "She said it looking out the windshield at the red light, easily, the way she would have told him the score." },
    { t: 'p', text: "“Love you.”" },
    { t: 'p', text: "It was eight days old. It was already ordinary. That was the thing about it that went through him, at a red light in Martinsville: not that she had said it, but that it had become, in eight days, a thing she said in a car on the way home, like *did you lock it* or *I’m starving.* Her hands were both on the plate, holding it level, and he could not have taken them if he had tried." },
    { t: 'choice', id: 'e9c13_martinsville', style: 'dialogue', prompt: "*A red light in Martinsville. She said it like the score.*", options: [
      { tag: 'Back', text: "Say it back: “Love you.”",
        fx: { flag: { ilyAgain: true, ilyAgainHow: 'back' }, log: "Sun Feb 28. At a red light in Martinsville she said love you. I said it back." },
        blocks: [
          { t: 'p', text: "“Love you,” he said." },
          { t: 'p', text: "“Good,” said Kelsey, to the windshield." },
          { t: 'p', text: "The light changed." }
        ] },
      { tag: 'First', text: "Say it first, before she can.",
        fx: { flag: { ilyAgain: true, ilyAgainHow: 'first' }, log: "Sun Feb 28. At a red light in Martinsville I said it before she could." },
        blocks: [
          { t: 'p', text: "He said it before the light had finished going red, before she had the breath in for it." },
          { t: 'p', text: "“Love you.”" },
          { t: 'p', text: "She turned and stared at him. “Hey. *Hey.* I had that one *loaded.*” She was delighted. She was so delighted she nearly tipped the plate. “Fine. Love you.” The light changed. “*Green.*”" }
        ] },
      { tag: 'Scoreboard', text: "“Scoreboard.”",
        fx: { flag: { ilyAgain: true, ilyAgainHow: 'score' }, log: "Sun Feb 28. At a red light in Martinsville she said love you. I said scoreboard." },
        blocks: [
          { t: 'p', text: "“Scoreboard,” he said." },
          { t: 'p', text: "She turned her head and looked at him with enormous dignity, the plate perfectly level in both hands." },
          { t: 'p', text: "“You can’t scoreboard that,” she said. “I’ve *got* the scoreboard.”" },
          { t: 'p', text: "The light changed, and he drove, and she let him have the last mile of it in silence, which was its own kind of score." }
        ] }
    ] },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 26", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } } ] },
    { t: 'p', text: "She was asleep before the edge of town. She went against the window with her head on her coat collar and her mouth a little open, and her hands did not let go of the plate. They held it in her sleep, level, by the rim, all the way down 37, past the quarry and the Wal-Mart and the long dark hill, and he drove the rest of it without the radio, listening to her breathe." },

    { t: 'card', kind: 'location', text: "The Teter lot · 10:05 PM" },
    { t: 'p', text: "He parked under the light and turned the engine off and let her sleep a minute more. His phone buzzed in the cup holder." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "mom says a girl was at your house. small town. i said i knew. i did. send me a good one tomorrow.", time: 'Sun 10:05 PM' }
    ] },
    { t: 'p', text: "Carmel was a small town. It had a parking lot on 116th in it and a Camry and a mother who still looked for that Camry. He read it twice in the dark car with Kelsey asleep against the window beside him." },
    { t: 'choice', id: 'e9m11_hannah', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Sun 10:06 PM', prompt: "*Hannah, a day early.*", options: [
      { tag: 'Tomorrow', text: "“tomorrow.”", sms: "tomorrow.",
        fx: { flag: { hannahSmall: 'tomorrow' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "good.", time: 'Sun 10:06 PM' }
          ] }
        ] },
      { tag: 'Teddy', text: "“she beat teddy.”", sms: "she beat teddy.",
        fx: { flag: { hannahSmall: 'teddy' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "everyone beats teddy. i like her.", time: 'Sun 10:07 PM' }
          ] }
        ] },
      { tag: 'You did', text: "“you did.”", sms: "you did.",
        fx: { flag: { hannahSmall: 'did' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "i always do. tomorrow.", time: 'Sun 10:07 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He put the phone in his pocket and touched Kelsey’s shoulder, and she woke holding the plate, and said “I didn’t drop it,” before she said anything else." },
    { t: 'p', text: "She saw the phone go into his pocket. “Who was that?”" },
    { t: 'p', text: "“Hannah. Her mom heard there was a girl at our house.”" },
    { t: 'p', text: "Kelsey considered this with her eyes half shut and the plate in her lap. “*Small town,*” she said, pleased, as though she had been written up in the paper." },
    { t: 'p', text: "“That’s what she said.”" },
    { t: 'p', text: "“I like her.” She yawned enormously. “Tell her your mom’s got good hooks.”" },

    { t: 'p', text: "Teter on a Sunday night was showers running and somebody’s television through a door and a girl in a towel in the stairwell, who said “Hey, Kelsey,” and then, to the plate, “What’s *that,*” and was told, “It’s for Ruth Ann,” as if that explained everything, and seemed to accept it. Kelsey went up the stairs ahead of him with the Pyrex held out in front of her like a candle in a procession. There was a Post-it on the door, in Bree’s capitals. *SHAYNA’S. TREATY. CONGRATS ON THE FAMILY. — B.* Kelsey read it and put her forehead against the door for a second, laughing, with the plate held out from her." },
    { t: 'p', text: "Inside, the room was cold and dark and smelled of the day before’s baking. She went straight to the mini-fridge under the desk and crouched in front of it with the Pyrex, and then stopped, and said, “Hang on,” and reached up over her head without looking and turned on the lamp on the loft rail. She turned it to low. It was the first time she had wanted the lamp, and it was for the plate. She wanted to see the plate go in right." },
    { t: 'p', text: "She moved a carton of milk and a Tupperware of Bree’s and a bag of baby carrots that nobody would ever eat, and made a level place on the one wire shelf, and set the Pyrex on it with both hands, foil up. She looked at it there, in the little fridge light and the lamp, for a second." },
    { t: 'p', text: "“Tomorrow,” she told it, and shut the door." },
    { t: 'p', text: "Then she stood up in the middle of the room in her good coat, with her taped fingers and her hair coming down, and looked round at all of it as if she had been away a month. The yellow scarf was over the back of the desk chair where she had left it that morning. Over the desk the paper heart was pinned at its four corners, his capitals on it, red, in the low lamplight. The radiator under the window began to tick." },
    { t: 'p', text: "She came across to him and put her face against his chest, in his coat, and stood there. He put his arms round her. Neither of them said anything for a while." },
    { t: 'p', text: "“Your family,” she said finally, into his coat." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Your *family,* Wes.”" },
    { t: 'p', text: "That was all she said about it. She lifted her face." },

    { t: 'p', text: "She undressed him first, slowly, by lamplight, pulling the sweater up over his head with her good hand while he bent for her, and under it was the co-rec T-shirt, gray, the team name spelled wrong across the chest. He had worn it under a Sunday sweater all day at his parents’ table, and she had not known, and she laughed. Once, softly, with her forehead against it. Then she took it off him too." },
    { t: 'p', text: "He took her sweater, and the A-D-Tau T-shirt under it, and she lifted her arms for each. She held the taped hand up and away from everything, the way a dancer holds a hand at the end of a line, and he worked her bra open with it held up there, and they both smiled at the hand. Then neither of them was smiling, in the good way. The watch stayed on." },
    { t: 'p', text: "She took the packet from the desk drawer without looking and went up the ladder ahead of him, one-handed, and put it on the shelf by the pillow, and lay back in the lamplight." },
    { t: 'p', text: "He took a long time with her. Her mouth, her throat, her breasts, one and then the other, the nipples drawing tight against his tongue, and her good hand came into his hair and stayed. He went down her slowly. Her stomach jumped under his mouth. She opened her knees before he got there." },
    { t: 'p', text: "She was wet already, and warm. He spread her open with his thumbs and put his mouth on her, the flat of his tongue, slow, from the bottom of her to the top, and held there at her clit, and stayed. Her breath went out long and shaking. Her hand closed in his hair. Her heels found his shoulders and rested there, and he kept it slow and the same, and slid two fingers into her, and felt her close on them, hot, and open, and close again. She was not loud tonight. She breathed in long pulls and let them out in pieces, and said *oh* once, very quietly, as if he had shown her something." },
    { t: 'p', text: "Before she came she pulled him up by the hair, gently, the whole length of her." },
    { t: 'p', text: "“I want to see you,” she said. “I want your face.”" },
    { t: 'p', text: "She turned him onto his back and rolled the condom down onto him herself, one-handed, slowly, watching what she was doing, and came up over him on her knees and held him and looked down at his face in the lamplight." },
    { t: 'p', text: "She took him into her slowly." },
    { t: 'p', text: "The head of his cock against her, and the slick give of her, and then inside, an inch, the heat and the tight hold of her there at the opening, and she stopped there and breathed and watched him. Another inch. Her mouth came open. She did not look away from his face, and she lowered herself onto him by degrees, a little and a breath and a little more, until she was sitting on him with all of him in her, to the root, her thighs spread over his hips and her weight on him, and she let out a breath that went on and on." },
    { t: 'p', text: "Her good hand went flat on his chest. The taped one stayed up by her shoulder, away from everything." },
    { t: 'p', text: "Then she began to move, slow, forward and back, her hips rolling, and he felt every part of it: the ridged wet heat of her sliding the length of him, the clench when she sank all the way down and ground there, the slow drag as she rose. He put his hands on her hips and did not guide them. The lamp lay along one side of her and left the other in shadow, and she watched his face the whole time as if she were reading it for the first time and wanted to get it right." },
    { t: 'p', text: "It did not speed up. Where they joined he could see it, her body taking him in and letting him go, wet in the lamplight, and he could hear it under the radiator, the small slick sound of it, and her breath, and his." },
    { t: 'p', text: "Then her rhythm changed by itself, shorter, deeper, grinding down hard against him, and her breath went high." },
    { t: 'p', text: "She came with her eyes open on his. It went on a long time. He felt it all along his cock, the hard pulls of her, one and another and another, slower, and she said his name, once, not loud — “*Wes*” — and her head went forward, and her hair fell round both their faces, and he held her hips and held still and let her have every last one of it." },
    { t: 'p', text: "When it was done she bent down and put her forehead against his, and stayed there, and began to move again, slowly, for him." },
    { t: 'p', text: "It came up from a long way down, and neither of them hurried it. He came deep in her with her forehead on his and her breath in his mouth, in long slow pulses, holding her hips down onto him, and the sound he made was low and she answered it." },
    { t: 'p', text: "They stayed like that, joined. The radiator ticked. Her hair was in his face and he did not move it." },
    { t: 'p', text: "“Love you,” she said, quietly, against his mouth, ordinary." },
    { t: 'p', text: "“Love you,” he said." },

    { t: 'p', text: "Afterward he dealt with the condom and turned off the lamp, and she fitted herself back against him in the dark with her back to his chest and took his right hand and held it to her breastbone in both of hers, the taped fingers careful." },
    { t: 'p', text: "She was asleep in about ninety seconds. It went like a switch. One breath she was holding his hand and the next she was holding it in her sleep, and her breathing had gone long against his arm." },
    { t: 'p', text: "He lay awake. The lot light came in orange round the edge of the blind and lay on the ceiling. The radiator ticked down. Somebody went by in the hall in flip-flops and a door shut far off. Below the loft the mini-fridge hummed to itself with Ruth Ann’s pie in it, and on the desk beside it his phone was face down and quiet. Her coat was on the floor where it had come off, with the box score still in the pocket. Her taped fingers lay across the back of his hand, the white tape gone gray at the edges from the dishes, two days to go on it, the way his father had said." },
    { t: 'p', text: "He lay in the dark and thought about a table with six chairs at it, and a sixth chair with someone in it, and his father looking down that table over his glasses and saying *All right* as if it were the end of a long sentence he had been working on for eighteen years." },
    { t: 'p', text: "Her hand was warm on his. The clock on her desk said 12:12. He did not sleep." },
    { t: 'set', fx: { log: "Sun Feb 28. Teter. Love you, once each, after." } }
  ],
  next: 'last_call'
});
