// S5E05 three_questions — cap 900. Group E. Wed Jul 14 (the letter arrives) / Sat Jul 17 evening (read; his desk) / Mon Jul 19 6:40 AM
//   (posted in the blue box on Main Street) / Thu Jul 22 (her postcard). Carmel.
// DECISIONS Q6 RUTH ANN IN S5: FRIENDS; no sting, no wistfulness. Ruth Ann: no contractions (letters too); "Wesley", never "Wes".
//   Her hand: blue ballpoint, upright, learned on a slate (ledger). Return address per ledger: R. A. Yoder, rural route, LaGrange County.
//   The man: age and trade only, no name. Caroline in neither letter. ruthann.heat retired.
// Callback: the blue box (S5E04; sc 11 frame 31) — he posts the reply in it and thinks of the box only after he has let go.
// Flags: s5e5ThirdQ (record); s5RuthAnnLetter true. ruthann.bond +1 (fixed, clamped at 25).
PART('three_questions', {
  title: "Three Questions",
  location: "Carmel · the front hall, his room, Main Street",
  time: 'Wed Jul 14, 2010 · 5:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The envelope was on the hall table under the lamp when he came in from the site, on top of the water bill, addressed in blue ballpoint in a hand that stood straight up as if it had been told to: *Mr. Wesley Kincaid.* In the corner, *R. A. Yoder,* a rural route, *LaGrange County.* Nobody else he knew wrote *Mr.* on an envelope and meant it." },
    { t: 'p', text: "He did not open it on Wednesday. Her letters wanted a chair and a lamp and nothing on after, and he did not have a night like that until Saturday." },
    { t: 'card', kind: 'time', text: "SATURDAY · 8:50 PM" },
    { t: 'p', text: "One sheet, both sides, ruled, in the same upright blue. The home news first, in the order she would have given it at a table. The beans had come in heavy and her mother had stopped counting the jars, which her mother had never done. A cousin had a baby girl, seven pounds and an ounce, who had already been taken to evening service and had disapproved of it. Her father had a new saw at the pallet shop and spoke of it at supper as a man speaks of a horse." },
    { t: 'p', text: "Then, without a new paragraph to warn him, the paragraph." },
    { t: 'p', text: "*There is a man from our congregation who has taken to walking me back from evening service. He is twenty-six. He builds cabinets. I am telling you because you would hear it from someone and I would rather it were me. That is how we do it now, I think.*" },
    { t: 'p', text: "And then the weather, as though nothing had been said, and *Your friend, Ruth Ann.*" },
    { t: 'p', text: "He read the paragraph twice. He waited for the place under his ribs where things landed. Something did land there, and it was small and warm, and it was mostly gladness. He sat with that a minute, to be sure it was the whole of it. It was. Whatever there had been in the spring had been settled on a bench, by her, correctly. What was left was the part of him that wanted her walked home by somebody who let her finish." },
    { t: 'p', text: "He took the chapter’s Sheaffer out of the cup on the desk." },
    { t: 'p', text: "Draft one was four lines of being glad for her. It was true and it read like a sympathy card. He tore it in half." },
    { t: 'p', text: "Draft two was a joke about cabinets and whether the man’s drawers closed all the way. He could hear exactly how she would read it: once, without expression, and then set it aside to be forgiven later. He tore it in quarters." },
    { t: 'p', text: "Draft three he did not write about himself at all. *Dear Ruth Ann. Thank you for telling me first. Three questions, and you may answer as few of them as you like.*" },
    { t: 'p', text: "*1. Does he let you finish a sentence?*" },
    { t: 'p', text: "*2. What does he do when he’s wrong?*" },
    { t: 'choice', id: 's5e05m9_third', style: 'action', prompt: "*The third question.*", options: [
      { tag: 'Protective', text: "“Is he kind to people who can’t do anything for him?”",
        fx: { flag: { s5e5ThirdQ: 'kind' }, log: "Sat Jul 17. Ruth Ann wrote that a man walks her home from evening service. I wrote back three questions. The third: is he kind to people who can't do anything for him." },
        blocks: [
          { t: 'p', text: "*3. Is he kind to people who can’t do anything for him?*" }
        ] },
      { tag: 'Practical', text: "“Does he walk at your pace or his?”",
        fx: { flag: { s5e5ThirdQ: 'slow' }, log: "Sat Jul 17. Ruth Ann wrote that a man walks her home from evening service. I wrote back three questions. The third: does he walk at your pace or his." },
        blocks: [
          { t: 'p', text: "*3. Does he walk at your pace or his?*" }
        ] },
      { tag: 'Light', text: "“Does he know when you’re joking?”",
        fx: { flag: { s5e5ThirdQ: 'laugh' }, log: "Sat Jul 17. Ruth Ann wrote that a man walks her home from evening service. I wrote back three questions. The third: does he know when you're joking." },
        blocks: [
          { t: 'p', text: "*3. Does he know when you’re joking? You do. Most people miss it.*" }
        ] }
    ] },
    { t: 'p', text: "He signed it *Wes,* because that was what she did not call him, and it seemed fair that one of them should." },
    { t: 'card', kind: 'time', text: "MONDAY · 6:40 AM" },
    { t: 'p', text: "Main Street at twenty to seven was a man hosing the sidewalk in front of the barbershop and the bank with its blinds still down. He pulled the Accord to the curb with the engine running, got out, opened the slot of the blue box, and let the envelope go." },
    { t: 'p', text: "He had his hand on the lid before he knew it. Then he knew it: this box, this lid, this curb. Frame thirty-one, on Saturday, under Dale’s loupe. A girl in a blue shirt keeping a thing shut a second longer than it needed." },
    { t: 'p', text: "He took his hand off. He got back in the car. Walt would be at the gate at seven, and Walt did not hold with a minute either side of it." },
    { t: 'card', kind: 'time', text: "THURSDAY · 5:30 PM" },
    { t: 'p', text: "A postcard, on the hall table, picture side up: a hayfield in LaGrange County that somebody had paid good money to print. On the back, the same blue, very small, to fit:" },
    { t: 'p', text: "*1. He does. He waits to be certain I have finished, which takes him longer than it takes me.*" },
    { t: 'p', text: "*2. He says so. Slowly. Once, so far, about a fence post.*" },
    { t: 'if', cond: "f.s5e5ThirdQ === 'slow'", then: [
      { t: 'p', text: "*3. Mine. I walk fast. He has had to learn, and he has.*" }
    ], else: [
      { t: 'if', cond: "f.s5e5ThirdQ === 'laugh'", then: [
        { t: 'p', text: "*3. Not always. When he cannot tell, he asks. I find I do not mind being asked.*" }
      ], else: [
        { t: 'p', text: "*3. He drives an old woman of the congregation to Goshen on Tuesdays for her dialysis. She has never once thanked him. I do not believe he has noticed.*" }
      ] }
    ] },
    { t: 'p', text: "And under that, squeezed against the bottom edge where the card ran out:" },
    { t: 'p', text: "*He is kind and he is dull and I am allowed both, Wesley.*" },
    { t: 'p', text: "He laughed out loud in the front hall, alone, at *dull.* Then he read the line again, because it was a perfect sentence and he wanted to watch it work twice, and he stood the card up on his desk against the lamp, hayfield out, where he would see it in the mornings." },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s5RuthAnnLetter: true } } }
  ],
  next: 'cutaway_two'
});
