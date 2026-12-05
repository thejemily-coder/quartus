PART('four_n', {
  title: "Huh.",
  location: "Briscoe Quad · 4 North",
  time: 'Fri Jan 8, 2010 · 7:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lincoln opened the box on his bed, sitting cross-legged, with the scissors from his desk. He cut the tape along every seam Wes’s mother had taped, and then went back, as she had, for the corners." },
    { t: 'p', text: "There was a stocking in it, red felt with a white cuff, and on the cuff, in green felt letters somebody had cut out by hand and glued down one at a time, ***LINC.*** Under that, folded in tissue, was a pair of flannel pajama pants with reindeer on them. The reindeer did not match up honestly at the seam. Under that was a note card in Ellen Kincaid’s capitals." },
    { t: 'p', text: "Lincoln read the card. Then he read it again. He did not hold it out, and Wes did not ask. He put it inside the cover of his notebook, the one with the minutes in it, and shut the cover on it." },
    { t: 'p', text: "Then he took the peppermint off the lid, where it had ridden up four flights on the *Z,* and unwrapped it, and put it in his mouth." },
    { t: 'p', text: "“This came with it?”" },
    { t: 'p', text: "“It came with the desk.”" },
    { t: 'p', text: "“Then it is evidence,” Lincoln said, and stopped chewing." },
    { t: 'p', text: "He looked at Wes for a moment over the stocking. Then he finished chewing." },
    { t: 'p', text: "He hung the stocking from the corner of his bunk by its loop. It hung there empty, eight days after anybody needed it, with his name on it in somebody else’s mother’s scissors, and he looked at it for some time." },
    { t: 'p', text: "“I will wear the deer to the library,” he said. “On a Tuesday. As the chaperone of record.”" },
    { t: 'p', text: "Wes went back to his own room. Isaiah’s bag was gone and his bed was made, tight, as for an inspection. Wes sat down on the edge of it and took the envelope out from behind the card in his coat." },
    { t: 'p', text: "It was one page, in blue ink, written on one side." },
    { t: 'p', text: "*Dear Wesley,*" },
    { t: 'p', text: "*You wrote that nobody was watching me chew, they were watching the ham. I have considered this and I believe it. It was a large ham. I would have watched it myself if I had not been eating it.*" },
    { t: 'p', text: "*Your mother’s remark about the pie plate stands, she says, and I am to tell you so. I have not got a pie plate of hers. I have decided not to say so to her. It seems to be a thing she would like to stand.*" },
    { t: 'p', text: "*You asked for the number. I will not put it in a letter. A number in a letter can be shown to people. I will say it to you on Tenth Street and then it will only have been said.*" },
    { t: 'p', text: "*I have told my roommate nothing about these letters. She has asked nothing. Both of those took some effort.*" },
    { t: 'p', text: "*— R. A. Yoder*" },
    { t: 'p', text: "He folded it on its own folds and put it back in the envelope and back in the coat. It had been said, now. She had done it in the order she said she would." },
    { t: 'if', cond: "f.nine2 === 'own'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "mom moved a comma. that's it. that's all she did. huh.", time: 'Fri 7:31 PM' }
      ] },
      { t: 'p', text: "He read it twice. It had no question in it, and Nora would not have thanked him for an answer to a thing that wasn’t one. He left it where it was, on the screen, until the screen went dark by itself." }
    ] },
    { t: 'if', cond: "f.nine2 === 'counsel'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "huh.", time: 'Fri 7:31 PM' }
      ] },
      { t: 'p', text: "One word, and a period after it. He had known her sixteen years. He did not need the rest written down." }
    ] },
    { t: 'if', cond: "f.nine2 === 'withdraw'", then: [
      { t: 'p', text: "Nothing came from Carmel. In the corner by the door, against the cinder block, stood a snow shovel he had not brought, lent, with ***TACKETT*** burned into the handle." }
    ] },
    { t: 'p', text: "At 7:44 it went again. The number with an 847 in front of it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
      { from: 'reid', text: "u back? come by the house sat, we got a keg and no pledges allowed to drink it", time: 'Fri 7:44 PM' }
    ] },
    { t: 'p', text: "Two hours ago that man had been at the foot of a stepladder, holding it steady with both hands, waving at him with one." },
    { t: 'choice', id: 'e8m5_reid', style: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', time: '7:46 PM', prompt: "*No pledges allowed to drink it.*", options: [
      { tag: 'Dry', text: "“i’m a pledge.”", sms: "i'm a pledge.",
        fx: { flag: { reidKeg: 'dry' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: 'reid', text: "ur a pledge in abeyance bro. thats basically alumni. come", time: 'Fri 7:47 PM' }
          ] },
          { t: 'p', text: "So Reid knew the word. Somebody on that street had said it over a beer, and Reid had thought it was funny, and it was the only thing on Jordan Avenue he thought it was." }
        ] },
      { tag: 'Maybe', text: "“maybe. thanks man.”", sms: "maybe. thanks man.",
        fx: { flag: { reidKeg: 'maybe' } },
        blocks: [
          { t: 'p', text: "It went. Nothing came back. Reid Halloran would take *maybe* as a yes, the way he took most things, and would be glad of it either way." }
        ] },
      { tag: 'Leave it', text: "Leave it.", noSend: true,
        fx: { flag: { reidKeg: 'left' } },
        blocks: [
          { t: 'p', text: "He put the phone face down on Isaiah’s blanket. Saturday was a day away. It could ask him itself." }
        ] }
    ] },
    { t: 'p', text: "At 7:50, Forest Quad." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "out 3:41. go stand on your porch. tell me a number tomorrow.", time: 'Fri 7:50 PM' }
    ] },
    { t: 'p', text: "He stood up and put the coat back on. He felt the inside pocket, out of habit, the way his father felt for his keys. There was the letter, and a laminated card." },
    { t: 'if', cond: "f.filed === 'card'", then: [
      { t: 'p', text: "Behind the card was a 3x5 from the kitchen drawer in Carmel, in block capitals, dated, that nobody had read yet." }
    ] },
    { t: 'p', text: "There was no pink slip. The one he had carried since noon had gone across the counter with the box, and the one with his initials on it she had kept." },
    { t: 'p', text: "He checked the watch. He went." }
  ],
  next: 'porch_snow'
});
