// S3E01 floor_drive — FLOOR road only (immyS3:0). Minor: e1m14_shoebox (inline). Flag: shoeBox (no collision through S2E08).
// lincoln.bond: the beat sheet awards +1 here only if wells_three did not; e1m8_invoice awards +1 on every option, so nothing here.
// No music cue. No casualty figure. Sully's toast is the number only. Juice is allowed, not redeemed. Immy's reply stands as the last word of her thread tonight.
// Caps per season3_bible §5: no meter moves in this scene.
PART('floor_drive', {
  title: "Twenty-Three",
  location: "Briscoe Quad · the 4 North lounge",
  time: 'Wed Jan 13, 2010 · 8:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He put the phone in his pocket with her capitals still on it and walked forty feet, and was counted." },
    { t: 'p', text: "The lounge had eleven people in it and the energy of thirty. Somebody had dragged the couch round to face the whiteboard instead of the television, so that the room looked like a congregation that had changed religions. Lincoln stood at the board in his necktie with the sleeves rolled to the elbow and the marker uncapped, and the cap in his teeth, and he turned when the door opened the way a man turns on a trading floor when a phone rings that might be the one." },
    { t: 'p', text: "“Kincaid. Twenty-three is Kincaid if he gave.”" },
    { t: 'if', cond: "f.haitiText === 'gave'", then: [
      { t: 'p', text: "“I gave at noon. You made the stroke. You thanked the board.”" },
      { t: 'p', text: "Lincoln took the cap out of his teeth. He found the fifteenth stroke, the long one, with the end of the marker, and nodded at it as at an old acquaintance. “Then you are twenty-three in spirit,” he said, “and may hold the marker.”" }
    ], else: [
      { t: 'p', text: "“Not on the phone,” Wes said. “It’s my dad’s bill.”" },
      { t: 'p', text: "Lincoln took the cap out of his teeth and considered this for exactly as long as it took to say. “Then you are not twenty-three,” he said, “and may hold the marker. The marker is not a donation. The marker is a job.”" }
    ] },
    { t: 'p', text: "He held out the marker. Wes took it. It was black, chisel tip, warm from Lincoln’s hand, and for the rest of the night it was the most important object on the fourth floor." },
    { t: 'p', text: "Lincoln did not need it. Lincoln had the room. He worked it from the front with his hands, like a man calling bids. Somebody would hold up a phone with the confirmation on it and Lincoln would point at them with two fingers and say “Show me the YES,” and walk over and read it, and say “Confirmed. Room?” and the room number would be called out, and Lincoln would turn to Wes and say “Stroke,” and Wes would make one. By nine he had found that there was a right way to make a stroke and that Lincoln had opinions about it." },
    { t: 'p', text: "“Vertical, Kincaid. That one is leaning. It looks like it wants to leave.”" },
    { t: 'p', text: "“It’s a line.”" },
    { t: 'p', text: "“It is a ten-dollar line. Respect it.”" },
    { t: 'p', text: "Twenty-four was somebody’s cousin from Purdue, who had come for the Xbox and been made to give on his way in. Twenty-five and twenty-six were the Jimmy Buffett door at the far end of the hall, who gave together, by arrangement, like men synchronizing watches. Twenty-seven was Naveen. Naveen gave in the voice he would have used to report a fire, and sat back down with the MacBook open, and typed, and deleted, and typed." },
    { t: 'p', text: "At nine the door opened and Kristen from five came in with two girls from her floor, all three in sweatpants and slippers, to see what the noise was. They stood in the doorway for a while with their arms folded, being from five. Then one of them gave. Then they sat on the arm of the couch. Then they stayed." },
    { t: 'p', text: "“Five’s got eleven,” Kristen said. “Just so you know.”" },
    { t: 'p', text: "Lincoln did not turn round. “Five,” he said, “has a lounge?”" },
    { t: 'p', text: "Isaiah gave from his bunk. He had gone to bed at nine because he got up at five, but he gave, and texted Lincoln to say so, and Lincoln read it out from his Razr at arm’s length, like a telegram from the front." },
    { t: 'p', text: "“Booker, I. Four N twelve. Confirmed. He states that he is asleep and requests that we keep it down.”" },
    { t: 'p', text: "Nobody kept it down. Wes made the stroke for his roommate, very straight." },
    { t: 'p', text: "Juice was on the floor in the corner by the radiator, on a folded towel, with a shoebox between his knees." },
    { t: 'p', text: "It was a Nike box, orange, with the lid on. He had cut a slot in the lid with something sharp, very clean, an inch and a half long and exactly in the middle, and he had a roll of ones in his left hand with a rubber band round it. Every time Wes made a stroke on the board, Juice peeled a dollar off the roll, folded it once lengthwise, and fed it through the slot, and then wrote the running total on the lid with a ballpoint, in a hand as neat as a pharmacist’s. He was matching. He had not announced it. He had come in at eight and caught up on the first nineteen strokes, and nobody had asked him about the box." },
    { t: 'p', text: "A little after a quarter past nine Wes went over with a stroke still drying on the board, and stood by the radiator while Juice did the dollar." },
    { t: 'choice', id: 'e1m14_shoebox', style: 'action', prompt: "*A roll of ones, getting thinner.*", options: [
      { tag: 'Ask', text: "Ask where the roll came from.",
        fx: { stat: { 'wes.asks': 1 }, flag: { shoeBox: 'asked' }, log: "Asked Juice where the money came from." },
        blocks: [
          { t: 'p', text: "“Where’s the roll from?”" },
          { t: 'p', text: "Juice did not look up. He finished folding the dollar, and fed it in, and wrote *31* on the lid, and only then looked at the roll in his hand as though it had been asked the question and not him." },
          { t: 'p', text: "“From before,” he said. His voice was perfectly level. “It’s the last of from before. I’d rather it went there.”" },
          { t: 'p', text: "Nobody else asked. Sully, on the couch, had heard it. He looked at the floor between his shoes for a while, and then he did not, and lifted his head and watched the board like everybody else." }
        ] },
      { tag: 'Give', text: "Put a ten through the slot and say nothing.",
        fx: { flag: { shoeBox: 'gave' }, log: "Put a ten in Juice’s shoe box." },
        blocks: [
          { t: 'p', text: "He took the ten out of his wallet and folded it lengthwise, the way Juice folded them, and put it through the slot. It went in with a small papery sound and landed on the others." },
          { t: 'p', text: "Juice looked at the slot. Then he turned the lid a little toward the light and wrote, in ballpoint, in the corner away from the running total, *KINCAID 10.* It was the only name on the lid. He did not say anything about it, and he did not write anything after it." }
        ] },
      { tag: 'Quiet', text: "Hold the lid while he counts.",
        fx: { flag: { shoeBox: 'held' }, log: "Held the lid while Juice counted." },
        blocks: [
          { t: 'p', text: "The lid kept riding up off the box every time a dollar went in. Wes crouched and held it down flat with two fingers at the corners, the way you hold a page for somebody copying from it." },
          { t: 'p', text: "Juice fed the dollar through. Wrote the number. Fed the next one when it came." },
          { t: 'p', text: "“Appreciate it,” Juice said." },
          { t: 'p', text: "It was the longest sentence he had said to Wes since November." }
        ] }
    ] },
    { t: 'p', text: "Sully had come back from up the street at nine with his tie in his pocket. Teo had gone straight to bed with the clipboard. Sully had not. He had sat on the couch with his knee going, gray and happy, holding a can of Vernors in both hands as if it were something to keep warm by, and at half past nine, between strokes, he got up and stepped onto the ottoman." },
    { t: 'p', text: "The ottoman was vinyl and had a split in it, and it was not built for this, and it took him with a sound. He put out one arm for balance. The room turned round." },
    { t: 'p', text: "“Okay,” Sully said. “I got a toast, and it’s one word.”" },
    { t: 'p', text: "Somebody at the back said “Speech,” and somebody else told him to shut up, and he did." },
    { t: 'p', text: "Sully took his phone out of his back pocket. He opened it and thumbed back through it, frowning, the way you look for a thing you know you put somewhere, and found it. He held it up at reading distance. He read his own text of that morning off the screen, out loud, to the room." },
    { t: 'p', text: "“Sixteen.”" },
    { t: 'p', text: "The floor did not all know what it meant. Enough of it did. Tanner did. Lincoln did, and stood very still at the board with his hands at his sides." },
    { t: 'p', text: "The cans went up. They went up raggedly, Coke and Mountain Dew and a Dr Pepper and Kristen’s bottle of water, and a mug of something of Naveen’s, and nobody said anything after it, because he had said it already." },
    { t: 'p', text: "In the corner by the radiator Juice’s can went up, too. He held it up for exactly as long as everyone else held theirs. Then he put it down by the shoebox and did the next dollar." },
    { t: 'p', text: "Sully drank and stepped down off the ottoman fast, too fast, and sat on the couch with his elbows on his knees, and looked at the board for a while as though it were very interesting. Wes made the next stroke. Somebody started telling a story about a dog." },
    { t: 'p', text: "At twenty to ten Naveen stopped deleting." },
    { t: 'p', text: "He did not announce it either. He turned the MacBook round on his knees so that the couch could see the screen, which for Naveen was a press conference. It was the floor’s group, the wall nobody had written on since the eighth. He had been holding a story since the fall, one source and a door, and he had told anybody who asked that he did not publish on one. Tonight he had two." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'post', from: 'naveen', to: '4N: A HOLDING COMPANY', text: "4 North: 31 texts, 1 shoe box. Two sources.", time: 'Wed at 9:41pm' }
    ] },
    { t: 'p', text: "“Who’s the two sources?” Tanner said." },
    { t: 'p', text: "“The board,” Naveen said, “and Lincoln.”" },
    { t: 'p', text: "“The board *is* Lincoln.”" },
    { t: 'p', text: "“The board is a document. Lincoln is a witness.” He shut the lid on it, gently. “I’m growing as a person.”" },
    { t: 'p', text: "Just before ten a girl from the second floor came up the stairs with a sheet of printer paper she had been asked to carry, and gave it to Lincoln as though it were a summons. It was from the front desk. It had been done in marker, in capitals, and the capitals were Trevor’s; anybody who had ever asked where the elevator was could have told you so from across a room." },
    { t: 'p', text: "**FRONT DESK GAVE. GOOD JOB 4 NORTH. KEEP GOING!! — TREVOR (DESK CLERCK)**" },
    { t: 'p', text: "Lincoln read it twice. He looked at the marker in Wes’s hand. Wes looked at the marker in Wes’s hand." },
    { t: 'p', text: "“Leave it,” Naveen said, from the couch." },
    { t: 'p', text: "“I was going to leave it,” Lincoln said, with dignity, and he taped it up beside the column with four pieces of Scotch tape, one at each corner, absolutely level, CLERCK and all, and it stayed there the rest of the night with the whole floor’s gratitude on it, spelled the way Trevor spelled it." },
    { t: 'card', kind: 'time', text: "11:15 PM" },
    { t: 'p', text: "By eleven it had thinned to the people who lived there, and then to Lincoln and Wes and the board. Lincoln wanted it recounted. He said a record that has not been audited is a rumor with handwriting." },
    { t: 'p', text: "So they counted it twice, separately, Lincoln with his lips moving and Wes with his finger in the air, and got the same number twice, which pleased Lincoln more than the number did. Then Lincoln wiped the column with the spray and the cloth and wrote it out again clean, in gates of five, every stroke vertical, and stood back." },
    { t: 'p', text: "Forty-one." },
    { t: 'p', text: "Juice had left the box on the ledge under the board with the lid taped down and *$53* on top in ballpoint, and under that, smaller, *count it if you want.* Lincoln counted it. It was fifty-three." },
    { t: 'if', cond: "f.shoeBox === 'gave'", then: [
      { t: 'p', text: "Forty-one of Juice’s, folded lengthwise. One ten with a name on the lid above it. Two singles from five, in Kristen’s handwriting on a Post-it: *5 NORTH (IN SOLIDARITY).*" }
    ], else: [
      { t: 'p', text: "Forty-one of Juice’s, folded lengthwise. Twelve more in odd bills, from people who would rather give a ten in their hand than on a bill that went to their mothers, and two singles from five with a Post-it in Kristen’s handwriting: *5 NORTH (IN SOLIDARITY).*" }
    ] },
    { t: 'p', text: "Lincoln wrote it on the board, under the column, in smaller capitals: **+ $53 CASH (SHOE BOX).** He had a plan for it involving a bank and a cashier’s check, and it was a good plan." },
    { t: 'p', text: "Wes took a picture of the board with his phone. It came out a little crooked, with the glare of the overhead light in one corner, and every stroke straight." },
    { t: 'p', text: "He sent it home." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "[photo] 4 north tonight. lincoln ran it.", time: 'Wed 11:41 PM' }
    ] },
    { t: 'p', text: "He was in the bunk with the light off when it buzzed." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Forty-two. I have asked your father to be forty-three and he says Hm, which is yes. Love, Mom", time: 'Wed 11:48 PM' }
    ] },
    { t: 'p', text: "He read it on his back in the dark, and laughed once through his nose, quietly, for Isaiah’s sake. Below him Isaiah breathed, slow and even and all the way down." },
    { t: 'p', text: "He had spent his Wednesday. It had been his to spend, and he had spent it in a room with a whiteboard, and there was nothing in it he would need to explain to anybody in the morning. He put the phone on the ledge face down and was asleep before he had decided to be." },
    { t: 'set', fx: { log: "Wednesday on the floor. Sixteen." } }
  ],
  next: 'lowell_form'
});
