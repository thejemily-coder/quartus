// S5E06 three_at_once — "Three at Once" — TIER-1 (Wes/Caroline, by text and phone). Thu Aug 5, 2010.
// 3:35 PM EDT the site trailer: V Kagan confirmed 63-37. Her text CORRECTED per ruling 3 (fourth woman; three in her lifetime; three at once
//   from October). m10 s5e06m10_kagan (count | oath | desk) -> s5e6Kagan; her reply per option claims nothing unverified about the oath.
// 4:10 PM Dani's two-dime text. m11 s5e06m11_dime (pay | lolla | k) -> s5e6Dime. DEVIATION (ledger): Dani is on the register on Broadway in
//   Merrillville (219), not in Chicago; "MY city" is the Region's claim on Chicago, played as a joke. How she heard is not explained.
// 9:50 - 11:00 PM CALL #128 on the back step (#127, Tue Aug 3, recalled in one clause: the hat, "a concession"). No piece this Thursday;
//   she reads Pohl's email: the administration beat begins Mon Aug 30; budget meeting the 29th; "bring a pen that is not a prop."
// Logistics as the only safe language: Fri by car at two, "accompanied" (Reid; she says "Mr. Halloran" once); Sat the 10:40, alone;
//   Sun by train. Reid's member-guest Sat and Sun at his father's club (unnamed). He writes none of it down and has it by heart.
// E5 READ (P8): s5e5Leave (window | door | list; REAL = door: he held it a second longer; she: "You have been practicing that," and he
//   had not) -> ONE if-chain, her one line on the eve; all three written.
// "Kincaid. Friday you will see me being somebody. I should like you to know that I know." / "I know who's who." / "Yes. That is rather
//   the difficulty." (Its only use: brother_k's sandal beat was changed per round 2 Q1 to "I hate this. That is all. I wished it said." / "It's said.")
// NEVER: the promise; a question from him; "accompanied / not" verbatim. Her "Wes": 0. fx: calls.count +2 (#127, #128 -> 128).
// Flags: s5e6Kagan, s5e6Dime.
PART('three_at_once', {
  title: "Three at Once",
  location: "Noblesville · the site trailer; then Carmel, the back step",
  time: 'Thu Aug 5, 2010 · 3:35 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The trailer had a radio on the file cabinet that Walt kept on the farm report for the weather, and at half past three it gave up the weather for Washington. Sixty-three to thirty-seven. Walt turned it down a notch, which was his only known political act, and went back to the drawings. Wes was in the doorway with a water jug on his shoulder. The phone went in his back pocket before the radio had finished the sentence." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Four women have now sat on that court. Three of them in my lifetime. As of October, three at once.", time: 'Thu 3:35 PM' }
    ] },
    { t: 'p', text: "He read it with the jug still on his shoulder. She had done the arithmetic before the gavel and had been waiting with it, the way she waited at a curb with the light already counted." },
    { t: 'choice', id: 's5e06m10_kagan', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', prompt: "*Her Kagan text.*", time: 'Thu 3:41 PM', options: [
      { tag: 'Count', text: "Count the states.", sms: "and none from indiana", time: 'Thu 3:41 PM',
        fx: { flag: { s5e6Kagan: 'count' }, log: "Thu Aug 5. Kagan was confirmed. I told Caroline none of the four were from Indiana." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Nor from Illinois. We are both waiting. The desk notes that you checked before you sent that.", time: 'Thu 3:44 PM' }
          ] }
        ] },
      { tag: 'Detail', text: "Ask about the ceremony.", sms: "who holds the bible", time: 'Thu 3:41 PM',
        fx: { flag: { s5e6Kagan: 'oath' }, log: "Thu Aug 5. Kagan was confirmed. I asked Caroline who holds the Bible." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk does not know and will not guess. It is told there will be an oath on Saturday. It will report the hands when it has seen them.", time: 'Thu 3:45 PM' }
          ] }
        ] },
      { tag: 'Plain', text: "Hand it back to her.", sms: "the correspondent has no notes", time: 'Thu 3:41 PM',
        fx: { flag: { s5e6Kagan: 'desk' }, log: "Thu Aug 5. Kagan was confirmed. I told Caroline the correspondent had no notes." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Then it goes to print as written. Thank you. It so rarely does.", time: 'Thu 3:43 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "At ten past four, with the last of the forms stripped and stacked, the phone went again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "ur coming to MY city and not eating at my restaurant. thats 2 dimes", time: 'Thu 4:10 PM' }
    ] },
    { t: 'p', text: "Dani was on the register on Broadway in Merrillville, forty minutes from Grant Park on a good day, and she had never in her life conceded that it was not Chicago. How she knew he was going he did not ask. The Region was one long kitchen, and somebody in it always had the news before you did." },
    { t: 'choice', id: 's5e06m11_dime', style: 'phone', app: 'sms', thread: 'Dani (5)', prompt: "*Two dimes.*", time: 'Thu 4:14 PM', options: [
      { tag: 'Pay', text: "Run a tab.", sms: "put it on my tab. sunday if i can", time: 'Thu 4:14 PM',
        fx: { flag: { s5e6Dime: 'pay' }, log: "Thu Aug 5. Dani charged me two dimes for skipping her restaurant. I put it on my tab and said Sunday if I could." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "u dont have a tab. u have a debt. sunday we close at 9. ronnie says he wont wait and he will", time: 'Thu 4:16 PM' }
          ] }
        ] },
      { tag: 'Joke', text: "Send a cannoli by pigeon.", sms: "im in a park for 3 days. send a cannoli by pigeon", time: 'Thu 4:14 PM',
        fx: { flag: { s5e6Dime: 'lolla' }, log: "Thu Aug 5. Dani charged me two dimes for skipping her restaurant. I asked for a cannoli by pigeon." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "pigeons in gary would eat the cannoli and then the pigeon. thats 3 dimes", time: 'Thu 4:17 PM' }
          ] }
        ] },
      { tag: 'Short', text: "Pay in kind.", sms: "k.", time: 'Thu 4:14 PM',
        fx: { flag: { s5e6Dime: 'k' }, log: "Thu Aug 5. Dani charged me two dimes for skipping her restaurant. I sent k." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "k is a dime. ur at 3", time: 'Thu 4:15 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "9:50 PM · the back step" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 2 } } },
    { t: 'p', text: "On Tuesday she had bought a hat, and had described it to him at some length, and had concluded that it was “a concession.” She had not said to what. Tonight there was no piece; the Weekly had run somebody’s review of a taqueria, and she had read the review aloud to him in a voice of great forbearance and then stopped, because that was not the ritual and she would not cheapen it." },
    { t: 'p', text: "“I have something else,” she said. “Pohl has written. Not one word, this time. Three sentences. I am going to read them to you exactly, because I want a witness.”" },
    { t: 'p', text: "He heard the paper come up off a desk." },
    { t: 'p', text: "“*Administration beat begins Monday, August 30. Budget meeting Sunday the 29th, seven o’clock. Bring a pen that is not a prop.*” A pause. “No greeting. No signature. In Pohl that is a letter of welcome. I have read it eleven times and I am going to read it again when we have finished.”" },
    { t: 'p', text: "“You’ve got a beat.”" },
    { t: 'p', text: "“I have a beat. It will be meetings, and the minutes of meetings, and men in good suits explaining to a nineteen-year-old that a matter is not yet before the board.” She sounded as happy as he had ever heard her. “I own a great many pens. I am going to have to decide which of them is not a prop.”" },
    { t: 'p', text: "Then the weekend, and that was harder, so she did it the way she did hard things, as a timetable." },
    { t: 'p', text: "“Friday I arrive at two, by car. Mr. Halloran’s. I am accompanied.” She said it in the same voice as Pohl. “Saturday he has a member-guest at his father’s club, both days. Saturday I come down by train, alone, the ten-forty. Sunday by train. I shall be on whatever train Kasia is on going home, and she has promised to sit on me if I miss it.”" },
    { t: 'p', text: "He did not write any of it down. He did not need to. He had it by heart before she reached the word *Sunday,* the way he had once had a pitcher’s sequence by heart after one inning, and he knew he would have it in a month. Friday, two, by car. Saturday, the ten-forty. Sunday, the train." },
    { t: 'p', text: "There was a place in all of it where a question would have gone. It was right after *accompanied.* He could feel the shape of it in his mouth, the way you can feel a step in the dark before your foot finds it. He did not put his foot down. He had told her by a candle when he would ask, and where, and a back step in Carmel was neither. He looked at the dark yard and said, “Okay,” and she heard everything that was not in it, and let him have that." },
    // E5 READ (P8): s5e5Leave (how he left her at the curb, Jul 25). Her one line on the eve; all three options written.
    { t: 'if', cond: "f.s5e5Leave === 'door'", then: [
      { t: 'p', text: "“On the twenty-fifth,” she said, “you held a car door a second longer than a door requires. I said you had been practicing. I have since concluded that you had not, which is worse. I have allowed for it in the schedule.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Leave === 'list'", then: [
        { t: 'p', text: "“You asked me on a curb what it was filed under,” she said. “It has been filed. That is still all.”" }
      ], else: [
        { t: 'p', text: "“Friday,” she said, and then nothing, for about the length of a breath, the length she had once kept her hand flat on his chest through a car window, on a curb, in borrowed yellow boots." }
      ] }
    ] },
    { t: 'p', text: "“Kincaid,” said Caroline. “Friday you will see me being somebody. I should like you to know that I know.”" },
    { t: 'p', text: "“I know who’s who.”" },
    { t: 'p', text: "“Yes,” she said. “That is rather the difficulty.”" },
    { t: 'p', text: "Neither of them said anything for a while. It was not an uncomfortable silence. It had a good deal in it, and both of them were careful not to drop any." },
    { t: 'p', text: "They went on until eleven, about nothing: whether Teddy would allow the archive to accept a lap chart from a non-member; whether a festival was obliged to have a bathroom per thousand persons or merely a hope. She had read a map of the park. She had opinions about the north end." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" }
  ],
  next: 'ready_to_start'
});
