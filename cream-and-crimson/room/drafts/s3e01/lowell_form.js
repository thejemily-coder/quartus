PART('lowell_form', {
  title: "Additional",
  location: "Ballantine Hall · a seventh-floor corridor",
  time: 'Thu Jan 14, 2010 · 10:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.immyS3", then: [
      { t: 'p', text: "He had had two hours of sleep in his own bunk on top of five in somebody else’s. He had had a shower, and eggs. He had a clean shirt on under the good coat, and in the coat a guest-pass stub that he had not thrown away. All his things were where he had left them." }
    ], else: [
      { t: 'p', text: "The photograph of the whiteboard had been printed. His mother had told him so at 8:05, by text, with a period. It was on the board in the kitchen in Carmel by now, forty-one strokes in Lincoln’s hand and a column headed 4 NORTH. He had slept nine hours in his own bunk. He felt like a man with nothing in his pockets that needed explaining." }
    ] },
    { t: 'p', text: "The syllabus on Monday had listed office hours for Thursday, ten to twelve. On his copy, and so far as he could tell on nobody else’s, there was a line in pencil across the top margin. *Thurs. 10:40. — L.* It did not say what for. Lowell did not put his reasons in a margin." },
    { t: 'p', text: "The seventh floor was green linoleum and closed doors, and a bulletin board that still wanted somebody to spend the fall in Florence. Lowell’s door was open. It had the nail in it, with nothing hanging on the nail." },
    { t: 'p', text: "He was at the desk in corduroy with a blue pencil in his hand, reading somebody’s first page. He looked like a man who ought to smoke a pipe. There was no pipe. There was a radiator that ticked, and a window that looked out over the bare woods and the tops of people’s heads, and about nine hundred books, shelved in an order he had never explained to anyone." },
    { t: 'p', text: "“Mr. Kincaid. On the minute. I’m told they teach that at the business school. Don’t sit, it isn’t long.”" },
    { t: 'p', text: "There was a form on the corner of the desk. It was one sheet, and it had been squared to the edge by somebody who meant it to be noticed. Lowell picked it up and held it out across the desk, and Wes took it. He had not asked for anything." },
    { t: 'p', text: "*Declaration of Additional Major.* College of Arts and Sciences. His own name was typed on the first line, with the J., and his ten-digit number under it. Under *Current school* it said *Kelley, pre-business.* Under *Additional major* somebody had typed one word." },
    { t: 'p', text: "*HISTORY.*" },
    { t: 'p', text: "There were three signature lines at the bottom. Two were empty. The middle one, over *Department,* was signed already, in the hand with the flourish. It was dated Monday." },
    { t: 'p', text: "“I sign first,” Lowell said. “I am the slow part, as a rule, and I thought I’d get out of the way.”" },
    { t: 'if', cond: "f.smolensk === 'conceded'", then: [
      { t: 'p', text: "He laid the blue pencil down. “You gave up Smolensk because she was right. Most people give things up because they’re tired. I can work with the first kind.”" }
    ], else: [
      { t: 'p', text: "He laid the blue pencil down. “You were wrong about Smolensk for nine minutes without once getting louder. I can work with that.”" }
    ] },
    { t: 'p', text: "Wes was reading the form again. It was short, and it kept saying the same thing." },
    { t: 'p', text: "“You’re in Kelley,” Lowell said. “I’m not asking you to leave it. I’m asking you to stop pretending this is a hobby.”" },
    { t: 'p', text: "“I didn’t know I was pretending.”" },
    { t: 'p', text: "“You carried a 1935 Caulaincourt into my room on Monday with someone else’s pencil all down the margins, and you’d read the pencil. People with hobbies don’t read the pencil.” He nodded at the sheet. “The top line is yours. The bottom one belongs to an assistant dean, who will sign anything that has me on it, out of fatigue.”" },
    { t: 'p', text: "The radiator ticked. Down the corridor a door opened, and somebody laughed at something in German, and the door shut." },
    { t: 'p', text: "It was one piece of paper. It weighed what paper weighs. He held it by the edges all the same, as he had held the Morrow on Monday." },
    { t: 'choice', id: 'e1c11_form', style: 'action', prompt: "*One line is signed. His is empty, and nobody in the room has a pen out.*", options: [
      { tag: 'Want', text: "Fold it once and pocket it.",
        fx: { stat: { 'wes.want': 1 }, flag: { declForm: 'pocket' }, log: "A form from Lowell." },
        blocks: [
          { t: 'p', text: "He folded it once, across the middle, and ran his thumbnail down the fold. He put it in the coat. It went in with the card, and it was about the same size once it was in there, and stiffer." },
          { t: 'p', text: "“I didn’t say yes,” Wes said." },
          { t: 'p', text: "“You put it in a pocket. That’s the yes that counts in January.” Lowell had the blue pencil again and was looking for his place on somebody’s first page. “The other kind comes in April with a signature on it. I’m in no hurry. I’ve been in no hurry since 1981.”" },
          { t: 'p', text: "“It’s only folded.”" },
          { t: 'p', text: "“Once. I counted. If you meant to lose it, it would be four.”" }
        ] },
      { tag: 'Want', text: "Hand it back.",
        fx: { flag: { declForm: 'back' }, log: "A form from Lowell." },
        blocks: [
          { t: 'p', text: "He read it through once more, to the bottom. Then he held it out across the desk, the right way up for the other man." },
          { t: 'p', text: "“Not yet,” Wes said." },
          { t: 'p', text: "Lowell took it. He did not look let down, and he did not look surprised. He took it as he took back a paper he had already graded. He laid the form on the corner of the desk and squared it to the edge again, with two fingers." },
          { t: 'p', text: "“It lives there. It’s not going anywhere and neither am I, more’s the pity.” He picked up the blue pencil. “You said ‘yet,’ Mr. Kincaid. I didn’t put it in your mouth.”" },
          { t: 'p', text: "“No, sir.”" },
          { t: 'p', text: "“It’s a good word. People build on it.”" }
        ] },
      { tag: 'Want', text: "“Ask me in March.”",
        fx: { flag: { declForm: 'march' }, log: "A form from Lowell." },
        blocks: [
          { t: 'p', text: "“Ask me in March,” Wes said." },
          { t: 'p', text: "“March.”" },
          { t: 'p', text: "Lowell held out his hand for the form and got it. He turned it round on the blotter, and found an ordinary pencil, and wrote in the top margin, in capitals, with the flourish kept out of it: *MARCH.* Then he opened the top drawer on the right and put the form in on top of whatever was there, and shut it." },
          { t: 'p', text: "“I’ll ask in February,” he said. “I’ve met myself.”" },
          { t: 'p', text: "“I said March.”" },
          { t: 'p', text: "“You did, and I wrote it down. You’ll notice I wrote it in pencil.”" }
        ] }
    ] },
    { t: 'p', text: "“Monday,” Lowell said, to the page in front of him. “You march on Moscow or you don’t; I forget which I told you. Read it either way. Shut the door to about there.”" },
    { t: 'p', text: "He shut it to about there." },
    { t: 'p', text: "He took the stairs down, because the elevators in Ballantine were a thing you did to yourself. The seminar room was on his way. The door stood open and the room was empty, with twelve chairs pushed in and the year still on the board. Nobody had wiped it since Monday. He looked under the table. He did not know why he looked. There was nothing under it but a pen cap." },
    { t: 'if', cond: "f.immyBook", then: [
      { t: 'p', text: "He knew where the book was this morning. It was shut on its transfer, at 412, where it belonged." }
    ], else: [
      { t: 'p', text: "The book was on a desk in Collins this morning, open at 412, with the bus transfer in it where it belonged." }
    ] },
    { t: 'p', text: "He went out the front. The steps had been shoveled to the stone, and they were full of people going up. He went down past them. At the bottom step, where a navy coat had turned round on Tuesday, he found that he was walking with one hand flat on the outside of his coat pocket. He took the hand away and went on down the walk." }
  ],
  next: 'reid_jordan'
});
