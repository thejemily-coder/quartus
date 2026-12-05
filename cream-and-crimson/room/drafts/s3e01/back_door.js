PART('back_door', {
  title: "Front’s Open",
  location: "Briscoe Quad · the loading dock",
  time: 'Thu Jan 14, 2010 · 6:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was gray, and it was going to stay gray until about nine. He walked back from Collins with his collar up and his hands in the coat. The stub was folded in his fist, in the pocket. The crusted snow gave under his shoes with a noise like somebody eating cereal in the next room." },
    { t: 'p', text: "He had been asleep five hours in a bed made for one. He felt very well. He had been shown, with footnotes, that page 412 was a duke with a pension. He was not persuaded, and he looked forward to saying so." },
    { t: 'p', text: "He came across the lot with the building ahead of him and a few windows lit where people had eight o’clocks. The front doors were straight on, under the big lamp. He did not go to them. He went past the bike racks, where one frame had been locked up since August and now belonged to the weather, and round the north side to the dock. He had not decided anything. It was the way his feet went now." },
    { t: 'set', fx: { stat: { backWay: 1 } } },
    { t: 'p', text: "The dock was a concrete shelf with a yellow lip and two dumpsters, and a steel door that had no handle on the outside. As a rule you waited for somebody to come out. It was never long. A building with that many people in it is always putting one of them out the back." },
    { t: 'p', text: "This morning somebody was out already. Kristen from five was at the nearer dumpster in an IU Dance Marathon sweatshirt, with her hair wet and a pencil through the knot of it. She had her floor’s recycling bin up on her knee and was tipping cans. Five had had a Wednesday, by the sound of it. There was a good deal of Diet Coke in there, and some Red Bull, and under those a layer that she tipped faster and did not look at." },
    { t: 'p', text: "The door behind her was propped on a brick." },
    { t: 'p', text: "“If you’re from four and it’s about the noise,” she said, without turning round, “it was a birthday. It’s over. She’s nineteen and she’s sorry.”" },
    { t: 'p', text: "“I’m not here about the noise.”" },
    { t: 'p', text: "She turned round then, with the bin on her knee." },
    { t: 'p', text: "She looked at him. She looked at the sky, to see what time it thought it was. She looked at his shirt, which was Wednesday’s and had spent the night on a rag rug. She was not unkind about any of it. She had the face of somebody counting towels." },
    { t: 'p', text: "“Front’s open, you know,” Kristen said." },
    { t: 'choice', id: 'e1m13_front', style: 'dialogue', prompt: "*She is telling him a fact about a door.*", options: [
      { tag: 'Plain', text: "“I know.”",
        fx: { flag: { kristenDock: 'know' }, log: "The back way." },
        blocks: [
          { t: 'p', text: "“I know,” he said." },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "That was all she wanted with it. She shook the last can loose, and kicked the brick out of the way, and held the dock door open for him with her foot, with the empty bin on her hip. He went in under her arm." }
        ] },
      { tag: 'Honest', text: "“Habit.”",
        fx: { flag: { kristenDock: 'habit' }, log: "The back way." },
        blocks: [
          { t: 'p', text: "“Habit,” he said." },
          { t: 'p', text: "“That’s a weird habit.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "She tipped the bin again, and a can went down the inside of the dumpster, a long way." },
          { t: 'p', text: "“She’s not even on till Tuesday,” Kristen said. She said it as information, the way she might have told him the dryers on five were down again. Then she nudged the brick aside and held the door with her shoulder." }
        ] },
      { tag: 'Hands', text: "Take the bin’s other handle.",
        fx: { flag: { kristenDock: 'bin' }, log: "The back way." },
        blocks: [
          { t: 'p', text: "He did not answer it. He went up the three steps and took the other handle of the bin, and they tipped the rest of it together. It took about four seconds with two people. Then they carried it in between them, empty, through the steel door and past the mop sink to the foot of the stairs. It was not heavy. It was only an awkward thing for one person at ten to seven." },
          { t: 'p', text: "“Thanks,” Kristen said." },
          { t: 'p', text: "She did not say anything else. She took the bin by both handles and started up toward five with it, and he stood a minute on the bottom step. He thought that had probably been the kindest way it could have gone." }
        ] }
    ] },
    { t: 'p', text: "The north stairs smelled of radiator and floor wax. He went up them. He passed the step with the penny on it, between three and four, and did not sit down. Above him a door opened on five, and shut, and a bin went down on linoleum." },
    { t: 'p', text: "He was not hiding anything from anyone who had asked. Nobody had asked. He had a pass in his pocket with the purpose of the visit written on it in capitals, and he would have shown it to a judge." },
    { t: 'p', text: "He took the stairs quietly anyway." }
  ],
  next: 'lowell_form'
});
