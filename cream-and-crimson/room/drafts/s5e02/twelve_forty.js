// S5E02 twelve_forty — "Twelve-Forty" — Fri May 28, 11:10 PM – Sat May 29, 1:05 AM, the Kincaid kitchen. pov wes. Heat 0.
// Curfew (16, summer): midnight. At eleven Jim looks at the clock and the stairs; Wes says he'll be up anyway; "Hm."; the fourth stair.
// He sits where she sat for him on May 16; oils boots that don't need it; the Hendersons' sprinkler at 11:45; midnight; 12:20.
// 12:40: Tamsin Reilly's hand-me-down car; Nora through the keypad, army jacket, D40, fixer on her fingers (Merriman's; Dale lets the
// Saturday kids print late on Fridays). c8 s5e02c8_curfew ("It's twelve-forty, Nor." / "Who drove?" / slide her the plate). He LOSES on
// every road in about four moves: the board (*N. — MERRIMAN'S, LATE*, purple); who she was with; the print (the sprinkler, lit from under,
// every drop a wire); "I have a ledger." Then: "I'm not telling you his name. It's mine..." / "That's *my* okay." / "I'm borrowing it." /
// "You're always borrowing it." "Did Dad wait up?" / "No. I did." / "Then it's handled. Don't tell him the time." He doesn't.
// The print stays on the table on a dish towel (seam to #103: a saucer on each corner). The light under the door at the top goes out.
// NEVER: the name; "boyfriend"; darkroom jokes; Wes winning; Wes telling Jim; April 2008 named; the ask. Nora 16, Tamsin 16, the boy 17.
// Flags s5e2Curfew, s5NoraCurfew, s5NoraCrush. fx nora.trust +1 (cap 25).
PART('twelve_forty', {
  title: "Twelve-Forty",
  location: "Carmel · the Kincaid kitchen",
  time: 'Fri May 28, 2010 · 11:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Curfew for a sixteen-year-old in this house, in the summer, was midnight. It had been midnight for Maggie, and for Connor, and for Wes, and it would be midnight for Teddy, who had already been told so and had asked for it in writing. Nobody had ever argued with it successfully." },
    { t: 'p', text: "At eleven his father came through the kitchen in his reading glasses to put a mug in the sink. He looked at the clock on the stove. He looked at the stairs, and at the keypad by the mudroom door, and at the clock again. He had rounds at six." },
    { t: 'p', text: "“I’m going to be up anyway,” Wes said." },
    { t: 'p', text: "His father looked at him. It was the look he had given the stack behind the trailer, the Thursday before, from the rail: a long one, level, giving away nothing about what it was measuring. Wes held still for it." },
    { t: 'p', text: "“Hm,” said Jim, and went up. The fourth stair complained under him." },
    { t: 'card', kind: 'time', text: "11:10 PM" },
    { t: 'p', text: "He sat at the kitchen table, in the chair where Nora had sat for him two weeks ago with a contact sheet and a loupe, under the same low lamp. He had the boots with him, and the tin of mink oil, and the dish towel he had ruined, and he oiled the boots. They did not need it. He had done them Sunday and they were dark and soft as a glove. He did them again, because his hands wanted something to do that was not checking the phone." },
    { t: 'p', text: "At 11:45 the Hendersons’ sprinkler came on across the circle, the way it did every night all summer, with a cough and then a hiss, and the little green lights in their beds came on under it. He heard it through the window over the sink and looked at the clock." },
    { t: 'p', text: "Midnight." },
        { t: 'p', text: "12:20. He took out the phone and looked at her name in it and put it back. He was going to be very calm and very reasonable, the way Connor was reasonable, in person, and she was going to see that he was right, because he was." },
    { t: 'p', text: "At 12:40 there were headlights in the drive." },
    { t: 'p', text: "It was Tamsin Reilly’s car, a hand-me-down Corolla the color of weak tea with a parking sticker on the back window from a school none of them went to. Voices; a door; a laugh, not Nora’s. The car backed out slowly, like a car that knew it was late." },
    { t: 'p', text: "The keypad beeped four times in the mudroom: the same four numbers since he was nine. The garage door did not go up; she had come in by the side. Then Nora was in the kitchen doorway in the army jacket with the D40 round her neck on its borrowed strap, and her fingers were stained at the tips and smelled, even from the table, faintly of vinegar. Fixer. She saw him, and the boots, and the clock behind him, without turning her head." },
    { t: 'p', text: "She did not look surprised. She looked like somebody arriving at a meeting she had seen on the calendar." },
    { t: 'p', text: "There was a plate on the counter under foil, with a strip of masking tape on it and an *N.* in green. Their mother’s. He had moved it to the counter himself at nine so it would not sit in the oven and dry out." },
    { t: 'choice', id: 's5e02c8_curfew', style: 'dialogue', prompt: "*12:40.*", options: [
      { tag: 'The clock', text: "“It’s twelve-forty, Nor.”",
        fx: { flag: { s5e2Curfew: 'clock', s5NoraCurfew: true }, log: "Sat May 29, 12:40 AM. I waited up for Nora so Dad wouldn't have to. I told her it was twelve-forty. I lost." },
        blocks: [
          { t: 'p', text: "“It’s twelve-forty, Nor.”" },
          { t: 'p', text: "“I know what time it is. I have a phone, and the car has a clock, and Tamsin says it every four minutes like a cuckoo.” She put her bag down on a chair. “It’s forty minutes. Go ahead. I’ll wait.”" },
          { t: 'p', text: "So he went ahead. Forty minutes. A phone in her pocket that she had not used. Dad standing in this kitchen at eleven looking at the stove clock like it owed him money." }
        ] },
      { tag: 'Who drove', text: "“Who drove?”",
        fx: { flag: { s5e2Curfew: 'drove', s5NoraCurfew: true }, log: "Sat May 29, 12:40 AM. I waited up for Nora so Dad wouldn't have to. I asked who drove. I lost." },
        blocks: [
          { t: 'p', text: "“Who drove?”" },
          { t: 'p', text: "“Tamsin. Who drives at the speed limit and signals into our driveway. You watched her do it. You were at the window.” She put her bag down on a chair. “That’s not the question you’re asking. Ask the one you’re asking.”" },
          { t: 'p', text: "So he asked it. It was forty minutes. She had a phone in her pocket that she had not used. Dad had stood in this kitchen at eleven looking at the stove clock like it owed him money." }
        ] },
      { tag: 'The plate', text: "Say nothing. Slide her the plate.",
        fx: { flag: { s5e2Curfew: 'plate', s5NoraCurfew: true }, log: "Sat May 29, 12:40 AM. I waited up for Nora so Dad wouldn't have to. I didn't say anything; I slid her the plate. I lost anyway." },
        blocks: [
          { t: 'p', text: "He did not say anything. He reached behind him and took the plate off the counter, foil and all, and slid it down the table to the place across from him, and let that be the opening statement." },
          { t: 'p', text: "Nora looked at the plate. She looked at him. “That’s Mom’s move,” she said. “You don’t have the hands for it.” She did not sit down. She put her bag on a chair. “Say it. You’ve been sitting here since eleven building it. I can see the scaffolding.”" },
          { t: 'p', text: "So he said it. Forty minutes. A phone she had not used. Dad at eleven looking at the stove clock like it owed him money." }
        ] }
    ] },
    { t: 'p', text: "He lost." },
    { t: 'p', text: "He lost the way he had lost to their father at sixteen, except faster, because she had better material and did not waste any of it." },
    { t: 'p', text: "“Read the board,” she said." },
    { t: 'p', text: "He had not read the board. He got up and read it now. Down in the bottom left, small, in purple, since four o’clock that afternoon: ***N. — MERRIMAN’S, LATE.***" },
    { t: 'p', text: "“I was where I said I’d be,” said Nora. “That’s one.” She held up a finger with fixer on it. “I was with who I said I’d be with. Tamsin, and Dale, and the Saturday kids. He lets the Saturday kids print late on Fridays if they clean the trays. We lost the time in the dark. That’s where you lose it; there’s no clock in there on purpose; Dale took it down. That’s two.”" },
    { t: 'p', text: "“You could have—”" },
    { t: 'p', text: "“I was making a thing.” She unbuttoned the inside pocket of the army jacket. “That’s three.”" },
    { t: 'p', text: "She took out a print. It was a five by seven, still damp, curling a little at one corner; she had carried it home flat against her chest between two sheets of blotter, the whole way, like a letter. She took the clean dish towel off the oven handle, moved the boots down the table without asking, and laid the towel flat and laid the print down on it, face up, in the light, the way you put an exhibit in front of a jury." },
    { t: 'p', text: "It was the Hendersons’ sprinkler. At night. She had shot it from the curb, from low down, with the garden lights in the beds coming up from underneath, so that every drop of water hanging in the air had a line of light through it, and the whole arc of it stood there against the dark like something built. Like wire. Like a thing somebody had tied, crossing by crossing, so it would hold." },
    { t: 'p', text: "He looked at it for a long time. He had looked at that sprinkler every night of his life and had never once seen it." },
    { t: 'p', text: "It was the best thing she had ever made. He knew that the way you know a pitch has left the park before anybody else has turned around. She was not looking at the print. She was looking at him looking at it." },
    { t: 'p', text: "“And four,” Nora said, quieter. “You came home at one in the morning two Saturdays ago with a face on, and I let it go. I didn’t ask you where. I didn’t ask you who. I’m not billing you for that. I’m saying I have a ledger.”" },
    { t: 'p', text: "He had nothing. He opened his mouth and found that there was nothing in it, and shut it again. She had kept the receipt and was choosing, in front of him, not to cash it." },
    { t: 'p', text: "Then, because he had already lost and had nothing left to lose it with, he asked the one thing he had promised himself in the Accord on Tuesday that he would not ask." },
    { t: 'p', text: "“Was the guy with the light meter there?”" },
    { t: 'p', text: "“Lots of people were there.”" },
    { t: 'p', text: "“Nor.”" },
    { t: 'p', text: "She looked at him. She did not look annoyed, or embarrassed, or sixteen. She looked like somebody standing in a doorway making sure of the lock." },
    { t: 'p', text: "“I’m not telling you his name,” Nora said. “It’s mine. I’ve had about four things in my life that were mine before they were everybody’s. This is going to be one.”" },
    { t: 'p', text: "It was said without any heat at all. That was what got him. He heard, under it, something that was not about a boy at a film counter. He did not touch it. He left it exactly where she had put it." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“That’s *my* okay.”" },
    { t: 'p', text: "“I’m borrowing it.”" },
    { t: 'p', text: "“You’re always borrowing it.” But the corner of her mouth went, the way it went for things that were not smiles, and she took the plate he had saved her and the fork from the rack and ate standing up at the counter, fast, cold, the whole thing, like a person who had been in a dark room since four without noticing she was hungry." },
    { t: 'set', fx: { flag: { s5NoraCrush: true } } },
    { t: 'p', text: "She rinsed the plate. She left the print where it was, on the dish towel, under the lamp." },
    { t: 'p', text: "“It has to dry flat,” she said. “Nobody touch it. Tell Teddy. Tell Mom. Put something on the corners if it starts to go.”" },
    { t: 'p', text: "At the foot of the stairs she stopped, one hand on the newel post, and turned half round." },
    { t: 'p', text: "“Did Dad wait up?”" },
    { t: 'p', text: "“No,” Wes said. “I did.”" },
    { t: 'p', text: "Nora considered that. She looked at the boots on the table, and the towel under her print, and him." },
    { t: 'p', text: "“Then it’s handled,” she said. “Don’t tell him the time.”" },
    { t: 'p', text: "She went up. She knew which stair complained and stepped over it." },
    { t: 'p', text: "He did not tell him. He knew already that he would not; he had known it, he thought, since eleven, when he had said he would be up anyway and his father had looked at him for a long time and gone to bed." },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "The print curled at one corner while he watched. He got four saucers out of the cupboard, the small ones from the set nobody used, and put one on each corner, gently, the way you would weigh down a map on a windy day, and stood back. The sprinkler stood there on the kitchen table in the lamplight, every drop a wire." },
    { t: 'p', text: "Upstairs a strip of light went out under Nora’s door. He saw it from the foot of the stairs, where he had come to turn off the hall lamp. A minute later, at the top of the stairs, at the end, the strip of light under his parents’ door went out too." },
    { t: 'p', text: "He went up, and stepped over the fourth stair." }
  ],
  next: 'a_friends_family'
});
