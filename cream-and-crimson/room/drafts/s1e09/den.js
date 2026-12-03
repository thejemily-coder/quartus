PART('den', {
  title: "New Decor",
  location: "Zeta Chi · the Den",
  time: 'Sat Nov 14, 2009 · 1:08 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { stat: { 'wes.temper': 3 }, cast: { loomis: { name: 'Dane Loomis', role: 'Zeta Chi · junior', bio: 'A junior at Zeta Chi. Runs the Den: the bar, the music, the dartboard. Posted the letters on Facebook. Calls Brick “Bench.”', ep: 's1e09' } } } },
    { t: 'p', text: "Fourteen stairs, carpeted in something that had once been red. The stereo was louder with every one of them: Kenny Chesney, “Out Last Night,” turned up to where the speakers buzzed on the low notes." },
    { t: 'p', text: "Wes had been in the Den once, in September, for a rush poker night. He had lost eleven dollars at that pool table and been called an honest man four times. The ceiling was as low as he remembered. So was the bar, which the sophomores of 1994 had built out of paneling and which every class since had been made to admire. Over it hung the boar’s head, with a Lambda Nu pledge pin through one ear. Under the boar, crooked, on finishing nails: **Φ** and **N**." },
    { t: 'p', text: "The third letter was in use." },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "Sully was face-down over the end of the pool table. A sophomore in a visor had his right arm up between his shoulder blades. Dane Loomis, a junior with a wrestler’s neck and a can of beer, had the wooden **Λ** laid across the back of Sully’s neck like a yoke, and was leaning on it. And a third one was kneeling on the back of Sully’s left leg. That was the surgical one, with the scar like a zipper. The third one was rocking, shifting his weight forward onto it and off again, like a man working a tire onto a rim." },
      { t: 'p', text: "Sully was not laughing. He was making the sound from the barn, the one that had come up out of a stock tank, and there was nothing funny left in it anywhere. His face was turned toward the stairs with the cheek mashed into the felt. One eye. It found Wes." },
      { t: 'p', text: "“Don’t,” he said, very clearly. “Wes. *Don’t.*”" },
      { t: 'p', text: "Brick was against the paneling by the dartboard with a split lip and his hands down, already working out which door had given it to him. He looked at Wes and then at the floor. He had come alone, as he was told, and it had been the wrong answer for everybody." }
    ], else: [
      { t: 'p', text: "Sully was face-down over the end of the pool table. A sophomore in a visor had his right arm up between his shoulder blades. Dane Loomis, a junior with a wrestler’s neck and a can of beer, had the wooden **Λ** laid across the back of Sully’s neck like a yoke. He had both hands on it and was leaning, and the point of the letter sat on the knob of Sully’s spine." },
      { t: 'p', text: "Sully was laughing. He was high enough that it was still partly funny to him. His face was turned toward the stairs with the cheek mashed into the felt, and the one eye Wes could see was running." },
      { t: 'p', text: "“Carmel! They got our *lambda!*” A hiccup. “Tell Colin I found it!”" }
    ] },
    { t: 'p', text: "Wes had stopped on the bottom stair. He had not decided to. His weight had come down on it and stayed, and his hands hung where they were, and he could hear each separate instrument on the stereo." },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "“*There* he is.” Loomis was delighted. “Bench said you weren’t coming. We had to explain to the bench that wasn’t the order.” He tipped his beer at the ceiling. “Garrett’s upstairs with a study group. He said have fun first.”" },
      { t: 'p', text: "He leaned. The letter creaked. The one on the leg leaned too, to keep him company, and Sully’s whole back came up off the table and went down again." }
    ], else: [
      { t: 'p', text: "“Bench!” Loomis was delighted. “You brought the dog.”" },
      { t: 'p', text: "Brick had come off the stairs ahead of Wes and a step to the side, the way you would bring something in on a lead. His shoulders had dropped an inch into another man’s. Wes could see the back of his neck. It was the color of a man who hated every word he was about to say." },
      { t: 'p', text: "“Garrett said hand the kid over when he showed. He showed.”" },
      { t: 'p', text: "“Garrett’s upstairs with a study group.” Loomis tipped his beer at the ceiling. “He said have fun first.”" },
      { t: 'p', text: "He leaned. The letter creaked. Sully’s laugh went up a third and cracked." },
      { t: 'p', text: "“Kincaid, right? Garrett says you fetch.” Loomis patted the wood twice, where it lay on the neck. “Here it is, boy. Come get it.”" },
      { t: 'p', text: "“Don’t *pat* me, guy, that’s my—” Sully was still laughing. Then the weight came down again and the laugh ran out partway through. “Ow. Okay. *Ow,* though.”" }
    ] },
    { t: 'p', text: "It was theater. Wes could see that from the stair, as plainly as he could see the room. The couch had been dragged around to face the pool table, and four of them were on it. The lamp over the felt was the only one lit, like the light over a ring. In front of the couch one barstool stood empty, turned toward the table, a seat somebody had saved. All of it had been set for one o’clock, and he had picked the hour himself, in a truck. Sully had only come early and sat down in his place." },
    { t: 'p', text: "He knew it was a set. Knowing it did nothing. There was a letter on the back of a friend’s neck with a man’s weight on it, and people laughing, and the part of him that this was aimed at did not care who had hung the lights." },
    { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
      { t: 'p', text: "There was one person in the Den sitting down. Teo Villarreal was on a barstool at Loomis’s elbow in his shirtsleeves, with a beer in front of him that he had not touched, in the middle of a sentence and in no hurry about it." },
      { t: 'p', text: "“…forty dollars, which is what the lumber is worth, and a formal apology for the lawn signs, which I am prepared to deliver in Spanish so that it will sound sincere.” He saw Wes on the stair. His face did not change, and neither did the pitch of his voice, which stayed under the music. “Hands in your pockets. I’m not asking.”" },
      { t: 'p', text: "Wes’s hands went into the pockets of the gray jacket. They were deep pockets. There was a pen in the left one and a folded receipt from a print shop on Walnut. He closed his fingers on the pen. It held him the way a rail does." }
    ] },
    { t: 'p', text: "“Sully,” he said. “I am here.”" },
    { t: 'p', text: "He heard it leave him. It was a low voice, and a polite one, with all its words whole. He had asked a man in a barn to stop in that voice eight days ago. Brick had been there, and knew it, and Wes saw him know it now." },
    { t: 'p', text: "The sophomores did not know it. They were grinning. Everybody in the room was waiting to see what he was." },
    { t: 'choice', id: 'e9c5_den', style: 'action', prompt: "*A wooden letter across the back of Sully’s neck, and a man leaning on it. Everybody in the room is waiting to see what you are.*", options: [
      { tag: 'Talk', text: "The voice for asking a stranger to move his car. “Dane. I would like my friend, and I would like our letters. You may keep the hat.”",
        fx: { stat: { 'wes.temper': -1, 'sully.bond': 1, 'strickland.grudge': 1 }, flag: { den: 'talk' }, log: "The Den. Two letters over a bar. The third one was in use." },
        blocks: [
          { t: 'p', text: "Nobody had ever called Dane Loomis *Dane* in that basement in that tone. It was the tone of a man at a counter with a claim ticket." },
          { t: 'p', text: "The boar had no hat. It had a pin. One of the sophomores worked that out half a second after everybody else, and laughed. It was a real laugh, through the nose, and he could not get it back. That let the air out. A room can be cruel only while it keeps a straight face." },
          { t: 'p', text: "Loomis looked for the fun he had been promised and could not find where it had gone. He had been told to have some first. Nobody had told him what to do if the dog had manners." },
          { t: 'p', text: "“…He’s all yours, Emily Post.”" },
          { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
            { t: 'p', text: "The one on the leg stood up slowly and dusted his knee, as if he had only been down there tying a shoe." }
          ] },
          { t: 'p', text: "He lifted the letter off Sully’s neck and dropped it on the felt, where it knocked the eight ball into a side pocket. Wes crossed the room and picked it up. Then he went behind another fraternity’s bar, which is not done, and lifted the **Φ** and the **N** down off their nails, and nobody in the Den found the sentence that would stop him." },
          { t: 'p', text: "The boar kept the pin." }
        ] },
      { tag: 'Take him', text: "Cross the room. Put both hands on the wood. Lift it off him. Get Sully up. Go.",
        fx: { stat: { 'sully.bond': 2 }, flag: { den: 'took' }, log: "The Den. Two letters over a bar. The third one was in use." },
        blocks: [
          { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
            { t: 'p', text: "He took his hands out of the pockets. Teo saw them come out and did not say it again. He was reading what the hands were for." }
          ] },
          { t: 'p', text: "It was nine steps. He walked them at the pace he would have used to cross a kitchen. The couch stopped grinning one man at a time as he passed it. He went around the corner of the pool table, not through anyone, and put both hands on the oak, one on either side of Loomis’s. The wood was sticky with forty-seven years of varnish and one night of beer." },
          { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
            { t: 'p', text: "The one on the leg got off it by himself when Wes came around the table. Nobody had to ask him." }
          ] },
          { t: 'p', text: "Up close Loomis was bigger than he looked from the stairs, and younger. He had a shaving cut under his jaw. He smelled of Axe and of the beer. He was waiting to be shoved, so that there could be shoving. Wes did not look at him. He looked at the letter, which had a chip out of its left foot that every Lambda Nu since 1962 had been shown on his first night. He lifted." },
          { t: 'p', text: "He did not pull it away from the man. He raised it, the way you would take a barbell off somebody’s chest, and Loomis’s arms came up with it until they were over his own head and he looked foolish, and he let go. There is a kind of strength it is embarrassing to contest in front of sophomores." },
          { t: 'p', text: "“Easy, big man. It’s a *joke.*”" },
          { t: 'p', text: "Wes got the **Λ** under his left arm and his right under Sully’s chest, and stood him up off the felt. The sophomore in the visor found he was holding a wrist with nobody attached and gave it back. Sully weighed what he had weighed in the hay. He smelled of chalk and sweat and something sweet under both." },
          { t: 'if', cond: "f.sullyRoad !== 'wait'", then: [
            { t: 'p', text: "“I had him, Carmel,” Sully said, into his shoulder. “I was wearing him down.” Then, much lower, with nothing funny in it: “Don’t let go a sec.”" },
            { t: 'p', text: "“I have you.”" }
          ] },
          { t: 'p', text: "Wes did not answer Loomis. He had touched a letter and a friend and nobody else, and he had stopped using their names." }
        ] },
      { tag: 'Hit him', text: "Hit the man leaning on him.",
        fx: { stat: { 'wes.temper': 3, 'sully.bond': 1, 'nora.trust': -1, 'strickland.grudge': 2, 'wes.exposure': 1 }, flag: { den: 'hit', denHit: true }, log: "The Den. Two letters over a bar. The third one was in use." },
        blocks: [
          { t: 'if', cond: "s['wes.exposure'] > 10", then: [ { t: 'set', fx: { setStat: { 'wes.exposure': 10 } } } ] },
          { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
            { t: 'p', text: "“Wes,” Teo said. It was the first time he had raised his voice in three months. The hands were already out of the pockets." }
          ] },
          { t: 'p', text: "Nine steps. He got his right arm across Sully’s back, reaching for the wood, to take it off him. That left the other one free. So it was the left." },
          { t: 'p', text: "There was no windup, because there was no room for one. He turned his hips, the way a catcher turns them to throw to second from his knees, and put the fist in under Loomis’s short ribs on the side where he held his beer. It went in to the wrist. It was soft there. Something under his knuckles moved that was not built to move, and he felt it give through the bones of his own hand and into his elbow." },
          { t: 'p', text: "Loomis did not fly anywhere. He folded, exactly in half, and made a sound like a man trying to say a word that starts with H. The can hit the floor before he did. Then he was sitting in what had been in it, with his knees up and his mouth open and nothing going in. His face had gone the gray of pool chalk. For three or four seconds he could not breathe at all, and his eyes knew it, and went around the room asking somebody to do something." },
          { t: 'p', text: "Then the air came in with a whoop, and everything he had drunk since nine o’clock came out. It went into his lap and down his shirt and between his knees, warm, and the smell of it reached the stairs. He put a hand down to hold himself up and the hand slid. He got both forearms around his right side and held on to himself and rocked. He was a junior and weighed two hundred pounds, and the noise coming out of him was small." },
          { t: 'p', text: "The sophomore let go of Sully’s arm as if it were hot. The letter slid off Sully’s neck by itself and banged down on the felt." },
          { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
            { t: 'p', text: "The one who had been on the leg was already against the far wall with his palms showing." }
          ] },
          { t: 'p', text: "It had taken less than a second. It had felt like putting down something heavy, and he did not want that to be true." },
          { t: 'p', text: "*Left,* Wes thought. That was the first thing in his head, and it was only the word. He looked at the hand. It was the one that opened and closed, the one he had been told about at a kitchen table. It had never in his life been the one that did it. There was beer on the knuckles. It was not shaking yet." },
          { t: 'p', text: "Nobody said anything admiring. A boy by the dartboard said, “Dane? Dane. Do you want—should I get somebody?” and Loomis could not tell him. Kenny Chesney went into another chorus." },
          { t: 'p', text: "Sully slid off the end of the table onto his feet and looked at the man on the floor, and then at Wes." },
          { t: 'p', text: "“Aw, *Wes.*”" },
          { t: 'p', text: "It was not thanks. It was what you say to a dog that has brought you something dead." }
        ] }
    ] },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "Sully could not put the left leg down. He tried it once, and his whole face went white under the freckles, and he sat back against the table and said, loudly, to everyone, that he was not going to any hospital, that it was *fine,* that he had done worse to it on a curb in Beverly. The knee of his jeans was already tight." },
      { t: 'p', text: "Dress shoes on the back stairs. Teo came down them breathing through his mouth, in his shirtsleeves, having run the length of Jordan Avenue behind a catcher without once being told why. He looked at the room for as long as it took to count it. Then he got under Sully’s left arm. Brick came off the wall and got under the right. He kept his eyes on the floor and his split lip shut, and to the Den he was a man taking out what he had been told to take out." }
    ], else: [
      { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
        { t: 'p', text: "Teo was off the barstool with Sully’s arm over his neck before anyone had settled whose he was. He left the beer where it stood, full. He left two twenties under it. He had said forty and he was a man who closed." },
        { t: 'p', text: "Brick held the stair door for them with one boot and looked bored. It was the hardest thing Wes saw anybody do in that room." }
      ], else: [
        { t: 'if', cond: "f.den === 'hit'", then: [
          { t: 'p', text: "“The *fuck,* Kincaid!” Brick had him by the front of the jacket, big-voiced, for the room: Zeta’s bench, appalled at what he had brought into the house. He shoved him at the stairs. Under the shove his fist was shaking in the cloth. With the other arm he scooped Sully up like a bag of ice. “Out. You’re *out.* Dane, I got ’em, I’m sorry, man, I got ’em.”" }
        ], else: [
          { t: 'p', text: "“I’ll walk the drunk one out ’fore he pukes on your felt,” Brick said, to Loomis, bored, a man with a truck to get back to. He got Sully under one arm like a bag of ice. He did not look at Wes at all. It was the best acting Wes had ever seen, and nobody else in the room knew they were watching any." }
        ] }
      ] }
    ] },
    { t: 'if', cond: "f.den === 'hit'", then: [
      { t: 'p', text: "Sully had the **Λ** against his chest in both arms. Nobody had seen him pick it up." },
      { t: 'p', text: "It was the sophomore in the visor who said it. He was looking at Loomis, not at Wes, and his voice cracked in the middle. He said it because he had been given a line for this point in the night, and he had nothing else to say." },
      { t: 'p', text: "“You’re—Garrett said you’re gonna want the front stairs. Kincaid. He said he’s got something of yours up there too.”" },
      { t: 'p', text: "Nobody laughed." }
    ], else: [
      { t: 'p', text: "They were on the stairs when Loomis called it up after them, to the ceiling, mock-helpful, getting back a little of his evening." },
      { t: 'p', text: "“You’re gonna want the front stairs, Kincaid! Garrett said. He’s got something of yours up there too.”" },
      { t: 'p', text: "The sophomores laughed. That one they had rehearsed." }
    ] },
    { t: 'p', text: "Something of *yours.* Wes went through what he owned, and it was not much, and all of it was accounted for. His friend was on a man’s arm, and they had the letters. He had the watch on. He checked, with his eyes." },
    { t: 'p', text: "The Den stairs came up into the front of the house. A foyer. A runner carpet with brass rods. A chandelier with two bulbs out. Both leaves of the front door stood open to the cold, and someone was speaking in the doorway in a voice that carried without rising." },
    { t: 'p', text: "Under the floor the stereo was still going. Nobody had turned it off." },
    { t: 'p', text: "He looked up." },
    { t: 'set', fx: { stat: { 'wes.temper': 4 } } }
  ],
  next: 'cut_foot'
});
