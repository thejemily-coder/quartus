// S3E03 cold_open — "The floor needed that one". Floor/house group (Opus). S3 caps: romance 30, others 20.
// Silent: dani.anger set to 0 (it is not in the save; dock_minute adds 4). isaiah.bond +1 on 'ask' only, clamp 20.
// Flag: isaiahDiscuss ('ask'|'wait'). The flash names nobody; Kelsey's line is verbatim (wildermuth_first repeats it).
// Card: the sheet's "THIRTY-NINE HOURS EARLIER" is arithmetic-wrong (Tue 5:15 AM to Wed 9:41 PM is 40h26m); printed FORTY.
// Sully: twenty-two. Hannah: 40 ("40. that's a lot of a thing. saturday."). No weather. Isaiah never says Dani's name.
PART('cold_open', {
  title: "The Floor Needed That One",
  location: "Wildermuth · then the SRSC weight room",
  time: 'Wed Jan 20, 2010 · 9:41 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'dani.anger': 0 } } },
    { t: 'p', text: "A white ball, getting larger." },
    { t: 'p', text: "For a moment that was the whole world: a ball coming over a net under a long row of lights, a squeak of rubber somewhere behind it, and the ball getting larger in the particular way that only one thing in any room ever gets larger. He had time for one thought. The thought was that it was rotating." },
    { t: 'p', text: "It took him on the forehead and went straight up." },
    { t: 'p', text: "“**That’s okay, bud! The floor needed that one!**”" },
    { t: 'p', text: "It came from somewhere to his left, at the top of somebody’s lungs, and whoever it was was delighted. A whistle went. Behind him somebody was laughing in a way that sounded a great deal like Sully." },
    { t: 'p', text: "The ball was still going up." },
    { t: 'card', kind: 'time', text: "FORTY HOURS EARLIER" },
    { t: 'card', kind: 'location', text: "The SRSC · Tuesday, 5:15 AM" },
    { t: 'p', text: "The weight room at a quarter past five belonged to nine people who knew each other by sight and none of them by name. A woman on the rowing machine in a Purdue sweatshirt, as if daring the building. A man of sixty in knee socks who wiped down every machine he used as though he were closing it for the night. The radio in the ceiling played the same eleven songs, and it was on the ninth." },
    { t: 'p', text: "Tuesdays were chest. On Tuesdays the arrangement ran the other way: Wes lay on the bench and Isaiah stood over him. Isaiah was not allowed to do much with a bar, under the terms of a doctor who had his number, and he had decided to be excellent at the part he was allowed. He spotted the way he did everything, which was completely. His right ankle was taped. On the floor by the upright stood his water bottle, with a strip of masking tape down the side of it and a pulse written on the tape in ballpoint. *58.* He took it every morning and wrote it down and never said anything about it, and Wes had stopped asking." },
    { t: 'p', text: "Wes’s phone was face up on the rubber floor by the bench, where he could see it. At 5:15 it lit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-two.", time: 'Tue 5:15 AM' },
      { from: 'wes', text: "twenty-two.", time: 'Tue 5:15 AM' }
    ] },
    { t: 'p', text: "Twenty-two days. Sully would be sitting on the edge of his bed on 4 North in the dark, with the phone in both hands, thumbing it out with great care so it would not come out wrong. It was not a conversation. It was a man putting a number where somebody could see it, and Wes putting the same one back so he would know it had been seen." },
    { t: 'p', text: "Then the other thread. He did not think about what to send. He never did; that was the arrangement. They were not supposed to mean anything, and she read them anyway, and that was the arrangement too." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "40", time: 'Tue 5:16 AM' }
    ] },
    { t: 'p', text: "He put the phone back face up and lay down under the bar." },
    { t: 'p', text: "Isaiah put two fingers under it. Not his hands: two fingers, one from each, hooked under the knurling and touching nothing until they were needed, which was the most an honest spotter would give a man who had not asked for more. Wes took it off the hooks and brought it down and pushed it up eight times, and on the eighth the two fingers came up with it, as far as the bar and not a hair further." },
    { t: 'p', text: "“That’s eight,” Isaiah said. “Don’t narrate it.”" },
    { t: 'p', text: "“I didn’t say anything.”" },
    { t: 'p', text: "“You were fixing to.”" },
    { t: 'p', text: "The phone lit on the floor while the bar was still going back on its hooks. He read it upside down, lying on his back, with his arms full of blood." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "40. that's a lot of a thing. saturday.", time: 'Tue 5:24 AM' }
    ] },
    { t: 'p', text: "She would be lacing her running shoes on the end of her bed in Forest. *Saturday.* He had told her on Monday there was a thing to tell, and when, and she had written the day back to him so it would be on the record in her hand as well as his." },
    { t: 'p', text: "He sat up and put his elbows on his knees. Isaiah took a mouthful from the bottle with the pulse on it and looked at the clock over the door, which was always four minutes fast." },
    { t: 'p', text: "“You’ve been coming in the back at Briscoe,” Isaiah said." },
    { t: 'p', text: "He said it about nothing. He said it the way a man reads off a sign as he passes it." },
    { t: 'p', text: "“How do you know that?”" },
    { t: 'p', text: "“I lift at five. I walk past a dock at seven.” Isaiah put the cap back on the bottle and turned it until it clicked. “I got eyes.”" },
    { t: 'p', text: "Wes waited. There was more; he could see it coming off Isaiah’s shoulder, like a pitch." },
    { t: 'p', text: "“We’ll discuss it.”" },
    { t: 'p', text: "“You said that yesterday.”" },
    { t: 'p', text: "“Yesterday was a holiday.” Isaiah set the bottle down exactly where it had been, on its own wet ring. “I meant it yesterday too.”" },
    { t: 'p', text: "That was the notice of a discussion. He did not go on. He folded his arms and looked at the bar, as if it had brought the subject up." },
    { t: 'choice', id: 'e3m1_discuss', style: 'dialogue', prompt: "*Isaiah has given notice of a discussion. He has not given a date.*", options: [
      { tag: 'Ask', text: "“Discuss what?”",
        fx: { flag: { isaiahDiscuss: 'ask' }, log: "A ball. Then Tuesday." },
        blocks: [
          { t: 'p', text: "“Discuss what?”" },
          { t: 'p', text: "Isaiah looked down at him. He took his time about it. Then he unfolded his arms and put the two fingers back under the bar, which was how he said that a set was beginning." },
          { t: 'p', text: "“Thursday’s a good day for a front door,” he said. “That’s the discussion.”" },
          { t: 'p', text: "“That’s it?”" },
          { t: 'p', text: "“That was a long one, for me.” The fingers did not move. “Push.”" },
          { t: 'p', text: "He pushed. He did eight, and on the last one Isaiah gave him the same nothing as before, the two fingers touching steel and nothing else, and Wes found that he had heard a thing said to him plainly and was not yet sure what it was. He had the feeling he would be sure by Thursday. He had the feeling Isaiah had intended that." },
          { t: 'if', cond: "(s['isaiah.bond'] || 0) < 20", then: [
            { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } }
          ] }
        ] },
      { tag: 'Wait', text: "Rack the bar and wait.",
        fx: { flag: { isaiahDiscuss: 'wait' }, log: "A ball. Then Tuesday." },
        blocks: [
          { t: 'p', text: "He did not ask. He lay back down and took the bar off the hooks and did his eight, and racked it, and lay there with his hands on his chest and his eyes on the ceiling tiles, and waited." },
          { t: 'p', text: "Isaiah let him. The radio got through the tenth song and started on the eleventh. The man in the knee socks wiped down the leg press and moved on to the next machine. The clock over the door went round a full minute, four minutes fast the whole way." },
          { t: 'p', text: "“Good,” Isaiah said, at the end of it. He said it to the bar. “Keep doing that with people.”" },
          { t: 'p', text: "Wes turned his head on the bench. “Doing what?”" },
          { t: 'p', text: "“That. What you just did.” Isaiah picked up his bottle. “Not the question. The minute.”" }
        ] }
    ] },
    { t: 'p', text: "They went out at a quarter to six past the pool, which smelled the way pools smell at that hour, like a hospital that had been told a joke. Wes carried both bags. That was not discussed either." },
    { t: 'p', text: "It was Tuesday. He had a seminar at half past two that was being held on the wrong day, and a desk at six that was being held on the right one, and in between, as far as he knew, nothing at all." }
  ],
  next: 'seminar_makeup'
});
