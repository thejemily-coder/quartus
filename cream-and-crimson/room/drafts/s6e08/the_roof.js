// S6E08 the_roof — "The Roof" — TIER-1 (DECISIONS S6E08-8, S6E08-B5 / REV-4). Group A. sc 11, target ~2,200.
// Sat Oct 16, 2010, 9:50-10:40 PM. Lambda Nu, the flat of the roof over the back porch, out the third-floor window.
// THE LINE, verbatim and contiguous: "Catcher, I seen her look at you. You're just hidin' it from him. That's not the same as hidin'."
//   Wes: "I know." (no denial, no explanation, no name). Tack lets it sit, asks NOTHING about Reid, never says "him" again, never names Caroline,
//   never advises or warns. The side yard is not mentioned. Tack never learns the promise, any partner's name, or (REV-4) that Wes will teach.
// Opener keyed to s6MmReply (sleep | late | sit). The Hamilton is wound at ten, ON TIME, on the roof: "Watch check." / "On."
// "Ask her twice." is coined here (Tack); the note in sixty_five repeats it. "Drew." is Tack's own echo of the cold open.
// REV-4: c10 is NOT told/held. Wes does not tell Tack about teaching on any branch. Tack: "You got another one in there. It'll keep."
//   c10 s6e08c10_keep (keep | notyet | can) -> s6TackKeep. tack.bond +1 (< 35) at "I know."; +1 more (< 35) only on *can*.
// Effects: s6TackLine = 'know'. NEVER: "Son"; a goodbye; "Tell your daddy before a form does." (cut).
PART('the_roof', {
  title: "The Roof",
  location: "Lambda Nu · the roof over the back porch",
  time: 'Sat Oct 16, 2010 · 9:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The window at the end of the third-floor hall had been painted shut in some earlier administration and cut open again with a putty knife. It went up eighteen inches and stayed there on a length of broom handle. Beyond it was the flat of the roof over the back porch: tar paper, a vent pipe, a gutter with a tennis ball in it." },
    { t: 'p', text: "Tack was out there already. He was sitting on the tar paper with his back against the brick and his boots toward the edge. Beside him there were two cans of something that he was not drinking, and a folded lawn chair that he had carried up three flights and not unfolded." },
    { t: 'p', text: "Wes put a leg over the sill and came out. He sat down against the wall on the other side of the cans." },
    { t: 'p', text: "Below them the row was overcelebrating. It had been at it since five. There was music out of four houses, and the bonfire smell had got into everything, and every so often a voice somewhere toward Third shouted *thirty-six, thirty-four* as though it were news. From up here it was mostly roofs, and the tops of trees with the streetlights caught in them, and the stadium lights still burning a mile off over nothing." },
    { t: 'p', text: "Tack did not ask where he had been for the last hour. He looked at the row for a while. Then he spoke to it." },
    { t: 'if', cond: "f.s6MmReply === 'sleep'", then: [
      { t: 'p', text: "“I went back to sleep,” he said. “Like you said. Took a while.”" }
    ], else: [
      { t: 'if', cond: "f.s6MmReply === 'late'", then: [
        { t: 'p', text: "“You was late on it,” he said. “I heard you say so. I’d already heard the watch say so.”" }
      ], else: [
        { t: 'p', text: "“You sat on that step eleven minutes,” he said. “I counted. Didn’t have nothin’ else to do.”" }
      ] }
    ] },
    { t: 'p', text: "That was all. He did not put a question after it, or leave room for an answer. He had been lying awake in a basement at four in the morning, and he had known who was on the stairs and what the hour meant. He set it down on the tar paper between them, the one time, and took his hand off it." },
    { t: 'p', text: "“Yeah,” Wes said." },
    { t: 'p', text: "Tack nodded. He reached into his shirt pocket and found a sunflower seed and looked at it and put it back. There was nowhere up here to spit a shell that was not somebody’s porch." },
    { t: 'p', text: "They sat. Down on the lawn Rhett was explaining the sixty-five-yard touchdown to a group of alumni who had seen it." },
    { t: 'p', text: "Tack tipped his head back against the brick. He did not look at anything. He knew the time, as he generally did, to about a minute, the same way that he knew which way was north." },
    { t: 'p', text: "“Watch check,” he said." },
    { t: 'p', text: "Wes pushed his cuff back. It was ten o’clock. It was ten exactly, and the second hand was going up the left side of the dial." },
    { t: 'p', text: "“On,” he said." },
    { t: 'p', text: "He wound it. Twenty turns, with his thumb and first finger, by the light that came out of the hall window. Up here, with the row going, it made no sound at all. Tack turned his head and watched the turns. He watched every one of them. He had asked after that watch on the telephone every Sunday since May, and it had been a long time since he had seen the thing done." },
    { t: 'p', text: "“That’s better,” Tack said." },
    { t: 'p', text: "Wes pulled the cuff down. Something in his chest that had been set wrong since four that morning moved a little toward where it belonged. It did not get there. It moved." },
    { t: 'p', text: "After that Tack talked, and it was easy. He talked as he did on Sundays, with the long gaps left in." },
    { t: 'p', text: "He said the Walgreens was a Walgreens now and he had bought a pack of gum in it to see how it felt, and it had felt like nothin’. He said the new job was a subdivision, forty lots, on ground that had been a man’s tobacco, and he was on the excavator, digging basements for people who would never know his name, which suited him. He said Kaylee had come out on a Saturday in her hard hat and named the excavator inside of two minutes and would not give it up." },
    { t: 'p', text: "“I asked her was it a girl’s name or a boy’s. She said it was a machine’s name.” He shook his head slowly. “She’s got two of ’em now I ain’t allowed to know. I operate both.”" },
    { t: 'p', text: "“What about Brandi’s guy?”" },
    { t: 'p', text: "“Still stands there for the answer.” Tack said it grudgingly, as he would have reported that a truck he did not like had started in the cold. “Asked Kaylee how the carrot went and then stood there. Whole time. She had a lot to say about it.”" },
    { t: 'p', text: "He looked down over his boots at the back lawn. Lincoln was down there with a trash bag, alone, working along the fence in the dark, picking up cups that he had not dropped. He was doing it in rows." },
    { t: 'p', text: "“That one’s gonna be all right,” Tack said. “I told him a thing yesterday. One time. He writes it on his hand. Didn’t have paper, so he wrote it on his hand, and I seen it was still there this mornin’. He’d washed around it.”" },
    { t: 'p', text: "“He’s the best one we’ve got.”" },
    { t: 'p', text: "“He’s the best one you’ve had since you.” Tack let that go by quickly, before it could be looked at. His eyes had gone to the eave over their heads, where the trim was, crimson and new, with one run in it at the corner. He regarded the run." },
    { t: 'p', text: "“Drew,” he said." },
    { t: 'p', text: "It was a complete sentence. Wes laughed. It was the first time that day, and it surprised him, and Tack let him have it and did not look around." },
    { t: 'p', text: "A song ended across the street, and for three or four seconds there was no music on Jordan Avenue at all. In it Wes could hear a screen door clap shut somewhere down the block, and a dog, and his own watch." },
    { t: 'p', text: "Tack did not change his voice. He did not turn his head. He said it to the row, in the same tone in which he had said the thing about the gum." },
    { t: 'p', text: "“Catcher, I seen her look at you. You’re just hidin’ it from him. That’s not the same as hidin’.”" },
    { t: 'p', text: "The music came back." },
    { t: 'p', text: "Wes sat with his back against the brick. He saw a paper plate, and a gray coat, and one second out of a morning. He had thought at the time that it had gone by between two people. It had gone by three feet from a man with a fork, who had turned an egg and then moved it to the cool side of the pan." },
    { t: 'p', text: "There were a number of things that he could have said. He could have said *who.* He could have said that it was not what it looked like, and it would have been the first lie that he had ever told this man. He could have explained it. He had explained it to himself for thirteen months, at length, and it had held up very well in there." },
    { t: 'p', text: "“I know,” he said." },
    { t: 'set', fx: { flag: { s6TackLine: 'know' } } },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "Tack let it sit." },
    { t: 'p', text: "He did not nod. He did not say *all right, then.* He did not ask one question. He did not ask how long, or how far, or who else had seen it. He did not go back to the other half of his own sentence, either. He had said one word about a third person, and it had been a pronoun, and he left it lying where it had fallen and did not pick it up again. He looked at the row. He looked at it as he would have looked at weather coming over a ridge, a long way off and not his to stop." },
    { t: 'p', text: "The row went on. A girl shrieked, laughing, two houses down. Somebody at Beta had found an air horn. On the lawn a man from the class of ’04 was singing the fight song by himself, and had gotten as far as the part that nobody knows, and was going on into it regardless. A car went up Jordan with a flag out of each back window. The bonfire smoke came across the roofs in a long flat sheet, and the stadium lights went out, all at once, a mile away, and left that part of the sky to the stars." },
    { t: 'p', text: "Wes found that he was breathing. He had not been sure that he would be. A thing had been said out loud about him, on a roof, by the one man whose opinion he could not get around. Nothing had been asked of him after it. He had not been told to stop. He had not been told that he was a fool. He had been told that he was seen, and then he had been left alone with it, in company." },
    { t: 'p', text: "After a time Tack spoke again, sideways, in a different voice. It was the practical one." },
    { t: 'p', text: "“That the same one you told the truth to? The one that’s thinkin’?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "Tack breathed out through his nose. It took a while." },
    { t: 'p', text: "“Well,” he said. “Hell, Catcher.”" },
    { t: 'p', text: "“She answers tomorrow. Noon.”" },
    { t: 'p', text: "“Then ask her twice.” Tack rubbed his jaw with the back of his hand. “Whatever she says. Yes or no, you ask her the second time. Folks answer the first time for you and the second time for them.”" },
    { t: 'p', text: "“Ask her twice.”" },
    { t: 'p', text: "“That’s it. That’s all I got on that.”" },
    { t: 'p', text: "It was all he had on it, and he stopped. He had now been told that there were two women, and that one of them had been given the truth and the other one looked at Wes across a skillet, and he did not say a word about the arithmetic. He picked up one of the cans, and felt its weight, and handed it across without opening it. Wes took it. It was cold and wet and he held it against his knee." },
    { t: 'p', text: "There was another thing. Wes had it in his mouth. He had said it to a girl in a red jacket in his own room, and to Caroline on a dark state road, and he had not said it to his father or his mother or to this man. *I’m going to teach.* It was three words long. Tack would have taken it as he took everything, and it would have been one more person who knew before a man in Carmel did." },
    { t: 'p', text: "He did not say it. It was not a night for one more thing. He had been given exactly as much as he could carry down a set of stairs, and he would keep this one for a Sunday, on the telephone, with the watch wound and nothing else on the table." },
    { t: 'p', text: "Tack was looking at him. He had turned his head for it, which he had not done for the other." },
    { t: 'p', text: "“You got another one in there,” he said. “It’ll keep.”" },
    { t: 'choice', id: 's6e08c10_keep', style: 'dialogue', prompt: "He has heard a thing you did not say. He is not asking for it.", options: [
      { tag: 'Agree', text: "“It’ll keep.”",
        fx: { flag: { s6TackKeep: 'keep' }, log: "Sat Oct 16, the roof. Tack said I had another one in there and that it would keep. I said it would." },
        blocks: [
          { t: 'p', text: "“It’ll keep,” Wes said." },
          { t: 'p', text: "“Most of ’em do. It’s the ones that won’t you got to watch.” Tack turned back to the row." }
        ] },
      { tag: 'Honest', text: "“Not yet.”",
        fx: { flag: { s6TackKeep: 'notyet' }, log: "Sat Oct 16, the roof. Tack said I had another one in there. I told him not yet." },
        blocks: [
          { t: 'p', text: "“Not yet,” Wes said." },
          { t: 'p', text: "“Didn’t say now.” Tack turned back to the row. “I said it’ll keep. You’re the one put a clock on it.”" }
        ] },
      { tag: 'The can', text: "Say nothing. Hand him the second can.",
        fx: { flag: { s6TackKeep: 'can' }, log: "Sat Oct 16, the roof. Tack said I had another one in there. I didn't say anything. I handed him the second can." },
        blocks: [
          { t: 'p', text: "Wes did not say anything. He reached over and picked the second can up off the tar paper, and held it out." },
          { t: 'p', text: "Tack looked at the can. He took it. He did not open it either. The two of them sat against the brick wall of a fraternity house on Homecoming night, each holding a full can, like two men who had been issued something and were waiting to be told what it was for." },
          { t: 'p', text: "“Well,” Tack said. “Now we both got one.”" },
          { t: 'if', cond: "(s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "It got on toward half past ten. The alumni on the lawn thinned out. A light went on in the kitchen below them and laid a yellow square on the grass, and Lincoln’s trash bag crossed it and went on." },
    { t: 'p', text: "“I’m gone at six,” Tack said. “I ain’t wakin’ you. I’ll fold the blanket.”" },
    { t: 'p', text: "“You could stay for breakfast. Teo’d let you have the stove.”" },
    { t: 'p', text: "“Teo’d hand me the stove and never forgive me. I got a carrot to hear about.” He got his boots under him and stood up, all the way, slowly, a piece at a time, and stood on the tar paper with the row behind him. He picked up the lawn chair that he had never unfolded and put it under his arm." },
    { t: 'p', text: "He looked down at Wes. Wes knew what was not coming. He had been told why in a parking lot in May, in a gown, and he had not forgotten it." },
    { t: 'p', text: "“I ain’t sayin’ it,” Tack said." },
    { t: 'p', text: "“I know. Sunday.”" },
    { t: 'p', text: "“Sunday, Catcher.”" },
    { t: 'p', text: "He bent and got himself through eighteen inches of window, chair and all. It should not have been possible, and he did it without touching the frame. His boots went away down the hall. Wes stayed where he was, with a can that he was not drinking either, and looked at the row until the cold came through the brick." }
  ],
  next: 'sixty_five'
});
