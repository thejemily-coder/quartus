// S4E01 cold_open — "After Two" — TIER-1 (Group B, Kelsey). Wed Mar 10, 2:10 - 2:24 PM. Heat 0. SEASON FOUR PREMIERE.
// POV: Kelsey, close third (the only Kelsey-POV block of the episode), with the last two paragraphs cut to Wes and the card.
// Lambda Nu: the front walk on Jordan Avenue, the front door (Sully, "Twenty-six," a Coke), the front hall (Tack's Pine-Sol), the hooks.
// THE HOOK (a re-read; NO ledger): her yellow scarf where she left it last night; on the next hook, Wes's coat. A half second; she does
// not know why she looked. She takes the scarf. The camel coat is not named; the narration does not say where it hung. Her interior
// does not go past the half second. She is unbothered, sincerely.
// The sticker: canon (S3E10 oscars/coat_hook) puts it on the INSIDE of her left wrist; the sheet says "back of her wrist". Canon wins.
// s4e1c1_hook (s4e1Hook night|empty|floor; all true; no meter). The index card, verbatim: BIRTHDAY PART TWO. 7:00 PM. TETER. BRING
// NOTHING. (sidewalkQ 'secret': time and place only.) s4e1m1_seven (s4e1Seven after|bring|salute). The kiss; the pledge with the vacuum.
// She never says "Kincaid" or "Carmel" (canon). Ends on Wes, the card, four and a half hours.
PART('cold_open', {
  title: "After Two",
  location: "Phi Lambda Nu · the front walk, the front hall",
  time: 'Wed Mar 10, 2010 · 2:10 PM',
  pov: 'kelsey',
  heat: 0,
  blocks: [
    { t: 'p', text: "At ten past two by her Razr, which she checked at the curb and then again at the bottom of the steps in case the curb had been wrong, Kelsey Arnett came up the Lambda Nu walk on Jordan Avenue at the pace of somebody who has said *after two* to a boy on a porch and intends to be held to it." },
    { t: 'p', text: "She had a backpack on one shoulder and the sky-blue hoodie on, the one with the letters, which she had now been allowed to wear for five days and wore the way you wear a medal you are still a little surprised by. Her hair was up in the knot she put it in for labs. On the inside of her left wrist the sunflower’s price sticker was on its sixth day. It had been through three showers and a birthday party and had given up being straight, and nothing else. It was clearly going to outlive her." },
    { t: 'p', text: "She had twenty minutes. In the bottom of the backpack, under a reader and her lab goggles, there was a stack of index cards in a rubber band, numbered, which she had numbered twice." },
    { t: 'p', text: "The front door opened before she got to it. Sully was coming out with a can of Coke, and he stopped in the door and held it for her with his whole arm, the way the Lambdas held doors, as if the door might change its mind." },
    { t: 'p', text: "“Twenty-six,” Sully said. He did not say it to her. He said it to the porch, or the afternoon, or the Coke." },
    { t: 'p', text: "She did not know what it was twenty-six of. She had never known what any of Sully’s numbers were of. She cheered for it anyway, because it was a number and it was going up." },
    { t: 'p', text: "“Twenty-six! *Yes!* Thank you!” This last to the door, which she patted on her way past, on the frame, as you pat a horse." },
    { t: 'p', text: "Sully raised the Coke an inch and went on down the steps into the nice day." },
    { t: 'card', kind: 'location', text: "The front hall" },
    { t: 'p', text: "The front hall smelled of Pine-Sol, which meant Tack had been through it with a mop at some hour of the morning when the rest of the house was unconscious. You could tell how good a party had been by how hard the floor smelled the next day, and the floor smelled *excellent.*" },
    { t: 'p', text: "The hooks were where they always were, the iron row on its board by the door. Most of them were empty in the daytime. The mug that said LINCOLN was hung by its handle on the end one, where Tack had hung it last night for somebody to find." },
    { t: 'p', text: "Her scarf was on its hook. The yellow one, the long one, right where she had left it when she had run out of here at eleven-thirty with Lindsay leaning on the horn, and she had been in bed at Teter before she thought, *My scarf,* and been too happy to care." },
    { t: 'p', text: "On the next hook was Wes’s coat." },
    { t: 'p', text: "She looked at it. It was a half second, maybe; the scarf on one hook and his coat on the hook beside it, the shoulders of it hanging down a little slack the way his coats always hung, as if they were tired. She did not know why she looked at it. There was nothing to look at. It was a coat on a hook." },
    { t: 'p', text: "She took the scarf." },
    { t: 'p', text: "She was winding it round her neck, twice, and then a third time for luck, when she heard him on the stairs." },
    { t: 'p', text: "He came down from the second floor two steps at a time and slowed down at the landing when he saw her, which she liked, she liked very much that he still slowed down. He had on a clean shirt, the blue one, and his hair was damp at the back. He had texted her at seven, *slept in the bunker. tack made the couch like a hospital,* and she had sent back nine exclamation points and gone to practicum in room nine with no voice left at all." },
    { t: 'p', text: "“It’s after two,” she said. “Look at the clock. Look at it. Arnett is *on time.*”" },
    { t: 'p', text: "“Arnett is ten minutes after two.”" },
    { t: 'p', text: "“Which is *after* two. That’s what after *means.*” She got the last of the scarf tucked in and gave the end a flip over her shoulder, and looked past him at the hook, and said the thing that had come into her head, because that was her whole policy." },
    { t: 'p', text: "“Since when do you use a *hook?* You’re a floor guy. Your coat lives on the floor. I’ve *seen* your floor.”" },
    { t: 'choice', id: 's4e1c1_hook', style: 'dialogue', prompt: "*Since when do you use a hook?*", options: [
      { tag: 'True', text: "“Since last night.”",
        fx: { flag: { s4e1Hook: 'night' }, log: "Wed Mar 10. Kelsey asked since when I use a hook. Since last night." },
        blocks: [
          { t: 'p', text: "“Since last night.”" },
          { t: 'p', text: "“Growth.” She nodded at him seriously, as if he had told her he had started flossing. “Nineteen looks *good* on you, bud. One day and you’re hanging things up. By twenty you’ll own a hamper.”" }
        ] },
      { tag: 'Plain', text: "“It was empty.”",
        fx: { flag: { s4e1Hook: 'empty' }, log: "Wed Mar 10. Kelsey asked about the hook. It was empty." },
        blocks: [
          { t: 'p', text: "“It was empty.”" },
          { t: 'p', text: "“Well, now it’s *yours.*” She reached past him and gave the empty iron a little congratulatory flick with one finger, so it rang. “Look at you. Owning a hook. A man of property.”" }
        ] },
      { tag: 'Joke', text: "“Isaiah says I’m a floor guy. I’m rehabilitating.”",
        fx: { flag: { s4e1Hook: 'floor' }, log: "Wed Mar 10. Told Kelsey I'm rehabilitating. Isaiah's word, floor guy." },
        blocks: [
          { t: 'p', text: "“Isaiah says I’m a floor guy. I’m rehabilitating.”" },
          { t: 'p', text: "“Tell Isaiah he’s right and I’m proud of him.” She thought about it. “Tell him I’m proud of *you* too. But mostly him. He’s the one who has to *live* with it.”" }
        ] }
    ] },
    { t: 'p', text: "Then she remembered what she was there for, and her whole face changed into the face she made before a serve, and she put her hand into the front pocket of the hoodie and brought out an index card and held it up between two fingers, an inch from his nose, the way a process server holds up a subpoena on television, so there could be no argument later about whether he had been served." },
    { t: 'p', text: "It was written in purple marker, in capitals, with the letters gone over twice so they would be fat." },
    { t: 'p', text: "***BIRTHDAY PART TWO. 7:00 PM. TETER. BRING NOTHING.***" },
    { t: 'p', text: "“Seven,” he said." },
    { t: 'p', text: "“I said *after* two. Seven is after two. Seven is *extremely* after two.” She ticked it off on her fingers. “I have class at two-thirty. I have a lab until five-fifteen, which is three hours of a whole dead *frog.* And I need the room, to *myself,* to do things to it, and Bree’s at Shayna’s, because it’s Wednesday. So.” She put the card into his shirt pocket and patted it flat. “Seven.”" },
    { t: 'p', text: "“Don’t tell me the rest.”" },
    { t: 'p', text: "“You *asked* me not to. On Third Street. On the *sidewalk.* And I had to stand there and *not tell you,* which was the hardest thing I have ever done, and I was a *pledge.*” She put her hand on her heart. “I’m a woman of my word, bud. You get a time and a place. You get *nothing* else. You don’t even get a hint.” A pause. “It’s a good one. That’s not a hint. That’s a fact.”" },
    { t: 'choice', id: 's4e1m1_seven', style: 'dialogue', prompt: "*Seven. Teter. Bring nothing.*", options: [
      { tag: 'Agree', text: "“Seven is after two.”",
        fx: { flag: { s4e1Seven: 'after' } },
        blocks: [
          { t: 'p', text: "“Seven is after two.”" },
          { t: 'p', text: "“*Thank* you.” She said it to him and also, in passing, to the ceiling, as if the ceiling had been the one arguing." }
        ] },
      { tag: 'Offer', text: "“Can I bring—”",
        fx: { flag: { s4e1Seven: 'bring' } },
        blocks: [
          { t: 'p', text: "“Can I bring—”" },
          { t: 'p', text: "“NOTHING.” It came out loud enough that somebody upstairs stopped walking. She tapped his shirt pocket, hard, twice. “It says *nothing.* It’s on the *card.* The card is the *law.* If you bring something I’ll make you eat it.”" }
        ] },
      { tag: 'Salute', text: "Salute.",
        fx: { flag: { s4e1Seven: 'salute' } },
        blocks: [
          { t: 'p', text: "He saluted, heels together, two fingers to his eyebrow." },
          { t: 'p', text: "She saluted back, badly, with the wrong hand and her elbow out and her thumb sticking up like a hitchhiker’s, and held it, because she knew it was bad, until he laughed." }
        ] }
    ] },
    { t: 'p', text: "She looked at the clock on the wall over the stairs. Two-nineteen." },
    { t: 'p', text: "She kissed him anyway. She got a fist into the front of his clean shirt and pulled him down the last inch and kissed him in the front hall, properly, not a front-hall kiss at all, with her scarf coming loose again between them. Behind him a pledge came round the corner from the front room pushing the big upright vacuum, saw them, stopped, and turned round, and pushed the vacuum back the way he had come with great care, as if he were reversing a truck." },
    { t: 'p', text: "“Seven,” she said, against his mouth." },
    { t: 'p', text: "“Seven.”" },
    { t: 'p', text: "“Be hungry.” She was already backing toward the door. “That’s not a hint either. That’s just good advice.” She thanked the door. She went out of it." },
    { t: 'card', kind: 'location', text: "Jordan Avenue" },
    { t: 'p', text: "Down the walk, scarf on, backpack bouncing, into the first nice day of the year, at a run, because she had never in her life walked anywhere she could run. At the curb she turned round and walked backward for three steps and pointed at the house with both hands, at him, as if he were a ball she had called, and then she turned again and went." },
    { t: 'p', text: "He stood in the front hall in the smell of Pine-Sol with the card in his shirt pocket." },
    { t: 'p', text: "He took it out and read it again, though he knew what it said. *BRING NOTHING.* The marker had gone through to the back. It was two twenty-four. He had four and a half hours." }
  ],
  next: 'wednesday_table'
});
