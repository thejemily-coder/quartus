PART('dani_quiet', {
  title: "No Drawer",
  location: "Briscoe Quad · the fifth floor, Dani’s room",
  time: 'Sat Nov 7, 2009 · 9:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The string lights were on, and the blinds were down. She had the euchre deck out on the bed between them, two-handed, which was a game she had invented in September because Sully would not come up five flights to lose." },
    { t: 'p', text: "He played like a man reading a menu. He led a nine. She took it with a ten and looked sorry for both cards." },
    { t: 'p', text: "She saw the wrist on that first trick. He knew the second she did. Her eyes stopped on the pale band where the strap had been, and went on to her hand. She took the next two tricks. She gathered the cards, and shuffled, and dealt him five more, all without a word, which for Dani was a long way to carry something." },
    { t: 'p', text: "She turned up the jack of clubs." },
    { t: 'p', text: "“You lost your tenure.”" },
    { t: 'choice', id: 'e8m8_wrist', style: 'dialogue', prompt: "*She tapped that crystal yesterday afternoon. She told it to stay.*", options: [
      { tag: 'Truth', text: "“Tack has it. He took it off me last night. Before I did something.”",
        fx: { flag: { wrist: 'told' }, log: "Saturday night, the fifth floor. Two-handed euchre and a bare wrist." },
        blocks: [
          { t: 'p', text: "“Tack has it,” he said. “He took it off me last night. Before I did something.”" },
          { t: 'p', text: "“Something like the website.”" },
          { t: 'p', text: "“…Like that.”" },
          { t: 'p', text: "“Did you?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“’Cause of him.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "She nodded for a long time, with the deck in her hand." },
          { t: 'p', text: "“I’m gonna buy that hillbilly a pop.” She put the deck down. “I said come back the same guy. You came back with a piece off and a guy holding it. I ain’t mad. I just don’t have a drawer for it.”" }
        ] },
      { tag: 'The wall, honestly', text: "“Can I not say tonight?”",
        fx: { flag: { wrist: 'later' }, log: "Saturday night, the fifth floor. Two-handed euchre and a bare wrist." },
        blocks: [
          { t: 'p', text: "“Can I not say tonight?”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "It was his. She had the pitch of it exactly, and the little drop at the end, and his face while he said it." },
          { t: 'p', text: "“See? I can do it too. Real restful word. I get why you like it.”" },
          { t: 'p', text: "She wasn’t being mean. She had tried it on to see how it felt from inside, and now she took it off again and picked up her cards." }
        ] },
      { tag: 'Lie', text: "“It’s getting fixed.”",
        fx: { stat: { 'dani.trust': -3 }, flag: { wrist: 'lie', daniLiedTo: true }, log: "Saturday night, the fifth floor. Two-handed euchre and a bare wrist." },
        blocks: [
          { t: 'p', text: "“It’s getting fixed.”" },
          { t: 'p', text: "“On a Friday night. In a barn.”" },
          { t: 'p', text: "She turned a card over. It was the nine of hearts, and it did nobody any good." },
          { t: 'p', text: "“Okay,” said Dani." },
          { t: 'p', text: "She knew. He had kept a door shut on her since October, and told her it was a door, and she had leaned on it without complaint. This was not that. It was the first lie he had told her. She looked at the card a second longer than a nine of hearts needed." }
        ] }
    ] },
    { t: 'p', text: "She pushed the cards to one side, his hand and hers and the kitty, without keeping them apart. For Dani that was like leaving a door open in winter." },
    { t: 'p', text: "“I want the hands.”" },
    { t: 'p', text: "He gave them to her across the bedspread. She turned them over, palms and then backs, like something that had come in the mail with her name spelled wrong." },
    { t: 'if', cond: "f.barn === 'took'", then: [
      { t: 'p', text: "Both palms were split across the pads where the twine had run, forty bales’ worth, and had closed up brown. She laid her thumb alongside one of the cuts, not on it. She did not ask what he had been carrying." }
    ], else: [
      { t: 'p', text: "They were not clean. The twine had left the same pink line across every finger at the second joint, not split, just printed there, and there was hay dust in the creases, and the knuckle, which was no news. She laid her thumb along the line on the left and did not ask what it was from." }
    ] },
    { t: 'p', text: "“They’re here,” she said. “You ain’t.”" },
    { t: 'p', text: "“I’m here.”" },
    { t: 'p', text: "“You’re in the room. That’s different. I looked it up.”" },
    { t: 'p', text: "He tried to find something to give her, and there was nothing with words on it. He had been like that since a porch at twenty to one. He could tell her the time. He could not seem to get past the time." },
    { t: 'p', text: "She let his hands go. She did not ask again. She got her back against the cinderblock and a pillow in her lap, and patted the pillow twice, as she would have called a dog she liked." },
    { t: 'p', text: "“Down. Face that way. I need a table.”" },
    { t: 'p', text: "He lay down with his head in her lap and his face to the room. She tapped the deck even on his shoulder blade and began to lay out solitaire on his back, seven columns, the cards ticking down one by one through his shirt. She did the play-by-play in the desk voice, the one for residents who had lost a key." },
    { t: 'p', text: "“Okay. Red seven’s looking for a black eight. Black eight’s not picking up. Typical.” A card. “Queen of diamonds. She don’t need nobody, she’s got a job.” A card. “This king’s been sitting on an empty space since Tuesday. Somebody tell him. Don’t move, you’re my whole tableau.”" },
    { t: 'p', text: "He laughed, once, into the pillow. He felt it shift four columns, and felt her straighten them with one finger. Her other hand had got into his hair at some point and was not doing anything there. The radiator knocked. Through the wall Kristen had a television on, low, with a crowd in it." },
    { t: 'p', text: "He almost slept." },
    { t: 'p', text: "When she spoke again it was to the back of his head, in the other voice, the one that read things out like weather." },
    { t: 'p', text: "“My dad went quiet in January. Ten months. I lived with it till August, and I been calling home to it ever since. I know what it sounds like. I ain’t scared of it. I just know I can’t get in there with a crowbar.”" },
    { t: 'p', text: "A card went down between his shoulders." },
    { t: 'p', text: "“So I’m not gonna try. I’m gonna sit here till you come out. That’s what I got.”" },
    { t: 'p', text: "It was a great deal to have. He knew that. He lay under forty cards with her hand on his head, and he could not get one word up to her. She dealt the next card as though he had answered. She turned over the whole deck that way, and won, and told him so." },
    { t: 'p', text: "At five past eleven she swept the cards off him in two passes." },
    { t: 'p', text: "“Go sleep in your own bed. You’re thinking so loud Kristen’s gonna knock.”" },
    { t: 'p', text: "He sat up. She fixed his collar, which did not need it, and walked him the nine feet to the door in her socks, and kissed him at the corner of the mouth." },
    { t: 'p', text: "“Text me a word in the morning.” She had the door in one hand. “Not that one.”" },
    { t: 'p', text: "He went down one flight. He did not look at his wrist on the stairs. He was in his own bed by eleven-twenty, alone, with Isaiah breathing evenly across the room and the phone on his chest." }
  ],
  next: 'cut_sink'
});
