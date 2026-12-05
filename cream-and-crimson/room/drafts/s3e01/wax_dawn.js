// S3E01 wax_dawn — Wednesday on 4 North. Minors: e1m9_wax (inline), e1m10_number (phone, six locked), e1m11_haiti (phone).
// Flags: waxAsked, numSent, haitiText (checked against every save through S2E08: no collision).
// Stats: wes.asks +1 on waxAsked 'asked' only (uncapped count). No other meter moves. Caps per season3_bible §5 (romance 30, others 20, wes.want -12..+12).
// No ritual content of any kind. Sully's number lower-case with a period. Hannah never gets six. The give/pass minor carries no judgment.
PART('wax_dawn', {
  title: "Sixteen",
  location: "Briscoe Quad · 4 North",
  time: 'Wed Jan 13, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone went at 5:15 on the baseline, face up on his sweatshirt, where it lived now. Isaiah was at the line with the ball on his hip, waiting for the rebounder to finish being a pen pal." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "sixteen.", time: 'Wed 5:15 AM' },
      { from: 'wes', text: "sixteen.", time: 'Wed 5:15 AM' }
    ] },
    { t: 'p', text: "“That the same guy?” Isaiah said." },
    { t: 'p', text: "“Same guy.”" },
    { t: 'p', text: "“He’s up early.”" },
    { t: 'p', text: "“I don’t think he went to bed.”" },
    { t: 'p', text: "Isaiah shot. It went in without touching anything, which he took personally, as an insult to the drill." },
    { t: 'card', kind: 'time', text: "6:05 AM" },
    { t: 'p', text: "The north stairwell, coming up from the lobby with his hood still up and the gym still in his shoulders. Below him the outside door banged, and two sets of dress shoes came up after him on the concrete, not fast, the way people climb at the end of something rather than the start." },
    { t: 'p', text: "He held the fire door at four and waited for them." },
    { t: 'p', text: "Sully came first. He was in yesterday’s khakis and yesterday’s shirt with a tie pulled down to the second button, and his coat open, and his face was the gray of a man who has seen the whole of a night from the inside. Teo was a step behind him in the same clothes worn better. Teo’s tie was still knotted. Teo’s tie would have been knotted in a house fire. He had a clipboard flat against his chest with the paper side in, both arms crossed over it, the way a kid carries a report card he has not decided to show anybody." },
    { t: 'p', text: "They brought the smell up with them. It came onto the landing a second before they did: candle wax, a great deal of it, the warm sweet tallow of a church on a weekday, and under that the cold wet-cinder smell of a basement in January. It was in their coats. It was in their hair. Teo had a fleck of it on one cuff, white, the size of a fingernail." },
    { t: 'p', text: "And they were happy. That was the thing he had not been ready for. They were dead on their feet and happy, the both of them, in a way that was hard to stand next to and impossible to hold against them. Sully looked like a man who had been told a secret about himself and liked it." },
    { t: 'p', text: "“Carmel,” Sully said. “Is it morning? Teo. Is it morning?”" },
    { t: 'p', text: "Teo freed one hand from the clipboard long enough to turn his wrist over. “Six-oh-five.”" },
    { t: 'p', text: "“Six-oh-five,” Sully said, to Wes, as a report. “You heard him.”" },
    { t: 'choice', id: 'e1m9_wax', style: 'dialogue', prompt: "*Four days into a week they can’t talk about.*", options: [
      { tag: 'Ask', text: "“What do they have you doing?”",
        fx: { stat: { 'wes.asks': 1 }, flag: { waxAsked: 'asked' }, log: "Asked Sully what the week was. Got nothing, kindly." },
        blocks: [
          { t: 'p', text: "“What do they have you doing?”" },
          { t: 'p', text: "Sully looked at him with real affection. “Can’t. You know I can’t.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“It’s nothing bad, Carmel. I swear to God. It’s just a lot of standing.”" },
          { t: 'p', text: "“And reading,” Teo said." },
          { t: 'p', text: "“So much reading.” Sully shut his eyes against the memory of it, swaying a little, delighted. “I have read more this week than in high school. My mother would sit down on the floor.”" }
        ] },
      { tag: 'Joke', text: "“You smell like church.”",
        fx: { flag: { waxAsked: 'church' }, log: "Told Sully he smelled like church." },
        blocks: [
          { t: 'p', text: "“You smell like church.”" },
          { t: 'p', text: "Sully lifted his own lapel to his nose and breathed in, considering, like a wine. “Thirteen years of Catholic school,” he said, “and it took a fraternity to get me back in candles.”" },
          { t: 'p', text: "“Don’t tell your mother,” Teo said." },
          { t: 'p', text: "“I’m telling my mother *first.*”" }
        ] },
      { tag: 'Quiet', text: "Hold the door and say nothing.",
        fx: { flag: { waxAsked: 'door' }, log: "Held the stairwell door for Sully and Teo." },
        blocks: [
          { t: 'p', text: "He held the door and said nothing, and stood back against the jamb to give them the whole of it." },
          { t: 'p', text: "Sully went through clapping him once on the shoulder, without breaking stride, the way you touch a doorframe in a house you grew up in. Teo, passing, gave him an inch of nod. On Teo an inch was a speech. It had a beginning, a middle and a thank-you in it." }
        ] }
    ] },
    { t: 'p', text: "They went off down the hall toward their own doors, and halfway there Sully turned round and walked backward for three steps, which at that hour was an athletic feat." },
    { t: 'p', text: "“Saturday, Carmel.”" },
    { t: 'p', text: "“Saturday.”" },
    { t: 'p', text: "Saturday they would be brothers. He would be on a porch, probably with the shovel, the one with the number on the handle, for which he had initialed a sheet. There was a letter in Columbus with his signature on it, and a meeting on the twenty-fifth, and nothing to do about either before then except be a person who had mailed something certified. He was fine with it, he told himself, and stood there in the hall to check. For once he was partly right. The part that was right was that they were happy, and that he found, standing in the smell of it, that he wanted them to be." },
    { t: 'card', kind: 'time', text: "7:40 AM" },
    { t: 'p', text: "He was out of the shower and into a shirt when the second thread lit. Isaiah was already gone to Chem, with hospital corners." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "yesterday was 250. explain.", time: 'Wed 7:40 AM' }
    ] },
    { t: 'p', text: "Two hundred and fifty had been the number on the door of his eight o’clock, read off the brass at two minutes to eight on Tuesday, before a man inside began reading his slides. That was all it had been. He did not think the rule allowed him to say so. The rule was any number but six, and a number explained was a number spent." },
    { t: 'choice', id: 'e1m10_number', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: '7:42 AM', prompt: "*Wednesday’s number.*", options: [
      { tag: 'Number', text: "“1812”", sms: "1812",
        fx: { flag: { numSent: '1812' }, log: "Sent Hannah 1812." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "that's a year. years are cheating. accepted.", time: 'Wed 7:44 AM' }
          ] },
          { t: 'p', text: "He had not been thinking about the year. He had been thinking about Caulaincourt and a winter retreat, and it had come out of his thumbs before the rest of him could vote. Accepted was accepted." }
        ] },
      { tag: 'Number', text: "“2”", sms: "2",
        fx: { flag: { numSent: '2' }, log: "Sent Hannah 2." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "small. i respect it. dwayne says hi, dwayne doesn't know who you are.", time: 'Wed 7:44 AM' }
          ] },
          { t: 'p', text: "Somewhere in a training room a dummy with no legs below the knee was being given his regards. He felt the honor of it." }
        ] },
      { tag: 'Number', text: "“90999”", sms: "90999",
        fx: { flag: { numSent: '90999' }, log: "Sent Hannah 90999." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "i sent mine at midnight. good number.", time: 'Wed 7:44 AM' }
          ] },
          { t: 'p', text: "He had read it off the crawl on the lobby set at six, coming in from the gym. It was the first number he had sent her that meant something, and she had known what it meant before he did. That was about right." }
        ] },
      { tag: 'Number', text: "“6”", cond: 'false', lockedHint: "Not six." }
    ] },
    { t: 'card', kind: 'time', text: "8:10 AM" },
    { t: 'p', text: "Lincoln had said eight, and it was up by eight." },
    { t: 'p', text: "The lounge on four had a whiteboard on the wall by the television that had lost its cable over break, a big one in an aluminum frame that the RA used in August for a calendar of programs nobody went to. Somebody had wiped it to the white. It had been done properly, with the spray, so that not one ghost of August was left on it, and across the top, in the block capitals Lincoln used for things that were not a matter of opinion, it said:" },
    { t: 'p', text: "**TEXT “HAITI” TO 90999 — $10 TO THE RED CROSS — GOES ON YOUR PHONE BILL**" },
    { t: 'p', text: "Under that, on the left, ruled off with a yardstick, a single column headed **4 NORTH.** It had three strokes in it. Somebody had already tried to draw a smiley face beside the third and it had been wiped away with a thumb, leaving a gray crescent of moon." },
    { t: 'p', text: "Lincoln was not there. His marker was, on the ledge, capped, laid exactly parallel to the frame. He had found the number at twenty to seven, Naveen said from the couch, on three websites, and confirmed it on a fourth, and then gone to his eight o’clock in a necktie as if nothing were different, which for Lincoln was the same thing as saying that everything was." },
    { t: 'card', kind: 'time', text: "12:05 PM" },
    { t: 'p', text: "By noon it said fourteen: two gates of five, tied off with a slash, and four standing. Lincoln was back, in front of it, eating rice out of the lid of the smaller of his two cookers with a plastic spoon and looking at the column as if it might still change." },
    { t: 'p', text: "He did not say anything when Wes came in. He did not ask. The board asked, and it asked everybody the same, in the same size." },
    { t: 'p', text: "Wes had the phone in his hand. It was on the Kincaid plan. It had always been on the Kincaid plan; the bill came to the cul-de-sac in an envelope with a window, and his father paid it on the fifteenth with a check." },
    { t: 'choice', id: 'e1m11_haiti', style: 'phone', app: 'sms', owner: 'wes', thread: '90999', time: '12:06 PM', prompt: "*Ten dollars. The fifteenth of the month.*", options: [
      { tag: 'Give', text: "Send it.", noSend: true,
        fx: { flag: { haitiText: 'gave' }, log: "Texted HAITI. Lincoln made the stroke." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '90999', items: [
            { from: 'wes', text: "HAITI", time: 'Wed 12:06 PM' }
          ] },
          { t: 'p', text: "The answer came back from five digits inside a minute, a plain sentence asking him to confirm the ten dollars by replying YES. He had never been asked by a telephone for his consent to anything. He gave it." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: '90999', items: [
            { from: 'wes', text: "YES", time: 'Wed 12:07 PM' }
          ] },
          { t: 'p', text: "Lincoln had not looked round. He had heard the keys. He put the rice down on the ledge, uncapped the marker, made the fifteenth stroke under the fourteenth, slightly longer than the others, and capped the marker again." },
          { t: 'p', text: "“Thank you,” he said, to the board." }
        ] },
      { tag: 'Pass', text: "Not on his father’s phone bill.", noSend: true,
        fx: { flag: { haitiText: 'passed' }, log: "Kept it off the phone bill." },
        blocks: [
          { t: 'p', text: "Not on his father’s phone bill. It was his father’s name on the envelope, and his father’s check, and it seemed to him that a man should give his own ten dollars or none, and he did not have his own ten dollars on a telephone. He had a ten in his wallet. That was a different thing, and he would see about it." },
          { t: 'p', text: "He put the phone in his pocket. Lincoln went on eating his rice. There was one column on the board, and it was for one thing, and there was no column for anything else. Lincoln had ruled it that way with a yardstick on purpose." }
        ] }
    ] },
    { t: 'p', text: "The afternoon was a lecture in a room with three hundred seats and a problem set on depreciation that did not care what anybody had seen on a television. Every time he went past the lounge door the column was longer. At three it had a second gate. At four Tanner was standing in front of it with his own phone, reading the board, reading the phone, reading the board, like a man checking a winning ticket." },
    { t: 'card', kind: 'time', text: "5:30 PM" },
    { t: 'p', text: "At half past five Sully and Teo came out of their rooms in clean shirts and the same ties, having slept from seven until three like men dropped from a height, and went down the stairs and back up Jordan. Teo had the clipboard. Sully, at the stairwell door, turned and pointed at the lounge, at the board, at Wes, in that order, which was either a blessing or a set of instructions." },
    { t: 'p', text: "Somewhere up the same street a pledge class was sitting down to study hours. He knew that much and no more, which was the arrangement." },
    { t: 'p', text: "He had the evening. There was nothing in it. He stood in the hall a minute and tried that out, the way you try a door you have been told is open." },
    { t: 'set', fx: { log: "Sixteen. The whiteboard." } }
  ],
  next: 'four_minutes'
});
