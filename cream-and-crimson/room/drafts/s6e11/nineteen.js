// S6E11 nineteen — "Nineteen" — TIER-1 (sc 13; Group B; target ~3,200). DECISIONS S6E11-6, -6a, -9; WES AND PIPER BECOME REAL;
// THE GUILT GROWS; PIPER IS THE LAST TRY; THE CHEATING RULE. [X full]. PIPER NIGHT 19. Both adults (Piper 20, Wes 19).
// Wed Nov 3, 2010, 9:40 PM – Thu Nov 4, 1:10 AM. Sigma Theta Rho, second floor back.
// Ten o'clock: the Hamilton; "Night, Frank." / "Where were you until two?" (his 2:04 text on her phone) -> c10, the TRUE answer in three
// registers (the IDS; Lincoln and Caroline; the Illinois race) / "Okay." (the THIRD; narration counts, she does not); she asks no more.
// Night 19 written full: she undresses him; condom from the red can; she on top, then not; she does not call it; forehead to forehead,
// eyes open; he lets her watch. After, in the dark: "Were you going to hit him?" / "Yes." / "Okay. Don't dress that one up either." and
// what she gives back (her father, a paddock, once; she was nine; proud and scared in the same second). Then he tells her first: Tallent,
// Tuesday the ninth; and she asks NOT TO BE TAKEN (not about Reid; three people pretending; "the fake one... with bread"; Sunday's terms
// extended; the sentence kept, the street named, fairly). c11: he agrees on every option. THE GUILT BEAT. He does not tell her. He stays.
// c10 s6e11c10_two (plain | full | short) -> s6UntilTwo. c11 s6e11c11_dinner (done | right | cost) -> s6DinnerAsk.
// Fixed: s6ThirdOkay, s6PiperNineteen, s6PiperDinnerNo; piper.nights SET 19. Reads s6e11Date (what he told Reid), s6SecondChoice.
// EVERY SENTENCE WES SAYS TO PIPER IS TRUE. No confession. No mark, and nobody looking for one. No "You're not second."
// NEVER: Piper suspecting the physical or asking past "until two"; Piper angry, cold, pleading or unkind about Caroline; Nov 7 foreshadowed.
PART('nineteen', {
  title: "Nineteen",
  location: "Sigma Theta Rho · second floor back",
  time: 'Wed Nov 3, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "Her room was as she had left it at five. The checkered flag was tacked over the bed. Ricky Voss’s fire suit still hung from the hook on the back of the door, because nobody had driven it home to Speedway yet. The red can stood on the sill. Jo had taken a lab report to her boyfriend’s and would not be back." },
    { t: 'p', text: "Piper turned on the lamp. She took the recorder out of her jacket and set it on the desk, on top of the manila folder, squarely, the way a person sets down something that is going to be there for a while. Then she hung the jacket on the chair and stepped out of her shoes without untying them." },
    { t: 'p', text: "He sat down on the edge of the bed. He had been in this room often enough to know where the bad spring was." },
    { t: 'p', text: "At ten o’clock he took the Hamilton off. He wound it, twenty turns, with the crown between his thumb and the side of his finger, and felt it take up. She watched him do it. She always did. When he was done she held out her hand, and he gave it to her, and she carried it across the room by the strap and set it on the sill beside the red can, face up." },
    { t: 'p', text: "“Night, Frank,” Piper said." },
    { t: 'p', text: "She came back and sat in the desk chair, backward, with her arms folded on the top rail and her chin on her arms. Her phone was in her hand. She turned it around so that he could see the screen. It was his own text, gray, with a time over it. ***home. illinois still isn’t called.*** 2:04 AM." },
    { t: 'p', text: "“Okay. Not a parking lot,” she said. “Where were you until two?”" },
    { t: 'p', text: "She asked it lightly. She had her eyebrows up. It was the voice she used to ask what he had eaten. But she had waited for it through a basketball game and a parking lot, and she had wanted to be sitting down." },
    { t: 'choice', id: 's6e11c10_two', style: 'dialogue', prompt: "*“Where were you until two?”* The true answer. How do you say it?", options: [
      { tag: 'Truth', text: "“The IDS. Lincoln and Caroline. The Illinois race.”",
        fx: { flag: { s6UntilTwo: 'plain' }, log: "Wed Nov 3, night 19. Piper asked where I was until two. I told her: the IDS, Lincoln and Caroline, the Illinois race." },
        blocks: [
          { t: 'p', text: "“The IDS,” Wes said. “Lincoln and Caroline. The Illinois race.”" },
          { t: 'p', text: "He gave it to her in the order it had happened, and he did not put anything on either end of it." }
        ] },
      { tag: 'Truth', text: "“The IDS. Lincoln and Caroline. The Illinois race. Lincoln wouldn’t leave till they called it. They didn’t call it.”",
        fx: { flag: { s6UntilTwo: 'full' }, log: "Wed Nov 3, night 19. Piper asked where I was until two. I told her: the IDS, Lincoln and Caroline, the Illinois race, and that nobody called it." },
        blocks: [
          { t: 'p', text: "“The IDS,” Wes said. “Lincoln and Caroline. The Illinois race.” He heard that it was short. “Lincoln wouldn’t leave till they called it. They didn’t call it.”" },
          { t: 'p', text: "Both of the last two sentences were true. Lincoln had not left. He had been taken home, at ten to one, by a pledge who lifted the laptop out of his hands. Wes did not say what time that was. She had not asked him what time that was." }
        ] },
      { tag: 'Truth', text: "“The IDS. With Lincoln and Caroline. Illinois.”",
        fx: { flag: { s6UntilTwo: 'short' }, log: "Wed Nov 3, night 19. Piper asked where I was until two. I told her: the IDS, with Lincoln and Caroline. Illinois." },
        blocks: [
          { t: 'p', text: "“The IDS,” Wes said. “With Lincoln and Caroline. Illinois.”" },
          { t: 'p', text: "It took about three seconds. He had no way to make it longer that would not also make it worse." }
        ] }
    ] },
    { t: 'p', text: "The name was in it. He had put it in himself, in the middle, where it belonged." },
    { t: 'p', text: "Piper did not move her chin off her arms. She looked at him. Then her eyes went away from him, to the sill, where the watch lay beside the can with its second hand going around. They stayed there. He could hear the lamp. He could hear a girl laughing two rooms down, and water running in the pipes. He counted a breath of hers, and another. Somewhere in that time there was a second question, and she had it. He could see her holding it, like a card she had drawn and was reading. Her eyes came back." },
    { t: 'p', text: "“Okay,” Piper said." },
    { t: 'p', text: "It was the third time she had said that word about that name. The first had been over a mixing board, and the second on a fire escape. He had counted them. He did not think she had." },
    { t: 'p', text: "She did not ask the second question. She put the phone face down on the desk, on the folder, beside the recorder. She got up out of the chair and crossed the room to him." },
    { t: 'p', text: "It was true, and it was not the truth, and she had just decided which of those she was going to live with tonight." },
    { t: 'set', fx: { flag: { s6ThirdOkay: true } } },
    { t: 'p', text: "She stood between his knees. She took the pencil out from behind his ear, and looked at it, and reached back and dropped it into the mug on her desk without turning around." },
    { t: 'p', text: "“You’re off the clock,” she said." },
    { t: 'p', text: "She undressed him the way she packed a bag for the station. She had learned where everything was. She did his shirt from the bottom button up, because the top one stuck, and she knew that. She got his belt open with one hand while the other was still flat on his chest. She pushed the shirt back off his shoulders and stopped, and put her mouth against the long muscle at the side of his neck, and breathed there, and went on. When she had him down to nothing she stepped back half a pace and looked, frankly, with her head on one side." },
    { t: 'p', text: "“Stats guy,” she said. “Huh.”" },
    { t: 'p', text: "“That’s a tick.”" },
    { t: 'p', text: "“Don’t. I’ll have to cut it out of the tape.” She was laughing. She pulled the station T-shirt off over her head, and her white hair stood up in a ridge, and she left it. She got out of her jeans one leg at a time with a hand on his shoulder for balance. Then she went to the sill and took the lid off the red can, and came back with a condom in her fist, and put her knee on the mattress beside his hip, and pushed him over backward under the flag." },
    { t: 'p', text: "She lay down on him full length first. She liked to do that, for a minute, before anything. She was small and warm and nearly weightless, and her feet were cold against his shins. He ran his hands down her back to the two shallow dents above her hips and held her there. She kissed him slowly, with the chip in her tooth catching once on his lip. He could feel that she was smiling. He could feel her heart going through her ribs like something small running." },
    { t: 'p', text: "He turned her a little and got his mouth onto her breast. She breathed in through her nose. He took his time there, and with the other one, and she put her fingers in his hair and held his head where she wanted it. He slid a hand down between them. She was already wet. He stroked her the long way, as she had taught him in June, slowly, with two fingers and then with the flat of them, and she pushed down against his hand and said, “There. No. *There,*” and then, “Yeah,” very low, in the voice she had before she had any other one." },
    { t: 'p', text: "She sat up astride him. She tore the packet and rolled the condom down onto him, carefully, with her tongue in the corner of her mouth. Then she lifted, and held his cock in her hand, and sank down onto him in one slow push until she had all of it. Her eyes shut and came open again. She put both hands flat on his chest." },
    { t: 'p', text: "She did not call it. She had not called one since a Sunday at noon, with socks on. She rode him without a word, unhurried, rising nearly off him and coming down, with her thin freckled arms locked straight and the lamp behind her making a white edge of her hair. He held her hips and let her set it. She was tight, and slick, and very hot, and each time she came down he felt it in his stomach. Once she stopped altogether, with him deep in her, and bent and kissed him, and said into his mouth, “I’m not in a hurry. Are you in a hurry?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good. It’s not that kind of night.”" },
    { t: 'p', text: "It was a while before she wanted the other. She told him by getting her arms around his neck and pulling. He rolled them over, still inside her, and she laughed once at the bad spring. Then he was above her, on his elbows, and she had her knees up along his ribs and her heels in the backs of his thighs." },
    { t: 'p', text: "He moved in her slowly. He went all the way in and stayed, and drew back, and went in again, and she lifted to meet each one. Her breath began to come with a catch at the top. She put her hand down between them herself, and he felt her knuckles working against his belly. He kept it slow. It cost him something to keep it slow. He watched the flush come up her chest and her throat, in blotches, and into her face." },
    { t: 'p', text: "She took her other hand and put it at the back of his head and pulled his forehead down against hers. She kept it there. Her eyes were six inches away and wide open, with the lamp in them." },
    { t: 'p', text: "“Stay,” she said. “Right there. Stay.”" },
    { t: 'p', text: "He stayed. He thrust into her deep and steadily and did not change anything, and he felt it start in her thighs, a trembling, and then lower. She came with her forehead on his and her eyes on his. She clenched around his cock in long hard pulls. Her mouth was open and nothing came out of it but breath. She did not look away once. He had thought that she might, this time, and she did not." },
    { t: 'p', text: "Then she held his face. “Now you,” she said. “I want to see it.”" },
    { t: 'p', text: "He had let one person watch that, and it was her, and it had been five nights ago. It was no easier. He drove into her, harder now, and she held his face in both hands with her thumbs on his cheekbones and took all of it. He came with his eyes open, deep in her, with a sound he did not choose. He did not put his face in her neck. She watched it go through him from the beginning to the end, gravely, like a thing she had been handed to keep." },
    { t: 'set', fx: { setStat: { 'piper.nights': 19 }, flag: { s6PiperNineteen: true } } },
    { t: 'p', text: "Afterward he went down the hall and dealt with the condom and came back. She had turned off the lamp. He got in beside her, and she put her leg over both of his and her head in the hollow of his shoulder, and pulled the blanket up with her foot." },
    { t: 'card', kind: 'time', text: "11:50 PM" },
    { t: 'p', text: "The streetlight came in around the blind. The house had gone quiet, door by door. She had not said anything in some time, and when she did, the booth was gone out of her voice entirely. There was nothing in it but her." },
    { t: 'p', text: "“Were you going to hit him?”" },
    { t: 'p', text: "Nobody had asked him that. Rhett had told him what it would have cost. Reid had thanked him for it. A whole street had looked at the picture. He had been asked what he was thinking, and whether he was okay, and nobody had asked the plain thing." },
    { t: 'p', text: "“Yes,” Wes said." },
    { t: 'p', text: "“Okay.” He felt her nod against him. “Don’t dress that one up either.”" },
    { t: 'p', text: "“I’m not going to.”" },
    { t: 'p', text: "She was quiet. Her hand lay on his chest, and one finger of it moved, back and forth, an inch." },
    { t: 'p', text: "“I only ever saw one person walk somewhere like that,” Piper said. “My dad. Once. I was nine. It was a short track, a Saturday night, and I couldn’t tell you which one. They all had the same hot dog.” She breathed. “Somebody on another crew said something. I never found out what. I decided a long time ago I’m never going to find out. He had a torque wrench in his hand. He set it down on a tire. Carefully, like it was asleep. And then he walked across the paddock.”" },
    { t: 'p', text: "He did not say anything. He kept his arm where it was." },
    { t: 'p', text: "“He doesn’t walk places. You’ve met him. He’s *under* things. And he went across that paddock in a straight line, and grown men got out of the way, and one of his own guys had to get in front of him with his hands up. Nobody hit anybody. He drove us home with both hands on the wheel and didn’t turn on the radio.” Her finger stopped. “I was sitting on a cooler. I remember I was so proud of him I couldn’t swallow. And I was scared to death. The same second. And I didn’t know you were allowed to be both. I thought you had to pick one. So I picked proud, and I’ve had the other one in a drawer for eleven years.”" },
    { t: 'p', text: "“Which one was it Monday?”" },
    { t: 'p', text: "“Both,” Piper said. “I saw the picture and I was nine. I’m telling you because I didn’t tell him.”" },
    { t: 'p', text: "He turned his head and put his mouth against her hair. It smelled of the bleach she used and of the gym. “You can have both in here,” he said. “You don’t have to pick one for me.”" },
    { t: 'p', text: "“I know. That’s why I said it.” She let her breath go. It had been the smaller of the two things she had brought up the stairs. He did not know that yet." },
    { t: 'p', text: "He had one of his own to give her, and it was not a thing he could keep until she heard it from a Zeta on a sidewalk." },
    { t: 'if', cond: "f.s6e11Date === 'see'", then: [
      { t: 'p', text: "“There’s a thing you should have from me first,” Wes said. “Reid set the dinner. He texted yesterday. Tallent. Tuesday the ninth, seven-thirty. He says he’s buying. I told him I’d check with you.”" }
    ], else: [
      { t: 'p', text: "“There’s a thing you should have from me first,” Wes said. “Reid set the dinner. He texted yesterday. Tallent. Tuesday the ninth, seven-thirty. He says he’s buying. I wrote back *got it.* I didn’t tell him yes.”" }
    ] },
    { t: 'p', text: "She did not answer at once. He felt her go still against him. It was not the stillness of the desk chair. It was the kind a person has before lifting something." },
    { t: 'p', text: "“Don’t take me,” Piper said." },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“I’m asking you not to take me to that. And I want to say why, in order, so you don’t have to guess.” She was speaking to the ceiling. Her voice had no bottom under it. He had never heard her without one. “It’s not Reid. I like Reid. He talked at me for seven minutes at your party and I’d have given him ten. I worked it out that he’s the one person at that table who wouldn’t know. And that’s not why. I couldn’t care less what he knows. That’s his.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“It’s that I’m not going to sit through three people pretending. For two hours. With a tablecloth and a wine list. And I’d be the one who’s supposed to act like she comes first.” She swallowed, and he felt it. “I told you a while ago I’d rather have the real two than a fake one. That dinner’s the fake one. For two hours. With bread.”" },
    { t: 'if', cond: "f.s6SecondChoice === 'sorry'", then: [
      { t: 'p', text: "He opened his mouth. She put her fingers flat on it without looking. “You said sorry on the steps. I’m not after another one. I’m asking for a thing.”" }
    ], else: [
      { t: 'p', text: "He opened his mouth. She put her fingers flat on it without looking. “I’m not after a sorry. I’ve got what you said on the steps. I’m asking for a thing.”" }
    ] },
    { t: 'p', text: "She took her hand away. She went on, because she had built it in order and there was one piece left, and it was the hard one." },
    { t: 'p', text: "“And I want to be fair about Monday. Both halves. You put my name in a sentence in front of the whole row, and it was a good sentence, and I’m keeping it. I told you that tonight and I meant it.” A car went by under the window. “And an hour later you went up a street. Not for that sentence. I’m not mad. I can count. You defended all of us, and you lost your mind over one.” Her voice held. It was thin, and it held. “I’d just rather not have dinner with the one.”" },
    { t: 'p', text: "She did not cry. She did not turn it into a question for him to pass. She had asked for something small, with her leg across his and her head on his shoulder, and now she lay there and let him have it." },
    { t: 'choice', id: 's6e11c11_dinner', style: 'dialogue', prompt: "*“I’d just rather not have dinner with the one.”* She is asking you not to take her.", options: [
      { tag: 'Truth', text: "“Then we’re not going. Done.”",
        fx: { flag: { s6DinnerAsk: 'done' }, log: "Wed Nov 3, night 19. Piper asked me not to take her to Reid's dinner. I said we're not going." },
        blocks: [
          { t: 'p', text: "“Then we’re not going,” Wes said. “Done.”" },
          { t: 'p', text: "She was quiet a second. “That was fast.”" },
          { t: 'p', text: "“You asked me in order. It didn’t leave a lot to argue with.”" },
          { t: 'p', text: "“I had a second draft. In case you argued.” She let out a breath that had some laugh in it, not much. “It wasn’t as good. It had the word *boundaries* in it. Jo made me take it out.”" }
        ] },
      { tag: 'Truth', text: "“You shouldn’t have had to ask. I should have seen it first.”",
        fx: { flag: { s6DinnerAsk: 'right' }, log: "Wed Nov 3, night 19. Piper asked me not to take her to Reid's dinner. I told her she shouldn't have had to ask. We're not going." },
        blocks: [
          { t: 'p', text: "“You shouldn’t have had to ask,” Wes said. “I should have seen it first. We’re not going.”" },
          { t: 'p', text: "“You see plenty,” Piper said. “You see it about four seconds after I do. I’ve timed it.” Her hand moved on his chest. “I’d rather ask. If I wait around for you to see things, I turn into a person who waits around. I’ve met her. She’s in my house. She’s got a whole floor.”" },
          { t: 'p', text: "“You asked.”" },
          { t: 'p', text: "“I asked. Mark it.”" }
        ] },
      { tag: 'Ask', text: "“We don’t go. Tell me what it would cost you if we did.”",
        fx: { flag: { s6DinnerAsk: 'cost' }, log: "Wed Nov 3, night 19. Piper asked me not to take her to Reid's dinner. I said we don't go, and I asked what it would have cost her. She told me." },
        blocks: [
          { t: 'p', text: "“We don’t go,” Wes said. “That’s settled. Tell me what it would cost you if we did.”" },
          { t: 'p', text: "She thought about it. She did him the honor of actually thinking about it." },
          { t: 'p', text: "“I’d be good at it,” Piper said. “That’s the cost. I’d be *great.* I’d do twenty minutes on the bread. Reid would love me. She’d be perfect, and I’d be funny, and you’d sit there being fair to everybody with your ears doing the thing.” She stopped. “And I’d find out I can do it. Sit at a table and be the girlfriend, for show, and get a laugh. I don’t want to know I can do that. Once you know you can, somebody always asks you to.”" },
          { t: 'p', text: "“Nobody’s asking you to.”" },
          { t: 'p', text: "“No. You just said. I heard that.”" }
        ] }
    ] },
    { t: 'p', text: "“I don’t need to know how you get out of it,” she said. “That’s yours and his. Say whatever’s true. I’m not asking you to manage it. I’m only asking you not to bring me.”" },
    { t: 'p', text: "“I won’t bring you.”" },
    { t: 'p', text: "“Okay.” It was a different one from the one in the desk chair. It was only tired, and glad to be done. She turned her face into his shoulder. “That’s all my sincere for tonight. I went over. I’m going to be overdrawn till Friday.”" },
    { t: 'set', fx: { flag: { s6PiperDinnerNo: true } } },
    { t: 'p', text: "She told him, more slowly, that the sports director had a stopwatch with a lanyard, and that she thought he slept in it. She said that Simone ought to be given a job holding things up. She began to say something about Milo, and the weather, and a cold front, and the words got farther apart." },
    { t: 'card', kind: 'time', text: "Thu Nov 4 · 1:10 AM" },
    { t: 'p', text: "She was asleep by one. Her hand had slid down and lay flat on his sternum, open, with the fingers a little spread. She slept the way she did everything, all at once." },
    { t: 'p', text: "He lay under the hand and went through it, because it would not let him do anything else." },
    { t: 'p', text: "It was the smallest thing anybody had asked of him all year. She had not asked him to stop seeing anyone. She had not asked him to choose, or to explain a Thursday, or to tell her what a street meant. She had asked not to be made to sit at a table and pretend. She had asked it with nothing on, lying against him, in the order she had built it in. And she had asked it fifty hours after a parking lot at Griffy Lake, and not quite a day after a basement on Seventh Street with one bulb." },
    { t: 'p', text: "She thought the worst of Tuesday was that he had sat at a table in a newsroom near Caroline. That was what she had said *okay* to. He had watched her set the second question down, and he had let her. He had known what he was letting her set down." },
    { t: 'p', text: "He had promised her, in her car, on the first of October, that he would not lie to her. He had kept it. He went back through the night, sentence by sentence, the way Lincoln would have, and there was not a false word of his anywhere in this room. He had said where he was. He had said who was there. He had said *yes* about a man on a porch. Every answer had been accurate, and she had built a whole fair, careful request on top of them, and trusted the ground." },
    { t: 'p', text: "That was what the promise had turned into. It had been the one decent thing he gave her. Tonight it was the thing he stood behind." },
    { t: 'p', text: "He did not wake her. He did not tell her. He did not get up and go home, either, which would at least have been a kind of statement. He stayed where she had put him, with her hand on his chest going up and down on his own breathing. On the sill the Hamilton ran beside the red can. He was awake for a long time." }
  ],
  next: 'rigged'
});
