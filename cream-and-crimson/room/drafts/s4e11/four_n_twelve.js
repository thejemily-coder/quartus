// S4E11 four_n_twelve — "The Fence" — TIER-1 (Ruth Ann) — SET PIECE — her night — heat 4 [X-lite].
// Briscoe, the front desk; 4N-12. Wed Apr 28, 9:58 PM – Thu Apr 29, 12:50 AM. Wes, Ruth Ann; Trevor at the desk. Bottom bunk (Isaiah's) for the night; Wes's is the top.
// The desk: *ALL GUESTS MUST BE SINGED IN.* ("I do not think I will be."); YODER, R. A.; *1:00* in the margin. The room: Isaiah's
// tape *don't narrate.* Her terms at the threshold (Mervin Bontrager, the milk house, four minutes; no list; "I will tell you
// plainly."). Shoes heel to heel; cardigan in thirds. c7 s4e11c7_lamp (on | off | "Yours."): on in all three by the end. The hair:
// eleven pins. THE NIGHT: she directs; his shirt off; her dress open to the waist and the slip down, by her hands and then his; his
// mouth and hands on her breasts; astride his thigh, his hand at her THROUGH COTTON ONLY; she comes, startled, laughs twice ("It is
// on one page, with a diagram."); her hand on him through his jeans. Nothing off below either waist. HER LINE, c8 s4e11c8_fence
// (okay | side | hand): "That is the fence. I am not climbing it tonight..." He accepts on all; "You asked nothing twice."
// After: m10 s4e11m10_wind (she winds | he winds, she counts): "Twenty."; "It is still one."; the phone lights once and he does not
// pick it up: "That is about her hour." / "She called early." / "Yes. She would."; one pin wrong. 12:36 to Read; the vestibule; "It was
// correct. I mean that in the larger sense." He walks back alone, happy; one clause for the hour.
// NEVER: sex; nudity below the waist; "not yet"; "I love you"; "girlfriend"; Ruth Ann coy, giggling or frightened; Wes pressing or
// sulking; the E12 line (HELD); Caroline beyond the phone; Dani; a comparison; the amount going to none. Her interior never.
// Flags: raWednesday, raFence, watchWound, raSawPhone, s4e11Lamp, s4e11Fence. Stats: ruthann.bond +1 (19); ruthann.heat set 3.
PART('four_n_twelve', {
  title: "The Fence",
  location: "Briscoe Quad · the front desk · 4N-12",
  time: 'Wed Apr 28, 2010 · 9:58 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "She was two minutes early, and she was standing at the desk reading Trevor’s sign." },
    { t: 'p', text: "It was a new one, taped to the glass in marker. *ALL GUESTS MUST BE SINGED IN.* Ruth Ann stood on the tile in her long gray coat with her hands folded and read it once, and then, with care, a second time." },
    { t: 'p', text: "“I do not think I will be,” she said." },
    { t: 'p', text: "Trevor looked up from a paperback at her, and at the sign. Nothing happened in his face. He pushed the binder across." },
    { t: 'p', text: "She signed it herself, in blue ballpoint, in the upright hand that looked as if it had been learned on a slate. *YODER, R. A.* She printed the time. Then she studied the columns." },
    { t: 'p', text: "“Is there a line for when I intend to leave?”" },
    { t: 'p', text: "“There’s Out,” Trevor said. “You do Out when you’re out.”" },
    { t: 'p', text: "“I prefer to do it now.” She wrote *1:00* in the margin, small, outside the ruled column. “Good evening, Wesley. I am ready.”" },
    { t: 'card', kind: 'location', text: "4N-12" },
    { t: 'p', text: "He had put things away. He had put away a towel, a cereal bowl, the Sunday paper, and at one point, for no reason he could reconstruct, the stapler. The sheets on the bottom bunk were clean. It was Isaiah’s bunk, and Isaiah’s arrangement, because a top bunk with twenty-eight inches to the tile was no place to take anybody’s advice, and Wes had made it so that you could have bounced a quarter off it. There was a strip of masking tape on Isaiah’s own lamp, facing Wes’s side. *don’t narrate.*" },
    { t: 'p', text: "Ruth Ann stood in the door and looked at all of it. She had looked at a beer the same way on Saturday night, before she drank it." },
    { t: 'p', text: "“I have until one,” she said. She had not come in yet. “I have never been in a man’s room after supper. I was once in a milk house with Mervin Bontrager for four minutes in November, and it was not instructive.”" },
    { t: 'p', text: "“I have made no list. I considered a list. I decided that I would rather find out, and tell you when I have found the edge of it. I will tell you plainly. You will not have to guess.”" },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "She came in, and he shut the door. She stepped out of the flat brown shoes and set them under his desk chair, heel to heel. She took off the cardigan and folded it in thirds and laid it on the seat. Under it she had on a dark blue dress with small buttons down the front to the waist. Her arms were bare to the elbow. He had never seen her arms." },
    { t: 'set', fx: { flag: { raWednesday: true } } },
    { t: 'p', text: "She put one finger on the neck of his desk lamp." },
    { t: 'p', text: "“The lamp. On or off. I have a preference, and I would like yours first.”" },
    { t: 'choice', id: 's4e11c7_lamp', style: 'dialogue', options: [
      { tag: 'On', text: "“On.”",
        fx: { flag: { s4e11Lamp: 'on' }, log: "Wed Apr 28, 4N-12. Ruth Ann asked about the lamp. I said on. So did she." },
        blocks: [
          { t: 'p', text: "“On.”" },
          { t: 'p', text: "“Good.” She took her finger away. “That is mine also. I was raised to do things by lamp. I do not see why this should be the exception.”" }
        ] },
      { tag: 'Off', text: "“Off.”",
        fx: { flag: { s4e11Lamp: 'off' }, log: "Wed Apr 28, 4N-12. Ruth Ann asked about the lamp. I said off. She overruled me inside a minute." },
        blocks: [
          { t: 'p', text: "“Off,” he said. He thought it would be easier for her." },
          { t: 'p', text: "She turned the switch. The room went to the gray of the parking-lot lights through the blinds. She stood in it for perhaps ten seconds. He could hear her thinking it over." },
          { t: 'p', text: "“No,” said Ruth Ann, and turned it on again. “Thank you for yours. I have tried it. I was raised to do things by lamp. I do not see why this should be the exception.”" }
        ] },
      { tag: 'Hers', text: "“Yours.”",
        fx: { flag: { s4e11Lamp: 'yours' }, log: "Wed Apr 28, 4N-12. Ruth Ann asked about the lamp. I asked for hers. Hers was on." },
        blocks: [
          { t: 'p', text: "“Yours.”" },
          { t: 'p', text: "“That is not what I asked. But I will take it.” She took her finger away and left the lamp as it was. “On. I was raised to do things by lamp. I do not see why this should be the exception.”" }
        ] }
    ] },
    { t: 'p', text: "Then she reached up behind her head, with both hands, and began to take out the pins." },
    { t: 'p', text: "She laid each one on his desk in a row, parallel, a finger apart. She counted them under her breath. There were eleven." },
    { t: 'p', text: "It came down to her waist. It was the color of wheat a week before cutting, and it still held the day’s winding in long loose turns. Nobody outside her family and one roommate had ever seen it like that. He knew that without being told. She stood under his desk lamp and let him look." },
    { t: 'p', text: "“You may say something,” Ruth Ann said. “People do, I am told.”" },
    { t: 'p', text: "“That’s a lot to have been keeping to yourself.”" },
    { t: 'p', text: "“It is eleven pins’ worth. I have just counted.”" },
    { t: 'p', text: "She came across the three feet of floor and kissed him standing. She used both hands for it this time, one flat on his chest and one at the back of his neck, and the second one was new. He got his hands into her hair at the small of her back. It was warm, like something left in the sun. She kissed him for a long time, with great attention, and then took her mouth away by one inch." },
    { t: 'p', text: "“I would like to sit.”" },
    { t: 'p', text: "They sat on the edge of the bottom bunk. She kissed his mouth, and the place under his ear, and stopped to see what that did to him." },
    { t: 'p', text: "“Now I would like you to lie back. I wish to see how it is arranged.”" },
    { t: 'p', text: "He lay back. She looked at his T-shirt until he understood, and he pulled it off over his head, and she folded it. Then she knelt up beside him with her hair hanging down and looked at him as he imagined she looked at a chart." },
    { t: 'p', text: "She put her palm on his chest and moved it, slowly, out to the shoulder and back. “Pectoralis major,” she said. “I have had it on two examinations. It was a drawing both times. It was not warm.” Her hand went down over his ribs, and his stomach, which jumped, and the line of hair below his navel, as far as the top button of his jeans. It rested there a moment and went back up. “Your heart is going at about a hundred and ten. I am not taking it. I can see it in your neck.”" },
    { t: 'p', text: "“That’s you.”" },
    { t: 'p', text: "“I had concluded so. I wished to hear it said.”" },
    { t: 'p', text: "She sat back on her heels. She undid her own buttons, from the collar down to the waist, one at a time, looking at her fingers and not at him. There was a white cotton slip under the dress, with narrow straps. She pushed the dress back off her shoulders so that it hung at her elbows. She put the straps down herself, the left and then the right, and folded the slip to her waist." },
    { t: 'p', text: "She was pale where the sun had never been, and the lamp lit all of it. Her breasts were fuller than a cardigan had ever let on, and high, and the nipples were a brown-pink and had already drawn tight in the air of the room. Her breath was moving them. She kept her hands on her knees and her back straight." },
    { t: 'p', text: "“Now you,” she said. “With your hands. I have done the part I know how to do.”" },
    { t: 'p', text: "He sat up. He put his hands on her, under them first, to take the weight of them in his palms. They were warm and heavy. He drew his thumbs across her nipples, both at once, slowly, and she breathed in hard through her nose." },
    { t: 'p', text: "“Oh,” said Ruth Ann. “That is— I did not know that was connected to anything.”" },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“It is connected to a great deal.”" },
    { t: 'p', text: "He bent and put his mouth where his thumb had been. He took the nipple between his lips and ran his tongue across it, and it went harder against his tongue, and her hand came down on the back of his head and closed in his hair, not gently. She made a sound. It was low, and it had no word in it, and it came out of her chest rather than her throat." },
    { t: 'p', text: "“I did not know I made that,” she said, with interest. Her voice had gone down half a step. “Do it again, and I will learn whether it was an accident.”" },
    { t: 'p', text: "It was not an accident. He did it again, and to the other one, and took his time, because she had until one. He learned that she liked his teeth a very little and his whole open mouth a great deal. When he drew on her slowly her back gave up being straight, for the first time since he had known her, and pushed her into his mouth. She reported some of it, half a second late. *That. Not the other.* *Slower; I am trying to keep up with it.* It did not break anything. It was the best part. He was hard enough that his jeans hurt, and he thought about nothing except the next thing she would say." },
    { t: 'p', text: "His left hand slid up her bare back, under the hair, and she flinched and then laughed, once, in her nose." },
    { t: 'p', text: "“Your watch is cold. It may sit with the pins.”" },
    { t: 'p', text: "He took it off. She held out her hand for it, and laid it on the desk at the end of the row, as a twelfth." },
    { t: 'p', text: "Then she gathered her skirt in one hand and got a knee over him, and settled astride his thigh with the dress rucked up to her hips. She let her weight down onto him and went still." },
    { t: 'p', text: "“Oh.”" },
    { t: 'p', text: "She rocked once, to see, against the denim. Her eyes went wide and then shut." },
    { t: 'p', text: "“Wesley. Your hand. I would like it there. Outside. Over the cloth.”" },
    { t: 'p', text: "He put his hand down between her and his own leg, palm up, and she lowered herself onto it. Plain white cotton, hot, and already wet through against the heel of his hand. He kept it on the outside of the cloth. He pressed up, and she began to move against his hand in a short slow drag that was entirely her own idea. He found the place with two fingers through the cotton, by the way her breath broke when he crossed it, and stayed on it, in small circles." },
    { t: 'p', text: "“Higher. A little. No— yes. *That.* Do not improve on that.”" },
    { t: 'p', text: "He did not improve on it. She had both hands on his shoulders, hard. Her hair had fallen forward round the two of them, and inside it her mouth was open and her brows were drawn together, as over a problem that was coming out. He could feel her slick through the cotton, and the small hard point of her under his fingertips, and her thighs starting to shake. She had stopped reporting. He noticed the exact moment she stopped, and it went through him to the root." },
    { t: 'p', text: "She came like someone falling off a step in the dark. She went rigid. Her nails went into his shoulders, and a cry got half out of her before she put her mouth against his neck and shut it there. Her hips jerked against his hand, twice, three times, without any plan at all, and the heat of her came through the cotton into his palm. He held his hand still and let her ride the end of it down. She shook the whole way." },
    { t: 'p', text: "She lifted her head. Her eyes were enormous. She looked at him, and at the lamp, and at him again. And she laughed, out loud, a real one, from the stomach, and clapped a hand over her mouth, and laughed a second time behind it." },
    { t: 'p', text: "“That,” said Ruth Ann, when she could, “is in the textbook. It is on one page, with a diagram.” She was still getting her breath. “The diagram is of no help whatever.”" },
    { t: 'p', text: "“I have managed it alone,” she said, precisely. “Nobody has been present before. I would like it understood that I know the difference. It is a large difference.”" },
    { t: 'p', text: "She sat back a little on his thigh and looked down between them, where he stood hard against the fly of his jeans, as he had for most of an hour. She regarded it without any embarrassment. “And that is yours.”" },
    { t: 'p', text: "She put her hand on him. She did it flat, through the denim, on purpose, the way she had first put a hand on his chest. He breathed in through his teeth." },
    { t: 'p', text: "“Is that right?”" },
    { t: 'p', text: "“Harder. You won’t hurt— yeah. Like that.”" },
    { t: 'p', text: "She pressed the heel of her hand down the length of him and back, slowly, and watched his face while she did it. She watched him as she had watched the lamp, and did not pretend otherwise. She did it again, and his hips came up off the bed into her hand without asking him." },
    { t: 'p', text: "“It does not dissemble,” Ruth Ann said. “I was told that it did not.”" },
    { t: 'p', text: "He laughed, and it broke in the middle, because she had done it a third time. He wanted her. It was specific. It was her hands, square and sure, and the sound she had not known she made, and a girl who came apart and then filed a report on it. He wanted the rest of the dress off and the cotton off, and her hand on him without the denim. He wanted all of it very much." },
    { t: 'p', text: "Her fingers went to his belt." },
    { t: 'p', text: "They found the buckle, and stopped. She looked at her own hand there for a moment, as you might look at a gate with your hand on the latch." },
    { t: 'p', text: "“That is the fence,” Ruth Ann said. “I am not climbing it tonight. I wished to see the field, and I have seen a great deal of it.”" },
    { t: 'p', text: "“I am not saying the fence is where the farm ends. I am saying it is where I am standing.”" },
    { t: 'choice', id: 's4e11c8_fence', style: 'dialogue', prompt: "*“I am saying it is where I am standing.”*", options: [
      { tag: 'Plain', text: "“Okay.”",
        fx: { flag: { raFence: true, s4e11Fence: 'okay' }, log: "Wed Apr 28, 4N-12. Ruth Ann told me where the fence was. I said okay, and meant it." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "He said it the way he had said it at the door, and it took about as long. His body had a different opinion and he let it have it, privately, and breathed out. She took her hand off the buckle. She watched his face for a second sentence. There was none." }
        ] },
      { tag: 'Ask', text: "“Show me where it is and I’ll stay on this side.”",
        fx: { flag: { raFence: true, s4e11Fence: 'side' }, log: "Wed Apr 28, 4N-12. Ruth Ann told me where the fence was. I asked her to show me, and stayed on my side of it." },
        blocks: [
          { t: 'p', text: "“Show me where it is,” he said, “and I’ll stay on this side.”" },
          { t: 'p', text: "She considered that. Then she took his right hand off her back and brought it round, and laid it flat on her own waist, on the gathered band of the slip and the dress, over the cloth." },
          { t: 'p', text: "“It is here,” she said. “You are on the right side of it.”" },
          { t: 'p', text: "He left the hand where she had set it. His body had a different opinion and he let it have it, privately, and breathed out." }
        ] },
      { tag: 'Silence', text: "Say nothing. Take your hand back and lace it in hers.",
        fx: { flag: { raFence: true, s4e11Fence: 'hand' }, log: "Wed Apr 28, 4N-12. Ruth Ann told me where the fence was. I said nothing and took her hand." },
        blocks: [
          { t: 'p', text: "He did not say anything. He took his hand off her back, and reached down, and lifted hers off the buckle, and put his fingers through her fingers. He held it against his chest." },
          { t: 'p', text: "His body had a different opinion and he let it have it, privately, and breathed out. She looked at the two hands, and turned them over once to see the back of his." }
        ] }
    ] },
    { t: 'set', fx: { setStat: { 'ruthann.heat': 3 }, stat: { 'ruthann.bond': 1 } } },
    { t: 'p', text: "“Thank you,” said Ruth Ann. She was pleased with him, and she said that too. “You asked nothing twice. I had been told to expect that I would be asked twice.”" },
    { t: 'p', text: "She drew the slip up, without hurry, and lay down along him on the narrow bed, with her head on his chest and her hair over both of them. It was twenty past twelve. She was quiet, as she was quiet over a column of figures. The want was still going round in him, slower. He found he did not mind carrying it." },
    { t: 'p', text: "Her hand came out from under the hair and reached across him to the desk. It passed over the pins and came back with the watch." },
    { t: 'p', text: "“You wind it at night,” she said. “You told me in October.”" },
    { t: 'choice', id: 's4e11m10_wind', style: 'action', options: [
      { tag: 'Hers', text: "Let her wind it.",
        fx: { flag: { watchWound: true }, log: "Wed Apr 28, 4N-12. I let Ruth Ann wind my watch. She gave it twenty." },
        blocks: [
          { t: 'p', text: "“Go ahead,” he said. “Twenty.”" },
          { t: 'p', text: "She held it up over the two of them in the lamplight and took the crown between her finger and thumb, and wound it evenly, with her lips moving." },
          { t: 'p', text: "“Twenty,” she said, and stopped exactly there, and held it to her ear." }
        ] },
      { tag: 'His', text: "Wind it yourself, and let her count.",
        fx: { flag: { watchWound: true }, log: "Wed Apr 28, 4N-12. I wound my watch with Ruth Ann counting. She got to twenty." },
        blocks: [
          { t: 'p', text: "He took it from her and held it up over the two of them in the lamplight, and wound it as he did every night, between finger and thumb. She watched the crown go round. Her lips moved. She tapped each turn on his ribs with one finger." },
          { t: 'p', text: "“Twenty,” she said, on the last one, a half second before he stopped. She took it back and held it to her ear." }
        ] }
    ] },
    { t: 'p', text: "“My grandfather does his in the dark. I had wondered whether you did.” She laid the watch on his chest, face up, where she could hear it. “It is still one. The amount. I checked just now. It seemed a good moment to check.”" },
    { t: 'p', text: "On the desk, his phone lit." },
    { t: 'p', text: "It did not ring. It buzzed once against the wood, among the pins, and threw a white square up onto the ceiling. It was twenty-six past twelve. He did not reach for it." },
    { t: 'p', text: "Ruth Ann had turned her head on his chest. She was looking at it. He saw her look." },
    { t: 'p', text: "“That is about her hour,” she said." },
    { t: 'p', text: "“That’s a text. Lincoln, probably. She called early. Before you got here.”" },
    { t: 'p', text: "A half second. It was not funny this time. It was only late." },
    { t: 'p', text: "“Yes,” said Ruth Ann. “She would.”" },
    { t: 'set', fx: { flag: { raSawPhone: true } } },
    { t: 'p', text: "The screen dimmed, and went out. She looked at the dark phone a moment longer than she had looked at the watch. Then she sat up, and buttoned her dress from the waist to the collar, and gathered her hair behind her in both hands, and began to put it back. She got one of the eleven pins wrong, low on the left, so that a loop stood out from the knot. She felt it with her fingers. She left it." },
    { t: 'card', kind: 'time', text: "12:36 AM" },
    { t: 'p', text: "He walked her to Read. It was his own rule, section twelve. He also wanted to. They went down Jordan without saying much. Twice she looked up at him sidelong and then straight ahead again, with her mouth held carefully level." },
    { t: 'p', text: "In the vestibule she looked through both panes, both ways. Then she kissed him, once, short, with her hand on his chest." },
    { t: 'p', text: "“Good night, Wesley. It was correct.” She had her card in her hand. “I mean that in the larger sense.”" },
    { t: 'p', text: "She went in, and up." },
    { t: 'p', text: "He walked back up Jordan by himself. His shoulders stung where her nails had been. He was, as far as he could tell, happy. At ten to one he was passing the Zeta hedge. The call had come early tonight, so nothing was going to ring at its hour. He noticed it go by anyway." }
  ],
  next: 'the_sheets'
});
