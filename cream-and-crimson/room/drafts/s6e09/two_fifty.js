// S6E09 two_fifty — "Two Fifty" (sc 8; Group C; target ~1,050 after REV-6's -150). Wed Oct 20, 2010, 4:30 – 5:40 PM. Lambda Nu, the porch.
// Sully 250 (sober date reset Sat Feb 13, 2010 = day one; Feb 13 + 249 = Oct 20): said aloud at the top of the steps because Drew told him to; a Kroger
//   sheet cake piped *CONGRATS 250* by a bakery that was not told what it was for; no alcohol. "Fifty more and I'm a guy who just doesn't drink." (bible).
//   m4 s6e09m4_sully (count | cake) -> s6e9Sully. "I held it." is Sully's (Sun Oct 17); *count* pays it. sully.bond +1 (< 35).
// Tack's blue cap on Sully (the S6E01 object); Tack stood in this yard on Friday.
// The KINCAID GROUP TEXT (Maggie started it; capitals and periods; Connor one word, "load-tested?"); Nora found out on Facebook and told Mom ("oh." twice:
//   kept here, Wednesday; cut only from Sunday's call per REV-6). m5 s6e09m5_kincaids (photo | facts) -> s6e9Kincaids.
// NORA, 5:12 (enV2, lowercase): where am i sleeping; Mom's two rules (not a couch, not a fraternity), "they cover everything you own" (the_saab quotes it:
//   "Nora says that covers everything I own."). Wes already said *i host.* (S6E07 m9). m6 s6e09m6_nora (working | floor) -> s6e9Nora. s6NoraAsked.
//   Nora suggests NO host (the offer is Caroline's, Thursday). Nora never needles about the cover (DECISIONS: TIMING CORRECTED).
// Wes thinks of one spare bed: Jo's (Piper's roommate, at her boyfriend's four nights in five), and does not let himself finish the thought.
// NEVER: alcohol; Jim in the thread; Nora suggesting Caroline or Piper.
PART('two_fifty', {
  title: "Two Fifty",
  location: "Lambda Nu · the porch",
  time: 'Wed Oct 20, 2010 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sully did not text it. For two hundred and forty-nine mornings he had sent the number at a quarter past five, and somebody had sent it back. Today he stood at the top of the porch steps at half past four in shorts, in the cold, and said it to the whole house at once, because Drew had told him to." },
    { t: 'p', text: "“Two fifty,” he said." },
    { t: 'p', text: "The porch said it back. It said it in about twenty voices and not together, from the steps and the rail and the two chairs and a pledge on the lawn, and Sully stood there and took it as he took a hit, with his chin down a little." },
    { t: 'p', text: "Then Teo came out of the front door with a sheet cake from Kroger. It was white, with a crimson border that the bakery had done with real feeling. Teo had called in the order and given the bakery a number and nothing else, and the bakery, left to itself, had piped on top in cursive: ***CONGRATS 250***. Nobody corrected it. Dell said it looked like a bowling score. Juice, who had come over for the cake, said it looked like a sales award. Lincoln cut it into squares with a ruler." },
    { t: 'p', text: "They ate it on the porch in jackets, off paper plates, with plastic forks. There was milk, and there were cans of root beer that Sully had bought himself. Dell wanted a speech. Sully said he had given one, and it had been two words long, and everybody had been there." },
    { t: 'p', text: "He was wearing Tack’s blue cap. It had been his since the spring. The man who had given it to him had stood in this yard on Friday with one boot on the bottom step, and would have eaten two squares of this cake standing up and said it was a good cake and meant the bakery." },
    { t: 'p', text: "Later, with the porch thinning, Sully came and leaned on the rail beside Wes, at the end by the hedge, where nobody was. He had a corner piece. He looked at the street." },
    { t: 'p', text: "“Fifty more,” he said, low, “and I’m a guy who just doesn’t drink.”" },
    { t: 'choice', id: 's6e09m4_sully', style: 'dialogue', prompt: "*“Fifty more and I’m a guy who just doesn’t drink.”* Two hundred and fifty days. He said it to you.", options: [
      { tag: 'Hold', text: "“I’ll hold three hundred for you. You held two forty-seven for me.”",
        fx: { flag: { s6e9Sully: 'count' }, log: "Wed Oct 20. Sully's 250, cake on the porch. I told him I'd hold three hundred for him, the way he held 247 for me." },
        blocks: [
          { t: 'p', text: "“I’ll hold three hundred for you,” Wes said. “You held two forty-seven for me.”" },
          { t: 'p', text: "Sully had held two forty-seven all Sunday, from the morning until ten at night, because Wes had been somewhere else. He had not asked where. He looked at Wes now, sideways, under the bill of the cap." },
          { t: 'p', text: "“That’s a deal,” he said. “That’s a long time to hold something, Carmel.”" },
          { t: 'p', text: "“I know how long it is.”" },
          { t: 'p', text: "“Yeah,” Sully said. “You would.”" }
        ] },
      { tag: 'Plain', text: "“You’re that guy now. The cake’s just late.”",
        fx: { flag: { s6e9Sully: 'cake' }, log: "Wed Oct 20. Sully's 250, cake on the porch. I told him he's already that guy; the cake's just late." },
        blocks: [
          { t: 'p', text: "“You’re that guy now,” Wes said. “The cake’s just late.”" },
          { t: 'p', text: "Sully looked down at the corner piece in his hand, at the border, at the half of a crimson *C* that had come with it." },
          { t: 'p', text: "“Don’t say that,” he said. “I mean it, don’t. You say that, I start believing it, and the day I believe it is the day I’m at a party holding a cup to be polite.” He ate the half *C*. “Say it at three hundred. I’ll let you.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [
      { t: 'set', fx: { stat: { 'sully.bond': 1 } } }
    ] },
    { t: 'set', fx: { flag: { s6Sully250: true } } },
    { t: 'p', text: "Wes’s phone had been going in his jacket for ten minutes. It was the family thread. Maggie had started it in August, for the dentist, and none of them had ever left it. He took it out at the rail." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Kincaids', items: [
      { from: 'Maggie', text: "Wesley has a GIRLFRIEND and I learned it from a 17 year old.", time: 'Wed 4:31 PM' },
      { from: 'Nora', text: "facebook. monday. i was being nice and waiting for him to say it himself. it's wednesday.", time: 'Wed 4:33 PM' },
      { from: 'Nora', text: "i showed mom. mom said \"oh.\" twice.", time: 'Wed 4:33 PM' },
      { from: 'Maggie', text: "Two separate oh's or one long one?", time: 'Wed 4:34 PM' },
      { from: 'Nora', text: "separate. a minute apart. she stands by both.", time: 'Wed 4:34 PM' },
      { from: 'Connor', text: "load-tested?", time: 'Wed 4:41 PM' },
      { from: 'Maggie', text: "Connor, she is a person, not a bridge.", time: 'Wed 4:41 PM' },
      { from: 'Maggie', text: "Wesley. We are waiting.", time: 'Wed 4:50 PM' }
    ] },
    { t: 'p', text: "Connor was in Columbus now, the Indiana one, at the first job of his life, and he still thought about everything in terms of what it would hold. He texted the family the way he asked questions in doorways, with as few words as would carry the load. Maggie was on a rotation at the med school in Indianapolis with a pager, and she had put the capitals on *GIRLFRIEND* herself, with her thumb, in the middle of a shift. He could see both of them doing it." },
    { t: 'choice', id: 's6e09m5_kincaids', style: 'phone', app: 'sms', thread: 'Kincaids', time: 'Wed 5:02 PM', prompt: "*Wesley. We are waiting.* The family thread wants a file.", options: [
      { tag: 'Photo', text: "Send the one picture you have that a mother could see.", sms: "[photo]",
        fx: { flag: { s6e9Kincaids: 'photo' }, log: "Wed Oct 20. The family thread found out about Piper. I sent them a photo: her on the fire escape on Sunday." },
        blocks: [
          { t: 'p', text: "He had one. He had taken it on Sunday on the fire escape, at noon, after she said yes the second time: Piper in the red jacket with the name on the back, squinting into the sun, saying something to the person holding the camera, which was him. You could not hear what. You could see that it was funny." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Kincaids', items: [
            { from: 'wes', text: "[photo]", time: 'Wed 5:02 PM' },
            { from: 'wes', text: "piper. sunday.", time: 'Wed 5:02 PM' },
            { from: 'Nora', text: "good light though. she knows where the sun is. noted.", time: 'Wed 5:04 PM' },
            { from: 'Maggie', text: "On call. Approved pending review.", time: 'Wed 5:06 PM' }
          ] }
        ] },
      { tag: 'Facts', text: "*her name is piper. she's from speedway. she's on the radio. that's the file.*", sms: "her name is piper. she's from speedway. she's on the radio. that's the file.",
        fx: { flag: { s6e9Kincaids: 'facts' }, log: "Wed Oct 20. The family thread found out about Piper. I gave them the file: her name, Speedway, the radio." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Kincaids', items: [
            { from: 'wes', text: "her name is piper. she's from speedway. she's on the radio. that's the file.", time: 'Wed 5:02 PM' },
            { from: 'Nora', text: "teddy is going to have a different opinion about what a file is.", time: 'Wed 5:03 PM' },
            { from: 'Connor', text: "speedway?", time: 'Wed 5:04 PM' },
            { from: 'Maggie', text: "On call. Approved pending review.", time: 'Wed 5:06 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Ten minutes later Nora wrote to him on his own, off the thread, which was how she did anything that she meant." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "also. nov 5. where am i sleeping. mom says not a couch and not a fraternity. those were her only two rules and they cover everything you own.", time: 'Wed 5:12 PM' }
    ] },
    { t: 'p', text: "He had said he would host. He had said it to his sister in two words a week ago, and it had been easy, because nobody had yet asked him where." },
    { t: 'choice', id: 's6e09m6_nora', style: 'phone', app: 'sms', thread: 'nora', time: 'Wed 5:14 PM', prompt: "Not a couch. Not a fraternity. That is everything you own.", options: [
      { tag: 'Honest', text: "*working on it.*", sms: "working on it.",
        fx: { flag: { s6e9Nora: 'working', s6NoraAsked: true }, log: "Wed Oct 20. Nora asked where she's sleeping on November 5. Not a couch, not a fraternity. I told her I'm working on it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "working on it.", time: 'Wed 5:14 PM' },
            { from: 'nora', text: "you have 16 days. teddy says that's a lot of days. teddy has never planned anything that wasn't a countdown.", time: 'Wed 5:15 PM' }
          ] }
        ] },
      { tag: 'Joke', text: "*you could have my bed and i'll take the floor.*", sms: "you could have my bed and i'll take the floor.",
        fx: { flag: { s6e9Nora: 'floor', s6NoraAsked: true }, log: "Wed Oct 20. Nora asked where she's sleeping on November 5. I offered her my bed and the floor for me. Mom says that's a fraternity." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "you could have my bed and i'll take the floor.", time: 'Wed 5:14 PM' },
            { from: 'nora', text: "mom says that's a fraternity.", time: 'Wed 5:16 PM' },
            { from: 'nora', text: "she didn't even look up. she was grading.", time: 'Wed 5:16 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He did not have an answer yet. He stood at the rail with the phone and knew exactly where one was. There was a made bed on the second floor back of Sig Theta Rho, whose owner slept at her boyfriend’s four nights in five, and a girl across the room from it who would offer it before he had finished asking, and mean it, and be good to his sister all weekend. He knew that. He did not let himself finish the thought. He put the phone away." },
    { t: 'p', text: "At twenty to six, as he came down the steps, Sully stopped him with a napkin. He had cut the other corner piece and wrapped it, carefully, the way his mother would have wrapped it for a car. “For the radio,” he said. Wes had told the porch where he was going tonight. Sully had been listening, which was a thing he did that people forgot." },
    { t: 'p', text: "“It’s a corner,” Sully said. “Tell her it’s a corner. People respect a corner.”" }
  ],
  next: 'stats_guy'
});
