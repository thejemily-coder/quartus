// S6E05 open_door — "Willkie" — Group D. sc 3. FULL and explicit per REV-6 (S6E05-16): Lacey's register is tender, a little awkward, kind, hers.
// Sat Sep 25, 2010, 10:30 PM to Sun ~1:45 AM. The Lambda Nu post-game party (open door), then Willkie (REV-1 / S6E05-11: as profiled; atypical for a freshman, and she says so).
// Lacey Pfaff, 18 (b. May 17, 1992; stated at the door). Rushville. Teaching government. Jared (three years, Purdue, a text on Labor Day: "u deserve better").
// m3 s6e05m3_hostage (laugh | dad) -> s6e5Hostage. m4 s6e05m4_jared (ask | listen | almost) -> s6e5Jared. s6Lacey true.
// KNOWLEDGE FIXES vs the sheet: Colin is in Madison; Wes is risk manager (Colin's binder); Dell has the clicker; Tanner is a Zeta, not here.
//   Jim is an orthopedic surgeon, so the *dad* option reads "It's my dad's idea." (not "my dad's major"). Lacey is 18 and drinks a Sprite
//   (no wristband by the binder), so she is sober; Wes had two beers at the tailgate before the game, nothing since.
//   Per the APPROVED PROFILE (DECISIONS: "as profiled"), Lacey saw nothing at the tailgate and has not heard "Whitlock's dog"; she learns Monday.
// Caroline is at the Zetas' post-game with Reid; Piper is on a WIUX remote. No doorway; nobody he arranged to see. *where i am: willkie.* / *Noted.*
// NEVER: drunk; anyone told; Lacey naive or a punchline; Wes saying Caroline's name or "somebody"; his hand in her hair as a motif; the two words of Tuesday's line.
PART('open_door', {
  title: "Willkie",
  location: "Lambda Nu · the post-game party; then Willkie",
  time: 'Sat Sep 25, 2010 · 10:30 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "By half past ten the front door of Lambda Nu was propped open with a brick, and the house was three and oh. Dell Fairbanks stood inside it with the clicker. Drew had the music, the little remote in his shirt pocket, and he played it as presidents play music: loud enough to be a party, and not so loud that a neighbor would call it one." },
    { t: 'p', text: "Wes had the binder, on the hall table under the stairs with the green *GAME DAYS* tab sticking out of it, and a coffee can of wristbands, and a roll of masking tape for the count. He had had two beers at the tailgate, before a parking lot had happened. Since then he had had water and Coke. The office did not drink on its own nights. Colin had written that in green ink, and underlined *own*." },
    { t: 'p', text: "Rhett went by with a tray of cups and told the hall, as if reading the weather off a card, “The row’s up the hill tonight. A barn somebody’s father owns. We have the freshmen and the people who like us.” He looked at Wes for one step. “It is a better list.”" },
    { t: 'p', text: "So there was no Kasia on the porch, and no Bernie, and Wes did not look for the third person. He had been told at a tent at six o’clock, by the back of her head, where she would be tonight." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "MARK it: you owe me a recap. i hear things, lambda.", time: 'Sat 9:50 PM' }
    ] },
    { t: 'p', text: "She was in Ellettsville tonight on a WIUX remote, at a folding table on top of somebody’s high school bleachers. *I hear things* meant what it meant. He read it twice and put the phone away. He did not answer it that night, or the next day. Whichever things she had heard, she would bring them to him herself, out loud; she always did." },
    { t: 'p', text: "At ten to eleven five girls came up the walk in borrowed crimson: a floor that had decided something together in a bathroom. They had painted their cheeks from one tube of something red, and it had run out on the fifth girl, who had a stripe on one side only and wore it well. She had her license out before he asked, and held it up beside her face, as if the house might want to compare them." },
    { t: 'p', text: "“Ninety-two,” she said. “May. I’m legal for everything but the beer.”" },
    { t: 'p', text: "PFAFF, LACEY ANN. A Rushville address. Born the seventeenth of May, 1992: eighteen, and four months. He gave it back, and gave her no wristband." },
    { t: 'p', text: "“Pop’s in the kitchen. There’s a Sprite with nobody’s name on it.”" },
    { t: 'p', text: "“That’s the nicest thing anybody’s said to me in Bloomington.” She looked at the masking tape and its column of numbers. “You count the people. Okay. I didn’t know frat houses were responsible.”" },
    { t: 'p', text: "“Only this one. Only tonight.”" },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "At twenty to twelve his shift was over by the binder, and Drew took the door. Wes went to the kitchen for a Coke he did not want. She was sitting on the counter by the sink with the Sprite, swinging one foot. Her floor was in the front room, dancing to a song that was mostly a man saying *Indiana*." },
    { t: 'p', text: "“You’re the door,” she said. “What are you when you’re not the door? I mean what do you study. I ask everybody. I’m collecting.”" },
    { t: 'p', text: "“Accounting.”" },
    { t: 'p', text: "She looked at him over the can. She had a broad, freckled, sensible face, brown hair pulled straight back so that nothing could get in the way of it, and gray eyes that were taking notes." },
    { t: 'p', text: "“You said that like a hostage.”" },
    { t: 'choice', id: 's6e05m3_hostage', style: 'dialogue', prompt: "“You said that like a hostage.” A freshman on the kitchen counter, with a Sprite, has heard something in one word.", options: [
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { s6e5Hostage: 'laugh' }, log: "Sat Sep 25, the party after Akron. A freshman asked my major and said I said it like a hostage. I laughed." },
        blocks: [
          { t: 'p', text: "He laughed. It came out of him before he could stop it, a real one, and it surprised him, because nothing had all day." },
          { t: 'p', text: "“That’s not a denial,” Lacey said. “If you’re being held, blink twice. I’ve got four girls in the front room and one of them did a year of karate.”" }
        ] },
      { tag: 'Rent', text: "“It’s my dad’s idea. I’m renting it.”",
        fx: { flag: { s6e5Hostage: 'dad' }, log: "Sat Sep 25, the party after Akron. A freshman said I said my major like a hostage. I told her it was my dad's idea and I was renting it." },
        blocks: [
          { t: 'p', text: "“It’s my dad’s idea,” he said. “I’m renting it.”" },
          { t: 'p', text: "“Renting.” She considered it. “My grandpa rented the same farm for thirty-one years. He said the trick is you never once call it yours out loud, and then one day the man dies and it is.” She drank some Sprite. “That’s not advice. I don’t know what that is.”" }
        ] }
    ] },
    { t: 'p', text: "She told him what she was going to be, since he had not asked. She was going to teach government at the high school in Rushville she had graduated from in May, in the room with the radiator that knocked, as soon as Mr. Haflich retired. She had the first week already. It began with a town council meeting, not the Constitution, because nobody in Rush County had been to the Constitution, and everybody had an uncle who had been thrown out of a town council meeting." },
    { t: 'p', text: "“Three days ago I bought a legal pad,” she said, “because the T.A. in my poli sci section had one and looked like he knew things. That’s where I am. I’m at legal pads.” She held up the can. “And I live in Willkie. I know. Freshmen don’t, mostly. It’s older kids, and they look at you in the elevator like you came on a field trip. I wrote housing a letter. One page. I cited a source. Our one famous man lost to Roosevelt, and they named a dorm after him, and now I live in it. That’s Rushville. You can be famous for losing.”" },
    { t: 'p', text: "“Sixth ballot,” Wes said. “In Philadelphia. Nobody thought he’d get it on the first.”" },
    { t: 'p', text: "She stopped swinging her foot." },
    { t: 'p', text: "“Nobody,” she said, “has ever known that. I have been explaining Wendell Willkie to people since I was nine. I had a hand gesture.” She looked at him differently: more carefully, like someone who has found a footnote where she had not expected the book to have any. “Accounting.”" },
    { t: 'p', text: "“Accounting.”" },
    { t: 'p', text: "There was a History major on file in Bryan Hall with his name on it, and had been since February. It was the one true thing about himself he could have handed her in that kitchen, and it would have cost him nothing. He drank the Coke." },
    { t: 'p', text: "They talked for most of an hour. Twice she said “Okay, you go,” and both times he asked her something instead, and she noticed and let it pass. Her roommate was a girl from Carmel named Kenna, home for a birthday at a country club, who had taken the good mirror. He said Carmel was nice. He did not say anything else about Carmel." },
    { t: 'p', text: "At half past twelve she put the empty can in the recycling, which nobody else had done all night, and came and stood in front of him with her hands in her back pockets. She was clear-eyed. She had been clear-eyed all night. She looked up at him like someone about to read out a sentence she had written in advance." },
    { t: 'p', text: "“Here’s what it is,” she said. “I’m having one night that’s mine. You can be in it if you want.”" },
    { t: 'p', text: "It was the plainest thing anybody had said to him in a month, and none of it was for anybody else. Nobody from the row was in the house. There was nothing to arrange, and he found he had not even started to." },
    { t: 'p', text: "“Yes,” he said. He said it to her." },
    { t: 'p', text: "“Okay.” She let her breath out, as if a bus she had run for had stopped. “Good. I have to tell the girls. We have a rule.”" },
    { t: 'p', text: "She told the girls: one sentence, four faces turned toward the hall, a thumbs-up. He wrote the last count on the tape, *186*, and put the binder on its shelf, and told Drew he was gone. Drew looked at him, and at the side door, and nodded as presidents nod. They went out the side door at ten to one. Nobody he knew was watching. He had not asked anybody to." },
    { t: 'card', kind: 'time', text: "12:55 AM" },
    { t: 'p', text: "Willkie was a walk, and they walked it. The night had gone cool after the warm day. About halfway, under a streetlight, she told him about Jared, as if it were a thing she had decided to get through before they arrived. Three years, since sophomore fall. Purdue now, engineering, a good kid from a good family, a promise ring from the mall in Richmond. On Labor Day, while she folded laundry on the floor of her room, he had texted her." },
    { t: 'p', text: "“He said ‘u deserve better.’” She spelled it. “With the letter. U. Three years, and he couldn’t do the other two letters. He had the whole keyboard right there.”" },
    { t: 'choice', id: 's6e05m4_jared', style: 'action', prompt: "Under a streetlight. Three years, ended in a text, with the letter.", options: [
      { tag: 'Ask', text: "Ask her one thing about Rushville.",
        fx: { flag: { s6e5Jared: 'ask' }, log: "Sat Sep 25, walking to Willkie. She told me about the boyfriend who ended three years by text. I asked her about Rushville instead." },
        blocks: [
          { t: 'p', text: "“What’s the one thing in Rushville,” he said, “you’d take somebody to see.”" },
          { t: 'p', text: "She looked at him sideways and understood that he had changed the subject on purpose, for her, and let him." },
          { t: 'p', text: "“The square on a Friday night in October,” she said. “After a home game. Everybody parks around the courthouse and sits on their tailgates and nobody goes in anywhere. Like the whole town’s waiting for a bus that isn’t coming, and nobody minds.”" }
        ] },
      { tag: 'Listen', text: "Say nothing. Stay where you are.",
        fx: { flag: { s6e5Jared: 'listen' }, log: "Sat Sep 25, walking to Willkie. She told me about the boyfriend who ended three years by text. I didn't say anything. I let her talk." },
        blocks: [
          { t: 'p', text: "He said nothing. He walked beside her at her speed with his hands in his pockets and let it be what it was." },
          { t: 'p', text: "After half a block she said, “Thank you. Everybody’s got a thing to say about Purdue. My mom’s got a whole thing.” She uncrossed her arms. “It’s nice to just say it and have it sit there.”" }
        ] },
      { tag: 'Almost', text: "“I had a—”",
        fx: { flag: { s6e5Jared: 'almost' }, log: "Sat Sep 25, walking to Willkie. She told me about the boyfriend who ended three years by text. I started to say I'd had one too, and stopped." },
        blocks: [
          { t: 'p', text: "“I had a,” he said, and stopped." },
          { t: 'p', text: "There were two words it could have been, and they lived in different towns, and neither was a thing to say under a streetlight to a girl who was having a night that was hers." },
          { t: 'p', text: "She waited a step. Then she let him stop. “You don’t have to,” she said, quite kindly. “It’s my night. You can have yours some other time.”" }
        ] }
    ] },
    { t: 'p', text: "Willkie was tall and lit floor by floor in no pattern, with a lobby that smelled of carpet cleaner. In the lobby she held out her phone. “Your number. In case you lose a shoe in Willkie. People do.” He typed it in, and she typed the name herself, *Wes*, and nothing after it. She did not trust the elevator after midnight with a boy in it and said so, so they took the stairs, and on the landing between four and five he stopped and got his phone out. She went up a flight and waited, and did not ask, and studied a fire extinguisher." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "where i am: willkie. back by morning.", time: 'Sun 1:35 AM' },
      { from: 'CORRECTIONS DESK', text: "Noted.", time: 'Sun 1:36 AM' }
    ] },
    { t: 'p', text: "It came back inside a minute. She was awake, then, wherever the barn was. One word and a full stop. He put the phone away and went up the last flight." },
    { t: 'p', text: "Her room was at the end of the fifth-floor hall. Kenna’s side had a pink comforter and a corkboard of girls in matching T-shirts at every lake in Hamilton County. Lacey’s had a hand-pieced quilt in blues, a Bill of Rights poster, and a legal pad on the desk with three pages used, squared to the corner. She turned on the desk lamp, turned off the overhead, and stood in the middle of the floor with her hands in her back pockets." },
    { t: 'p', text: "“I’m going to say some things first,” she said. “I think that’s better, and if it’s weird it’s weird. I’ve done this with exactly one person, and he used a text. So I know how one person did it in a basement in Rushville and a Ford Taurus. I want to find out if it was him or if it was me. That’s what tonight’s for. That’s my reason. You don’t need one.”" },
    { t: 'p', text: "“I’ve got a condom,” he said. “In my wallet.”" },
    { t: 'p', text: "“Is it old? His were always old. He bought one box sophomore year and made it last.”" },
    { t: 'p', text: "“It’s not old.”" },
    { t: 'p', text: "“That’s a good answer and a slightly bad one.” She nodded. “Come here.”" },
    { t: 'p', text: "She kissed him first. She had to pull him down by the front of his shirt, and she did it with her eyes open for the first second, checking something, and then shut them. She tasted of Sprite. She put her hands flat on his chest and moved them slowly, as if reading, and then stepped back and pulled the cut-off sweatshirt over her head. Under it was a plain white bra. She looked down at it and laughed." },
    { t: 'p', text: "“That’s the one I wear to Mass. I didn’t plan this. I want credit.”" },
    { t: 'p', text: "“You get credit.”" },
    { t: 'p', text: "She undid it and let it go. Her breasts were full and pale, with freckles across the top of her chest that stopped where a swimsuit would have. She did not cross her arms. She held still and let him look, the way a person holds still for a photograph she has decided to be in. Then she said, “Your turn, that’s the rule,” and he took his shirt off, and she looked as frankly as he had." },
    { t: 'p', text: "They got the rest of the way undressed in the lamplight, which she did not turn off. Her jeans stuck at the ankles and she sat down hard on the bed to get them off, and they both laughed. She had a bruise on her shin from a coffee table and a bicycle scar on one knee, and she told him about neither, and he did not ask, and she seemed to like that. Then she lay back on the quilt and looked at the ceiling, and then at him." },
    { t: 'p', text: "“Can I ask for something, and you tell me if it’s weird? He never—” She pointed down at herself with two fingers, briskly, as if indicating a county on a map. “He said it was a thing in movies. I don’t think it’s a thing in movies.”" },
    { t: 'p', text: "“It’s not a thing in movies.”" },
    { t: 'p', text: "“Okay. Then I’d like that.” Her breath went out. “And if I say stop, it’s probably because I’m embarrassed, and you should ask me if I mean it.”" },
    { t: 'p', text: "He knelt by the bed and took her underwear down and off, and kissed the inside of the knee with the bicycle on it, and then the inside of her thigh, slowly, and felt her go stiff with nerves and then, a little at a time, not. She was dark-haired there and already wet. He went very slowly, with the flat of his tongue, and listened to her breathing more than anything, because she would not tell him in words for a while and her breathing would. When he found where she wanted it she said “Oh” to the ceiling, out loud, in a voice of honest surprise, and clapped a hand over her own mouth because of the hall." },
    { t: 'p', text: "“Stop,” she said, behind her hand." },
    { t: 'p', text: "He lifted his head. “Do you mean it?”" },
    { t: 'p', text: "“No.” She was red to the hairline. “No. Don’t listen to me. Go back.”" },
    { t: 'p', text: "He went back. She put one hand flat on top of his head, not to steer, just to keep her place, the way you keep a finger in a book. Her heels found the edge of the bed frame. He kept to the slow, steady thing she liked and did not change it when her breath got fast, and when she came it was a long, surprised shudder that went the whole length of her, and a sound into the crook of her elbow. Afterward she lay with her arm over her eyes." },
    { t: 'p', text: "“Okay,” she said, from under it. “So it was him.”" },
    { t: 'p', text: "He laughed into her thigh. She laughed too, helplessly, until the bed shook." },
    { t: 'p', text: "“Get the thing out of your wallet. I want to watch you put it on. He always turned around like he was doing his taxes.”" },
    { t: 'p', text: "She sat up on her elbows and watched him tear it and roll it on, with real interest, the way she had looked at the masking tape. Then she held out a hand, and he came up onto the narrow bed, and she put her palm on his cheek and looked at him for a second as if checking that he was the same person who had been in the kitchen." },
    { t: 'p', text: "“Slow at first. I’m out of practice.”" },
    { t: 'p', text: "She reached down between them and guided him in, frowning a little, concentrating, and he went into her by inches. She was tight and very warm. When he was all the way in she said “Okay” again, softly, a different okay, and put her arms around his back. He held still until she moved her hips once, and again, and said, “Now.”" },
    { t: 'p', text: "It was not graceful. The bed was a dormitory bed with opinions, and once his knee went off the edge of the mattress and she grabbed his shoulders to save him, and they laughed so hard he slipped out of her and had to find his way back. It did not matter. She did not want it graceful. She wanted it hers, and she made it hers: slower, and then that was fine, and then she pulled one knee high against his side and said, “Like this, can you, like this,” and he could. After the beginning she did not close her eyes once. She looked at his face as if she would be asked about it later." },
    { t: 'p', text: "He put his hand down between them where his mouth had been, lightly, in time with her, and she said, “Oh, you remember,” with real gratitude. She came again, smaller and closer, her face against his neck and her breath catching three times. He came after, with his forehead on the quilt beside her ear and her hand on the back of his neck, and it was strong and quiet and it was in that room, in Willkie, with her. He was not anywhere else." },
    { t: 'p', text: "After a while she said into his shoulder, “That was a good one,” and he said it was, and meant it." },
    { t: 'p', text: "He dealt with the condom and lay down on his back with her half on top of him, because there was nowhere else on the bed to be. She traced the sunk knuckle on his right hand with one finger and did not ask about it. Then she began on the Seventeenth Amendment. He did not know how she had got there. With her finger on his chest for a pointer she explained that before 1913 the state legislatures picked the senators, and people thought that made it a boring amendment, and it was not boring, it was the most important amendment nobody talked about, because it was about whether you got to pick the man yourself or whether somebody picked him for you in a room, and that was the whole thing, that was the whole of government really, who was in the room when the man got picked, and she was going to do it the second week, after the town council, because—" },
    { t: 'p', text: "She was asleep. It happened in the middle of *because*. Her finger stopped on his chest and stayed." },
    { t: 'p', text: "He lay under her and listened to her breathing go long and even. He had told her he studied accounting. He had told her Carmel was nice. He had told her he had a condom, and that it was not old. That was the list. Every true thing he had said to her all night had been about his wallet." },
    { t: 'p', text: "He knew it, lying there. He did not move, because she was asleep on him, and it was her night, and she had got what she came for. He reached over with his left hand, carefully, and turned off the lamp." },
    { t: 'set', fx: { flag: { s6Lacey: true } } }
  ],
  next: 'the_hall'
});
