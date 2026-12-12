// S5E04 bed_corners — Fri Jul 2, 2010, 7:30 PM. Upstairs, Maggie's old room (the nine-patch quilt; the periodic table with three elements
// circled; the window onto the swing set: S3E09). Group F. Cap 1,300.
// THE KINCAIDS ASK (DECISIONS): Ellen asks for the fuller Kelsey story. Gentle, plain, not put off. She refers to April's "three
// sentences" (not requoted). She wrote to Pam Arnett (a kind letter back that told her nothing). She asks again, knowingly, whether
// he is all right (April: "Are you?" went unanswered). She asks: was it Hannah (Linda Reyes stopped her in the Marsh by the oranges in
// April; LEDGER: Linda STOPPED her, she did not ring). "No." / "It wasn't Hannah." True.
// c9 s5e04c9_april (whole | what | sentence) -> s5e4April; s5EllenKelseyAsk. True to what Wes believes; FREE OF CAROLINE: no name, no
// "a friend of mine"; in the fullest he says "somebody else" and stops. Ellen does not ask who. hamilton_county's c9 line follows.
// Q2 ADDENDUM: the bill (make_it_up) is BEHIND her Hannah question and is never mentioned: she says only that she believes it less than
// half now and that two mothers can count; his true "no" gets the nod for an answer already worked in the margin. No other name.
// E3 READ (§1.5 #9): s5WesKelseyTold (REAL save: true; told Nora on SR 37, Jun 5, unasked). ONE if-block: set -> he has told it once
// already this summer; unset -> Ellen is the first Kincaid to hear it.
// Ellen's ONE TRUE THING ABOUT KELSEY. DEVIATION: the sheet's "scarf still on the hook" has no Kincaid-house source (the yellow scarf's
// hook was Wes's own, at school, and Kelsey took it back on Mar 10). Replaced with a canon-grounded equivalent that keeps the shape
// ("leaving it there until someone asks"): Teddy's clipboard with her name in pencil, spelled right (S4E09), still on his wall.
// Hospital corners; "be a good host tomorrow." Ellen EXTERIOR only.
// SPENT: "Kelsey ended it. A week ago today. It was my doing."; "Did you see anybody?"; "Is she kind?"; "that spring"; "She thanks
// doors." / the storm door; "I will ask you whether you were kind." / "It was the wrong thing to be."
// NEVER: Caroline's name; the bill; Ellen linking anything; "backup boyfriend"; Nora's confidences as Nora's; Jim.
// Flags: s5EllenKelseyAsk, s5e4April.
PART('bed_corners', {
  title: "Bed Corners",
  location: "Carmel · Maggie’s old room",
  time: 'Fri Jul 2, 2010 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house was empty in the way it was hardly ever empty. His father was at the hospital. Nora was out with Tamsin. Teddy had been driven to the cages with forty dollars in quarters and instructions not to come home until his elbow hurt. The leaf for the table leaned in the hall in its flannel, and in Maggie’s old room his mother had the nine-patch quilt off the bed and folded over the chair, and a fitted sheet in her hands, still creased in squares from the closet." },
    { t: 'p', text: "“Take the far side,” she said." },
    { t: 'p', text: "He took the far side. The periodic table was still on the wall with its three elements circled. Through the window the swing set stood in the long light, put in properly, never taken down. The sheet went on over the corners with that small elastic snap, and she ran her hand down her side of it, flat, the way she smoothed an essay before she marked it." },
    { t: 'p', text: "“In April,” she said, “you gave me three sentences in that kitchen. I took them. You looked like a boy who could carry three and not a fourth, so I didn’t hand you one.” She shook out the top sheet, and it went up between them like a sail and came down. “I wrote to Pam Arnett. She wrote me back a very kind letter that told me nothing at all, which is what I would have written. I asked you in April whether you were all right, and you didn’t answer. I’d like the rest now. I’m not in a hurry. I have two pillowcases.”" },
    { t: 'p', text: "She tucked the foot of the top sheet. She did not look up from it." },
    { t: 'p', text: "“I’ll ask the one I’ve been carrying first, so it’s out of the room. Linda Reyes stopped me by the oranges in April. You have been seen with her daughter since, by me among others, and two mothers can count. I half believed she was the reason. Lately a good deal less than half. I would still rather be told than work it out. Was Hannah the reason?”" },
    { t: 'p', text: "“No,” he said." },
    { t: 'p', text: "She looked up then." },
    { t: 'p', text: "“It wasn’t Hannah.”" },
    { t: 'p', text: "It was true, and she heard that it was. She nodded once, the nod she gave a sum that came out the way she had already added it, and asked for no other name. She picked up a pillow, and put it under her chin to get the case on, the way she had done it every Saturday of his life, and waited with her chin on it." },
    // E3 READ (§1.5 #9): s5WesKelseyTold (real save: true).
    { t: 'if', cond: "has('s5WesKelseyTold')", then: [
      { t: 'p', text: "He had told it once already this summer, start to finish, to Nora, at the wheel on 37, and she had not even asked him for it. He knew how long it was now. He knew, too, which part of it would not be put down in this room, on this bed, tonight." }
    ], else: [
      { t: 'p', text: "He had never told it start to finish to anybody. He did not know how long it was. He knew which part of it would not be put down in this room, on this bed, tonight." }
    ] },
    { t: 'choice', id: 's5e04c9_april', style: 'dialogue', prompt: "*She wants the rest of April. She has a pillow under her chin and nowhere to be.*", options: [
      { tag: 'All of it', text: "Tell her all of it but a name.",
        fx: { flag: { s5e4April: 'whole', s5EllenKelseyAsk: true }, log: "Fri Jul 2. Mom asked for the rest of what happened with Kelsey. I told her all of it, but no name." },
        blocks: [
          { t: 'p', text: "“At the end of March she asked me a question on her floor,” he said. “About where I stood. I told her something that wasn’t true.” He tucked his side. “She found out the way anybody would. It wasn’t one thing. Then her whole family drove up for a supper, at a restaurant, and I didn’t come. I had a reason. It was a good reason. She still sat there next to an empty chair, in front of all of them. She ended it the next morning, and she was right to. A week after that I raised my voice at her on the steps of the Education building, with people going by. I’m not done being ashamed of that.”" },
          { t: 'p', text: "“Where did you stand?” his mother said." },
          { t: 'p', text: "He thought about it, and she let him. “Nearer somebody else,” he said, “than I told her.”" },
          { t: 'p', text: "He stopped there. She let him. She did not ask who. She got the case over the pillow and squared the seam with her thumb, and set it at the head of the bed, and picked up the other one." }
        ] },
      { tag: 'What, not why', text: "Tell her what he did. Not why.",
        fx: { flag: { s5e4April: 'what', s5EllenKelseyAsk: true }, log: "Fri Jul 2. Mom asked for the rest of what happened with Kelsey. I told her what I did, and not why." },
        blocks: [
          { t: 'p', text: "“I told her something that wasn’t true,” he said. “In March. She found out. Her whole family drove up for a supper, and I didn’t come. She sat next to an empty chair. She ended it the next morning, and she was right. A week later I yelled at her on a set of steps on campus. That’s what I did.”" },
          { t: 'p', text: "“And why?”" },
          { t: 'p', text: "“That’s the part I’m keeping.”" },
          { t: 'p', text: "She looked at him over the pillow a while. Then she nodded, the nod for a student who had told her plainly which question he would not be answering, which she respected more than a bad answer, and got the case on." }
        ] },
      { tag: 'One more sentence', text: "“I did that part,” and one more true sentence. No more.",
        fx: { flag: { s5e4April: 'sentence', s5EllenKelseyAsk: true }, log: "Fri Jul 2. Mom asked for the rest of what happened with Kelsey. I gave her one more true sentence, and no more." },
        blocks: [
          { t: 'p', text: "“I did that part,” he said. “I lied to her about something that mattered, and she found out, and she was right to end it.”" },
          { t: 'p', text: "That was all. He heard it land, and heard that it was one sentence longer than April and no longer than that." },
          { t: 'p', text: "His mother waited the length of time she waited at the end of a quiz, for the boy who might still be writing. He was not. She got the case on." }
        ] }
    ] },
    { t: 'p', text: "“Are you all right?” she said. “That one I’m asking twice.”" },
    { t: 'p', text: "“Better than April,” he said. “Not done.”" },
    { t: 'p', text: "“That’ll do for July.” She plumped the pillow with the side of her fist. “I’ll tell you one thing about her, and then I’m finished. Teddy still has her name on his clipboard. On the nail by his window, in pencil. Spelled right. I have not told him to take it down, and I am not going to. When he wants it down, he’ll ask me how, and I’ll show him.”" },
    { t: 'p', text: "He did not have anything to say to that. He could see the clipboard without going down the hall: Teddy at the counter on an April Sunday with the mask pushed up on his head, *She said she would. I wrote her down,* and then the mask coming down. Teddy had not asked how to take it down. Teddy had not asked anything." },
    { t: 'p', text: "He held the corner of the blanket so she could fold the top sheet back over it. They put the quilt on last, between them, and smoothed it flat over the bed where the coats had lain in a row one Sunday in February, more coats than hooks. He did not say so. Neither did she." },
    { t: 'p', text: "“Now.” She came round to his side of the bed. “Our guest is here at two. You will be a good host. You will carry the bag up and set it inside the door and come out again. You will not hover. And you will learn to do this properly, because Connor is the only one of you who ever listened.” She took the loose end of the sheet at the foot, lifted it into a triangle, laid it on the mattress, tucked the hanging part tight under, and let the triangle down over it, flat, a clean forty-five degrees. “Hospital corners. Your turn.”" },
    { t: 'p', text: "He did the other one. It was not as good as hers. She looked at it, and did not redo it, which in that house was a kind of grade." },
    { t: 'p', text: "On her way past him to the door she put her hand on the back of his neck, once, the way she had since he was small enough to reach, and went down to put the leaf in." }
  ],
  next: 'hamilton_county'
});
