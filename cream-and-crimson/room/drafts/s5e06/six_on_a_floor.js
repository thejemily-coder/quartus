// S5E06 six_on_a_floor — "Six on a Floor" — TIER-1 (Wes/Caroline). VISIT #4. Sat Aug 7, 11:30 PM – Sun Aug 8, 2010, ~3 AM CDT.
// The Red Line; Belmont; the walk up Sheffield (LATE WALK #6); Rhett's garden unit (pumped, bleached; no futon; ruling 10).
// SIX ON THE FLOOR: Rhett, Teo, Yesenia, Sully, Wes, Caroline. Kasia goes to her cousin's in Logan Square. Sully stays (the before-call).
// E5 READ (P11; REAL = plain): s5e5Storm (plain | car | hers) -> ONE if-chain at Belmont: the key she does not use. All three written.
// T45: her mouth at his jaw on the walk (not a kiss; a place to put her face). "That was the closest thing to nothing that has ever
//   happened to me." / "It was something." / "Do not correct the desk at two in the morning."
// T46: asleep against him on the floor, in her dress, his rolled sweatshirt for a pillow (NOT the gray one: that is in a drawer in Lake
//   Forest, in transit; one clause; neither mentions it). "Wes." / "Yeah." / "Four." (the ledger of what counts; the one word is all.)
// Her "Wes": one. He asks her nothing. Rhett has it now and DOES NOT SPEAK tonight (after lights out). Sully: "Go to sleep, Strand."
// The numerals on his hand: three left.
// NEVER: anything under a blanket; a kiss goodnight; the flat; "Entry four"; the promise.
// Touches out: 46. Late walks: 6. Flags: s5CountsLedger4 (renamed: collision with S5E05's s5CountsLedger).
PART('six_on_a_floor', {
  title: "Six on a Floor",
  location: "Chicago · the Red Line, then Sheffield Avenue",
  time: 'Sat Aug 7, 2010 · 11:30 PM CDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The park let out all at once, through four gates, into a city that had not been asked. Kasia went west to her cousin’s with the camera inside her shirt. The six of them stood on a platform under State Street for three trains before one would take them, and then they did not sit down; nobody on it sat down." },
    { t: 'p', text: "It was a wall of people, wet through, singing in places. Wes had a pole. Caroline had her hand inside his elbow, with the fingers closed on his arm, and her shoulder against his ribs when the car leaned. Rhett stood a foot away and read the advertisements. Teo counted stops. Sully had his eyes shut and was smiling at something. Not one of them looked at the hand. They had looked at it at noon. By midnight it was part of how the group was put together." },
    { t: 'card', kind: 'time', text: "1:15 AM · Belmont" },
    { t: 'p', text: "Rhett would not have six people on his floor unfed. There was a place under the tracks at Belmont with a window and a griddle, and he stood them hot dogs, and ate his own like a man signing a treaty. Sully had two. It was day one hundred and seventy-seven by an hour, and he said so to the man at the griddle, who said, “Good for you, chief,” and gave him the second one free." },
    { t: 'p', text: "Caroline ate hers standing at the curb. Her bag hung from her shoulder. She had rung nobody. Up in Lake Forest it was understood that she was with Kasia, which had been true until half past eleven, and was the kind of thing that stays true if nobody looks at it." },
    { t: 'p', text: "The flat with the fig tree was not far from where they stood. He knew which way. He had gone there once holding a telephone over her shoulder for a light." },
    // E5 READ (P11): s5e5Storm (how he asked, under the stairs at Sheridan). Canon = plain. One if-chain; all three options written.
    { t: 'if', cond: "f.s5e5Storm === 'car'", then: [
      { t: 'p', text: "She wiped her fingers on a paper napkin, and folded it. “I have a key in this bag to a third floor with a fig tree,” she said, low, to him only. “We are not going there. And you are not sleeping in a car; I say so before you can offer. There are six people on Mr. Strand’s floor, and I require all of them.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Storm === 'hers'", then: [
        { t: 'p', text: "She wiped her fingers on a paper napkin, and folded it. “You said once that I should decide, and that you would follow it,” she said, low, to him only. “There is a key in this bag to a third floor with a fig tree. I have decided. Sheffield.”" }
      ], else: [
        { t: 'p', text: "She wiped her fingers on a paper napkin, and folded it. “I have a key in this bag to a third floor with a fig tree,” she said, low, to him only. He had asked her once, under an iron stair in the rain, where they went, and she had told him. Tonight she did not wait to be asked. “We are not going there.”" }
      ] }
    ] },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I should like it understood that I thought of it.”" },
    { t: 'p', text: "“I thought of it at the gate.”" },
    { t: 'p', text: "“Then we have both been very good, and I have hated it, and I want a floor with a great many people on it.” She put the napkin in the bin. She did not look south." },
    { t: 'card', kind: 'time', text: "1:50 AM · Sheffield Avenue" },
    { t: 'p', text: "They walked up Sheffield under the trees. The street was dark and close and smelled of wet brick; there were still sandbags at some of the area-ways. The group strung out ahead by pairs. Up front Rhett was explaining to Yesenia what a tie was for, in the voice of a man who had lately watched four seasons of something. Teo walked on her other side and corrected him as to figures. Sully brought up the middle by himself, with his hands in his pockets, in no hurry at all." },
    { t: 'p', text: "She walked under his arm. She had put herself there at the corner, without a word, by lifting his arm and going in under it as one goes under a rope. Her own arm was round his waist, with the hand closed in his shirt. They did not fit for walking. She was too short for it, and they kept having to find the step." },
    { t: 'p', text: "At the second cross street she turned her face in. Her mouth came against his jaw, under the ear, and stayed there. It was not a kiss. It was a place to put her face. He felt her lips, and her breath, and then he felt her begin to laugh, with no sound, all through her ribs." },
    { t: 'p', text: "“That,” said Caroline, into his shoulder, “was the closest thing to nothing that has ever happened to me.”" },
    { t: 'p', text: "“It was something.”" },
    { t: 'p', text: "“Do not correct the desk at two in the morning.”" },
    { t: 'p', text: "“It’s ten of.”" },
    { t: 'p', text: "“Do not correct the desk at ten of two.” She was still laughing. Her mouth was still at his jaw, and he could feel each word of it there. “I was brought up to leave a room. I have left every kind. I did not know, until this evening, that the difficult thing was to stay in one and do nothing.”" },
    { t: 'p', text: "“You did all right.”" },
    { t: 'p', text: "“I did not. I asked a man for help and he gave it.” Her hand tightened in his shirt. “It is quite a different accomplishment, and I am told that people take years over it.”" },
    { t: 'p', text: "Ahead of them Sully had stopped under a street lamp to tie a shoe that did not need it, so that the two at the back should not have to catch up." },
    { t: 'card', kind: 'time', text: "2:20 AM · the garden unit" },
    { t: 'p', text: "It was one room, four steps down. It had been pumped and bleached and it smelled like a swimming pool. There was the drain in the middle of the floor with its brass cover, and a dehumidifier going by the wall, and a box fan in the window turning the same air over. The landlord had left the walls cut away to knee height all the way round, where the water had stood." },
    { t: 'p', text: "Rhett had his air mattress in the center, like a monarch on a barge. He assigned the rest. Teo and Yesenia had the wall and two sleeping bags zipped into one. Sully took the place by the door on a yoga mat, “for the draft,” and lay down on it in his Sox cap. That left the sofa cushions, which had come down from the third floor by courtesy of the Northwestern boy, and which were under the window." },
    { t: 'p', text: "“Miss Whitlock,” said Rhett. “Strand regrets the absence of a ladies’ wing.”" },
    { t: 'p', text: "“Mr. Strand. I have slept in worse company and better rooms. I shall manage.” She stepped out of her shoes and set them by the wall, side by side. Somebody else’s sandals were there already." },
    { t: 'p', text: "The light went out at twenty to three. It was a bulb on a string, and Rhett pulled it with ceremony." },
    { t: 'p', text: "She lay down in the blue dress. He had rolled his sweatshirt up for her head: the red one, with the hood. The gray one was in a drawer in Lake Forest, in transit, and neither of them brought it up. She put her head on the roll and turned on her side, toward him, and before the room had stopped shifting she had closed the distance and was against him, her forehead under his chin and her knees drawn up to his. Her hand went to the front of his shirt and lay there. It was quite steady now." },
    { t: 'p', text: "There was nothing over them. It was too hot for anything. Five other people breathed in the dark, and the fan turned." },
    { t: 'p', text: "“Wes.” It was very low." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Four.”" },
    { t: 'p', text: "He did not ask her four what. There were three before it: a car door, and a ladder, and a mark the water had reached. He lay on a bleached floor and felt it grow by one, and knew what it was filed under without being told." },
    { t: 'set', fx: { flag: { s5CountsLedger4: true } } },
    { t: 'p', text: "She was asleep inside three minutes. It came down on her all at once, like a thing that had been waiting two weeks for a floor. Her hand opened on his chest. Her breathing went long. He did not think that she had slept that way since a white bed in Lakeview, and he could tell from the weight of her head that she knew it too, wherever she was." },
    { t: 'p', text: "He did not sleep for a long time. He lay with his arm going numb under her and listened to the six of them. Teo breathed like a man keeping books. Yesenia said a word in her sleep, in Spanish. By the door Sully did not make a sound. The fan sent a little of the street light across the ceiling and took it back. He held his left hand up into it. There were three numerals on the back, and a gray smear where a letter had been." },
    { t: 'p', text: "He put the hand down." },
    { t: 'p', text: "Across the floor Rhett Strand was awake. Wes could see the shape of him on his barge, on his back, with his hands folded on his chest and his eyes open to the ceiling. Rhett lay like that for some time. Then his head turned on the pillow, once, slowly, toward the window, and he looked at the two of them under it for about as long as he had looked at a photograph that morning." },
    { t: 'p', text: "He had it now. It went into his face and settled there. He drew a breath as a man does who has a great deal to say, and has the floor, and an audience that cannot leave." },
    { t: 'p', text: "“Go to sleep, Strand,” said Sully, from the door, with his eyes shut." },
    { t: 'p', text: "Rhett let the breath out. He turned his face back to the ceiling. He did not say one word, and on Sheffield Avenue that was a kind of oath." }
  ],
  next: 'apart'
});
