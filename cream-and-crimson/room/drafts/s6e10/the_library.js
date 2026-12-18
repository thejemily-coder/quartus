// S6E10 the_library — "The Library" — TIER-1; RUNG 6 (Group A). sc 16, target ~3,000. [X-oral, hers only; steps 5 -> 6]
// SUN Oct 31, 2010, 12:46-1:24 AM. Lambda Nu, the second-floor library; the stair. DECISIONS S6E10-1, S6E07-17 (rung 6: his mouth on her; SHE ASKS IN WORDS).
// Both are 19. Caroline EXTERIOR ONLY. Her ONLY contractions in the episode are the user's verbatim line ("I've had two. I'm breaking... I'm not breaking...").
// She is lucid, steady, exact: two drinks across four hours is DISCLOSURE, not a rule (S6E03-6: no drinking caution). He checks once, plainly.
// The door is shut; NO MUSIC; the party is bass in the floorboards. Nothing is done for him. No mark. Nobody tries the door. "Not yet." unspoken. No "I love you".
// THE CHEATING SENTENCE: once, plain, his (Piper and Reid both). K43 (hers), after. RECEIVED: "I wanted to be able to say that I chose it..." / "You did."
// KASIA COVERS, ONCE (verbatim): "She's in the bathroom with me, she's sick, give us ten." / to Wes: "That was once." (s6KasiaTalk = plain: nothing after it).
// c10 s6e10c10_library (ask | sure | name) -> s6LibraryAnswer (register only). c11 s6e10c11_once (thanks | know | nothing) -> s6KasiaOnce.
// Effects: s6Breach (reserved, bible 5.4), s6LibraryRung6, s6KasiaCovered; caroline.steps +1 (-> 6); wes.want +1 (< 35); wes.exposure +1 (< 40).
// CONTINUITY: never "the first time in this house" (the E3 closet). The dictionary that has propped this door since Sat Sep 4 (s6e02) is back on its stand.
// FLAG FOR THE CONTINUITY EDITOR: s6e01 (window-seat option) calls the library "the front room on the ground floor"; the sheet and S6E10-1 ("the house
//   loud below") put it on the SECOND floor, and groups B and C write it there. This scene follows the sheet.
// HAND-OFF: the headband leaves in Kasia's hand (stinger: "where Kasia set it down").
PART('the_library', {
  title: "The Library",
  location: "Lambda Nu · the second-floor library",
  time: 'Sun Oct 31, 2010 · 12:46 AM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'if', cond: "f.s6Costume === 'jeans'", then: [
      { t: 'p', text: "He went up the main stair in his jeans, with a bath towel knotted over them and the flannel open over that. He looked like a man who had been evacuated from a hotel. Nobody on the stair looked twice." }
    ], else: [
      { t: 'if', cond: "f.s6Costume === 'horse'", then: [
        { t: 'p', text: "He went up the main stair in a bath towel and an open flannel. He had left Teo’s broom against the banister, since a man does not ride a horse to this. Nobody on the stair looked twice." }
      ], else: [
        { t: 'p', text: "He went up the main stair in a bath towel and an open flannel, with his chest bare under it. He looked like a man who had been evacuated from a hotel. Nobody on the stair looked twice." }
      ] }
    ] },
    { t: 'p', text: "The library door was shut." },
    { t: 'p', text: "He stood and looked at it. That door had been open since the fourth of September. She had carried the dictionary to it in both arms and set it against the foot, and the dictionary had stayed there so long that the floor had faded around it. On Thursdays they read her column in that room, with the whole hall able to see them. She had once sat in it nine minutes in order to be seen sitting. He put his hand on the knob and went in and shut it behind him. He heard the latch." },
    { t: 'p', text: "It had never been shut with the two of them inside." },
    { t: 'p', text: "There was no music up here. There was the party, which had gone down into the floorboards and become a single note that he could feel in his heels. The lamp on the long table was lit. The table stood well back from the window, and the window was black." },
    { t: 'p', text: "Caroline stood at the end of the table with her hand on it." },
    { t: 'p', text: "She was still Daisy. The ivory dress hung straight from her shoulders to the dropped waist, and the beaded hem moved a little when she breathed. The headband was still on. Her legs were bare under the hem. The dictionary was back on its stand, for the first time in eight weeks, and her stockings lay folded on top of it, in thirds. Her shoes stood side by side under the window seat with the straps tucked in. Nonny’s pearls were off. She had laid them on the table in one straight line." },
    { t: 'p', text: "She had done all of that before she sent him the text. He understood that from the door. Somebody had decided everything in the room." },
    { t: 'p', text: "“I said not in this house,” Caroline said. Her voice was low and perfectly level. “I’ve had two. I’m breaking the rules I made on purpose, so you know I’m not breaking the other one.”" },
    { t: 'p', text: "He knew which rules. *Not where your brothers live. Not where he does.* That one was eight weeks old. It had been broken once already, in September, in the padlocked room by the furnace with a party on the other side of the wall, and she had ended that herself. The other was about this room. He was permitted her name, and not in here, and he never had used it in here. He knew what the other one was as well. Neither of them said it." },
    { t: 'p', text: "He did not go to her yet." },
    { t: 'p', text: "“When was the second one?” he said." },
    { t: 'p', text: "“A quarter past eleven. The first was at nine. I have had water since, and forty minutes of a Zeta explaining the Rally to me.” She did not take her eyes off him. She stood on her own two bare feet with her weight even. “I can recite the masthead if you would like.”" },
    { t: 'p', text: "She could have. She was steadier than he was." },
    { t: 'choice', id: 's6e10c10_library', style: 'dialogue', prompt: "The door is shut. She has told you the count. She is waiting, and she is not nervous.", options: [
      { tag: 'Ask', text: "“Tell me what you want. In the order you want it.”",
        fx: { flag: { s6LibraryAnswer: 'ask' }, log: "Sun Oct 31, 1 AM, the library, the door shut. She said she was breaking her own rules on purpose. I asked what she wanted, in the order she wanted it." },
        blocks: [
          { t: 'p', text: "“Tell me what you want,” he said. “In the order you want it.”" },
          { t: 'p', text: "“Yes,” Caroline said. “That is the correct question. I have it written, in effect.”" }
        ] },
      { tag: 'Check', text: "“Two. You’re sure of the count.”",
        fx: { flag: { s6LibraryAnswer: 'sure' }, log: "Sun Oct 31, 1 AM, the library, the door shut. She said she was breaking her own rules on purpose. I asked if she was sure of the count. She was." },
        blocks: [
          { t: 'p', text: "“Two,” he said. “You’re sure of the count.”" },
          { t: 'p', text: "“I counted them so that you would not have to.” One corner of her mouth went in. “You have now counted them as well. We agree.”" }
        ] },
      { tag: 'Say her name', text: "“Caroline.”",
        fx: { flag: { s6LibraryAnswer: 'name' }, log: "Sun Oct 31, 1 AM, the library, the door shut. She said she was breaking her own rules on purpose. I said her name, in that room." },
        blocks: [
          { t: 'p', text: "“Caroline,” he said." },
          { t: 'p', text: "He said it in that room, where she had ruled that he might not. She shut her eyes for exactly the length of it. When she opened them she did not correct him." },
          { t: 'p', text: "“Yes,” she said. “That one as well. I had allowed for it.”" }
        ] }
    ] },
    { t: 'p', text: "She took her hand off the table and folded both of them in front of her, as she stood to give a report." },
    { t: 'p', text: "“I am going to ask you for something,” she said, “and I am going to ask in a sentence, because I do not want either of us to be able to say afterward that it happened to us.”" },
    { t: 'p', text: "He waited. Under the floor somebody dropped a cup, and a room cheered it." },
    { t: 'p', text: "“I want your mouth on my cunt,” Caroline said." },
    { t: 'p', text: "She did not look away to say it. She did not lower her voice for the word or hurry past it. She said it as she would have read a correction aloud, and the color came up in her throat afterward, above the neckline of the dress, and she let him see that too." },
    { t: 'p', text: "“There are several words for it,” she said. “All but that one are evasions, and I said that I would use a sentence.” She breathed. “That is the whole of it. That is where the line is tonight. Nothing is to be done for you, and I shall not pretend that is fair. I am asking.”" },
    { t: 'p', text: "“Yes,” he said." },
    { t: 'p', text: "He crossed the room. He did not kiss her. She had not asked for that, and he found that he wanted to give her the thing in the sentence and nothing that she would have to edit out of it. He stopped in front of her, near enough to feel the warmth off her bare arms." },
    { t: 'p', text: "She put both palms on the table behind her and sat back onto the edge of it. The lamp was at her left hand and the pearls at her right. Then she took the beaded hem in her own two hands and drew it up. She did it without any show, a few inches at a time, over her knees and up her thighs, until the beads lay in her lap in a heap and clicked when she let them go. She had on plain ivory silk underneath." },
    { t: 'p', text: "“Those I have left for you,” she said. “I considered it. I wished one part of this to be your doing.”" },
    { t: 'p', text: "He went down on his knees on the rug. It was the house’s old Persian, worn to the string in the middle, and it smelled of dust and fifty years of other people’s shoes. He hooked two fingers in the silk at each hip. She lifted herself an inch off the table on the heels of her hands, and he drew it down her legs and over her feet, and she set it beside the pearls herself." },
    { t: 'p', text: "Then she opened her knees." },
    { t: 'p', text: "He had touched her before. He had never seen her. In the Saab it had been his hand, in the dark, by feel. Now there was a lamp. The hair was darker than the hair on her head, and she was already wet, and the insides of her thighs were so pale that he could see a vein. He put his hands under her knees. He kissed the inside of the left one first, and heard her breath go in." },
    { t: 'p', text: "“Higher,” Caroline said. “You know perfectly well where.”" },
    { t: 'p', text: "He put his mouth on her." },
    { t: 'p', text: "She tasted of salt and of something faintly sweet under it, and she was hot against his tongue. He went the length of her once, slowly, flat, and her thighs jumped on either side of his head. He did it again. He found the place at the top with the tip of his tongue and went around it, quick, the way he had learned on other people." },
    { t: 'p', text: "Her hand came down into his hair and closed." },
    { t: 'p', text: "“Slower,” she said. Her voice was not level now. “That is not a request for less.”" },
    { t: 'p', text: "He went slower. He stopped trying to be good at it and paid attention. He used the flat of his tongue and kept it wide and soft, and let her move against it. She did. Her hips had begun to tilt, a little, toward his mouth and away, in a rhythm that was hers and that she was not managing. He held her open with his thumbs. He could feel her pulse in her. He could hear how wet she was, a small close sound in a silent room, with the whole party going on under the rug." },
    { t: 'p', text: "He slid his tongue down and into her, and she made a sound through her nose. He came back up." },
    { t: 'p', text: "“There,” Caroline said. Her fingers tightened to the scalp. “Do not be clever. Stay.”" },
    { t: 'p', text: "He stayed. He closed his lips on her there and kept one slow pressure and did not vary it. He had spent a year learning tricks in other rooms. She did not want one of them. She wanted him to hold still enough that she could find it herself, and to be there when she did." },
    { t: 'p', text: "The hand left his hair. He heard it come down flat on the table beside the pearls, and the pearls shift. Her heels were against his ribs, under the flannel. He looked up the length of her. The dress was rucked at her waist. Her other hand was against her own mouth, the heel of it, pressed hard, and above it her eyes were open and fixed on him. The headband had not moved." },
    { t: 'p', text: "“Wes,” she said, behind the hand." },
    { t: 'p', text: "It was his name, in that room. He felt it in the back of his neck. He did not stop to answer it." },
    { t: 'p', text: "She was nearly silent on purpose. The house was loud underneath them, and she was a girl in a room with a door, and all he could hear of her was her breath, going quick and high through her nose, and the leg of the table knocking once on the floor. Her thighs had begun to shake. They closed on his ears and the room went to the sound of his own blood. Her hand came back into his hair and held his head exactly where it was." },
    { t: 'p', text: "“Wes,” she said again. The second time it was not a word. It came apart in the middle." },
    { t: 'p', text: "She came against his mouth. It was all in her legs. They locked around his head and trembled, and her hips lifted clean off the table, and he felt her pulse hard against his tongue, again and again. The table took her weight and creaked. Above him there was one long breath, let out in pieces, that she would not allow to become a sound. He kept his mouth where it was, soft, and did not move at all." },
    { t: 'p', text: "Her legs let go a little at a time. He stayed until she took her hand out of his hair." },
    { t: 'if', cond: "(s['caroline.steps'] || 0) < 6", then: [ { t: 'set', fx: { stat: { 'caroline.steps': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'set', fx: { flag: { s6Breach: true, s6LibraryRung6: true } } },
    { t: 'p', text: "He sat back on his heels on the rug. His mouth and his chin were wet with her. He was hard, and it did not matter, and nobody in the room was going to do anything about it." },
    { t: 'p', text: "Piper had kissed him on his own porch two hours ago and gone to work, and this was cheating on her. Reid was downstairs in a white suit, and by now he would be asking people whether they had seen Daisy, and it was cheating on him. Wes had known both of those things the entire time, on the stair and at the door and on his knees, and he had not stopped." },
    { t: 'p', text: "He thought it once, in those words, on the floor of his own house. He was not sorry about her. He was the other things." },
    { t: 'p', text: "Caroline had both hands flat on the table and her head down. She was getting her breath. When she looked up her face was flushed to the hairline and wholly her own." },
    { t: 'p', text: "He stood. His knees told him how long it had been. She did not let him wonder what came next. She took his face in her two hands and kissed him, on the mouth, open, and did not flinch from the taste of herself. Then she let her forehead down against his collarbone, inside the open flannel, and stayed there. Her hands went to his sides, over the flannel, and no farther. That was all." },
    { t: 'p', text: "He put one arm around her shoulders, over the dress. He could feel her heart going through it." },
    { t: 'p', text: "“I wanted to be able to say that I chose it,” Caroline said, into his chest. Her voice was small and exact. “I have had a great many things arranged for me. Some of them I am wearing. I wanted one that I chose, in a sentence, in a lit room, having counted.” She breathed. “I have now chosen it.”" },
    { t: 'p', text: "“You did,” he said." },
    { t: 'p', text: "He did not add to it. She had made it one size, and he left it that size. He felt her nod once against the bone." },
    { t: 'p', text: "Then she straightened, and it was over, by her clock." },
    { t: 'p', text: "She put herself in order in the black window, as in a mirror. She stepped back into the silk. The hem came down with a small rush of beads. The stockings went into her bag, folded, and not onto her legs. She put the pearls over her head, looped them once, and let them fall long. She buckled the shoes on one foot and then the other, with a hand on the window seat. She touched the headband, which was straight, and made it straight. She lifted the dictionary a quarter inch on its stand and set it down square." },
    { t: 'p', text: "“Ninety seconds,” she said. “Then the main stair. I shall take the back one.” She had her hand on the knob. She looked at him once more, at his mouth, and something went over her face that she did not put away quickly enough. “You might wash your face, Kincaid. You look like a man who has been told something.”" },
    { t: 'p', text: "She opened the door on the noise and went out into it, and shut the door after her." },
    { t: 'p', text: "He counted the ninety on the Hamilton. He stood by the long table with his wrist turned to the lamp and watched the second hand go around once and half again. The table was bare. There was nothing on it but the lamp and one bead, the size of a seed, which had come off a hem. He picked it up and put it in the pocket of the flannel." },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'card', kind: 'time', text: "1:10 AM · the stair" },
    { t: 'p', text: "He had gone up to the third floor and washed his face, with cold water, twice. He was on his way back down, on the landing above the front hall, when he heard Reid at the bottom of the stair." },
    { t: 'p', text: "“Has anybody seen Daisy?” Reid was calling it to the front hall at large. He sounded happy and a little worried, like a man who had lost his keys at his own party. “Old sport. You. Have you seen Daisy? White dress. She was right here.”" },
    { t: 'p', text: "Kasia Kowalczyk came down past Wes from the second floor. She was in black, with the white T-shirt that had one of her own ink blots on it, and the ring was in. She did not look at him as she went by. She stopped four steps from the bottom and spoke over the rail." },
    { t: 'p', text: "“She’s in the bathroom with me, she’s sick, give us ten.”" },
    { t: 'p', text: "There was nothing warm in it. It was said as a person reads out a room number." },
    { t: 'p', text: "“Sick?” Reid came to the foot of the stair with his white jacket open and his tie pulled down. His whole face had changed. “Is she okay? Does she need water? I’ll get water.”" },
    { t: 'p', text: "“I have water. Ten.”" },
    { t: 'p', text: "“Ten. Okay. Tell her I’m right here.” He believed her at once. It was the kind of thing that he believed. He turned back to the hall to tell someone that it was the punch." },
    { t: 'set', fx: { flag: { s6KasiaCovered: true } } },
    { t: 'p', text: "Kasia came back up. She did not stop walking. She passed Wes on the landing with her eyes on the stair ahead of her, and she said it low, as she had said a thing to his sleeve at a tailgate two weeks ago." },
    { t: 'p', text: "“That was once.”" },
    { t: 'choice', id: 's6e10c11_once', style: 'dialogue', prompt: "She has not stopped. She will be past you in one more step.", options: [
      { tag: 'Thank her', text: "“Thank you.”",
        fx: { flag: { s6KasiaOnce: 'thanks' }, log: "Sun Oct 31, the stair. Kasia covered for Caroline with Reid and told me it was once. I thanked her." },
        blocks: [
          { t: 'p', text: "“Thank you,” he said." },
          { t: 'p', text: "She did not turn her head. She did not slow down. She went on up and around the newel post, and he heard the bathroom door at the back open and shut. He could not have said whether she had heard him. He thought that she had." }
        ] },
      { tag: 'Own it', text: "“I know.”",
        fx: { flag: { s6KasiaOnce: 'know' }, log: "Sun Oct 31, the stair. Kasia covered for Caroline with Reid and told me it was once. I said I knew." },
        blocks: [
          { t: 'p', text: "“I know,” he said." },
          { t: 'p', text: "Her eyes came to him for the length of one stair. They went over his wet hairline and his open flannel, and they stopped at nothing. Then she went on up and around the newel post, and he heard the bathroom door at the back open and shut." }
        ] },
      { tag: 'Say nothing', text: "Nod. Let her go by.",
        fx: { flag: { s6KasiaOnce: 'nothing' }, log: "Sun Oct 31, the stair. Kasia covered for Caroline with Reid and told me it was once. I nodded and let her go by." },
        blocks: [
          { t: 'p', text: "He nodded. He moved his shoulder off the rail to give her the stair." },
          { t: 'p', text: "She took it. She went on up and around the newel post, and he heard the bathroom door at the back open and shut. She had not needed anything from him, and he had managed, for once, not to offer her any." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "1:22 AM" },
    { t: 'p', text: "He was in the front hall with a cup of water when Caroline came down the main stair on Kasia’s arm." },
    { t: 'p', text: "She was pale to order. Her hair was damp at the temples and she held the rail. Kasia had the headband in her free hand, and had her by the elbow the way one girl holds another who has been ill. Nobody who saw the two of them come down would have asked a question." },
    { t: 'p', text: "“Care.” Reid was up three steps to meet her. He had the white jacket off before he reached her, and he put it around her shoulders with both hands and held it closed at her throat. “Hey. Hey. You’re okay. I’ve got you.”" },
    { t: 'p', text: "“I am perfectly all right,” Caroline said. “I should like to go home.”" },
    { t: 'p', text: "“We’re going home.” He looked over her head and found Wes, and he was delighted to have someone to tell. “It was the punch, old sport. I said so. Nobody knows what goes in it. Great party. Tell your people it was a great party.”" },
    { t: 'p', text: "“I’ll tell them,” Wes said." },
    { t: 'p', text: "Caroline did not look at him. She looked at the door. Reid took her down the hall with an arm around the jacket, and Kasia went after them with the headband. Somebody held the door." },
    { t: 'p', text: "Wes watched from the hall. Daisy went out the front door of his house in Gatsby’s coat, down the walk between the pumpkins, with a tall boy bent over her. He went as far as the porch. When he looked up, the library lamp was still on in the window above it. He had forgotten to turn it off." }
  ],
  next: 'second_choice'
});
