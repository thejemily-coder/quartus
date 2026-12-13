// S5E06 the_map — TIER-1 (Hannah, NIGHT 5) — heat 4 [X], short — cap 1,500. Group B.
// Mon Aug 2, 2010, 9:40 PM – Tue Aug 3, 12:30 AM EDT; coda Tue 7:50 AM. The Reyes basement, by the side door, Noblesville.
// Linda on nights; Andrés and the boys at a tournament. Hannah 18, Wes 19. No one under eighteen is in or near the scene
//   (a dated card stands between three_thirty and this).
// 72-HOUR RULE (ruling 9; do not move either clock): Piper night 5 began ~10:15 PM Fri Jul 30 -> text Sat Jul 31, 9:10 AM (coach_zero:
//   "speedway, friday. five. a quiet one. monday, with the paperwork." / "paperwork accepted. 9:40. monday.") -> in person here, 9:40 PM Mon
//   = 71 h 25 m, on the step, before anything.
// E5 READ (P6): her opener keys to f.s5e5Breath (order | count | short; REAL = short: "Friday, Speedway. Sunday, the river." /
//   her "Four. Two." read back / "Countersigned. Twice." (spent)). ONE if-block.
// c5 s5e06c5_quiet (order | word | watch) -> s5e6Quiet. All three tell: Friday, Speedway, the fifth, quiet. *watch* adds that he said
//   something about the watch (not what). No fx. VERBATIM, hers: "Okay. Quiet's a finding." / "Countersigned." (once; "Countersigned. Twice." is spent).
// She does NOT say where Speedway is heading (E7's); the page shows her decide not to.
// The festival's arithmetic is HER inference (he told her dates, a festival, a floor). She never names Caroline. Pulse 70: "That's before."
// m9 s5e06m9_map (same | truck | quiet) -> s5e6Map. VERBATIM: "I go down the twenty-first. Same weekend as you. Carmel closes when the car's
//   packed." Neither says what it means. "August's not over." answers the card (me: 6. / "Ask me in August.", S5E02).
// Tue 7:50 AM, hers: "two. and you were asleep before me, which is a first. monday."
// NEVER: "Piper" (she has "Speedway"); Caroline's name; the promise; the meaning of six; an ending; hannah.bond fx (cap 25).
// Flags: s5e6Quiet, s5e6Map, s5HannahNight5 (s5HannahNights dropped: collision), s5HannahMap.
PART('the_map', {
  title: "The Map",
  location: "Noblesville · the Reyes side door and basement",
  time: 'Mon Aug 2, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'card', kind: 'time', text: "MONDAY, AUGUST 2 · 9:40 PM · NOBLESVILLE" },
    { t: 'p', text: "He had been up since four. He had poured footings by headlamp, and then sat through an afternoon in a folding chair in a field in Anderson, and the sun was still in his forearms when he came up the Reyes drive. The Camry sat nose out. The house was dark above the basement windows. Her mother was on nights. Her father had the boys at a tournament until Wednesday." },
    { t: 'p', text: "The side door opened before he knocked. Hannah stood in it in scrub bottoms and a gray CARMEL CROSS COUNTRY shirt with the neck gone soft. She had the flat careful look of somebody who had come off a double and slept four hours in the afternoon with a pillow over her head. She did not move out of the doorway." },
    { t: 'p', text: "“Paperwork,” she said." },
    // E5 READ (P6) — her opener keys to f.s5e5Breath (order | count | short). Real: 'short'.
    { t: 'if', cond: "f.s5e5Breath === 'order'", then: [
      { t: 'p', text: "He had sent the text on Saturday at ten past nine, from the site. The text was one signature. Her rule wanted two. “In order,” Hannah said. “Go.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Breath === 'count'", then: [
        { t: 'p', text: "He had sent the text on Saturday at ten past nine, from the site. The text was one signature. Her rule wanted two. “Give me the count,” Hannah said." }
      ], else: [
        { t: 'p', text: "He had sent the text on Saturday at ten past nine, from the site. The text was one signature. Her rule wanted two. The last time he had stood in front of her with a weekend to file, he had done it in six words, two days and two places, and she had supplied the numbers herself. “Short version,” Hannah said. “You’re good at those now. Then the long one.”" }
      ] }
    ] },
    { t: 'p', text: "It was seventy-one hours and some minutes since the top of an outside stair in Speedway. The rule gave him seventy-two. He stood on the gravel in clean boots and filed." },
    { t: 'choice', id: 's5e06c5_quiet', style: 'dialogue', prompt: "*Speedway, Friday. The fifth time. It was quiet, and that part is new.*", options: [
      { tag: 'In order', text: "What happened, in the order it happened.",
        fx: { flag: { s5e6Quiet: 'order' }, log: "Mon Aug 2, Hannah’s side door. I told her Speedway, Friday, the fifth time, in order, and that it was quiet." },
        blocks: [
          { t: 'p', text: "“Friday I was in Speedway. That’s the fifth time. I got there at half past seven and I left a little after midnight.” He stopped. The rule had never asked for more than a place and a day, and he had never given it more. “It was quiet. I don’t have a better word. Nobody was doing anything on purpose.”" },
          { t: 'p', text: "Hannah listened the way she took a history, with her eyes on his face and her weight even on both feet. She did not write on anything. He could see it being written." }
        ] },
      { tag: 'The word', text: "“It was quiet. That’s the new part.”",
        fx: { flag: { s5e6Quiet: 'word' }, log: "Mon Aug 2, Hannah’s side door. I told her Speedway, Friday, the fifth time, and that the new part was that it was quiet." },
        blocks: [
          { t: 'p', text: "“Speedway. Friday. The fifth time.” He stopped. The rule had never asked for more than a place and a day. “It was quiet. That’s the new part.”" },
          { t: 'p', text: "“Quiet,” Hannah said, as she would have read a number back to the man who gave it. She listened the way she took a history, with her eyes on his face. “Quiet as in nothing happened?”" },
          { t: 'p', text: "“Quiet as in it wasn’t loud. It’s been loud.”" }
        ] },
      { tag: 'The watch', text: "“I told her something about my grandfather’s watch.”",
        fx: { flag: { s5e6Quiet: 'watch' }, log: "Mon Aug 2, Hannah’s side door. I told her Speedway, Friday, the fifth time, quiet, and that I had said something there about my grandfather’s watch." },
        blocks: [
          { t: 'p', text: "“Speedway. Friday. The fifth time. It was quiet.” He stopped. The rule had never asked for more than a place and a day. “I told her something about my grandfather’s watch.”" },
          { t: 'p', text: "Hannah’s eyes went to his left wrist. She had once taken his pulse off that watch instead of her own. She knew how much he had ever put into words about it, which was close to nothing." },
          { t: 'p', text: "“The watch,” she said. She did not ask what. She listened the way she took a history, and that item she took down twice." }
        ] }
    ] },
    { t: 'p', text: "“Okay,” Hannah said. “Quiet’s a finding.”" },
    { t: 'p', text: "She looked at him a second longer than the form required. Then, in the voice she kept for it: “Countersigned.”" },
    { t: 'p', text: "He saw something else arrive in her face after the word. It came whole, the way a reading arrives on a screen. She looked at it. He watched her decide not to chart it, the way she might hold a number until she had a second one to put beside it." },
    { t: 'p', text: "“That’s all I’m saying about Speedway tonight,” she said, and stood aside." },
    { t: 'p', text: "On the stairs he gave her the forward item, because that was filed too. “Friday I go north. Through Sunday. It’s a festival, in a park. There’s six of us on a guy’s floor.”" },
    { t: 'p', text: "“A floor full of people.” She sat down on the sound end of the sectional and pulled her feet up. “And she’ll be there. With him one day and without him two.”" },
    { t: 'p', text: "He had not told her that. He stood with his hand on the rail." },
    { t: 'p', text: "“You gave me three days in a park in August,” Hannah said. “Nobody’s boyfriend does three. He does one, the day with the name his mother’s heard of, and then he’s got somewhere with air conditioning to be. I can do arithmetic.” She held her hand out, palm up, without looking, and he came and put his wrist in it. Two fingers. Her eyes went to the black Garmin and stayed there fifteen seconds. “Seventy. That’s before. I want the after on Monday.”" },
    { t: 'p', text: "“You think there’s an after.”" },
    { t: 'p', text: "“I think you’re going to stand in a field for three days next to more.” She let go of his wrist. “I’d like a number on it. Come here. I’m awake for about an hour, and I’m not spending it on arithmetic.”" },
    { t: 'p', text: "It did not take an hour. She pulled the soft shirt off over her head and he got out of his own, and she had the drawstring of the scrubs undone before he had his boots off. He knelt on the carpet in front of the sectional and put his mouth on her first, because on four hours’ sleep that was the surest road and they both knew it. She slid down to the edge of the cushion and hooked a knee over his shoulder and let her head go back. He knew her. He knew the place and the pressure and how long she liked to be kept short of it. Her hand came down into his hair and closed, and she came against his tongue with her heel digging into his back and one clear, unembarrassed sound up at the humming tubes." },
    { t: 'p', text: "“One,” Hannah told the ceiling. “Get up here.”" },
    { t: 'p', text: "The condom was in his wallet and the wallet was in his jeans. She took it out of his fingers and put it on him with her mouth set. Then she turned him by the hips and sat him down where she had been, and climbed over him and sank down on him, all the way, with her knees on the cushion and her arms round his neck. Her calves held this time. The Garmin was cold against the back of his neck. His own watch was somewhere at the small of her back." },
    { t: 'p', text: "They knew where each other’s shoulders went. She rode him steadily, close, breast to chest, breathing into the side of his face. He got a hand down between them where she wanted it. There was nothing to find out and neither of them was looking. It was two friends, and plain appetite, and a house with no one in it. She came the second time harder than the first, with her teeth in the muscle of his shoulder and her whole body shut on him. He held her down on him by the hips and let go himself. She stayed where she was while it went through him, and patted the back of his head twice, as she might have checked a dressing." },
    { t: 'set', fx: { flag: { s5HannahNight5: true } } },
    { t: 'p', text: "Afterward she lay on her back the length of the sectional with her feet in his lap and the soft shirt back on and nothing else." },
    { t: 'p', text: "“Sixteen hours yesterday,” she told the ceiling. “A lady in Westfield called us for her husband, and met us in the drive to say he was fine now, but could we look at the dog. We looked at the dog. The dog was also fine.” She flexed her toes against his leg. “That was the high point. This is second.”" },
    { t: 'p', text: "He looked down the room. The treadmill. The mirror over it. And against the wall under the mirror, two moving boxes, new, still flat, with a tape gun sitting on top of them." },
    { t: 'p', text: "They had not been there in July." },
    { t: 'p', text: "She saw him see them. She did not get up on her elbows to say it." },
    { t: 'p', text: "“I go down the twenty-first. Same weekend as you.” She looked at the ceiling tile with the stain on it. “Carmel closes when the car’s packed.”" },
    { t: 'choice', id: 's5e06m9_map', style: 'dialogue', prompt: "*Two flat boxes and a tape gun. “Carmel closes when the car’s packed.”*", options: [
      { tag: 'Plain', text: "“Same weekend.”",
        fx: { flag: { s5e6Map: 'same', s5HannahMap: true }, log: "Mon Aug 2, the Reyes basement. Hannah said Carmel closes when the car’s packed. I said, “Same weekend.”" },
        blocks: [
          { t: 'p', text: "“Same weekend,” Wes said." },
          { t: 'p', text: "“Same weekend. Different cars.” She moved one foot in his lap, an inch, and left it. “Same town at the other end.”" },
          { t: 'p', text: "She said the last of it as she would have read him an address. He looked at the mirror, and at the white card in the corner of its frame, with the soft corners. *me: 6.*" },
          { t: 'p', text: "“August’s not over,” Hannah said, without turning her head." }
        ] },
      { tag: 'Useful', text: "“You need a truck?”",
        fx: { flag: { s5e6Map: 'truck', s5HannahMap: true }, log: "Mon Aug 2, the Reyes basement. Hannah said Carmel closes when the car’s packed. I asked if she needed a truck." },
        blocks: [
          { t: 'p', text: "“You need a truck?” Wes said." },
          { t: 'p', text: "“You don’t have a truck.”" },
          { t: 'p', text: "“I know where one’s parked.”" },
          { t: 'p', text: "“I have a Camry with a belt that sings, and a father who’s wanted to carry a box down a hall since the day I got in. I’m covered.” She moved one foot in his lap, an inch, and left it. “It was the right question. It wasn’t the question.”" },
          { t: 'p', text: "He did not ask her which one was. He looked at the mirror, and at the white card in the corner of its frame, with the soft corners. *me: 6.*" },
          { t: 'p', text: "“August’s not over,” Hannah said, without turning her head." }
        ] },
      { tag: 'Quiet', text: "Say nothing. Look at the card in the mirror.",
        fx: { flag: { s5e6Map: 'quiet', s5HannahMap: true }, log: "Mon Aug 2, the Reyes basement. Hannah said Carmel closes when the car’s packed. I said nothing and looked at the card in her mirror." },
        blocks: [
          { t: 'p', text: "He did not say anything. He looked up from the boxes to the mirror, and to the white card in the corner of its frame, with the soft corners. *me: 6.* It had sat there since May. She had told him when he could ask, and it was the second of August." },
          { t: 'p', text: "She let him look. She had put her feet in his lap and she left them there." },
          { t: 'p', text: "“August’s not over,” Hannah said, without turning her head." }
        ] }
    ] },
    { t: 'p', text: "Neither of them said what it meant. Carmel only: she had made the rule in May, and it had a town in it. Now it had a date in it too, and two boxes. He could do arithmetic as well as she could. He did it, sitting there with her heels on his thigh, and did not say the answer out loud, and she did not ask him for it." },
    { t: 'p', text: "The tubes hummed. Somebody’s sprinkler was going on the far side of the fence. He had been awake for nineteen hours, with a pour at one end of them and this at the other, and he meant to shut his eyes only for as long as it took her to finish a sentence about tape." },
    { t: 'card', kind: 'time', text: "12:30 AM" },
    { t: 'p', text: "“Wes.” Two knuckles on his breastbone, not gently. “Home. You’ve got a pour.”" },
    { t: 'p', text: "He came up out of it all at once. The tubes were off. She was sitting on the arm of the sectional in the dark with her knees under the shirt, wide awake, and by the look of her she had been sitting there a while with a result she was pleased about." },
    { t: 'card', kind: 'time', text: "TUESDAY · 7:50 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "two. and you were asleep before me, which is a first. monday.", time: 'Tue 7:50 AM' }
    ] }
  ],
  next: 'three_at_once'
});
