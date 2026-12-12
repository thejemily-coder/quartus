// S5E04 two_on_the_roof — "Two on the Roof" — SET PIECE — TIER-1 (Wes/Caroline). Sun Jul 4, 2010, 8:50–11:20 PM EDT.
// The lawn; the garage roof; the ladder; then the kitchen (coda, 11:10 PM, max 400). Heat 4, non-sexual. Caroline EXTERIOR ONLY.
// §4.1A #2, ALL FOUR, in its own version:
//   (c) TOUCH, itemized: 28 her head on his chest; 29 his hand in her hair; 30 their ankles crossed; 31 his palm flat at the base
//       of her throat (she puts it there); 32 her lips brush his cheek at the last rung of the ladder. Touches out: 32.
//   (a) HER WORDS, verbatim core: "My heart is going like a fool. You can feel it. Yes. It's you."
//   (b) HER BODY: the pulse under his palm, fast, not slowing when the noise stops; the flush she blames on July, then un-blames.
//   (d) THE LADDER near-miss, acknowledged by both, smiling, in a line of its own: "Enter that under the ladder." (entry two in
//       the ledger of what counts; NOT Montrose's sentence; "count" is not said).
// Jim, verbatim: "Two on the roof, no more." Nora in the yard with the Pentax on a fence post (what she got is NOT said: seam to
// frame_thirty_one = two shapes under one burst, her head down on his chest). The show is the cul-de-sac's own plus something
// larger over the trees to the south, UNNAMED (discrepancy 11).
// E3 READ (§1.5 #2; REAL save: s5e3After = caroline): her line before the pulse. On 'caroline' she lifts Montrose's embargo ("You are
//   not to say it again for a little. I have the drive to Lake Forest to get through.") and asks for her name as he said it there; he
//   says it (his S5 "Caroline" 4 in -> 5; 6 if c11 = caroline, where the option and the ladder line know it is the second). ONE if-block.
// E3 READ (§1.5 #3; REAL save: s5e3Surge = hand): one sentence when her hand finds his. ONE if-block.
// THE TIE: the ONE later glance of the weekend (arrival beat is hamilton_county's): the wire on her watchband across his knuckles when
//   she holds his hand to her throat. No dialogue. Nobody else sees. Not mentioned again (main_street has none).
// c11 s5e04c11_finale (still | caroline | rule) -> s5e4Finale; colors her first words at the foot of the ladder (one if-block).
//   His "Caroline" counter +1 on the 'caroline' option (and +1 inside the s5e3After 'caroline' read, per the swap table).
// c10 VARIANT (s5e4Teddy): Teddy's form of address at the ladder (one if-block).
// CODA: NORA'S ONE DRY REMARK, one sentence, to Wes alone (nora.trust >= 14 register: drier and kinder). c12 s5e04c12_looks
//   (know | bad | nothing) -> s5e4Looks. "ok." once, with the period.
// NEVER: a kiss; "Not yet."; "I love you"; "That doesn't count."; a third person on the roof; Jim or Ellen remarking; Nora saying
//   what she shot; Reid in anyone's mouth on the roof; a named city show; her interior; a second remark from Nora.
// Flags: s5RoofFourth, s5LadderLine, s5NoraRemark, s5e4Finale, s5e4Looks. fx: caroline.bond +1; c11 wes.want +1, caroline.tension +1;
//   c12 nora.trust +1. Her "Wes": 2 (the roof; the foot of the ladder).
PART('two_on_the_roof', {
  title: "Two on the Roof",
  location: "Carmel · the Kincaids’ lawn and garage roof",
  time: 'Sun Jul 4, 2010 · 9:25 PM EDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "By twenty-five past nine the whole cul-de-sac was out on its lawns, in the last of the light. There were chairs in every yard, the folding kind with the webbing, set out in rows facing the circle. The Kincaids had six and a cooler. His mother had lit two citronella buckets and put one at each end of the row, and the smoke from them went straight up; there was no air moving at all." },
    { t: 'p', text: "The show was the Hendersons’. It always was. Mr. Henderson stood in the middle of his driveway in shorts and black socks, with a lit punk in one hand and a coffee can of sand at his feet. He had a cardboard box from a tent on the highway and he took things out of it one at a time, read the label by flashlight, and set them on a board. He did not rush. A fountain went up, green and then white, about as high as the gutters, and every yard said *ohh* to be polite." },
    { t: 'p', text: "Caroline was in a lawn chair. She had been shown how it unfolded and had sat down in it with care, and now she had her ankles crossed and a paper cup of lemonade, and she applauded Mr. Henderson’s fountain with two fingers against her wrist." },
    { t: 'p', text: "Then something went off to the south, a long way beyond the trees. It was a white one, wide, with the sound arriving a good three seconds behind it. Somebody over there had a budget. You could see the top third of it over the Dalys’ maples and nothing else." },
    { t: 'p', text: "“That’s what the roof is for,” said Teddy." },
    { t: 'p', text: "His father had already gone into the garage. He came out with the extension ladder on his shoulder, walked it round to the side where the ground was level, and ran it up against the eave himself. He set the feet. He pulled on it twice, hard. Then he put one foot on the bottom rung and both hands on the rails and stayed there. It was how he had done it every Fourth since Maggie was ten." },
    { t: 'p', text: "“Two on the roof, no more.”" },
    { t: 'p', text: "“It’s rated for more than two.” Teddy had come up beside him with the pencil. “Me and Nora together weigh less than Wes. So if Wes counts as one, me and Nora count as one. That’s three people and it’s still two.”" },
    { t: 'p', text: "“It’s two by count.”" },
    { t: 'p', text: "“It held four in 2006.”" },
    { t: 'p', text: "“It held four in 2006, and in 2007 I replaced the decking. Two.” His father did not look away from the ladder. “The guest goes up. Wesley knows where to put his feet.”" },
    { t: 'p', text: "That was the whole of the ruling. Teddy took it. He turned to Caroline, who had got up out of her chair and was looking at the ladder as she had looked at the lawn chair." },
    { t: 'if', cond: "f.s5e4Teddy === 'audit'", then: [
      { t: 'p', text: "“Audit Lady. There’s a soft spot by the vent. Don’t step by the vent. And don’t sit on the ridge, it’s hot.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Teddy === 'name'", then: [
        { t: 'p', text: "“Caroline. There’s a soft spot by the vent. Don’t step by the vent. And don’t sit on the ridge, it’s hot.”" }
      ], else: [
        { t: 'p', text: "“Witness. There’s a soft spot by the vent. Don’t step by the vent. And don’t sit on the ridge, it’s hot.”" }
      ] }
    ] },
    { t: 'p', text: "“Thank you. I shall avoid both.” She stepped out of her shoes and left them side by side in the grass." },
    { t: 'p', text: "Wes went up first and knelt at the top to steady the rails. She came after him, barefoot, in a skirt, one rung at a time, with her eyes on her own hands. His father stood at the bottom with his weight on the ladder and his face turned up to the sky over the Hendersons’, and kept it there the whole time she climbed, like a man with a professional interest in the weather." },
    { t: 'p', text: "The roof was a low one, two shallow slopes of gray shingle, and it had been in the sun since six in the morning. The heat came up through it like the top of a stove an hour after supper. He showed her where the vent was. They went up the slope on hands and feet and sat down a yard below the ridge, facing south." },
    { t: 'p', text: "Down in the grass Nora had the Pentax out. She had set it on top of the corner fence post, on her folded army jacket, with a cable running from it to her hand. She was bent to the back of it. He could not tell from there what it was pointed at. He did not wave." },
    { t: 'p', text: "“Your father looked at the sky,” Caroline said." },
    { t: 'p', text: "“He does that.”" },
    { t: 'p', text: "“It was the most courteous thing that has been done for me in Indiana. I include the pie.”" },
    { t: 'p', text: "“What does one do up here?”" },
    { t: 'p', text: "“Watch. Connor and I used to call them, like a game. The round ones are chrysanthemums. The kind that hangs and comes down in strings is a willow.”" },
    { t: 'p', text: "“You know their names.”" },
    { t: 'p', text: "“Teddy knows their names. I know those two.”" },
    { t: 'p', text: "“Then you will call me the willows,” said Caroline, “and I shall take the rest on trust.”" },
    { t: 'p', text: "The big ones had started in earnest to the south. There was a red one, round. Then a gold one that hung and came down in strings, and he said, “Willow,” and she said, “Thank you.” Each thump got to them late, and went on into the houses behind." },
    { t: 'p', text: "She watched three of them sitting up. Then she lay back." },
    { t: 'p', text: "She did it as she had sat down on the step, in one motion, having decided beforehand. She lay back on the warm shingles; and she did not lie back beside him. She turned a little as she came down and put her head on his chest, under the collarbone, on the left side, and her hair went across his shirt, and the whole weight of her head was there." },
    { t: 'p', text: "He had been propped on his elbows. He lay down flat so that she would have something level." },
    { t: 'p', text: "It took him a while to know what to do with his hand. Then he knew. He put it in her hair. It was down; she had not put it up since supper. It was heavier than it looked, and warm underneath, at the back of her skull, where his fingers went in. She made a small sound through her nose when they did, not a word, and moved her head a quarter inch into his palm, and was still." },
    { t: 'p', text: "Her foot found his. Her ankle went over his ankle, bare, and hooked there, and stayed." },
    { t: 'set', fx: { stat: { 'caroline.bond': 1 }, flag: { s5RoofFourth: true } } },
    { t: 'p', text: "They lay like that through all the middle of it. He did not count the minutes and he did not want them counted. She was lying on his heart, and he supposed she could hear it. He could not do a thing about that. The sky went green over them, and white, and a color between; the shingles gave back the day’s heat into his shoulders; her hair smelled of his mother’s shampoo and of smoke. Once a big one opened right over the trees with a crack like a board breaking, and she flinched, and his hand closed in her hair of its own accord, and she let her breath out against his shirt and did not say a word about either." },
    { t: 'p', text: "It was the longest they had ever been still in the same place. He knew that while it was happening. There had been a bench in Chicago, and a rock; there had been a hundred and sixteen telephone calls. There had never been this, with nothing to say and nothing wanted saying." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "It was low, under the noise. He felt it in his chest before he heard it." },
    { t: 'p', text: "“Yeah.”" },
    // E3 READ (§1.5 #2): s5e3After (real save: caroline).
    { t: 'if', cond: "f.s5e3After === 'still'", then: [
      { t: 'p', text: "“You said nothing, on the rocks. You may say nothing again. I am going to show you a thing, and I should prefer not to be answered.”" }
    ], else: [
      { t: 'if', cond: "f.s5e3After === 'caroline'", then: [
        { t: 'p', text: "“On the rocks you said my name,” she said, “and I told you that you were not to say it again for a little. It has been three weeks. I have no drive to get through tonight. Say it. As you said it there.”" },
        { t: 'p', text: "“Caroline.”" },
        { t: 'p', text: "It was not much above the noise, and it went into her hair. She was quiet for about the length of it, as she had been on the rocks." },
        { t: 'p', text: "“Yes. Like that.” Her breath went in. “I have that one counted. Now I am going to show you what it does.”" }
      ], else: [
        { t: 'p', text: "“You said you knew. On the rocks. I should like you to know it again. I am going to show you a thing.”" }
      ] }
    ] },
    { t: 'p', text: "She did not lift her head. Her hand came up from somewhere at her side and felt across his shirt for his other hand, the right one, lying on the shingles, and found it, and took hold of it by the wrist." },
    // E3 READ (§1.5 #3): s5e3Surge (real save: hand).
    { t: 'if', cond: "f.s5e3Surge === 'arm'", then: [
      { t: 'p', text: "In June she had taken his arm in a crowd. Now she took the hand at the end of it." }
    ], else: [
      { t: 'if', cond: "f.s5e3Surge === 'let'", then: [
        { t: 'p', text: "It was the hand that had let go of her on Washington Street, and been found again. She had found it again." }
      ], else: [
        { t: 'p', text: "On Washington Street he had gone down the length of her arm and got her hand. Now she had come and got his, the same way, by feel." }
      ] }
    ] },
    { t: 'p', text: "She carried it up. She turned it over, and opened it, and laid it palm down at the base of her throat, in the open collar of the white shirt, where the two bones met. Then she put her own hand flat on top of his and held it there. It was her left. The twist of wire on her watchband came down across his knuckles, the bad place in it, the second twist, and lay there." },
    { t: 'p', text: "“My heart is going like a fool. You can feel it. Yes. It’s you.”" },
    { t: 'p', text: "He could feel it. It was right under the heel of his hand, in the soft place, and it was going very fast; it was going like something small that had been run a long way. Her skin was hot there and a little damp. He could feel her swallow. He could feel the breath come up under his fingers each time, and not get all the way to the top before the next one started." },
    { t: 'p', text: "The big show stopped. It was between one thing and the next; the south went dark, and the cul-de-sac was changing a fuse. For the space of perhaps ten seconds there was no noise anywhere but crickets and a child being told to sit down." },
    { t: 'p', text: "The pulse under his palm did not slow. It did not slow at all. It went on exactly as it had with the sky coming apart, and there was nothing now for it to be put down to, and she kept his hand where it was and let him find that out." },
    { t: 'p', text: "“I am quite red,” Caroline said, to the sky. “You cannot see it. I can feel it to my ears. It is July, and your father’s roof has been in the sun for fourteen hours.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“No,” she said. “That is not accurate. I withdraw July. It is not the roof.”" },
    { t: 'p', text: "Then the south opened up all at once, everything they had left, white on white on gold, and the thumps ran together into one long tearing sound, and every yard in the circle stood up out of its chairs." },
    { t: 'choice', id: 's5e04c11_finale', style: 'dialogue', prompt: "*The finale. Her pulse is under his palm. Her head is on his chest.*", options: [
      { tag: 'Still', text: "Say nothing. Keep his hand exactly where it is.",
        fx: { stat: { 'wes.want': 1, 'caroline.tension': 1 }, flag: { s5e4Finale: 'still' }, log: "Sun Jul 4, the garage roof. She put my hand on her throat and told me what her heart was doing, and that it was me. When the finale started I didn’t say anything. I kept my hand there." },
        blocks: [
          { t: 'p', text: "He said nothing. There was nothing he could have said that was as true as the thing under his hand. He kept his palm where she had put it. He let her feel that he was not going to take it away, not for the noise or for anything, and he pressed, very slightly, so that she would know he had hold of it." },
          { t: 'p', text: "Her hand tightened over his. That was the whole of her answer. She kept her face turned up to the light, and he watched it go white and gold, and the pulse went on telling him the same thing, over and over, as fast as it could." }
        ] },
      { tag: 'Her name', text: "“Caroline.”",
        fx: { stat: { 'wes.want': 1, 'caroline.tension': 1 }, flag: { s5e4Finale: 'caroline' }, log: "Sun Jul 4, the garage roof. She put my hand on her throat and told me what her heart was doing, and that it was me. When the finale started I said her name." },
        blocks: [
          { t: 'if', cond: "f.s5e3After === 'caroline'", then: [
            { t: 'p', text: "“Caroline,” he said. Nobody had asked him for this one." }
          ], else: [
            { t: 'p', text: "“Caroline,” he said." }
          ] },
          { t: 'p', text: "He did not know whether she could hear it. He felt her hear it. The pulse jumped under his hand, once, like a thing that had been spoken to; she shut her eyes, and all that light went over her face without her." },
          { t: 'p', text: "“Yes,” she said. He got it through his ribs, not his ears. “I am here. Do not say anything else. I could not stand it.”" }
        ] },
      { tag: 'Joke', text: "“Dad’s rule says two. He never said how close.”",
        fx: { stat: { 'wes.want': 1, 'caroline.tension': 1 }, flag: { s5e4Finale: 'rule' }, log: "Sun Jul 4, the garage roof. She put my hand on her throat and told me what her heart was doing, and that it was me. When the finale started I said Dad’s rule was two, and he never said how close." },
        blocks: [
          { t: 'p', text: "“Dad’s rule says two,” he said, close to her hair. “He never said how close.”" },
          { t: 'p', text: "She laughed. It was the real one, the one that got away from her, and he had it this time through the bones of his chest, with her head lying on them. The pulse did not let up for it. It went on under the laugh like a second person." },
          { t: 'p', text: "“Then we are within the rule,” said Caroline. “I am very glad. I should hate to be put off a roof on a technicality.”" }
        ] }
    ] },
    { t: 'p', text: "They stayed through all of it. The last one was gold, and enormous, and took a long time to fall. He did not call it. She knew what it was. Then there was only smoke, lit from underneath, going off slowly to the east, and the smell of it, and a hundred car alarms in another township." },
    { t: 'p', text: "She did not take his hand from her throat until the smoke had gone. When she did she did not give it back. She kept it, on her breastbone, in both of hers. Her head was still on his chest and his fingers were still in her hair. Her mouth was perhaps nine inches from his. Neither of them moved toward the other, and neither of them said why. It was not that he did not want to. He wanted to so much that the roof seemed to tilt. He lay under her and held still, and she let him, and what her heart had told him went on being true the whole time." },
    { t: 'p', text: "“I have been to a great many of these,” she said, some time after. Her voice had come most of the way back. “There is a club, and a lake, and one is handed a blanket with the name of the club on it. One sits in a row. I have never before been able to feel the roof.”" },
    { t: 'p', text: "“That’s the shingles.”" },
    { t: 'p', text: "“I know what it is, Kincaid. I was not asking.”" },
    { t: 'p', text: "Below them the chairs were being folded. He heard his mother say *Theodore, bed,* and the screen door, twice. After a while the yard was quiet, and the only light in it was the one over the back porch, which somebody had left on." },
    { t: 'card', kind: 'time', text: "10:50 PM" },
    { t: 'p', text: "“I shall have to go down,” said Caroline at last, “or I shall be found here in the morning, and your brother will enter it.”" },
    { t: 'p', text: "He went first. The ladder was where his father had left it, and his father was not. He went down six rungs and stopped, and stood on the seventh with a hand on each rail, to hold it steady and to be under her if she came off." },
    { t: 'p', text: "She came down backward, in the dark, feeling for each rung with a bare foot. She came down into the space between his arms. There was the ladder in front of her and him behind her, and nowhere else. He went down a rung and she came down a rung. Her back was against his chest and then it was not, and then it was. At the bottom he stepped off into the grass and kept his hands on the rails, and she came down the last two inside them, and turned round at the last rung to see where the ground was." },
    { t: 'p', text: "She turned into him. There was no room to turn any other way. Her face came round, and his was there, a little lower than hers for once because of the rung. Her lips went across his cheek, just under the cheekbone, slowly, the length of an inch. They were dry and very warm. They did not press and they did not hurry." },
    { t: 'p', text: "Then she was standing in the grass, in the angle of the ladder, with his arms on either side of her and the porch light behind his shoulder. The fence post was round the corner of the garage. There was nobody at it." },
    { t: 'p', text: "She was smiling. She was not trying to stop. He could feel that he was too, the whole stupid width of it." },
    // c11 VARIANT (s5e4Finale): her first words at the foot of the ladder.
    { t: 'if', cond: "f.s5e4Finale === 'still'", then: [
      { t: 'p', text: "“You said nothing for the whole of a finale,” said Caroline. “I have never been so thoroughly answered.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Finale === 'caroline'", then: [
        { t: 'if', cond: "f.s5e3After === 'caroline'", then: [
          { t: 'p', text: "“You said my name twice on your father’s roof,” said Caroline. “I asked for one of them. I heard the other over a great deal of gunpowder.”" }
        ], else: [
          { t: 'p', text: "“You said my name on your father’s roof,” said Caroline. “I heard it over a great deal of gunpowder.”" }
        ] }
      ], else: [
        { t: 'p', text: "“‘He never said how close,’” said Caroline. “I shall remember that you argue from the text.”" }
      ] }
    ] },
    { t: 'p', text: "She looked at the place on his cheek. Then she looked at the ladder, up the length of it, severely." },
    { t: 'p', text: "“Enter that under the ladder,” she said." },
    { t: 'p', text: "“Under the ladder.”" },
    { t: 'p', text: "“It can go beside the car door. I am keeping a short list, and I find that nothing on it is my doing.” She ducked under his arm, and found her shoes in the grass, and picked them up by the heels. “Good night.” And from the second step, not turning: “Wes.”" },
    { t: 'set', fx: { flag: { s5LadderLine: true } } },
    { t: 'p', text: "She went in with the shoes in her hand. He stood holding his father’s ladder for some time after there was any need to." },
    { t: 'card', kind: 'time', text: "11:10 PM" },
    { t: 'p', text: "The kitchen had one light on. Nora was at the sink with the last of the pie plates and a towel over her shoulder, and she did not turn round when the screen door went. The Pentax was on the counter by the bread box, with the back shut and the cap on." },
    { t: 'p', text: "He took the other towel. She washed a plate and handed it to him. He dried it. Upstairs a window got hit at the top. She washed another." },
    { t: 'p', text: "“You two look at each other like you’re both trying not to spill something,” Nora said." },
    { t: 'p', text: "She said it to the dishwater, in the voice she used for an f-stop. It was not unkind. It was one sentence, and she had plainly had it ready since about the potato salad, and she did not add to it." },
    { t: 'choice', id: 's5e04c12_looks', style: 'dialogue', prompt: "*Nora, at the sink. One sentence. She is not going to say another.*", options: [
      { tag: 'Plain', text: "“I know.”",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e4Looks: 'know', s5NoraRemark: true }, log: "Sun Jul 4, the kitchen. Nora said Caroline and I look at each other like we’re both trying not to spill something. I said I know." },
        blocks: [
          { t: 'p', text: "“I know,” he said." },
          { t: 'p', text: "She looked at him then, sideways, the long flat look, for as long as she would have given a print coming up in the tray. Whatever she had expected, it was not to be agreed with. She nodded once, at the plate." }
        ] },
      { tag: 'Ask', text: "“Is it that bad?”",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e4Looks: 'bad', s5NoraRemark: true }, log: "Sun Jul 4, the kitchen. Nora said Caroline and I look at each other like we’re both trying not to spill something. I asked if it was that bad." },
        blocks: [
          { t: 'p', text: "“Is it that bad?”" },
          { t: 'p', text: "She did not answer. She had said her one thing. She lifted the shoulder with the towel on it about half an inch and let it down, which in Nora covered a good deal of ground, and handed him the last plate with her thumb on the clean side." }
        ] },
      { tag: 'Quiet', text: "Say nothing. Dry the plate.",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e4Looks: 'nothing', s5NoraRemark: true }, log: "Sun Jul 4, the kitchen. Nora said Caroline and I look at each other like we’re both trying not to spill something. I didn’t say anything. I dried the plate." },
        blocks: [
          { t: 'p', text: "He did not say anything. He dried the plate. He dried it front and back, and round the rim, and set it on the stack." },
          { t: 'p', text: "She watched him do it. It was a longer look than a plate needed. Then she pulled the plug, and the water went down." }
        ] }
    ] },
    { t: 'p', text: "She wrung out the cloth. She hung the towel on the oven door, straight, with the ends even, and took the Pentax off the counter by its strap." },
    { t: 'p', text: "“ok.”" },
    { t: 'p', text: "She went up. He turned off the light and stood a minute in the dark kitchen, six feet from a drawer with a telephone in it, with his hand open at his side. He could still feel it going." }
  ],
  next: 'main_street'
});
