PART('reveal', {
  title: "$1,520,418.21",
  location: "The HPER gym · a folding table by the east doors",
  time: 'Sun Nov 15, 2009 · 7:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Hour thirty-six. The Riley families were back, up on the stage in rows, with their coats on. The gym smelled like two thousand people and oranges. The rule was still the rule, and for the last ten minutes nobody needed it. Nobody could have sat down. Their knees had stopped taking requests on Saturday." },
    { t: 'p', text: "Mia had found him. She did not discuss it. She put her left hand up into his left, the way you take hold of a railing, and faced the stage. She had the hat with ears on. Her mother stood two steps back with the coat." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "It was a very small hand. He held it carefully. Nothing was wrong with either of his, and he had been carrying them since Saturday like something he had borrowed and might be asked about." },
      { t: 'p', text: "She kept an inventory of his hands. She had started it on Friday. Now she turned the left one over, in both of hers, and looked at the wrist." },
      { t: 'p', text: "“Where’s your clock?”" },
      { t: 'p', text: "On Friday she had asked about the other hand, and he had told her a car door. He had been telling people a car door since he was seventeen." }
    ], else: [
      { t: 'p', text: "It was a very small hand. He held it in the one that worked. He kept the other one up against his chest, taped, where it could not get near her." },
      { t: 'p', text: "She had been looking at the tape since four o’clock yesterday. She had not asked. She had put a juice box in his good hand and let it go at that. Now she turned her head and looked at the tape straight on, as she had looked at the knuckle on Friday." },
      { t: 'p', text: "“What happened to that one *now?*”" },
      { t: 'p', text: "On Friday he had told her a car door. He had been telling people a car door since he was seventeen." }
    ] },
    { t: 'choice', id: 'e9m6_mia', style: 'dialogue', prompt: "{{f['incident.tier'] === 'A' ? '“Where’s your clock?”' : '“What happened to that one NOW?”'}}", options: [
      { tag: 'True', text: "“I hit somebody.”", cond: "f['incident.tier'] !== 'A'",
        fx: { flag: { mia: 'true' }, log: "Hour thirty-six. $1,520,418.21. You left this in a car." },
        blocks: [
          { t: 'p', text: "“I hit somebody.”" },
          { t: 'p', text: "“On purpose?”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“Did he say sorry?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Did *you?*”" },
          { t: 'p', text: "“…Not yet.”" },
          { t: 'p', text: "She thought about it. Her hand stayed where it was." },
          { t: 'p', text: "“You should. You have to mean it though. They can tell.”" },
          { t: 'p', text: "She went back to the stage with her eyes. He had got it down to three words for her, and it had not come out any smaller." }
        ] },
      { tag: 'True, smaller', text: "“I hurt it being stupid.”", cond: "f['incident.tier'] !== 'A'",
        fx: { flag: { mia: 'small' }, log: "Hour thirty-six. $1,520,418.21. You left this in a car." },
        blocks: [
          { t: 'p', text: "“I hurt it being stupid.”" },
          { t: 'p', text: "“Like a wall? My brother hit a wall.”" },
          { t: 'p', text: "“Like a wall.”" },
          { t: 'p', text: "“Walls don’t say sorry.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“That’s why it’s stupid.”" },
          { t: 'p', text: "She had it settled. What he had hit had a mother, and was breathing through gauze across town. He let her keep the wall." }
        ] },
      { tag: 'The old story', text: "“A car door. Again.”", cond: "f['incident.tier'] !== 'A'",
        fx: { stat: { 'wes.want': -1 }, flag: { mia: 'door' }, log: "Hour thirty-six. $1,520,418.21. You left this in a car." },
        blocks: [
          { t: 'p', text: "“A car door. Again.”" },
          { t: 'p', text: "She looked at him for a long time. She was seven, and she had been lied to by experts, in kind voices, with stickers afterward." },
          { t: 'p', text: "“That’s the same thing you said last time.”" },
          { t: 'p', text: "She kept hold of his hand anyway. That was worse." }
        ] },
      { tag: 'True', text: "“I took it off.”", cond: "f['incident.tier'] === 'A'",
        fx: { flag: { mia: 'true' }, log: "Hour thirty-six. $1,520,418.21. You left this in a car." },
        blocks: [
          { t: 'p', text: "“I took it off.”" },
          { t: 'p', text: "“How come?”" },
          { t: 'p', text: "“I was about to do something bad.”" },
          { t: 'p', text: "“Did you?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Then put it back on.”" },
          { t: 'p', text: "“I don’t have it. A friend has it.”" },
          { t: 'p', text: "“Then *get* it,” Mia said. She went back to the stage with her eyes. She had dealt with it. It had taken her four questions." }
        ] },
      { tag: 'True, smaller', text: "“A friend’s holding it for me.”", cond: "f['incident.tier'] === 'A'",
        fx: { flag: { mia: 'small' }, log: "Hour thirty-six. $1,520,418.21. You left this in a car." },
        blocks: [
          { t: 'p', text: "“A friend’s holding it for me.”" },
          { t: 'p', text: "“Do they know it’s yours?”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“Then it’s not lost. It’s just somewhere.”" },
          { t: 'p', text: "“It’s just somewhere.”" },
          { t: 'p', text: "She gave him his wrist back, the right way up." }
        ] },
      { tag: 'The old story', text: "“I lost it.”", cond: "f['incident.tier'] === 'A'",
        fx: { stat: { 'wes.want': -1 }, flag: { mia: 'door' }, log: "Hour thirty-six. $1,520,418.21. You left this in a car." },
        blocks: [
          { t: 'p', text: "“I lost it.”" },
          { t: 'p', text: "She looked at him for a long time. She was seven, and she had been lied to by experts, in kind voices, with stickers afterward." },
          { t: 'p', text: "“No you didn’t. You keep looking where it goes.”" },
          { t: 'p', text: "She kept hold of his hand anyway. That was worse." }
        ] }
    ] },
    { t: 'p', text: "A boy with no voice left walked to the microphone and did not use it. He put both arms up. The music stopped in the middle of a word." },
    { t: 'p', text: "It was the first quiet in a day and a half. Two thousand people, and the hum of the lights. Somebody’s sneaker. On the stage a small child asked a question at full volume and was hushed." },
    { t: 'if', cond: "f['incident.tier'] !== 'A'", then: [
      { t: 'p', text: "He had been glad of the noise. In the quiet there was room for a man with a notebook, who had not come yet, and would." }
    ] },
    { t: 'p', text: "Students came out from the side one at a time. Each of them held a white card flat against the chest, face in. They made a line across the front of the stage. Down on the floor somebody began to count them, under his breath, and then everybody was. Nobody led it." },
    { t: 'p', text: "The cards turned from the left, one at a time." },
    { t: 'beat', text: "**$ 1 , 5 2 0 , 4 1 8 . 2 1**" },
    { t: 'p', text: "What came up was not a cheer at first. It was lower than that. It came out of two thousand chests at once, like air out of a held breath. Then it was a cheer." },
    { t: 'p', text: "Mia was screaming a number she could not read yet. On the stage a father had his face in a mother’s hair. Isaiah had stood up out of his chair without permission, and Hannah let him." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "Wes had a seven-year-old’s hand in his left. He beat the right one flat on his chest, with everybody. Nothing was wrong with it. Thirty-one hours ago he had stood in a doorway and felt it go for a buckle. It clapped like anybody’s." }
    ], else: [
      { t: 'p', text: "Wes had a seven-year-old’s hand in his good one. He had the other against his chest, taped, split across the knuckle. He could not clap. He was the only person in the building who could not, and he knew the reason, and where the reason was lying this morning." }
    ] },
    { t: 'p', text: "Then the speakers came back. It was Journey. It was always Journey." },
    { t: 'p', text: "Dani was ten feet off. The glitter on her cheekbone had gone gray, and there was a ring of salt in the bandana. She had no voice left at all. She turned around in the noise to find him, and found him. She was laughing and crying at once, like everybody. She started over." },
    { t: 'p', text: "The floor was already moving toward the east doors, and it took him with it. By the doors stood a folding table where dancers handed in their wristbands and lanyards. The line went past it. He was in the line. Mia came along on the end of his arm." },
    { t: 'p', text: "Behind the table, pressed into service because she had been standing near it, was a girl in pearls and a white shirt, with a clipboard. Her left cuff was rolled twice. A set of car keys lay by her hand. She had slept eleven minutes since Thursday. He was the only person in the gym who had the figure." },
    { t: 'p', text: "Kasia stood against the wall by the doors, with a duffel at her feet and nothing whatever on her face. The word had gone around the floor at half past six. Kokomo. In her sleep. Out at the curb a silver Saab had its hazards going." },
    { t: 'p', text: "When he came level with the table she did not look up at once. She finished a tally mark. Then she looked up." },
    { t: 'p', text: "It was the building voice. Thirty people could hear it, and were meant to." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“You left this in a car.”" },
    { t: 'p', text: "She set his grandfather’s watch on the table between them, on top of a heap of surrendered wristbands. The strap lay flat. The face was up. It was running. It had the right time." },
    { t: 'p', text: "Somebody had wound it." },
    { t: 'p', text: "She did not hand it to him. She put it down and took her hand away, and only then did his come. At no point were both their hands on it." },
    { t: 'set', fx: { flag: { watchReturned: true, daniSawWatch: true } } },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "Mia had let go, to see over the edge of the table. He picked the watch up. He could have buckled it. He had taken it off with his own hand, on a staircase, and he did not know yet what he was allowed to do about that. He put it in his pocket." }
    ], else: [
      { t: 'p', text: "Mia had let go, to see over the edge of the table. He picked the watch up left-handed. He could not do the buckle. He put it in his pocket." }
    ] },
    { t: 'p', text: "“Thank you.”" },
    { t: 'p', text: "“It’s a watch.”" },
    { t: 'p', text: "“It was a ride.”" },
    { t: 'p', text: "“It was that as well.” She made a mark on the clipboard. It may have been for the wristband he had not handed in." },
    { t: 'p', text: "He said the next thing lower. There was a girl at the wall." },
    { t: 'p', text: "“Kokomo.”" },
    { t: 'p', text: "“Kokomo.”" },
    { t: 'p', text: "“Drive—”" },
    { t: 'p', text: "He stopped. He knew the word that came next. He did not say it." },
    { t: 'if', cond: "f.daniTold9 === 'fight'", then: [
      { t: 'p', text: "He had borrowed it once already, yesterday, in a stairwell, to get past a question. He did not borrow it twice." }
    ] },
    { t: 'p', text: "“…Drive.”" },
    { t: 'p', text: "“That is the intention, Kincaid.”" },
    { t: 'p', text: "She took the keys. She went to Kasia and put a hand under the strap of the duffel, not on the girl, and lifted. They went out through the east doors. A moment later the hazards stopped." },
    { t: 'p', text: "Dani had stopped ten feet away. It was where she had been when the voice said *Kincaid.* She had heard six words. She had seen where a watch was set down, and how carefully two people did not touch it at the same time." },
    { t: 'if', cond: "f.daniTold9 === 'fight'", then: [
      { t: 'p', text: "Yesterday at dawn she had asked him where it was. He had said it was safe. Now she had been told where safe was, in a voice for the whole building." }
    ] },
    { t: 'p', text: "She nodded. Once." },
    { t: 'p', text: "It was small, and it was not to him. He was looking at the doors. He got it at the edge of his eye. It was to the table, or to the watch." },
    { t: 'if', cond: "f.daniTold9 === 'fight'", then: [
      { t: 'set', fx: { stat: { 'dani.trust': -3 } } },
      { t: 'p', text: "After it there was a second movement, smaller, at the hinge of her jaw." }
    ] },
    { t: 'p', text: "Then her face came all the way back. She crossed the ten feet and got in under his left arm, and said into his shirt, with what was left of her voice:" },
    { t: 'p', text: "“One million *five.* For the kids, Carmel. We did that. I’m gonna sleep till Thursday.”" },
    { t: 'if', cond: "f.daniTold9 === 'fight'", then: [
      { t: 'p', text: "She meant every word of it. Her hand lay flat on his ribs. It did not go near the pocket." }
    ], else: [
      { t: 'p', text: "She meant every word of it. She put two fingers into the pocket where the watch was, and felt that it was there, and took them out again." }
    ] },
    { t: 'p', text: "Then Juice was bellowing for her from the middle of the floor. Somebody’s mother had a camera, and they needed a short one for the front. She went backward, pointing at him. “*Thursday,*” she said, with no sound in it at all." },
    { t: 'p', text: "Mia had his left hand again. She pulled on it from waist height." },
    { t: 'p', text: "“Who was *that?* With the necklace.”" },
    { t: 'p', text: "“A girl from my accounting class.”" },
    { t: 'p', text: "Mia considered this." },
    { t: 'p', text: "“She fixed your watch.”" },
    { t: 'p', text: "“…Yeah.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She had seven years’ experience of people who said *okay,* and she used his." },
    { t: 'p', text: "In his pocket the watch ran on, at the right time. His wrist was bare." }
  ],
  next: 'tag_card'
});
