// S4E09 dont_wait_up — "A View of a War Memorial" — TIER-1 (Group A). Sun Apr 18, 12:35–12:55 AM. The ballroom emptying; the
// tenth-floor elevator lobby; (valet road) the front doors on the Circle. Reid's exit line VERBATIM: "Don't wait up, Brother K. We've
// got a room with a view of a war memorial and I intend to not look at it." c8 s4e9c8_exit (fun | nothing | night): wes.belief to
// exactly 1 on all. "Good night, Kincaid." to a point past his ear; she looks back ONCE over Reid's shoulder (Reid's back is to it).
// THE DARK PLACE: plain, no rationalizing; arithmetic only (ten to seven); tonight, not forever. Whitney reads all of it at once and
// is delighted: "Oh, *sugar.* Well. Now I understand the navy." / "I'm on four. It has no view of anything. Come see it."
// c9 s4e9c9_door (in | valet): BOTH ROADS FULLY WRITTEN; both reach the fourth floor at 12:55 (rejoin in four_seventeen).
// NEVER: Wes saying more than "Good night." to Caroline; Reid suspicious; the seventh floor in images; belief at 0; "medicinal"
// framing; Whitney saying "Caroline" or "Caro" here. Her interior is never written.
// Flags: brotherKExit, s4e9Exit, s4e9Door. Stats: wes.belief -> 1.
PART('dont_wait_up', {
  title: "A View of a War Memorial",
  location: "The Columbia Club · the tenth floor",
  time: 'Sun Apr 18, 2010 · 12:35 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "By twenty-five to one the band was packing up. The drummer was unscrewing a cymbal, and the man from the piano was winding a cord round his elbow. The ballroom had the look of any room after a party. There were napkins on the floor, and a centerpiece had lost all its roses to somebody’s purse. Sisters went by in twos and threes with their shoes in their hands. At a table by the window Bernie had fallen asleep sitting straight up, with her chin level, and Kasia had put a rose behind her ear and was guarding her with a butter knife." },
    { t: 'p', text: "Whitney was saying good night to an alumna, and it was taking a while, because the alumna was being told something true. He waited for her out in the elevator lobby. It was a small paneled room with a brass ashtray nobody had used in ten years and, over the doors, a brass half-circle with the floor numbers on it and an arrow." },
    { t: 'p', text: "It had been an hour and a quarter since the waltz. In that time she had not come within a table’s length of him, and he had not gone looking. They had finished the night as two couples at a table of eight ought to. She had danced four more with Reid. He had danced two fast ones with Whitney, badly, and had been told so. Once, across the floor, he had seen her standing alone by the long windows with a glass, looking out at the monument. Then Reid had come up behind her with another glass, and she had turned around." },
    { t: 'p', text: "He heard Reid before he saw him." },
    { t: 'p', text: "“*There* he is. I thought we’d lost you to the chicken.”" },
    { t: 'p', text: "Reid had his tie pulled loose and the top button open. He had a room key held between two fingers like a cigarette, a real key on a brass tag. His other hand was at the back of Caroline’s neck. She had her wrap over her arm and her little bag in both hands. Whitney came through the ballroom doors behind them and stopped beside Wes, close, and said nothing." },
    { t: 'p', text: "“Hell of a night,” Reid said. “Whitney, you throw a party.” He hooked his chin at Wes. “And you. I meant what I said at the bar. Tomorrow. Run for something.”" },
    { t: 'p', text: "“I’ll think about it.”" },
    { t: 'p', text: "“Don’t think. Guys who think end up treasurer.”" },
    { t: 'p', text: "Reid pushed the button with the corner of the key tag. He grinned at Wes, man to man, with nothing in it but the end of a good night." },
    { t: 'p', text: "“Don’t wait up, Brother K. We’ve got a room with a view of a war memorial and I intend to not look at it.”" },
    { t: 'set', fx: { flag: { brotherKExit: true } } },
    { t: 'choice', id: 's4e9c8_exit', style: 'dialogue', prompt: "*He means nothing by it. He is twenty-one and it has been a good night.*", options: [
      { tag: 'Even', text: "“Have fun.”",
        fx: { flag: { s4e9Exit: 'fun' }, log: "Sun Apr 18, 12:40 AM, the elevator. Reid told me not to wait up. I said have fun." },
        blocks: [
          { t: 'p', text: "“Have fun,” Wes said." },
          { t: 'p', text: "It came out in an ordinary voice. He had not been sure it would." },
          { t: 'p', text: "“That’s the plan,” Reid said, and pointed the key at him." }
        ] },
      { tag: 'Silence', text: "Say nothing.",
        fx: { flag: { s4e9Exit: 'nothing' }, log: "Sun Apr 18, 12:40 AM, the elevator. Reid told me not to wait up. I didn't say anything." },
        blocks: [
          { t: 'p', text: "He did not say anything. He got as far as a nod." },
          { t: 'p', text: "Reid took it for tiredness. He let go of Caroline long enough to clap Wes on the arm, hard, on the navy. “Get some sleep, big man.”" }
        ] },
      { tag: 'Flat', text: "“Night, Reid.”",
        fx: { flag: { s4e9Exit: 'night' }, log: "Sun Apr 18, 12:40 AM, the elevator. Reid told me not to wait up. I said night, Reid." },
        blocks: [
          { t: 'p', text: "“Night, Reid.”" },
          { t: 'p', text: "“Night, brother.” Reid said it warmly. He meant the word." }
        ] }
    ] },
    { t: 'set', fx: { setStat: { 'wes.belief': 1 } } },
    { t: 'p', text: "The elevator came with a soft bell. The doors drew back on a little walnut box with a mirror in it." },
    { t: 'p', text: "Caroline had already said good night to the girl beside him. She had done it perfectly, with the name and a word about the flowers, and had touched her arm. Now she turned her head toward Wes." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "She said it to a point just past his ear. He looked for her eyes and they were not there to be had." },
    { t: 'p', text: "“Good night,” he said." },
    { t: 'p', text: "Reid steered her in by the neck, gently, and reached across her to push a button. He was saying something to her about breakfast. The doors began to close." },
    { t: 'p', text: "She looked back." },
    { t: 'p', text: "It was once, over Reid’s gray shoulder, while his back was to the lobby and his head was bent to the panel. She looked straight at Wes. It was not the face for the building. It was the one he had seen at a hand’s width an hour ago with the brushes going. It lasted as long as the doors took. They shut on it, and he was looking at two brass panels with his own shape in them, and Whitney’s beside it." },
    { t: 'p', text: "Above the doors the arrow moved. Ten. Nine." },
    { t: 'p', text: "He stood and watched it." },
    { t: 'p', text: "Twenty minutes ago he had had his hand on her back. He could still feel the weave of the silk in his palm. The arrow went to eight. He did not tell himself that it was all right, or that it was none of his business, though that was true. He did not tell himself it would always be like this. He did not believe that, even now. What he believed was smaller and worse. It was tonight. It was a room on the seventh floor with a view of the monument, and a boy with a key who had every right to it, and about six hours until anybody came down for breakfast. He could do that arithmetic and he did it. He had no right to feel anything about the answer, and he felt all of it." },
    { t: 'p', text: "He had been in a bad way last Sunday, on a sidewalk on Third Street, with nine girls looking at him. That had been shame, and he had earned it, and it had somewhere to go. This had nowhere to go. Nobody had wronged him. A friend of his had gone upstairs with her boyfriend. The boyfriend liked him, and had called him brother, and meant it." },
    { t: 'p', text: "The arrow stopped at seven." },
    { t: 'p', text: "He had come up here tonight fully intending that nothing would happen with Whitney. He had driven his own car so that it would not. He had said so on Thursday and meant it. That intention was still somewhere in the building. He looked for it, standing there, and could not find it." },
    { t: 'p', text: "“Oh,” Whitney said." },
    { t: 'p', text: "She said it softly, as people do at the end of a good magic trick. She had watched the waltz from across a gray shoulder. She had just watched an elevator close. She was now watching him look at a brass arrow, and he could see her in the door panel putting the three together, not in any hurry." },
    { t: 'p', text: "“Oh, *sugar.*” She did not say a name. She had no need to, and she was too careful. “Well. Now I understand the navy.”" },
    { t: 'p', text: "He turned round. She was not laughing at him. She was not sorry for him either; there was no pity in her face, and he was grateful for that before he knew why. She only looked pleased, like someone who has been handed the last piece of a thing she had been working out since Thursday." },
    { t: 'p', text: "“I’m on four,” she said. “It has no view of anything. Come see it.”" },
    { t: 'p', text: "He understood the offer exactly. She was not proposing to make anything better, and she did not pretend that she could. She wanted something for reasons of her own, and he had no doubt she would list them if asked. Standing six floors over her room and three floors over the other one, he found that he was not going to ask." },
    { t: 'choice', id: 's4e9c9_door', style: 'dialogue', prompt: "*The arrow has not moved from seven.*", options: [
      { tag: 'Go', text: "“Okay.”",
        fx: { flag: { s4e9Door: 'in' }, log: "Sun Apr 18, 12:50 AM. Whitney said her room was on four and to come see it. I said okay." },
        blocks: [
          { t: 'p', text: "He looked up once more at the arrow. It was still on seven. It was going to stay there." },
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "“Okay,” Whitney agreed, as if he had named a price and she thought it fair. She reached past him and pressed the button with one knuckle. The bell went. The same walnut box came back up for them, empty, with the mirror in it. He got in and stood facing the doors, and did not look at himself. She pressed four." },
          { t: 'p', text: "The car went down past seven without slowing. He watched the number light and go out. Beside him Whitney hummed something, two bars of it, and took off one earring." },
          { t: 'p', text: "It was five to one when the doors opened on the fourth floor." }
        ] },
      { tag: 'Walk away', text: "“I’m driving. I should go.”",
        fx: { flag: { s4e9Door: 'valet' }, log: "Sun Apr 18, 12:50 AM. Whitney said her room was on four. I said I was driving and took the stairs. She had my valet ticket." },
        blocks: [
          { t: 'p', text: "“I’m driving,” he said. “I should go.”" },
          { t: 'p', text: "“Should you,” Whitney said. She did not argue. She stepped back to let him by, and that was worse than arguing." },
          { t: 'p', text: "He did not wait for the elevator. He could not stand in front of that arrow for another minute. He found the stair door past the coat check and went down ten floors of it, fast, with his hand on a cold rail, past a seven painted on a landing wall that he did not slow for. He came out through the lobby and the front doors onto the Circle. It was cold enough to feel in his teeth. The monument stood up white in its lights in front of him, with nobody near it." },
          { t: 'p', text: "The valet was the man in the cap who had taken the car at six. He was blowing on his hands. Wes dug in his pocket and gave him the stub." },
          { t: 'p', text: "The man turned it over. “Sir, this is for a coat.”" },
          { t: 'p', text: "He went through the blazer. Side pockets, inside pocket, the breast pocket behind the square. He had a coat-check stub and no coat, because he had not brought one. He had no ticket for the car." },
          { t: 'p', text: "The door opened behind him. Whitney came out onto the marble step in her stocking feet, with her shoes hooked on one finger and a small paper ticket held up between two others." },
          { t: 'p', text: "“You’ll want this. It was in your blazer. I went through your blazer; I’m not going to lie about it.” He reached for it, and it moved six inches up and back, just out of reach. “I had it by the salad, sugar. You never felt a thing.” She tucked it down the front of her dress, with great composure, in front of the valet. “It’s going upstairs. So am I.”" },
          { t: 'p', text: "He laughed. He had not expected to be able to. It came up out of him on a cold sidewalk in front of a stranger in a cap, at the plain nerve of her. The valet looked carefully at the monument." },
          { t: 'p', text: "“That’s theft,” Wes said." },
          { t: 'p', text: "“That’s foresight. Come in, it’s freezing, and I’m not wearing shoes for you.”" },
          { t: 'p', text: "He went back in. She pressed the button herself. The car that came was the same walnut box with the mirror in it. He stood facing the doors and did not look up at the arrow. It was five to one when they opened on the fourth floor." }
        ] }
    ] }
  ],
  next: 'four_seventeen'
});
