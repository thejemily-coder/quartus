// S6E01 errand — "The Errand" — TIER-1 ★ (DECISIONS S6E01-2). Group A. sc 20, cap 2,000.
// Fri Sep 3, 2010, 8:10 to about 9:05 PM. The Lambda Nu porch; the corner of Jordan and Tenth; State Road 46; Ellettsville (Main Street; shop [M], unnamed).
// c11 s6e01c11_errand (when | qualified | come[noSend]) -> s6e1Errand. No stat fx.
// Caroline's texts in this scene: the errand text and at most one reply. The Saab: top DOWN, radio OFF from the corner on. "Tuesday" said in passing (twice
//   on the page: hers, the shopwoman's); never underlined. The shade rides in his lap, both hands.
// HARD RULES: no route to Rockport Road, no junction named; the shop is not named; he never asks where they are going; nobody raises breakfast, lunch,
//   Reid's retelling or last night; the question is not asked; her hand never on him; no music. One interior sentence (the question) and then none before the gate.
// Caroline exterior only; no contractions. Standing object: the tie-wire.
PART('errand', {
  title: "The Errand",
  location: "Bloomington · North Jordan; State Road 46; Ellettsville, Main Street",
  time: 'Fri Sep 3, 2010 · 8:10 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At ten past eight the house was getting ready for somebody else’s Friday. There was a shower running on every floor. In the front room two sophomores were moving a couch that had been moved on Thursday and moved back that morning, and Rhett stood on the stairs in a towel telling them where it had stood under three administrations. He was on the top step of the porch in a clean shirt. Sully had put a plate in front of him at six and watched him finish it, and since then there had been nothing whatever to do." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Errand. Ellettsville. I need someone to hold a lamp shade.", time: 'Fri 8:10 PM' }
    ] },
    { t: 'p', text: "He read it twice. It was three sentences, and the first of them was one word. Across the street the sun had gone down behind the roofs and left their edges lit." },
    { t: 'p', text: "He had had a question since Chicago; since ten minutes to one that morning he had had no right to ask it; and he was going to get in the car." },
    { t: 'choice', id: 's6e01c11_errand', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', prompt: "*Errand. Ellettsville. I need someone to hold a lamp shade.*", options: [
      { tag: 'Plain', text: "*when*", sms: "when", time: 'Fri 8:11 PM',
        fx: { flag: { s6e1Errand: 'when' }, log: "Fri Sep 3. She had an errand in Ellettsville and wanted a lamp shade held. I asked when." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Now. The corner of Jordan and Tenth. Not your walk.", time: 'Fri 8:11 PM' }
          ] },
          { t: 'p', text: "He was down the steps before the screen had dimmed. He did not go in for anything. There was nothing in the house that he wanted to be asked about." }
        ] },
      { tag: 'Joke', text: "*i’m qualified*", sms: "i’m qualified", time: 'Fri 8:11 PM',
        fx: { flag: { s6e1Errand: 'qualified' }, log: "Fri Sep 3. She had an errand in Ellettsville and wanted a lamp shade held. I said I was qualified." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "You are overqualified. The corner of Jordan and Tenth. Now.", time: 'Fri 8:11 PM' }
          ] },
          { t: 'p', text: "He was down the steps before the screen had dimmed. He did not go in for anything. There was nothing in the house that he wanted to be asked about." }
        ] },
      { tag: 'Go', text: "Don’t answer. Get up and walk toward her house.", noSend: true,
        fx: { flag: { s6e1Errand: 'come' }, log: "Fri Sep 3. She had an errand in Ellettsville and wanted a lamp shade held. I didn’t answer. I went." },
        blocks: [
          { t: 'p', text: "He put the phone in his pocket and went down the steps and turned uphill, toward the hedge. He got four paces. A horn went once behind him, short, like a throat being cleared." },
          { t: 'p', text: "The Saab was at the corner of Tenth, below the house, with its engine running. It had been there, by the look of it, for some little while. He turned round and walked down to it." },
          { t: 'p', text: "“You did not reply,” said Caroline, up through the open top." },
          { t: 'p', text: "“I’m replying.”" },
          { t: 'p', text: "“So I see. It is a slow service, and it was going the wrong way.”" }
        ] }
    ] },
    { t: 'p', text: "The Saab stood at the corner with its top down. It had been washed again; there was still water lying in the seam of the hood. She had on a dark sweater with the sleeves pushed above the elbow, and the gold watch, with the wire through the band. She had one hand on the wheel and the other on the shifter. She watched him come the last ten yards in the mirror, and not over her shoulder." },
    { t: 'p', text: "He got in. The door shut with the sound it had, like the lid of a good suitcase." },
    { t: 'p', text: "“Belt,” said Caroline." },
    { t: 'p', text: "He put it on, and she pulled out. She drove as she did everything, correctly, and a little faster than the people round her. She did not speak of breakfast, or of lunch, or of the night before. Neither did he. A cassette stood half an inch out of the tape deck, and she did not push it in." },
    { t: 'p', text: "“Reid left for the north at six,” said Caroline. She said it as the state of a road is given out." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“He expects to be at the lake by ten. He has asked to be told whether the lamp shade exists.”" },
    { t: 'p', text: "“Does it?”" },
    { t: 'p', text: "“We shall know by nine.”" },
    { t: 'p', text: "She took them round the top of the campus and out, and then they were on 46 going west, in the last of the light. The sun was down. What it had left was laid along the road ahead of them, orange at the bottom and green above, and she drove into it with the visor up. With the top down there was a good deal of wind. She did not raise her voice against it. She pitched it lower, and it carried." },
    { t: 'p', text: "At the last traffic light she took an index card out of the door pocket and handed it across without looking. It was in ink, in her small slanted hand. *16 across the bottom. 11 high. Spider fitter.*" },
    { t: 'p', text: "“What’s a spider fitter?”" },
    { t: 'p', text: "“It is the wire at the top, which sits on the harp. The harp is the brass loop round the bulb. I had both terms over the telephone from a woman who did not expect me to know them, and she was right.”" },
    { t: 'p', text: "“Why Ellettsville?”" },
    { t: 'p', text: "“Because there is a woman there who covers them herself, on a frame. I went to the mall on Monday, and I was shown a hat.”" },
    { t: 'p', text: "“A hat.”" },
    { t: 'p', text: "“It had a fringe. It was the kind of thing that is worn to a christening by the wrong aunt. I telephoned Ellettsville on Tuesday. She asked the height of the harp, and I had to go upstairs and measure it with a ruler from the copy desk, which has picas down one side.”" },
    { t: 'p', text: "She went on about the ruler. He heard the other word. Tuesday had come before Thursday. He held the card by its edges and looked at the road." },
    { t: 'p', text: "The town thinned out. There was a car lot with its flags hanging straight down, and a church with a lit sign, and then fields. Off to the north a high-school field had its lights on, four white towers standing over nothing he could see, and the sound of a band came across the corn a long way behind the beat. The air smelled of dust. It had not rained in three weeks." },
    { t: 'p', text: "“You have gone quiet,” said Caroline." },
    { t: 'p', text: "“I’m reading the card.”" },
    { t: 'p', text: "“It is eight words.”" },
    { t: 'p', text: "“I’m reading it carefully.”" },
    { t: 'p', text: "She let that stand. Her hand went down to the shifter and back to the wheel." },
    { t: 'p', text: "It was seven miles. Coming into Ellettsville the road divided, one street for each direction, and along it stood an old block of limestone storefronts with their dates cut over the doors. They were all dark but one. It had a narrow front and a striped awning rolled up for the night, and at twenty minutes to nine every light in it was on. Through the glass he saw lamp shades hung from the ceiling on strings, forty or fifty of them, at all heights, like a flock of something that had stopped to think." },
    { t: 'card', kind: 'location', text: "ELLETTSVILLE · MAIN STREET · 8:40 PM" },
    { t: 'p', text: "There was a bell on the door. A woman of seventy in a canvas apron sat behind the counter with her glasses pushed up into white hair, doing a crossword in ink. She did not get up. On the counter stood a drum shade in pleated linen, the color of oatmeal, with a paper tag hanging from it on a string. The tag said, in pencil, *Whitlock, Fri.*" },
    { t: 'p', text: "“You called Tuesday,” the woman said. “I said Friday. Here’s Friday.”" },
    { t: 'p', text: "“You have been very good to stay open.”" },
    { t: 'p', text: "“I stayed for the crossword. Look it over before you thank me.”" },
    { t: 'p', text: "Caroline looked it over. She bent and went round the pleats with one fingernail, a quarter-turn at a time, as she went down a column of type for a dropped letter. She turned it up and looked inside at the wire. She set it down and stood back a yard and looked at it from there. He stood by the door with the index card. It took her a full minute, and nobody in the shop hurried her." },
    { t: 'p', text: "“Does it look like a hat?” she said, without turning round." },
    { t: 'p', text: "It was a moment before he understood that he was the one being asked. “It looks like a lamp shade.”" },
    { t: 'p', text: "“That is all I require of it.” She straightened up. “Yes.”" },
    { t: 'p', text: "“Sixty watts,” the woman said. “Not a hundred. You put a hundred under that and you’ll cook my glue.”" },
    { t: 'p', text: "“Sixty.”" },
    { t: 'p', text: "“It for a dorm?”" },
    { t: 'p', text: "“A house.”" },
    { t: 'p', text: "“They all say a house.” She wrote a figure in the margin of the crossword and looked at it. “Fourteen dollars.”" },
    { t: 'p', text: "She paid in cash. She took a ten and four ones out of a flat wallet and counted them onto the counter, face up, all the same way round. The woman put them into a cigar box without counting them again. Then she pulled her glasses down out of her hair and looked across the counter at him for the first time." },
    { t: 'p', text: "“He the lamp?”" },
    { t: 'p', text: "“He is the hands,” said Caroline." },
    { t: 'p', text: "“Mm.” The woman looked at the hands. She did not appear to think much of them, or little. “Well, I don’t wrap these. It’ll crush. Don’t let him set it down on anything.”" },
    { t: 'p', text: "“He will not.”" },
    { t: 'p', text: "On the sidewalk it was nearly dark. A truck went through on the other street. Behind them the lights in the shop went off, one switch at a time, from the back. Caroline turned to him with the shade held out in both hands, level, as an office is conferred." },
    { t: 'p', text: "“It rides in your lap. Both hands. It does not go in the back and it does not go on the floor.”" },
    { t: 'p', text: "He put the index card in his shirt pocket and took it from her. It weighed nothing at all. It was a hoop of wire and a yard of cloth." },
    { t: 'p', text: "It could have been delivered. They both knew." },
    { t: 'p', text: "In the car he sat with it on his knees and a hand at either side of the rim. He could not have reached the door handle without letting go of it. He could not have reached anything. He had been given the one job in Monroe County that took both of a man’s hands and none of his attention, and he noticed that this was so." },
    { t: 'p', text: "She started the engine. She did not turn the radio on. She had not turned it on once since the corner of Tenth." },
    { t: 'p', text: "They went east again. The dark came down properly now, a field at a time. The linen was the palest thing in the car. When a truck came the other way its lights went through the pleats, and the shade lit in his lap from the inside for a second, like a thing already plugged in." },
    { t: 'p', text: "“You are holding it too tightly,” said Caroline. She had not looked." },
    { t: 'p', text: "He eased his hands." },
    { t: 'p', text: "“Now you are not holding it at all.”" },
    { t: 'p', text: "“There’s a middle?”" },
    { t: 'p', text: "“There is nearly always a middle. It is where I should like my lamp shade.”" },
    { t: 'p', text: "He found the middle. A mile went by." },
    { t: 'p', text: "“Is it going on tonight?”" },
    { t: 'p', text: "“It is. I have forty inches of a county school board to read for Monday’s paper, and I have done all my reading since Saturday under a bare bulb, which flatters neither of us.” She changed down for a curve. “I should like to read one page by a decent light before midnight. It does not seem a great deal to want.”" },
    { t: 'p', text: "He looked at the shade and not at her. The wind had dropped with the sun, and it was warm in the car, and she drove with both hands on the wheel." },
    { t: 'p', text: "At the edge of Bloomington there was the turn for campus, with a green sign over it and an arrow. She did not take it." },
    { t: 'p', text: "He watched the sign go by over his right shoulder. He did not ask." }
  ],
  next: 'rockport_road'
});
