// S3E06 owen_walk — "A Better Experience". Group E (Opus). heat 0.
// Wed Feb 10. Opens 5:15 AM with "Forty-four." through the wall (he came back from Teter in the dark to change, as on Monday;
// call #30 was in the Teter hall, per wildermuth_four). Then 11:25 AM, Tenth Street to the Union in snow.
// Deviation (geography): Owen comes out of the Wells Library on Tenth, not Ballantine (Ballantine is on Kirkwood, off this route);
// it also pays Reid's "nobody's at the library that much" without Wes relaying anything. Kelsey's invitation reaches Owen through
// Wes ("she said if I saw you"), since union_nine has her introduce him to the table as a stranger.
// e6c13_pitch: owenPitch 'honest' (canon) | 'chair' | 'there'. honest, there: owen.trust +1 (clamp 20) -> 10.
// Option b quotes the hat's topic (dinnerLecture, set in pledge_back: tariff | canal | cicero).
// Wes vouches honestly (they drink; nobody gets carried anywhere); no oversell; no promise of a bid (he is a pledge).
// Owen does NOT answer: "I'm not saying no. I'm not saying anything." Julie stays live, off the page. No Dean, Cole or hearing.
// Reid's question is not relayed (half a clause; Owen does not ask). Ends on Kelsey standing on a chair to wave through the glass.
PART('owen_walk', {
  title: "A Better Experience",
  location: "Tenth Street to the Indiana Memorial Union",
  time: 'Wed Feb 10, 2010 · 11:25 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'p', text: "He had come back from Teter in the dark again to change, and was sitting on the edge of the bed with one sock on when it came through the wall." },
    { t: 'p', text: "“Forty-four.”" },
    { t: 'p', text: "“Forty-four,” he said, and put the other sock on." },
    { t: 'card', kind: 'time', text: "11:25 AM" },
    { t: 'p', text: "The snow had stopped some time in the night and then thought better of it, and was coming down again now in a fine, undecided way that did not add up to anything. The plows had been along Tenth. The sidewalks were somebody else’s department." },
    { t: 'p', text: "Owen Renner came down the library steps with his hood up and his hands in the front pocket of his sweatshirt, and saw Wes going by on the walk below, and stopped on the last step as if he had been caught at something. Then he came down it." },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Hey. Where are you headed?”" },
    { t: 'p', text: "“Lunch. Wright, I guess.” He shrugged inside the hood. “Wherever.”" },
    { t: 'p', text: "“There’s a table at the Union on Wednesdays. Kelsey’s.” It had been put to him this week as an instruction, with a finger on his chest. “She said if I saw you, you’re on the list. There’s a list. Lincoln has it.”" },
    { t: 'p', text: "“I don’t know her.”" },
    { t: 'p', text: "“That’s not a thing that stops her.”" },
    { t: 'p', text: "Owen looked down Tenth toward the Union, and the laugh got there before he did, short and surprised at itself. “Okay,” he said. “Lunch.”" },
    { t: 'p', text: "They walked. It was a long way in snow, past the fountain under its white lid and the empty benches and the bike racks gone to sculpture. Owen kept his eyes on the sidewalk a yard ahead, the way he walked everywhere now. For a block he said nothing, and then he said the thing he had been carrying since the steps." },
    { t: 'p', text: "“So you’re in.”" },
    { t: 'p', text: "It had gone round the whole of Jordan Avenue by breakfast. *Kincaid’s cleared.* Wes had heard it said in the Briscoe elevator by two people he did not know, one of whom had it wrong." },
    { t: 'p', text: "“The nineteenth.”" },
    { t: 'p', text: "“Congratulations.” Owen meant it. It sat a little oddly in his mouth all the same, the word for joining a house, as if it had been in a drawer for a while and had picked up the smell of the drawer." },
    { t: 'p', text: "Wes had not planned to say anything. He found that he had been going to all the same, since a step at Franklin Hall a week ago, when he had told Owen he did not have to go back there and Owen had said he hadn’t. That had been half of a sentence. This was the other half." },
    { t: 'p', text: "“We rush again,” he said. “Informally. When there’s a class to make. It’s not a big thing, it’s guys on a porch. There’s a hat that’s been the hat since 1971, and a dog that wears a bow tie when there’s company, and a treasurer who will make you initial for a shovel.” He looked at the snow. “I’m just saying it’s there.”" },
    { t: 'p', text: "Owen walked a few steps. A girl went past them the other way under a pink umbrella, which was the wrong equipment for snow and she knew it." },
    { t: 'p', text: "“I’m kind of off houses,” Owen said, not looking at him." },
    { t: 'p', text: "Somewhere in the back of Wes’s head a man in a camel coat was holding out a coffee and saying *mine, not the house’s.* Owen had not asked. Wes let it go by." },
    { t: 'choice', id: 'e6c13_pitch', style: 'dialogue', prompt: "*He is off houses. He has every right to be. Say it straight, or don’t say it.*", options: [
      { tag: 'Honest', text: "“We drink. Nobody gets carried anywhere. That’s the whole difference and it’s the only one that matters.”",
        fx: { flag: { owenPitch: 'honest' }, log: "Wed Feb 10. Told Owen it’s there. He didn’t say." },
        blocks: [
          { t: 'p', text: "“We drink,” Wes said. “I’m not going to tell you we don’t. Nobody gets carried anywhere. That’s the whole difference, and it’s the only one that matters.”" },
          { t: 'p', text: "Owen walked six steps on that. Wes counted them." },
          { t: 'p', text: "“You’d say that to my mom.”" },
          { t: 'p', text: "“If she asks me straight, I’ll say exactly that.”" },
          { t: 'p', text: "“She’ll ask you straight.”" },
          { t: 'p', text: "“I know. She’s got a column.”" },
          { t: 'p', text: "It was almost a laugh. It got as far as Owen’s shoulders and stopped there, but it got that far." },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] }
        ] },
      { tag: 'Joke', text: "“Come Thursday. I have to give a lecture standing on a chair. That’s the pitch.”",
        fx: { flag: { owenPitch: 'chair' }, log: "Wed Feb 10. Told Owen it’s there. He didn’t say." },
        blocks: [
          { t: 'p', text: "“Come Thursday,” Wes said. “Dinner. I have to give a lecture standing on a chair. That’s the pitch.”" },
          { t: 'p', text: "“On what.”" },
          { t: 'if', cond: "f.dinnerLecture === 'canal'", then: [
            { t: 'p', text: "“The Erie Canal. As a love story.”" }
          ], else: [
            { t: 'if', cond: "f.dinnerLecture === 'cicero'", then: [
              { t: 'p', text: "“Cicero. As a pledge.”" }
            ], else: [
              { t: 'p', text: "“The Tariff of 1828. Defended.”" }
            ] }
          ] },
          { t: 'p', text: "Owen stopped walking. “…That’s the *pitch?*”" },
          { t: 'p', text: "“Five minutes. Heckling by footnote only. They score it on paper plates.”" },
          { t: 'p', text: "Owen started walking again. He was smiling at the sidewalk, in spite of himself, the way you smile at a dog doing something it should not be able to do." }
        ] },
      { tag: 'Plain', text: "“I’m not selling it. I’m telling you it’s there.”",
        fx: { flag: { owenPitch: 'there' }, log: "Wed Feb 10. Told Owen it’s there. He didn’t say." },
        blocks: [
          { t: 'p', text: "“I’m not selling it,” Wes said. “I’m telling you it’s there.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“That’s all.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "He took it the way it had been meant, which was the only way it had been meant. Wes could see him take it. He put it in his pocket with his hands." },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "Wes did not say anything about a bid. It was not his to offer; he had been a pledge again for one dinner, and had spent most of it passing the salt. He did not say the house was better than it was, either. It had a dog and a hat and a hole in its budget, and a pledge educator it had had to explain to Columbus at its own oak table. He knew that because he had been in the room. What he had said to Owen was what he knew." },
    { t: 'p', text: "They crossed Seventh. The Union came up out of the snow, all limestone and leaded glass, a building that looked like it had been in a war on the right side." },
    { t: 'p', text: "“I’m not saying no,” Owen said. “I’m not saying anything. I said a lot last week.”" },
    { t: 'p', text: "“You did.”" },
    { t: 'p', text: "“My mom’d have to hear it from you. Not from me.”" },
    { t: 'p', text: "“She can call.”" },
    { t: 'p', text: "Owen nodded at the snow, as if the snow had made a fair point." },
    { t: 'p', text: "At the doors he stopped, with his hand on the brass. Through the glass, past the long windows of the Commons, past the line and the trays and a table of somebody’s brothers in letters, there were two tables shoved together under the windows. On one of the chairs a tall girl in a sky-blue fleece was standing up, with a donut in one hand, waving the other over her head in a slow wide arc, like somebody bringing in a plane." },
    { t: 'p', text: "“Is that the girl who thanks the bus?”" },
    { t: 'p', text: "“That’s her.”" },
    { t: 'p', text: "She saw them see her, and waved harder. Somebody at the table, Lincoln by the shape of him, was holding the back of her chair with both hands and looking at the ceiling as if to ask it for patience. Wes lifted a hand to her through the glass. She had stood on a chair in a building full of people to show him where to sit, the way she did everything, all of her and out loud. He meant to be worth that. He held the door for Owen." }
  ],
  next: 'union_nine'
});
