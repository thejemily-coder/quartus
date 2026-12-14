// S6E01 two_hundred — "Two Hundred" — ★ standard. Group D. sc 7, cap 1,400, target 1,300.
// Tue Aug 31, 2010, about 3:30 PM. The Lambda Nu kitchen; the back steps. Sully's day 200 (197 Sat + 3).
// b1 two coffees in a carrier + a gas-station bag from Third Street: a White Sox refrigerator magnet, the cheapest one. Sully at the kitchen table, a K201 lab undone.
// b2 the magnet on the house fridge at Sully's eye level; unexplained. b3 ★ c4 s6e01c4_twohundred (number | proud | joke) -> s6e1Sully; s6Sully200. sully.bond +1 (guarded < 35).
// b4 Sully's one true thing: the hard days were Tuesdays at four with nothing on. b5 Caroline's text to Sully's flip phone, *200.* (contact C. WHITLOCK);
//    "She put a period on it."; he types *thanks desk*, deletes *desk*, sends *thank you.* (Sully knows the Desk joke per ledger; never says it to her phone).
// b6 Sully places himself Thursday: the patio, a Coke, all night (seam to the_table). b7 m6 s6e01m6_track (copy | when | late) on the back steps;
//    Piper's reply on every option: *Tuesday. Not this one. Rule three.* (Night 8 = Tue Sep 7, E2.) Rules not recited.
// NEVER: a meeting described; the count explained to a third party; Caroline's text longer than the number; Piper flirting; Hannah contacted.
// Flags: s6e1Sully, s6Sully200, s6e1Piper.
PART('two_hundred', {
  title: "Two Hundred",
  location: "Bloomington · the Lambda Nu kitchen and back steps",
  time: 'Tue Aug 31, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The gas station on Third Street had a rack of refrigerator magnets by the register, between the lighters and the beef jerky, for every team a person in southern Indiana might conceivably have been raised to love: the Colts, the Hoosiers, the Boilermakers for the lost, the Reds for the river towns, the Cubs for the unlucky. There was one White Sox magnet. It was at the back of the bottom row, behind a Cubs one, as if it had been put there by somebody making a point. It was a plastic disc with the old-English *Sox* on it in black and silver, and it cost a dollar and nine cents, and it was the cheapest thing on the rack. Wes bought it with two large coffees and did not get a receipt." },
    { t: 'p', text: "He came in the back of the house at half past three with the coffees in a cardboard carrier and the magnet in a paper bag. The kitchen was empty except for Sully, who was at the long table in Tack’s blue cap with his bad leg out straight along the bench and his laptop open on a K201 lab he was not doing. The screen showed a spreadsheet with nothing in it. Sully was looking at the spreadsheet the way you look at a dog that might bite." },
    { t: 'p', text: "“They want me to Excel a budget,” he said, without looking up. “For a fake lemonade stand. The lemonade stand has depreciation, Carmel. It’s a *stand.*”" },
    { t: 'p', text: "Wes put a coffee down by his elbow. Then he took the magnet out of the paper bag and went across the kitchen to the refrigerator, the big old double-doored one with the work chart on it and Teo’s inventory and a takeout menu for a Thai place that had closed in 2008, and he put the magnet on the left-hand door, at about the height of Sully’s eyes, sitting down." },
    { t: 'p', text: "He did not say what it was for. He came back and sat on the bench across the table, and took the lid off his own coffee." },
    { t: 'p', text: "Sully looked at the magnet for a long time. His ears had gone the color of his hair." },
    { t: 'choice', id: 's6e01c4_twohundred', style: 'dialogue', prompt: "Two coffees and a White Sox magnet. Day two hundred.", options: [
      { tag: 'The number', text: "“Two hundred.”",
        fx: { flag: { s6e1Sully: 'number', s6Sully200: true }, log: "Tue Aug 31. Sully's two hundredth day. Two coffees and a White Sox magnet on the fridge. I said the number." },
        blocks: [
          { t: 'p', text: "“Two hundred,” Wes said." },
          { t: 'p', text: "“Two hundred,” said Sully." },
          { t: 'p', text: "They drank the coffee. It was gas-station coffee and it was terrible and it was the right temperature, and neither of them said anything else for the length of most of a cup, which was exactly the length of time it ought to have taken." }
        ] },
      { tag: 'Proud', text: "“I’m proud of you. I’m saying it once.”",
        fx: { flag: { s6e1Sully: 'proud', s6Sully200: true }, log: "Tue Aug 31. Sully's two hundredth day. Two coffees and a White Sox magnet on the fridge. I told him I was proud of him, once." },
        blocks: [
          { t: 'p', text: "“I’m proud of you,” Wes said. “I’m saying it once.”" },
          { t: 'p', text: "Sully looked at the magnet instead of at him. He went on looking at it for long enough that it got hard to watch. Then he picked up the coffee." },
          { t: 'p', text: "“Once is the correct number, Carmel,” he said, to the refrigerator." }
        ] },
      { tag: 'Joke', text: "“Two hundred. They retire the number at two fifty. I checked.”",
        fx: { flag: { s6e1Sully: 'joke', s6Sully200: true }, log: "Tue Aug 31. Sully's two hundredth day. Two coffees and a White Sox magnet on the fridge. I told him they retire the number at two fifty." },
        blocks: [
          { t: 'p', text: "“Two hundred,” Wes said. “They retire the number at two fifty. I checked.”" },
          { t: 'p', text: "Sully laughed. It was the real one, the one that came up out of him before he could do anything about it and made him put a hand on the table. “Who’s *they.*”" },
          { t: 'p', text: "“Me. I’m they.”" },
          { t: 'p', text: "“Okay.” Sully wiped his eye with the heel of his hand and picked up the coffee. “Okay. Two fifty. I’ll want a banner.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'p', text: "After a while Sully closed the laptop on the lemonade stand." },
    { t: 'p', text: "“You know what it was?” he said. “The hard ones. Everybody thinks it’s the parties. Like I’m gonna walk into a basement and fall in a cup. It’s not the parties. At a party you’ve got something to do. You’ve got a Coke and a wall and you watch people be stupid, it’s a whole job.” He turned the coffee cup a quarter turn on the table. “It was Tuesdays. Four o’clock on a Tuesday, nothing on, class is over, nobody’s home, the light’s all flat. That’s when it gets you. Nothing’s wrong. That’s what’s wrong.”" },
    { t: 'p', text: "He held up the coffee, a little, in the flat light of four o’clock on a Tuesday, in an empty kitchen." },
    { t: 'p', text: "“Like this one,” he said, and drank, and that was the whole speech." },
    { t: 'p', text: "Wes did not say anything to that, because there was nothing to say to it that would not have been worse than nothing. He had had most of the numbers. He had had them at a quarter past five in the morning in a Carmel driveway, and on a slab in Noblesville with his gloves off, and through a bedroom wall last week, and on Saturday by hand, on a porch, from a man who had overslept and was sorry about it. He had had a hundred, which Sully had said were round. He had never had a Tuesday at four. Nobody had. That was the point of a Tuesday at four: there was no one in the kitchen. He drank his coffee, and looked at the magnet, which was crooked, and did not straighten it." },
    { t: 'p', text: "His phone buzzed on the table. It was the same flip phone he had had at Briscoe, the silver paint worn off the hinge, and he had to open it to read anything. He opened it. Wes could see the little screen from across the table, the way you can always see somebody else’s screen." },
    { t: 'phone', app: 'sms', owner: 'sully', thread: 'C. WHITLOCK', items: [
      { from: 'C. WHITLOCK', text: "200.", time: '3:41 PM' }
    ] },
    { t: 'p', text: "Sully read it. Then he read it again, as though there might be more of it lower down." },
    { t: 'p', text: "“She put a period on it,” he said." },
    { t: 'p', text: "He did not ask how she knew. Wes did not tell him. Sully began to type with his thumb on the number pad, three presses a letter, slowly, the tip of his tongue showing, and Wes watched it come up on the little screen letter by letter, *thanks desk*, and watched Sully look at it, and go back, and take out *desk*, one press at a time, and put *you.* in its place." },
    { t: 'phone', app: 'sms', owner: 'sully', thread: 'C. WHITLOCK', items: [
      { from: 'sully', text: "thank you.", time: '3:43 PM' }
    ] },
    { t: 'p', text: "“I’m not calling her that to her phone,” he said, and shut it. “That’s a porch word. That’s not a phone word.”" },
    { t: 'p', text: "He put the phone face down. Then, not looking up, in the same voice he had used for the lemonade stand:" },
    { t: 'p', text: "“Thursday there’s the thing. The function. Pi Thetas and those Beta O guys.” He turned the cup. “I’m gonna be on the patio. On the low wall. With a Coke. The whole night. And you’re not gonna make a thing of it.”" },
    { t: 'p', text: "“I won’t make a thing of it.”" },
    { t: 'p', text: "“You’re making a face.”" },
    { t: 'p', text: "“That’s my face.”" },
    { t: 'p', text: "“Yeah, well. Make a different one Thursday.” Sully opened the laptop again, and looked at the empty spreadsheet, and sighed, and began, finally, to Excel the stand." },
    { t: 'card', kind: 'time', text: "3:58 PM · the back steps" },
    { t: 'p', text: "Wes took the rest of his coffee out onto the back steps, where the alley was full of sun and somebody’s recycling, and sat. He took his phone out. There had been a text on it since Sunday afternoon that he had read on Sunday, and turned face down, and not answered. It had sat there under everything since like a stone in a shoe." },
    { t: 'p', text: "*Track’s open. I said so.* Sunday, 2:40 PM, the thread called *Doug.* Two days late was late. There was no version of it that was not late. He typed." },
    { t: 'choice', id: 's6e01m6_track', style: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', prompt: "*Track’s open. I said so.* Two days old.", time: '4:01 PM', options: [
      { tag: 'Copy', text: "*copy*", sms: "copy",
        fx: { flag: { s6e1Piper: 'copy' }, log: "Tue Aug 31. Answered Piper's Sunday text two days late: copy." } },
      { tag: 'When', text: "*say when*", sms: "say when",
        fx: { flag: { s6e1Piper: 'when' }, log: "Tue Aug 31. Answered Piper's Sunday text two days late: say when." } },
      { tag: 'Late', text: "*sorry. first week. say when*", sms: "sorry. first week. say when",
        fx: { flag: { s6e1Piper: 'late' }, log: "Tue Aug 31. Answered Piper's Sunday text two days late, with an apology: say when." } }
    ] },
    { t: 'p', text: "It came back inside a minute, as if she had been holding the phone." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Tuesday. Not this one. Rule three.", time: '4:02 PM' }
    ] },
    { t: 'p', text: "He read it, and knew which rule three was, because she had counted it off on her fingers on a Ferris wheel and again in his own room in a briefing voice, and he did not need it recited. It was her number. She kept the book on it. He put the phone in his pocket and sat in the sun with the coffee going cold, and inside, through the screen door, he could hear Sully swearing at depreciation, steadily, contentedly, like a man on day two hundred with something to do." }
  ],
  next: 'ninth_district'
})
