// S6E01 annex — sc 16 — COURTNEY CUTAWAY (her point of view, close, brief; she is a person, not a stop). Group B. Target 850, cap 900.
// Fri Sep 3, 2010, 8:15 AM. The Pi Theta annex: a double on the second floor. Wes is not in the scene.
// b1 she lets herself in with her sandals in her hand; Rachel Abrams (20, psychology, Carbondale) at her desk, *u alive??* unanswered since 1 AM. b2 the long look.
// b3 she tells it happily. b4 "And this morning." reads s6CourtneyMorning (porch | library). No note; no number. b5 "I'm the one who asked." b6 "No, totally," the
//    wrong size. b7 the Runcible Spoon, unsaid; "I made his bed." b8 out on the door. fx wes.rep +1 (guarded 30).
// NEVER: Courtney as a victim, a fool or a joke; regret about the sex itself; Rachel hostile to Wes by name; Caroline's name; any hint Courtney knows there is one.
PART('annex', {
  title: "Annex",
  location: "Bloomington · the Pi Theta annex, second floor",
  time: 'Fri Sep 3, 2010 · 8:15 AM',
  pov: 'courtney',
  heat: 0,
  blocks: [
    { t: 'p', text: "The annex stairs told on you, so she took her sandals off again at the bottom and carried them up. She had walked for a while first. It was a nice morning, and she had decided it was a nice morning, and after a certain number of blocks it was." },
    { t: 'p', text: "She let herself in. Rachel Abrams was at her desk in a Carbondale Terriers T-shirt, with a bowl of cereal and a highlighter and her BlackBerry face up beside the bowl. She was a year older than Courtney and she was going to be a clinician, and she was already better at being quiet. She had sent *u alive??* at one in the morning and it was now a quarter past eight." },
    { t: 'p', text: "Rachel looked at her. It was a long look. It took in the dress, and the hair, and the sandals, and it knew what time it was." },
    { t: 'p', text: "“Don’t,” Courtney said." },
    { t: 'p', text: "“I didn’t.”" },
    { t: 'p', text: "“You did a face.”" },
    { t: 'p', text: "“I have a face.” Rachel put the cap on the highlighter. “You’re alive. That was my whole question. You can answer it in person, that’s fine.”" },
    { t: 'p', text: "“Sorry. I saw it. I was asleep and then I was— sorry.” Courtney dropped the sandals by the closet and got up on her bed with her back against the wall and her knees up, and pulled the dress down over them like a tent. She was smiling. She could feel it. She had been smiling on and off since Jordan Avenue and she saw no reason to stop for Rachel." },
    { t: 'p', text: "She told it. It was a good story and most of it was happy, so she told it that way. There was the boy from the pong table, the tall one, the Lambda Nu. There was what the Beta Omicron had said about that girl, which was gross, and how he had gone right round the table and got in the guy’s face, about her and then about his friend, and never laid a hand on him. “He just stood there. With his hands down. It was the most— I’ve never seen anybody do that.” There was the kitchen, and the refrigerator, and how she had asked." },
    { t: 'p', text: "“*You* asked,” Rachel said." },
    { t: 'p', text: "“I asked. Out loud. I said, I’m asking, I never ask.” She put her chin on her knees. “And he was nice, Rach. He was shaking. Like, actually shaking, after. My necklace got caught in my hair and he got it out and it took him forever because he wouldn’t pull. He was, like, careful. The whole time.”" },
    { t: 'p', text: "Rachel ate a spoonful of cereal. She was a slow eater when she was listening." },
    { t: 'p', text: "“And this morning,” she said." },
    { t: 'p', text: "There was a pause. Courtney had not known there was going to be one until she was in it." },
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "“He wasn’t there,” she said. “Like, he was somewhere. In the house. His shoes were there.”" }
    ], else: [
      { t: 'p', text: "“He was on the porch,” she said. “Like he’d been out there a while. He said hi.”" }
    ] },
    { t: 'p', text: "“Did he leave a note?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Did he get your number?”" },
    { t: 'p', text: "Courtney had the purple phone in her hand. She turned it over, and turned it back. “I mean, he was asleep,” she said. Then she heard that. “No. He wasn’t asleep.”" },
    { t: 'p', text: "She sat and looked at the phone. It was strange, hearing a thing in your own voice that you had walked eleven blocks not thinking." },
    { t: 'p', text: "“It’s fine,” she said, quickly, brightly. “It was a party. I’m the one who asked. I literally asked. I’m not going to be weird about it.”" },
    { t: 'p', text: "“You’re allowed to be a little weird about it.”" },
    { t: 'p', text: "“No, totally,” Courtney said." },
    { t: 'p', text: "It came out the wrong size. She said it forty times a day and it had always fitted, and now it was too big for the room, and it sat there. She laughed at it. The laugh was not quite right either. Rachel did not laugh, and did not say anything. She only looked, with the spoon in the bowl, as if she were taking down a number." },
    { t: 'p', text: "Courtney had been going to say something about the Runcible Spoon. She had had it ready since about two in the morning. She had thought she would say it to Rachel as a joke on herself, the goldfish, the pancakes, *I told him about the bathtub.* She did not say it." },
    { t: 'p', text: "She got off the bed and took her shower caddy down from the shelf. It was a good night. She was keeping that; it was hers, she had asked for it out loud and got it. At the door she stopped with her hand on the frame." },
    { t: 'p', text: "“I made his bed,” she said. “Why did I make his bed?”" },
    { t: 'p', text: "“Because you’re you.”" },
    { t: 'p', text: "“Sorry.”" },
    { t: 'p', text: "“Don’t say sorry to me,” Rachel said. “Say it to the bed.”" },
    { t: 'p', text: "Courtney laughed, and that one was nearer. She went down the hall to the showers with the caddy knocking against her leg. The door swung to behind her and did not quite latch." },
    { t: 'p', text: "Rachel sat a moment with the highlighter capped, looking at the door. She did not go back to the page. By noon there were two houses on the row with a version of Thursday night, and he came off well in both of them." },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] }
  ],
  next: 'noted'
});
