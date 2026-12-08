// S3E10 third_street — "Sticker" — TIER-1 (Group B, Kelsey). Fri Mar 5, 10:20 PM - Sat Mar 6, 8:10 AM. Heat 5 (explicit; happy).
// THIRD STREET (~850): the sidewalk; boyfriends with roses in cellophane; Wes under the light by the mailbox (her promise) with a
// grocery-store sunflower, the price sticker still on ("the grocery store on Third", unbranded). Kelsey fourth out, in white, the
// badge new on her dress; she sees the sunflower before him; both hands over her mouth; peels the sticker and keeps it on the inside of
// her wrist (bible). VERBATIM: "I can't tell you *anything.* It was so *pretty.* I cried on Tori. Lindsay cried on *me.*"
// e10c7_sidewalk (sidewalkQ secret|one|lindsay; canon lindsay: "I have allergies."). Tori: "PROJECT." Lindsay: take her home before
// she cries on you too. "Too late." Nothing of the ritual is described; she tells nothing.
// TETER 11:05 (lead-in ~450): Bree's Post-it; the sunflower into the Gatorade bottle with the others; THE BADGE (bible): pinned to his
// shirt, looked at, taken back: "Nope. That's four years of dues." On the desk, square, like a coin. His phone face down; hers in the
// basket. EXPLICIT PASSAGE (from "She turned her back to him" to "“Love you,” he said." inclusive; ~1,400 words): BOTH ARE ADULTS
// (Kelsey b. Jun 14, 1991, 18; Wes b. Mar 9, 1991, 18). Fully explicit, anatomically frank, joyful; jokes early (the zipper, the
// comforter, "a party"), none at the end; the sticker stays on her wrist; the watch stays on; condom from her drawer. "Love you" both
// ways. No consent-formula beat. No duration phrasing reaching before 18. NO CAROLINE INTERIOR. No telephone lights.
// SATURDAY 7:40 AM (~350): daylight; the sticker crooked; the pastIt sentence (§4.4 rule 3/4), sincere, uncorrected; pastIt +1.
// "*Pretzels,*" for no reason. 8:10: the walk to Third Street; the badge on her coat; phones back at brunch "like *prisoners.*"
// Flags kInitiated, sunflowerKept, sidewalkQ. No meter (Kb 26 end line; Kt 18 hold). "bud" three times at most.
PART('third_street', {
  title: "Sticker",
  location: "Third Street, outside Alpha Delta Tau · Teter Quad, Kelsey’s room",
  time: 'Fri Mar 5, 2010 · 10:20 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The sunflower had cost two dollars and ninety-nine cents at the grocery store on Third, and the sticker said so, orange, on the cellophane, a little crooked, where the girl at the register had put it back after she scanned it. She had asked him if he wanted the sticker off. He had said no. She had looked at him the way people at registers look at you at ten at night, and let it be." },
    { t: 'p', text: "There was a light by the mailbox in front of the Alpha Delta Tau house, a tall old one on a black pole, and he was under it." },
    { t: 'p', text: "There were a dozen of them on the sidewalk, more or less in a line, as if somebody had told them to make one and then gone inside. Boyfriends. They had the same coat, more or less. They stood with their hands in their pockets or holding things. Most of what they were holding was roses, red, in long cellophane cones with ribbon at the bottom and baby’s breath in the top, and one guy had a teddy bear holding a smaller rose, and was aware of it, and stood a little apart. The guy next to Wes had a dozen red in the cellophane and a fraternity jacket from a house up the street. He looked at the sunflower. He looked at the sticker on the sunflower. He looked at Wes." },
    { t: 'p', text: "Wes held it up a little higher, the way you hold a torch going into a cave, and looked at the door." },
    { t: 'p', text: "The house was lit in every window. Nothing came out of it. Now and then something went up behind the glass that might have been singing, or might have been fifty women laughing at once, it was hard to tell through brick; and then it went quiet again, and the line of boyfriends shifted its feet and said nothing, like men outside a hospital. A car went by on Third and slowed to look at them and went on." },
    { t: 'p', text: "At 10:26 the door opened." },
    { t: 'p', text: "They came down the steps in white. All of them in white, dresses, every kind of white dress, and every one of them crying or laughing or both, holding each other by the elbow and the hand, in pairs and threes, as if the steps were steeper than steps are. The porch light lay over the whole lot of them. Somebody shrieked a name on the sidewalk and somebody else ran." },
    { t: 'p', text: "Kelsey was the fourth one out." },
    { t: 'p', text: "She came out in a white dress with short sleeves, in March, with her arms bare, and stopped on the top step to look for the light by the mailbox, the way she had said she would. She saw the sunflower before she saw him. He watched it happen. Her eyes went to the light and found the sunflower in it, the big yellow face of it held up over all the roses, and both her hands came up and went over her mouth, flat, one over the other." },
    { t: 'p', text: "Then she came down the steps two at a time in her good shoes and ran at him." },
    { t: 'p', text: "He got the sunflower out of the way just in time. She hit him at full speed, the way she went into a ball at the net, all of her, and he took a step back to hold it and held it, and she had her arms round his neck and her face in his collar and she was crying, laughing and crying, and saying something into his coat that was not words yet. She smelled of candle smoke and hairspray and somebody else’s perfume. There was a pin on her dress, over her heart, new, gold, so new it caught the streetlight like a coin in a fountain." },
    { t: 'p', text: "She stood back. She took the sunflower out of his hand with both of hers and looked at it close up. She found the sticker. She laughed out loud, wet, at the sticker, and picked at the corner of it with her thumbnail until it came, and peeled it off the cellophane whole, carefully, the way you peel a stamp, and turned her left hand over and stuck it to the inside of her wrist, over the veins, and pressed it down with her thumb." },
    { t: 'p', text: "$2.99, on Kelsey Arnett, in white, under a streetlight on Third Street." },
    { t: 'p', text: "“I can’t tell you *anything,*” she said. “It was so *pretty.* I cried on Tori. Lindsay cried on *me.*”" },
    { t: 'set', fx: { flag: { kInitiated: true, sunflowerKept: true } } },
    { t: 'choice', id: 'e10c7_sidewalk', style: 'dialogue', prompt: "*She can’t tell you anything.*", options: [
      { tag: 'Secret', text: "“Don’t tell me. I like it secret.”",
        fx: { flag: { sidewalkQ: 'secret' }, log: "Fri Mar 5. Third Street. Told Kelsey not to tell me. I like it secret." },
        blocks: [
          { t: 'p', text: "“Don’t tell me,” he said. “I like it secret.”" },
          { t: 'p', text: "“Good, because I *can’t,*” Kelsey said, “and also I *would.*” She kissed him, hard, sunflower and all, the cellophane crackling between them, in front of everybody on Third Street, and the guy with the teddy bear looked away politely." }
        ] },
      { tag: 'One thing', text: "“Tell me one thing that isn’t.”",
        fx: { flag: { sidewalkQ: 'one' }, log: "Fri Mar 5. Third Street. Asked Kelsey for one thing that wasn’t secret." },
        blocks: [
          { t: 'p', text: "“Tell me one thing that isn’t.”" },
          { t: 'p', text: "She thought very hard. She shut her eyes to do it, with the sunflower held against her chest, and went through the whole night behind them like a girl going through a closet. Her mouth moved. She opened her eyes." },
          { t: 'p', text: "“There were snacks after,” she said. “Pretzels. That’s *public information.*”" }
        ] },
      { tag: 'Lindsay', text: "“Did Lindsay really cry?”",
        fx: { flag: { sidewalkQ: 'lindsay' }, log: "Fri Mar 5. Third Street. Asked Kelsey if Lindsay really cried." },
        blocks: [
          { t: 'p', text: "“Did Lindsay really cry?”" },
          { t: 'p', text: "“*Bud.*” She gripped his arm. “She cried so hard she had to sit on the *stairs.* She’ll deny it. Ask her. She’ll deny it to your *face.*”" },
          { t: 'p', text: "Lindsay was two steps behind her on the walk, in white, with her coat over her arm and her mascara gone entirely, as if it had been a rumor. She did not break stride." },
          { t: 'p', text: "“I have allergies,” Lindsay said." }
        ] }
    ] },
    { t: 'p', text: "Somebody hit him from the side." },
    { t: 'p', text: "It was Tori. He knew her from the Union table and Kelsey’s phone, a tall girl with a lot of dark hair and a face that had been crying since about seven o’clock and had no plans to stop. She hugged him without any warning, round the middle, pinning his arms, and squeezed, and said into his shoulder, with tremendous feeling, “*PROJECT.*”" },
    { t: 'p', text: "Then she let him go and hugged Kelsey, and then both of them together, and then went off down the sidewalk to hug somebody else’s boyfriend, who took it well." },
    { t: 'p', text: "Lindsay had her coat on now. She looked at her sister, who was holding a sunflower with a bare wrist and a price sticker and crying freely again in the March air, and then at Wes, as one adult to another." },
    { t: 'p', text: "“Take her home,” Lindsay said, “before she cries on you too.”" },
    { t: 'p', text: "“Too late,” said Kelsey, and did." },

    { t: 'card', kind: 'location', text: "Teter Quad · 11:05 PM" },
    { t: 'p', text: "There was a yellow Post-it on the door, pressed down at all four edges. *SHAYNA’S TILL SUNDAY. SISTER!!! — B.* Kelsey read it and kissed it, the Post-it, and went in." },
    { t: 'p', text: "The room was warm. The radiator had been going all evening with nobody in it. There were five sunflowers now, Tori’s five, in the boot and the stolen vase and the Gatorade bottle, crowded two and three together, all of them turned toward the window as if waiting on news. Kelsey stood the new one in the Gatorade bottle with the two already in it, and it was the shortest and it leaned, and the sticker-shaped clean place on its cellophane caught the lamp. She looked at it for a second with her head on one side. Then she turned round." },
    { t: 'p', text: "She was still in the white dress. She came across the room to him with her hand already at her chest, and unpinned the badge from the dress. It took her two tries; her fingers were shaking a little, with the night, and she laughed at them. Then she took hold of the front of his shirt, the blue button-down, and pinned it on him, over the pocket, carefully, with her tongue in the corner of her mouth like a girl doing a corsage at a prom she has thought about for years." },
    { t: 'p', text: "She stood back and looked at it there." },
    { t: 'p', text: "It looked very small on him, and very gold, and entirely wrong, and she looked at it there for a long second." },
    { t: 'p', text: "Then she unpinned it again." },
    { t: 'p', text: "“Nope,” she said. “That’s four years of dues.”" },
    { t: 'p', text: "She put it on the desk, square, by itself, the way you put a coin down on a counter when you are paying exactly. His phone was beside it, face down, where he had put it when they came in. Hers was in a basket on Third Street until brunch. She tapped the badge once with one finger, to be sure it was there." },

    { t: 'p', text: "She turned her back to him and swept her hair up off her neck with both hands and held it there." },
    { t: 'p', text: "“Zipper,” she said. “Tori did it up. Tori does things up like she’s *mad* at them.”" },
    { t: 'p', text: "It was a long zipper with a hook and eye at the top. The hook took him a while. The zipper took longer. It came down three inches and stuck in the fabric, and he worked it back up a half inch and down again, and it stuck again, and she began to laugh, holding her hair up, her shoulders going." },
    { t: 'p', text: "“Don’t *break* it. I have to wear it in the *composite.*”" },
    { t: 'p', text: "“I’m not breaking it.”" },
    { t: 'p', text: "“You’ve got your tongue out. I can *hear* you’ve got your tongue out.”" },
    { t: 'p', text: "It gave. It went all the way down her back in one long pull to the base of her spine, and the white fell open on either side, and he put his mouth on the knob of bone at the top of her back where the hook had been and left it there, and she stopped laughing. She let the dress go off her shoulders, and it slid down her and caught at her hips and went, and she stepped out of it and laid it over the desk chair with great care, smoothing it, because of the composite. Then she turned round in her bra and underwear, which were white too, plain cotton, and he laughed at that, softly, and she said, “It’s a *theme,*” and pulled his face down." },
    { t: 'p', text: "She undid his shirt by herself while she kissed him, top button to bottom, fast, and pushed it off his shoulders and let it fall where it fell. His belt. His jeans. He stepped out of them and his shoes at once and nearly went over, and caught himself on the desk, and the badge jumped, and she put it back square and laughed into his chest. His watch was still on. The sticker was on her wrist, orange against the white of the inside of her arm." },
    { t: 'p', text: "She looked up at the loft. Then she reached up and took hold of the comforter and pulled, and it came down over the rail in a long slither, the pillow with it, and landed in a heap on the carpet between the desk and the radiator." },
    { t: 'p', text: "“The loft is for *sleeping,*” she said. “This is a *party.*”" },
    { t: 'p', text: "She kicked it flat and got down on it on her knees and held her hand up to him, the sticker side." },
    { t: 'p', text: "He knelt with her. She got her bra off herself, one-handed, flinging it in the direction of Bree’s side of the room. He put his mouth on her breast and she put her hand on the back of his head and held it there, and let her breath out, and lay back, slowly, pulling him with her, until she was on the comforter in the lamplight with her hair spread out round her and he was over her, kissing his way down." },
    { t: 'p', text: "She lifted her hips for him and he took her underwear off down her legs and over her feet. She was still laughing a little, at nothing, at the night, and then she stopped. He kissed the inside of her knee and the inside of her thigh, slowly, higher, and she spread her legs for him wide on the comforter and put one heel up on the edge of the radiator cover, and he put his mouth on her." },
    { t: 'p', text: "She was soaked. He spread her with his fingers and licked into her, long and slow, from the opening of her up through her lips to her clit, and closed his mouth on her clit and sucked, gently, and she said “*Oh,*” loudly, to the ceiling. Bree was gone. She could be as loud as she liked, and she found that out right there, delighted, and said it again, louder. He did it again. He kept doing it. He slid two fingers into her, curled them up toward him, and felt her clench round them, slick and hot, and her hips came up off the comforter into his mouth." },
    { t: 'p', text: "Her hand was in his hair. The other one, the left, was flat on the carpet beside the comforter, fingers spread, and he could see the sticker on her wrist when he opened his eyes, orange, rising and falling with her pulse." },
    { t: 'p', text: "“*Wes.* Wes. Don’t stop, don’t—”" },
    { t: 'p', text: "He didn’t. She came with her heel pressing hard into the radiator cover and her thighs closing on his head and her hand in his hair holding him exactly there, and she cried out, a long, high, unembarrassed sound, and her whole body pulled tight under his mouth and shook, and he felt it on his fingers, the hard rhythmic grip of her, again and again, and he kept his tongue on her softly through every one of them until she pushed his head away, laughing, breathless, saying “Okay, *okay,* oh my *God.* That’s one.” She said it to the ceiling, panting, with enormous satisfaction. “Don’t let it go to your head.”" },
    { t: 'p', text: "He came up her body and she pulled him down and kissed him with her mouth open, tasting herself on him, and did not care, and reached sideways without looking, the way she always did, into the bottom desk drawer, and found the packet by feel and tore it with her teeth." },
    { t: 'p', text: "She pushed him over onto his back on the comforter. She knelt between his legs and took his cock in her hand. She stroked him slowly, once, twice, looking at him, root to tip, her thumb sliding over the head where it was wet, and watched his face change. Then she rolled the condom down onto him, carefully, both hands, and she was not laughing now." },
    { t: 'p', text: "“Come here,” she said, and lay back, and opened her knees, and pulled him over her." },
    { t: 'p', text: "He pushed into her slowly. She was swollen and slick from coming and she took him in all the way in one long slide, and they both made a sound at the same time, low, and she wrapped her legs round the backs of his thighs and held him there, deep, all the way in her, and didn’t let him move. She held him inside her and looked up at him from very close." },
    { t: 'p', text: "Then she let him move." },
    { t: 'p', text: "He went slow at first, long strokes, drawing almost all the way out of her and sinking back into the tight wet heat until his hips met hers, and she met every one of them, lifting into it. Her hands were on his back. Then on his ass, pulling him in, harder, telling him with her hands. He gave it to her harder. The comforter slid on the carpet, and her head knocked softly against the radiator cover, and she put a hand up flat on it to brace herself and said “*Yes,*” and “*Yes,*” and then nothing, only breath." },
    { t: 'p', text: "He could feel all of her: the ridged clutch of her every time he sank in, the drag of her when he pulled back, the wet sound of it under the radiator’s tick, her breasts moving with every thrust, the sweat starting between them. Her face was turned up into the lamplight, open, flushed down her throat and her chest, and she was looking at him the whole time." },
    { t: 'p', text: "He got a hand between them and found her clit with his thumb and circled it, and her eyes went wide, and her back came up off the floor." },
    { t: 'p', text: "She came again with him inside her. It took her by surprise; he saw it on her face, and she clamped down on him so hard and so rhythmically, pulse after pulse, that he had to stop moving and just hold still in her and feel it, every one of them working the length of his cock, while she held on to him with her arms and her legs, and gasped against his neck." },
    { t: 'p', text: "When she could, she moved her hips under him, once, slowly. An invitation. He was very close." },
    { t: 'p', text: "He moved in her again, deep and steady, his face down in her neck, her hair in his mouth, and it built and built in the base of his spine, and she held him with her legs and said his name into his ear, quietly, the way you say a word you are sure of, and he came, pushing as deep into her as he could go, in long hard pulses that went through him all the way to his hands. She held him through it. She held him through all of it, and after, while he shook." },
    { t: 'p', text: "He lay on her, his weight on his elbows, still inside her, breathing into the comforter beside her ear. Her fingers moved up and down his spine. The radiator ticked." },
    { t: 'p', text: "She turned her face to his." },
    { t: 'p', text: "“Love you,” she said." },
    { t: 'p', text: "“Love you,” he said." },

    { t: 'p', text: "Afterward he dealt with the condom, and she got the comforter back up over the rail by standing on the desk chair, naked, with the white dress clutched in one hand so it would not get stepped on, and handed it up, and climbed up after it, and he turned off the lamp and climbed up after her. She lay down with her back against his chest and found his right hand in the dark and pulled it over her and held it against her breastbone, the way she did. The sticker was on the wrist that held it. He could feel the edge of it under his thumb." },
    { t: 'p', text: "She was asleep in a minute. Under them on the desk the badge sat square in the dark, and beside it his phone lay face down and did not light, and the six sunflowers looked at the window." },

    { t: 'card', kind: 'time', text: "Saturday · 7:40 AM" },
    { t: 'p', text: "Light came through the blinds in bars and lay across the loft and the wall and the ceiling, a flat, plain March light, white, nothing in it. Bree’s side of the room was empty, the bed made with hospital corners from Thursday, the alarm clock’s place on her shelf a clean square in the dust." },
    { t: 'p', text: "Kelsey was asleep on her stomach with her face in the pillow and one arm hanging over the edge of the loft. The sticker was still on her wrist. It had gone crooked in the night, one corner up, and the orange had worn a little, and $2.99 hung over the edge of the bed in the morning light, upside down." },
    { t: 'p', text: "He lay on his back and looked at the ceiling, at the light on it, and was awake all at once, the clean, total way you sometimes are on a Saturday with nothing in front of you. It was over, the other thing, and had been for a while; he could say it plainly now, in daylight, with nothing in him but coffee he had not had yet, and it was true." },
    { t: 'set', fx: { stat: { 'pastIt': 1 } } },
    { t: 'p', text: "Kelsey woke. She did it the way she did everything, all at once. She lifted her face off the pillow with her hair across it and her eyes still shut, and said, with great conviction, to nobody:" },
    { t: 'p', text: "“*Pretzels.*”" },
    { t: 'p', text: "Then she opened her eyes and looked at him, and he looked at her, and they both began to laugh, and could not stop, and did not know what at, and she put her face back in the pillow and laughed into it with her shoulders shaking and the crooked sticker going up and down over the edge of the loft." },

    { t: 'card', kind: 'time', text: "8:10 AM" },
    { t: 'p', text: "She had to be at the house for brunch at nine. She put on jeans and a sweatshirt of his, and her coat, and stood at the desk for a moment over the badge. Then she picked it up and pinned it on the coat, on the left side, high, and looked down at it there, and buttoned the coat round it so that it showed." },
    { t: 'p', text: "“We get our *phones back* at *brunch,*” she said on the stairs. “Like *prisoners.* They’re going to give them to us one at a time out of a *basket.* Everyone’s going to cry *again.*”" },
    { t: 'p', text: "He walked her to Third Street. It was early and gray and nobody was out, and the light by the mailbox was off, and the sidewalk where the boyfriends had stood was swept, as if none of it had happened. She stopped at the bottom of the front steps and turned round to him with the badge on her coat and the sticker on her wrist." },
    { t: 'p', text: "“Bye, mister.” She went up two steps, so she was taller. She kissed him from there, down, the badge catching on his zipper. “Go home. Sleep. You did good. You did so good.”" },
    { t: 'p', text: "She went in. The door shut. Behind it, at once, a whole house of women shrieked her name." }
  ],
  next: 'isaiah_forty'
});
