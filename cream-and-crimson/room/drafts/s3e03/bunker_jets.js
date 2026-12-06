// S3E03 bunker_jets — "My dad doesn't cry, he does furnaces". Floor/house group (Opus). heat 0.
// calls.count +1 for call #13 (Sat Jan 23, 11:50 PM, six minutes), recalled in one paragraph: 12 -> 13 before sunday_staircase's #14.
// Flags: kSuperText ('dad'|'miami'|'next'), noraWhoK ('person'|'franklin'|'arm'). No other meter moves.
// Real world: AFC Championship, Indianapolis, 3:00 PM kickoff; Jets 17-13 at the half; Colts 30-17. Iowa 58, IU 43 at the Hall, 6 PM, sound off.
// No player, coach, announcer or candidate named; the New York song is never titled and no lyric is quoted. One election line.
// Teddy (11) on the kitchen landline; Ellen does not appear. Kelsey's and Nora's texts verbatim. Sully: twenty-seven (Sat was twenty-six).
// Hannah gets no Sunday number (Mondays, from forest_lobby). No weather.
PART('bunker_jets', {
  title: "My Dad Doesn’t Cry, He Does Furnaces",
  location: "The Lambda Nu bunker · then the front room",
  time: 'Sun Jan 24, 2010 · 2:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-seven.", time: 'Sun 5:15 AM' },
      { from: 'wes', text: "twenty-seven.", time: 'Sun 5:15 AM' }
    ] },
    { t: 'p', text: "Saturday’s had been twenty-six. Sunday’s came at a quarter past five like the others, and he sent it back like the others, and then his thumb went on by itself to the next thread down and stopped over it. It was Sunday. She had said Mondays. He put the phone face up on the blanket and let the thumb learn it." },
    { t: 'card', kind: 'time', text: "2:40 PM" },
    { t: 'p', text: "The bunker had not been built for nine people and a television the size of a door. Somebody’s father in Merrillville had retired the set from a rec room at Christmas, and it had come south in the back of a pickup, and six pledges had carried it down the inside stair that morning under Tack’s direction, which had consisted mainly of the word “Legs.” It lay across two sawhorses facing the cot. The cot was still not for sitting on." },
    { t: 'p', text: "Wes had come in by the green door, round the side, three steps down. Tack had looked at him over the top of a bag of chips." },
    { t: 'p', text: "“Abeyance don’t cover the AFC,” Tack had said. “Shut the door.”" },
    { t: 'p', text: "Tack was standing by the stereo, a black box on a shelf, with his arms folded and his back to the wall beside it, like a man guarding a bridge." },
    { t: 'p', text: "“House rule for the afternoon,” he said, to the room. “I hear that New York thing once, the stereo goes in the yard.”" },
    { t: 'p', text: "“Which New York thing?” said Teo, with the clipboard." },
    { t: 'p', text: "“You know which.”" },
    { t: 'p', text: "Everybody knew which. It had been on every radio in Indiana since the fall, and since last week it had been coming out of passing cars in a spirit Tack regarded as provocation. Teo wrote down the rule." },
    { t: 'p', text: "Sully had the end of the cot that was not for sitting on, and nobody had stopped him, which was its own news. Colin had the one chair, in a sweater with leather on the elbows, with a stack of somebody’s seminar papers on his knee and a red pen he was not using. Lincoln was on an upturned bucket. He had been invited by Sully and had brought rice." },
    { t: 'p', text: "The anthem came on, and the room stood, because Tack did." },
    { t: 'p', text: "Standing, Wes thought about the night before. She had telephoned at ten to twelve, from wherever she telephoned from on a Saturday; six minutes, by her count, and all six of them work. March of a year she would not name, and then the order of a staircase, top to bottom and back up, while he held the page and examined her on it. She did not miss. Not once in six minutes. Neither of them said “Statement,” or anything near it, and neither of them said a name. It had been, he thought, standing in a basement with his hand over his heart, a normal call. He had been glad of that in a way that he did not take apart." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Then the room sat down, and it was three o’clock in Indianapolis." },
    { t: 'card', kind: 'time', text: "Halftime" },
    { t: 'p', text: "Seventeen to thirteen, the wrong way. The visitors had come into the building and done what nobody in the basement had allowed for, which was to play as though they had been told they were supposed to lose and had taken it personally. The basement was a funeral with chips." },
    { t: 'p', text: "Tack took a fistful of sunflower seeds out of his shirt pocket. He had the look he got before saying something about the world in general." },
    { t: 'p', text: "“A Republican just took Kennedy’s seat in Massachusetts,” he said. “Nothin’s safe. Watch the second half.”" },
    { t: 'p', text: "Colin looked up from the seminar papers. “That is not how elections relate to football.”" },
    { t: 'p', text: "“It’s how *this* week does.”" },
    { t: 'p', text: "Colin considered that, and went back to the papers, and made one red mark, as if conceding a point to somebody in the margin." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Home', items: [
      { from: 'Home', text: "HOME · incoming call", time: '4:41 PM' }
    ] },
    { t: 'p', text: "It was Teddy. It was always Teddy, on Sundays; that had been settled between them like a treaty. He was on the kitchen phone, the one on the wall, and he had stretched the cord as far as the cord would go, which Wes could tell from the sound: the hollow of the pantry, a box of something falling over." },
    { t: 'p', text: "“You have to stay on,” Teddy said. “For the third quarter. For luck. Like the Hall.”" },
    { t: 'p', text: "Wes had not told him about the Hall. Somebody had. Teddy found things out the way water finds the low part of a floor." },
    { t: 'p', text: "“That was basketball.”" },
    { t: 'p', text: "“It was *overtime* and you were *there.* That’s how luck works. You stay on.”" },
    { t: 'p', text: "So he stayed on. He sat on his bucket with the phone against his ear and the other ear on the basement, and the third quarter came out of the tunnel, and Teddy, seventy miles north in a pantry, narrated it to him a half second ahead of the television, because the Kincaids had the better cable." },
    { t: 'p', text: "Teddy screamed at each first down. He screamed at a penalty in their favor. There was a drive that began at their own end and went the length of the field in no hurry, short, short, long, short, the whole basement leaning forward an inch a play until Sully was standing without knowing it and Lincoln had his hands flat on his knees like a man at a séance." },
    { t: 'p', text: "Wes said, to the room, not to the phone, “Kelsey’s dad’s going to lose his mind.”" },
    { t: 'p', text: "On the other end there was a silence. It was very short. It was the silence of an eleven-year-old who never missed anything, missing nothing." },
    { t: 'p', text: "“Who’s Kelsey.”" },
    { t: 'p', text: "He had not said it to be heard in Carmel. He found that he did not mind it being heard there." },
    { t: 'p', text: "“A girl I know. From Franklin. Her dad does furnaces.”" },
    { t: 'p', text: "“Is he a Colts fan?”" },
    { t: 'p', text: "“Last week he stood on an ottoman.”" },
    { t: 'p', text: "Teddy weighed this. “Okay,” he said, on the evidence. Then: “Hang on. I’m writing it down.”" },
    { t: 'p', text: "“Writing what down?”" },
    { t: 'p', text: "“*Stuff.*” There was a click of a ballpoint. Then the drive went in, and Teddy screamed so loud that Wes held the phone away from his head and the whole bunker heard it, a small boy in a pantry in Carmel, and the whole bunker screamed back at the set, and for a second he could not tell which room he was in." },
    { t: 'p', text: "Twenty to seventeen. Teddy stayed on for the rest of the quarter, to be sure of the luck, and then said he had to give the phone back, and gave it back without saying to whom." },
    { t: 'card', kind: 'time', text: "Fourth quarter" },
    { t: 'p', text: "After that it went the way the room had wanted it all afternoon, and then a little further, as if the second half had heard about the first and decided to apologize for it in full. Twenty-seven. Thirty. The clock ran." },
    { t: 'p', text: "Thirty to seventeen. The clock went to nothing." },
    { t: 'p', text: "The basement came apart. Sully was on Lincoln’s back before anybody saw him get there, and Lincoln, who had not been asked, bore it, and turned in a slow circle with Sully on him like a man showing a coat. Teo wrote the score on the clipboard and then, after a moment of visible struggle with himself, drew a box round it. Colin put down the papers and stood up and said “Well,” and sat down again, which for Colin was a riot." },
    { t: 'p', text: "Tack walked to the stereo. He opened the changer. He took a disc out of his own shirt pocket, from behind the sunflower seeds, and put it in, and pressed a button, and turned the volume all the way up." },
    { t: 'p', text: "It was the New York song. It filled the bunker to the ceiling. Tack stood in front of it with his arms folded and his chin up, listening to the whole of it with the expression of a man who has taken a flag off a hill, and when it was over he took the disc out, and put it back in his shirt pocket, and said, “Once,” and nobody played it again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "WE'RE GOING TO THE SUPER BOWL. my dad cried. my dad doesn't cry he does furnaces", time: 'Sun 6:19 PM' }
    ] },
    { t: 'p', text: "He read it standing in the middle of the noise, with Sully going past behind him at shoulder height. He could see it: a living room in Franklin, a man who did furnaces standing on an ottoman with his face wet, and a girl somewhere typing it out with both thumbs, in capitals for the part that mattered." },
    { t: 'choice', id: 'e3m11_miami', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: '6:21 PM', prompt: "*A man in Franklin cried. She wants it on the record.*", options: [
      { tag: 'Sweet', text: "“tell your dad furnaces are allowed to cry”", sms: "tell your dad furnaces are allowed to cry",
        fx: { flag: { kSuperText: 'dad' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "I'M TELLING HIM", time: 'Sun 6:22 PM' },
            { from: 'kelsey', text: "ok i told him and he laughed and then he cried again so thanks a lot bud", time: 'Sun 6:24 PM' }
          ] }
        ] },
      { tag: 'Loud', text: "“MIAMI.”", sms: "MIAMI.",
        fx: { flag: { kSuperText: 'miami' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "MIAMIIIIII", time: 'Sun 6:22 PM' },
            { from: 'kelsey', text: "you used a capital letter for me. i'm putting that in the shoebox", time: 'Sun 6:23 PM' }
          ] }
        ] },
      { tag: 'Plan', text: "“where are you watching the next one”", sms: "where are you watching the next one",
        fx: { flag: { kSuperText: 'next' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "that's two weeks away rookie. ask me tuesday", time: 'Sun 6:22 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "6:25 PM" },
    { t: 'p', text: "Upstairs, in the front room, the Hoosiers had tipped against Iowa at the Hall at six. The set was on with the sound off, and nobody had carried it down, and nobody was going to. Somewhere at the end of that bench, out of the shot, was his roommate in a warm-up." },
    { t: 'p', text: "Colin came up the inside stair behind him and stood in the doorway of the front room with a dish towel already over his shoulder, and watched four minutes of it, standing. It was not going well. It would finish fifty-eight to forty-three, the wrong way, and you could see that from the doorway with the sound off." },
    { t: 'p', text: "“No,” Colin said, to the television, quite mildly, as to a student who had misread a date. Then he went to do the dishes." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "who's kelsey. teddy says you said kelsey.", time: 'Sun 6:30 PM' }
    ] },
    { t: 'p', text: "Eleven minutes. That was how long a word took to cross a kitchen in Carmel, go up the stairs, and come out the other end in Nora’s thumbs. He was surprised it had taken that long. Somebody had probably made Teddy eat something first." },
    { t: 'choice', id: 'e3m12_nora', style: 'phone', app: 'sms', owner: 'wes', thread: 'nora', time: '6:31 PM', prompt: "*Nora has a name and no context. She would like the context.*", options: [
      { tag: 'Dry', text: "“a person.”", sms: "a person.",
        fx: { flag: { noraWhoK: 'person' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "wow. a person. alert the media", time: 'Sun 6:32 PM' }
          ] }
        ] },
      { tag: 'Trust', text: "“she's from franklin. don't tell mom yet.”", sms: "she's from franklin. don't tell mom yet.",
        fx: { flag: { noraWhoK: 'franklin' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "i am a VAULT", time: 'Sun 6:32 PM' },
            { from: 'nora', text: "mom's reading over my shoulder", time: 'Sun 6:32 PM' },
            { from: 'nora', text: "kidding", time: 'Sun 6:33 PM' },
            { from: 'nora', text: "mostly", time: 'Sun 6:33 PM' }
          ] }
        ] },
      { tag: 'Joke', text: "“ask teddy, he's got it on his arm”", sms: "ask teddy, he's got it on his arm",
        fx: { flag: { noraWhoK: 'arm' } },
        blocks: [
          { t: 'p', text: "A picture came through a minute later, slowly, from the top down, the way pictures did. It was the inside of a boy’s forearm, held out under the kitchen light. On it, in blue ballpoint, in Teddy’s box-score capitals: **30-17.** And under that, smaller, with a question mark, as a man records a play he has not yet ruled on: **KELSY?**" },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "he spelled it wrong. i'm not fixing it", time: 'Sun 6:34 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He went out the front: through the front room past a basketball game nobody was listening to, past Colin at the sink, past the dog on the hearth, who lifted his head, and out the front door onto the porch. Nobody said anything about it at all." },
    { t: 'p', text: "He walked home at half past six by the front of everything. Along Jordan, past the fronts of the houses, lit. Into Briscoe through the front doors, under the big lamp, with a sign at the far end of a corridor that he did not need to read. The Colts were going to Miami. Somewhere in Carmel a boy had it on his arm." },
    { t: 'set', fx: { log: "Colts 30, Jets 17. Teddy heard a name." } }
  ],
  next: 'sunday_staircase'
});
