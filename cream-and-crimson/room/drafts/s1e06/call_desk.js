PART('call_desk', {
  title: "It Rings",
  location: "Briscoe 4 · the top bunk, then the hall",
  time: "Mon Oct 12, 2009 · 12:20 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: This desk was reported closed on Friday. It was not closed. It was reading. The desk is closed.", time: 'Sun 11:58 PM' }
    ] },
    { t: 'p', text: "It was the first one since Thursday. He had gone two midnights without, and had noticed both. He read it twice on the top bunk and was asleep by ten past, with the phone on his chest." },
    { t: 'p', text: "At 12:20 the phone lit up and shook." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:20 AM' }
    ] },
    { t: 'p', text: "He had seen that name every night for five weeks, in gray, over a paragraph. He had never seen it in white with a green button under it. It took him a full ring to understand that the telephone was asking him something." },
    { t: 'p', text: "On the bottom bunk Isaiah was asleep on his back with his hands folded. He had a gym to be in that afternoon, with forty men and one door. Wes went down the ladder and out into the hall in his socks, and held the knob until the latch had gone home without a sound." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“…You call now.”" },
    { t: 'p', text: "“The desk has a telephone. It was established on Friday that it rings. I’m using the precedent once.”" },
    { t: 'p', text: "Her voice was low and close. Somebody was asleep at her end too. He could hear a radiator ticking, and once, a page." },
    { t: 'p', text: "“I was at the hospital on Saturday. In another capacity. Mrs. Renner keeps a list.”" },
    { t: 'if', cond: "f.julie === 'all'", then: [
      { t: 'p', text: "He had read that list upside down on a legal pad. *Reid’s girl (pearls): nothing; asked what time they called me.*" },
      { t: 'p', text: "“You’re on it now. With a paragraph under you.” The page again. “On the record. Is the paragraph what you told me?”" },
      { t: 'p', text: "“Yes. All of it.”" },
      { t: 'p', text: "A silence. The radiator took two ticks of it." },
      { t: 'p', text: "“Then she had it before my editor did,” said Caroline. “…Good. That’s the right order. I hadn’t thought about the order.”" }
    ], else: [
      { t: 'if', cond: "f.julie === 'soft'", then: [
        { t: 'p', text: "He had read that list upside down on a legal pad. *Reid’s girl (pearls): nothing; asked what time they called me.*" },
        { t: 'p', text: "“You’re on it now. *Came.* That’s all it says.”" },
        { t: 'p', text: "“I told her he wasn’t alone after five-twenty.”" },
        { t: 'p', text: "“That’s true.”" },
        { t: 'p', text: "“Yes.”" },
        { t: 'p', text: "“It’s not what you told me.”" },
        { t: 'p', text: "“She’s his mother.”" },
        { t: 'p', text: "“Yes. That’s who it’s for.” Then, more quietly, and he could hear what it cost: “People curate for mothers. I’d know.”" },
        { t: 'set', fx: { stat: { 'caroline.trust': -1 } } }
      ], else: [
        { t: 'if', cond: "f.julie === 'asked'", then: [
          { t: 'p', text: "He had read that list upside down on a legal pad. *Reid’s girl (pearls): nothing; asked what time they called me.*" },
          { t: 'p', text: "“You’re on it now. With three questions in her handwriting and three answers in yours—no. In hers. She took you down verbatim.”" },
          { t: 'p', text: "“I told her to ask what she wanted.”" },
          { t: 'p', text: "The silence was long, and it had a shape." },
          { t: 'p', text: "“…Nobody does that.”" },
          { t: 'p', text: "“It’s her kid.”" },
          { t: 'p', text: "“Statement—no. It’s night. I don’t get statements at night; I’ve just made that rule up.” He could hear her breathing. “Good night, Kincaid.”" },
          { t: 'p', text: "She did not go." }
        ], else: [
          { t: 'p', text: "“You’re not on it.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“…Hm. I had you down as going.”" },
          { t: 'p', text: "“You’ve had me misfiled before.”" },
          { t: 'p', text: "“Yes,” said Caroline. “In the other direction.”" },
          { t: 'p', text: "He stood in the hall and had it coming. He had stapled chicken wire on Sunday, and been good at it, and a woman from Batesville had kept a list with a hole in it." },
          { t: 'set', fx: { stat: { 'caroline.trust': -1 } } }
        ] }
      ] }
    ] },
    { t: 'p', text: "There was a question that went next. It was about Friday, and a black notebook, and what a paper does. He had promised in a parking lot not to ask it. He let the place where it went stay empty, and listened to her hear him do that." },
    { t: 'p', text: "“The newspaper is running three inches in the morning,” she said, to the radiator. “I didn’t write them. I’d like that noted somewhere, and this is the only place I have.”" },
    { t: 'p', text: "“It’s on file.”" },
    { t: 'p', text: "“Hm.”" },
    { t: 'p', text: "That was the end of the business. Neither of them hung up. It was a new skill, and they were both bad at it." },
    { t: 'p', text: "“Economics is in six hours,” she said." },
    { t: 'p', text: "“The Nobel.”" },
    { t: 'p', text: "“It’s the one I can’t handicap. I never have a pick. It always goes to a man from Chicago who has proved that people are selfish.”" },
    { t: 'p', text: "“Maybe this year it’s somebody who proved they’re not.”" },
    { t: 'p', text: "“Citation needed.”" },
    { t: 'p', text: "He could hear the smile. It was the wide one, her father’s, and she was giving it to a dark room where nobody would ever have to be told about it." },
    { t: 'p', text: "“The desk is closed,” said Caroline." },
    { t: 'p', text: "The line stayed open four seconds. He counted them. Then it didn’t." },
    { t: 'p', text: "Four minutes, by the screen. He stood in his socks in a hall that smelled of carpet and somebody’s burnt popcorn, across from a door with no light under it. She had called about a boy’s mother. She had not said one thing she couldn’t have said in a lecture hall, and nobody on either floor had heard a name. He went back up the ladder as if he were carrying something full." }
  ],
  next: 'cut_audit'
});
