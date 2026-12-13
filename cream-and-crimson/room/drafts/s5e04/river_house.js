// S5E04 river_house — TIER-1 (Immy) — heat 5 [X] — cap 2,700. IMMY NIGHT 1 of S5.
// Sat Jun 26, 2010, 3:30 PM – Sun Jun 27, 6:15 AM. Madison, INDIANA: a frame house above the Ohio, its side porch, then upstairs.
// HOUSE: her parents are at a wedding in Louisville overnight. Nobody under eighteen is in or near the house. Immy 20, Wes 19.
// SHE SETS THE TERMS before he sits: she is not a stop; he came HERE and says so. HE TELLS HER PLAINLY, before anything: not exclusive
// with anybody this summer; someone at home is told the truth within three days and will be told this. She wants a yes or a no, not an inventory.
// She does not ask about anyone. ARGUING IS THE FOREPLAY (the World Cup exit, Caulaincourt, the Ohio). Condom; she reads the date aloud.
// E3 READ §1.5 #21 (ONE if-block): her first line keys to f.s5ImmyCall (argue | concede | notbored). Canon = argue (Jun 2, Wes:
//   "The Ohio's a border. Half of it's Kentucky's. You don't have a river. You have a custody arrangement.").
//   "custody arrangement" is quoted ONLY inside that block; the map rebuttal that follows is true on every road.
// c8 s5e04c8_fourth (argue | company | other) -> s5e4Fourth; s5ImmyFourth. VERBATIM on all three: "The river's there all summer, Kincaid."
// Flags: s5ImmyNights 1 (first set here), s5ImmyFourth, s5e4Fourth. fx: immy.spark +2 (1 -> 3); +1 on c8's first option (-> 4; cap 10).
// FACT NOTES: Kentucky's line is the 1792 low-water mark on the Indiana bank (settled law). USA out of the World Cup to Ghana in extra time,
//   Sat Jun 26 (one clause, no score). Regatta Jul 2-4 (not yet run). Napoleon and Caulaincourt's sleigh, Smorgoni to Paris, was about
//   two weeks (Dec 5-18, 1812): the beat sheet's "five weeks" is corrected in Immy's mouth, since she would have it right.
// SPENT, not reused: "There's always somebody. Is it the one who isn't here?"; "I'm not bored."; the 1937 flood told as new (the year only);
//   Tilsit; "peer review"; "Narrowly. I hate narrowly."; "Fun I do."; the pencil-case condom.
// NEVER: warmth narrated as love; "your Chicago thing"; Caroline, Hannah or Piper named; sulking; Wisconsin; her parents arriving; a Regatta result.
PART('river_house', {
  title: "River House",
  location: "Madison, Indiana · a frame house above the Ohio",
  time: 'Sat Jun 26, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "It was two hours south, the last forty minutes of it downhill. The road came off the tableland through a cut in the limestone and let him out in a town that had been built for steamboats and had seen no reason to change. At the foot of every cross street was the river, brown and enormous and going somewhere, with Kentucky standing up green on the far side of it." },
    { t: 'p', text: "They were hammering the waterfront together: bleachers along the bank, snow fence, and a crane was setting a judges’ stand on a barge. The Regatta was a week off. He had been told about it at length on the second of June and had not believed in it until now." },
    { t: 'p', text: "The house was three blocks up, white frame, narrow and tall, with a brick church for its one near neighbor and a side porch that faced the water and was walled on the street end by a trumpet vine. Immy was on the porch rail with her bare feet on a wicker chair. She had on a man’s undershirt and a skirt with pockets, and her glasses, and a pencil through the knot of her hair. A folded map was under her arm. She did not get up." },
    // E3 READ §1.5 #21 — her first line resumes the Jun 2 call (s5ImmyCall). Canon: 'argue'.
    { t: 'if', cond: "f.s5ImmyCall === 'concede'", then: [
      { t: 'p', text: "“Kincaid. You folded in June,” she said. “I have never been so disappointed to win. Unfold. I’ve brought a map.”" }
    ], else: [
      { t: 'if', cond: "f.s5ImmyCall === 'notbored'", then: [
        { t: 'p', text: "“Kincaid. Still not bored?” she said. “Good. Hold on to that. I’ve brought a map.”" }
      ], else: [
        { t: 'p', text: "“Kincaid. ‘You don’t have a river. You have a custody arrangement,’” she said. “I have had that by heart for twenty-four days. I’ve prepared a rebuttal. There’s a map.”" }
      ] }
    ] },
    { t: 'p', text: "“Hello, Immy.”" },
    { t: 'p', text: "“The map waits. Don’t sit down either. Terms first.” She pushed her glasses up. “My parents are at a wedding in Louisville until tomorrow noon, and that’s all the logistics you get. Here is the term. I’m not a stop. You weren’t passing. Nobody passes Madison, there’s nothing beyond it but Kentucky and you’ve made your position on Kentucky clear. So you didn’t come by. You came *here.* You can say so, or you can get back in that car, and I’ll think no worse of you. That’s a lie. I’ll think a great deal worse.”" },
    { t: 'p', text: "“I came here,” Wes said. “Two hours, on purpose, to see you. I’d have done three.”" },
    { t: 'p', text: "“Three’s Evansville. Nobody’s worth Evansville.” But her ears had gone pink. “Good. Now you may sit.”" },
    { t: 'p', text: "He stayed on his feet. “I’ve got one first. I’m not exclusive with anybody this summer. There’s someone at home who gets the truth from me inside three days, whenever there’s something to tell. She’ll be told I was here. Not who you are.”" },
    { t: 'p', text: "Immy studied him over the glasses for about as long as it takes to check a date. “I asked for a yes or a no,” she said. “I have a yes. I didn’t ask for an inventory. Inventories are for estates, and no one’s died. You’ve disclosed. It’s in the apparatus. I don’t have a follow-up. Sit down, you’re standing in front of Kentucky.”" },
    { t: 'p', text: "She asked about nobody, then or afterward. He sat. There were two glasses on the boards already, and a pitcher of something with mint in it that turned out to be mostly bourbon." },
    { t: 'p', text: "A radio was going in the kitchen, low. About five it told them that the Americans had gone out of the World Cup, in extra time, and Immy pointed at the screen door with her glass." },
    { t: 'p', text: "“There. A hundred and twenty minutes to lose what could have been lost in ninety. It’s your whole school of thought, Kincaid. You’d have had him stay in Moscow for penalties.”" },
    { t: 'p', text: "“I’d have had him stop at Smolensk. You gave a talk agreeing with me.”" },
    { t: 'p', text: "“I gave a talk *improving* you. And here’s what I’ve been saving. Caulaincourt.” She tucked her feet under her. “Two weeks in a sleigh, knee to knee, and he tells the Emperor the truth the entire way to Paris. What Europe thinks of him. What the conscription’s done. Everybody calls that loyalty. I say it’s accuracy. The army is already dead in the snow behind them. Telling a man the truth after the bill has come isn’t courage. It’s bookkeeping. You of all people ought to know one from the other.”" },
    { t: 'p', text: "“He told him before, though,” Wes said. “The summer before they went. For hours, alone, and it nearly finished him at court. It’s in the front of your own edition. Then he went anyway, and froze with the rest of them, and got in the sleigh. That’s not bookkeeping. That’s a man who was right early and stayed.”" },
    { t: 'p', text: "She opened her mouth and shut it. It was a pleasure to watch. “That’s my own source,” Immy said. “You’ve hit me with my own source. That’s allowed. I hate that it’s allowed.” She drank. “Then he’s loyal in eighteen-eleven and merely accurate in eighteen-twelve, and you’ve run the two columns together, which is the most Kelley thing I’ve ever seen done to a duke.”" },
    { t: 'p', text: "It went on like that until the sun got down behind the hill at their backs and the Kentucky shore went blue. At some point she unfolded the map across both their knees. It was a county sheet, soft at the folds, with the state line gone over in red pencil. The line did not run down the middle of the river. It ran along the Indiana bank." },
    { t: 'p', text: "“Low-water mark of seventeen ninety-two,” she said, with her finger on it. “That’s where Kentucky stops. On *our* side. They own the whole river, Kincaid, every drop, right up to the mud. It’s been to the Supreme Court twice.”" },
    { t: 'p', text: "“Then you haven’t got a river at all.”" },
    { t: 'p', text: "“We’ve got something better. We’ve got a *coast.* Kentucky holds the deed, and we get the floods, the barges, the fog and the view, and every hundred years the deed comes up Main Street and sits in the bank. Ownership is who it happens to. And I’ll tell you another thing about title, which is that the Corps of Engineers—” She stopped. She looked at him across the map for a second with her mouth still open on the next word. “No. The footnote can wait.”" },
    { t: 'p', text: "She took hold of his shirt by the hem and pulled it off over his head." },
    { t: 'card', kind: 'time', text: "9:20 PM · the side porch" },
    { t: 'p', text: "The map went on the floor. She kissed him with her glasses on and then took them off and put them, carefully, in her skirt pocket, and kissed him again with intent. She tasted of mint and bourbon. The trumpet vine shut off the street; in front of them there was only the slope, the dark trees, and the river going by with one light on it." },
    { t: 'p', text: "“Down,” Immy said, and sat back in the wicker chair, and lifted her hips, and got rid of what was under the skirt. “You’ve got ground to make up for Caulaincourt. I intend to keep talking. See whether you can do anything about it.”" },
    { t: 'p', text: "He knelt on the boards and pushed the skirt up her thighs. She hooked one bare heel over the arm of the chair. He put his mouth on her, and she drew in a breath and went on, a little higher than before." },
    { t: 'p', text: "“—the Corps of Engineers, who dammed it in the sixties, so that strictly speaking the low-water mark is under about nine feet of— no. Higher. That’s a paraphrase, Kincaid, I want the quotation.” He moved. “There. *Ibid.* Same place. Don’t wander off it, you had it and you wandered.” Her hand came down on the back of his head. “So the line’s under water. It’s a boundary nobody can stand on, which makes it the only honest— the only—”" },
    { t: 'p', text: "He slid two fingers into her and kept his tongue exactly where he had been told. She was soaked. Her thigh was shaking against his ear." },
    { t: 'p', text: "“—honest border in the, oh, in the *country*—” said Immy, and then lost the sentence altogether. She came with both hands in his hair and her heel drumming on the wicker, biting it back to a hard hum behind her teeth because of the church next door. She held his head where it was until she had finished. Then she pushed it away and looked down at him, flushed to the collarbones, breathing through her mouth." },
    { t: 'p', text: "“That was the abstract,” she said. “I want the paper. Upstairs.”" },
    { t: 'p', text: "She led him in by the belt. On the stairs she stopped and turned and kissed him against the wall, and got his belt open there, and put her hand inside, and looked very pleased with what she found. There was a brass tack in the plaster by his shoulder, waist high to a man on the fourth stair, with a pencil line through it. She slapped it with her free hand in passing. “Nineteen thirty-seven,” Immy said, and went on up, towing him." },
    { t: 'p', text: "Her room was at the back. It had a brass bed and one tall window full of the river, and books on the floor along the wall, lying open on their faces in a row. “Don’t step on those. They’re in order.” She pulled the undershirt off over her head. Her shoulders were freckled, darker than in April. She undid the skirt and let it drop, and stood there with nothing on but the pencil, and then remembered the pencil and took it out, and her hair came down." },
    { t: 'p', text: "“Wallet,” she said, and held out her hand. He gave it to her. She found the condom herself and tilted the foil to the window to read it. “Oh-three, twenty-twelve. You’re current. I check dates. It’s the entire discipline.” She tore it and put it on him, slowly, watching what her hand was doing with scholarly interest, and then lay back across the bed and pulled him down by both wrists." },
    { t: 'p', text: "He went into her in one long stroke. She was hot and tight and more than ready, and she shut her eyes and said “*Yes.* As you were,” and wrapped her legs round the back of his. She was not gentle and did not want him to be. She met every stroke with her hips and kept her eyes open and said what she thought. Slower was a concession and she did not make those. Deeper. Not that deep, he was not drilling for anything. *That* deep. She argued, in pieces, that he had only won on the porch through her generosity, and he took her knee and pressed it back toward her shoulder, and the argument went to pieces in her mouth." },
    { t: 'p', text: "“That’s—you can’t simply—” Her nails were in his arms. “*Oh,* that’s unfair. Do that. Keep doing exactly that.”" },
    { t: 'p', text: "He kept doing exactly that. The brass bed rang against the wall, steadily, like a buoy. She got a hand between them and worked herself with two fingers, quick and practiced, greedy about it, staring up at him with her hair across her face. She did not go quiet this time. There was nobody but a church to hear. She came with a cry and a string of syllables that might have been French, clenching round him, and it pulled him over; he drove into her to the hilt and came with his forehead against her freckled shoulder and her legs locked round him." },
    { t: 'p', text: "They lay across the bed the wrong way. After a minute she began to laugh, with her whole ribs." },
    { t: 'p', text: "“I didn’t concede,” she said to the ceiling. “I want that clear. Nothing that was said in the last quarter of an hour is binding.”" },
    { t: 'p', text: "“You said keep doing exactly that.”" },
    { t: 'p', text: "“That was a procedural motion.” She rolled onto him and bit his shoulder, not softly. “Again, in a while. I’m greedy and it’s a long way to anywhere from here. First you’ll be read to.”" },
    { t: 'set', fx: { stat: { 'immy.spark': 2 }, flag: { s5ImmyNights: 1 } } },
    { t: 'p', text: "She found her glasses and leaned off the bed for the second book in the row. It was the Caulaincourt, the gray-blue one that had cost her a dollar. She sat up naked against the brass with it open on her knees and read him a paragraph. She read it as evidence is read. It was the Duke in the sleigh, setting down what he had said to the Emperor and what the Emperor had said back, and she stopped at the place where he reminded the page that he had said as much before, and tapped it." },
    { t: 'p', text: "“You hear it? He’s not telling Napoleon the truth there. He’s telling *us* that he told him. The sleigh’s for the reader, Kincaid. That is a man keeping his own minutes.” She shut the book on her finger. “You’re wrong about the sleigh. You were right about eighteen-eleven. It’s a split decision and I’ll deny having said so.”" },
    { t: 'p', text: "“I heard it.”" },
    { t: 'p', text: "“You’re not a source. You’re an interested party.” She slid down beside him, with the book on his chest. “The Regatta’s next weekend. The Fourth. A friend of mine has the roof of a building on Main Street, and you can see the whole course from it. Half of three states, and boats doing a hundred and fifty, and one of them belongs to the *town.* Come down and be wrong about it in person.”" },
    { t: 'choice', id: 's5e04c8_fourth', style: 'dialogue', prompt: "*The Fourth was spoken for. He did not have to say by whom, and he was not going to pretend otherwise.*", options: [
      { tag: 'Argue', text: "“I’ve got company coming.” Then argue the Regatta anyway.",
        fx: { stat: { 'immy.spark': 1 }, flag: { s5e4Fourth: 'argue', s5ImmyFourth: true }, log: "Sat Jun 26, Madison. Immy offered me the Regatta on the Fourth. I told her I had company coming, and then argued with her about hydroplanes anyway." },
        blocks: [
          { t: 'p', text: "“I’ve got company coming,” Wes said. “And it isn’t a race. It’s six boats taking turns being loud in a circle.”" },
          { t: 'p', text: "“It’s an *oval.* It’s two and a half miles of oval, on water, which is a surface that changes its mind.” She was up on her elbow at once, delighted. “And a town of twelve thousand owns one of them outright. Collectively. Like a library. Name me one thing Carmel owns in common besides an opinion.”" },
          { t: 'p', text: "“The roundabouts.”" },
          { t: 'p', text: "“I walked into that. I’m not sorry I did.” She lay back down." }
        ] },
      { tag: 'Plain', text: "“I’ve got company coming.” Nothing else.",
        fx: { flag: { s5e4Fourth: 'company', s5ImmyFourth: true }, log: "Sat Jun 26, Madison. Immy offered me the Regatta on the Fourth. I told her I had company coming, and left it there." },
        blocks: [
          { t: 'p', text: "“I’ve got company coming,” Wes said." },
          { t: 'p', text: "He left it there. She waited to see whether there was a second half, and when there was not she nodded, once, as at a clean citation." }
        ] },
      { tag: 'Another one', text: "“Ask me for a weekend that isn’t that one.”",
        fx: { flag: { s5e4Fourth: 'other', s5ImmyFourth: true }, log: "Sat Jun 26, Madison. Immy offered me the Regatta on the Fourth. I asked her to ask me for a different weekend." },
        blocks: [
          { t: 'p', text: "“Ask me for a weekend that isn’t that one,” Wes said." },
          { t: 'p', text: "“I may. I don’t take requests. I’ll ask when I’ve got another argument ready, and it’ll be on my calendar and not yours.” She did not sound put out. She sounded like a woman entering a date." }
        ] }
    ] },
    { t: 'if', cond: "f.s5e4Fourth === 'other'", then: [
      { t: 'p', text: "She did not ask what was wrong with that one. She took her glasses off and set them on the Caulaincourt, on his chest, as if he were a nightstand." }
    ], else: [
      { t: 'p', text: "She did not ask who the company was. She took her glasses off and set them on the Caulaincourt, on his chest, as if he were a nightstand." }
    ] },
    { t: 'p', text: "“The river’s there all summer, Kincaid,” Immy said, and put her cold feet on his shins." },
    { t: 'card', kind: 'time', text: "SUNDAY · 6:15 AM" },
    { t: 'p', text: "He woke in gray light to an engine he could feel in the bedstead. A towboat was coming up the river past the window, pushing fifteen barges of coal lashed three abreast, so slowly that it seemed to be the bank that moved. Immy was asleep on her face with one arm off the bed and her hand lying open on the first book in the row. They had got to the *again* a little after midnight. She had been as good as her word." },
    { t: 'p', text: "He dressed on the stairs. On the porch the map was still on the boards where it had fallen, with the dew on it, and he folded it along its own creases and put it under the pitcher." },
    { t: 'p', text: "He drove up out of the valley with all four windows down. The river stayed in the mirror for a long time. He had argued for five hours and lost on points, and nobody had needed to ask him whether he was sad. He was hungry by Seymour." }
  ],
  next: 'holding_it'
});
