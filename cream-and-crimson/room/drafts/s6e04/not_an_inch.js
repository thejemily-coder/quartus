// S6E04 not_an_inch — "Not an Inch" — TIER-1 ★ (DECISIONS S6E04-4: he ASKS; her answer is fixed; he is happy not to). Group A. sc 13, target 1,200.
// Thu Sep 23, 2010, 9:40–10:05 PM. The Saab, moving. East, then the county roads.
// c10 s6e04c10_ask (direct | sideways | offer) -> s6NotAnInch. Her answer is the SAME sentence in all three, exact:
//   "You do not change how you are with me in public. Not an inch." Then: "It is the only part of my week I do not have to arrange."
// caroline.trust +1 (< 45): he asked instead of deciding. He gives no reason and she asks for none. Kasia's porch is UNSAID (he keeps her confidence; reason is in side_door).
// The Hamilton at ten, wound in her car, in the dark, by feel. She listens.
// NEVER: his reason; Kasia named to her; "why do you ask"; any rule, list or term; "careful"; Caroline thanking him; Reid's name; "Wes" from Caroline.
PART('not_an_inch', {
  title: "Not an Inch",
  location: "The navy Saab · east out of Bloomington, the county roads",
  time: 'Thu Sep 23, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She drove the way she wrote. She did not make a motion that she did not need. She signaled for turns on roads where there was nobody to see the signal. She went east on Tenth, out past the bypass, and the town thinned out, and then there was only the road and a ditch and the fields." },
    { t: 'p', text: "He watched the road for a mile. The top was up and the windows were down an inch, and the air that came in smelled of cut corn." },
    { t: 'p', text: "He had a porch in his chest. At a quarter past two that afternoon he had stood on the side steps of her house with a manila envelope, and a girl with ink to the wrist had come out and shut the door behind her. She had told him what she had seen since August, item by item. She had told him what she would do, and where she stood. She had kept all of it for a month without being asked. He had walked back down Jordan having decided to tell the driver of this car nothing about it, and it had stayed decided. That was not what troubled him." },
    { t: 'p', text: "What troubled him was the list. Kasia had been able to make one. A fork across a sofa on Monday. Her feet under his leg. Her arm, in front of four freshmen who wrote things down. Her hand on his in a room with the door open, an hour ago, with the president of the house thirty feet off. He had not arranged any of it, and she had not hidden any of it. If one person had counted it up, another could." },
    { t: 'p', text: "He could decide it for her. He could simply sit a foot farther off tomorrow and let her find out. Three weeks ago he would have. He had decided a good many things for her in three weeks, and she had shouted at him on a porch." },
    { t: 'p', text: "So he asked." },
    { t: 'choice', id: 's6e04c10_ask', style: 'dialogue', prompt: "The car is hers and the road is empty. You are not going to tell her why you are asking. Ask.", options: [
      { tag: 'Direct', text: "“Should I be pulling back? In front of people.”",
        fx: { flag: { s6NotAnInch: 'direct' }, log: "Thu Sep 23, her car. I asked her straight whether I should pull back from her in front of people." },
        blocks: [
          { t: 'p', text: "“In the house,” he said. “Monday. Tonight. Should I be pulling back? In front of people.”" },
          { t: 'p', text: "He said it to the windscreen. He gave her no reason. He listened for her to ask for one, and she did not. She was not a person who asked why a question had been put. She only looked to see whether it was a real one." }
        ] },
      { tag: 'Sideways', text: "“Your arm. The fork. Your feet. If you’d rather I didn’t answer that in front of the room, tell me.”",
        fx: { flag: { s6NotAnInch: 'sideways' }, log: "Thu Sep 23, her car. I asked her whether she would rather I didn't answer her in front of a room." },
        blocks: [
          { t: 'p', text: "“Your arm,” he said. “The fork. Your feet.” He kept his eyes on the road. “If that’s a thing you’d rather I didn’t answer in front of the room, tell me, and I won’t.”" },
          { t: 'p', text: "It was the long way round, and he knew it. He had put it on her arm and her fork so as not to put it on himself. He gave her no reason. She did not ask for one. Her eyes went once to her own hands on the wheel, as if to check that they were the ones he meant." }
        ] },
      { tag: 'Offer', text: "“I can be less. In public. If that’s safer for you, I’ll do it.”",
        fx: { flag: { s6NotAnInch: 'offer' }, log: "Thu Sep 23, her car. I offered to be less with her in public, if that was safer for her." },
        blocks: [
          { t: 'p', text: "“I can be less,” he said. “In public. If that’s safer for you, I’ll do it, and I won’t make you ask twice.”" },
          { t: 'p', text: "He meant it. It would cost him the best three hours he had had since August, on a sofa, with a worse plate, and he would have paid it. He gave her no reason. She did not ask for one. Her chin came up a quarter of an inch at the word *less*, as it did at a word she meant to strike." }
        ] }
    ] },
    { t: 'p', text: "She did not answer at once. There was a corner coming, a right angle round somebody’s fence line, where the county road had been laid out to suit a farm. She took her foot off the gas, and changed down, and took the corner, and brought the car straight." },
    { t: 'p', text: "Then she said it to the road." },
    { t: 'p', text: "“You do not change how you are with me in public. Not an inch.”" },
    { t: 'p', text: "It was not loud. It was the voice in which she gave a final reading of a sentence, with the commas where they were going to stay." },
    { t: 'p', text: "The headlights ran along a row of fence posts. He waited. He did not think she was finished, and she was not." },
    { t: 'p', text: "“It is the only part of my week I do not have to arrange,” she said." },
    { t: 'p', text: "She stopped there. She did not say whose week the rest of it was arranged for. She did not say a name, or a house, or what a Friday was like. She did not tell him to be watchful in some other way to make up for it. She had been asked a question about one thing, and she had ruled on that thing, and she laid down nothing else beside it." },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'p', text: "He found that he had been holding his shoulders up. He let them down. It was the second time that day." },
    { t: 'p', text: "He was happy. It was a plain thing, and he let it be one. He had been ready to give up the sofa and her arm and the fork, and he had been told to keep every one. He sat in her car on a county road and grinned at a fence." },
    { t: 'p', text: "“Okay,” he said. “Not an inch.”" },
    { t: 'p', text: "“I said it first.”" },
    { t: 'p', text: "“I’m agreeing.”" },
    { t: 'p', text: "“You are repeating. It is different.”" },
    { t: 'p', text: "“I’m agreeing by repeating.”" },
    { t: 'p', text: "“That is how a parrot agrees.” Her mouth was not straight. In the light from the dash he could see exactly which way it was not straight, this time." },
    { t: 'p', text: "Her right hand came off the gear lever. It crossed the handbrake in the dark and found his hand on his knee, and she did not have to look for it. She took it and brought it back with her, and set it on the knob of the lever, and put her own hand over it." },
    { t: 'p', text: "The road rose and bent. She changed up, with his hand under hers, and he felt the gate of the gears go through his palm. A half mile on there was a stop sign at a crossroads with a grain bin at it. She changed down for that with her wrist. She did not let go either time. He had never been taken through a gearbox by the hand before." },
    { t: 'p', text: "Nobody was at the crossroads. She stopped for the sign all the same, a full stop, and looked both ways, and went on." },
    { t: 'p', text: "After a while she turned her eyes to the clock in the dash. It was a small green clock, and it kept good time, because she had set it herself." },
    { t: 'p', text: "“It is ten,” she said." },
    { t: 'p', text: "She gave him his hand back for it. He did not need the light. He found the crown of the Hamilton with his thumb and finger, in the dark, in her car, and wound it by feel. Twenty turns. He had done it in a great many places. He had never done it with anybody listening." },
    { t: 'p', text: "She was listening. She had let the car slow a little to hear it over the road. It is a small sound, a watch being wound, and a dry one. He saw her count them. Her lips did not move, but her finger did, on the wheel, and at twenty it stopped a half second before he did." },
    { t: 'p', text: "“Twenty,” she said." },
    { t: 'p', text: "“Twenty.”" },
    { t: 'p', text: "She put out her hand, palm up, on the gear lever, without looking. He put his in it. A mile farther on there was a gravel pull-off beside a field, and she slowed for it." }
  ],
  next: 'the_fifth'
});
