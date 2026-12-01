PART('cut_nora', {
  title: "Frame Nineteen",
  location: "Jim’s Audi · the lot north of Assembly Hall · a motel on the bypass",
  time: "Fri Oct 16, 2009 · 9:50 PM",
  pov: 'nora',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teddy was asleep against the door with the sign across his knees. He had held it up for two hours. Their father drove the half mile to a motel he had booked in August, with his glasses pushed up in his hair." },
    { t: 'p', text: "Nora had one earbud in. It was Arcade Fire, turned down until the shouting was only weather." },
    { t: 'p', text: "The Pentax was in her lap, and the counter said nineteen. You could not look at film. You had to carry it. She went back through the roll in her head, because she knew what was on every frame, and that was the reason to shoot it." },
    { t: 'p', text: "Seventeen was Isaiah’s father, with a disposable camera held up to his face. He had forgotten to press it." },
    { t: 'if', cond: "f.hysteria === 'stands'", then: [
      { t: 'p', text: "Eighteen was two fathers looking straight ahead." }
    ], else: [
      { t: 'p', text: "Eighteen was a free throw." }
    ] },
    { t: 'p', text: "She had taken nineteen from the hip, at the condiment island, without lifting the camera. It was a girl in pearls, looking at her brother. Her brother was looking at Teddy." },
    { t: 'p', text: "It was the only frame on the roll where somebody had not known she was there. It was also the one she would least like to explain." },
    { t: 'p', text: "She had known Wes’s face for sixteen years. For the last eighteen months it had come with a voice, a careful one, the kind you would use to carry soup. He used it on her. He used it on waiters. Tonight he had stood by a pretzel stand for six minutes, and it had been gone. He had just sounded like Wes." },
    { t: 'p', text: "She had noticed. She was not going to say so. She had a great deal of practice at not saying." },
    { t: 'p', text: "She got the enV2 open and started a new contact. She took the number off the corner of the roster, where it was written in pencil, in a hand so small it looked like a secret." },
    { t: 'p', text: "For the name she typed *Caroline.* She deleted it." },
    { t: 'p', text: "She typed *accounting,* and almost laughed, and deleted that." },
    { t: 'p', text: "She saved it under a single letter. **Y.** She shut the phone." },
    { t: 'p', text: "Her father’s eyes were in the mirror." },
    { t: 'p', text: "“Who was the young lady by the food bins?”" },
    { t: 'p', text: "“Somebody from his accounting class.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "They went a block without anything. A bank sign gave the temperature and took it back." },
    { t: 'p', text: "“He’s not going to be an accountant, Dad.”" },
    { t: 'p', text: "“No,” said Jim Kincaid. He put the turn signal on for an empty road. “I’m not worried. I’m observing.”" },
    { t: 'p', text: "She turned the song up. In the dark she wound the film on one frame, to twenty, so that nothing could land on top of it." },
    { t: 'set', fx: { flag: { noraFrame19: true } } }
  ],
  next: 'porch_fathers'
});
