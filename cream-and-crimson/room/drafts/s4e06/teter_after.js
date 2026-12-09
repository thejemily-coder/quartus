// S4E06 teter_after — "It Was Fun" — TIER-1 (Group B: Kelsey) — EXPLICIT [X] heat 4. Wed Apr 7, 9:50 PM – Thu Apr 8, 12:41 AM.
// Teter Quad, Kelsey and Bree's room (Bree at the house, formal week). She never says a word against the evening: "That was fun,
// right?" asked ONCE (c10 s4e6c10_fun); three things she liked (the bread, the server's earrings, Reid "doing the *voice*"). c9
// s4e6c9_restroom ASK / DON'T: "*Girl* stuff." (ASK), nothing volunteered (DON'T); he never learns (restroomUnknown). THE SCENE: both
// adults; she starts it before he has his shoes off and not as a joke; the dress over the desk chair, thanked; she takes the Hamilton
// off his left wrist herself and sets it on the shelf by STUBS, and keeps her hand where the watch was. The cost is ONLY in her body:
// urgent, a little desperate; "Wes," once. His right hand cannot go to his left wrist; her hand is there. After: she holds it turning
// over, under the quilt, asleep. 12:38 he eases it out one finger at a time, puts the watch on, goes down the ladder. Once, plainly,
// NO comment, no verdict, no destination. Kelsey's interior is never written. Not used: the announcer voice, scoring, "fun, not
// fast" (absent, and not listed), "I'm not worried about anything anymore.", "I believe you.", any word against the evening.
PART('teter_after', {
  title: "It Was Fun",
  location: "Teter Quad · Kelsey and Bree’s room",
  time: 'Wed Apr 7, 2010 · 9:50 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "She let go of his wrist once, in the hall, to get her key out of the little bag. When the door was open she took it back." },
    { t: 'p', text: "Bree was sleeping at the house. It was formal week, and the Taus had a hundred and forty favors to tie ribbon on, and Bree’s half of the room was made up tight as a cot. The lamp was off. The Christmas lights were on, at the head of the loft, where she never turned them off, and they put small colors on the ceiling and on the rooster and on the bowling-trophy man with his arm drawn back. The quilt of family shirts hung over the loft rail by one corner. On the shelf over her desk the shoebox sat where it sat, *STUBS* in marker on the end of it, and round it and across the closet door went the Post-its, yellow and pink, in her big round hand: *PRACTICUM 7:45. CALL MAMAW. FORMAL FRI!!! BUS 5:30. NAPKINS.*" },
    { t: 'p', text: "She stepped out of the heels in the doorway and went down three inches, and said “*Oh,*” to the floor, with feeling, and walked across the braided rug in her stockings to put the little bag on the desk." },
    { t: 'p', text: "“That was fun, right?”" },
    { t: 'p', text: "She said it with her back to him, taking the gold badge off the strap of the dress and setting it in the dish where it lived. Light. Quick. The way you would say it about a movie on the way out to the car." },
    { t: 'choice', id: 's4e6c10_fun', style: 'dialogue', prompt: "*“That was fun, right?”*", options: [
      { tag: 'Agree', text: "“It was fun.”",
        fx: { flag: { s4e6Fun: 'fun' }, log: "Wed Apr 7, Teter. Kelsey asked if dinner was fun. I said it was." },
        blocks: [
          { t: 'p', text: "“It was fun.”" },
          { t: 'p', text: "“It was *so* fun,” Kelsey said, to the dish." }
        ] },
      { tag: 'Her', text: "“You were the best thing at that table.”",
        fx: { flag: { s4e6Fun: 'best' }, log: "Wed Apr 7, Teter. Kelsey asked if dinner was fun. I told her she was the best thing at the table." },
        blocks: [
          { t: 'p', text: "“You were the best thing at that table.”" },
          { t: 'p', text: "Her hands stopped over the dish. Only for a second. Then she turned her head and gave it back to him over her shoulder, bright, quick: “The *duck* was the best thing at that table. I was a strong second. I’ll take second, to that duck.”" }
        ] },
      { tag: 'Kiss her', text: "Kiss her instead.",
        fx: { flag: { s4e6Fun: 'kiss' }, log: "Wed Apr 7, Teter. Kelsey asked if dinner was fun. I kissed her instead of answering." },
        blocks: [
          { t: 'p', text: "He crossed the rug and turned her by the shoulder and kissed her, once, lightly, on the mouth, in place of the word." },
          { t: 'p', text: "She kissed him back. She was smiling when she came away from it. “That’s a yes,” she said. “I’m writing down yes.” And she turned back to the dish." }
        ] }
    ] },
    { t: 'p', text: "He waited for it." },
    { t: 'p', text: "She asked things twice. It was a rule of hers; she had told it to him in January, in this room, as a thing he ought to know going in. *I ask stuff twice. Third time you just tell me.* He had been asked twice whether he was hungry and twice whether he was mad and twice, once, in a barn, what he was going to be. He stood on her rug with one hand on the back of her desk chair and waited for the second *right?*" },
    { t: 'p', text: "It did not come. She took the bobby pins out of the side of her hair, one, two, three, and laid them in the dish with the badge." },
    { t: 'p', text: "“The *bread,*” she said instead. “Okay. I’m going to think about that bread. It was *warm,* bud, they *warm* it, somebody’s whole job back there is the bread being warm. And her *earrings.* Did you see? Her sister *makes* them. Out of glass from the *lake.* I’m going to find out if she sells them, I’m going to get Linds a pair for graduation.” She was moving the whole time: the cardigan onto its hook, the stockings peeled off, one leg and then the other, standing on one foot, and dropped in the hamper. “And *Reid.* Doing the *voice.* On the toast. I about *died.* He sounded like the guy who does the ads for the Chevy place.”" },
    { t: 'p', text: "Three things. She held up no fingers, but he counted them. All three were true. He had been there for all three, and she had liked them, every one, exactly as much as she said." },
    { t: 'p', text: "He pulled out her desk chair and sat down on it to get his shoes off." },
    { t: 'choice', id: 's4e6c9_restroom', style: 'dialogue', prompt: "The four minutes. The two of them coming back up the hall.", options: [
      { tag: 'Ask', text: "“What was so funny? You and Caroline.”",
        fx: { flag: { s4e6Restroom: 'ask', restroomUnknown: true }, log: "Wed Apr 7, Teter. Asked Kelsey what she and Caroline were laughing at. Girl stuff." },
        blocks: [
          { t: 'p', text: "“What was so funny?” he said, to his shoelace. “You and Caroline.”" },
          { t: 'p', text: "She came across the rug barefoot. She bent, with her hands on her knees, and kissed him on the jaw, at the hinge of it, a small firm kiss like a stamp." },
          { t: 'p', text: "“*Girl* stuff,” Kelsey said." },
          { t: 'p', text: "The same two words. The same click. She was smiling at him from about eight inches away, with all of her freckles, and there was nothing in the smile to push against." },
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "“Okay,” she agreed, and straightened up." }
        ] },
      { tag: 'Leave it', text: "Don’t ask.",
        fx: { flag: { s4e6Restroom: 'leave', restroomUnknown: true }, log: "Wed Apr 7, Teter. Didn't ask Kelsey what she and Caroline were laughing at. She didn't say." },
        blocks: [
          { t: 'p', text: "He did not ask. He had the question, whole, in his mouth, and he bent over his shoelace with it." },
          { t: 'p', text: "She did not tell him. She had told him about the bread and the earrings and the voice; she told him, now, that the server’s name was Corinne, which was *so* pretty; and four minutes of the evening stayed exactly where she had left them at the restaurant, with two words on the lid. *Girl stuff.* She had said it to Reid. She had not said anything to Wes at all." }
        ] }
    ] },
    { t: 'p', text: "He had the left shoe untied and the heel of it in his hand when he noticed that she had stopped talking." },
    { t: 'p', text: "He looked up." },
    { t: 'p', text: "She was standing in front of the chair in the blue dress, barefoot, with her hair coming down on the side where the pins had been and the colored lights behind her. She was not smiling. She was not doing anything with her face at all. He had seen her look at a ball that way, across a net, in the half second after it left the other hand, when there was nothing in her yet but where it was going." },
    { t: 'p', text: "She stepped in between his knees and took his face in both hands and kissed him." },
    { t: 'p', text: "It was not a hello. There was no lead-in to it, no grin against his mouth, nothing said. She kissed him hard, open, with her fingers pushed back into his hair and her thumbs on his cheekbones, holding his head where she wanted it, and when he got his hands onto her waist she made a sound into his mouth, low, and came down astride his knees on the desk chair with the skirt of the dress riding up her thighs. The shoe fell out of his hand." },
    { t: 'if', cond: "f.s4e6Wear==='church'", then: [
      { t: 'p', text: "She had the tie off him by then, the knot yanked loose and the whole gray length of it pulled out from under his collar and dropped. Then the buttons, from the top, fast, not looking. She pushed the shirt back off his shoulders and put her mouth on his neck, and her teeth, a little, and he felt his whole body answer her before he had decided anything." }
    ] },
    { t: 'if', cond: "f.s4e6Wear==='tie'", then: [
      { t: 'p', text: "She had the tie off him by then: two fingers in the knot, down, the loop of it over his head, dropped. Then the buttons, from the top, fast, not looking. She pushed the shirt back off his shoulders and put her mouth on his neck, and her teeth, a little, and he felt his whole body answer her before he had decided anything." }
    ] },
    { t: 'if', cond: "f.s4e6Wear!=='tie' && f.s4e6Wear!=='church'", then: [
      { t: 'p', text: "She had his shirt open by then. She did the buttons from the top, fast, not looking, and pushed it back off his shoulders and put her mouth on his neck, and her teeth, a little, and he felt his whole body answer her before he had decided anything." }
    ] },
    { t: 'p', text: "Then she stood up off him, as suddenly as she had sat." },
    { t: 'p', text: "She reached under her own arm and found the zipper and took it down. She did that slowly. It was the only slow thing. She drew the straps off her shoulders and stepped out of the dress, one foot and the other, and held it up by the straps and shook it once, and when he stood she laid it over the back of the desk chair, and squared the shoulders of it on the chair’s shoulders, and smoothed the skirt down flat with the side of her hand so that it would not crease." },
    { t: 'p', text: "“Thank you,” she said to it. Very low. Not for him." },
    { t: 'p', text: "She turned round. A white strapless bra, plain, and white underwear, and the line across her chest where the freckles stopped. She unhooked the bra herself and let it go on the rug. Her breasts were small and high and the nipples were already tight, and she did not wait to be looked at; she came against him, skin on his skin, and got his belt open, and his fly, and shoved his pants down off his hips with both hands, and took hold of him through his shorts, and he was hard, and she closed her fist on him and breathed out, once, against his chest." },
    { t: 'p', text: "He got out of the rest of it somehow, the pants, the other shoe. She helped, impatiently, with her foot." },
    { t: 'p', text: "Then she took his left wrist in both her hands." },
    { t: 'p', text: "He thought for a second that she was going to pull him to the ladder by it. She turned it over instead, the inside up, and found the buckle, and worked the strap back out of its worn hole with her thumbnail. She did not look at his face. She slid the Hamilton off over his hand and reached past him, and set it on the shelf above the desk, face up, beside the shoebox, where it could not knock on anything." },
    { t: 'p', text: "Then her hand came back. It closed round his wrist where the watch had been: her thumb in the groove the strap had worn there, her fingers meeting her thumb on the other side. It was warm. It was not a light hold." },
    { t: 'p', text: "She got the drawer open with her other hand, and what she wanted out of it, and pushed it shut with her hip. And she took him up the ladder like that, backward, pulling him, one hand on the rail and one hand on him. The third rung said what it always said. Neither of them laughed at it." },
    { t: 'p', text: "The loft: the mattress, the pillow, eighteen inches of air and then the ceiling, with the little colored stars on it. She lay back and pulled him down onto her by the wrist and by the back of his neck. There was no room up there to be anywhere but on her, and she wanted him on her; when he took his weight on his elbows she got an arm round his back and brought him down again, flat, all of him, chest to chest, so that he could feel her heart going under her ribs." },
    { t: 'p', text: "She kissed him as if she were arguing. Her mouth would not leave his. He got his free hand down between them and under the white cotton and she was wet, more than wet, and she pushed up into his fingers at once, hard, with a sound through her nose, and then pulled his hand away by the forearm, *no,* not that, and hooked her thumb in her underwear and shoved it down and off one leg and left it on the other ankle." },
    { t: 'p', text: "She tore the packet with her teeth, because her other hand was busy. She did not make a thing of it. She put it on him one-handed, quickly, by feel, her eyes on his, and then she took hold of him and put him where she wanted him and lifted her hips, and he went into her in one long push, all the way, and her whole body closed on him like a hand." },
    { t: 'p', text: "Her breath came out against his ear. Not a word." },
    { t: 'p', text: "He began to move, and she would not let him set it. She set it. She had her knees up along his ribs and then one leg came round him and her heel went into the back of his thigh, just under the muscle, and drove him in, harder than he would have gone, and again, and again, a rhythm with no play in it. The loft knocked on the wall. Her free hand was at the back of his neck, in his hair, gripping; her mouth was open on his shoulder, on his collarbone, on his throat, with the edge of her teeth in it. Every time he drew back she came up off the mattress after him and closed the inch." },
    { t: 'p', text: "It was good. God, it was good; he was nineteen, and she was strong and slick and hot all round him and pulling him in." },
    { t: 'p', text: "He slowed. He did it on purpose. He lifted his head and held himself still, deep in her, and looked down at her face in the colored light, because he wanted to see her." },
    { t: 'p', text: "Her eyes were open. For one moment she looked straight back up at him, and her face had nothing ready on it, nothing prepared; and then she shut her eyes. She shut them tight, and turned her head a little on the pillow, and said it." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "Once. Quietly. Not *bud,* not the shouted one; the name she saved for when she meant a thing. It was not a question and it was not his cue. Her heel came into the back of his thigh again." },
    { t: 'p', text: "So he gave her what she was asking for with every part of her but her mouth. He put his face down into her neck and his weight on her and went into her hard and steadily and did not stop, and she wrapped herself round him, both legs now, locked at the ankles, her arm across his back, and held on. She was making a sound on every stroke, small, in her throat, that he had never heard from her. He felt it start in her: her thighs beginning to shake against his hips, the catch in her breathing, her whole body pulling tight as a strung bow under him. She came hard. She came with her mouth pressed open against his shoulder and no sound at all, clenching round him in deep pulls, over and over, and she did not let go for any of it; she gripped him through it with her arms and her legs and her hand, tighter the further it took her." },
    { t: 'p', text: "He went after her. He could not have done anything else. It came up through him from the soles of his feet and he drove into her one last time and stayed, emptying, with his teeth set and his forehead on the pillow beside her ear, and her legs held him there until it was over, and then went on holding him." },
    { t: 'p', text: "For a while neither of them moved. His heart was going like something shut in a box. Hers was going against it." },
    { t: 'p', text: "His right hand wanted his left wrist." },
    { t: 'p', text: "He felt it go. It went on its own, as it always did, up across the pillow. It found the back of her hand. Her fingers were there. They had been there the whole time, he understood, through all of it, since the desk: closed round his bare wrist, exactly where the watch went, with her thumb in the groove. There was no room under them for anything of his. His hand lay on top of hers for a second, and then he took it away and put it on her hair." },
    { t: 'card', kind: 'time', text: "10:52 PM" },
    { t: 'p', text: "She let him move off her at last, a little, to one side. He dealt with what had to be dealt with, one-handed, awkwardly, over the edge of the loft, and she waited for him to finish, and did not help, and did not give him his other hand back to do it with." },
    { t: 'p', text: "“Hi,” she said, when he lay down again. Her eyes were half shut. It was her own voice, the ordinary one, a little hoarse, friendly." },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“I’m so *full,*” Kelsey said. “I ate a whole *duck.*” She laughed, one breath of it, through her nose. “Tell Reid I said thank you again. I only said it about four times.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "“It was the best dinner I’ve ever been to.” She said it plainly, to the ceiling, like a thing going into a box to be kept. Then she turned over." },
    { t: 'p', text: "She turned onto her side, away from him, toward the wall, as she always did to sleep; and she took his arm with her. She drew it over her waist like the edge of a blanket and tucked the hand of it up under her chin, and her own hand stayed where it was, round his wrist. He moved in against her back because the arm did not leave him anywhere else to be." },
    { t: 'p', text: "After a minute she reached down, without opening her eyes, and found the corner of the quilt on the rail and pulled it up over both of them: the Little League square, the flannel, half of *FRANKLIN.* She did that with her right hand. The left did not come off his wrist to help." },
    { t: 'p', text: "Her breathing went long. It did it the way it always did, all at once, between one breath and the next; she slept like a switch. He felt her go. Her shoulders let down against his chest. Her knees loosened. The foot that had been hooked back over his ankle went heavy and slid off. Everything in her that had been holding anything let it go, one thing after another, down the length of her." },
    { t: 'p', text: "Except the hand." },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "Bree’s clock radio was on Bree’s desk, below and to the left, and he could see the red numbers of it from the loft if he lifted his head an inch. He lifted his head an inch every so often. He did not sleep." },
    { t: 'p', text: "The hand had not changed. He kept expecting it to. People’s hands come open when they sleep; he had seen hers do it, on a beach towel, on a bus, the fingers uncurling one at a time. Tonight they stayed. Her thumb lay in the groove on the inside of his wrist, over the pulse, and her four fingers lay across the back of it, and the grip was the grip of somebody awake. It was the hand she hit with. He could feel the ridge of callus at the root of each finger, and the heat of her palm, and under her thumb his own pulse, going, counted by nobody." },
    { t: 'p', text: "On the shelf over the desk, six feet away and a little below him, the Hamilton lay on its back beside the shoebox. He could not see its face from here. He could hear it, when the building was quiet, if he listened." },
    { t: 'p', text: "Somebody ran water down the hall. A door. A girl laughing on the stairs, and another girl telling her to shut up, and both of them laughing. The Christmas lights went on making their small stars. Kelsey breathed, slow and even and deep, with her back against him and her hair in his mouth, completely gone." },
    { t: 'p', text: "He lay on his side in the eighteen inches under her ceiling, with his arm over her and his wrist in her hand, and looked at the back of her head, and at the place where the freckles on her shoulder stopped." },
    { t: 'p', text: "The red numbers said 12:02. They said 12:15. They said 12:26." },
    { t: 'card', kind: 'time', text: "Thu Apr 8 · 12:38 AM" },
    { t: 'p', text: "At 12:38 he took his wrist out of her hand." },
    { t: 'p', text: "He did it one finger at a time. He used his right hand. He began with the smallest finger, because it was holding least: he got the tip of his own finger under it and lifted it, and waited. Her breathing did not change. Then the next. Then the middle finger, which was strong, and came up slowly, like a latch. Then the first. Last, the thumb; he turned his wrist a quarter turn under it, away from the groove, and drew it out." },
    { t: 'p', text: "Her hand stayed open in the air for a moment where his wrist had been. Then it closed. It closed on the quilt, on a fold of somebody’s Little League shirt, and drew that in under her chin, and held it." },
    { t: 'p', text: "She did not wake." },
    { t: 'p', text: "He went down the ladder. He stepped over the third rung. He found his clothes on the rug by the lights and put them on, the pants, the shirt, the shoes, sitting on the edge of the braided rug to tie them so that the chair would not creak under the dress. Then he stood, and reached up to the shelf over her desk, beside the shoebox, and took the Hamilton down, and put it on his left wrist in the dark, and ran the strap through to the worn hole, and buckled it." },
    { t: 'p', text: "It said 12:41. He opened her door, and went out, and closed it behind him until it caught." }
  ],
  next: 'one_am'
});
