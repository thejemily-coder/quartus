// S6E03 the_program — "The Program" — standard. Group D. sc 10, target 900.
// Tue Sep 14, 2010, 5:02 to 6:20 AM. The SRSC, the far court. Isaiah (the box shoes), Simone (scorer's table, chemistry), Darius Pryce (Fort Wayne, Snider shirt).
// b1 a little over three hours of sleep (richmond ends 1:30 AM) (night 10 at Sig Theta). Sully *214.* at 5:02; reply. sully.bond +1 (<35).
// b2 seventeens, Isaiah calling the count as his father called hymn numbers; Darius goes gray at the eleventh, sick in the trash can by the door, neatly; comes back.
//    m6 s6e03m6_darius (water | leave) -> s6e3Darius. Darius's "sir": ONCE, outside the choice (both paths).
// b3 ★ Isaiah: "That's the program." (Crean's; the tryout still undated). Wes hears Reid's word; ONE sentence; says nothing. isaiah.bond +1 (<30). Sets s6IsaiahProgram.
// b4 Simone: "You were at a cookout with a different girl than the cake." / "I was." / "Mm." ("two places" NOT repeated.)
// b5 6:15 Ellen's photo: the fridge sheet, *13 = 283 DAYS* (Aug 22 = 306; Sep 1 = 296; arithmetic to Jun 24, 2011).
// NEVER: Isaiah meaning anything but basketball; Wes explaining "program"; Darius humiliated; the tryout date.
PART('the_program', {
  title: "The Program",
  location: "Bloomington · the SRSC, the far court",
  time: 'Tue Sep 14, 2010 · 5:02 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had come down an iron fire escape at half past one with a race still in his ears and somebody else’s laugh on his shirt. He had slept a little over three hours. At two minutes past five the phone went on the desk." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "214.", time: 'Tue 5:02 AM' },
      { from: 'wes', text: "214.", time: 'Tue 5:03 AM' }
    ] },
    { t: 'p', text: "The number and a full stop, and the same back. Down the hall a door opened and shut, and the floor of the old house took Sully’s weight going down to the kitchen, as it had at this hour for two hundred and fourteen days. Wes found his shoes in the dark." },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "5:15 AM · the SRSC" },
    { t: 'p', text: "On Sunday, in a backyard on the west side, Isaiah had said *Tuesday. Five-fifteen. Bring your legs.* Wes had brought them. He was not sure, by the fourth sprint, that they had come with him." },
    { t: 'p', text: "Isaiah had the box shoes on. He ran the far court the way he ran everything at that hour, as if it were already decided and only needed doing. Seventeens: sideline to sideline, seventeen times, under a minute. Then rest. Then again. He called them out under his breath in sets, *eleven, twelve, thirteen,* the way his father had once called hymn numbers from a pulpit in Warren Township, to people who already knew the hymn." },
    { t: 'p', text: "Simone was at the scorer’s table with her chemistry open flat and a coffee in a paper cup. She did not look up when they passed her. She turned a page every third sprint, as regular as a metronome." },
    { t: 'p', text: "Darius Pryce ran beside Wes in the Snider shirt with the sleeves cut off, all six foot five of him, gaining a yard on every turn with his reach alone and losing it again on the straight. At the eleventh seventeen he went a color Wes had last seen in high school, on a relief pitcher in the second game of a June doubleheader, just before the pitcher sat down very suddenly on the mound." },
    { t: 'p', text: "Darius did not sit down. He walked, with great dignity, to the trash can by the door, put both hands on the rim of it, and was sick into it, neatly, three times, the way a man folds a shirt." },
    { t: 'p', text: "Isaiah did not stop the count. He looked over once, at the trash can, and then at Wes." },
    { t: 'choice', id: 's6e03m6_darius', style: 'action', prompt: "Darius, at the trash can by the door.", options: [
      { tag: 'Water', text: "Take him the jug.",
        fx: { flag: { s6e3Darius: 'water' }, log: "Tue Sep 14, the 5:15. Darius was sick in the trash can during seventeens. I took him the water." },
        blocks: [
          { t: 'p', text: "Wes took the jug off the baseline and walked it over and held it out, and looked at the wall while Darius rinsed and spat, which was the courtesy. Darius drank half a pint and handed it back." }
        ] },
      { tag: 'Leave him', text: "Isaiah’s look says leave him. Leave him.",
        fx: { flag: { s6e3Darius: 'leave' }, log: "Tue Sep 14, the 5:15. Darius was sick in the trash can during seventeens. Isaiah's look said leave him, so I did." },
        blocks: [
          { t: 'p', text: "Isaiah’s look said leave him, and Wes read it right and stayed on the line with his hands on his knees. It was Darius’s trash can. A man was entitled to his own trash can at a quarter to six." }
        ] }
    ] },
    { t: 'p', text: "Darius came back on his own legs. He wiped his mouth on his shoulder and took his place on the line between them, gray still, but upright." },
    { t: 'p', text: "“I’m good, sir,” he said." },
    { t: 'p', text: "He had been told about the *sir.* He had evidently decided that a man who had just watched him throw up had earned it back. Wes let it stand." },
    { t: 'p', text: "Isaiah watched Darius toe the line. Then he looked down the court, at the empty bleachers and the banners in the dark at the top of the building, and said it to Wes, low, the way he said the things he believed." },
    { t: 'p', text: "“They’re going to do this to him every day till they post the tryout. And they won’t post it, and they won’t post it, and then one morning it’s up, and you’re ready or you’re not.” He bent and touched the line. “Coach doesn’t want to see if you can play. He wants to see if you’ll keep coming back to the can. That’s the program.”" },
    { t: 'p', text: "He meant Crean’s. He meant the basketball program at Indiana University, and nothing else, and Wes heard it anyway: Reid’s word across a lunch tray on Thursday, the word Caroline had been handed over the telephone at two that afternoon and asked to find funny." },
    { t: 'p', text: "He said nothing. Isaiah said, “Go,” and they went." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s6IsaiahProgram: true } } },
    { t: 'p', text: "At six they were done. Wes lay on his back on the hardwood under the basket and looked at the girders for a while. Simone came by on her way to the fountain, with the coffee, and stood over him." },
    { t: 'p', text: "“You were at a cookout,” she said, “with a different girl than the cake.”" },
    { t: 'p', text: "He looked at the girders. “I was.”" },
    { t: 'p', text: "“Mm,” said Simone." },
    { t: 'p', text: "She went back to the table and turned a page. That was all. She had made the observation and entered it, and she did not need anything else from him, and she was going to have it in the gym with them every Tuesday until he did something about it." },
    { t: 'p', text: "At a quarter past six, while he was sitting on the bottom bleacher doing up his laces, the phone went again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "[photo: the refrigerator door in Carmel, a ruled sheet held up by a magnet shaped like Indiana. The day’s box, at the bottom of a column of crossed-out boxes, in black marker capitals: 13 = 283 DAYS]", time: 'Tue 6:15 AM' },
      { from: 'mom', text: "He was up before me. He said you would want the figure. —Mom", time: 'Tue 6:15 AM' }
    ] },
    { t: 'p', text: "Two hundred and eighty-three days. On the sheet in August it had been three hundred and six. Teddy was twelve, and counting down to a ruling at the kitchen table, in the capitals of a boy who meant every one of them." },
    { t: 'p', text: "Wes looked at it for longer than it needed. Then he put the phone in his pocket and walked out into the gray with Isaiah, who had the jug, and Darius, who had both balls under one arm and some of his color back, and Simone, who had the chemistry, and nobody said anything, which at that hour was what the four of them were best at." }
  ],
  next: 'wells_three'
})
