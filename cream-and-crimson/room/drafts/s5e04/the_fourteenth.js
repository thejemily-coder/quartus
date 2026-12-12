// S5E04 the_fourteenth — TIER-1 (Hannah; non-sexual). Cap 700. Stamp: THREE DAYS EARLIER (the cold open is Thu Jun 17).
// Mon Jun 14, 2010, 6:20 PM. The Reyes side door, Noblesville; the Camry nose out. A TELLING, NOT A NIGHT (she is on nights).
// The 72-hour rule's second half: the Jun 9 text told her; this is the saying of it, standing. No name, no detail. She asks nothing about north.
// E3 READ §1.5 #13 (ONE if-block): her first line keys to f.s5e3Told (order | aloud | rule). Canon = rule ("rule: speedway, last night. monday in person.").
// m1 s5e04m1_order (order | one | long) -> s5HannahDoor14. Her receiving word is NEW: "Countersigned." (not "logged", not "okay").
// Callbacks used (per §4.5): "Tell them you were found." (Wes to Beto: "I was found."; no owner named); his Jun 9 text quoted back (canon: "monday in person"); "Monday exists." once.
// SPENT, not reused: logged; Speedway girl; Names make me fair; drive safe. monday after.; the knuckles to his jaw (here: the Camry's roof).
// NEVER: sex; a kiss; who is north; Caroline's name; Piper's name; nostalgia; her brothers.
PART('the_fourteenth', {
  title: "The Fourteenth",
  location: "Noblesville · the Reyes house, the side door",
  time: 'Mon Jun 14, 2010 · 6:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "THREE DAYS EARLIER" },
    { t: 'p', text: "Monday the slab took him back without comment. The mat was where he had left it on Thursday and so was the wire, and by ten his hands had stopped being a tourist’s. At the water break Beto sat down on the cooler, which meant nobody else was getting a drink until he had finished, and looked at him for some time." },
    { t: 'p', text: "“Doc. What you do with your Friday?”" },
    { t: 'p', text: "“I was found,” Wes said." },
    { t: 'p', text: "Beto turned that over. It appeared to satisfy him in every particular. “Doc,” he said, and got up off the cooler. That was the whole exchange, and it got about the slab by lunch." },
    { t: 'card', kind: 'time', text: "6:20 PM · Morse Reservoir" },
    { t: 'p', text: "The Camry stood in the drive with its nose out. Hannah was in the side doorway in her uniform trousers and the gray shirt, with her hair wet down her back and half a banana in her hand, eating on her feet like a horse. Her bag was on the step. She went in at seven." },
    // E3 READ §1.5 #13 — keyed to the wording of his Wed Jun 9 text (s5e3Told). Canon: 'rule'.
    { t: 'if', cond: "f.s5e3Told === 'aloud'", then: [
      { t: 'p', text: "“You said out loud,” she said, round the banana. “So.”" }
    ], else: [
      { t: 'if', cond: "f.s5e3Told === 'rule'", then: [
        { t: 'p', text: "“Rule,” she said, round the banana. “Monday in person. It’s Monday. Go.”" }
      ], else: [
        { t: 'p', text: "“In order,” she said, round the banana. “You wrote it down, so go.”" }
      ] }
    ] },
    { t: 'p', text: "He had come straight from the site. He stood on the gravel in his boots with his hands at his sides, because that was how he had decided this part was done." },
    { t: 'choice', id: 's5e04m1_order', style: 'dialogue', prompt: "*She had it in writing already. This was the other half.*", options: [
      { tag: 'In order', text: "Two sentences, in the order they happened.",
        fx: { flag: { s5HannahDoor14: 'order' }, log: "Mon Jun 14, Hannah's side door. Told her in person, in order: Speedway on Tuesday, the second time; north Thursday to Sunday." },
        blocks: [
          { t: 'p', text: "“Tuesday I was in Speedway. That’s the second time,” he said. “Thursday I drove north, and I came back yesterday.”" },
          { t: 'p', text: "She chewed and swallowed. She had let him get to the end of both without helping." }
        ] },
      { tag: 'One sentence', text: "One sentence. Then wait.",
        fx: { flag: { s5HannahDoor14: 'one' }, log: "Mon Jun 14, Hannah's side door. Told her in person in one sentence, and waited: Speedway Tuesday, the second time; north Thursday to Sunday." },
        blocks: [
          { t: 'p', text: "“Tuesday was Speedway, the second time, and Thursday to Sunday I was north.”" },
          { t: 'p', text: "He stopped there and waited. She let him wait for the length of the banana. It was not unkind. She was seeing whether he would decorate it, and he did not." }
        ] },
      { tag: 'Ask', text: "“You want the long form?”",
        fx: { flag: { s5HannahDoor14: 'long' }, log: "Mon Jun 14, Hannah's side door. Offered her the long form. There wasn't one. Told her in person: Speedway Tuesday, the second time; north Thursday to Sunday." },
        blocks: [
          { t: 'p', text: "“You want the long form?”" },
          { t: 'p', text: "“Is there a long form?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Then don’t advertise.” She waved the banana at him to go on." },
          { t: 'p', text: "“Tuesday. Speedway. Second time. Then north, Thursday to Sunday.”" }
        ] }
    ] },
    { t: 'p', text: "“Countersigned,” Hannah said." },
    { t: 'p', text: "It was a new word. She had plainly had it ready since Wednesday. A text was one signature, and a rule like hers wanted two, and she had now seen him put the second one on with his face. She folded the banana peel in thirds and looked him over once, boots to hair, as she would have looked over anybody who had been four days somewhere. She asked nothing about north. Whatever she saw, it went into the chart without a remark, and he was grateful and did not say so." },
    { t: 'p', text: "“I’m on nights this week. Days the twenty-first.” She picked up the bag. “So Monday exists.”" },
    { t: 'p', text: "“The twenty-first.”" },
    { t: 'p', text: "She went past him to the Camry and threw the bag across to the passenger seat. Then, with the door open, she reached up and knocked two knuckles on the roof of the car, twice, not on him, and got in. The belt sang its minute. She pulled out round the Accord without looking at it and went to work." },
    { t: 'p', text: "He stood in the Reyes drive a little longer than the errand required. It had taken four minutes. He had not known a thing could be that short and be finished." }
  ],
  next: 'make_it_up'
});
