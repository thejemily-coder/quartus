// S6E08 sixty_five — "Sixty-Five" (sc 12; Group C; target ~700). Sun Oct 17, 2010, 6:10-11:00 AM. The chapter room; CUTAWAY I-65 south; the third floor.
// REV-4: the note is ***GOOD D. ASK HER TWICE.*** ONLY (no TELL YOUR DADDY anywhere; Wes did not tell Tack about teaching on any branch).
//   "Ask her twice." was coined by Tack on the roof (the_roof); the note repeats it in his hand. tack.bond +1 here (< 35) except on s6TackKeep 'can'
//   (the roof already paid that point there), so the episode total is +2 either way.
// CUTAWAY: TACK (exterior; Kaylee, 5, a VOICE on a speakerphone only, family context, nothing romantic anywhere near it). *DADDY AND THE DOZER*.
// Family call 10:40 AM, early (he calls; Ellen: "You're early. Somebody's expecting you at noon."). Teddy 250 (257 on Oct 10). Nora's background
//   line keyed to s6e8TackReal (two_points m7: photo | hello). Jim: one clause, absent (fatherSon held). Ellen is told nothing of Piper or Friday.
// m9 s6e08m9_note (box | door) -> s6TackNote. m10 s6e08m10_jar (now | keep) -> s6e8Jar. Fixed: s6TackKaylee.
PART('sixty_five', {
  title: "Sixty-Five",
  location: "Lambda Nu · the chapter room",
  time: 'Sun Oct 17, 2010 · 6:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He heard the truck start at six. He heard it from the third floor, through the box fan, the way you hear a thing you have been lying awake for: the starter, the catch, a minute of idling while a man let the engine come up to temperature because that was how you treated an engine. Then the Ranger went up Jordan at the speed limit and was gone." },
    { t: 'p', text: "At ten past he went down. The basement was gray from the window wells. The good couch was empty. The blanket had been folded into a square block and set at the end of the cushions by the lamp, the corners squared, tight enough to bounce something off." },
    { t: 'p', text: "On top of the blanket was half of a paper plate. It had been torn across, cleanly, from the stack left over from the tailgate, and there was a ring of grease on one edge of it from an egg. On the clean part, in capitals, in carpenter’s pencil, pressed hard enough to dent the paper:" },
    { t: 'p', text: "***GOOD D. ASK HER TWICE.***" },
    { t: 'p', text: "That was all of it. No name at the bottom. Indiana had won by two yesterday and held on through the last forty-seven seconds, and a man had watched every one of them from the student section. Then he had sat on a roof and said a thing once, and here it was again in his own hand, in case it had not taken." },
    { t: 'choice', id: 's6e08m9_note', style: 'action', prompt: "Half a paper plate, in carpenter’s pencil.", options: [
      { tag: 'The box', text: "It goes in the Hamilton’s box.",
        fx: { flag: { s6TackNote: 'box' }, log: "Sun Oct 17. Tack left at six and left a note on the folded blanket. I put it in the Hamilton's box." },
        blocks: [
          { t: 'p', text: "He took it upstairs and folded it once, grease side in, and put it in the Hamilton’s box in the desk drawer, where the watch slept when it was not on him, which was never. The box had been empty for a long time. It was not now." }
        ] },
      { tag: 'The door', text: "It goes on the inside of your door, under the tape.",
        fx: { flag: { s6TackNote: 'door' }, log: "Sun Oct 17. Tack left at six and left a note on the folded blanket. I put it up on the inside of my door." },
        blocks: [
          { t: 'p', text: "He took it upstairs and put it up on the inside of his door with one of Drew’s pushpins, at eye level, at the height where the tape said KINCAID on the other side. Outside the door the house had his name. Inside it, now, it had the instructions." }
        ] }
    ] },
    { t: 'if', cond: "f.s6TackKeep !== 'can' && (s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "CUTAWAY · 7:40 AM · I-65 South, below Columbus" },
    { t: 'p', text: "First light on the interstate, flat and pink over the fields. A Ford Ranger in the right lane at the limit. On the dash, a blue Kentucky cap, and a folded card in a child’s crayon, ***DADDY AND THE DOZER.*** At the on-ramp past Seymour the truck leaned and the card slid toward the windshield, and a hand came up off the wheel and put it back where it had been, and went back to the wheel." },
    { t: 'p', text: "A flip phone lay open on the bench seat, in the place where a jar had ridden north. It was on speaker. A small voice came out of it, just awake, with cereal somewhere near it." },
    { t: 'p', text: "“Is he good?”" },
    { t: 'p', text: "“He’s good, baby. He’s got a big house. He’s in trouble. The good kind. Mostly.”" },
    { t: 'p', text: "“What’s mostly?”" },
    { t: 'p', text: "“Mostly’s most of it. Eat your cereal.”" },
    { t: 'p', text: "The truck went on south. The sign for Louisville came up white, and he did not hurry toward it." },
    { t: 'set', fx: { flag: { s6TackKaylee: true } } },
    { t: 'card', kind: 'time', text: "10:40 AM · the third floor" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "mom · calling", time: 'Sun 10:40 AM' }
    ] },
    { t: 'p', text: "His mother picked up on the first ring." },
    { t: 'p', text: "“You’re early,” she said. “Somebody’s expecting you at noon.”" },
    { t: 'p', text: "It was not a question, and he did not make it one. He could hear the pad by the phone and her green pen not writing anything on it. She said his father was at the hospital until one and would be sorry. Then the extension clicked." },
    { t: 'p', text: "“Two fifty,” said Teddy." },
    { t: 'p', text: "“Hello, Teddy.”" },
    { t: 'p', text: "“Hello. Two fifty. It ends in a zero, so I’m saying it twice.” Behind him, down the hall, a door opened." },
    { t: 'if', cond: "f.s6e8TackReal === 'photo'", then: [
      { t: 'p', text: "“Ask him if Tack ate the hot dog,” Nora’s voice said, from nowhere in particular. “The whole thing. I need it for the record.”" },
      { t: 'p', text: "“Tell her it’s classified,” Wes said." }
    ], else: [
      { t: 'if', cond: "f.s6e8TackReal === 'hello'", then: [
        { t: 'p', text: "“Tell him the photographer says hello back,” Nora’s voice said, from nowhere in particular. “Tell him the photographer would like an actual photograph next time.”" },
        { t: 'p', text: "“He’s gone,” Wes said. “He left at six. I’ll tell him Sunday.”" }
      ] }
    ] },
    { t: 'p', text: "The door shut. His mother came back on." },
    { t: 'p', text: "He looked at the desk. The jar was where he had put it on Friday, under Nora’s print, with the gingham and the tape and the two words in carpenter’s pencil." },
    { t: 'choice', id: 's6e08m10_jar', style: 'dialogue', prompt: "A quart jar on your desk with her name on it.", options: [
      { tag: 'Now', text: "You tell your mother now.",
        fx: { flag: { s6e8Jar: 'now' }, log: "Sun Oct 17, the family call. I told Mom about the jar from Clarksville." },
        blocks: [
          { t: 'p', text: "“There’s a jar,” he said. “From Clarksville. Tack’s daughter’s mother sent it. It’s got your name on it. I’m not allowed to open it, and I’m not allowed to say what’s in it, because I wasn’t told. It comes home at Thanksgiving.”" },
          { t: 'p', text: "There was a short silence in Carmel." },
          { t: 'p', text: "“A jar with my name on it,” his mother said, “from a woman I’ve never met.” He heard the green pen start to move. “I’ll have to bring something worthy.”" }
        ] },
      { tag: 'Keep', text: "It keeps till Thanksgiving.",
        fx: { flag: { s6e8Jar: 'keep' }, log: "Sun Oct 17, the family call. I didn't mention the jar. It keeps till Thanksgiving." },
        blocks: [
          { t: 'p', text: "He did not say anything about it. It had been driven three hundred miles belted in like a passenger so that it could arrive. He turned it on the desk so that the lid faced the wall, and let it keep." }
        ] }
    ] },
    { t: 'p', text: "His mother said to eat something, and he said he would, and she told him she loved him, and he said it back. It was ten to eleven." },
    { t: 'p', text: "He put on a clean shirt. Not a good one. He had been told not to dress up, and he was going to do exactly as he was told." }
  ],
  next: 'first'
});
