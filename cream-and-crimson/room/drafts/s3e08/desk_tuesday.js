// S3E08 desk_tuesday — "A Bell" — TIER-1 (Group A, the desk). Call #37, Tue Feb 16, 11:45-11:57 PM, the Teter second-floor hall; card 12:04.
// THE TIMER (DECISIONS; ruling 2): acknowledged ONCE, as the third of four items, in exactly the register of the others, verbatim:
// "Item. The desk slept this afternoon for thirty-five minutes... It assumes groceries." No giver named, no "Wes", no confirmation from him
// in words (e8m2_bell: silence, or "Good." -> "It is a good bell. The desk is not sentimental about kitchen equipment."). No interior points
// at the timer; nothing else in E8 mentions it. Dot's "Well, I never." is reported to the roses; Dot is not named on the call.
// The drill (bible): 1911 / Founding / appalled; founders, the first house on Third Street, the motto (last word corrected, the words not
// printed so the seam to union_table and examination stays open; she does not say how she knows); then "1947." "Dorothea Bell." and the
// verbatim acceptance. "The desk is aware of the tie." is all she says about it. Kelsey is not discussed. "More to say" not paid.
// National presidents per S3E05 (Winship 1911/1919, Tolliver 1947). calls.count +1 -> 37. New flag: timerHeard (quiet|good).
PART('desk_tuesday', {
  title: "A Bell",
  location: "Teter Quad, the second-floor hall",
  time: 'Tue Feb 16, 2010 · 11:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kelsey had opened the box at eleven, cross-legged on the bottom bunk, while Bree read the clues aloud from the top one in the voice of a woman reading a will. There was a great deal of sky-blue tissue. Under it was a house scarf, sky blue and yellow in wide stripes, with a card safety-pinned to the fringe: *since yours is on a nurse.* Under the scarf, in the same bubble letters as the label Dani had signed over the counter at eight, was a note." },
    { t: 'p', text: "*YOUR BIG IS WATCHING. SO IS HIS FLIP CUP RECORD.*" },
    { t: 'p', text: "Kelsey had read it three times. “She’s *good,*” she had said, with real professional respect, and had put the scarf on to see how it went with a T-shirt and a pair of boxer shorts with tacos on them. It went. Then she had lain back to think about who it could be, and that was forty minutes ago. She was asleep in it now, on her side, with the tissue paper in her lap and the lamp on the rail still burning. Nothing hung off the lamp. Since this morning there had been nothing to hang." },
    { t: 'p', text: "The phone lit on the desk. He took it out into the hall." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:45 PM' }
    ] },
    { t: 'p', text: "The fire extinguisher, his socks, every third light. Somebody at the far end had a radiator that knocked in threes." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She was on a stair. He could hear it in the size of her voice, and in a door that went somewhere below her, once, and settled." },
    { t: 'p', text: "“The desk has twelve minutes and four items. It will take them in order. The source will hold his questions.”" },
    { t: 'p', text: "“Holding.”" },
    { t: 'p', text: "“Item. Michigan State, by fourteen, in our own building. The desk watched the second half in a room with eleven women and a bowl of pretzels and has nothing to add, and is adding it.”" },
    { t: 'p', text: "“Noted.”" },
    { t: 'p', text: "“Item. A pledge sister has learned to iron a shirt from a video on YouTube, and now irons everything. Pillowcases. A bank statement. Tonight, a scarf, which did not consent.”" },
    { t: 'p', text: "He laughed, quietly, for the doors." },
    { t: 'p', text: "“Item. The desk slept this afternoon for thirty-five minutes in a parked car and was woken at the thirty-fifth by a bell. The desk keeps a bell now. It cannot say where the bell came from. It assumes groceries.”" },
    { t: 'choice', id: 'e8m2_bell', style: 'dialogue', prompt: "*Three items down. One to go.*", options: [
      { tag: 'Quiet', text: "Say nothing.",
        fx: { flag: { timerHeard: 'quiet' } },
        blocks: [
          { t: 'p', text: "He said nothing. The item went by at the speed of the others, and she did not slow down for it." }
        ] },
      { tag: 'Good', text: "“Good.”",
        fx: { flag: { timerHeard: 'good' } },
        blocks: [
          { t: 'p', text: "“Good.”" },
          { t: 'p', text: "“It is a good bell. The desk is not sentimental about kitchen equipment.”" }
        ] }
    ] },
    { t: 'p', text: "“Item. The house mother has delivered her opinion of Valentine’s Day. She delivered it this morning to the roses in the front hall, on her way to the kitchen, without breaking stride. It was, in full, ‘Well, I never.’ The desk took it down verbatim. It was the best review the day received.”" },
    { t: 'p', text: "“Better than yours?”" },
    { t: 'p', text: "“The desk did not review the day. The desk is a desk.” A page went over. “That is the desk. The source.”" },
    { t: 'p', text: "“Wednesday’s the Examination.”" },
    { t: 'p', text: "“Define.”" },
    { t: 'p', text: "“Forty questions. Strand reads them off a sheet that’s been retyped since the fifties. The whole house comes. Half’s the chapter. Half’s whatever a gentleman was supposed to know in 1958.” He leaned on the wall by the extinguisher. “There’s no answer key. It was lost before Colin was born. If you dispute an answer they debate it on the floor and vote.”" },
    { t: 'p', text: "“So it is not an examination. It is a legislature.”" },
    { t: 'p', text: "“Colin says it’s the chapter’s Library of Alexandria.”" },
    { t: 'p', text: "“Colin would.” He heard her shift on the step, and the scratch of a pencil being found. “**The desk will now examine the source.**”" },
    { t: 'p', text: "“Now?”" },
    { t: 'p', text: "“The desk spent January being examined at the source’s pleasure on forty years of its own house’s presidents. It is returning the favor, with interest. **1911.**”" },
    { t: 'p', text: "“**Founding.**”" },
    { t: 'p', text: "A pause, of a particular quality." },
    { t: 'p', text: "“**The desk is appalled that it knows that.**” Another. “It is also a Winship. That is the only reason the desk will admit to.”" },
    { t: 'p', text: "“Sure.”" },
    { t: 'p', text: "“Founders. Surnames. No commentary.”" },
    { t: 'p', text: "He gave her three, in the order they stood on the charter. She made a mark for each." },
    { t: 'p', text: "“The first house.”" },
    { t: 'p', text: "“Third Street.”" },
    { t: 'p', text: "“The number, Kincaid. A street is not an address. A street is a direction.”" },
    { t: 'p', text: "He gave her the number. Another mark." },
    { t: 'p', text: "“The motto.”" },
    { t: 'p', text: "He said it the way it was printed on the back of the pledge manual, and she let him get all the way to the end, which was how he knew." },
    { t: 'p', text: "“The last word is the old one.”" },
    { t: 'p', text: "“That’s how it’s in the—”" },
    { t: 'p', text: "“It was changed. The manual was not.” She gave him the right one, once, clearly, as she would have spelled a name for a reporter on deadline. She did not say where she had it from. By the time he thought to wonder she was on to the next thing. “Say it on Wednesday and be correct.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“Do not ma’am the desk.” The pencil. “**1947.**”" },
    { t: 'p', text: "That was not one of his. He knew it as soon as she said it, in exactly the voice she had used for the founders." },
    { t: 'p', text: "“**Dorothea Bell.**”" },
    { t: 'p', text: "There was a half-second on the stair, with nothing in it." },
    { t: 'p', text: "“**The desk will accept that the source pads his file with accurate material.**”" },
    { t: 'p', text: "He grinned at the fire extinguisher. Nobody saw it. It was a good fire extinguisher and had seen worse." },
    { t: 'p', text: "“One more thing,” he said. “Friday’s coat and tie. I own one tie.”" },
    { t: 'p', text: "“The desk is aware of the tie.”" },
    { t: 'p', text: "That was all she said about it. In the room behind him, in the pocket of his coat on the hook, was the tie, with a bad knot already in it." },
    { t: 'p', text: "“Two minutes,” she said. “The national. Two, for form.”" },
    { t: 'p', text: "“Nineteen nineteen.”" },
    { t: 'p', text: "“Winship, again. The national could think of no one else, and on reflection it was right.”" },
    { t: 'p', text: "“Nineteen forty-seven.”" },
    { t: 'p', text: "“Ethel Frye Tolliver. On the national’s list.” A beat. “The desk keeps more than one list. The source has now been told so, and will not pad his file with that either.”" },
    { t: 'p', text: "“Wouldn’t dream of it.”" },
    { t: 'p', text: "“You would. You do. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*12:04*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Tue Feb 16. Call thirty-seven. The desk examined the source." } },
    { t: 'p', text: "He went back in. Kelsey had not moved, except to get one hand inside the scarf, as if it were a muff. He took the tissue paper off her lap and folded it, because her Big might want it back, and put it in the box with the note on top." },
    { t: 'p', text: "Then he took the tie out of his coat pocket and stood by the window in the light off the lot and picked the bad knot out of it with a thumbnail, and tied it again, around nothing, around his own fist, to practise. It came out worse. He had three days." },
    { t: 'p', text: "He turned off the lamp." }
  ],
  next: 'union_table'
});
