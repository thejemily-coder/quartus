PART('dani_wed', {
  title: "Plus Me",
  location: "Briscoe Quad · the fifth floor, Dani’s room",
  time: 'Wed Dec 9, 2009 · 5:40 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "It had rained since morning, a cold flat rain with a front somewhere behind it. By twenty to six the lot under her window was dark and all headlights." },
    { t: 'p', text: "She had made him carry the pizza up five flights. The elevator worked. She had stood in the lobby and watched it open and close on nobody." },
    { t: 'p', text: "“It’s for the ceremony,” she said, holding the fire door with her foot. “A guy carries a thing up the stairs for a girl, it counts. Ask the futon.”" },
    { t: 'p', text: "Her room had gone over to finals. The flash cards were dealt out on the bed in four rows, by suit, like a euchre hand somebody had been made to show. The blouse was back on its hanger on the closet door. His gloves were on her desk, one on top of the other. Jess was at the library till eleven." },
    { t: 'p', text: "They ate on the floor with their backs against the bed frame and the box open on his knees. The iPod with the cracked screen was going, low: Rihanna, “Russian Roulette.” She let it get about halfway. Then she reached over and thumbed it off." },
    { t: 'p', text: "“Too much. It’s a Wednesday.”" },
    { t: 'p', text: "“You got mushrooms,” she said, into the quiet." },
    { t: 'p', text: "“You said get what I want.”" },
    { t: 'p', text: "“I said that to be nice. I didn’t think you’d *do* it.” She picked them off her half one at a time and laid them on his, in a row, like a girl paying a fine." },
    { t: 'p', text: "He told her all of it, in order, between slices. On Monday morning a man named Purvis had called Colin from Columbus and been very nice about it. Wes’s status with the national was *held in abeyance,* pending clarification of one answer on one form. They had received information. They would not say what." },
    { t: 'if', cond: "f.chapter === 'said'", then: [
      { t: 'p', text: "“So Monday night I stood up in chapter and said it myself. Before Colin had to. That it was me, and one question, and I answered it the way I was told the law lets me.”" }
    ], else: [
      { t: 'p', text: "“Monday night Colin told the house it was paperwork. A form. He said it like he was reading them the gas bill. I let him.”" }
    ] },
    { t: 'p', text: "Then he told her what the question was about, in the only words he had for it down here. It was a thing from home. It was sealed. It was not only his to tell." },
    { t: 'p', text: "She did not ask what the thing was. She had been kissing the sunk knuckle since August and had never asked that anything either." },
    { t: 'p', text: "“I don’t need the thing, Carmel. I need the paper. What’d they send?”" },
    { t: 'p', text: "“Nothing yet. A letter. To my parents’ house.”" },
    { t: 'p', text: "“Certified?”" },
    { t: 'p', text: "“Probably.”" },
    { t: 'p', text: "“Green sticker. My ma gets ’em from the mortgage people. She signs ’em ‘Mrs. Claus.’”" },
    { t: 'p', text: "“Does that work?”" },
    { t: 'p', text: "“No. It’s funny, though.”" },
    { t: 'p', text: "“Okay. So somebody signs. So there’s a date.” She had a pink slip out of the fleece pocket already, face down on her knee, and the pen going. She carried the pad the way other people carried gum." },
    { t: 'p', text: "She printed three lines and numbered them. Then she held the slip up and read it out to him like a cross." },
    { t: 'p', text: "“*One. Who told you. Two. What exactly did they tell you. Three. What are you asking me, in a sentence, with a question mark on it.*” She put the slip down. “They ain’t said you lied. They said they got ‘information.’ You don’t answer ‘information.’ You make ’em ask a question. Then you answer the question they asked, and you shut up. Residents don’t sign. Guests sign.”" },
    { t: 'if', cond: "f.chapter === 'said'", then: [
      { t: 'p', text: "She pointed the pen at him. “And you stood up and told thirty guys. *Good.* Now nobody can tell ’em first.”" },
      { t: 'p', text: "She fished a piece of ice out of the cup and ate it, pleased with him and with the ice." }
    ], else: [
      { t: 'p', text: "“Colin said ‘paperwork’?” She thought about it. “…Okay. It ain’t a lie.”" },
      { t: 'p', text: "She fished a piece of ice out of the cup and ate it. “It’s a nice coat on one, though.”" }
    ] },
    { t: 'p', text: "Then she wiped her fingers on her shorts and looked at him with the slip between two of them." },
    { t: 'p', text: "“When it comes, I read it before you answer it. I ain’t your ma. I’m just good at this.”" },
    { t: 'choice', id: 'e2c4_counsel', style: 'dialogue', prompt: "*She is offering to stand between you and Ohio with a pink slip.*", options: [
      { tag: 'You first', text: "“Yes. You first. Before my mom.”",
        fx: { stat: { 'dani.trust': 1 }, flag: { counsel: 'first' }, log: "Wednesday. Rain. Three questions on a pink slip." },
        blocks: [
          { t: 'p', text: "“Yes. You first. Before my mom.”" },
          { t: 'p', text: "She went still. She never did that. She had a slice halfway to her mouth, and it stayed there." },
          { t: 'p', text: "“Before your *ma.*”" },
          { t: 'p', text: "“Before anybody.”" },
          { t: 'p', text: "“…Okay.” She put the slice down in the box. “Don’t say stuff like that when I got a shift.”" },
          { t: 'p', text: "She turned the slip over and printed across the top of it: ***D.C. — FIRST.*** She got up on her knees and pulled his accounting book off the desk. It fell open at the back cover, where a strip of blue tape had been living since November. She peeled the tape up, laid the slip under it, and pressed the tape down again with her thumb, end to end." },
          { t: 'p', text: "“There. It’s filed.”" }
        ] },
      { tag: 'The truth', text: "“My mom’s going to want it in her hands before it’s out of the envelope.”",
        fx: { flag: { counsel: 'mom' }, log: "Wednesday. Rain. Three questions on a pink slip." },
        blocks: [
          { t: 'p', text: "“My mom’s going to want it in her hands before it’s out of the envelope.”" },
          { t: 'p', text: "“Then I’m second.” She did not have to think about it. “I can be second to a ma. I been second to a ma my whole life, I got three siblings.”" },
          { t: 'p', text: "She meant it. She folded the slip once and put it in his shirt pocket and patted the pocket flat." },
          { t: 'p', text: "“Second’s still before you answer it. Write that down. No, I wrote it down. It’s in your shirt.”" }
        ] },
      { tag: 'Shield', text: "“I don’t want Ohio on you. You’ve got a dean already.”",
        fx: { stat: { 'dani.trust': -1 }, flag: { counsel: 'shield' }, log: "Wednesday. Rain. Three questions on a pink slip." },
        blocks: [
          { t: 'p', text: "“I don’t want Ohio on you. You’ve got a dean already.”" },
          { t: 'p', text: "“There he is. Mr. Load-Bearing.” She was not laughing this time. “I didn’t ask could you carry it. I asked could I read it.”" },
          { t: 'p', text: "She folded the slip in half and put it in her own fleece pocket, with the pad." },
          { t: 'p', text: "She was annoyed with him for most of a slice. Then she stole his crust without asking, and that was the end of it." }
        ] }
    ] },
    { t: 'p', text: "He told her about Tuesday next. In the morning he had driven Isaiah to the hospital on Second Street, and they had tilted him on a table, and his heart had held. It had a name now. It was *vasovagal.*" },
    { t: 'p', text: "“That ain’t a diagnosis. That’s a girl I went to school with. Vasovagal Petrocelli.” She crossed herself with a crust. “Good. Tell him I said good.”" },
    { t: 'p', text: "And he told her about Tuesday night, because he told her about Wells. The quorum was adjourned until January. There had been three coffees, and a packet with a brass fastener, and Lincoln streaming Pittsburgh on a laptop and calling it a contingency." },
    { t: 'p', text: "“And she offered to run her story. The study group. The one about Zeta. If it ran, their letter would look like what it is.”" },
    { t: 'p', text: "Dani stopped chewing. It was not for long." },
    { t: 'p', text: "“She’d torch her own boyfriend’s house for you.”" },
    { t: 'p', text: "“For Owen.”" },
    { t: 'p', text: "“Sure, Carmel. For Owen.”" },
    { t: 'p', text: "She said it the way she said the Bears were bad. She took another bite. “What’d you say?”" },
    { t: 'if', cond: "f.draft2 === 'dont'", then: [
      { t: 'p', text: "“I said don’t. Not for me.”" }
    ], else: [
      { t: 'if', cond: "f.draft2 === 'hers'", then: [
        { t: 'p', text: "“I said it was hers to decide. I wasn’t going to put a thumb on it.”" }
      ], else: [
        { t: 'p', text: "“I said it’s Owen’s. He told me to ask him in January. So it’s January.”" }
      ] }
    ] },
    { t: 'p', text: "“Good.” She nodded at the pizza. “…Tell her the desk says thanks. The *real* desk.”" },
    { t: 'p', text: "She shut the box, wiped her hands, and reached up behind her for the nearest row of flash cards." },
    { t: 'p', text: "The cards did not hold her. She had a list going on the back of one of them, and it was about the nineteenth." },
    { t: 'p', text: "“What does a person bring to a doctor’s house? I ain’t walking in there with a store pie. I learned from the master.” She tapped the card. “My ma’s sending your ma’s foil pan back *full.* It’s a war now. Your ma started it. She don’t know she started it.”" },
    { t: 'p', text: "“She knows.”" },
    { t: 'p', text: "“Then I’m carrying it in myself. Not you. She’s gotta see who’s holding it.”" },
    { t: 'p', text: "“Does she got a thing about shoes in the house?”" },
    { t: 'p', text: "“Not out loud.”" },
    { t: 'p', text: "“So yes.” She wrote *SHOES* and showed him the card. The second item, in capitals, underlined twice, was **DON’T OPEN THE DISHWASHER AGAIN.** “Ten chairs. Who’s the tenth?”" },
    { t: 'p', text: "“Lincoln.”" },
    { t: 'p', text: "“’Course it is.” She wrote *LINCOLN* under the dishwasher. “He’s bringing the camera?”" },
    { t: 'p', text: "“He doesn’t go to the bathroom without the camera.”" },
    { t: 'p', text: "“Good. I’m wearing the blouse.”" },
    { t: 'p', text: "The flash cards went on the floor, in their suits. She was strict about the suits. Then she pulled him up onto the bed after her, and they lay on it sideways in their clothes with the rain going on the glass." },
    { t: 'p', text: "She put her head on his chest and handed him the P155 stack over her shoulder. “Quiz me.” He held up the first card. She took it out of his hand. “No. You do it. You heard it nine times. Three minutes, a thing I’d change. Go.”" },
    { t: 'p', text: "He did the pop machine. He did it in his own voice, to the ceiling. A pop in the Briscoe lobby was a dollar. It was seventy-five cents in Read, and nobody in the bursar’s office could tell a person why. He got as far as the quarter that the machine kept." },
    { t: 'p', text: "“*Ate.* The quarter it *ate.* It’s a crime, Carmel, give it a verb.”" },
    { t: 'p', text: "“The quarter it ate.”" },
    { t: 'p', text: "“Now you’re a lawyer.”" },
    { t: 'p', text: "Her hand had gone up under his shirt and lay flat on his stomach, cold at first. “Furnace,” she said, and left it there. He could feel her counting the seconds of her own speech against his ribs. Somewhere in the second minute she stopped, and came up on her elbow, and kissed him." },
    { t: 'p', text: "It was a long kiss. She tasted of ice and oregano. She got a knee across him and his hands found the small of her back, under the fleece, where she was warm. For a while there was only the rain and the radiator and her breathing through her nose. His shirt came open at the top under her fingers. Her hips had started to have an opinion." },
    { t: 'p', text: "She ended it herself, with her forehead on his chin." },
    { t: 'p', text: "“No. Stop. I got the desk at nine. I ain’t going down there looking like a crime scene.”" },
    { t: 'p', text: "She sat up on him and put him back together. She did the top of his shirt with her tongue between her teeth. The second button went into the third hole. She looked at it, sitting there crooked, and smoothed the placket down flat over it." },
    { t: 'p', text: "“That’s wrong.”" },
    { t: 'p', text: "“That’s custom.”" },
    { t: 'p', text: "At ten to nine she took the lanyard off the bedpost and put it on over her curls. The brass key went down inside the fleece." },
    { t: 'p', text: "“You got Wells?”" },
    { t: 'p', text: "“Just me. Accounting.”" },
    { t: 'p', text: "“Plus nobody.”" },
    { t: 'p', text: "“Plus nobody.”" },
    { t: 'p', text: "“Good. Go be boring.”" },
    { t: 'p', text: "They went down the hall together as far as the stairwell. He had the fire door open on his shoulder when she said it, from behind him." },
    { t: 'p', text: "“Hey. Kincaid, W.”" },
    { t: 'p', text: "“What.”" },
    { t: 'p', text: "“Plus me. Wednesdays.”" },
    { t: 'p', text: "She had said it across the desk on Sunday. Apparently it wanted saying twice. She pointed at him once with the whole hand, like an official, and went to wait for the elevator that worked." }
  ],
  next: 'ice_walk'
});
