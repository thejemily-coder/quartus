// S3E03 front_door — "A fire dor". Floor/house group (Opus). No meter moves. frontDoor is already true (dock_minute); backWay is closed.
// Flag: stmtKelsey ('call' canon expectation | 'text' | 'wells'). Options untagged and unhinted; option text gives the how only.
// On 'text' the message is typed and NOT sent (it goes at 11:58, statement_call). The Statement's wording is group A's: not quoted here.
// Sign spelled BACK DOOR IS A FIRE DOR. Kristen's line is the E1 line word for word. IU 67, Penn State 61, away; no names.
// Hannah: "1. one what." / "door." / "saturday better be good." No weather. Lincoln goes ahead to Wells (wells_two has him seated).
PART('front_door', {
  title: "A Fire Dor",
  location: "Briscoe Quad · 4 North and the lobby",
  time: 'Thu Jan 21, 2010 · 7:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He sat on the end of his bed in yesterday’s shorts with his coat still on. Isaiah’s bed was empty and made, the blanket folded square at the foot like a flag that had been handed to somebody." },
    { t: 'if', cond: "f.isaiahDiscuss === 'ask'", then: [
      { t: 'p', text: "*Thursday’s a good day for a front door.* Isaiah walked past that dock at seven every morning. He had known who would be opening today, and said so the only way he said anything, and left the rest to Wes." }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "1. one what.", time: 'Thu 7:31 AM' }
    ] },
    { t: 'p', text: "He sent the truest thing he had." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "door.", time: 'Thu 7:33 AM' },
      { from: 'hannah', text: "saturday better be good.", time: 'Thu 7:34 AM' }
    ] },
    { t: 'card', kind: 'time', text: "12:05 PM" },
    { t: 'p', text: "The mailroom was at the back of the ground floor, on the corridor that ran on past it to the dock. He went down it for his mail, which was a pizza flyer, and at the end of the corridor, on the inside of the steel door, there was a sign. Printer paper, marker, laminated against the world with three strips of brown packing tape. The capitals were Trevor’s." },
    { t: 'p', text: "**BACK DOOR IS A FIRE DOR**" },
    { t: 'p', text: "Trevor had done it for his own reasons. Somebody had propped the door with a recycling bin at three in the morning on Tuesday, on Trevor’s shift, and the alarm had gone, and Trevor had spent forty minutes of his crossword with a man from facilities. It was not about anybody in particular." },
    { t: 'p', text: "Wes read it twice. Nobody fixed the spelling. Nobody would, all year." },
    { t: 'card', kind: 'time', text: "4:02 PM" },
    { t: 'p', text: "He came in from Ballantine by the front doors, the second time that day. The lobby was full of the hour: a line for packages, a boy asleep under the bulletin board, the slow clock. A sophomore he did not know had the stool." },
    { t: 'p', text: "Kristen was crossing from the laundry room with a basket on her hip. She passed him at the mailboxes and did not slow." },
    { t: 'p', text: "“Front’s open, you know.”" },
    { t: 'p', text: "It was word for word what she had said a week ago, on the dock, with a recycling bin on her knee. Then it had been a fact about a door. It was not a fact about a door now. He did not know exactly what it was instead, only that it came from the girl across the hall from Dani, carrying her own laundry, and that it was not unkind." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "She went on up the stairs. She had not needed to look at him the first time either." },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "Sully had told 4 North about the eleven serves, at dinner and in the bathroom and once to a boy from three who had only come up for a plunger, and by the time Wes got to the lounge it was nineteen." },
    { t: 'p', text: "“Nineteen straight,” Sully was saying, from the ottoman. “Underhand. Like she was feeding ducks.”" },
    { t: 'p', text: "“It was eleven.”" },
    { t: 'p', text: "“It felt like nineteen.”" },
    { t: 'p', text: "Tanner did not turn round from the set. “Is she single? The nursing one.”" },
    { t: 'p', text: "“She’d serve you into the track,” Sully said. Then, loyally, pointing his can at Wes’s forehead so the lounge could see the mark under the hair: “Look at that. That’s a good bruise. It’s got a seam in it.”" },
    { t: 'p', text: "It did. It ran across the middle in a faint curve like a parenthesis. Teo, at the vending machine, logged it." },
    { t: 'card', kind: 'time', text: "7:00 PM" },
    { t: 'p', text: "At seven Tanner gave up the set without being asked, because it was the Hoosiers at Penn State, and on 4 North that was older law than any of them. The lounge filled from the hall the way it did for games." },
    { t: 'p', text: "He watched the first half from the arm of the couch: back and forth, never far either way, a road game in a loud building. At the half he went down the hall to change his shirt and find his coat, and the second half came to him through the wall, a long groan, a longer cheer. It would finish sixty-seven to sixty-one, their first win on the road in a long while, and he would have the result the way you have things on a floor: one shout through the wall with a door slamming in it." },
    { t: 'card', kind: 'time', text: "8:35 PM" },
    { t: 'p', text: "Coat on. Lincoln had gone ahead at eight with his thermos to hold the table. The walk to Wells was twenty minutes at the pace he had been walking all week." },
    { t: 'p', text: "He had had a sentence since about four o’clock. It had come to him at the mailboxes while Kristen went up the stairs, and he had carried it since like a stone in a pocket that you keep touching to see if it is there. It was in her grammar. It had the word *Statement* at the front of it. It was true in every part." },
    { t: 'p', text: "She would telephone after curfew. He had his thumb on the phone in his coat and the sentence in his mouth, and three ways of getting it from one to the other." },
    { t: 'choice', id: 'e3c10_filing', style: 'action', prompt: "*The sentence is ready. The question is how it travels.*", options: [
      { text: "By telephone, when she calls.",
        fx: { flag: { stmtKelsey: 'call' }, log: "In by the front. Twice." },
        blocks: [
          { t: 'p', text: "He left the phone where it was. She would call, and it would keep until she did. It was the sort of thing that ought to be said out loud, in the hours that were theirs." },
          { t: 'p', text: "He went down the front stairs and out by the front doors, and did not think about the other door at all." }
        ] },
      { text: "By text, now, before you sit down across from her.",
        fx: { flag: { stmtKelsey: 'text' }, log: "In by the front. Twice." },
        blocks: [
          { t: 'p', text: "He took the phone out on the landing and typed it, one message, and read it back. It was right to the comma. He held his thumb over the button." },
          { t: 'p', text: "Then he did not press it. She would read it at a library table with Lincoln across from her and a pad headed with a number, and that was not where she read things. He put the phone back in his coat with the sentence in it, typed and unsent, and went down the front stairs." }
        ] },
      { text: "Across the table tonight, out loud.",
        fx: { flag: { stmtKelsey: 'wells' }, log: "In by the front. Twice." },
        blocks: [
          { t: 'p', text: "He took his hand off the phone. He would be across a table from her inside half an hour, and he had told people things to their faces all week. He could tell one more." },
          { t: 'p', text: "He went down the front stairs with it in his mouth like a coin under the tongue, and out by the front doors." }
        ] }
    ] }
  ],
  next: 'wells_two'
});
