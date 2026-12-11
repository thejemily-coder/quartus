// S4E11 whitlocks — "Whitlock's" — TIER-1 (Wes/Caroline present). Lambda Nu: the porch, the dining room, the kitchen; then Briscoe 4N-12.
// Wed Apr 28, 6:00–7:40 PM, and 9:40–9:43 PM. Wes, Caroline; Colin, Brick, Tack, Sully, Rhett, Teo, Drew.
// The fixture holds: the cook has her order; Rhett's label tape *WHITLOCK'S* on the Kappa seat since Sunday ("I see I have been deeded.").
// DEVIATION: the beat puts the tape on "the glider"; aired E10 makes the Kappa seat a folding chair at the end of the rail with a cushion,
// so the tape goes on that chair. She is as good as ever to everyone; Sully: "Seventy-five." / "The desk has it."; the Erie Canal with
// Drew; she sits ACROSS from Wes; Tack sees a chair. Colin: national's letter over Dale Purvis's signature (financial question closed; good
// standing through 2011); "I have eleven days. I intend to spend them returning things..."; m4 s4e11m4_colin (notgone | madison | glass).
// Brick at the sink (m9 s4e11m9_brick: end | cut): "...I didn't know she was your girlfriend's—" / "She's my friend, Brick." (the public
// line; Wes tired of hearing himself say it; Brick hears only the first; Brick learns nothing of the call). She leaves 7:35: "six hundred
// and an opinion"; "Kincaid. The desk will telephone." 9:40 PM, CALL #88, EARLY: "closing early tonight... while there was a night to say
// it in." He hears what it is. Hands off to `four_n_twelve` (9:58 PM).
// NEVER: a touch; "Wes"; her naming tonight; a brother joking about Ruth Ann in Caroline's hearing; Brick learning what the call was;
// Colin's last chapter; the key; Reid; the ruling. Flags: whitlocksChair, nationalLetter, colinGoodbye, brickApology, earlyCall.
// Stats: calls.count +1 (-> 88).
PART('whitlocks', {
  title: "Whitlock’s",
  location: "Lambda Nu · the porch, the dining room",
  time: 'Wed Apr 28, 2010 · 6:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The Kappa seat had a name now." },
    { t: 'p', text: "It was the folding chair at the end of the porch rail, the one with the cushion on it that nobody had ever admitted to buying. On Sunday afternoon, while the house was still hosing the race off its steps, Rhett had come out in the silk robe with his label maker and run off a strip and pressed it across the top of the chair’s back with his thumb, slowly, as a man lays a wreath. Black on white, in the label maker’s small, square, official capitals:" },
    { t: 'p', text: "***WHITLOCK’S.***" },
    { t: 'p', text: "Since then nobody had called it the Kappa seat. Not once in three days. Wes had noticed, and had not said so, and had decided it was because Rhett liked a joke to run its whole length." },
    { t: 'p', text: "She came up the walk at six with her bag on her shoulder and the camel coat over her arm, though it was much too warm for it. She stopped at the top of the steps and read the tape, with her head a little on one side." },
    { t: 'p', text: "“I see,” said Caroline, “that I have been deeded.”" },
    { t: 'p', text: "“In perpetuity,” said Rhett, from the glider. “I drew it up myself. There’s an easement for Herman.”" },
    { t: 'p', text: "“Then I accept on the dog’s behalf.” She hung the camel coat over the back of it, over the tape, neatly, and went in. Nobody could have told it from last Wednesday. Wes, coming up the steps behind her, could not have told it either, and he tried." },
    { t: 'set', fx: { flag: { whitlocksChair: true } } },
    { t: 'card', kind: 'location', text: "The dining room · 6:10 PM" },
    { t: 'p', text: "The cook had her plate made before she reached the dining room door. It always was by now. Nobody had told the cook; the cook had simply decided, sometime in March, that the girl in the pearls got the end piece and the gravy on the side, and that was law." },
    { t: 'p', text: "She was as good at that table as she had ever been there. She was good to all of it. She asked Teo about the June menu and listened to his answer, which had a spreadsheet in it. Sully came in late from the kitchen, sat down heavily with his bad knee out in the aisle, and she passed him the water pitcher first, before anyone else at that end, without asking him anything at all." },
    { t: 'p', text: "Sully took it. “Seventy-five,” he said, pouring." },
    { t: 'p', text: "“The desk has it,” said Caroline." },
    { t: 'p', text: "Sully nodded once, and drank, and that was the whole of it, and it was enough for Sully." },
    { t: 'p', text: "She argued the Erie Canal with Drew, for form’s sake, since the lodge in Brown County had tabled it on his own motion and he had wanted it back for ten days. She took the side that the canal made New York and he took the side that New York made the canal, and she gave him the last word, which she had never done, and he looked suspicious about it all through dessert." },
    { t: 'p', text: "She sat across from Wes." },
    { t: 'p', text: "Not beside him. Across, two chairs down, with a bowl of green beans between them. A brother from another chapter would have seen nothing; she spoke to him as often as she spoke to anyone, and called him Kincaid, and asked him to pass the salt. He passed it. People sat across from each other at tables all the time. That was what the other side of a table was for." },
    { t: 'p', text: "Tack, from the far end, with his elbows on the table and his fork upright in his fist, looked down the length of it once, at the chair beside Wes with nobody in it, and then at his plate." },
    { t: 'p', text: "Colin stood up before the pie." },
    { t: 'p', text: "He had a single sheet of letterhead in one hand and his reading glasses, which he did not need, halfway down his nose. The table quieted for him the way it had quieted for two years, without being asked." },
    { t: 'p', text: "“A letter from Columbus,” he said. “Over the signature of Mr. Dale Purvis, Director of Risk Management, whom some of you have met and all of you have heard me on the telephone with.” He read one sentence of it aloud, in the voice he kept for documents: “*The review of the chapter’s charter on the financial question is closed, and the chapter is in good standing through the 2011 academic year.*”" },
    { t: 'p', text: "He folded it in thirds and put it in his inside pocket. Teo put both fists in the air. Drew, who had kept the books through the worst of it, put his face in his napkin for a moment and took it out again composed." },
    { t: 'set', fx: { flag: { nationalLetter: true } } },
    { t: 'p', text: "Colin did not sit down." },
    { t: 'p', text: "“I have eleven days,” he said to the table. He said it lightly. He had decided, Wes understood, to say it in small pieces now, so that it would not have to be said in one large one. “I intend to spend them returning things. Books, mostly. Some of you have mine. You know who you are; you have them on your shelves holding up other books. And tonight I am returning the outgoing chair’s good opinion of this house, which I withheld from it in October, and which it has earned back in installments, with interest, and in full.”" },
    { t: 'p', text: "He raised his water glass an inch. The table was very quiet." },
    { t: 'choice', id: 's4e11m4_colin', style: 'dialogue', prompt: "*I have eleven days.*", options: [
      { tag: 'Push back', text: "“You’re not gone yet.”",
        fx: { flag: { colinGoodbye: 'notgone' }, log: "Wed Apr 28, house dinner. Colin started saying goodbye. I told him he's not gone yet." },
        blocks: [
          { t: 'p', text: "“You’re not gone yet,” Wes said." },
          { t: 'p', text: "“No,” Colin agreed. “I am the opposite of gone. I am extremely present, and I have eleven days of opinions.” He looked down the table at him over the glasses, and something in his face eased. “Thank you, Kincaid. That was the correct objection. I shall overrule it in August.”" }
        ] },
      { tag: 'Joke', text: "“Madison’s cold.”",
        fx: { flag: { colinGoodbye: 'madison' }, log: "Wed Apr 28, house dinner. Colin started saying goodbye. I told him Madison's cold." },
        blocks: [
          { t: 'p', text: "“Madison’s cold,” Wes said." },
          { t: 'p', text: "“So I am told. Repeatedly. By this table, since March.” Colin pushed the glasses up into his hair. “I am told the lakes freeze and that this is a selling point. I am told a man can walk across them to the library. I intend to.” The table laughed, and he let it, and sat down in the middle of it, which was what he had wanted." }
        ] },
      { tag: 'Quiet', text: "Raise your glass and say nothing.",
        fx: { flag: { colinGoodbye: 'glass' }, log: "Wed Apr 28, house dinner. Colin started saying goodbye. I raised my glass and said nothing." },
        blocks: [
          { t: 'p', text: "Wes raised his glass the same inch, and said nothing." },
          { t: 'p', text: "Down the table, one at a time and then all together, so did everybody else. Colin looked at thirty water glasses held an inch off a table in a house he had kept standing, and nodded once, as at a vote that had come out the way he had counted it, and sat down." }
        ] }
    ] },
    { t: 'p', text: "He would be gone for a doctorate in Wisconsin in August. By Homecoming he would be a stranger on this porch with a visitor’s parking pass, and he knew it, and was starting to say so in the only way he could stand to." },
    { t: 'card', kind: 'location', text: "The kitchen · 7:10 PM" },
    { t: 'p', text: "Brick was at the sink." },
    { t: 'p', text: "He was rinsing a glass that was clean. He had rinsed it before Wes came in with the stack of plates, and he went on rinsing it after, turning it under the tap, holding it up to the window, finding nothing, rinsing it again." },
    { t: 'p', text: "He had been working up to it since March. In March, at a Monday dinner, he had pointed a meatball down the table and told the house about a girl calling the wall phone at two in the morning, Kincaid in his socks, nineteen minutes, he had timed it. Kelsey Arnett had been sitting at that table with a roll in her hand, laughing at the wall. Brick had laughed with her. Since then things had happened on the steps of the Education building, and Brick had heard about them the way the whole row had, and had worked out what his story had cost." },
    { t: 'p', text: "He turned off the tap." },
    { t: 'p', text: "“Kincaid. That thing I told. At dinner. The phone.” He did not turn round from the window. “With Arnett right there.”" },
    { t: 'choice', id: 's4e11m9_brick', style: 'action', prompt: "*Brick, at the sink.*", options: [
      { tag: 'Let him', text: "Let him get to the end of it.",
        fx: { flag: { brickApology: 'end' }, log: "Wed Apr 28, the kitchen. Brick apologized for the phone story. I let him get to the end of it. \"She's my friend, Brick.\"" },
        blocks: [
          { t: 'p', text: "Wes set the plates down on the counter and waited. It seemed to him that a man who had been working up to something for five weeks was owed the whole length of it." },
          { t: 'p', text: "“I didn’t know,” Brick said to the window. “I didn’t know who she was. I figured a girl, you know, a girl from a class. I didn’t know she was your girlfriend’s—” He stopped, and looked for the word, and there wasn’t one in Huntington. “Whatever she is. The one everybody says Arnett—”" },
          { t: 'p', text: "“She’s my friend, Brick.”" }
        ] },
      { tag: 'Cut in', text: "Cut in.",
        fx: { flag: { brickApology: 'cut' }, log: "Wed Apr 28, the kitchen. Brick apologized for the phone story. I cut in. \"She's my friend, Brick.\"" },
        blocks: [
          { t: 'p', text: "“I didn’t know,” Brick said to the window. “I didn’t know she was your girlfriend’s—”" },
          { t: 'p', text: "“She’s my friend, Brick.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { brickApology: true } } },
    { t: 'p', text: "He said it without any heat at all. It was the public line. It had been the public line since March, on the porch and at the Commons and on the steps of three sorority houses, and it was true in every word, and tonight, in a kitchen that smelled of dish soap and pie, it was also a thing he was tired of hearing himself say." },
    { t: 'p', text: "Brick heard only the first part." },
    { t: 'p', text: "“Right. No. Right. That’s what I—” He turned round at last. His big face was red to the cauliflower ear. “I’m sorry. That’s all. I timed it.” He looked at the Casio on his wrist as if it had done it without him. “I didn’t have to time it.”" },
    { t: 'p', text: "“It’s done, Brick.”" },
    { t: 'p', text: "“Yeah.” Brick turned back to the sink, and turned on the tap, and rinsed the glass again." },
    { t: 'card', kind: 'location', text: "The front door · 7:35 PM" },
    { t: 'p', text: "She left early. She had her bag on her shoulder and the camel coat over her arm again before the pie plates were cleared." },
    { t: 'p', text: "“Eight hundred words,” she told the table, “due tomorrow, and I have six hundred and an opinion. Gentlemen.”" },
    { t: 'p', text: "“Ma’am,” said three pledges, half rising." },
    { t: 'p', text: "Wes was nearest the door, so he walked her to it. She stopped on the sill with the porch behind her and the tape on the chair behind that, white in the last of the light, with her name on it in capitals." },
    { t: 'p', text: "“Kincaid,” she said. “The desk will telephone.”" },
    { t: 'p', text: "She did not say when. She went down the steps at her even pace, the same weight on every step, and down the walk to Jordan, and turned south toward Read." },
    { t: 'card', kind: 'location', text: "Briscoe 4N-12 · 9:40 PM" },
    { t: 'p', text: "He was squaring the room." },
    { t: 'p', text: "He had changed the sheets at eight, as instructed by tape. He had put things away. He still did not know which things, so he had gone on putting them away until the room ran out. Isaiah’s side was already squared and empty, the duffel gone to Indianapolis." },
    { t: 'p', text: "He was standing in the middle of the floor looking at the desk chair, deciding whether a desk chair could be put away, when the phone rang." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 9:40 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { earlyCall: true } } },
    { t: 'p', text: "Corrections Desk. Nine forty. It was two hours and ten minutes before its hour. It had never once rung at nine forty." },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Kincaid. The desk is closing early tonight.” Her voice was pleasant. Behind it was a quiet room, and a desk lamp, and very faintly a keyboard that had stopped. “It has a piece to file, and it means to file it and go to bed.” A small pause. “I wished to say good night while there was a night to say it in.”" },
    { t: 'p', text: "“Good night,” he said." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "The line closed. Fifty-one seconds. He looked at the number on the screen until it went dark." },
    { t: 'p', text: "He heard what it was. It took him the length of standing there to hear it, but he heard it. She had been told, in her own room, with a hairbrush in her hand, where her roommate would be at ten o’clock. And she had arranged it so that at ten minutes to one the phone would not ring in a room where it would have to be answered, or not answered, in front of somebody. She had taken her own hour and moved it out of the way, and called to say so, and made it sound like a deadline." },
    { t: 'p', text: "It was the most considerate thing anybody had done for him all week." },
    { t: 'p', text: "The sheets were clean. The things were put away. He stood in the middle of the room with the phone in his hand for a good deal longer than the call had lasted. Then he put it face up on the desk." }
  ],
  next: 'four_n_twelve'
});
