// S5E05 green_sky — "Green Sky" — TIER-1 (Wes/Caroline). VISIT #3, Friday night. Fri Jul 23, 2010, 10:45 PM – Sat 12:20 AM CDT.
// The Lawrence stop; a held southbound train; twelve blocks on foot. LATE WALK #5. Heat 4, non-sexual. Caroline EXTERIOR ONLY.
// RULING 9: nobody says the platform flooded. The train takes them to Wilson, halts between stations, creeps into Sheridan and sits with its
//   doors open: "Signal problems." They get off and walk. RULING 10: no rainfall figures in anyone's mouth.
// Rhett, 11:12 PM: a photo of the futon with water to the frame; "the futon is a boat. im at a guys from work. u alive" / Wes: "alive."
// c8 ★ s5e05c8_storm (plain | car | hers) -> s5e5Storm. In every option she decides, and it is the same decision: a sister of hers (Kappa Rho;
//   unnamed: the ledger has no abroad sister by name) is in Europe till August; a flat in Lakeview, third floor; the key on her own ring,
//   "to water a fig tree I have been neglecting." car, verbatim: "You will not sleep in a car. I should have to explain you to a policeman."
//   caroline.tension +1 fixed (guarded at the cap, 35).
// T34: at the first crossing she takes his hand over a storm drain that has become a fountain and does not let go; neither refers to it
//   for twelve blocks (counted once). Her shoes come off at the third block. A transformer goes to the west.
// Seam to high_water: the dark stairwell, water coming down the stair from a skylight; he lights it with the phone's screen (no LED on a 3GS).
// NEVER: "the platform flooded"; a hug; a kiss; Reid; a named sister; his "Caroline"; her "Wes".
// Flags: s5e5Storm. Touches: T34 (33 -> 34). Late walks 4 -> 5.
PART('green_sky', {
  title: "Green Sky",
  location: "Chicago · the Lawrence stop, and south on foot",
  time: 'Fri Jul 23, 2010 · 10:45 PM CDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The platform at Lawrence was up in the air, a strip of old boards with a tin roof down the middle. They were the only two on the southbound side. The sky had come down to about the height of the water tanks. It was the same bad green, and under it the street lights looked brown." },
    { t: 'p', text: "The first drops were the size of quarters. He heard them before he felt any: one on the tin, one on the boards, one on the third rail, which spat. Then there was a pause, as if somebody had drawn a breath. Then all of it came down at once." },
    { t: 'p', text: "It was not like rain at home. At home the rain came across a field and you watched it come. This fell straight down out of the dark, in one piece, with a noise on the roof like gravel off a truck. The far platform disappeared. Caroline stood in the exact middle of the shelter with her arms at her sides and looked at it with great interest." },
    { t: 'p', text: "“Where is the jacket?” she said. She had to say it twice." },
    { t: 'p', text: "“In the trunk.”" },
    { t: 'p', text: "“Then the desk’s advice was received and filed. I am glad that one of us is consistent.”" },
    { t: 'p', text: "The train came in with its lamp smoking in the rain. It took them one stop, to Wilson, and pulled out, and halfway to the next one it slowed, and stopped, and stood there over a street with the rain running down both sides of the car. The lights went off and came on again. After a while it crept forward into Sheridan and opened its doors, and did not shut them." },
    { t: 'p', text: "“Signal problems,” said the operator, from the ceiling. He sounded like a man who had been told to say that." },
    { t: 'p', text: "They waited ten minutes. The rain came in through the open doors and ran down the aisle toward the low end of the car. A woman across from them put her feet up on the seat without taking her eyes off her book. The lights went off again, and this time they took longer to come back." },
    { t: 'p', text: "“It is not going to move,” said Caroline, and got up." },
    { t: 'p', text: "The station stairs were a waterfall. It came down them a step at a time, brown, as fast as a creek, and they went down through it holding the rail. At the bottom there was no street. There was a river from one building line to the other, moving south, with the tops of the curbs showing in places and a newspaper box lying on its back in the middle." },
    { t: 'p', text: "His telephone went in his pocket. He got it out under the stairs and held it in the cup of his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'RHETT', items: [
      { from: 'rhett', text: "[a photograph: the futon, with brown water up to the frame and a shoe going by]", time: 'Fri 11:12 PM' },
      { from: 'rhett', text: "the futon is a boat. im at a guys from work. u alive", time: 'Fri 11:12 PM' },
      { from: 'wes', text: "alive.", time: 'Fri 11:14 PM' }
    ] },
    { t: 'p', text: "He showed her the picture. She studied it as she had studied his sister’s camera, to the corners." },
    { t: 'p', text: "“He was told not to ask about the drain,” she said. “It has answered him anyway.”" },
    { t: 'p', text: "So there was no futon. The Accord was six blocks from here, at the top of a street that was now presumably a boat ramp. The last train to anywhere had stopped behind them with its doors open. He was standing under an iron stair in a strange city at a quarter past eleven, soaked to the skin, with a girl in a blue dress whose own bed was thirty miles north, and nothing in his pockets but a wallet, a telephone, a car key and a book of matches." },
    { t: 'choice', id: 's5e05c8_storm', style: 'dialogue', prompt: "*Rhett’s is a bathtub. There are no trains. She is waiting to hear how he asks.*", options: [
      { tag: 'Plain', text: "“Where do we go?”",
        fx: { flag: { s5e5Storm: 'plain' }, log: "Fri Jul 23, under the stairs at Sheridan. Rhett's place was under water and the trains had stopped. I asked her where we go." },
        blocks: [
          { t: 'p', text: "“Where do we go?” he said." },
          { t: 'p', text: "“*We,*” said Caroline. “Thank you. I had wondered which pronoun you would choose, and I had a speech ready for the other one.” She pushed the wet hair off her forehead with the back of her wrist. “South. It is twelve blocks, or near it.”" }
        ] },
      { tag: 'Careful', text: "“I’ll sleep in the car. Where do I walk you?”",
        fx: { flag: { s5e5Storm: 'car' }, log: "Fri Jul 23, under the stairs at Sheridan. Rhett's place was under water and the trains had stopped. I said I'd sleep in the car and asked where to walk her." },
        blocks: [
          { t: 'p', text: "“I’ll sleep in the car,” he said. “Where do I walk you?”" },
          { t: 'p', text: "“You will not sleep in a car. I should have to explain you to a policeman.” She said it at once, and with some heat. She pushed the wet hair off her forehead with the back of her wrist. “That was very correct of you, and I have marked that it was. Now put it away. We are going south. It is twelve blocks, or near it.”" }
        ] },
      { tag: 'Hers', text: "“You decide. I’ll follow it.”",
        fx: { flag: { s5e5Storm: 'hers' }, log: "Fri Jul 23, under the stairs at Sheridan. Rhett's place was under water and the trains had stopped. I told her to decide and I'd follow it." },
        blocks: [
          { t: 'p', text: "“You decide,” he said. “I’ll follow it.”" },
          { t: 'p', text: "“I have decided. I decided on the train, when the lights went the second time, and I have been waiting since then to be asked.” She pushed the wet hair off her forehead with the back of her wrist. “South. It is twelve blocks, or near it.”" }
        ] }
    ] },
    { t: 'p', text: "“What’s south?”" },
    { t: 'p', text: "“A sister of mine is in Europe until August. There is a flat in Lakeview, on the third floor, and I have the key to it on my own ring, to water a fig tree I have been neglecting.” She held the ring up. There were five keys on it, and he knew the one for the Saab. “I had not thought to bring a guest to the fig tree. It will have to bear it.”" },
    { t: 'p', text: "She meant the house. She had forty sisters, and one of them, it seemed, had a third floor. He did not ask which." },
    { t: 'if', cond: "s['caroline.tension'] < 35", then: [
      { t: 'set', fx: { stat: { 'caroline.tension': 1 } } }
    ] },
    { t: 'p', text: "They went out into it." },
    { t: 'p', text: "The water was warm. Nobody had told him it would be. It was over his boots at the first step and up his shins by the corner. It pulled south, steadily, like a hand on a sleeve. At the first crossing a storm drain had given up. The water stood out of the grate in a brown dome a foot high, and all round it the street boiled." },
    { t: 'p', text: "She stopped at the edge of it. She looked at the dome, and at the far curb. Then she reached back without turning and took his hand." },
    { t: 'p', text: "She took all of it, palm to palm, with her fingers through his, and shut them. He went first and felt for the bottom with his boots and she came over behind him on the end of his arm. On the far side she did not let go." },
    { t: 'p', text: "He waited for her to. She pushed the hair off her face again with her free hand and started walking. The hand she had given him stayed where it was, and neither of them said a word about it." },
    { t: 'p', text: "They went twelve blocks like that." },
    { t: 'p', text: "At the third block she stopped, and stood on one foot and then the other, and took her shoes off. She carried them by the heels. After that she was three inches lower, and when the lightning came he could see the parting of her hair. A bus was stopped dead in an intersection with all its lights on and nobody in it. A man in an undershirt stood in a basement stairwell bailing with a wastebasket, throwing the water up into the street, where it turned round and came back to him. He nodded to them as they went by. Everybody they passed nodded. There was nobody on that street who was not in the same boat." },
    { t: 'p', text: "Once she laughed, at nothing he could see. Once a branch came down the middle of the street faster than they were walking, and she moved the two of them out of its way with her hand, as a person moves a partner. Her grip had not changed since the storm drain. It was wet, and hot, and hard; he could feel the bones of it. He had held that hand before. It had never held on like this." },
    { t: 'p', text: "Somewhere off to the west a transformer went. There was no sound at first. There was a blue-white bloom low down behind the roofs, like a flashbulb the size of a church, and a second one, greener. Then a whole block of windows ahead of them went out together, every floor at once. The bang arrived afterward." },
    { t: 'p', text: "Her fingers tightened. That was all." },
    { t: 'p', text: "“That is ours,” she said. “I am nearly sure. It is the one with no lights.”" },
    { t: 'card', kind: 'time', text: "12:20 AM" },
    { t: 'p', text: "It was a three-flat of dark brick with a stone step, in a street of them, all black. The gutters were roaring. She had to let go of his hand to get the key in the lock. It was the first time in twelve blocks, and they both looked down at the two hands before she did it." },
    { t: 'p', text: "Inside there was a tiled vestibule, and a stair going up into nothing. He could hear water on it. It was coming down from somewhere at the top, a skylight probably, and running over the lip of each step onto the next, in no hurry." },
    { t: 'p', text: "She shut the street door. The roar dropped to a hum. It was completely dark. He could hear her breathing, and the dress dripping on the tile, and that was how he knew where she was." },
    { t: 'p', text: "He got the telephone out of his jeans and pushed the button." }
  ],
  next: 'high_water'
});
