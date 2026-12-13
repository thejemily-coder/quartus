// S5E06 the_rail — "The Rail" — cap 1,100. GROUP F. Fri Aug 6, 2010, ~3:10 PM CDT. The north field, the rail by the sound tent.
// The Black Keys on the north stage (V that they played Friday, north; NO set time on the page beyond the scene stamp; named once, no song).
// FREYA LUND (ROUND 2 Q2, USER: 19, Duluth, DePaul; a one-weekend person): nineteen (STATED here, by her); funny, unimpressed, no idea who he is. SEAM: this scene gives only
//   her age, the sound degree ("paying for a degree in it"), the roommates at the dance stage, "seceded". Duluth, DePaul and March are
//   left for Reid to get out of her in brother_k ("in one minute he had the whole of her"). Names are NOT exchanged here: Reid gets
//   "Freya" in brother_k; she calls Wes "Indiana" throughout (brother_k continues it).
// Physical: sunburnt nose, a bike-shop T-shirt, a black marker through her ponytail (Reid draws it out in brother_k), a ballpoint drawing
//   the stage on her forearm. Touch: ONLY her knocking his arm with the pen. Nothing that reads as a date.
// m13 s5e06m13_job (concrete | school | catcher) -> s5e6Job. In ALL options the talk reaches floors ("He did floors already. Floors was
//   good." in brother_k), drummers facing sideways, and whether a catcher hears the crowd.
// The cost: it is easy, and he notices that it is easy; Friday's first cost. Ends on Reid's hand and "Brother K!" (brother_k opens on his face).
// NEVER: her learning Caroline exists; flirting that means anything; her age unstated.
// Flags: s5e6Job; s5LollaGirl true.
PART('the_rail', {
  title: "The Rail",
  location: "Chicago · Grant Park, the north field",
  time: 'Fri Aug 6, 2010 · 3:10 PM CDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The group had split for water. Teo had a theory about which tent had the shortest line, and Yesenia had a better one, and Sully had gone with them for the argument. Rhett had found shade and a man he knew from the fourteenth floor. Kasia was somewhere taking pictures of strangers’ shoes. Wes had the rail by the sound tent to himself, his forearms on the hot metal and his back to forty thousand people, watching two men make more noise than the whole north end of Chicago." },
    { t: 'p', text: "It was the Black Keys. One guitar, one set of drums, and the drums turned sideways so the drummer was looking at the guitarist and not at anybody who had paid. It was loud enough that he could feel it in the rail." },
    { t: 'p', text: "Beside him a girl was drawing the stage on her own forearm in ballpoint." },
    { t: 'p', text: "She had got as far as the monitors and the risers and two little men, one of them sideways. She had a sunburnt nose and a black marker stuck through her ponytail like a pencil behind an ear, and a T-shirt from a bike shop with a cartoon of a wrench on it. She was annoyed. She was annoyed at the stage, specifically and professionally, and he liked her for it before she said anything." },
    { t: 'p', text: "“Two guys,” she said. She said it to him, because he was there. “Two. And it’s louder than the nine people before them. Explain that to me. I’m paying for a degree in it.”" },
    { t: 'p', text: "“They don’t have to share,” Wes said." },
    { t: 'p', text: "She looked at him properly then, sideways, the way the drummer was looking at the guitarist. “That’s actually not wrong. Nine people, everybody’s fighting for the same four hundred hertz. Two guys, nobody’s fighting. It’s just *open.*” She went back to her arm and gave the drummer a cymbal. “I’m nineteen, I’ve been to three of these, and that’s the first useful thing anybody’s said to me at one. My roommates are at the dance stage. I’ve seceded.”" },
    { t: 'p', text: "“From the dance stage?”" },
    { t: 'p', text: "“From my roommates. Where are you from?”" },
    { t: 'p', text: "“Indiana.”" },
    { t: 'p', text: "“Indiana,” she said, as though it were a name, and after that it was." },
    { t: 'p', text: "She did not ask him his. He did not ask her hers. It did not seem to be that kind of conversation. It seemed to be the kind people had at a fence, with a song between every sentence, and it was the first thing in weeks that had nothing riding on it at all." },
    { t: 'p', text: "Between songs she capped the pen and looked at him with the professional eye she had been giving the stage." },
    { t: 'choice', id: 's5e06m13_job', style: 'dialogue', prompt: "“What do you do, Indiana?”", options: [
      { tag: 'Concrete', text: "“I pour floors.”",
        fx: { flag: { s5e6Job: 'concrete' }, log: "Fri Aug 6, the north field. A girl at the rail asked what I do. I said I pour floors." },
        blocks: [
          { t: 'p', text: "“I pour floors.”" },
          { t: 'p', text: "“Like, *floors* floors?” She looked down at the trampled grass as though there ought to be one under it. “Who pours a floor? I thought floors just came with the building.”" },
          { t: 'p', text: "“Somebody pours them. Usually at five in the morning, before it gets hot.”" },
          { t: 'p', text: "“Okay, that’s a job,” she said, and seemed to mean it as a high compliment." }
        ] },
      { tag: 'School', text: "“I’m a sophomore. Allegedly business.”",
        fx: { flag: { s5e6Job: 'school' }, log: "Fri Aug 6, the north field. A girl at the rail asked what I do. I said I'm a sophomore, allegedly business." },
        blocks: [
          { t: 'p', text: "“I’m a sophomore. Allegedly business.”" },
          { t: 'p', text: "“*Allegedly.*” She was delighted. “What is it really?”" },
          { t: 'p', text: "“A lot of accounting. And this summer I pour floors.”" },
          { t: 'p', text: "“Now *that’s* a job,” she said. “Accounting is a thing that happens to you. Pour me a floor.”" }
        ] },
      { tag: 'Catcher', text: "“I was a catcher. Now I carry things.”",
        fx: { flag: { s5e6Job: 'catcher' }, log: "Fri Aug 6, the north field. A girl at the rail asked what I do. I said I was a catcher and now I carry things." },
        blocks: [
          { t: 'p', text: "“I was a catcher. Now I carry things.”" },
          { t: 'p', text: "“What things?”" },
          { t: 'p', text: "“Rebar. Buckets. Whatever’s going into a floor that day.”" },
          { t: 'p', text: "“A catcher who carries floors.” She wrote something very small on her wrist, below the drawing, and would not show him what. “Okay. I’m keeping that.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5LollaGirl: true } } },
    { t: 'p', text: "So he explained a floor. He had not meant to. She asked the next question and the next one, and they were good questions, about what went under it and why it cracked where it cracked, and he found he was telling her about gravel and wire mesh and the joints they cut in it on purpose so it would break where you told it to. She thought that was the best thing she had heard all summer. “You *decide* where it breaks? That’s a mix. That’s mixing. That’s what I do.”" },
    { t: 'p', text: "In return she told him why the drummer faced sideways, which was so the two of them could see each other’s hands, and why the man at the board in the tent behind them had a towel round his neck and the face of a priest. She wanted to know whether a catcher could hear the crowd. He said you heard one guy. Out of the whole crowd, always one guy, and always the same one, and you never once saw his face. She knocked his arm with the pen, hard, for emphasis. “That’s *exactly* it. That’s the whole job. You mix for the one guy.”" },
    { t: 'p', text: "He laughed. It came up out of him before he knew it was coming, and she looked pleased with herself and went back to drawing, and gave the guitarist a hat." },
    { t: 'p', text: "Her roommates, she said, were at the dance stage because they believed that a kick drum was a personality. She had lasted two songs. He said his friends had gone for water in three directions on three theories, and that one of them had laminated the schedule. She stopped drawing. “Laminated it.” “Six copies. One each. Your name on the top.” “At *home?* He laminated at *home?*” “He has a machine.” She looked out over the field as if she might see the man from where she stood. “Okay. I need to meet the laminator. That is a person who has decided some things about the world.”" },
    { t: 'p', text: "They talked for most of a set about nothing either of them would remember by Tuesday. It was easy. It was so easy that halfway through a song he caught himself noticing how easy it was, as if he had found his own hand doing something without asking him, and the noticing was a small cold thing in the middle of all that heat. He did not know what to do with it. He put it away and watched the stage." },
    { t: 'p', text: "She was a nice girl at a fence. That was all it was. It had been a long time since anything had been all it was." },
    { t: 'p', text: "The song ended, and the field roared, and in the roar a hand came down on Wes’s shoulder from behind, heavy and warm and entirely sure of its welcome, like a mortgage approval." },
    { t: 'p', text: "“*Brother K!*”" }
  ],
  next: 'brother_k'
});
