// S6E06 student_section — "Second Place" — COLD OPEN. Group C. sc 1, target ~2,200. Heat 0.
// Sat Oct 2, 2010, 3:10–7:05 PM. Memorial Stadium, the student section; the lot after.
// Michigan 42, Indiana 35 (V). Denard Robinson: a 72-yard TD run in the first quarter; 21-21 at the half; the last TD with "under twenty seconds" left.
// Chappell 480 (school record): the number given ONCE, by Lincoln, after the game. Teo: "That's not a quarterback. That's a weather event."
// Sully COINS the title line: "Second place in a two-horse race." (not repeated this episode).
// m1 s6e06m1_teddy -> s6e6Teddy (legal|should|dad); m2 s6e06m2_hannah -> s6e6HannahGame (obey|answer); c1 s6e06c1_gameline -> s6GameLine (arm|him|honest).
// Ends on Piper's "8:30. the front." text (hand-off to under_caution). Teddy's Sunday ruling ("He's legal. I looked.") is B's; m1 replies do not pre-empt it.
// NEVER: attendance; weather numbers; Wes and Caroline exchanging a look; Reid's joy played as foolish; Piper mentioned to anyone on the row; "Shoelace".
PART('student_section', {
  title: "Second Place",
  location: "Bloomington · Memorial Stadium, the student section",
  time: 'Sat Oct 2, 2010 · 3:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had come in from Sig Theta Rho at twenty past three that morning, by the back stair, with his shoes in his hand. He had slept three hours and then lain awake for one, and now it was ten past three in the afternoon and he was standing on aluminum, forty rows up, in a crimson T-shirt that had been washed so many times it had gone the color of a brick." },
    { t: 'p', text: "Twelve hours ago, on Eighth Street, he had told a girl the truth before she could ask for it. There was somebody. He could not be with her. It was not going away. He had expected that the day after would look different. It did not. The sky was the same hard blue as every football Saturday since September, the band was doing the same thing to the same song, and the bratwurst smell came up from the concourse exactly as it had a week ago. He noticed that nothing had changed color, and he did not trust it. In his experience the things that did not show were the ones that were still coming." },
    { t: 'p', text: "Sully had the aisle seat, which he took for the knee. He had his Sox cap on backward and a bag of kettle corn the size of a pillowcase between his feet, and he was explaining to Teo why Michigan’s band was a cult. Teo was in the red Rose jersey, over a long-sleeved shirt, as if the jersey were a uniform and the rest of him had only come along. Beyond Teo were Isaiah and Simone, side by side, as they had been at every game since August. They came as a unit. Simone had a stadium cushion she had brought from home and a bottle of water with a strip of masking tape down it, marked off in hours in Isaiah’s square capitals." },
    { t: 'p', text: "Two rows down, Lincoln Zhou sat with a clipboard on his knees. On it was a scorecard he had drawn himself on graph paper the night before, in pen, with a ruler, because he had not been able to find one that he trusted. There were columns for down, distance, yard line and outcome, and a narrow column at the far right headed *REMARKS*. The pledge pin was on his collar. It was the first football game he had attended as a pledge of anything, and he was attending it as he did everything, with a pencil and a sharpened spare. Owen Renner sat beside him in a crimson sweatshirt that still had the fold lines in it, and he kept looking at the clipboard as though he would be tested on it." },
    { t: 'card', kind: 'time', text: "First quarter" },
    { t: 'p', text: "Michigan’s quarterback was a sophomore with dreadlocks out the back of his helmet and his shoelaces untied. Wes had read about him all week. He had not believed it. Then, in the first quarter, the kid took a snap from the shotgun, looked at nothing in particular, and ran. Somebody got a hand on him at the line and somebody else got a hand on him at the thirty, and then nobody did. He went seventy-two yards. He did not seem to be running hard. He seemed to be running at the speed he had chosen, which was faster than everyone else’s, and when he crossed the goal line he slowed down as a man slows down to get on a bus." },
    { t: 'p', text: "Nobody in the section sat down for a long time. There was nothing to stand up for. It was only that sitting down felt like agreeing to it." },
    { t: 'p', text: "“That’s not a quarterback,” Teo said finally. “That’s a weather event.”" },
    { t: 'p', text: "Isaiah had not stood. He sat first now, at everything, and he had been sitting when the kid took the snap. He watched the replay on the board with his elbows on his knees and his hands together. It was how he watched film. His lips moved once. Wes knew he was counting the steps it had taken the kid to get to full speed, and that he did not like the number." },
    { t: 'p', text: "“He doesn’t plant,” Isaiah said. “Look at him. He never once plants. He just decides.”" },
    { t: 'p', text: "“Can you guard that?” Simone asked him." },
    { t: 'p', text: "“Nobody can guard that. You hope he gets bored.”" },
    { t: 'p', text: "But Indiana did not get beaten. That was the strange part. Chappell kept throwing. He threw it short and he threw it long and he threw it into places Wes would not have thrown it from the stands. Indiana scored, and Michigan scored, and Indiana scored again. The section kept getting up and sitting down like a congregation. By the half it was twenty-one to twenty-one, and Lincoln had filled one side of the graph paper and turned it over, and Sully had eaten a third of the kettle corn out of nerves." },
    { t: 'p', text: "Across the bowl, in the Greek blocks, he found her without looking for her. He always could. She was in the camel coat, open, with a crimson scarf, sitting very straight between Reid and Kasia. Reid was on his feet for every Indiana first down with both arms in the air, as if signaling a touchdown each time, and each time he sat back down he said something to her, and she answered him, and he laughed. She did not look across the stadium. Wes knew that she knew exactly where he was, to the row, the same way he knew where she was. Neither of them had to look to check. It was a thing that they had, and it took up no time at all. He looked back at the field." },
    { t: 'card', kind: 'time', text: "Third quarter" },
    { t: 'p', text: "In the third quarter the phone went against his leg. It was his mother’s number, but it was not his mother." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Michigan QB = illegal? —T.", time: 'Sat 5:02 PM' }
    ] },
    { t: 'choice', id: 's6e06m1_teddy', style: 'phone', app: 'sms', thread: 'mom', time: 'Sat 5:03 PM', prompt: "Teddy, from your mother’s phone, with a ruling pending.", options: [
      { tag: 'Legal', text: "*legal. i checked the whole time.*", sms: "legal. i checked the whole time.",
        fx: { flag: { s6e6Teddy: 'legal' }, log: "Sat Oct 2, the stadium. Teddy asked whether Michigan's quarterback was illegal. I said he was legal." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'mom', text: "Noted. I will be doing my own research. —T.", time: 'Sat 5:05 PM' }
          ] }
        ] },
      { tag: 'Should be', text: "*should be.*", sms: "should be.",
        fx: { flag: { s6e6Teddy: 'should' }, log: "Sat Oct 2, the stadium. Teddy asked whether Michigan's quarterback was illegal. I said he should be." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'mom', text: "Should be is not a rule. I will be doing my own research. —T.", time: 'Sat 5:05 PM' }
          ] }
        ] },
      { tag: 'Ask Dad', text: "*ask dad.*", sms: "ask dad.",
        fx: { flag: { s6e6Teddy: 'dad' }, log: "Sat Oct 2, the stadium. Teddy asked whether Michigan's quarterback was illegal. I told him to ask Dad." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'mom', text: "Dad is watching it. He said Hm. That is not a ruling. I will be doing my own research. —T.", time: 'Sat 5:06 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He put the phone away. In Carmel, at the kitchen table, there would be a sheet of paper with a fresh column on it by suppertime." },
    { t: 'p', text: "Chappell would not stop. Every time Michigan scored, Indiana went down the field and answered, and the answers got longer. The receivers were catching balls they had no business catching. The line was holding a little longer than it had held all year. The section, which had come in prepared to lose by twenty, found itself in the unfamiliar position of hoping, and it did not know what to do with its hands." },
    { t: 'p', text: "At the end of the third quarter Lincoln turned around on the bench below. He had the clipboard against his chest like a hymnal." },
    { t: 'p', text: "“He is going to set a record and lose,” he said to Wes. “I want it noted that I said so before it was true.”" },
    { t: 'p', text: "“It’s noted.”" },
    { t: 'p', text: "“I have noted it myself,” Lincoln said, “in the remarks. But I find that a thing is more true when a second person is holding it.” He turned back around. Owen leaned over to read what he had written and Lincoln tilted the clipboard toward him, which Wes had never once seen him do for anybody." },
    { t: 'card', kind: 'time', text: "Fourth quarter" },
    { t: 'p', text: "It went the way Lincoln said it would. It took the whole fourth quarter to get there." },
    { t: 'p', text: "With a little over a minute left the score was thirty-five to thirty-five, and the section was on its feet with nothing left to give. Michigan had the ball. The kid dropped back and threw, which he had not seemed interested in doing all day, and the ball went down the sideline in front of the Michigan bench and came down in somebody’s hands, and suddenly they were close. The clock was running. Nobody in the student section was saying anything any more. It was all one sound, low, without words in it, the sound that comes up from a crowd when it can see what is about to happen and is not allowed to stop it." },
    { t: 'p', text: "Then the kid took the snap at the four and walked in. He did not run. There was nobody there. There were under twenty seconds on the clock, and then there was the extra point, and then there was the board: forty-two to thirty-five." },
    { t: 'p', text: "The section did the thing a home crowd does when it has been beaten by something it enjoyed watching. It did not boo. A few people clapped, honestly, the way you clap at the end of a fireworks show that was not yours. Most of them stood where they were with their arms crossed, looking at the field, as if it might reconsider. Somebody near the top shouted *Next year*, out of habit, and nobody took it up." },
    { t: 'p', text: "Sully stood up last, because of the knee. He folded the kettle corn bag over twice and tucked it under his arm, and looked at the board, and then at the visitors’ section in the far corner, which was blue and yellow and jumping." },
    { t: 'p', text: "“Second place,” he said, “in a two-horse race.”" },
    { t: 'p', text: "Teo laughed out loud. Even Isaiah smiled, at the field, briefly. It was the right size for the day. Nobody said anything after it, because there was nothing to add, and they started down the aisle." },
    { t: 'p', text: "Lincoln waited for them at the bottom of the steps with the clipboard. He had totaled a column in the last half minute, while everyone else was watching the kick." },
    { t: 'p', text: "“Four hundred and eighty,” he said. “Passing. It is a school record. A man in the row behind us had the radio broadcast in one ear all afternoon. He confirmed it, and then he asked me to stop asking him things.” He showed them the figure, underlined twice. “He threw for four hundred and eighty yards, and it was not enough, because a sophomore decided to go for a walk. I have written that down also. I am not sure yet which column it goes in.”" },
    { t: 'p', text: "“Remarks,” Owen said." },
    { t: 'p', text: "“Remarks,” Lincoln agreed, and wrote it there." },
    { t: 'p', text: "Wes looked back once from the tunnel. Across the bowl the Greek blocks were emptying in the same slow way as theirs. Reid was standing with his arms around two people and talking, and he did not seem to be sorry about anything. The camel coat was not where it had been. He did not look for it any further." },
    { t: 'card', kind: 'time', text: "6:40 PM · the lot north of the stadium" },
    { t: 'p', text: "They went out through the north lot with everybody else, slowly, in a crowd that was not angry and not much of anything. People were folding chairs. Somebody had a radio on a tailgate turned up to the postgame, where a man was saying that Indiana had nothing to hang its head about, in the tone of a man who had said it many times. Isaiah and Simone peeled off toward the bus stop, with Isaiah walking a half step slower than he could have and Simone matching it without looking. Monday was the recheck. Nobody mentioned it. Sully put his hand on Isaiah’s shoulder for one second as they split, and took it away, and that was everybody’s mention." },
    { t: 'p', text: "Wes had the phone out before they were through the gate." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "how was the game. dont answer. i saw.", time: 'Sat 6:44 PM' }
    ] },
    { t: 'choice', id: 's6e06m2_hannah', style: 'phone', app: 'sms', thread: 'hannah', time: 'Sat 6:45 PM', prompt: "She told you not to answer.", options: [
      { tag: 'Obey', text: "Don’t answer.", noSend: true,
        fx: { flag: { s6e6HannahGame: 'obey' }, log: "Sat Oct 2, after the game. Hannah texted how was the game, don't answer, I saw. I didn't answer." },
        blocks: [
          { t: 'p', text: "He did as he was told. He put the phone back in his pocket with the text unanswered and felt, oddly, that he had replied. She had known for years when he had nothing to say, and she had decided to save him the trouble of typing it." }
        ] },
      { tag: 'Answer anyway', text: "*like watching a crash you paid good money to see. great seats.*", sms: "like watching a crash you paid good money to see. great seats.",
        fx: { flag: { s6e6HannahGame: 'answer' }, log: "Sat Oct 2, after the game. Hannah told me not to answer about the game. I answered anyway." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "i said dont answer. you never could.", time: 'Sat 6:49 PM' }
          ] },
          { t: 'p', text: "He laughed out loud in the middle of the lot, and a man in a Michigan hat looked at him as if he had been laughing at Indiana." }
        ] }
    ] },
    { t: 'p', text: "The next one came before he had the phone back in his pocket. It was from somewhere above him. Piper had spent the afternoon on the press level, at the end of the row where the student station put its people, spotting for the broadcast: the numbers, the names, who had made the tackle, a pair of binoculars and a laminated chart. He looked up at the press box without meaning to. It was all glass and he could not see in." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "one sentence, lambda. the game.", time: 'Sat 6:52 PM' }
    ] },
    { t: 'choice', id: 's6e06c1_gameline', style: 'phone', app: 'sms', thread: 'Doug', time: 'Sat 6:54 PM', prompt: "One sentence. She has been watching it from the glass all afternoon, and she wants yours.", options: [
      { tag: 'The arm', text: "*chappell threw for 480 and it bought us second.*", sms: "chappell threw for 480 and it bought us second.",
        fx: { flag: { s6GameLine: 'arm' }, log: "Sat Oct 2, after the game. Piper asked for the game in one sentence. I said Chappell threw for 480 and it bought us second." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "accurate. depressing. the booth read the record out like a eulogy.", time: 'Sat 6:56 PM' }
          ] }
        ] },
      { tag: 'Him', text: "*we had the ball last twice and he had it last once.*", sms: "we had the ball last twice and he had it last once.",
        fx: { flag: { s6GameLine: 'him' }, log: "Sat Oct 2, after the game. Piper asked for the game in one sentence. I said we had the ball last twice and he had it last once." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "that's a whole race in one line. you'd last a season in the booth.", time: 'Sat 6:56 PM' }
          ] }
        ] },
      { tag: 'Honest', text: "*i watched a guy do that and was glad i got to see it.*", sms: "i watched a guy do that and was glad i got to see it.",
        fx: { flag: { s6GameLine: 'honest' }, log: "Sat Oct 2, after the game. Piper asked for the game in one sentence. I said I watched a guy do that and was glad I got to see it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "same. don't tell the booth. they think we're in mourning.", time: 'Sat 6:56 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He was at the curb on Seventeenth Street, waiting for the light with two hundred other people, when the next one came." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "copy. i'm coming by yours at 8:30. the front. don't make it a thing.", time: 'Sat 6:58 PM' }
    ] },
    { t: 'p', text: "The light changed. Everybody went. He stood there with the phone and let them go around him, a second longer than he needed to." },
    { t: 'p', text: "She had never once come in his front door. All through September she had come up the back stair of that house after dark, and gone down it before light, and she had liked it that way. She had said so in the car last night, on Eighth Street, in so many words: that he had never walked her in his front door, and that it was the right amount, and not to fix it. He had not fixed it." },
    { t: 'p', text: "The front. She was changing one thing, on purpose, and telling him in advance which thing it was, the way somebody on the radio tells you the frequency before they change it. He read it again. *Don’t make it a thing.* He understood that it was already a thing, and that she knew it, and that she was asking him to let her carry it in by herself." },
    { t: 'p', text: "The light went red again. He crossed against it, with his hands in his pockets, toward the house." }
  ],
  next: 'under_caution'
});
