PART('wed_noon', {
  title: "Returned",
  location: "The Kelley steps; then Briscoe Quad · the fourth-floor lounge",
  time: 'Wed Dec 16, 2009 · 10:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He sat down on the Kelley steps with his coat under him. Lincoln had gone ahead, to see a man about a box." },
    { t: 'p', text: "The phone had it at the top of the list, in red. *Dad. Missed. Mon 7:40 PM.* He had owed the call for a day and a half. He had told himself after the final, and it was after the final. He pressed the name before he could amortize that too." },
    { t: 'p', text: "It rang once, and most of the way through a second time." },
    { t: 'p', text: "“Wes.” Behind his father there was a hallway, with a cart going down it, and a woman’s voice on a ceiling speaker asking for somebody by number. He was between cases. He would have his glasses pushed up in his hair. “I tried you Monday.”" },
    { t: 'p', text: "“I know. I’m sorry.”" },
    { t: 'p', text: "“Don’t be. Your mother saw it on the computer before I did. She’s been not calling you very loudly.”" },
    { t: 'p', text: "“Maggie said.”" },
    { t: 'p', text: "“Maggie was sent.” A door shut at his father’s end, and the hallway went away. He had found a room. He waited in it. He did not ask a question. He had never needed one to get a history out of anybody." },
    { t: 'choice', id: 'e4m1_dad', style: 'dialogue', prompt: "*The plain fact. He has had two days to find the shortest way of saying it.*", options: [
      { tag: 'Plain', text: "“She ended it. Monday. She was kind about it.”",
        blocks: [
          { t: 'p', text: "“She ended it. Monday. She was kind about it.”" },
          { t: 'p', text: "“She would be,” his father said. He had held a cup of ice for her for a half of basketball, and kept it level." }
        ] },
      { tag: 'Boundary', text: "“It’s over, Dad. I don’t want to do the why on a telephone.”",
        blocks: [
          { t: 'p', text: "“It’s over, Dad. I don’t want to do the why on a telephone.”" },
          { t: 'p', text: "There was a short silence. It was not a hurt one. It was a man moving a question from one pocket to another." }
        ] },
      { tag: 'Logistics', text: "“It’ll be one fewer on Saturday. That’s most of it.”",
        blocks: [
          { t: 'p', text: "“It’ll be one fewer on Saturday. That’s most of it.”" },
          { t: 'p', text: "“That is not most of it,” his father said, mildly. “But it’s the part your mother can do something about. I’ll tell her.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { dadCall: true } } },
    { t: 'p', text: "“All right. I won’t ask on a telephone.”" },
    { t: 'p', text: "A breath went down the line. Wes knew it. It was the one his father took in a doorway, before he went in to tell a family how long." },
    { t: 'p', text: "“Your sister says you didn’t do anything wrong.”" },
    { t: 'p', text: "“I didn’t.”" },
    { t: 'p', text: "“That’s the harder kind. I’m sorry, son.”" },
    { t: 'p', text: "It was the third time this week that someone had told him so, and each of them had got there alone. He looked down the steps. A girl was dragging a suitcase across the bricks toward Tenth, and it tipped over at every seam." },
    { t: 'p', text: "“Thanks, Dad.”" },
    { t: 'p', text: "“Saturday.” That was his father putting his glasses back on. “The envelope’s on the hall table. Your mother hasn’t touched it; she dusts around it. I haven’t said a word. You’ll say it at the table, and I’ll say I knew.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“And your mother wants the boy from Wenzhou. The halls close and he has an aunt in Chicago he can’t get to until after Christmas. She says ‘bring him,’ and she isn’t asking you, so I’m not either.”" },
    { t: 'p', text: "“How does Mom know about his aunt?”" },
    { t: 'p', text: "“I have been married to her a long time and I couldn’t tell you. They’re paging me. Drive the limit.”" },
    { t: 'p', text: "He was gone. Wes sat with the phone on his knee. Nobody had asked him why. A name had not been needed, and so it had not been said. He found that he had been holding his shoulders up for it." },
    { t: 'card', kind: 'location', text: "Briscoe · the fourth-floor lounge · 12:10 PM" },
    { t: 'p', text: "He came in by the north door and up the stairs." },
    { t: 'p', text: "Lincoln had the big table. On it was a carton with Chinese printing on four sides, and two shaped blocks of white foam, and the rice cooker, which he was lowering into the first block with both hands, like a man bathing a baby. He had kept the carton since August. He had kept the twist tie off the cord. Before the pot went in he lifted it, looked underneath, and set it back." },
    { t: 'p', text: "“The halls close Saturday,” he said. “I have asked the office whether a person may remain in a closed hall. The office has said that this is what ‘closed’ means.”" },
    { t: 'choice', id: 'e4m2_lincoln', style: 'dialogue', options: [
      { tag: 'Her say-so', text: "“My mom says you’re coming. She doesn’t take no.”",
        fx: { flag: { lincolnCarmel: 'ellen' } },
        blocks: [
          { t: 'p', text: "“My mom says you’re coming to Carmel. Till your aunt’s. She doesn’t take no.”" },
          { t: 'p', text: "Lincoln fitted the second block of foam over the lid and pressed it down at each corner." },
          { t: 'p', text: "“I will not refuse a mother,” he said. “I have one.”" }
        ] },
      { tag: 'His own', text: "“I’d like you there. I could use a person in the car.”",
        fx: { stat: { 'lincoln.bond': 1 }, flag: { lincolnCarmel: 'wes' } },
        blocks: [
          { t: 'p', text: "“Come to Carmel. Till your aunt’s. My mom already said, but that’s not why. I’d like you there. I could use a person in the car.”" },
          { t: 'p', text: "Lincoln had the second block of foam in his hands. He did not put it on. He was quiet for a moment, and Lincoln was not often quiet by accident." },
          { t: 'p', text: "“Then I am coming as a person,” he said. “Not as a guest.” He fitted the foam over the lid and pressed it down at each corner. “I will still bring the rice cooker.”" },
          { t: 'p', text: "“My mom has a rice cooker.”" },
          { t: 'p', text: "“She has *a* rice cooker.”" }
        ] }
    ] },
    { t: 'p', text: "He folded the flaps in order, and the carton shut as it had shut at the factory. Wes left him to the tape." },
    { t: 'p', text: "In 4N-12 he opened the laptop, and there was one red thing. It was an invitation." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'kyle_brandt', text: "invited you to the event Carmel NYE @ Brandt’s. Thursday, December 31 at 9:00pm. 61 attending.", time: 'Today at 11:22am' }
    ] },
    { t: 'p', text: "Sixty-one. He ran down the names. It was the Carmel High class of 2009, with the grown-ups taken out." },
    { t: 'p', text: "Under the invitation Kyle’s post was still on his Wall, from yesterday morning, with its seven *O*’s. *Call me.* There were three choices on the event, in a row. He clicked the middle one. *Maybe Attending.*" },
    { t: 'p', text: "He did not call yet. He had returned one call today, and it had gone all right, and he did not want to try his luck." }
  ],
  next: 'porch_gwen'
});
