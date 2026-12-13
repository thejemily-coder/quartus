// S5E07 her_own_name — "Her Own Name" — standard. Group F. sc 19, cap 1,300.
// Q10 RE-SEAT: this is now THE MORNING AFTER Whitney's night (discreetly, Sun Aug 22 11:35 PM – Mon 1:10 AM, plays before this part).
//   Three hours' sleep; the back stair bolt checked; one sentence, no name, nobody notices. next is now 'the_drawer'.
// Mon Aug 23, 2010. 5:00 AM EDT: Jordan, a newspaper box on Tenth Street, the SRSC steps at 5:15 AM. ~7:50 AM: the text. Afternoon:
// Lincoln's text. Dusk: the house empties by 8:50 PM.
// TIME RULING (deviation, flagged): the sheet puts the box at 8 AM and Isaiah at 5:15 PM. CANON (s5e06 coach_zero; ledger) is 5:15 AM:
//   "Five-fifteen starts back the twenty-third. SRSC... It's Jordan at five in the morning. You'll walk." "I'll walk." So the walk to the
//   SRSC passes the box on Tenth at ~5:05 AM (the first Daily Student of the year, delivered overnight); he takes two; the text goes at
//   7:50 AM, when she will be up. Beats unchanged.
// b1 *By Caroline Whitlock*, page one, below the fold. Text, lowercase: *page one. below the fold. it reads like you* / hers, from the
//    Torch (CORRECTIONS DESK thread): *It reads like the Daily Student. Thank you.* No "Wes" (her budget is A's and B's).
// b2 // E6 read (§1.5 #12; real save: s5e6Isaiah 'fact', s5e6Sunday 'next'): Isaiah's opener keyed on s5e6Isaiah (group | list | fact); Wes's answer keyed in turn on s5e6Sunday
//    (next | behind | far). ONE if-block. Callbacks: "a fact with a coat on" (group), "You left a chair." (list), Friday/Saturday (fact).
//    Simone back: her name once.
// b3 Isaiah has read the piece; one opinion about the third paragraph as a scouting report; he does not connect the byline to the girl,
//    then does, visibly, and does not say so. fx isaiah.bond +1 (guarded at 25).
// b4 Lincoln by text: the Wells steps tomorrow at four; an item.
// b5 dusk: two cars, pizza and Drew's hardware list; Wes stays and actually unpacks (no assignation: Monday night is nobody's);
//    Rhett: "Darling's nesting."; the second copy of the paper goes on the shelf by the binder. No call tonight (#137 is Tuesday).
// NEVER: Isaiah naming her; anyone noticing anything about Sunday night; Whitney's name.
// Flags: s5CaroByline.
PART('her_own_name', {
  title: "Her Own Name",
  location: "Bloomington · Tenth Street, the SRSC steps, the Lambda Nu house",
  time: 'Mon Aug 23, 2010 · 5:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Jordan at five in the morning was a street with the sound turned down. The lamps were still on. A sprinkler was going on the Zeta Chi lawn on a timer, for nobody. He walked north with his gym bag over his shoulder, as he had said he would, because he had said he would." },
    { t: 'p', text: "He had slept three hours, and it had not reached him yet. On the way out he had gone down the back stair and tried the bolt at the bottom, and it was shot home, as he had left it at ten past one. Then he had come out by the front, like a man who lived there." },
    { t: 'p', text: "On Tenth Street, outside the bookstore, there was a row of newspaper boxes, and the red one had been filled in the night. The new *Indiana Daily Student* stood in it behind the scratched plastic, folded once, with the date across the top." },
    { t: 'p', text: "He opened the box. It was free; it had always been free. He took one, and then, after a second, another." },
    { t: 'p', text: "Page one, below the fold, under the streetlamp: a two-column headline about the trustees and the fee, and under it, in the small capitals they gave a byline, *By CAROLINE WHITLOCK*." },
    { t: 'p', text: "He stood on Tenth Street and read it the whole way through without moving his feet. *The trustees meet four times a year, and at three of the meetings nothing is decided, which is how a reporter learns to attend the fourth.* It went on from there, level and exact, and did not raise its voice once, and you could not get out of it once you were in." },
    { t: 'p', text: "He had read five pieces by E. Reade, four of them off a tailgate at lunch and one at a kitchen table in the middle of the night, with the screen turned down. He knew how she sounded when nobody was looking. This was newsprint, in a box on a street in a town where everybody was looking, and it had her name on it, the whole of it. He folded both copies into the gym bag, carefully, the way his mother folded a flag, and walked on." },
    { t: 'card', kind: 'time', text: "5:15 AM · the SRSC steps" },
    { t: 'p', text: "Isaiah Booker was on the steps of the rec center with a gallon jug taped at four levels and a sleeve of saltines, exactly where he had said he would be, wearing the face of a man who had been up since four and did not consider it remarkable." },
    { t: 'p', text: "“You walked.”" },
    { t: 'p', text: "“I said I’d walk.”" },
    { t: 'p', text: "“People say things.” He stood up, which took a while, there being a great deal of him. They went in under the lights." },
    // E6 read (§1.5 #12): Isaiah's question keyed on s5e6Isaiah; Wes's one answer keyed in turn on s5e6Sunday.
    { t: 'if', cond: "f.s5e6Isaiah === 'list'", then: [
      { t: 'p', text: "On the walk to the courts Isaiah said, “How’d the chair do.” He did not have to say which chair. He had counted five names on his fingers in July and looked at the fist." }
    ], else: [
      { t: 'if', cond: "f.s5e6Isaiah === 'fact'", then: [
        { t: 'p', text: "On the walk to the courts Isaiah said, “Friday with him, Saturday not. That’s the fact you gave me.” He let three steps go by, the jug knocking his knee. “And Sunday?”" }
      ], else: [
        { t: 'p', text: "On the walk to the courts Isaiah said, “How was the group thing.” Three steps. “The one with the coat on.”" }
      ] }
    ] },
    { t: 'if', cond: "f.s5e6Sunday === 'behind'", then: [
      { t: 'p', text: "“Sunday I stood one row back,” Wes said. Isaiah nodded once, as if a number had come in where he had it penciled, and did not ask him anything else." }
    ], else: [
      { t: 'if', cond: "f.s5e6Sunday === 'far'", then: [
        { t: 'p', text: "“Sunday I stood the other side of Sully,” Wes said. Isaiah nodded once, as if a number had come in where he had it penciled, and did not ask him anything else." }
      ], else: [
        { t: 'p', text: "“Sunday she stood next to me,” Wes said. Isaiah nodded once, as if a number had come in where he had it penciled, and did not ask him anything else." }
      ] }
    ] },
    { t: 'p', text: "They shot for forty minutes in a gym with nobody else in it. Isaiah sat first, at the half hour, and drank to the second line on the jug, and ate two saltines, and got up again. He did not hide how good he was this morning, because there was nobody to hide it from. Wes rebounded for him and threw it back out, and they did not talk, and the ball went through the net with the sound a towel makes when you snap it, thirty times, forty, until the lights over the far court clicked on for somebody else." },
    { t: 'p', text: "“Simone’s back,” he said, at the free-throw line, and said her name like a man reading out a number he had been waiting all summer to see posted. He made the shot. He did not look like the same person who had been shooting a minute before." },
    { t: 'p', text: "Afterward, on the steps, with the sky gone pale over the intramural fields, Wes gave him the second copy. Isaiah read the whole front page, top to bottom, the way he read a scouting report: once fast for the shape and once slow for the lies." },
    { t: 'p', text: "“Third paragraph,” he said. “She gives you the number and then she makes you wait two sentences for who voted for it. That’s a hesitation dribble. Works once. You do it twice a game, they’re sitting on it.” He turned the page over and back. “It’s good, though. Whoever this is don’t waste a possession.”" },
    { t: 'p', text: "Then he looked at the byline, which he had read without reading, the way you read the name on a jersey. Wes watched it arrive. It went across Isaiah’s face slowly, from the name on the page to the walk over and what Wes had said on it about Sunday, and back to the name. His eyebrows went up a quarter of an inch and stayed there. He folded the paper along its crease and handed it back." },
    { t: 'p', text: "“Third paragraph,” Isaiah said again, as if that were the only thing he had noticed. “Tell nobody I said it’s good.”" },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "7:50 AM · North Jordan" },
    { t: 'p', text: "He sat on the porch steps with the paper on his knees until it was a decent hour in Lake Forest, which by his arithmetic was later than this, and then gave up on arithmetic. He read it again while he waited. In the fourth paragraph he found the comma. It looked perfectly all right to him, sitting there between a dean and a dollar figure, and he could see exactly why she wanted it back." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "page one. below the fold. it reads like you", time: 'Mon 7:50 AM' }
    ] },
    { t: 'p', text: "The answer took four minutes, which meant she had been awake, and had read it, and had typed it out with the new keyboard and looked at it before she sent it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "It reads like the Daily Student. Thank you.", time: 'Mon 7:54 AM' }
    ] },
    { t: 'p', text: "A capital at each end and a full stop after each sentence. Two sentences, and the second one was not about the paper." },
    { t: 'set', fx: { flag: { s5CaroByline: true } } },
    { t: 'p', text: "At two that afternoon another one came, from a number that signed its texts as if they were on letterhead." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Kincaid. I am rehoused. I will be on the steps of the Wells Library tomorrow, Tuesday, at 4:00 PM. There is an item. Bring nothing. L.Z.", time: 'Mon 2:02 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'wes', text: "4:00. steps. nothing", time: 'Mon 2:05 PM' }
    ] },
    { t: 'card', kind: 'time', text: "8:35 PM · the front hall" },
    { t: 'p', text: "At dusk the house went out in two cars. Drew had a list for the hardware store on the bypass, which closed at ten according to Drew and according to Rhett was a rumor, and the list had wing nuts on it twice, and the plan was pizza first and then the list. Nine men in two cars. The sophomore was told he could come if he carried things." },
    { t: 'p', text: "“Kincaid.” Drew, at the door, with the keys. “Coming?”" },
    { t: 'p', text: "“I’m unpacking.”" },
    { t: 'p', text: "Rhett, behind Drew, in a straw hat at dusk for reasons known only to Kentucky, looked past him up the stairs and then back at Wes, with mild interest and no more." },
    { t: 'p', text: "“Darling’s nesting,” he said. “Leave him. Strand will bring you a slice and an opinion.”" },
    { t: 'p', text: "They went. He heard both engines start on Jordan, and a horn somebody leaned on for a joke, and then the street had nothing in it but the cicadas. By ten to nine the house was empty: the refrigerator, the ceiling fans, the knock in the radiator pipes that Colin said was Morse and nobody had ever decoded." },
    { t: 'p', text: "He went up and did what he had said he was doing. He opened the boxes he had not got to on Sunday and put shirts in a dresser with a drawer that stuck, and made the bed properly, with the corners his mother had taught him and his father inspected. The second copy of the paper had come home from the SRSC folded in four. He unfolded it and pressed it flat under the heel of his hand and stood it on the shelf beside the binder, with the fold to the wall and her name to the room." },
    { t: 'p', text: "The telephone did not ring that night, and he had not expected it to. He was asleep by ten, with the fan going and the street coming in through the screen. When the cars came back, loud, with an argument about wing nuts, he did not hear them. There was a slice on a paper plate outside his door in the morning, folded in half, with no opinion attached. It was a mercy." }
  ],
  next: 'the_drawer'
})
