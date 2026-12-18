// S6E09 care_says_dinner — "Care Says Dinner" — TIER-1 (Group A). sc 2, target ~1,000.
// MON Oct 18, 2010, 9:05-9:50 AM. Third Street; Ballantine, a back row.
// Piper's text after her 8 AM (keyed to s6FbOfficial: comment | like | nothing; her 'comment' line does not quote his four words, which are group C's).
// REID, 9:12 (verbatim): *BROTHER K!!! you DOG. piper stroud!! when were you gonna tell me* / *this is GREAT. i mean it man.*
// WES (verbatim, S6E08-9 / REV-5): *piper's a good one. she's funny. you'll have to meet her soon.* The PR line is NOT used.
// S6E09-4, 9:31: *care says dinner!!* + her sentence pasted whole: "How lovely for him. We must have them to dinner." It lands hard; he does not make it her fault.
// c2 s6e09c2_forward (love | ha | late) -> s6DinnerForward. Effects: s6ReidOffMarket, s6CarolineDinner; reid.radar -2 (guard > 1).
// NEVER: Caroline texting Wes here; her interior; emoji; Reid suspecting anything.
PART('care_says_dinner', {
  title: "Care Says Dinner",
  location: "Third Street · Ballantine Hall, a back row",
  time: 'Mon Oct 18, 2010 · 9:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Third Street at five past nine was a river of backpacks running one way. He went with it. He had been a man with a girlfriend, publicly, for an hour and three minutes, and nobody on the sidewalk looked at him any differently, which he found he had half expected them to." },
    { t: 'p', text: "The phone went in his jacket in front of the Jordan Hall greenhouse. It was the car going by, her ringtone, cut down to a text’s worth." },
    { t: 'if', cond: "f.s6FbOfficial === 'comment'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
        { from: 'Doug', text: "it's up. you confirmed in under a minute, i timed it. doug is thrilled.", time: 'Mon 9:06 AM' },
        { from: 'Doug', text: "and you COMMENTED. four words. i counted those too.", time: 'Mon 9:06 AM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s6FbOfficial === 'like'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
          { from: 'Doug', text: "it's up. you confirmed in under a minute, i timed it. doug is thrilled.", time: 'Mon 9:06 AM' },
          { from: 'Doug', text: "you LIKED it. like a coworker.", time: 'Mon 9:06 AM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
          { from: 'Doug', text: "it's up. you confirmed in under a minute, i timed it. doug is thrilled.", time: 'Mon 9:06 AM' },
          { from: 'Doug', text: "no comment from the candidate. noted.", time: 'Mon 9:06 AM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "She was out of her production class early, then, and walking somewhere with her thumbs going. He could see it. He stopped under a maple that had dropped most of what it had and answered her with something small and true." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "you asked for a day. i wasn't going to make you wait on a button.", time: 'Mon 9:08 AM' },
      { from: 'Doug', text: "copy. go to class, lambda.", time: 'Mon 9:08 AM' }
    ] },
    { t: 'p', text: "He went to class. He was on the Ballantine steps, with the whole building breathing out its nine o’clocks past him, when the phone went again. It was not the car this time." },
    { t: 'if', cond: "f.s6FbOfficial === 'comment'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
        { from: 'Reid', text: "BROTHER K!!! you DOG. piper stroud!! when were you gonna tell me", time: 'Mon 9:12 AM' },
        { from: 'Reid', text: "you COMMENTED on it. you. the man who has never typed a word on that website", time: 'Mon 9:12 AM' },
        { from: 'Reid', text: "this is GREAT. i mean it man.", time: 'Mon 9:13 AM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s6FbOfficial === 'like'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
          { from: 'Reid', text: "BROTHER K!!! you DOG. piper stroud!! when were you gonna tell me", time: 'Mon 9:12 AM' },
          { from: 'Reid', text: "you LIKED your own relationship. one like. thats the most kincaid thing ive ever seen", time: 'Mon 9:12 AM' },
          { from: 'Reid', text: "this is GREAT. i mean it man.", time: 'Mon 9:13 AM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
          { from: 'Reid', text: "BROTHER K!!! you DOG. piper stroud!! when were you gonna tell me", time: 'Mon 9:12 AM' },
          { from: 'Reid', text: "and not one word from you under it. not a like. you MONK", time: 'Mon 9:12 AM' },
          { from: 'Reid', text: "this is GREAT. i mean it man.", time: 'Mon 9:13 AM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "He did mean it. That was the thing about Reid Halloran that no one who disliked him ever got around to allowing for. He was glad for other people at full volume, and he did it without checking first whether it cost him anything." },
    { t: 'p', text: "Wes stood against the limestone, out of the traffic, and wrote back what a friend would write. Every word of it was true." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'wes', text: "piper's a good one. she's funny. you'll have to meet her soon.", time: 'Mon 9:15 AM' }
    ] },
    { t: 'set', fx: { flag: { s6ReidOffMarket: true } } },
    { t: 'if', cond: "(s['reid.radar'] || 0) > 1", then: [ { t: 'set', fx: { stat: { 'reid.radar': -2 } } } ] },
    { t: 'p', text: "He sent it and went up four flights. The lecture was in one of the long rooms with the bolted seats, and he took a back row by habit, and got out the notebook and the Sheaffer, and wrote the date. Down at the front a man in a brown jacket was drawing a box on the board and writing *1816* inside it." },
    { t: 'card', kind: 'time', text: "9:31 AM" },
    { t: 'p', text: "The phone lit on his knee, under the desk arm. He looked down at it the way everyone in the row was looking down at something." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'Reid', text: "care says dinner!!", time: 'Mon 9:31 AM' },
      { from: 'Reid', text: "\"How lovely for him. We must have them to dinner.\"", time: 'Mon 9:31 AM' }
    ] },
    { t: 'set', fx: { flag: { s6CarolineDinner: true } } },
    { t: 'p', text: "Reid had pasted it whole. He had kept her capitals and her two periods, and he had put it in quotation marks, the way a man shows off a thing that he is proud to own." },
    { t: 'p', text: "Wes read it three times. The first time he heard it in Reid’s voice, which was wrong. The second time he heard it in hers, which was worse. The third time he only looked at the words." },
    { t: 'p', text: "It was perfect. That was the first thing about it. It had a *lovely* in it, and a *must*, and a *them*. It was exactly what a girl writes about her boyfriend’s friend when she is glad for him and has a free Saturday. There was not a word in it that leaned." },
    { t: 'p', text: "She had written it this morning. Nine hours before that she had sat on her own front steps in a gray cardigan, under a porch light, and told him that she did not care for the sound of the two names with an *and* between them. Then she had asked him his own question back, and he had said not an inch." },
    { t: 'p', text: "He knew why she had written it. He knew who it was for. He had known for thirteen months what that voice was built to do, and he had watched her do it across a hundred tables. None of that helped at all. It landed the way it would have landed on anyone. For about one second, in a back row of Ballantine, he believed it." },
    { t: 'p', text: "Then the second was over, and he was a sophomore with a telephone in his lap and a sentence on it that was not addressed to him. It had only been sent to him. He turned that over. He did not find anything in it to hold against her. She had answered her boyfriend. It was Reid who had hit forward, out of plain delight, and Reid did not know what he was forwarding." },
    { t: 'p', text: "The cursor sat in the box under her sentence and waited for him to be glad too." },
    { t: 'choice', id: 's6e09c2_forward', style: 'phone', app: 'sms', thread: 'Reid', time: 'Mon 9:34 AM', prompt: "Reid has sent you her sentence, in quotation marks. He is waiting to hear that it is great.", options: [
      { tag: 'Play it', text: "*tell her we'd love to.*", sms: "tell her we'd love to.",
        fx: { flag: { s6DinnerForward: 'love' }, log: "Mon Oct 18, Ballantine. Reid forwarded Caroline's line about dinner. I wrote back that we'd love to." },
        blocks: [
          { t: 'p', text: "He typed *we* and looked at it. It was two letters. It had a girl in it whom he liked, who had timed him on a button an hour ago, and it sat on the screen like a word in somebody else’s handwriting. He sent it." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'Reid', text: "YES. i'll make her pick a date", time: 'Mon 9:35 AM' }
          ] },
          { t: 'p', text: "He turned the phone over on his knee." }
        ] },
      { tag: 'Short', text: "*ha. sure.*", sms: "ha. sure.",
        fx: { flag: { s6DinnerForward: 'ha' }, log: "Mon Oct 18, Ballantine. Reid forwarded Caroline's line about dinner. I wrote back: ha. sure." },
        blocks: [
          { t: 'p', text: "It was the least that he could send and still have sent something. He noticed the second word as it went. He had said it to a girl in a doorway in Collins on Saturday morning, and he knew what it was worth." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'Reid', text: "YES. i'll make her pick a date", time: 'Mon 9:35 AM' }
          ] },
          { t: 'p', text: "Reid had not noticed anything. Reid had heard a yes. He turned the phone over on his knee." }
        ] },
      { tag: 'Wait', text: "Put the phone face down. Answer him after the lecture.", noSend: true,
        fx: { flag: { s6DinnerForward: 'late' }, log: "Mon Oct 18, Ballantine. Reid forwarded Caroline's line about dinner. I let it sit for an hour, and then wrote: sounds good." },
        blocks: [
          { t: 'p', text: "He put the phone face down on the desk arm and squared it against the edge with one finger. He left it there. It buzzed once more, twenty minutes on, against the wood, and the girl beside him looked at it and then at him. He did not turn it over." }
        ] }
    ] },
    { t: 'p', text: "At the front of the room the man in the brown jacket had gotten to the Second Bank of the United States. He was explaining, with real feeling, why a country that distrusted banks had chartered one twice. It would be on the midterm. Wes knew that it would. He sat with the Sheaffer uncapped over a clean page for the rest of the hour. Twice he started to take something down. Both times he was a sentence behind, and let it go." },
    { t: 'p', text: "When the room stood up at ten of ten he looked down at what he had. He had the date. Under the date he had written one word of notes, in his own square hand, and the word was *them*." },
    { t: 'if', cond: "f.s6DinnerForward === 'late'", then: [
      { t: 'card', kind: 'time', text: "10:40 AM" },
      { t: 'p', text: "He answered from a bench in the Ballantine lobby, an hour and six minutes after the forward, between a girl eating a bagel and a campus map." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
        { from: 'Reid', text: "right?? shes the best", time: 'Mon 9:52 AM' },
        { from: 'wes', text: "sounds good.", time: 'Mon 10:40 AM' },
        { from: 'Reid', text: "YES. i'll make her pick a date", time: 'Mon 10:41 AM' }
      ] },
      { t: 'p', text: "An hour had not made the two words any truer. It had only made them later. Reid had not counted the hour. Reid had heard a yes." }
    ] }
  ],
  next: 'for_the_record'
});
