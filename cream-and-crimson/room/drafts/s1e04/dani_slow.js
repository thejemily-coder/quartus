PART('dani_slow', {
  title: "No Clock",
  location: "Briscoe Quad · the fifth floor, Dani’s room",
  time: "Sat Oct 3, 2009 · 11:40 PM",
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "She was quiet on the stairs. Dani Castellano took a staircase like an argument she was winning, and tonight she went up one step ahead of him with her hand on the rail and said nothing at all until the landing." },
    { t: 'if', cond: "f.kaylee === 'handed'", then: [
      { t: 'p', text: "“You handed that kid off like a casserole,” she said. “So you could sit by me.”" },
      { t: 'p', text: "“Sully’s better at—”" },
      { t: 'p', text: "“I noticed. Don’t think I didn’t notice.” She said it like a charge, and went on up." }
    ], else: [
      { t: 'p', text: "“Two hours,” she said. “You didn’t move. Your arm had to be dead.”" },
      { t: 'p', text: "“By the third quarter.”" },
      { t: 'p', text: "“You didn’t *move.*” She said it like an accusation. She did not seem to know of what." }
    ] },
    { t: 'p', text: "The fifth-floor hall had “Whatcha Say” coming through a wall. A door opened two inches." },
    { t: 'p', text: "“Go to bed, Kristen.”" },
    { t: 'p', text: "It shut." },
    { t: 'p', text: "He had been in her room five or six times and had never once looked at it, because one of them had always been in a hurry. The white string lights. The Bears fleece folded on the futon. Three mock-trial binders, tabbed in four colors, with a man’s name on the spines who had not really been murdered. The other half of the room belonged to a girl who went home to Valparaiso every Friday and left her bed made behind her, like a hotel’s." },
    { t: 'p', text: "Dani took the Razr out of her waistband, shut it, and laid it face-down on the desk." },
    { t: 'p', text: "“No clock.”" },
    { t: 'p', text: "“Isaiah—”" },
    { t: 'p', text: "“It’s midnight, Carmel. Nobody’s announcing a train.”" },
    { t: 'p', text: "She kissed him against the door, on her toes, peppermint. He had the hem of the track shirt in both hands already when she put a palm on his chest." },
    { t: 'p', text: "“Wait. I want—”" },
    { t: 'p', text: "She stopped. He had known her thirty-eight days and had never heard her not finish a sentence." },
    { t: 'p', text: "“Do it slow,” she said. “All of it. I wanna see if I can stand it.”" },
    { t: 'p', text: "“You don’t do slow.”" },
    { t: 'p', text: "“I *know* what I don’t do. I been eighteen since March. I been a legal adult for seven months and a tired one for six. I’m telling you I wanna see.”" },
    { t: 'p', text: "He was eighteen himself. He had been given a good many instructions in his life, and he could not remember one he had wanted this much to get right." },
    { t: 'p', text: "So he undressed her the way he had been told. The shirt came up from under the lanyard, over her ribs, over her head; he was careful of the curls, and she kept her arms up a second longer than the shirt needed. He went down on one knee to take the shorts down her legs, and lifted one foot out of them by the ankle, and then the other. She had a hand on his head for balance." },
    { t: 'p', text: "“That’s a catcher,” she told the ceiling. “Gets down there like he’s calling a game.”" },
    { t: 'p', text: "“Fastball.”" },
    { t: 'p', text: "“Shut *up.*” She was delighted." },
    { t: 'p', text: "She stood in the string lights in the hoops and the gold chain and his lanyard, and he stood up and lifted that over her head with both hands, last, and hung it on the bedpost." },
    { t: 'p', text: "He turned her left hand over and kissed the inside of the wrist. The marks had been there two weeks ago. There was nothing there now but a pulse, going fast." },
    { t: 'p', text: "“You gonna narrate,” she said, “or—”" },
    { t: 'p', text: "He didn’t answer it. He kissed the other wrist. She waited for him to pick the joke up, and he let it lie, and after a second so did she. That was the first small silence. He heard it happen." },
    { t: 'p', text: "His own clothes he got rid of quickly; nobody had asked for those slow. The watch stayed on. Then the bed, which was a real one, against a wall, in his mother’s pale-blue sheets, and Dani on her back in it looking up at him, already impatient, already a little unsure what with." },
    { t: 'p', text: "He took the time she had asked for. His mouth on her throat, under the ear, where it made her shoulder come up. Her breasts, one and then the other, his tongue slow around each nipple until it was hard against it, and her breath went in through her teeth. Her stomach. The crease of her hip. She tried to hurry him the way she hurried everything: a heel hooked behind his back and pulling, a hand in his hair, pushing down." },
    { t: 'p', text: "He went down, and he did not hurry. He opened her with his thumbs and put his mouth on her cunt and kept it slow: the flat of his tongue, the whole length of her, and then light circles on her clit at maybe a third of the speed she had taught him in August. She was very wet. She tasted like salt and like her. His hands were on her hips, and they weren’t holding her down; they were keeping the count his. When she lifted into his mouth he went up with her, and came back down with her, and stayed exactly the same." },
    { t: 'p', text: "“Okay,” she said. Her thighs were shaking against his ears. “Okay—okay, I can’t, come *on,* Carmel—”" },
    { t: 'p', text: "She heard what she had called him. It had been Carmel since a loading dock in August; it was Wesley James when she was passing sentence. She put her forearm over her eyes." },
    { t: 'choice', id: 'e4m6_slow', style: 'action', prompt: "*She asked for slow. She is asking for the other thing now.*", options: [
      { tag: 'Hold', text: "Keep it slow. She asked first.",
        fx: { stat: { 'dani.trust': 1 } },
        blocks: [
          { t: 'p', text: "He lifted his mouth an inch. “You said slow.”" },
          { t: 'p', text: "“I *know* what I said—”" },
          { t: 'p', text: "He stayed where he was, and went back to exactly what he had been doing, at exactly that speed. Her head went back into the pillow." },
          { t: 'p', text: "“Oh, I hate you. I hate you so much.” Her hand found the top of his head and lay there, open. “Don’t you dare stop.”" }
        ] },
      { tag: 'Give', text: "Give her what she’s asking for now.",
        fx: { stat: { 'dani.bond': 1 } },
        blocks: [
          { t: 'p', text: "He gave it to her. Two fingers into her, and his tongue fast and exact, the way she had taught him, and she came in under a minute, laughing and swearing, with both hands in his hair and one heel beating on the mattress." },
          { t: 'p', text: "She lay there getting her breath. Then she took the arm off her eyes and pointed at him." },
          { t: 'p', text: "“Okay. Now do it the way I *said.* I chickened out. Don’t let me do that.”" },
          { t: 'p', text: "So he did." }
        ] },
      { tag: 'Tease', text: "“You’re doing two voices. Pick one.”",
        fx: { stat: { 'dani.trust': 2 } },
        blocks: [
          { t: 'p', text: "He lifted his head. “You’re doing two voices,” he said. “Pick one.”" },
          { t: 'p', text: "She took the arm off her eyes and looked down the length of herself at him. Nobody had ever made her pick. He could see her check." },
          { t: 'p', text: "“…The first one. The one who said slow.” She put the arm back. “The second one’s a liar. She just talks loud.”" }
        ] }
    ] },
    { t: 'p', text: "In the end she got a fist in his hair and pulled him up the length of her. The box was on the wardrobe shelf, where it had been since August, and that was a long way off; she pointed at it with her chin. He went and got one. She watched him cross the room and come back through the string lights, the whole way, and did not have a single thing to say about it. He rolled it on. She watched that too." },
    { t: 'p', text: "He got an arm under her shoulders and pushed into her slowly, an inch and then a wait, and her mouth came open and stayed open. She took all of him. He held there, his cock as deep in her as it went, and felt her close around him and ease. Then he moved." },
    { t: 'p', text: "It was face to face. Her knees were up along his ribs. He moved in her so slowly that there was nothing for either of them to brace against, the long way out and the long way back, and nobody was holding anybody’s wrists." },
    { t: 'p', text: "She had stopped talking." },
    { t: 'p', text: "He noticed it the way you notice that a refrigerator has shut off. There was the bass through Kristen’s wall, just the bass now, and the bed taking their weight, and Dani breathing. That was the whole room. Her eyes were open and they were on his, and she was not doing a bit. She didn’t know where to put her hands. They ended up flat on his back, low, not pulling." },
    { t: 'p', text: "Twice he saw a joke come up into her face and get as far as her mouth. Twice she let it go back down. Once she tipped her hips to take him deeper, and he felt the breath go out of her against his lips, and neither of them shut their eyes for it. She was looking at him the way she had never looked at him, which was without a remark ready. There was a line between her eyebrows. It looked like a person doing arithmetic and getting an answer she had not budgeted for." },
    { t: 'p', text: "He didn’t look away, and he didn’t speed up. His left hand was on the pillow by her head, and the watch was six inches from her ear, going. It was the one clock in the room she hadn’t turned over. By that count it lasted about four minutes. It was the most present he had ever been in a bed. It was not the careful thing he had brought up these stairs in August, and it was not the loud thing she had got out of him on a floor two weeks ago. *There turned out to be a third room.*" },
    { t: 'p', text: "She came without a sound. He felt it start low in her, a long shudder that went all the way up, her mouth open against his jaw and her cunt tightening on him in slow hard pulls. And then, for one second, she was crying. It was two tears, sideways, into her hair, and a breath that caught on the way in." },
    { t: 'p', text: "He stopped." },
    { t: 'p', text: "“Don’t *stop,* you jagoff, I’m *fine*—”" },
    { t: 'p', text: "He didn’t stop. He came perhaps a minute later, with his forehead on the pillow beside her ear and no sound to speak of, deep in her, and her hand had come up off his back by then to the back of his head. It held him there. It kept holding him there after." },
    { t: 'p', text: "He dealt with the condom and lay down on the wall side, and she fitted herself against him with her back to his chest, so he had her hair and not her face. Her heart was going against his forearm, hard, like somebody who had run the five flights instead of walked them." },
    { t: 'p', text: "“That was allergies.”" },
    { t: 'p', text: "“To what.”" },
    { t: 'p', text: "“To you. Shut up.”" },
    { t: 'p', text: "He shut up. The bass went on. Then she spoke to the cinderblock, in the weather voice, which was how she said the worst things." },
    { t: 'p', text: "“Don’t be nice to me like that. I’ll start expecting it.”" },
    { t: 'p', text: "“You could.”" },
    { t: 'p', text: "“*Don’t.*”" },
    { t: 'p', text: "He felt her say it in his own ribs. It was not a joke, and she left it lying there unguarded for a while. She was humming, very low, four bars of something slow, and she didn’t know that she was. He knew the voice: Springsteen, the one Colin played through the second-floor window. He didn’t know the song. He said nothing." },
    { t: 'p', text: "“Nine point eight,” Dani said. “They said it on the radio yesterday.” She reached over his shoulder, turned the Razr face-up, saw the time, and turned it back. “His checks got an end date. December, if they don’t vote more, and they’re not gonna vote more for a guy in Merrillville. And the place called him back. The one two hours away. He hasn’t said what he’s gonna do. He takes the trash out and doesn’t say.”" },
    { t: 'p', text: "He kept still." },
    { t: 'p', text: "“I do the math every night. Like a rosary.” She stopped. “That’s a stupid thing to say to a person who’s naked.” He didn’t answer it, and she went on. “Some nights I’m here in January, and some nights I’m at the Merrillville Lowe’s in a vest. I been doing it since August. I was doing it on the loading dock when you showed up with a refrigerator.” A breath. “I didn’t tell Teo. I didn’t tell my mother I do it.”" },
    { t: 'if', cond: "f.kaylee === 'handed'", then: [
      { t: 'p', text: "“I’m telling you ’cause you went slow when I said, and I got *stupid.*”" }
    ], else: [
      { t: 'p', text: "“I’m telling you ’cause you didn’t move for two hours, and I got *stupid.*”" }
    ] },
    { t: 'if', cond: "f.warsaw === 'quiet'", then: [
      { t: 'p', text: "He did not offer her anything. *He had learned what silence cost, in a lobby; this was a different silence, and he hoped she could tell.*" }
    ], else: [
      { t: 'if', cond: "f.warsaw === 'ray'", then: [
        { t: 'p', text: "He did not offer her anything. *He had walked out to a truck once. There was no truck to walk to.*" }
      ], else: [
        { t: 'p', text: "He did not offer her anything. *He had learned in a lobby what an offer costs.*" }
      ] }
    ] },
    { t: 'p', text: "“What do you want me to do with it?”" },
    { t: 'p', text: "“Nothing. I want you to know it and not do one single thing.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Which one’s that?”" },
    { t: 'p', text: "“The I-heard-you one.”" },
    { t: 'p', text: "“…I’ll take it.”" },
    { t: 'p', text: "He lay there with his arm under her head and wound the watch. He did it by feel, twenty turns of the crown between his thumb and finger. She had seen him do it before from doorways. She turned her head on his arm and watched it done from six inches." },
    { t: 'p', text: "“You never take that off.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Not once. Not in here. Not in the *shower,* I bet.”" },
    { t: 'p', text: "“In the shower.”" },
    { t: 'p', text: "“Whose was it?”" },
    { t: 'p', text: "He had not said it to anybody in Bloomington." },
    { t: 'p', text: "“My grandfather’s.”" },
    { t: 'p', text: "“He alive?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“He nice?”" },
    { t: 'p', text: "It was the longest pause of the night. The watch went on through it." },
    { t: 'p', text: "“He was nice to me.”" },
    { t: 'p', text: "She heard the preposition. He felt her hear it. She took his wrist in both hands and kissed it just above the strap, and did not ask the next one." },
    { t: 'p', text: "Then she turned all the way over and got up on an elbow, with her hair everywhere, and he watched the armor go back on. He could nearly hear the bolts." },
    { t: 'p', text: "“Okay. My turn’s over. I said a true thing, you said a true thing, mine was bigger. So.” She pointed at his chest. “At the tailgate. Your idiot friend with the camera said a name, and you took him for a walk.”" },
    { t: 'p', text: "Three weeks she had had it. She had put it somewhere, and here it was, without a mark on it." },
    { t: 'p', text: "“Who’s Mahler.”" },
    { t: 'choice', id: 'e4c5_mahler', style: 'dialogue', prompt: "“Who’s Mahler.”", options: [
      { tag: 'The door', text: "“The worst thing I know about myself has that name on it. I’m not ready to hand it to you. That isn’t about you.”",
        fx: { stat: { 'dani.trust': 3 }, flag: { daniMahler: 'door' }, log: "Saturday night, the fifth floor. No clock." },
        hint: "Dani will remember that.",
        blocks: [
          { t: 'p', text: "“The worst thing I know about myself has that name on it,” he said. “I’m not ready to hand it to you. That isn’t about you.”" },
          { t: 'p', text: "She’d had a cross-examination ready. He watched her look for the witness and find there wasn’t one to break." },
          { t: 'p', text: "“…Okay. That’s—okay. That’s an actual answer.” She lay back down, on her back this time, where he could see her. “You’ll tell me. Not ’cause I’m asking. ’Cause you’re gonna get tired carrying it up five flights.”" },
          { t: 'p', text: "She put it back where she had been keeping it. This time he knew where that was." }
        ] },
      { tag: 'History', text: "“This is very Thirty Years’ War of you. It went on forever, nobody remembers how it started.”",
        fx: { stat: { 'dani.trust': -1 }, flag: { daniMahler: 'history' }, log: "Saturday night, the fifth floor. No clock." },
        blocks: [
          { t: 'p', text: "“This is very Thirty Years’ War of you,” he said. “It went on forever, nobody remembers how it started.”" },
          { t: 'p', text: "“Nope. Uh-uh.” She was shaking her head before he had finished. “You do that with *her.* I’ve heard you through a porch. I’m not the History Channel, Carmel. I asked you a question in my own bed.”" },
          { t: 'p', text: "He had nothing to put after it. She looked at him for a while, and then she lay back down and let him off. She noted that she had let him off. He watched her note it." }
        ] },
      { tag: 'The third time', text: "“Somebody from home.”",
        fx: { stat: { 'dani.trust': -2, 'dani.bond': -1 }, flag: { daniMahler: 'home' }, log: "Saturday night, the fifth floor. No clock." },
        blocks: [
          { t: 'p', text: "“Somebody from home.”" },
          { t: 'p', text: "He had said those words before. She made the count one higher without knowing." },
          { t: 'p', text: "“*Somebody from home.* I’m from home. Everybody’s from home.”" },
          { t: 'p', text: "She got up. She found the track shirt on the floor and put it on, and that ended something for the night; he felt it end. She sat down on the edge of the bed with her back to him." },
          { t: 'p', text: "“I told you about my father’s checks,” Dani said. “I’m just saying what the score is.”" }
        ] }
    ] },
    { t: 'if', cond: "s['dani.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.bond': 10 } } } ] },
    { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
    { t: 'card', kind: 'time', text: "1:50 AM" },
    { t: 'p', text: "He dressed. *I don’t do sleepovers* had been a rule since August, with a girl down the hall to enforce it. She sat up against the wall in the Bears fleece and watched him find the second shoe." },
    { t: 'if', cond: "f.daniMahler === 'home'", then: [
      { t: 'p', text: "She opened her mouth once, and looked at the roommate’s made bed, and shut it." }
    ], else: [
      { t: 'p', text: "“You could—” she said." },
      { t: 'p', text: "The rest of it didn’t come out. He waited for it. He had his hand on the back of the desk chair and he gave it a good long time." }
    ] },
    { t: 'p', text: "“Kristen counts shoes,” Dani said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "He had the door open when she said, “Hey. Carmel.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Nothing. Go.”" },
    { t: 'p', text: "He went. The last he saw of her, through the door as it closed, she was sitting up in the fleece counting something on her fingers. She stopped at four." },
    { t: 'p', text: "On the landing between five and four he took out his phone. There was nothing from the Corrections Desk. There had been something late Thursday, at 11:58, and something just after midnight on Friday, at 12:41, and tonight the screen stayed dark. He had only just learned to expect it." },
    { t: 'p', text: "He stood there with a dark screen in his hand and a girl’s hair on his shirt. He did not put a word to either one." }
  ],
  next: 'cut_brunch'
});
