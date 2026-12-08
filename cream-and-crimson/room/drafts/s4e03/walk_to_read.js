// S4E03 walk_to_read — "That's What a Sweatshirt Is For" — TIER-1 (Group A, the desk). Fri Mar 26, 1:30-2:31 AM EDT (cold; the day
// mild, the night not). Kirkwood east past closed storefronts, under the Sample Gates, across the dark middle of campus, out to Jordan and
// south to Read's front door (1:58); then Wes alone, north: Jordan, Tenth, Fee, the long way to Briscoe in a T-shirt (~30 min).
// USER Q8: joyful, mostly innocent, arms touching; Wednesday NEVER mentioned and under every step. "Dreams" sung in fragments, badly (no
// lyrics); a car goes by and they stop like kids caught. Arm against arm the length of a block; her hand on his sleeve twice (a curb:
// unmarked rhyme with S4 touch #1; a cat on a porch rail). Touch #4. The coat is on a hook at Kilroy's ("Bernadette will bring it").
// "The desk reports a drop in temperature it was not briefed on." s4e3c11_sweatshirt offer [canon] ("Here.") / asks ("Kincaid. You have
// two layers. The desk has one.") / puton (over her head; static; her hair comes up with it; she laughs; he does not fix it). The gray
// house sweatshirt, LAMBDA NU across the back; sleeves pushed up to find her hands. lnSweatshirt true (NOT S2's sweatshirt/hasSweatshirt).
// Read's front door: the card reader, the lobby light: "I'll give it back tomorrow." s4e3c12_hug let [canon] (quick; her chin on his
// shoulder one second; sleeve-hidden hands at his back; touch #5; series hug 3) / step ("Fair."). He does not watch her up the stairs;
// the prose never looks toward the east stair (s4e2Far unspent). THE WALK HOME ALONE: the rationalization, once, at the corner of Tenth,
// in those words; Wednesday's sentence laid beside it and not covered; he walks faster. No correction, no realization.
// s4e3m10_home send [canon] (2:31: "Home." -> *Received. The desk is warm. Goodnight, Kincaid.*) / dont (2:40 *The desk is warm.*).
// Stats: cameBack +1 (fixed; open counter). pastIt +0. Wes never says "Caroline" to her. No kiss, no love, no "not yet".
PART('walk_to_read', {
  title: "That’s What a Sweatshirt Is For",
  location: "Kirkwood Avenue to Read Center; then north, alone",
  time: 'Fri Mar 26, 2010 · 1:30 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Kirkwood at half past one on a Friday morning in March was a street that had been to a party and was trying to find its keys." },
    { t: 'p', text: "Behind them the bars were still going, a blast of music and then not, but ahead the storefronts were dark: a sandwich shop with its chairs up, a bike locked to a meter with only its front wheel left. The air had gone sharp; the afternoon had been mild by March standards and the night had no memory of it, and their breath went out ahead of them under the streetlights." },
    { t: 'p', text: "She was humming. He did not think she knew she was doing it. It was the bass line, the two notes, back and forth, under her breath, and after half a block he came in on top of it with the tune, flat, and she turned her head and looked at him with enormous scorn and corrected the note, and then they were singing it, the two of them, walking down the middle of the sidewalk on Kirkwood at half past one, two lines of it, badly, and then laughing too hard to do the third." },
    { t: 'p', text: "A car came down Kirkwood behind them, slowly, its headlights throwing their shadows out long in front of them on the pavement, and they both stopped singing at once, mid-word, like children caught, and walked very properly side by side until it had gone round the corner. Then she started again, on the exact syllable where they had stopped." },
    { t: 'p', text: "Wednesday did not come up." },
    { t: 'p', text: "At the corner of Dunn she stopped at the curb, and put her arms round herself, and looked down at her own front, at the gray sweater, as if it had been issued to someone else by mistake." },
    { t: 'p', text: "“The desk,” she said, “reports a drop in temperature it was not briefed on.”" },
    { t: 'p', text: "“Where’s your coat?”" },
    { t: 'p', text: "She considered the question. She looked back up Kirkwood toward the bar, a block behind them now, the neon, the people on the sidewalk outside it with their cigarettes." },
    { t: 'p', text: "“On a hook,” she said. “In Kilroy’s. Beside Bernadette.”" },
    { t: 'p', text: "“I’ll go back for it.”" },
    { t: 'p', text: "“You will not.” She did not look at the bar again. “Bernadette will bring it home. Bernadette brings everything home. She has brought home a lamp that was not ours.” And she stepped down off the curb into Dunn Street, with her arms still round herself, as if that settled it." },
    { t: 'p', text: "He had the sweatshirt on. It was the gray house one, the heavy one from the chapter room closet that every brother got the week he was initiated, with the letters across the chest and *LAMBDA NU* in block capitals across the shoulders on the back, worn soft at the cuffs. Under it he had a T-shirt. He was warm. She was not." },
    { t: 'choice', id: 's4e3c11_sweatshirt', style: 'action', prompt: "*Dunn Street. Two layers and one.*", options: [
      { tag: 'Here', text: "“Here.”",
        fx: { flag: { s4e3Sweatshirt: 'offer', lnSweatshirt: true }, log: "Fri Mar 26, 1:38 AM. The desk was cold. Gave her my Lambda Nu sweatshirt." },
        blocks: [
          { t: 'p', text: "He was already pulling it over his head by the time he said it." },
          { t: 'p', text: "“Here.”" },
          { t: 'p', text: "He held it out to her across the corner, inside out at one sleeve, and she looked at it, and at him in his T-shirt under the streetlight with his arms already coming up in gooseflesh, and did not argue, which was how he knew how cold she was. She took it and put it on. It came down past the tops of her thighs. The sleeves came down past her hands." }
        ] },
      { tag: 'She asks', text: "Wait.",
        fx: { flag: { s4e3Sweatshirt: 'asks', lnSweatshirt: true }, log: "Fri Mar 26, 1:38 AM. The desk was cold. She asked for my Lambda Nu sweatshirt." },
        blocks: [
          { t: 'p', text: "He did not offer it. He would have; he was getting there. She got there first." },
          { t: 'p', text: "She stopped in the middle of the crosswalk, and turned, and looked him up and down, sweatshirt and T-shirt, the way she would have looked at a column of figures that did not add." },
          { t: 'p', text: "“Kincaid,” she said. “You have two layers. The desk has one.”" },
          { t: 'p', text: "He laughed, and pulled it off over his head, and handed it to her, and she took it as if it had been brought to her table, and put it on. It came down past the tops of her thighs. The sleeves came down past her hands." }
        ] },
      { tag: 'Put it on her', text: "Pull it off. Put it on her.",
        fx: { flag: { s4e3Sweatshirt: 'puton', lnSweatshirt: true }, log: "Fri Mar 26, 1:38 AM. The desk was cold. Put my Lambda Nu sweatshirt on her." },
        blocks: [
          { t: 'p', text: "He pulled it off over his head, and before she could say anything about it he had gathered it up at the neck the way his mother did with Teddy’s, and put it over her head." },
          { t: 'p', text: "It went down over her face. There was a pause inside it. Then her head came out of the top, and all her hair came with it, straight up off her head in a crackling dark-blond halo of static, standing out in every direction under the streetlight, a dandelion, a cartoon of a person who has touched a fence." },
          { t: 'p', text: "She stood there in the crosswalk with her arms still somewhere inside the sweatshirt, and looked at him from under the whole electrified mess of it, and began to laugh, the honk, with no hands free to cover it, so that it went off into Dunn Street at full volume. He did not fix her hair. He stood in his T-shirt and looked at it. She found the armholes, eventually. The sweatshirt came down past the tops of her thighs. The sleeves came down past her hands." }
        ] }
    ] },
    { t: 'p', text: "She pushed the sleeves up to find her hands, and they fell down again, and she pushed them up again and held them there by making fists. Across her back, when she turned to go on, it said *LAMBDA NU* in letters a foot wide." },
    { t: 'p', text: "“It smells,” she said, “like a fraternity.”" },
    { t: 'p', text: "“It is a fraternity.”" },
    { t: 'p', text: "“It smells like the *idea* of a fraternity. It smells like a basement that has been told about Tide.” She put her nose down in the collar. “The desk is warm. The desk withdraws its remarks.”" },
    { t: 'p', text: "They went under the Sample Gates, into the dark middle of campus, where the old limestone buildings stood round in the trees like a jury that had been sent home, and the paths were lit every fifty feet by lamps that made a pool and then gave up. Their footsteps came back to them off the stone." },
    { t: 'p', text: "Somewhere on the path past the old library their arms touched, and stayed." },
    { t: 'if', cond: "f.kilroysDance === false", then: [
      { t: 'p', text: "It was the first time all night. At the rail there had been twelve inches of bar between them, wet rings and a bowl of something, and now there was nothing between his arm and hers but a T-shirt and a gray sleeve." }
    ] },
    { t: 'p', text: "Arm against arm. Her left, in his sweatshirt, and his right, bare to the elbow and cold. Neither of them moved away. They walked the length of a block like that, the length of a whole long building with its windows dark, and the touch went on all the way, his arm and hers, the whole length, as if they had agreed to it, which they had not, and they talked the whole time about something else." },
    { t: 'p', text: "They talked about Rhett’s aperitif, which she said would be studied by future historians as the moment the house lost its last claim to Latin. They talked about Bernie, who sang with her eyes shut and, Caroline said, had done so at Mass since she was four, so that a priest in Ferdinand had once stopped the Gloria to ask if she was all right. She did the voice of the bouncer. He did Kelsey’s *thank you* to the door, and she laughed, and he heard himself do it, and was glad he had; it was a good impression and Kelsey would have liked it." },
    { t: 'p', text: "“Radiators don’t sing,” he said, at one point, out of nowhere." },
    { t: 'p', text: "“Yours do. I’ve heard them. On the telephone. They knock in four-four.”" },
    { t: 'p', text: "“That’s not singing.”" },
    { t: 'p', text: "“Neither,” she said, “was that.”" },
    { t: 'p', text: "They came out of the trees onto Jordan, and turned south, and the houses started, dark porches and dark yards and a few windows still lit up behind blinds where people were finishing papers they had promised themselves they would finish by eleven. At the curb at Seventh she put her hand on his sleeve, the T-shirt sleeve, for the one step down, and took it off again on the far side of the gutter, and did not say anything about it, and neither did he. They went past the Lambda Nu porch, dark from end to end, without looking at it." },
    { t: 'p', text: "They sang the chorus at Sixth, quietly, because of the houses." },
    { t: 'p', text: "Halfway down the next block she stopped dead and put her hand on his sleeve again, flat, and pointed with the other, the gray cuff falling down over her fingers so that she pointed with a sleeve." },
    { t: 'p', text: "“*Look.*”" },
    { t: 'p', text: "On the porch rail of a dark house there was a cat. It was a large orange cat, sitting perfectly upright on the rail with its tail round its feet, and it was looking at them with the calm contempt of a creature who has been sitting on that rail since the founding of the university and expects to be sitting there when it falls. It did not blink." },
    { t: 'p', text: "“Good evening,” Caroline said to it, gravely." },
    { t: 'p', text: "The cat said nothing." },
    { t: 'p', text: "“It is reserving judgment,” she said, and took her hand off his arm, and they went on." },
    { t: 'card', kind: 'location', text: "Read Center · the front door · 1:58 AM" },
    { t: 'p', text: "The lobby light was on behind the glass, the way it always was, the color of a hospital corridor. There was a card reader on a post by the door with a red light on it, waiting." },
    { t: 'p', text: "She stopped at the door and turned round. In the lobby light she was all sweatshirt: the gray of it to her thighs, the sleeves pushed up into fists, her face coming out of the top of it pink from the cold and the walk and the song. She looked down at herself, at the letters on the front of it, as if she had only now read them." },
    { t: 'p', text: "“I’ll give it back tomorrow,” she said." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She got her card out of somewhere, the back pocket of her jeans, under the sweatshirt, and held it in her fist, and did not put it to the reader yet." },
    { t: 'choice', id: 's4e3c12_hug', style: 'action', prompt: "*Read’s front door. 1:58.*", options: [
      { tag: 'Let it', text: "Let it happen.",
        fx: { flag: { s4e3Hug: 'let' }, log: "Fri Mar 26, 1:58 AM. A quick hug at Read's door." },
        blocks: [
          { t: 'p', text: "She stepped in. It was quick. It was the kind of hug anybody gives anybody at a door at two in the morning after a good night: her arms round him, his round her, the sleeves of his own sweatshirt at his back with her hands lost somewhere inside them, her chin on his shoulder for one second exactly. He felt her breathe out, once, against his neck. Then she stepped back, and it was over, and it had been nothing, and it had been one second long." }
        ] },
      { tag: 'Step back', text: "Step back.",
        fx: { flag: { s4e3Hug: 'step' }, log: "Fri Mar 26, 1:58 AM. Stepped back at Read's door." },
        blocks: [
          { t: 'p', text: "She moved toward him, a half step, the beginning of the kind of hug anybody gives anybody at a door at two in the morning, and he stepped back. Not far. A foot, the regulation distance, the Monday distance." },
          { t: 'p', text: "She stopped. She looked at him in the lobby light for a moment with no expression at all. Then she laughed, a little, through her nose." },
          { t: 'p', text: "“Fair,” she said." }
        ] }
    ] },
    { t: 'p', text: "She put the card to the reader. The light went green and the lock went with a clack, and she pulled the door and went in, and it swung to behind her on its arm and shut." },
    { t: 'p', text: "He did not watch her across the lobby. He turned round on the step and put his hands in the pockets of his jeans, because they were the only pockets he had left, and went." },
    { t: 'card', kind: 'location', text: "Jordan Avenue, north · 2:01 AM" },
    { t: 'p', text: "It was a mile and a quarter to Briscoe, near enough, and it was cold, and he was in a T-shirt." },
    { t: 'p', text: "Jordan north, the way they had come, past the cat, which had not moved, up past the houses, past the Lambda Nu porch, dark, the glider at the end of it with nobody in it, and past the corner of Seventh where she had put her hand on his sleeve. His arms had gone past gooseflesh to something flatter and stupider, a kind of numb indifference, and his breath went out white in front of him and he walked into it. He was not unhappy. It had been a good night. It had been one of the best nights he could remember, and he went over it as he walked: the bracket, the house coming off the floor, Kelsey’s hands on his face, *be twelve*, the aperitif, the song, the radiator, the cat. It was all good. He held all of it up and it was all good." },
    { t: 'p', text: "At the corner of Tenth he stopped for the light, though there was nothing coming in any direction for a mile, and stood there in his T-shirt with his arms crossed over his chest, and thought it, in those words, plainly, because it was true:" },
    { t: 'p', text: "*She was cold. That’s what a sweatshirt is for.*" },
    { t: 'p', text: "That was all. That was the whole thing. She had been cold, and he had had a sweatshirt, and it was two in the morning in March, and you did not let a person walk home cold. Anybody would have. Teo would have; Teo would have given her his jacket and his shoes. It was the simplest thing he had done all week." },
    { t: 'p', text: "The light changed. He did not move." },
    { t: 'p', text: "It sat there in his head, the sentence, square and true and sensible, like a lid. And under it, not under it, beside it, sticking out from under the edge of it on one side where it did not quite reach, the other sentence, in her voice, on the first step, twenty-five hours ago:" },
    { t: 'p', text: "*That she makes you happy. I said it and it was true and it hurt to say.*" },
    { t: 'p', text: "He crossed Tenth on the wrong light, and walked faster." },
    { t: 'p', text: "That was all he did about it. He walked faster, up Tenth and up Fee, with his arms crossed and his head down, and the cold got into his teeth, and he let it, because it was something to feel that had a cause. By the time the bulk of Briscoe came up out of the dark on his left, with its few lit windows, he had walked it nearly flat." },
    { t: 'set', fx: { stat: { cameBack: 1 } } },
    { t: 'card', kind: 'location', text: "Briscoe Quad · the north stairs · 2:31 AM" },
    { t: 'p', text: "He came in by the north door and up the stairs, and on the landing at four, under the caged bulb, with the fire door in front of him, he got the phone out. His hands were so cold he could hardly feel the keys." },
    { t: 'choice', id: 's4e3m10_home', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Fri 2:31 AM', prompt: "*The landing at four.*", options: [
      { tag: 'Home', text: "“Home.”", sms: "Home.",
        fx: { flag: { s4e3M10: 'send' }, log: "Fri Mar 26, 2:31 AM. Texted the desk that I was home." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Received. The desk is warm. Goodnight, Kincaid.", time: 'Fri 2:32 AM' }
          ] },
          { t: 'p', text: "He read it on the landing, and put the phone in his pocket, and leaned on the fire door with his shoulder, because the bar stuck, and went in." }
        ] },
      { tag: 'Don’t', text: "Put the phone away.", noSend: true,
        fx: { flag: { s4e3M10: 'dont' }, log: "Fri Mar 26, 2:31 AM. Didn't text the desk." },
        blocks: [
          { t: 'p', text: "He put it away. He leaned on the fire door with his shoulder, because the bar stuck, and went down the hall and into 4N-12 in the dark, and got his shoes off, and was sitting on the edge of Isaiah’s desk chair getting his breath back into his hands when it lit up on the desk at 2:40." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk is warm.", time: 'Fri 2:40 AM' }
          ] },
          { t: 'p', text: "Nothing else. He looked at it until the screen went dark." }
        ] }
    ] }
  ],
  next: 'six_fifty'
});
