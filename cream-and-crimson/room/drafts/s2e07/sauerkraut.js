PART('sauerkraut', {
  title: "An Accounting Class",
  location: "The Kincaid kitchen and stairs · then the driveway · Carmel",
  time: 'Fri Jan 1, 2010 · 1:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On New Year’s Day the Kincaids ate pork and sauerkraut. It was his mother’s mother’s rule. A pig roots forward and a chicken scratches backward, and you did not start a year on a bird. The roaster had been going since ten, and the whole house smelled of it, up to the attic." },
    { t: 'p', text: "Teddy ate the pork. The rest he took to arbitration." },
    { t: 'p', text: "“How much is luck? In forkfuls.”" },
    { t: 'p', text: "“Three,” said his mother." },
    { t: 'p', text: "“Is that three for the whole year, or is it by quarter?”" },
    { t: 'p', text: "“Theodore.”" },
    { t: 'p', text: "He ate three, and counted them aloud. Lincoln, who had asked for seconds, wrote the figure down." },
    { t: 'p', text: "His mother put a fourth plate under foil at the back of the stove. It was there in case a person ran by at six tomorrow and was thin. His father looked at the foil, and said, “Hm,” and went back to his fork." },
    { t: 'if', cond: "f.sullyAnswer === 'tomorrow'", then: [
      { t: 'p', text: "The phone had gone once already that day, at two minutes past nine, on the counter by the salt." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
        { from: 'sully', text: "four.", time: 'Fri 9:02 AM' }
      ] },
      { t: 'p', text: "He had asked for a number. It was a number." }
    ] },
    { t: 'p', text: "In the den the Big Ten was playing somebody in Orlando, and Teddy had the Rose Bowl circled for five in the *Star,* twice, in orange. Out in the driveway Lincoln had the back door of the Accord open. The rice cooker was in its carton on the seat with the belt across it. He pulled on the belt three times, hard, at three angles, and came in satisfied." },
    { t: 'p', text: "Wes went to the board with the gray marker. Under his mother’s *LINC — AUNT (CHICAGO) JAN 2,* he wrote:" },
    { t: 'beat', text: "***W. DRIVES. BACK LATE.***" },
    { t: 'p', text: "“Back late,” said Nora." },
    { t: 'p', text: "She was on the third stair, where she lived. She had read it before he had the cap on." },
    { t: 'if', cond: "f.nye === 'brandts'", then: [
      { t: 'p', text: "She had her phone open in her hand, on Kyle Brandt’s album. It had two hundred and six photographs in it, and in most of them, on the wall behind everybody, was the clock somebody had put up on the projector." },
      { t: 'p', text: "“You’re in the one at midnight,” she said. “Then there’s an hour of pictures, and Hannah’s in eleven of them, holding a cooler, and you’re in none. So it wasn’t her you were out in the car with. I did it twice.”" }
    ], else: [
      { t: 'p', text: "“Fifty-six minutes,” she said. “On a porch light. And Hannah was at Kyle’s the whole time, holding a cooler. I checked it against the album this morning. I did it twice.”" }
    ] },
    { t: 'p', text: "In October she had seen a girl in pearls by the food bins at a football game, and been told which class the girl was from, and that night she had saved a number under one letter. Nora did not forget what she was told. She kept it, and checked it against things." },
    { t: 'p', text: "“Chinatown’s got an accounting class in it now?”" },
    { t: 'choice', id: 'e7c8_envelope', style: 'dialogue', prompt: "*Nora, on the third stair, with one theory left.*", options: [
      { tag: 'The truth', text: "“I’m seeing a friend from school at noon. That’s all of it. It’s not Hannah and it never was.”",
        fx: { stat: { 'nora.trust': 1 }, flag: { noraChicago: 'truth' }, log: "Told Nora the truth on the third stair. No name in it." },
        blocks: [
          { t: 'p', text: "“I’m seeing a friend from school at noon. That’s all of it. It’s not Hannah and it never was.”" },
          { t: 'p', text: "Nora looked at him the way she looked at a negative. She held him up to the hall light, by the edges, and took her time." },
          { t: 'p', text: "“Does Mom know it’s not Hannah?”" },
          { t: 'p', text: "“Mom has a Tupperware in rotation.”" },
          { t: 'p', text: "“So no.”" },
          { t: 'p', text: "“So I haven’t lied to her.”" },
          { t: 'p', text: "“That’s very you.”" },
          { t: 'p', text: "She got up, and went past him, and down the basement stairs. A minute later the red light came on under the door." },
          { t: 'p', text: "It was on for twenty minutes. He dried the roaster and its lid. When she came up she had a manila envelope. It was sealed, and taped over the seal, and on the front, in grease pencil, an inch high, there were two letters." },
          { t: 'beat', text: "***C.W.***" },
          { t: 'p', text: "“Don’t look. I mean it. It’s not for you. If you look I’ll know. I taped it in a way.”" },
          { t: 'p', text: "“What is it?”" },
          { t: 'p', text: "“It’s a frame. It’s the only one on that roll where nobody knew I was there.”" },
          { t: 'p', text: "He took it by the edges, the way she had handed it. It was stiff. There was cardboard in with it. He did not turn it over." },
          { t: 'p', text: "She went back up. She stopped on the third stair, out of habit, and did not sit." },
          { t: 'p', text: "“Tell her I said it’s a tax.”" }
        ] },
      { tag: 'Also true', text: "“I’m driving Lincoln.”",
        fx: { flag: { noraChicago: 'lincoln' }, log: "Told Nora he was driving Lincoln. It was also true." },
        blocks: [
          { t: 'p', text: "“I’m driving Lincoln.”" },
          { t: 'p', text: "“You’re driving Lincoln.”" },
          { t: 'p', text: "“To his aunt.”" },
          { t: 'p', text: "“For eleven hours.”" },
          { t: 'p', text: "“It’s a long bow.”" },
          { t: 'p', text: "Nora nodded slowly. She nodded for some time." },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "She did not go downstairs. She came down the three stairs, and took the purple marker off the ledge, and wrote something very small on the board, after *BACK LATE.* Then she capped the marker and went up." },
          { t: 'p', text: "It was a question mark. It was there at supper. His father went by it twice, with a thumb, and nobody took it off." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "5:10 PM" },
    { t: 'p', text: "At dusk the Accord’s hood was up, and his father was under it in his good cardigan, reading the dipstick by what was left of the sky." },
    { t: 'if', cond: "f.noraChicago === 'truth'", then: [
      { t: 'p', text: "Wes had the envelope. He opened the driver’s door and slid it under the seat, flat, face down. His father’s eyes went to the manila. They came off it, and went back to the oil." }
    ] },
    { t: 'p', text: "“It’ll do.” He let the hood down, and pressed it shut with both palms. He did not drop a hood. “Hypothetically.”" },
    { t: 'p', text: "“You said you were out of those.”" },
    { t: 'p', text: "“I found one. Hypothetically. If a man were driving a houseguest to Chicago, and it took him till nine at night to do it.”" },
    { t: 'p', text: "Wes waited. A garage door went up across the cul-de-sac, and came down again." },
    { t: 'p', text: "“I’d want him to have a full tank both ways. That’s all I’d want.”" },
    { t: 'p', text: "He had two twenties in the pocket of the cardigan. They were folded once. They had been in there before he came out to look at any oil." },
    { t: 'p', text: "“And the card’s in the trunk.”" },
    { t: 'p', text: "“I know where the card is.”" },
    { t: 'p', text: "“Everybody knows where it is. Read it anyway.”" },
    { t: 'set', fx: { flag: { jimTank: true } } },
    { t: 'if', cond: "f.noraChicago === 'truth'", then: [
      { t: 'p', text: "Wes put the twenties in his coat." },
      { t: 'p', text: "“I’m seeing a friend from school at noon,” he said. “While Linc’s at his aunt’s. That’s all of it.”" },
      { t: 'p', text: "His father wiped his hands on a red shop rag, a finger at a time." },
      { t: 'p', text: "“Hm,” he said. “Noon’s a good hour. You can see what you’re doing.”" },
      { t: 'p', text: "He went in by the garage. He did not ask which friend." }
    ], else: [
      { t: 'p', text: "Wes put the twenties in his coat. His father wiped his hands on a red shop rag, and looked at the driver’s door, and then at the house." },
      { t: 'p', text: "“Nine’s late for an aunt,” he said. He left it there, and went in by the garage." }
    ] },
    { t: 'p', text: "In the den Teddy was calling plays in Pasadena. The first game had gone to the Big Ten, by two." },
    { t: 'p', text: "The desk rang at midnight, on the minute. It was nineteen minutes, and all of it was logistics: which lion, which side of the avenue, what a person did with a car. “The desk is not asking,” she said, near the end. “The desk is confirming that it did not ask.”" }
  ],
  next: 'i65'
});
