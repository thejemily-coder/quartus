// S3E05 franklin_cole — "Twice". Group E (Opus). heat 0.
// Canon coleAskWhere 'gym', coleSaid 'twice': Cole crosses the street and says one word. e5m8_twice: coleTwice ('said'|'nod').
// case.owen +1 (clamp 20) -> 15; cole.thaw +1 (clamp 20; stop 9) -> 9. Cole says ONE word, does not thank Wes,
// walks north, not toward Jordan. No procedure named. Julie's LeSabre half a block down; that evening her text: "Two." (unsigned).
// Cole is "Mahler" (canon; the sheet's "Brennan" is a slip).
PART('franklin_cole', {
  title: "Twice",
  location: "Across the street from Franklin Hall",
  time: 'Thu Feb 4, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Across the street, as told. Not on the steps." },
    { t: 'p', text: "There was a bench by the bus stop with a plaque on it for somebody’s grandmother, and he sat on the end of it with his hands in his coat. Half a block down sat a LeSabre with its engine off and nobody visible in it. He did not look at it twice. Julie Renner had said *Thursday’s the other one,* and Julie Renner did not say a thing like that and then go home to Batesville." },
    { t: 'p', text: "Cole Mahler came along the far walk at half past three." },
    { t: 'p', text: "He was in the Zeta jacket, hunter green, the letters on the chest, unzipped, as if zipping it would have been a decision. He did not look across the street. He went up the steps two at a time, the way a lacrosse player goes up anything, and at the top he stopped with his hand on the door for about as long as Owen had stopped on his way out, and then he went in." },
    { t: 'p', text: "Wes sat. A bus opened its doors at him and he shook his head and it went. Forty minutes is a long time to watch a door, so he did not watch it. He watched a sparrow working through the salt by the curb with great seriousness, one grain at a time." },
    { t: 'card', kind: 'time', text: "4:10 PM" },
    { t: 'p', text: "Cole came out." },
    { t: 'p', text: "He stood on the top step. He stood there long enough for two cars to pass between them, looking out at nothing in particular, the way you look at a field after a game. Then he saw the bench. Wes watched him see it." },
    { t: 'p', text: "There was no reason for what he did next. Nobody had asked him to. It was not on anybody’s list. He came down the steps and he crossed the street, not at the corner, straight across, between a parked van and a hatchback, and he stopped on the near walk six feet from the end of the bench." },
    { t: 'p', text: "Wes stood up. That was how it was done between them now. Both of them standing." },
    { t: 'p', text: "Cole looked like a man who has just put down something heavy and does not yet trust his arms. They hung. His face had nothing on it that wanted to be read. He had his brother’s shoulders and his own eyes, and the eyes were on Wes, and stayed there." },
    { t: 'p', text: "“Twice.”" },
    { t: 'p', text: "That was all. One word, in the voice of a man giving his weight to a doctor. On the night of the eighth of October he had said *call,* twice, in a basement where it had not counted. At the gym he had told Wes so." },
    { t: 'choice', id: 'e5m8_twice', style: 'dialogue', prompt: "*Six feet. One word. It is his to say and yours to receive.*", options: [
      { tag: 'Plain', text: "“Twice.”",
        fx: { flag: { coleTwice: 'said' } },
        blocks: [
          { t: 'p', text: "“Twice,” Wes said." },
          { t: 'p', text: "He said it the same way, a figure read back. Cole heard it come back to him correct, and something in his shoulders let go by about an inch." }
        ] },
      { tag: 'Quiet', text: "A nod.",
        fx: { flag: { coleTwice: 'nod' } },
        blocks: [
          { t: 'p', text: "Wes nodded. Once, down and up, the nod you give a man who has told you the count is full. It was not agreement. It was receipt." },
          { t: 'p', text: "Cole took it. Something in his shoulders let go by about an inch." }
        ] }
    ] },
    { t: 'p', text: "Cole nodded, once." },
    { t: 'p', text: "He did not say thank you, and neither did Wes. That had been settled between the dumbbells. He put his hands in the pockets of the open jacket and walked north at an ordinary pace. Not east. Not toward Jordan Avenue and the house with his name on a board in it. Wes watched him go two blocks and turn a corner." },
    { t: 'if', cond: "(s['case.owen'] || 0) < 20", then: [
      { t: 'set', fx: { stat: { 'case.owen': 1 } } }
    ] },
    { t: 'if', cond: "(s['cole.thaw'] || 0) < 9", then: [
      { t: 'set', fx: { stat: { 'cole.thaw': 1 } } }
    ] },
    { t: 'p', text: "A minute later the LeSabre started, and pulled out from the curb, and went by the bench at the speed limit exactly. There was a shape at the wheel. It did not wave. He had not expected it to." },
    { t: 'card', kind: 'time', text: "6:04 PM" },
    { t: 'p', text: "It came while he was walking to the Hall in the dark with the floor." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Julie Renner', items: [
      { from: 'Julie Renner', text: "Two.", time: 'Thu 6:04 PM' }
    ] },
    { t: 'p', text: "Nothing else. For the first time since an ICU, she had not signed it." },
    { t: 'set', fx: { log: "Thu Feb 4. Cole crossed the street. ‘Twice.’" } }
  ],
  next: 'purdue_hall'
});
