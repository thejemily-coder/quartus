PART('calendar', {
  title: "January Third",
  location: "The Kincaid house · the front room, the kitchen counter, the stairs, the hall",
  time: 'Sun Dec 20, 2009 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The tree went up because the board said so. *TREE — JIM OFF*, in black, and so his father was off, and a seven-foot Fraser fir stood in the front room in the stand Teddy had brought up from behind the birdhouses, and Guaraldi was on in the kitchen, “Christmas Time Is Here,” the piano one, which came out of its sleeve the day after Thanksgiving and did not go back in until Epiphany." },
    { t: 'p', text: "The Kincaids trimmed in order. Every ornament had a year on its underside in his mother’s Sharpie, and the tree went up the way the years had: 1984 first, at the top, by the angel, and down from there. “It’s a narrative,” his mother said, every year, to whoever was new. “You don’t start a narrative in the middle.” Each child hung their own year. There was one new ornament every December, and it went last, and lowest." },
    { t: 'p', text: "This year the new one was Lincoln. He stood by the box with his hands behind him while the years came out of their tissue: a glass bell with no clapper, a sled with *1985* burned into the runner, a mouse asleep in half a walnut shell. Maggie hung her year and Connor’s too, *for the absent,* and said so. Nora came up from the basement long enough to hang 1993, a felt star from the year she was born, with a face she had added in marker at six, and went back down. Teddy hung 1998 at a height he could reach and was not allowed to move it. Wes found his own in the tissue, 1991, a tin drum the size of a walnut, and hung it at his shoulder, where it went." },
    { t: 'p', text: "His mother put the empty tissue back in the box. “Lincoln. You’re choosing the two thousand nine.”" },
    { t: 'p', text: "Lincoln received it like a commission from a head of state. “By what date?”" },
    { t: 'p', text: "“Wednesday.”" },
    { t: 'p', text: "“Then I will need to understand the collection.” He went for the Nikon and began, with great seriousness, to photograph 1986." },
    { t: 'card', kind: 'location', text: "The kitchen counter · 5:40 PM" },
    { t: 'p', text: "The legal pad lay on the counter by the bread box, column side up. His mother had not hidden it. That was its own sentence." },
    { t: 'p', text: "*1. Feeney (4th).*" },
    { t: 'p', text: "*2. What does “sealed” mean in Ohio.*" },
    { t: 'p', text: "*3. Who answers.*" },
    { t: 'p', text: "*4. N.*" },
    { t: 'if', cond: "f.letterOpened === 'kitchen'", then: [
      { t: 'p', text: "Item four was a single letter. At lunch his sister had read a whole sentence into it, over the top of his chair, and his mother had said that was not what it said, and nobody had erased it since." }
    ], else: [
      { t: 'p', text: "He had not seen the pad before. He read the column top to bottom, and stopped at four, which was one letter and nothing after it. His mother saw him read it from the stove and let him, and did not explain it, and did not turn it over." }
    ] },
    { t: 'p', text: "She tapped the three with her pen." },
    { t: 'p', text: "“Three,” she said. “I’d like to know what you’re leaning toward. I’m not asking you to decide. I’m asking so I can stop deciding for you in my head.”" },
    { t: 'choice', id: 'e5c3_list', style: 'dialogue', prompt: "*Item three. “Who answers.”*", options: [
      { tag: 'His', text: "“I’ll answer it. In my own words.”",
        fx: { flag: { replyLean: 'own' }, log: "Sunday. A legal pad. Item three." },
        blocks: [
          { t: 'p', text: "She wrote *W.* beside the three. Her pen went on moving a moment after the letter was finished, as if it had more to say and had been told no." },
          { t: 'p', text: "“Then you’ll let me read it before it’s mailed. Read. Not change.”" },
          { t: 'p', text: "“Read.”" },
          { t: 'p', text: "“I can do read,” his mother said. Nobody in the kitchen believed her, including her." }
        ] },
      { tag: 'Counsel', text: "“What would Feeney say?”",
        fx: { flag: { replyLean: 'feeney' }, log: "Sunday. A legal pad. Item three." },
        blocks: [
          { t: 'p', text: "“He’d say what he said last time. When a form asks, the answer is no.”" },
          { t: 'p', text: "She heard it come out of her. Her pen stopped." },
          { t: 'p', text: "“…Which is how we got a letter.”" },
          { t: 'p', text: "She wrote *F. (4th)* beside the three, and after it, small, a question mark. It was the first question mark on the pad." }
        ] },
      { tag: 'Hers', text: "“Do what you think is right.”",
        fx: { flag: { replyLean: 'hers' }, log: "Sunday. A legal pad. Item three." },
        blocks: [
          { t: 'p', text: "It was what she had wanted. He saw it reach her, and saw her find that she did not want it after all." },
          { t: 'p', text: "“No. Don’t hand it to me.” She put the pen down. “I’m very good at it. I’d like to be asked to stop.”" },
          { t: 'p', text: "She wrote nothing beside the three." }
        ] }
    ] },
    { t: 'p', text: "Across the kitchen table, behind her, there was a square of red felt and a pair of pinking shears and a slip of paper in Lincoln’s hand with three characters on it. She had been at it since four, in the gaps. She went back to it now, and cut along a line she could not read, very carefully, so as to get it right for him." },
    { t: 'card', kind: 'location', text: "The stairs · 7:15 PM" },
    { t: 'p', text: "Maggie was sitting on the landing with a laundry basket beside her that she was not doing anything with. It was a reason to be on the stairs." },
    { t: 'if', cond: "f.letterOpened === 'garage'", then: [
      { t: 'p', text: "She waited until he was level with her. She did not lower her voice and did not raise it. It was meant for him and for nobody else, and she said it at the volume of a person reading a chart aloud to its owner." },
      { t: 'p', text: "“Nobody asked her then. If this gets answered by a lawyer in Florida, nobody’s asked her twice.”" },
      { t: 'p', text: "He stopped on the step." },
      { t: 'p', text: "“I know.”" },
      { t: 'p', text: "“You know. I’m saying it anyway, so it’s been said in this house by somebody.”" }
    ], else: [
      { t: 'p', text: "She had said her sentence at lunch. She did not say it again. She moved the basket so he could sit, and he sat." }
    ] },
    { t: 'p', text: "“Thanksgiving,” she said. “You asked her. What’d she say?”" },
    { t: 'p', text: "“‘Ask again. Put it on a calendar.’”" },
    { t: 'p', text: "Maggie looked at him the way she looked at a classmate who had the right answer and was waiting for permission to have it." },
    { t: 'p', text: "“Then put it on the calendar, genius.”" },
    { t: 'card', kind: 'location', text: "The basement door" },
    { t: 'p', text: "The red bulb was on over the darkroom door. Their father had plumbed that darkroom in one weekend without a word to anybody. He knocked twice, the family knock." },
    { t: 'p', text: "The door opened four inches. Nora, in the red, with her sleeves pushed up and a smell of fixer coming out round her." },
    { t: 'if', cond: "f.letterOpened === 'kitchen'", then: [
      { t: 'p', text: "“If this is the careful voice,” she said, “I’m printing.”" },
      { t: 'p', text: "“It’s not the careful voice.”" },
      { t: 'p', text: "She kept the door at four inches. She did not shut it either." }
    ], else: [
      { t: 'p', text: "He told her standing on the stairs, in three sentences, what the letter was. A question about one answer on one form. A date to answer it by. Nothing anybody could do until the fourth." },
      { t: 'p', text: "She listened with the door at four inches and her face in the red, and when he was done she said, “Huh.” It was the good one. He had not heard it from her since summer." }
    ] },
    { t: 'p', text: "“You said put it on a calendar.”" },
    { t: 'p', text: "“I said *your* calendar.”" },
    { t: 'p', text: "“I’ve only got the one,” he said. “It’s in the hall.”" },
    { t: 'choice', id: 'e5m2_day', style: 'dialogue', prompt: "*There is a board in the hall with a color for everyone.*", options: [
      { tag: 'Ask', text: "“Pick a day.”",
        fx: { flag: { askDate: 'hers' }, stat: { 'wes.asks': 1 } },
        blocks: [
          { t: 'p', text: "She thought about it with her hand on the door. She took longer than she needed, and let him see her take it." },
          { t: 'p', text: "“January third. It’s a Sunday. People are nicer on Sundays. They’ve just been told to be.”" }
        ] },
      { tag: 'Name it', text: "“January third. Before I go back.”",
        fx: { flag: { askDate: 'his' } },
        blocks: [
          { t: 'p', text: "“Fine.” The door went to five inches. “But I’m writing it. Your threes look like birds.”" }
        ] }
    ] },
    { t: 'p', text: "The door shut. It had a different sound from every other door in the house." },
    { t: 'card', kind: 'time', text: "9:50 PM" },
    { t: 'p', text: "By night there was a new line on the whiteboard, in purple, in Nora’s hand, under the bare nineteen." },
    { t: 'beat', text: "***JAN 3 — ASK.***" },
    { t: 'p', text: "Nobody remarked on it. His mother read it on her way to turn off the porch light. He saw her from the stairs. She stood in front of it longer than a line that short takes to read, with her hand already on the switch, and then she turned the light off and stood there a little longer in the dark." },
    { t: 'card', kind: 'time', text: "10:10 PM" },
    { t: 'p', text: "Headlights swept the front room and the tree in its order. An F-150 in the drive. Then Connor, all six feet four of him, coming in sideways with a duffel and apologizing to the storm door for letting it bang." },
    { t: 'set', fx: { cast: { connor: { name: 'Connor Kincaid', role: 'Brother · Purdue',
        bio: 'The second of the five Kincaids. Six-four, a Purdue senior in mechanical engineering, and apologizes to storm doors. Came home on a Sunday night in an F-150 and gave his room to a guest without being asked: “He’s load-tested it.” Asks “You good?” twice, because the first one never counts.' } } } },
    { t: 'p', text: "He dropped the duffel and hugged Wes. It was a beat too careful, the way it had been for a year and a half and had stopped being at Thanksgiving. It was careful again." },
    { t: 'p', text: "“You good?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“You good?”" },
    { t: 'p', text: "“…Getting there.”" },
    { t: 'p', text: "Connor nodded as if that were a number he could build with. He would not take his room back from Lincoln, who came to the top of the stairs in pajamas to offer it formally. “Nah. Keep it. You’ve load-tested it.” He took the trundle in Teddy’s room instead, and Teddy, who had waited eleven years for a roommate, went up the stairs ahead of him two at a time to make it." },
    { t: 'if', cond: "f.letterOpened === 'kitchen'", then: [
      { t: 'card', kind: 'location', text: "The driveway · 10:25 PM" },
      { t: 'p', text: "Maggie’s Civic was running at the curb with the window down. He had come out with the leftovers she had forgotten on purpose. She took them and did not put it in gear." },
      { t: 'p', text: "“I love her,” she said. “Mom. I’m never going to stop saying it.”" },
      { t: 'p', text: "“I know.”" },
      { t: 'p', text: "“I know you know. I’m saying it to the house.”" },
      { t: 'p', text: "She backed out. Her headlights went across the front window and across the tree, and for a second every year on it was lit at once, top to bottom, and then it was dark again." }
    ], else: [
      { t: 'card', kind: 'location', text: "His bedroom door · 10:30 PM" },
      { t: 'p', text: "His mother knocked and did not come in. She stood in the doorway with one hand on the frame, in her robe, with her glasses off, which made her look like somebody else’s mother." },
      { t: 'p', text: "“I would have liked to be in the room,” she said. “That’s all. I’m not saying I’d earned it.”" },
      { t: 'p', text: "She went before he could answer. He had not been going to be quick enough anyway." }
    ] }
  ],
  next: 'cut_gravel'
});
