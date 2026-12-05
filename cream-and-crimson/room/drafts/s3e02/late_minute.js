// S3E02 late_minute — TIER-1. No Caroline meter moves (ruling 6). calls.count 4 -> 5. No stats on either major.
// Flags: minuteWhy, quiz2005, kFirstText, deskRangTwice. The 2005 name is never printed or spoken.
PART('late_minute', {
  title: "12:31",
  location: "Tenth Street, walking · Briscoe Quad, the north stairs · a parked Saab behind Read (heard)",
  time: 'Sat Jan 16, 2010 · 12:31 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Missed call", time: '12:30 AM' },
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:31 AM' }
    ] },
    { t: 'p', text: "He had it out of his coat on Tenth Street, under a streetlight, with nobody on the sidewalk in either direction. The screen said CORRECTIONS DESK. Above that there was a line he had never seen on this telephone. *Missed call, 12:30 AM.*" },
    { t: 'p', text: "At ten past six she had put it in writing: *It will call at half past twelve.* He had sent back *Received.* That was the whole of the arrangement, and it had been hers." },
    { t: 'p', text: "Rule two said it called. Nothing on the card said it called twice." },
    { t: 'set', fx: { flag: { deskRangTwice: true } } },
    { t: 'p', text: "He answered on the second ring. He was glad." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "It was the car. The blower was going, and tonight there was no radio under it." },
    { t: 'p', text: "“The desk telephoned at half past. It is now thirty-one past. The desk does not ring twice. It has rung twice. Enter that it did and do not enter why.”" },
    { t: 'p', text: "“The source was detained.”" },
    { t: 'p', text: "“The desk notes the minute and has not asked about it. It has also not asked about a door. The source was invited to a function. The desk was at the function. There was a list at the door with a name on it, in a hand the desk knows, and no tick beside the name.”" },
    { t: 'p', text: "“You read the door list.”" },
    { t: 'p', text: "“The desk reads anything with a staple in it. It left at five to twelve by a rule it did not write and has decided to like.”" },
    { t: 'p', text: "“The source had tables.”" },
    { t: 'p', text: "“The desk assumed furniture. With you it generally is.”" },
    { t: 'p', text: "He was walking. He could hear his own boots on the salt, and the blower, and under the blower a girl in a parked car behind a dormitory, who had noted a minute and was not asking about it. It lay there on the line between them. It was sixty seconds long and had a time stamp at each end." },
    { t: 'choice', id: 'e2c5_minute', style: 'dialogue', prompt: "*12:30, missed. She has noted it and has not asked.*", options: [
      { tag: 'Desk', text: "Say why.",
        fx: { flag: { minuteWhy: 'said' } },
        blocks: [
          { t: 'p', text: "“The source lost a game,” he said. “Seven to nothing. Then he walked the winner home, and the winner talks.”" },
          { t: 'p', text: "“Seven. To nothing.”" },
          { t: 'p', text: "“To nothing.”" },
          { t: 'p', text: "“At what.”" },
          { t: 'p', text: "“Flip cup.”" },
          { t: 'p', text: "“The desk does not know what that is and declines to be told. Was the winner gracious?”" },
          { t: 'p', text: "“She said ‘Scoreboard.’”" },
          { t: 'p', text: "The laugh got out of her. It was the goose one, the one she did not have in public, short and bitten off at the end. It filled a parked car for a second." },
          { t: 'p', text: "“The desk approves of her. Enter the score in full and the walk as a courtesy. The desk walks no one home and is told it is done.”" },
          { t: 'p', text: "“Entered. In full.”" },
          { t: 'p', text: "“All seven. I want them itemized.”" }
        ] },
      { tag: 'Desk', text: "Let it stand.",
        fx: { flag: { minuteWhy: 'held' } },
        blocks: [
          { t: 'p', text: "“Noted,” he said." },
          { t: 'p', text: "“It was not a question.”" },
          { t: 'p', text: "“I know. I noted it anyway.”" },
          { t: 'p', text: "“The source is learning the form. The desk finds that alarming and will get over it.”" },
          { t: 'p', text: "He laughed, out loud, on an empty street, and a porch light across the way took no notice. She let a beat go by so that he could." },
          { t: 'p', text: "“It’s a good form.”" },
          { t: 'p', text: "“It is an excellent form. It was not designed to be used on its author.”" }
        ] }
    ] },
    { t: 'p', text: "He was on Fee Lane by then, going up it under the bare trees." },
    { t: 'p', text: "“And the function,” he said. “For the record.”" },
    { t: 'p', text: "“Loud. The desk was handed a cup with its name on it in marker. The name began with a K.”" },
    { t: 'p', text: "“Did you correct it?”" },
    { t: 'p', text: "“I drank from it. It seemed the faster correction. The desk was then introduced to four people named Matt, in succession, and has retained one. And there is a dance, Kincaid, that is done entirely with the elbows. I was shown it. I was not asked to do it, and I’d like the committee thanked.”" },
    { t: 'p', text: "“Which Matt?”" },
    { t: 'p', text: "“The one who asked what I was reading. The answer was a handbook, and he took it well.” The blower. “At five to twelve the desk looked at its watch, put down the cup with the K on it, and went down the steps by itself, on time. It has never left a party at the right time before. It found the sidewalk very well lit, and nobody on it.”" },
    { t: 'p', text: "He was laughing when he came along the dock side of Briscoe. He had come that way from habit. The steel door was there with its one bulb." },
    { t: 'p', text: "He went past it. He had been nowhere overnight, and he was by himself. He walked round to the front and in under the big lamp, like a man who lived there." },
    { t: 'p', text: "The clerk at the desk was a boy he did not know, with a chemistry text and a bag of pretzels. He did not look up. The binder was shut. Wes went through the lobby and the fire door and up the north stairs to the step with the penny, and sat down on it." },
    { t: 'p', text: "The caged bulb was humming. On the cinderblock it still said *Sully was here,* and *prove it,* and under those in pencil, *he can’t.* By this time tomorrow he would be able to, and would not be allowed to say how." },
    { t: 'p', text: "“The source is on a stair.”" },
    { t: 'p', text: "“The desk can hear the bulb. It has not improved. Then examine the desk. Page nineteen. Any order. Do not be kind.”" },
    { t: 'p', text: "He put her on the speaker, low, and set his thumb on the photograph. It was a page out of a handbook, shot at an angle under a lamp. A column of years ran down it from 1970 to 2009, and there was a name against each. Forty years of presidents." },
    { t: 'p', text: "“You’re on the speaker.”" },
    { t: 'p', text: "“The desk has never been on a speaker in a stairwell. It asks to be kept below the fourth floor.”" },
    { t: 'p', text: "“What’s it for? The page.”" },
    { t: 'p', text: "“Sunday. The examination is forty questions, and these are the least of them. Next Sunday is the staircase: every composite, every face, by year. The desk is at the fundamentals stage. Begin.”" },
    { t: 'p', text: "“Every face?”" },
    { t: 'p', text: "“Some eleven hundred. They are oval and the size of a thumb, and before 1975 they have all had the same hair done by the same woman. The desk is told one learns them by the pearls.”" },
    { t: 'p', text: "The stairwell took her voice and gave it height. He turned it down two clicks, until she was about the size of his hand." },
    { t: 'p', text: "“Nineteen seventy-seven.”" },
    { t: 'p', text: "“Vandeveer. Joan Vandeveer.”" },
    { t: 'p', text: "“Nineteen ninety-one.”" },
    { t: 'p', text: "“Ostrander. Leigh Ostrander, and she married a dentist, which is not on the examination.”" },
    { t: 'p', text: "“How do you know she married a dentist?”" },
    { t: 'p', text: "“He is in the alumnae bulletin. Annually. With his teeth.”" },
    { t: 'p', text: "He laughed, and the phone buzzed once, short, against his palm. It was something else coming in under her. He did not look at it. He moved his thumb down the column." },
    { t: 'p', text: "“Two thousand one.”" },
    { t: 'p', text: "“Lindley. Margaret Lindley.”" },
    { t: 'p', text: "“Nineteen eigh—”" },
    { t: 'p', text: "“Aldrich. Meredith Aldrich, forty-one to forty, and the one was a proxy.”" },
    { t: 'p', text: "“I hadn’t said the four.”" },
    { t: 'p', text: "“There is one year the desk can do asleep. It has been done at the desk since the desk was four.”" },
    { t: 'p', text: "He looked at the line. *1984.* It was only a name in a column, with a year in front of it like the rest. It had taken him this long, on a stair, to hear which name." },
    { t: 'p', text: "“That’s your mother.”" },
    { t: 'p', text: "“That is Lake Forest. Rule four is not engaged: the source asked a year. The desk answered a year.”" },
    { t: 'p', text: "“Forty-one to forty.”" },
    { t: 'p', text: "“It is told at Thanksgiving. The proxy has a speaking part. Next.”" },
    { t: 'p', text: "He went down the page and stopped where his thumb stopped." },
    { t: 'p', text: "“Two thousand five.”" },
    { t: 'p', text: "“Mercer. Elizabeth Mercer.”" },
    { t: 'p', text: "Mercer was on the page. She was one line up, against 2004. The name under his thumb was a different name. He had never seen it before, and it meant nothing to him." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Thayer, then. Jane Thayer.” It came quicker than the first." },
    { t: 'p', text: "That was the line below." },
    { t: 'p', text: "“No.”" },
    { t: 'choice', id: 'e2c6_quiz', style: 'dialogue', prompt: "*One year, missed twice. She has asked him not to be kind.*", options: [
      { tag: 'Desk', text: "“That’s twice.”",
        fx: { flag: { quiz2005: 'caught' }, log: "12:31. Page nineteen." },
        blocks: [
          { t: 'p', text: "“That’s twice.”" },
          { t: 'p', text: "“The desk is permitted two on Sunday. It is choosing them now so as not to be surprised.”" },
          { t: 'p', text: "“You got 1984 before I’d finished the year.”" },
          { t: 'p', text: "“The desk had a head start on 1984. The head start is in Lake Forest and has views on proxies. It has no head start on 2005. Next, Kincaid.”" },
          { t: 'p', text: "He did not read her the name. She had not asked him for it, and he took his thumb off it." },
          { t: 'p', text: "“Nineteen eighty-eight.”" },
          { t: 'p', text: "She had it before he breathed." }
        ] },
      { tag: 'Desk', text: "Go on to the next year.",
        fx: { flag: { quiz2005: 'let' }, log: "12:31. Page nineteen." },
        blocks: [
          { t: 'p', text: "He took his thumb off it." },
          { t: 'p', text: "“Nineteen eighty-eight.”" },
          { t: 'p', text: "She had it before he breathed. Neither of them went back. It was late, and it was a long column, and anybody would drop one." }
        ] }
    ] },
    { t: 'p', text: "“Nineteen seventy.”" },
    { t: 'p', text: "“Pell. Constance R. Pell. She is first on the page and the only one of the forty with a middle initial. The desk respects the initial.”" },
    { t: 'p', text: "“Two thousand nine.”" },
    { t: 'p', text: "“That one is alive and in the building, Kincaid. The desk passed her the rolls at supper. She is on the examination regardless. Halsey. Anne Halsey.”" },
    { t: 'p', text: "“You could miss it out of spite.”" },
    { t: 'p', text: "“I could. I am saving spite for the place setting.”" },
    { t: 'p', text: "He tried her with 1969." },
    { t: 'p', text: "“Is not on the page. The desk asked not to be shown kindness. It did not ask for traps.”" },
    { t: 'p', text: "“You said no mercy.”" },
    { t: 'p', text: "“I said it in writing, I am aware. The desk deducts nothing from itself and one point from the examiner. Next.”" },
    { t: 'p', text: "After that it went fast. He gave her the seventies out of order and she gave them back in a row. He gave her 1999 and got 1999 and 1998, the second one free. By the bottom of the column she was answering years he had only started, and he was saying yes to names before he had found them on the page. He had caught for pitchers like that. You put the glove up and the ball was already in it." },
    { t: 'p', text: "“Is that the column?”" },
    { t: 'p', text: "“That’s the column.”" },
    { t: 'p', text: "“Then mark it.”" },
    { t: 'p', text: "He had kept the count on his fingers, as he had kept pitch counts, and by his count one year had been answered twice." },
    { t: 'p', text: "“Thirty-eight for forty,” he said." },
    { t: 'p', text: "“That will do. The desk has curfew at one and it is a quarter to.”" },
    { t: 'p', text: "“You’ve got eight minutes.”" },
    { t: 'p', text: "“The desk rounds up.” The blower went off. He heard a key come out, and a door. “Thank you for the examination. You’re a hard marker. I’d like that entered.”" },
    { t: 'p', text: "“Entered.”" },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked shut, and the line went." },
    { t: 'beat', text: "*21:48*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "It was the longest one since she had come back, and most of it had been the surnames of strangers. He sat a moment with the photograph still open under his thumb. Forty names. He had been asked to be a hard marker, at a quarter to one in the morning, by the hardest one he knew. He found he had liked the work." },
    { t: 'p', text: "He looked at the other thing then." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "this is kelsey from scoreboard :)", time: 'Sat 12:44 AM' },
      { from: 'kelsey', text: "that was a normal amount right", time: 'Sat 12:44 AM' }
    ] },
    { t: 'p', text: "He did the subtraction on the step. She had gone in through a side door at 12:31, telling a desk clerk something. She had held out till 12:44." },
    { t: 'choice', id: 'e2m3_first', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: '12:54 AM', prompt: "*A normal amount.*", options: [
      { tag: 'Joke', text: "“it was 13 minutes.”", sms: "it was 13 minutes.",
        fx: { flag: { kFirstText: 'thirteen' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "i said normal not GOOD", time: 'Sat 12:55 AM' }
          ] }
        ] },
      { tag: 'Flirt', text: "“best of fifteen.”", sms: "best of fifteen.",
        fx: { flag: { kFirstText: 'fifteen' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "oh bud", time: 'Sat 12:55 AM' }
          ] }
        ] },
      { tag: 'Deflect', text: "“who is this”", sms: "who is this",
        fx: { flag: { kFirstText: 'who' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "7-0. that's who", time: 'Sat 12:55 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He read it twice, and was aware of reading it twice. He was grinning at a telephone on a staircase at five to one. Two flights down somebody came in from the cold and stamped, and he got up off the step." },
    { t: 'p', text: "He went up to four. The hall was dark, and down at the far end somebody’s door stood open on a movie with the sound low. Isaiah was asleep with his bag packed by the door. Wes got his boots off in the dark and sat on the edge of the bed with his coat still on." },
    { t: 'p', text: "There was a girl he liked, and it was easy. This was what getting on with it looked like." },
    { t: 'p', text: "He set the alarm for five. He put the phone on the desk, face up, as he always did." }
  ],
  next: 'sat_nineteen'
});
