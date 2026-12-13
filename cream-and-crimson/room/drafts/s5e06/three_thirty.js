// S5E06 three_thirty — TIER-1 (Jim) — cap 1,600. Group C.
// Mon Aug 2, 2010. The Noblesville site 5:00 AM – 1:30 PM; the Kincaid drive ~2:10 PM; Anderson University, the 3:30 PM practice; home ~6:30 PM. All EDT.
// RULING 2 (beat sheet): Colts camp opened Sun Aug 1 with REPORTING only (no practice); first practices Mon Aug 2, 8:30 AM and 3:30 PM, free,
//   $10 parking, ~5,000 on day one; first camp at Anderson since 1998 (V, s5_period_notes). The dawn footing is why Wes is free by 1:30.
//   1998 = the rookie's camp; the rookie is NOT named and does nothing named (NEVER: a named player doing a named thing).
// Jim: plain, unhurried. Two unsaid things of his are NOT named in narration (POV Wes: Wes does not know Jim saw the bill; NEVER the bill, 847,
//   the parcel, Caroline, Kelsey's name). Wes's unsaid: seven words, one beginning with t (never "teach"). No almost-tell #2 (E7's Odyssey).
// "Hm." = the short one, the receipt (ledger: Jim's Hm varieties). Walt: "It's August and it's already September. Go home." (his June line
//   advanced) + "Son." once. Beto "Doc." (P5). Ellen appears only as "Your mother says..." (schedule only; she is done).
// PROVISIONAL E5 (P5): f.s5e5LunchName (piper | tower | friend) — Beto's one line at the footing. ONE if-block.
// PROVISIONAL E5 (P13): f.s5e5JimKelsey (yes | one | both) — what rides in the Audi. ONE if-block. Jim says nothing about it in any.
// m8 s5e06m8_camp (ask | ninety | feet) -> s5e6Camp. In no option does Jim's first sentence come back. The 1998 number ("Eleven.") is said
//   only when asked (ninety). fatherSon pays 0 by design (24 of 25; E7's kerb holds the last point). Flags: s5e6Camp, s5CampDay.
// Seam C->B: the_map opens at 9:40 PM with a dated card; nothing here runs past the drive home.
PART('three_thirty', {
  title: "Three-Thirty",
  location: "Noblesville · Anderson University",
  time: 'Mon Aug 2, 2010 · 5:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "MONDAY, AUGUST 2 · 5:00 AM · NOBLESVILLE" },
    { t: 'p', text: "They poured the footings by headlamp, to beat the heat. The trucks came in with their lights on and their drums turning, and the chute swung out over the trench, and the concrete went down into the dark in a long gray tongue that steamed a little in the work lights. Chuy had his radio on the form stakes, turned so low it was only a man talking somewhere about the weather, which was going to be ninety-two. Nobody needed a radio to tell them that. By six the air already had a hand on everybody’s neck." },
    // PROVISIONAL E5 (P5) — Beto's one line at the footing keys to f.s5e5LunchName (piper | tower | friend). Provisional: 'piper'. Walt says nothing in any.
    { t: 'if', cond: "f.s5e5LunchName === 'piper'", then: [
      { t: 'p', text: "Beto came down the trench beside him with the vibrator on his shoulder and said, without looking up, “Doc. How’s Piper?” Walt, on the far side of the forms with the clipboard, said nothing, which on a site is a way of hearing everything." }
    ], else: [
      { t: 'if', cond: "f.s5e5LunchName === 'tower'", then: [
        { t: 'p', text: "Beto came down the trench beside him with the vibrator on his shoulder and said, without looking up, “Doc. How’s the tower?” Walt, on the far side of the forms with the clipboard, said nothing, which on a site is a way of hearing everything." }
      ], else: [
        { t: 'p', text: "Beto came down the trench beside him with the vibrator on his shoulder and said, without looking up, “Doc. How’s your friend from school? She still feed people?” Walt, on the far side of the forms with the clipboard, said nothing, which on a site is a way of hearing everything." }
      ] }
    ] },
    { t: 'p', text: "They finished at noon and stripped and cleaned till half past one, and then Walt stood in the middle of the pad with the pen that had never been taken off the clipboard and looked at the sky as if it owed him money. “It’s August and it’s already September,” he said. “Go home.” He passed Wes on the way to the trailer. “Son.”" },
    { t: 'p', text: "His father’s car was in the drive at ten past two on a Monday, which Wes could not remember ever happening on a Monday. The trunk of the Audi was open. There were two folding chairs in it, the green ones from the garage, and his father was standing beside it in a short-sleeved shirt with his reading glasses folded in the pocket, looking at the street." },
    { t: 'p', text: "“Anderson,” his father said. “Three-thirty. Get your hat.”" },
    { t: 'p', text: "On the kitchen counter, under the salt, a sheet of Teddy’s notebook paper in capitals: *AWAY GAME (WESTFIELD). REPORT REQUIRED. BOX SCORE FORM. NO ADJECTIVES. — T.K.* Wes took his old blue cap off the hook in the garage and got in." },
    { t: 'p', text: "State Road 32, east out of Noblesville. Corn on both sides, high now and gone dark green, with the tassels standing up in the heat like they were waiting to be called on. His father drove at the limit with both hands and did not turn the radio on." },
    // PROVISIONAL E5 (P13) — what rides in the Audi keys to f.s5e5JimKelsey (yes | one | both). Provisional: 'yes'. Jim says nothing about it in any.
    { t: 'if', cond: "f.s5e5JimKelsey === 'yes'", then: [
      { t: 'p', text: "The question from the truck in July rode along with them, where it had ridden for three weeks, and the answer Wes had given sat on top of it exactly where he had left it: yes, sir, I did. His father drove like a man who had been told the truth once and had nothing to add to it, and did not intend to find something." }
    ], else: [
      { t: 'if', cond: "f.s5e5JimKelsey === 'one'", then: [
        { t: 'p', text: "The question from the truck in July rode along with them, where it had ridden for three weeks, and so did Wes’s answer: one thing that wasn’t so. His father had not asked which thing. He drove like a man who had decided, somewhere around a fish mailbox, that he was not going to." }
      ], else: [
        { t: 'p', text: "The question from the truck in July rode along with them, where it had ridden for three weeks, and so did Wes’s answer, which had made room for two people. His father’s silence about it had a half inch more room in it than his silences usually did. It was the room you leave on a bench for somebody who isn’t there." }
      ] }
    ] },
    { t: 'p', text: "Somewhere past Lapel his father said, “Denny called. The lake’s down a foot.”" },
    { t: 'p', text: "“What’s he say?”" },
    { t: 'p', text: "“He blames the Corps.”" },
    { t: 'p', text: "That was the whole conversation for eleven miles." },
    { t: 'p', text: "At Anderson a boy in a Colts jersey with a coffee can took ten dollars to let them park in a field of mown hay. There were five thousand people there on a Monday afternoon, in the heat, to watch men practice. They carried the green chairs up the slope above the far field and set them down on a line with everybody else’s, and his father sat in his the way he sat in a pew, forearms on his knees, ready to be asked to stand." },
    { t: 'p', text: "Camp had been in Terre Haute for eleven years. This was the first summer back in Anderson since 1998, and in 1998 his father had brought him here: Wes had been seven, and had sat on his father’s shoulders with his hands in his hair, and had counted a rookie quarterback’s incompletions out loud, one by one, to the whole hillside. He remembered the shoulders and the hair and the counting. He did not remember the number. He knew without asking that his father did." },
    { t: 'p', text: "They watched. Out on the grass the quarterbacks threw and the receivers ran their routes in white and blue, and the crowd made a sound like surf every time a ball was caught. His father did not watch the ball. He watched the offensive linemen, the big slow men at the far end doing their drill against a sled, and he watched them the way he watched a person walk across a parking lot: the hips, the knees, which foot took the weight. Once he said, “The big one on the end’s been carrying that left ankle since he got off the bus.” Wes looked, and could not see it, and then could." },
    { t: 'p', text: "Across the rope, twenty yards down, Cole Mahler sat with his father. Mr. Mahler lifted a hand to Jim. Jim lifted one back. Cole looked at Wes, and Wes looked at Cole, and they had nodded across the aisle at Mass yesterday and there was no need to spend another one." },
    { t: 'p', text: "“Your mother says you’re north again Friday,” his father said." },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“Hm.” The short one. A receipt." },
    { t: 'p', text: "A long drill, the linemen driving the sled ten yards and back and ten yards again, a coach walking beside them with his hands behind him like a man at a wake. The sun came down on the slope like something poured. Wes sat with his elbows on his knees, the same as his father, and found he had a sentence of his own sitting in his mouth. He had been carrying it since June. It was seven words long, and one of the words began with a *t*, and it was not going to be said in a hayfield in Anderson with five thousand people listening." },
    { t: 'p', text: "Then his father said, not looking at him, in the voice he used to begin a sentence he had built ahead of time and carried in from the car: “Wes.”" },
    { t: 'p', text: "A whistle went on the field. Then the horn, long and flat, for the end of the period, and everybody on the hillside stood up at once for no reason anybody could have given, to see the players jog from one field to the other, and stood there in the heat, and sat back down." },
    { t: 'p', text: "When it cleared his father had his forearms on his knees again. He opened his mouth." },
    { t: 'choice', id: 's5e06m8_camp', style: 'dialogue', prompt: "*He had started a sentence. A whistle had taken it.*", options: [
      { tag: 'Ask', text: "“You were going to say something.”",
        fx: { flag: { s5e6Camp: 'ask' }, log: "Mon Aug 2, Colts camp in Anderson. Dad started to say something and a whistle took it. I told him he was going to say something." },
        blocks: [
          { t: 'p', text: "“You were going to say something.”" },
          { t: 'p', text: "His father looked at the field for a while." },
          { t: 'p', text: "“I was going to say watch the left tackle’s feet,” he said." },
          { t: 'p', text: "They both knew that was not what he had been going to say. Neither of them said so. Wes watched the left tackle’s feet." }
        ] },
      { tag: 'Ninety-eight', text: "“You brought me here when I was seven.”",
        fx: { flag: { s5e6Camp: 'ninety' }, log: "Mon Aug 2, Colts camp in Anderson. Dad started to say something and a whistle took it. I said he brought me here when I was seven. He remembered the number." },
        blocks: [
          { t: 'p', text: "“You brought me here when I was seven.”" },
          { t: 'p', text: "“Ninety-eight.” His father did not have to look for it. “Eleven.”" },
          { t: 'p', text: "“Eleven what?”" },
          { t: 'p', text: "“Incompletions. You counted every one. Out loud.” Something happened at the corner of his mouth that was not quite allowed to finish. “Man in front of us turned round and said there was no call to keep count. You told him somebody had to.”" },
          { t: 'p', text: "Wes did not remember that at all. It sounded exactly like him." },
          { t: 'p', text: "“Watch the left tackle’s feet,” his father said." }
        ] },
      { tag: 'His line', text: "“Watch the left tackle’s feet.”",
        fx: { flag: { s5e6Camp: 'feet' }, log: "Mon Aug 2, Colts camp in Anderson. Dad started to say something and a whistle took it. I said his line before he could: watch the left tackle's feet." },
        blocks: [
          { t: 'p', text: "“Watch the left tackle’s feet,” Wes said." },
          { t: 'p', text: "His father turned his head and looked at him, for the first time since the drive, for about as long as it takes a man to read a chart he already knows." },
          { t: 'p', text: "“That’s mine,” he said." },
          { t: 'p', text: "“Yes, sir.”" },
          { t: 'p', text: "“Hm.” And he watched the left tackle’s feet, and so did Wes." }
        ] }
    ] },
    { t: 'p', text: "The first sentence did not come back. They sat in the green chairs until the field emptied and the coaches walked off with their hands behind them, and then they folded the chairs and carried them down through the hay to the car, one each." },
    { t: 'p', text: "Going home, west on 32, the sun was low and straight down the road into the windshield. His father tipped his own visor down against it. Then, without a word, he reached across the car, across Wes, and tipped down the other one too, and had to lean to do it, and drove the rest of the way to Noblesville with his arm back on the wheel as if he had done nothing at all." },
    { t: 'set', fx: { flag: { s5CampDay: true } } }
  ],
  next: 'the_map'
});
