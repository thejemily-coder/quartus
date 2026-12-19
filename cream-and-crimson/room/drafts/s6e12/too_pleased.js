// S6E12 too_pleased — "Too Pleased" — TIER-1 (Group A). sc 12, target ~4,000 on the canon path. [X: THE CARELESS NIGHT; NOT A RUNG; steps stay 7]
// SAT Nov 6, 2010, 9:25 PM - SUN Nov 7, 1:35 AM (the second one; the clocks fall back at two). Lambda Nu: kitchen, chapter room, back porch,
//   back stair, third floor front; late walk #14. DECISIONS S6E12-10 (part one), S6E12-1 (part two), S6E12-B1 (Sully keeps the stairs), -B8 (Meghan).
// Both are 19, both drinking, both lucid, both leading. The LIMIT IS HERS, in words, and kept by both. Nobody is ever fully undressed; no intercourse.
// Caroline EXTERIOR ONLY, NO CONTRACTIONS (drunk included), never unkind about Piper, never reads his phone, never endorses the cover.
// PIPER'S TWO TEXTS ARE FIXED (sheet); every word Wes sends her is true. Reid is in Indianapolis; his name is not said after "Law."
// THE TWO (back of the left shoulder; the ribs) are made INSIDE the action and are never named, noticed or lingered on. Three words do not appear in
//   this file's prose. The cheating rule is NOT stated tonight (Sunday's); beat 4 carries one plain guilt sentence instead.
// Nobody under 18 is in the house or in a sentence of this scene (the print over the desk is a print).
// Jokes (six speakers, all new): Juice, Dell, Naveen, Lincoln (book entry fixed), Gabe, Wes; Caroline's two ("press hard"; "very good at it").
// c9 s6e12c9_joke (laugh | own | deflect) -> s6FirstJoke. c10 s6e12c10_wait (know | wait | grin) -> s6WorthTheWait.
// m9 s6e12m9_textone (jo | nine) -> s6e12TextOne. m10 s6e12m10_texttwo (night | head) -> s6e12TextTwo.
// Effects: s6LawAmended, s6LawOnWes, s6MeghanLook, s6SullySaw, s6CarelessNight, s6FirstTimeSober; K47; late walk 14;
//   wes.exposure +1 (< 40); teo.bond +1 (< 30).
PART('too_pleased', {
  title: "Too Pleased",
  location: "Lambda Nu · the kitchen",
  time: 'Sat Nov 6, 2010 · 9:25 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The front door shut behind him, and the house let its breath out." },
    { t: 'p', text: "For an hour forty men had been polite. The stereo in the chapter room came up by a third, and somebody on the stairs shouted a thing that he had clearly been saving." },
    { t: 'p', text: "“Law’s off,” Juice said. He was in the kitchen doorway with both arms up, like a man signaling a touchdown that Indiana had not scored." },
    { t: 'p', text: "“Law’s amended.” Teo did not turn around from the stove. He had a pan of potatoes going, because the house had lost to Iowa and that called for potatoes. “Not in front of Piper. Not in front of Halloran. And not in front of any Kappa Rho who isn’t *that* one.”" },
    { t: 'p', text: "He pointed with the tongs." },
    { t: 'p', text: "Caroline was across the kitchen, by the pantry, with a red cup in her hand and her coat already off. She had on a dark green sweater and a velvet headband. Meghan Doyle and two other Kappa Rhos were in the chapter room, and none of them could see the tongs. Caroline looked at them. She inclined her head about an inch, as to a ruling from the bench." },
    { t: 'set', fx: { flag: { s6LawAmended: true } } },
    { t: 'p', text: "Wes pulled his tie off over his head and put it in his jacket pocket, and got a cup. He had not eaten since the stadium. He drank half of the cup standing at the keg. By the time he turned around she was beside him." },
    { t: 'p', text: "It had been five days since the lake. It was also the first room all fall with neither Reid nor Piper in it, and both of them knew it, and neither of them said so." },
    { t: 'p', text: "Nothing that happened in the next half hour could have been written down against them. She took his phone out of his back pocket, “to see the time,” and looked at it, and put it back in the pocket herself. He reached over and set her headband straight. She stepped up onto the low step by the pantry, which made her his height, and she stayed on it. Teo put out potatoes and Wes took a plate, and she ate off it with her fingers." },
    { t: 'p', text: "There was one stool at the counter. There were nine empty chairs in the chapter room, in plain view through the arch. They shared the stool. “There are not enough,” Caroline said, when Drew looked at it. Her hip was against his. She was on her second cup and so was he." },
    { t: 'p', text: "Juice had been watching all of this like a man holding a winning ticket. He took a pledge by the shoulders and steered him over to the counter and stood him in front of the stool." },
    { t: 'p', text: "“Wendt,” Juice said. “This is Kincaid, and this is his *friend.* Say ‘friend,’ Wendt.”" },
    { t: 'p', text: "Keegan Wendt looked at them both with great goodwill. “Friend.”" },
    { t: 'p', text: "“No. You said it like a word.”" },
    { t: 'choice', id: 's6e12c9_joke', style: 'dialogue', prompt: "It is the first one all fall that has been made to your face, with her on the same stool. The kitchen is waiting to see how you take it.", options: [
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { s6FirstJoke: 'laugh' }, log: "Sat Nov 6, the kitchen. Juice made the first one to my face. I laughed, too long." },
        blocks: [
          { t: 'p', text: "He laughed. He meant to give it one breath, the way a man does who has nothing to hide, and it got away from him. It went on. He put the cup down so as not to spill it." },
          { t: 'p', text: "Caroline was laughing too. Hers came a half second after his and was louder. She had to hold the edge of the counter." },
          { t: 'p', text: "“It’s not that good,” Juice said. He was delighted, and a little alarmed. “I’ve got better ones. I’ve had since September.”" }
        ] },
      { tag: 'Own it', text: "“Best friend I’ve got in this kitchen.”",
        fx: { flag: { s6FirstJoke: 'own' }, log: "Sat Nov 6, the kitchen. Juice made the first one to my face. I said she was the best friend I had in that kitchen." },
        blocks: [
          { t: 'p', text: "“Best friend I’ve got in this kitchen,” Wes said." },
          { t: 'p', text: "“*Hey,*” Teo said, from the stove." },
          { t: 'p', text: "“Second place is still a ribbon, Teo.”" },
          { t: 'p', text: "Caroline laughed. It was too loud for the line, and she put the back of her hand against her mouth and went on laughing behind it. Juice looked at the pledge as if to say that this was what the word was supposed to sound like." }
        ] },
      { tag: 'Deflect', text: "“Wendt, don’t listen to him. Listen to Dell. He’s got a form.”",
        fx: { flag: { s6FirstJoke: 'deflect' }, log: "Sat Nov 6, the kitchen. Juice made the first one to my face. I sent the pledge to Dell and his form." },
        blocks: [
          { t: 'p', text: "“Wendt, don’t listen to him,” Wes said. “Listen to Dell. He’s got a form.”" },
          { t: 'p', text: "It was meant to move the thing along. It did not come out that way. He was grinning as he said it, and he could not get the grin to stop, and beside him Caroline had begun to laugh at a pitch that the sentence had not earned." },
          { t: 'p', text: "“He’s *enjoying* it,” Juice said, to the room. “Look at him. I wanted him to suffer.”" }
        ] }
    ] },
    { t: 'p', text: "Dell did have a form. It was the guest sign-in, on a clipboard, with a pen on a string, and he had been walking it around the first floor since nine. He brought it to the counter and frowned at it." },
    { t: 'p', text: "“Relationship to member,” Dell said. “I’ve got ‘family.’ I’ve got ‘date.’ I’ve got ‘friend.’ I’ve never needed a fourth box.”" },
    { t: 'p', text: "Caroline took the pen out of his hand. She pulled the clipboard toward her across the counter." },
    { t: 'p', text: "“Put ‘friend,’ Dell,” she said. “And press hard. It is going through to the copy.”" },
    { t: 'p', text: "She signed it. She wrote ***C. E. Whitlock*** and she did press hard, and she crossed the *t* with a stroke that went an inch past the name. The kitchen howled. Her own laugh came afterward and was much too loud for the joke. She seemed to know that it was, and she did not appear to care at all. She was pink across both cheekbones." },
    { t: 'p', text: "“I don’t get it,” Naveen said. He was by the refrigerator with a Sprite, and entirely sincere. “They *are* friends.”" },
    { t: 'p', text: "“Thank you, Naveen,” Juice said. “That’s the joke.”" },
    { t: 'p', text: "“Then why’s it funny?”" },
    { t: 'p', text: "“It is not, particularly,” Caroline said. “We are simply very good at it.”" },
    { t: 'p', text: "Lincoln was at the end of the counter in the pledge shirt, with the pledge book open. He waited for quiet. Then he read from the page in the voice of a court reporter." },
    { t: 'p', text: "***9:58 PM. Brother Kincaid and a friend of the house have now shared one (1) stool for nineteen minutes. The pledge has checked. There are chairs.***" },
    { t: 'p', text: "“There are not enough,” Caroline said again, with dignity, and nearly went off the stool. Wes caught her by the waist, and was slow to let go." },
    { t: 'p', text: "Gabe had his phone out. He did not look up from it. He spoke in the flat voice that he used to read the row’s posts aloud." },
    { t: 'p', text: "“‘Kincaid, Whitlock, seen being friendly.’” He scrolled with his thumb. “That’s not on here. I’m just practicing.”" },
    { t: 'p', text: "It was Owen who asked. He had come in late, and he asked it innocently. “Where’s Halloran tonight?”" },
    { t: 'p', text: "“Indianapolis,” Wes said. He had the cup at his mouth, and it came out of him as easily as the laugh had. “He left me in charge of his friend.”" },
    { t: 'p', text: "The kitchen roared. Juice had to sit down on the floor. Caroline laughed with her whole head back and her throat bare, and it was the loudest she had been all night." },
    { t: 'p', text: "Teo did not laugh." },
    { t: 'p', text: "He looked across the stove at Wes. He did not raise his voice, and under the noise nobody else heard him." },
    { t: 'p', text: "“Law,” Teo said." },
    { t: 'set', fx: { flag: { s6LawOnWes: true } } },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "It had never been used on him. For about one second he heard the sentence that he had just said, and whose name had been in it, and who was eating a steak sixty miles away while a kitchen laughed at him." },
    { t: 'p', text: "Then Caroline held her cup out to Drew, and Drew filled it. She was pink and pleased. “I am in excellent charge,” she said, and the second was gone. They let it go. Teo turned the potatoes." },
    { t: 'p', text: "His phone buzzed in his back pocket at five past ten." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "the stick horses are out. field of nine. jo is 4-1 and furious about it.", time: 'Sat 10:05 PM' }
    ] },
    { t: 'p', text: "He read it standing at the counter, with Caroline’s shoulder against his arm. He did not have to angle the screen. She had turned her face away before he had it out of his pocket, toward the window over the sink, and she kept it there." },
    { t: 'choice', id: 's6e12m9_textone', style: 'phone', app: 'sms', thread: 'Doug', time: 'Sat 10:05 PM', prompt: "*jo is 4-1 and furious about it.* Four hundred feet up the row there is a streamer racetrack and a girl with a microphone that does not work.", options: [
      { tag: 'Bet', text: "*put me down for jo.*", sms: "put me down for jo.",
        fx: { flag: { s6e12TextOne: 'jo' }, log: "Sat Nov 6, 10:05 PM. Piper texted from her house's race. I put my money on Jo." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'wes', text: "put me down for jo.", time: 'Sat 10:06 PM' }
          ] }
        ] },
      { tag: 'Plain', text: "*nine is a full field. call it clean.*", sms: "nine is a full field. call it clean.",
        fx: { flag: { s6e12TextOne: 'nine' }, log: "Sat Nov 6, 10:05 PM. Piper texted from her house's race. I told her to call it clean." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'wes', text: "nine is a full field. call it clean.", time: 'Sat 10:06 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He meant it, and he sent it to his girlfriend with another woman’s shoulder warm against his arm, and he knew what that was, and he did not move the arm." },
    { t: 'p', text: "He put the phone away. Caroline turned back from the window and held out his cup. She had been keeping it for him." },
    { t: 'p', text: "At twenty to eleven Meghan Doyle came in from the chapter room with her coat on and the two other Kappa Rhos behind her. They were going on to another house." },
    { t: 'p', text: "“I shall walk,” Caroline said. “It is four hundred feet.”" },
    { t: 'p', text: "Meghan looked at the stool. She looked at the two of them on it, and then at Teo, who had become very interested in a spatula." },
    { t: 'p', text: "“Text me when you’re in,” Meghan said, and went. The front door shut." },
    { t: 'set', fx: { flag: { s6MeghanLook: true } } },
    { t: 'p', text: "After that there was only one Kappa Rho in the house." },
    { t: 'p', text: "It got easier to see, then. He knew that it did, and he did nothing about it. In the chapter room she danced with him. She did it badly, on purpose, with her elbows out. Then the song changed, and she was closer, and it was not on purpose anymore. Her hand was flat on his chest and he could smell her hair." },
    { t: 'p', text: "At eleven they were on the back porch. It was cold, and nobody else was out there, and the yard was dark to the hedge. She had put both of her hands inside his jacket to warm them. His were on her back, under the green sweater, on her bare skin. She had her forehead on his collarbone and she was laughing at nothing. He could feel it in her ribs." },
    { t: 'p', text: "The storm door opened. Sully came out with a glass of water, for the air. He was two hundred and sixty-seven days sober and he saw everything on the porch in one look." },
    { t: 'p', text: "“Nope,” Sully said, pleasantly." },
    { t: 'p', text: "He went back in. He did not go far. He stood in the doorway with his back to the glass and his arms folded, filling it, like a man holding a door shut against weather." },
    { t: 'set', fx: { flag: { s6SullySaw: true } } },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "jo by a nose. it was a head. i called it a nose for the house. night, lambda.", time: 'Sat 11:22 PM' }
    ] },
    { t: 'p', text: "He took one hand off her back to get the phone. She lifted her head from his collarbone and turned it away at once, and looked at the yard." },
    { t: 'choice', id: 's6e12m10_texttwo', style: 'phone', app: 'sms', thread: 'Doug', time: 'Sat 11:22 PM', prompt: "*night, lambda.* She called it a nose for the house.", options: [
      { tag: 'Warm', text: "*night, stroud. tell frank.*", sms: "night, stroud. tell frank.",
        fx: { flag: { s6e12TextTwo: 'night' }, log: "Sat Nov 6, 11:22 PM. Jo won. I told Piper good night, and to tell Frank." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'wes', text: "night, stroud. tell frank.", time: 'Sat 11:23 PM' }
          ] }
        ] },
      { tag: 'Dry', text: "*a head’s a head. night.*", sms: "a head's a head. night.",
        fx: { flag: { s6e12TextTwo: 'head' }, log: "Sat Nov 6, 11:22 PM. Jo won. I told Piper a head's a head, and good night." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'wes', text: "a head's a head. night.", time: 'Sat 11:23 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He meant that one too. He put the phone in his pocket." },
    { t: 'p', text: "Caroline had looked at the yard the entire time. Her voice, when she spoke, was level. “Is she well?”" },
    { t: 'p', text: "“She’s good. Jo won.”" },
    { t: 'p', text: "“Good,” Caroline said. She said it kindly. It was the only time all night that Piper was in her mouth." },
    { t: 'p', text: "Nobody decided anything. At twenty to twelve they came in from the porch, past Sully, who moved out of the doorway without a word. The back stair went up from the hall behind the kitchen. At the bottom of it she took his hand." },
    { t: 'p', text: "Sully had followed them as far as the newel post. Dell’s paper plate from the tailgate was propped on it, with a ***5*** on it in Sharpie. Sully looked at the ceiling. He turned the plate face down. Wes saw that much over his shoulder, going up. He did not see Sully sit down on the bottom step with the glass of water. He heard the step take the weight." },
    { t: 'p', text: "She kissed him on the landing. It was the forty-seventh, and it was hers. She put him against the wall under the fire extinguisher, with both hands on his face, and the party came up through the floor into the soles of his shoes. It went on until somebody below dropped a bottle, and she laughed against his mouth, and took his hand again." },
    { t: 'card', kind: 'location', text: "Third floor front" },
    { t: 'p', text: "The label on his door said ***KINCAID*** in Drew’s label-maker capitals. She stopped on the threshold with her hand on the frame beside it." },
    { t: 'p', text: "“I had a rule about this room,” Caroline said." },
    { t: 'p', text: "“You did.”" },
    { t: 'p', text: "“I cannot at present find it.”" },
    { t: 'p', text: "She came in. She shut the door herself, and leaned back on it until the latch caught." },
    { t: 'p', text: "She had never been in it. He stood by the bed and watched her see it. She went to the desk first, to the print pinned over it: the back porch at six in the morning, his boots on the step, nobody in them. She stood in front of that with her hands at her sides. She was drunk, and she stood there more quietly, and for longer, than a drunk girl should have been able to." },
    { t: 'p', text: "She looked at the quart jar under the print, with gingham on the lid and two words on it in carpenter’s pencil. She looked at the clean circle in the dust on the desk. She did not ask about either. Then she turned around and found the half of a paper plate taped to the inside of the door." },
    { t: 'p', text: "“‘Good D,’” she read aloud. “‘Ask her twice.’” Her whole face opened. She read it again, more slowly, as a headline. “‘*Good D. Ask her twice.*’ Who writes to you on a paper plate?”" },
    { t: 'p', text: "“A guy with a carpenter’s pencil.”" },
    { t: 'p', text: "“I approve of him. He is brief.”" },
    { t: 'p', text: "His flannel was over the back of the chair. There was a bead in the pocket of it that had come off a headband on Halloween. He did not tell her." },
    { t: 'p', text: "She took off tonight’s headband herself and looked for a place to put it. She did not find one, and let it drop. Then she crossed the room and kissed him, and went on walking while she did it, so that he went backward. The bed caught him behind the knees. It was a single bed with an iron frame, and when the two of them sat down on it, hard, the frame hit the wall." },
    { t: 'p', text: "“Shh,” Caroline said, and then laughed, loudly enough to be heard on the second floor." },
    { t: 'p', text: "“You shh.”" },
    { t: 'p', text: "“I am being extremely quiet. I am a guest.”" },
    { t: 'p', text: "They were in no hurry. At the lake everything had been decided by her, in sentences. Tonight nothing was decided. She kissed him with her mouth open and her hand on his jaw, and then stopped to laugh at something that the floor did, and then kissed him again. She took his tongue into her mouth and pulled on it, slowly, and he felt it in his stomach." },
    { t: 'p', text: "She crossed her arms at the hem of the green sweater and took it off over her head. Her hair came down out of it full of static. She reached behind her with one hand for the catch of her bra, and it gave on the first try, and she looked very pleased with herself. She dropped that on the floor too." },
    { t: 'p', text: "Then she started on his shirt. She got three buttons and lost patience with the fourth." },
    { t: 'p', text: "“There are too many of these. Who dressed you?”" },
    { t: 'p', text: "She got it open and pushed it back off his shoulders, and he pulled his arms out, and she threw it. It stayed where it fell for the rest of the night." },
    { t: 'p', text: "He laid her back across the bed. Her head was against the wall and her knees were over the edge, and she seemed to find that funny too. He kissed her throat, lightly, and went down from there. Her breasts were small and very warm, and when he took one into his mouth and sucked she stopped laughing in the middle of a breath." },
    { t: 'p', text: "“Oh,” she said. “Yes. Harder than that.”" },
    { t: 'p', text: "He did it harder. Her back came up off the blanket. Her hand closed in his hair, and she held his head there and then moved it to the other one, without a word, as a person turns a page." },
    { t: 'p', text: "He went to his knees on the floor. He had done this once before, on a library table, with a dictionary looking on. She had the button of her jeans undone before he reached for it. She lifted her hips, and he took the jeans and what was under them down her legs. They stuck at her ankles. She kicked one foot free and gave up on the other." },
    { t: 'p', text: "He put his mouth on her. She was wet already, and she tasted of salt, and she said his name on the first stroke of his tongue as if he had surprised her. He went slowly, with the flat of his tongue, the whole length of her, and then stayed high, where she had shown him. Her thighs shook against his ears. Her free heel came up and settled between his shoulder blades and pressed him in." },
    { t: 'p', text: "She was loud. In the library she had been silent, with the heel of her hand in her mouth. Tonight it came out of her in long open sounds that climbed. He heard her grope along the bed over her head, and then her voice went muffled. She had put his pillow over her own face." },
    { t: 'p', text: "He slid two fingers into her and kept his tongue where it was. The pillow said something. It said it again, higher. Then she tore it off her face and threw it across the room, and it hit the box fan in the window, and the box fan rang like a gong." },
    { t: 'p', text: "“*Wes,*” Caroline said, to the ceiling, with nothing over her mouth." },
    { t: 'p', text: "She came against his tongue with her heel driving into his back and her fist tight in his hair. He felt it go through her in waves. He stayed with her until the waves were small, and then until she pushed his forehead away with two fingers, weakly, like a person declining more dessert." },
    { t: 'p', text: "She lay there breathing. Then she began to laugh again, with one arm over her eyes." },
    { t: 'p', text: "“They heard that in Ohio,” she said." },
    { t: 'p', text: "“They heard a fan.”" },
    { t: 'p', text: "She pulled him up onto the bed and kissed him, and tasted herself, and made a small interested sound about it. She found the loose leg of her jeans with her foot and hauled them back up, lying flat, with a great deal of wriggling. She did not button them. “I am cold,” she said. “Turn over. No. The other way, toward the wall. I have a plan, and you are in it.”" },
    { t: 'p', text: "He turned toward the wall. She fitted herself along his back, with her breasts against him, and her arm came around his waist and went to his belt. She had the buckle open by feel, and the button, and then her hand was inside his jeans and closed around him. He was hard enough that it hurt." },
    { t: 'p', text: "She stroked him slowly. She had her face against the back of his left shoulder, and he felt her breath there, and then her open mouth. She kissed the place. She put her teeth in it. She stayed there, sucking, with her teeth set and her tongue hot against his skin, for a long moment, while her fist tightened and turned on him below. He felt it as he felt everything else. It was all one thing: her hand, and her mouth, and the party coming up through the mattress." },
    { t: 'p', text: "“Caroline,” he said. “If you keep going.”" },
    { t: 'p', text: "Her mouth came off his shoulder. Her hand stopped. “Then I shall not keep going. Not like that. Turn over again. I wish to say something to your face.”" },
    { t: 'p', text: "He turned onto his back. She climbed over him and sat up astride his thighs. She had nothing on but the unbuttoned jeans. Her hair was down around her shoulders, and she was flushed from her forehead to her breasts, and the lamp on the desk was behind her. She put both hands flat on his chest." },
    { t: 'p', text: "She was grinning. He had never seen this one. It was wide and crooked and it had no manners in it at all." },
    { t: 'p', text: "“I should very much like for both of us to be naked,” Caroline said." },
    { t: 'p', text: "“And I know perfectly well that I would not stop anything tonight. Not one thing. So I am stopping it now, while I can still do arithmetic.” The grin had not gone anywhere. She pressed down on his chest with both palms, for emphasis. “I want our first time sober, Wes. I want to remember all of it, and I want you to.”" },
    { t: 'p', text: "She leaned down until her hair was on both sides of his face." },
    { t: 'p', text: "“I promise you I am worth the wait.”" },
    { t: 'set', fx: { flag: { s6FirstTimeSober: true } } },
    { t: 'choice', id: 's6e12c10_wait', style: 'dialogue', prompt: "She is drunk and grinning, and she has thought about this enough to have conditions. She said *our.*", options: [
      { tag: 'Truth', text: "“I know you are. I knew before you did.”",
        fx: { flag: { s6WorthTheWait: 'know' }, log: "Sat Nov 6, my room. She said she wants our first time sober, and promised she is worth the wait. I told her I knew before she did." },
        blocks: [
          { t: 'p', text: "“I know you are,” he said. “I knew before you did.”" },
          { t: 'p', text: "“You did not.” She said it into his mouth, nearly. She was delighted. “But I shall let it stand. You are lying down, and it would be unsporting.”" }
        ] },
      { tag: 'Promise', text: "“I’ll wait. I’m not good at it. I’ll wait.”",
        fx: { flag: { s6WorthTheWait: 'wait' }, log: "Sat Nov 6, my room. She said she wants our first time sober, and promised she is worth the wait. I told her I'm not good at waiting, and that I'll wait." },
        blocks: [
          { t: 'p', text: "“I’ll wait,” he said. “I’m not good at it. I’ll wait.”" },
          { t: 'p', text: "“You are not good at it. I have watched you in a line at the Union.” She kissed him once, quickly, on the mouth. “I am counting on being worth more to you than a sandwich.”" },
          { t: 'p', text: "“It’s close.”" },
          { t: 'p', text: "She laughed so hard that she had to put her forehead down on his chest." }
        ] },
      { tag: 'Say nothing', text: "Say nothing. Grin like an idiot.",
        fx: { flag: { s6WorthTheWait: 'grin' }, log: "Sat Nov 6, my room. She said she wants our first time sober, and promised she is worth the wait. I couldn't say anything. I just grinned." },
        blocks: [
          { t: 'p', text: "He could not say anything. He tried. His face had been taken over by a grin as wide as hers and a good deal stupider, and nothing would get past it." },
          { t: 'p', text: "She watched it happen from four inches away." },
          { t: 'p', text: "“You have nothing to say,” Caroline said. “Good. I should distrust anything that you said with that face. I am going to accept the face.”" }
        ] }
    ] },
    { t: 'p', text: "He was not frustrated. He looked for it, to be thorough, and it was not there. No part of him wanted to argue her an inch past where she had put the line." },
    { t: 'p', text: "What there was instead took him a moment to name. She wanted a first time. She had plainly thought about one, often enough to know what she wanted in it and what she did not. She wanted to remember it. She wanted him to. She had said *our,* drunk, on his bed, as easily as she would have said *Tuesday.* And she was grinning at him as if she had just told the best joke of her life and it had turned out to be true." },
    { t: 'p', text: "“What is inside the line?” he said, when he could." },
    { t: 'p', text: "“A great deal. I have been generous to myself.” She sat back up. “My jeans stay on. Yours may go as far as is useful.”" },
    { t: 'p', text: "She kept the line, and so did he, and that was its own kind of heat. She went down him slowly. She kissed his throat, and the middle of his chest, and then she got as far as his ribs and stopped there. She put her mouth on his side, low, where the ribs ended, and she stayed. She sucked at the place hard, with her eyes shut, humming a little, and meanwhile both of her hands were dragging his jeans down over his hips. He lifted to help her. She let go of his side with a small wet sound and went on down." },
    { t: 'p', text: "Her mouth was as hot as he remembered. At the lake she had been quick and exact. This was slow. She took her time over the head of him with her tongue, and then took him in, and came up, and looked at what she was doing with open interest. She was drunk, and she did it like a person signing her name." },
    { t: 'p', text: "She looked up at him once. She had him in her mouth, and her hair was in her eyes, and she looked up the length of his body to be sure that he was watching." },
    { t: 'p', text: "He was watching." },
    { t: 'p', text: "She went back down, deeper, and her hand closed around the base of him and began to move with her mouth. He put his own hand in her hair without being told. She made a low pleased sound around him, and he felt it to the knees." },
    { t: 'p', text: "It did not take long. He said her name to warn her, and she did not lift her head. She only tightened her hand. He came with his heels dug into the mattress and his other fist full of blanket, and she swallowed, and stayed, soft and slow, until he was finished and shaking." },
    { t: 'p', text: "She came back up the bed and lay half on him. He got his jeans up. He put his hand down the open front of hers, which was inside the line, and she moved her hips to say so. She was wetter than before. She came a second time on his fingers, quietly this time, with her mouth open against his and her breath stopping and starting, and afterward she said “There,” to nobody, in a tone of great contentment." },
    { t: 'set', fx: { flag: { s6CarelessNight: true } } },
    { t: 'p', text: "Then they lay on their backs. There was just room. Her head was on his arm." },
    { t: 'p', text: "She was not grinning now. She was looking at the ceiling, and her voice, when it came, was low and careful, and a little slow with the drink." },
    { t: 'p', text: "“I have not been this happy in a room in a long time,” Caroline said. “I am telling you while I am drunk because I shall not manage it sober.”" },
    { t: 'p', text: "He did not make a joke." },
    { t: 'p', text: "“I’m happy,” he said. “Right now. I don’t usually know it till after. I know it now.”" },
    { t: 'p', text: "She did not answer that. She turned onto her side and put her face into his shoulder, the left one, and stayed there with her eyes shut and her breath warm on his skin. He put his hand on the back of her head. They lay like that for a long time." },
    { t: 'p', text: "His phone was on the desk, lit. She saw it before he did. She lifted her head." },
    { t: 'p', text: "“It is one fifty-nine,” she said. “I have stayed much too long.”" },
    { t: 'p', text: "They both looked at it. The nine became a zero, and the rest of it changed too. It said 1:00." },
    { t: 'p', text: "Caroline stared at the phone. “It has given it back.”" },
    { t: 'p', text: "“Fall back.”" },
    { t: 'p', text: "“Then this hour does not count. I should like that entered.”" },
    { t: 'p', text: "“It’s entered.”" },
    { t: 'p', text: "The Hamilton on his wrist said two o’clock, and went on to say a minute past. He did not touch it. She found her bra and her sweater and put them on, and buttoned her jeans. She found the headband last, under the chair, and put it in her pocket. Then she lay down again on top of the blanket, dressed, with her shoes off and her back against his chest. She stayed for some of the hour that did not count. For most of that she was asleep." },
    { t: 'p', text: "He woke her at twenty past one by the phone. He had his shirt back on, and his jacket. They went down the back stair." },
    { t: 'p', text: "Sully was on the bottom step. He was awake. He had the glass of water beside him. He stood up to let them by, with a hand on the newel post." },
    { t: 'p', text: "“Night, Caroline,” Sully said. Then he looked at Wes. “Carmel.”" },
    { t: 'p', text: "He did not say anything else. He sat back down." },
    { t: 'p', text: "It was the fourteenth time that Wes had walked her home late. They went by the side yards, four hundred feet, with her arm through his. She walked very straight, and twice she laughed at nothing and pressed his arm." },
    { t: 'p', text: "At the side door of Kappa Rho she stopped under the light and turned him to face her. She put up both hands and straightened his collar. She did it with care, as she had done it before, and she ran her thumbs along the fold until it lay flat on both sides. It covered what a collar covers." },
    { t: 'p', text: "“Good night, Wes,” she said. “That hour was mine.”" },
    { t: 'p', text: "She went in. He heard the bolt." },
    { t: 'p', text: "His phone said 1:35 AM. It had said so once already tonight, when he was upstairs and not looking at it." }
  ],
  next: 'track_closed'
});
