// S5E05 lap_by_lap — "Lap by Lap" — TIER-1 (Wes/Caroline; Piper by text). VISIT #3, Sunday. Sun Jul 25, 2010, 11:30 AM – 5:20 PM CDT.
// Saturday night in ONE paragraph (same bed, same rules, lamps, sleep; both asleep at four). Nothing restaged from high_water.
// Sunday: her notes typed; asleep on the couch with her feet against his thigh (T38); he has the *Tribune*.
// The Brickyard 400 (V): green a little after 1 PM ET = a little after noon CDT; Montoya on pole, led 86, four tires at lap 140; McMurray
//   wins (Daytona 500 and Brickyard same year); Harvick second. Piper (flip phone, *Doug*) at the track with Nana Lou ("Doug'll send you
//   the laps", the_top). Mick (her father) is in Edmonton. Stamps in CDT (Wes is in Chicago).
// c12 s5e05c12_laps (copy | checkers | road) -> s5e5Laps. 'road' is paid in state_line (one if-block at the Skyway).
// She wakes to his laugh at the four tires: "You laughed." / "I did." She asks nothing; her feet do not move. caroline.jealous +1 fixed
//   (guarded at 30).
// m12 s5e05m12_leave (window | door | list) -> s5e5Leave. No hug in any. In every option: her palm flat on his chest through the car window,
//   where it was (T39); "Twelve days." / "Is that a promise?" / "It is a festival. One buys a ticket."
// THE PROMISE (high_water, Fri night) is NOT raised again by either, here or anywhere in the weekend. At the curb his "Is that a promise?"
//   is the sheet's line; he hears the word after it is out; she carries it in one look and answers as written.
// NEVER: who Doug is; her asking; him lying; "Good."; a kiss on the cheek; the Bloomington promise spoken of; "Not yet."
// Flags: s5e5Laps, s5e5Leave, s5BrickyardTexts.
PART('lap_by_lap', {
  title: "Lap by Lap",
  location: "Chicago · Lakeview, the flat; then Sheffield Avenue",
  time: 'Sun Jul 25, 2010 · 11:30 AM CDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "Saturday night was the same bed and the same rules, on top of the covers, both of them dressed, with a lamp on this time instead of a candle, and the air conditioner going in the window like a truck idling. They talked until about one. Then, to his surprise, they slept. At four o’clock nobody said anything, because both of them were asleep at four, her hand on his shirt and his arm where it had been. He found that out from the clock at seven, and lay there a while with it, and thought it was a thing too, in its way, though he did not ask her where she would file it." },
    { t: 'p', text: "By half past eleven on Sunday she had typed two pages of notes on the sister’s computer, which kept its password on a yellow sticky under the keyboard, and printed them, and read them over once with a pencil, and gone under on the white sofa in the middle of a sentence. She lay on her side under a throw with the pages on the floor beside her. Her bare feet were pressed flat against his thigh, both of them, as if she had put them there to keep him from getting up." },
    { t: 'p', text: "He did not get up. He had the Sunday *Tribune*, which was mostly about water. He read every word of it on that sofa with her feet against him, turning the pages very slowly so the paper would not crack." },
    { t: 'p', text: "At twenty past twelve the telephone moved on his knee. It was a car going by." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "green. montoya on pole. nana lou has a ham sandwich and opinions", time: 'Sun 12:22 PM' }
    ] },
    { t: 'p', text: "He turned the sound off and laid the phone face down on the *Tribune*, and it went on arriving under there all afternoon like weather." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "lap 40. montoya. this man is going to lead every lap and i am going to have to respect it", time: 'Sun 1:04 PM' }
    ] },
    { t: 'p', text: "It would be hot as a griddle in Speedway, and she was in it, in the stands with four seats and a grandmother, calling taxicabs to herself under her breath and to him with her thumb. He could hear exactly how she would say *respect it.* Caroline slept. The air conditioner idled." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "lap 140. FOUR TIRES. he took FOUR. the whole grandstand said a word nana lou says she doesnt know", time: 'Sun 2:51 PM' }
    ] },
    { t: 'p', text: "He laughed out loud." },
    { t: 'p', text: "He did not mean to. It came up out of him in one piece, from the stomach, the way the sock had in June, and he got his hand over it too late. It was the capitals. It was Nana Lou, who scored anthems, sitting in a grandstand full of a word and saying she did not know it. He could not have explained it to anyone in this room. There was nobody in this room he could explain it to." },
    { t: 'choice', id: 's5e05c12_laps', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*Lap 140. She’s calling it for one listener.*", time: 'Sun 2:52 PM', options: [
      { tag: 'Copy', text: "Answer now.", sms: "lambda copies", time: 'Sun 2:52 PM',
        fx: { flag: { s5e5Laps: 'copy', s5BrickyardTexts: true }, log: "Sun Jul 25, the flat. Speedway sent me the Brickyard lap by lap. At lap 140 I laughed out loud and answered right then." } },
      { tag: 'Checkers', text: "Answer once, at the flag.", noSend: true,
        fx: { flag: { s5e5Laps: 'checkers', s5BrickyardTexts: true }, log: "Sun Jul 25, the flat. Speedway sent me the Brickyard lap by lap. At lap 140 I laughed out loud. I saved my answer for the flag." } },
      { tag: 'Road', text: "Answer from the road.", noSend: true,
        fx: { flag: { s5e5Laps: 'road', s5BrickyardTexts: true }, log: "Sun Jul 25, the flat. Speedway sent me the Brickyard lap by lap. At lap 140 I laughed out loud. I saved my answer for the drive home." } }
    ] },
    { t: 'p', text: "When he looked up from the phone, she was awake." },
    { t: 'p', text: "He did not know for how long. Not long. One text, perhaps. She had not moved anything but her eyes, and they were open, and on him, steady and clear, without any sleep left in them at all. They went from his face to the phone, face down again on the *Tribune*, and back to his face." },
    { t: 'p', text: "“You laughed,” said Caroline." },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "He did not explain it. He could have said *a friend from school,* and it would have been true, and it would have been an answer to a question she had not put, which was a thing she would have noticed and filed. He left it where it was, face down on the *Tribune*." },
    { t: 'p', text: "She looked at him a moment longer. Then she drew the throw up to her chin with one hand, and settled her cheek on the arm of the sofa, and asked nothing. Not who; not what was funny; not anything. It was her own rule, and she kept it there on a stranger’s sofa with her mouth shut and her eyes open, and he watched what it cost her and could not have said exactly what he was watching." },
    { t: 'p', text: "Her feet did not move away. They stayed flat against his leg, and after a while, very slightly, they pressed." },
    { t: 'if', cond: "s['caroline.jealous'] < 30", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "checkers. mcmurray. 500 and the 400 same year. harvick p2. doug out", time: 'Sun 3:27 PM' }
    ] },
    { t: 'if', cond: "f.s5e5Laps === 'checkers'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
        { from: 'wes', text: "heard every lap. tell nana lou she knows the word", time: 'Sun 3:29 PM' }
      ] }
    ] },
    { t: 'p', text: "At four she got up without a word about any of it and put the flat back. She watered the fig tree, which had had all the water in Chicago and got a jugful anyway, on principle. She folded the green sweatshirt into the drawer it had come from, and the flannel trousers on top of it, squared. She scraped the candle stub out of its glass with a butter knife and washed the glass and dried it and put it back in the cupboard, so that nobody would ever know there had been a night here that needed one. The matchbook went into her bag. The small gold watch was on her wrist, with its bit of wire, and she turned it once to the inside, to read it, and turned it back." },
    { t: 'card', kind: 'time', text: "5:00 PM · Sheffield Avenue" },
    { t: 'p', text: "Rhett’s futon was on the curb with the rest of the block’s furniture, its frame swollen and its mattress gone the color of tea. Somebody had taped a sheet of legal paper to it in a hand he knew. ***STRAND’S. LOST AT SEA. DO NOT SALVAGE.*** The steps down to the garden unit were steps again. The saucepan was gone." },
    { t: 'p', text: "The Accord was at the top of the block where he had left it last night, on the high side, as if it had learned something. She had walked him there. She had her own car to get to, and a train line that was running again, and her evening; she had said so, unasked, on Thursday. He put the bag in the back seat and got in and rolled the window down, and she stood on the curb by the door in the yellow boots with her arms folded." },
    { t: 'choice', id: 's5e05m12_leave', style: 'action', prompt: "*The curb on Sunday. No one is going to hug anyone.*", options: [
      { tag: 'Window', text: "Window down. Wait.",
        fx: { flag: { s5e5Leave: 'window' }, log: "Sun Jul 25, Sheffield. I rolled the window down and waited." },
        blocks: [
          { t: 'p', text: "He did not start the car. He sat with both hands on the wheel and the window down, and waited, and did not say anything, because whatever was going to happen at this curb was going to be hers." }
        ] },
      { tag: 'Door', text: "Hold the car door a second longer.",
        fx: { flag: { s5e5Leave: 'door' }, log: "Sun Jul 25, Sheffield. I held the car door open a second longer than I needed to." },
        blocks: [
          { t: 'p', text: "He had the door open still, his hand on the top of it. He held it a second longer than a person needs to hold a door to get into a car. She watched him do it. Then he pulled it to, gently, and it shut with the small expensive sound a ninety-nine Accord does not make, and she said, “You have been practicing that,” and he had not." }
        ] },
      { tag: 'Ask', text: "“What’s it filed under?”",
        fx: { flag: { s5e5Leave: 'list' }, log: "Sun Jul 25, Sheffield. I asked her what the weekend was filed under." },
        blocks: [
          { t: 'p', text: "“What’s it filed under?” he said. “The rest of it. Today.”" },
          { t: 'p', text: "“It is pending,” said Caroline. “Some things are filed by date and some by weight. This is under review for both. You will be informed on Tuesday.”" }
        ] }
    ] },
    { t: 'p', text: "Then she unfolded her arms and leaned down to the open window and put her right hand through it, and laid her palm flat on his chest, over the shirt, exactly where it had been in the night, and held it there." },
    { t: 'p', text: "It was the length of one breath. His. He felt the whole of it go out under her hand." },
    { t: 'p', text: "She took it away and stood up straight on the curb." },
    { t: 'p', text: "“Twelve days,” said Caroline." },
    { t: 'p', text: "“Is that a promise?”" },
    { t: 'p', text: "He heard the word after it was out. She had heard it too. Her eyes stayed on him a moment longer than the joke needed." },
    { t: 'p', text: "“It is a festival. One buys a ticket.”" },
    { t: 'p', text: "She stepped back from the car. He started it. In the mirror, all the way down Sheffield, past the futon lost at sea, she stood on the curb with her arms folded again, in a sister’s yellow boots, and did not wave, and did not go, and was still standing there when he turned the corner." }
  ],
  next: 'state_line'
});
