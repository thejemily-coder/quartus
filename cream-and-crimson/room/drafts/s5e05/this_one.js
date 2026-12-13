// S5E05 this_one — cap 800. Group E. Sat Jul 17, 2010, 1:30 PM EDT. Merriman Photo, Main Street, Carmel: the darkroom table; the counter.
// E4 hand-off: Nora's one frame of Caroline at the blue box (s5e04 main_street, Mon Jul 5 8:05 AM, the D40; s5PostcardFrame) is
//   printed by Dale on an index sheet of her digital frames; frame 31, ringed by Dale in red grease pencil, *this one. why?* in his hand.
//   (The Jul 6 contact sheet's frame 31 was the roof, circled by Nora with no note; May's frame 31 was the empty chair. Wes notes the
//   number a third time and does nothing with it.) [S]: the plant is the frame; no meaning reaches Wes; he does not know what was posted.
// E4 R4 (s5e4Mail: drop | walk | point; canon = walk): ONE if-block, Wes's memory of the kitchen as he looks. VERIFIED against s5e04.js
//   main_street: in every option Wes stayed in the kitchen and Caroline walked to the box alone, so the frame is the SAME in all three
//   (her alone at the box, hand on the lid). The beat table's "point: his pointing hand at the edge of the frame" is impossible on the
//   page and is not used. Trust 32 on 'point' is a stat-only read (nothing to write here).
// Spent/never: the name on the masking tape; Wes telling Caroline; Nora explaining Caroline.
// Flags: s5e5Sheet (record).
PART('this_one', {
  title: "This One",
  location: "Carmel · Merriman Photo, Main Street",
  time: 'Sat Jul 17, 2010 · 1:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The bell over Merriman’s door went off like a bicycle. Nora was on the counter out front with a customer who had brought in a shoebox of slides from a cruise in 1987 and wanted all of them, every single one, and she was saying “All of them” back to him in a voice with no opinion in it at all." },
    { t: 'p', text: "Wes held up the paper sack. Two turkey sandwiches and a pickle the size of a thumb. Dale Merriman looked at him over the glasses on their cord, recognized the brother, and waved him through the curtain to wait." },
    { t: 'p', text: "The back room smelled of fixer and old coffee. The darkroom door stood open on its red bulb, off. Under the safelight switch was the table where Dale did his looking: a light box, a loupe, a grease pencil worn down to a nub, and a sheet of paper squared to the edge." },
    { t: 'p', text: "An index print. Dale printed the digital ones the old way too, thirty-six small frames to a sheet with the numbers under them, because, Nora said, he held that you could not circle a screen. These were hers, from the D40, the morning after the Fourth: flags still up on the lampposts, the bank with its blinds down for the holiday, a dog asleep in a doorway on Main Street. And one frame ringed in red grease pencil, once round, firmly. In the margin, in Dale’s square capitals gone soft at the edges:" },
    { t: 'p', text: "***this one. why?***" },
    { t: 'p', text: "Wes put the sack down and picked up the loupe and bent over it." },
    { t: 'p', text: "Thirty-one." },
    { t: 'p', text: "A blue mailbox on a curb on Main Street. A shut bank behind it, the blinds down. A girl in a blue shirt with the sleeves turned back, three-quarters turned away from the lens, one hand flat on the lid of the box, as if she were keeping it shut a second longer than it needed." },
    { t: 'p', text: "He knew the back. He would have known it from the far side of a stadium." },
    { t: 'p', text: "It had been taken from across the street, low and a little long, from about where Merriman’s front step was. *Merriman’s. Eight to ten,* Nora had said that Monday, with toast in her mouth, going out the front. She had been on this side of Main Street with the studio key in her teeth, and the box had been on that side, and the girl had come up the sidewalk to it, and Nora had done what Nora did." },
    // E4 R4 (s5e4Mail: drop | walk | point; canon: 'walk'). Wes's memory of the kitchen; the frame itself is the same on every path. One if-block; all three written.
    { t: 'if', cond: "f.s5e4Mail === 'walk'", then: [
      { t: 'p', text: "He had offered to walk her down. It was a mile. *I should like it on another day,* she had said, and picked the card up off the table picture side in, against her palm, and told him it was a thing she posted, and he had told her the way, and she had gone alone. Here was the other end of the mile. He had not been at it. The other day was still owed." }
    ], else: [
      { t: 'if', cond: "f.s5e4Mail === 'point'", then: [
        { t: 'p', text: "He had told her the way. Left at the end of ours, then straight. She had looked at him as if he had handed her something she had wanted and not asked for, and gone alone. This was where the directions came out." }
      ], else: [
        { t: 'p', text: "He had offered to drop it in the box for her on his way. *It is a thing I post.* Her hand had not moved on the table. And this was the box, and this was the posting, and he had been a mile away putting his boots on." }
      ] }
    ] },
    { t: 'p', text: "He did not know what she had sent. The frame did not tell him. It showed a hand on a lid, and nothing about what had gone under it." },
    { t: 'p', text: "Thirty-one. In May it had been an empty chair; on the Fourth, a roof. He did not know what to do with that, so he did nothing with it." },
    { t: 'p', text: "He looked for as long as it took Dale to come and stand in the curtain with his coffee." },
    { t: 'p', text: "“She shot thirty-six,” Dale said. “That’s the only one where nobody’s posing.”" },
    { t: 'p', text: "He drank some coffee. “I don’t ask her about the ones she circles. That’s hers. I ask about the ones I circle.” He looked at the sheet, not at Wes. “She hasn’t answered yet. That’s usually a good sign.”" },
    { t: 'choice', id: 's5e05m8_sheet', style: 'action', prompt: "*Frame thirty-one, on Dale’s table. Dale wants to know why.*", options: [
      { tag: 'Ask', text: "“Dale wants to know why. Do you?”",
        fx: { flag: { s5e5Sheet: 'ask' }, log: "Sat Jul 17, Merriman's. Dale had circled a frame of Nora's and asked her why. I asked her if she knew." },
        blocks: [
          { t: 'p', text: "He set the loupe down where it had been and took the sack out front. The cruise man had gone. Nora was ringing nothing up, to have something to do with her hands." },
          { t: 'p', text: "“Dale wants to know why,” Wes said, and put a sandwich in front of her. “Thirty-one. Do you?”" },
          { t: 'p', text: "She unwrapped the sandwich. She took the pickle out and ate it first, the way she had since she was four, and looked at him while she did it." },
          { t: 'p', text: "“I know why,” Nora said. “I’m not writing it on his sheet.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Put the loupe back.",
        fx: { flag: { s5e5Sheet: 'leave' }, log: "Sat Jul 17, Merriman's. Dale had circled a frame of Nora's and asked her why. I put the loupe back and said nothing." },
        blocks: [
          { t: 'p', text: "He put the loupe back. He put it back nearly where it had been, which is not where it had been, and took the sack out front and gave her a sandwich and talked about the cruise man." },
          { t: 'p', text: "Ten minutes later she went through the curtain for a sleeve of glassine and came back with it, and as she passed him she straightened nothing and said nothing, and did not need to. The loupe had been a quarter inch off its square. She had seen it from the door. He knew she had, the way you know a stair is going to speak before you put your foot on it." }
        ] }
    ] },
    { t: 'p', text: "Behind the register, on the hook where the counter boy hung his things, there was a light meter on a cord. He was not on shift. There was a strip of masking tape across the back of the meter with a name on it in ballpoint, and the meter had been hung with the tape turned to the wall." },
    { t: 'p', text: "Wes did not turn it round. He ate his sandwich standing up, on the customer side of the counter, where he belonged." },
    { t: 'p', text: "The bell went again." }
  ],
  next: 'three_questions'
});
