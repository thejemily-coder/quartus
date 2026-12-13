// S5E05 house_bill — cap 700. Group C. Tue Jul 20 supper – Wed Jul 21, 6:10 AM, 2010. The Kincaid kitchen.
// V: Judiciary Committee sent Kagan to the floor Tue Jul 20, 13–6, one Republican (Lindsey Graham) voting yes. Dodd-Frank signed Wed Jul 21 (the Star that morning: "today").
// Page count kept as the paper's figure ("twenty-three hundred pages, the paper said"); audit may soften to "a couple of thousand pages" (beat sheet M).
// Jim's new line (same man as "count your fingers"): "Any law you can't lift, somebody's hiding in." m11 s5e05m11_bill (ask | count | eat) -> s5e5DoddFrank.
// Connor by speaker (the lawn clause in the Columbus lease; E2: Jim read "the part about the lawn"), eleven seconds. Ellen passes the potatoes and says NOTHING about anything (Ellen is done).
// E4 R19 (ONE if-block): Dani's ten-cent text keys to s5DaniFourth (dime | pie | k). Canon = pie (E4: the last slice of sugar cream pie; hers: "ok now im hungry... worth it"). Wes is never a topic of hers beyond the text itself.
// E4 R10 (ONE if-block, two keys; canon = iou / abstain): Teddy's sheet inside the pantry door (days until Wes's room is "vacated": Jul 21 -> Sun Aug 22 = 32 days), styled by s5e4Card
//   (box | pending | iou), Wes listed by s5e4Lobby (side = COUNSEL | abstain = WITNESS: W.K. (ABSTAINED, 6/24) | parents = HOSTILE WITNESS). Written as nested ifs inside ONE marked block.
//   RULING: the established countdown (fridge, 13 = N DAYS) is NOT replaced: Jul 21 = 13 = 338 DAYS (Jul 5 = 354, +16 days). "moving staff" is E7's coinage: not used.
// Seam E->C (drive.js ruling): Nora's purple box is on the HALL BOARD (not a corkboard); nobody mentions it. NEVER: Ellen on the bill, 847 or Caroline; Jim on Kelsey.
PART('house_bill', {
  title: "Twenty-Three Hundred Pages",
  location: "Carmel · the kitchen",
  time: 'Tue Jul 20, 2010 · 6:30 PM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Tuesday supper was pork chops and the radio low on the counter, and somebody in Washington had sent a judge on to the whole Senate, thirteen to six." },
    { t: 'p', text: "“One Republican,” their mother said, without looking up from her plate. “Graham.”" },
    { t: 'p', text: "“Hm,” said their father." },
    { t: 'p', text: "“Thirteen to six is a rout,” Teddy said. He had the yardstick across his lap under the table, where it was not supposed to be. “That’s a mercy-rule score. In Little League they’d have called it in the fourth.”" },
    { t: 'p', text: "“The Senate doesn’t have a mercy rule,” Nora said." },
    { t: 'p', text: "“That,” said Teddy, “is the problem with the Senate.”" },
    { t: 'p', text: "Wes’s phone went on the counter at a quarter to seven. Connor, on speaker, from a parking lot in Columbus: “Dad. The lease. The lawn clause. Does *maintain* mean mow, or does it mean *own a mower?*”" },
    { t: 'p', text: "“Mow,” their father said. “Buy nothing.”" },
    { t: 'p', text: "“Copy. Love you guys. Bye.” Eleven seconds. Teddy timed it on the stove clock and said so." },
    { t: 'p', text: "Their mother passed the potatoes. She said nothing about anything, and it was a perfectly ordinary nothing, the kind that came with butter. Out in the front hall, on the board, where anybody coming in the door saw it first, a number sat in a purple box. Nobody at the table looked toward the hall." },
    // E4 R19 — Dani's ten-cent text keys to s5DaniFourth (dime | pie | k). Canon: 'pie'.
    { t: 'if', cond: "f.s5DaniFourth === 'pie'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
        { from: 'dani', text: "still thinkin about that pie. told ronnie. ronnie says sugar cream is a custard that gave up. i said say it to his mom. thats a dime", time: 'Tue 6:52 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5DaniFourth === 'k'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'dani', text: "its tuesday. thats the news. k.", time: 'Tue 6:52 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'dani', text: "ronnie put a box fan in the kitchen window and the box fan quit. rip fan. thats a dime", time: 'Tue 6:52 PM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "He read it under the table with the phone against his knee, which was not allowed either, and put it away. He would answer after the dishes, at a dime’s length, which was the only length Dani allowed." },
    { t: 'card', kind: 'time', text: "WEDNESDAY · 6:10 AM" },
    { t: 'p', text: "The heat was already standing in the yard at six, waiting on the patio like a man with an appointment. His father ate breakfast the way he operated, early and in silence and finished, with his reading glasses pushed up into his hair. The *Star* was folded into quarters beside his plate, to the bill the President was going to sign that day: the banks, the whole of it, twenty-three hundred pages, the paper said." },
    { t: 'p', text: "He tapped the number with one finger." },
    { t: 'p', text: "“Any law you can’t lift,” he said, “somebody’s hiding in.”" },
    { t: 'choice', id: 's5e05m11_bill', style: 'dialogue', prompt: "*Twenty-three hundred pages, at ten past six.*", options: [
      { tag: 'Ask', text: "“Did you read it?”",
        fx: { flag: { s5e5DoddFrank: 'ask' }, log: "Wed Jul 21. Dodd-Frank at breakfast. I asked Dad if he'd read it." },
        blocks: [
          { t: 'p', text: "“Did you read it?”" },
          { t: 'p', text: "“I read the part about the part I’d have to read.” He turned the page. “It’s in the back. It’s longer than the front.”" }
        ] },
      { tag: 'Joke', text: "“It’s longer than Connor’s lease.”",
        fx: { flag: { s5e5DoddFrank: 'count' }, log: "Wed Jul 21. Dodd-Frank at breakfast. I said it was longer than Connor's lease." },
        blocks: [
          { t: 'p', text: "“It’s longer than Connor’s lease.”" },
          { t: 'p', text: "“Connor’s lease has a lawn in it.” His father did not smile. It was nearly the same thing. “This one has everybody’s.”" }
        ] },
      { tag: 'Eat', text: "Eat your eggs.",
        fx: { flag: { s5e5DoddFrank: 'eat' }, log: "Wed Jul 21. Dodd-Frank at breakfast. I ate my eggs and let Dad have the paper." },
        blocks: [
          { t: 'p', text: "Wes ate his eggs. His father read on, down the column and into the jump, and turned to it, and that was the conversation, and it had been a good one." }
        ] }
    ] },
    { t: 'p', text: "Wes got the cereal down for later. Inside the pantry door, at Teddy’s eye level, beside the flashlight, a second sheet had gone up overnight under masking tape. The first sheet stayed on the refrigerator where it had always been. ***13 = 338 DAYS.***" },
    // E4 R10 — the pantry sheet keys to s5e4Card (box | pending | iou); Wes's listing keys to s5e4Lobby (side | abstain | parents). Canon: 'iou' (Teddy wrote GREAT AMERICAN BALL PARK (REDS) on the back) / 'abstain' (Teddy wrote ABSTAINED (W.K.), underlined twice).
    { t: 'if', cond: "f.s5e4Card === 'pending'", then: [
      { t: 'p', text: "***RE: W.K.’S ROOM. TO BE VACATED SUN. AUG. 22. RESULTS PENDING: 32 DAYS. PROPOSED USE: ARCHIVE (BOX SCORES).***" }
    ], else: [
      { t: 'if', cond: "f.s5e4Card === 'iou'", then: [
        { t: 'p', text: "***RE: W.K.’S ROOM. TO BE VACATED IN 32 DAYS. PROPOSED USE: ARCHIVE (BOX SCORES). OUTSTANDING, IN WRITING: 1 RIDE, GREAT AMERICAN BALL PARK (REDS).***" }
      ], else: [
        { t: 'p', text: "It was ruled with the edge of a level, like a box score: ***W.K.’S ROOM — DAYS TO MOVE-OUT*** at the head of a column, and under it ***32***, and room below for thirty-one more. ***PROPOSED USE: ARCHIVE (BOX SCORES).***" }
      ] }
    ] },
    { t: 'if', cond: "f.s5e4Lobby === 'abstain'", then: [
      { t: 'p', text: "At the bottom, smaller, and underlined twice: ***WITNESS: W.K. (ABSTAINED, 6/24).*** It was the same contempt for the institution of abstaining, carried forward in ink. Wes looked at it for some time. It was fair." }
    ], else: [
      { t: 'if', cond: "f.s5e4Lobby === 'parents'", then: [
        { t: 'p', text: "At the bottom, smaller: ***HOSTILE WITNESS: W.K.*** Wes looked at it for some time. It was fair." }
      ], else: [
        { t: 'p', text: "At the bottom, smaller: ***COUNSEL: W.K.*** Nobody had asked him. He had been retained." }
      ] }
    ] }
  ],
  next: 'eve'
});
