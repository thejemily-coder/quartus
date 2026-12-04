PART('cold_open', {
  title: "Forty-Four of Fifty",
  location: "The SRSC · the upstairs courts",
  time: 'Mon Dec 7, 2009 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 2 } } },
    { t: 'p', text: "At a quarter past five on the Monday of dead week the upstairs courts had one row of lights on, the row over the near basket. The other five courts went back into the dark like a parking garage. A floor fan stood by the door, turning its head from side to side at nobody. There was the fan, and there was the ball." },
    { t: 'p', text: "Dead week was the week before finals. Nothing was allowed to be due in it, and so everything was. None of the people it was due from were here yet. The man at the front desk had swiped two cards and gone back to his crossword." },
    { t: 'p', text: "Isaiah Booker was at the line in the gray sweatsuit with the hood strings tied. He was still flat-footed, under orders, with his heels down. That was the only thing about it Wes knew from last week." },
    { t: 'p', text: "Last week he had shot like a man at prayer, which he was. It had been three dribbles, a breath, and his lips moving. This morning there were no dribbles and no breath. He caught the ball and it was gone again. It went up hard and flat, and when it dropped he had his hands out for the next one before it was through the net. He was not shooting at the rim. He was shooting at something behind it." },
    { t: 'p', text: "Wes rebounded. Three steps, the catch, a chest pass, three steps back. He had done it every morning since September, and the rule was that nobody talked. It was the best hour either of them had. They had never said so, because that would have been talking." },
    { t: 'p', text: "Nine went in. Ten. The ball came through the net with a sound like a page being torn out." },
    { t: 'p', text: "“Tomorrow they strap me to a board,” Isaiah said, “and stand me up till I fall down.”" },
    { t: 'p', text: "Wes held the ball a second. Then he passed it." },
    { t: 'p', text: "“That’s the whole test. I asked. I said, what else do y’all do, and the lady said, that’s it. They wait.” It went up, and in. “They got a table and a clock, and they wait on me.”" },
    { t: 'p', text: "Three steps, the catch, the pass." },
    { t: 'p', text: "“My daddy wants to come. I told him he’s got a route.” This one hit the back iron and stood up over the rim, and came down on the wrong side. It was his first miss in eleven. He did not look at it. He had his hands out." },
    { t: 'p', text: "“If I go down on that table, I’m a guy who goes down. That’s what they write. And if I don’t go down, I’m a guy who lied on a form for no reason.”" },
    { t: 'p', text: "The ball had come off the heel of the rim, an easy one, straight at Wes’s chest. He caught it half a second late, against his shirt, with a slap that went down the dark courts and came back." },
    { t: 'p', text: "Isaiah looked at him then. He still had his hands out." },
    { t: 'choice', id: 'e2m1_line', style: 'dialogue', prompt: "*He has never said “lied” about it before.*", options: [
      { tag: 'Straight', text: "“You asked. You’re going. That’s the opposite of the form.”",
        fx: { flag: { line: 'straight' } },
        blocks: [
          { t: 'p', text: "“You asked,” Wes said. “You’re going. That’s the opposite of the form.”" },
          { t: 'p', text: "He passed it. Isaiah took it and, for the first time that morning, kept it. He turned the ball over once in his hands until he had the seams." },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "It went up with some air under it, and dropped in clean." },
          { t: 'p', text: "“Say it again tomorrow in the car,” Isaiah said. “Slower. I’m going to be hungry and I won’t be listening.”" }
        ] },
      { tag: 'His way', text: "“Shoot.”",
        fx: { flag: { line: 'shoot' } },
        blocks: [
          { t: 'p', text: "“Shoot,” Wes said, and passed it." },
          { t: 'p', text: "Isaiah laughed through his nose. It was the first sound all morning that he had not meant to make." },
          { t: 'p', text: "“That’s it? That’s the sermon?” He had the ball on his hip. “Three months I been praying for you by name, out loud, in your hearing. I get one word back, and it ain’t even about the Lord.”" },
          { t: 'p', text: "“It’s about your elbow.”" },
          { t: 'p', text: "“My elbow is *fine.*” He shot. It went in. He looked put out about that, and then he did not." }
        ] },
      { tag: 'Ask', text: "“What do you say in Scripture at the line? You said you’d start.”",
        fx: { stat: { 'wes.asks': 1 }, flag: { line: 'scripture' } },
        blocks: [
          { t: 'if', cond: "s['wes.asks'] > 15", then: [ { t: 'set', fx: { setStat: { 'wes.asks': 15 } } } ] },
          { t: 'p', text: "“What do you say in Scripture at the line?” Wes said. “Thursday you said you’d start.”" },
          { t: 'p', text: "He passed it. Isaiah took it and kept it, and looked at the rim for a while as if it had asked him." },
          { t: 'p', text: "“‘Be still.’”" },
          { t: 'p', text: "“That’s two words.”" },
          { t: 'p', text: "“It’s the only two I can get out in ten seconds.” He bounced it once, which he had not done all morning. “There’s more to it. There’s a whole rest of the verse. I ain’t got to the rest yet.”" },
          { t: 'p', text: "His lips moved. Two words’ worth. The ball went up and in." }
        ] }
    ] },
    { t: 'p', text: "He shot fifty. On Thursday he had made forty-four. He stood at the line afterward with a towel around his neck and the ball under his arm, and this morning he did not read off the misses. It would have taken a while. There were twelve of them." },
    { t: 'p', text: "“Thirty-eight,” he said. “On a Monday. With my heels on the floor.” He wiped his face. “Put it in the book. Don’t put it in the book.”" },
    { t: 'p', text: "He sat down on the baseline to unlace. He always unlaced the left one first." },
    { t: 'p', text: "“Number twenty-one’s in New York tomorrow night,” he said, to the shoe. “Whole team. They fly this afternoon. And I’m on a board.”" },
    { t: 'p', text: "“Seven o’clock.”" },
    { t: 'p', text: "“Seven o’clock. Nothing to eat after midnight. They wrote that down twice, like I was a gremlin.” He pulled the shoe off and looked into it. “Tell your brother I’m resting it at altitude. Hospital’s on a hill.”" },
    { t: 'p', text: "“It’s not much of a hill.”" },
    { t: 'p', text: "“He’s eleven. Tell him it’s a hill.”" },
    { t: 'p', text: "Wes’s hoodie was folded on the baseline with the phone lying on it, face up. At two minutes to six the phone lit, and buzzed once against the zipper." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'colin', text: "my room, 8. before class. bring nothing.", time: 'Mon 5:58 AM' }
    ] },
    { t: 'p', text: "Colin Ambrose texted the way other men sent telegrams, as if every word were billed. He had never in his life been awake at this hour on purpose." },
    { t: 'p', text: "Wes read it. Then he read the last two words again. A man tells you to bring nothing when he is afraid of what you might bring. Or he has it all there already, and wants your hands free." },
    { t: 'p', text: "Isaiah had the other shoe off. Wes put the phone in the pocket of the hoodie and picked up the ball bag. By the door the fan turned its head toward them, and then away." },
    { t: 'card', kind: 'act', text: "DEAD WEEK" }
  ],
  next: 'colin_room'
});
