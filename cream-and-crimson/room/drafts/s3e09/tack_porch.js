// S3E09 tack_porch — "Swing". Group C (Opus; tier-1 care). heat 0. No meter moves.
// Tue Feb 23, 7:50 – 8:10 AM. Jordan Avenue, then the Lambda Nu porch; the kitchen.
// Top: Hannah's 10:40 PM reply to numFeb22, read on Jordan Avenue (verbatim per road). On '28', one line of how Carmel knows (Teddy told
// Luis; Luis is Hannah's brother and Teddy's teammate per SERIES_CANON).
// Tack on the rail, seeds and coffee; Wes has a key and uses the porch because Tack is on it. e9c2_tack (strickToTack tack|colin|kept).
// TELL TACK: four sentences; Tack looks at the watch first (watchRitual 'tack'), then at Zeta's porch, empty; the line VERBATIM.
// COLIN: "Thank you. That's mine to know, not yours to carry," date on the back of his hand; Tack's line anyway, to his coffee.
// KEEP: Sully's number. DEVIATION: the sheet's "Fifteen" is wrong on the canon count (Sat Feb 13 = one; Sat Feb 20 = "Eight." on the
// page), so Tue Feb 23 is "Eleven." One sentence of interior: he will not put Kelsey's name on this porch.
// 8:06 AM Reid (bare number thread, as in S1-S3; reidPin 'brother' -> "Brother K."): e9m4_reid (reidSmall sweet|small|none).
// THE MIRROR: the narration does not set Tack and Reid side by side; Reid's text lands indoors over eggs; no knot, no comment.
// Nothing in Tack's line refers to the desk. No plan, no revenge, no "next time". Zeta's porch is empty.
PART('tack_porch', {
  title: "Swing",
  location: "Jordan Avenue · the Lambda Nu porch",
  time: 'Tue Feb 23, 2010 · 7:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had turned the phone face down on Kelsey’s desk at nine last night, and turned it over once at half past twelve for one call, and looked at nothing else on it. On Jordan Avenue, walking north with the sun not quite up behind the houses, he read what had come at twenty to eleven." },
    { t: 'if', cond: "f.numFeb22 === '28'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "28. that's sunday. you're taking her home. good.", time: 'Mon 10:40 PM' }
      ] },
      { t: 'p', text: "He had not told her. Teddy had been counting down to the twenty-eighth out loud since January, to anybody, and Luis Reyes was on Teddy’s team. Carmel was a small town that happened to have a great many people in it." }
    ], else: [
      { t: 'if', cond: "f.numFeb22 === '9'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'hannah', text: "9. that's march. don't make me be first. monday.", time: 'Mon 10:40 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'hannah', text: "1. honest. you're allowed. monday.", time: 'Mon 10:40 PM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "Tuesday breakfast at the house was eggs if Teo was cooking and cereal if he was not. Either way it was on the way." },
    { t: 'p', text: "Tack was on the porch rail, at the end by the post, in the UK cap and a field jacket, with a mug of coffee on the rail beside him and the seeds in his fist. He had been there long enough for a small drift of shells to have gathered on the boards under his boots. Wes had a key now, on the little leather mitt with the car and the dorm. He came up the steps to the porch anyway, because that was where Tack was." },
    { t: 'p', text: "“Catcher.”" },
    { t: 'p', text: "“Morning.”" },
    { t: 'p', text: "“You eat?”" },
    { t: 'p', text: "“Not yet.”" },
    { t: 'p', text: "“Teo’s on. Brick’s helpin’.” Tack considered the street. “Pray.”" },
    { t: 'p', text: "Wes leaned on the rail beside him. Across Jordan Avenue the Zeta house had its blinds down and its porch empty, the big wicker chairs pushed back against the wall, a beer can on its side on the top step where it had been since Saturday. Nothing moved over there. The street between them was wet and black and had nobody on it." },
    { t: 'p', text: "Last night, on the floor of a dorm room, a girl had held his right hand in both of hers and told him about a man who had been very nice to her." },
    { t: 'choice', id: 'e9c2_tack', style: 'action', prompt: "*Tack, a coffee, and the street.*", options: [
      { tag: 'Tell Tack', text: "Tell Tack.",
        fx: { flag: { strickToTack: 'tack' } },
        blocks: [
          { t: 'p', text: "“Strickland bought a brownie off Kelsey yesterday. Bake table in the Union, for her house. Paid with a twenty and told her to keep it, and called her Wes’s Kelsey. Then he told her to ask me about my hand.”" },
          { t: 'p', text: "Tack did not look at him. He looked at the watch on Wes’s wrist first: at the face, and the strap, and the hole that was his, the way you check a thing you held once. Then he looked across the street at Zeta’s porch, where nobody was." },
          { t: 'p', text: "“He’s lookin’ for the thing you’ll swing for. He figured it ain’t you.”" },
          { t: 'p', text: "A seed. The shell went down onto the boards with the others." },
          { t: 'p', text: "“So don’t.”" },
          { t: 'p', text: "“I won’t.”" },
          { t: 'p', text: "“I know you won’t. I’m tellin’ you so it’s said out loud on a porch.”" },
          { t: 'p', text: "After that they watched the street together for a while, which with Tack was most of a conversation. A bus went by on Jordan with nobody on it. Over on Zeta’s steps the beer can rocked once in the wind and settled." }
        ] },
      { tag: 'Tell Colin', text: "Wait for Colin, and tell him.",
        fx: { flag: { strickToTack: 'colin' } },
        blocks: [
          { t: 'p', text: "Colin came out at five to eight with his tweed on and his tie over his shoulder, untied, the way he carried it until the corner of Tenth. Wes caught him on the top step." },
          { t: 'p', text: "“Strickland bought a brownie off Kelsey yesterday at a bake table in the Union. Paid with a twenty, called her Wes’s Kelsey, and told her to ask me about my hand.”" },
          { t: 'p', text: "Colin listened to all of it with his face composed for the minutes. Then he took a pen from his breast pocket, uncapped it, and wrote on the back of his left hand, small, *2/22.*" },
          { t: 'p', text: "“Thank you. That’s mine to know, not yours to carry.” He capped the pen. “Go eat.”" },
          { t: 'p', text: "He went down the steps tying his tie. On the rail Tack had heard every word, and did not turn round, and said it anyway, to his coffee." },
          { t: 'p', text: "“He’s lookin’ for the thing you’ll swing for. He figured it ain’t you.”" }
        ] },
      { tag: 'Keep it', text: "Keep it.",
        fx: { flag: { strickToTack: 'kept' } },
        blocks: [
          { t: 'p', text: "“What’d Sully send you?” Tack said." },
          { t: 'p', text: "“Eleven.”" },
          { t: 'p', text: "“Eleven.” Tack turned it over like a rock he had picked up off a creek bed and found the right weight. “Good. Boring on purpose.”" },
          { t: 'p', text: "They watched the street. It was Kelsey’s story, and she had told it to him on a floor with her thumb on his knuckle, and he was not going to put her name on this porch." }
        ] }
    ] },
    { t: 'p', text: "The front door banged behind them, and Teo put his head out in an apron with a spatula held up like a torch. “Eggs. Anybody who wants eggs. I’m not saying it twice, I’m a steward, not a parrot.”" },
    { t: 'p', text: "Tack finished the coffee and stood off the rail and brushed the shells off the boards with the side of his boot into the bushes, where the house kept its shells. He went in. Wes went in after him." },
    { t: 'card', kind: 'time', text: "8:06 AM" },
    { t: 'p', text: "He was at the long table with a plate in front of him, and Herman B under it with his chin on Wes’s shoe, when the phone went. The number had never been saved. It came up bare, as it always had, ten digits from north of Chicago." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
      { from: '(847) 555-0142', text: "Brother K. Garrett said he met your girl. said she's sweet. small world", time: 'Tue 8:06 AM' }
    ] },
    { t: 'choice', id: 'e9m4_reid', style: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', time: 'Tue 8:07 AM', prompt: "*Reid. Across the street, somewhere behind the blinds.*", options: [
      { tag: 'She is', text: "“she is.”", sms: "she is.",
        fx: { flag: { reidSmall: 'sweet' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: '(847) 555-0142', text: "told you. burgers in march.", time: 'Tue 8:08 AM' }
          ] }
        ] },
      { tag: 'Small world', text: "“small world.”", sms: "small world.",
        fx: { flag: { reidSmall: 'small' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: '(847) 555-0142', text: "tiny. burgers in march.", time: 'Tue 8:08 AM' }
          ] }
        ] },
      { tag: 'No reply', text: "Put the phone face down by the plate.", noSend: true,
        fx: { flag: { reidSmall: 'none' } },
        blocks: [
          { t: 'p', text: "He put it face down by the plate. Nothing else came." }
        ] }
    ] },
    { t: 'p', text: "The eggs were good. Teo had put chives in them from a pot on the windowsill that he watered with a measuring cup and talked to, and Sully, across the table, ate his standing up and said they tasted like a lawn, as a compliment." },
    { t: 'set', fx: { log: "Tue Feb 23. Breakfast on Jordan Avenue." } }
  ],
  next: 'dani_tuesday'
});
