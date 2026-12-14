// S6E04 pencil — "One Note, Two Places" — TIER-1 ★. Group A. sc 9, target 1,400.
// Wed Sep 22, 2010, 4:05–5:00 PM. The Saab, the lot behind Ernie Pyle Hall. Then call #148, 11:35 PM (sits after `roster` in time).
// The column is the SECOND "A Letter from Downstate" by E. Reade (The Lakefront Weekly, Chicago, page eleven; byline known only to Wes): SERIES_CANON / bible §7.4.
//   The sheets carry no byline. The ritual ("Wednesday, in pencil, at your house, with the door open. Thursday, in print, in the car.") is TRANSPOSED this week, and she says so.
// Pohl is GRETCHEN Pohl, the IDS editor (she/her; pencil behind each ear), per the ledger; the sheet's "his parking story" is corrected.
// caroline.jealous +1 (< 40): Bailey's telling reached Kappa Rho by early afternoon. She never says "cover", never says it worked, is never pleased.
// K17 (hers). The planner leaves the car under the pages (s6PlannerOut). He does NOT open it. calls.count +1 (#148).
// NEVER: the planner opened; Caroline pleased about Bailey; the word "cover"; a question about where he was at eight; "Wes" from Caroline.
PART('pencil', {
  title: "One Note, Two Places",
  location: "The navy Saab · the lot behind Ernie Pyle Hall",
  time: 'Wed Sep 22, 2010 · 4:05 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The rule was Wednesday, in pencil, at his house, with the door open; and Thursday, in print, in the car. It was her rule, sixteen days old." },
    { t: 'p', text: "“I have transposed it,” she said. “I am on the desk at five and there is not time to walk to Jordan Avenue and be seen sitting down. So it is Wednesday, in pencil, in the car, and tomorrow in print, at your house, with the door open. It is my rule. I am permitted.”" },
    { t: 'p', text: "The Saab was in the far row of the lot behind Ernie Pyle Hall, nose to a chain-link fence with a vine in it. This row had a dumpster and a bicycle with no front wheel. She had the four sheets on her knee, typed and double-spaced, with her pencil down both margins and the count ringed at the top: *804*. Under the sheets, to write on, she had the brown leather planner. He could see its corner, and an inch of green ribbon." },
    { t: 'p', text: "She held the sheets out to him by the far corner, with the planner under them as a board, and gave him the pencil out of the wire of her notebook. There was no name on the pages. There never was, in pencil. It was the second letter from downstate, and it was about Monday." },
    { t: 'p', text: "*On Monday the recession ended. It had ended fifteen months before, in June of last year, and on Monday a committee of economists in Cambridge, Massachusetts, was able to say so.* She gave the committee its full name and its reasons, and she took no side. The news had reached Indiana the same day, she wrote, and had been received politely." },
    { t: 'p', text: "The fourth paragraph had a roofer in it." },
    { t: 'p', text: "*A man who roofs houses in Hamilton County has worked short weeks since the spring. He is paid for the days he goes up the ladder. He was not consulted in June of last year, and nobody has telephoned him since.*" },
    { t: 'p', text: "He knew the man. He had stood next to him on a roof in Westfield four days ago and been handed shingles by him without a word. Wes read the whole of the next paragraph and made no mark and said nothing." },
    { t: 'p', text: "“You kept him,” he said." },
    { t: 'p', text: "“I kept what you gave me. I did not use his name.”" },
    { t: 'p', text: "“He’d hate it.”" },
    { t: 'p', text: "“He will not see it. It is printed in Chicago, on page eleven, beside an advertisement for futons.” She looked at the fence. “I should like to think that he would hate it accurately.”" },
    { t: 'p', text: "He made two marks. On the second sheet she had *officially* twice in three lines, and he ringed the second one. On the third sheet he drew a pencil line under the last sentence about the roofer, the one about the telephone, and put a question mark beside it." },
    { t: 'p', text: "She took the sheets back and looked." },
    { t: 'p', text: "“You are allowed one note.”" },
    { t: 'p', text: "“It’s one note. It’s in two places.”" },
    { t: 'p', text: "“That is not a thing a note can be.” She struck the second *officially* with one line and wrote nothing over it. Then she put the point of the pencil on his question mark. “No. You think it is a joke at his expense. It is the only sentence in the piece that is at theirs. If I take it out, he is scenery.”" },
    { t: 'p', text: "He read it again. She was right. He had been protecting Garland from a sentence that was on Garland’s side. He rubbed out the question mark with his thumb." },
    { t: 'p', text: "Somebody rapped twice on the roof of the car." },
    { t: 'p', text: "It was Pohl. She was going down the row with a notebook and a pencil behind each ear, counting the permit stickers in the windscreens. Some freshman had filed a parking story, and Gretchen Pohl did not run a freshman’s number until she had walked it. She had not stopped. She had only knocked, as people knock on a desk in passing." },
    { t: 'p', text: "Caroline lowered the window one inch." },
    { t: 'p', text: "“Forty-one, Pohl. I counted on the way in.”" },
    { t: 'p', text: "Pohl wrote it down without breaking step. She looked into the car once. She saw a reporter with pages on her knee and a boy holding a pencil over them, which she saw in that building forty times a day. She did not ask whose pages they were. The window went up." },
    { t: 'p', text: "Caroline squared the sheets and turned the pencil end over end in her fingers, once." },
    { t: 'p', text: "“I understand there were gestures,” she said." },
    { t: 'p', text: "It had been four hours. A girl had stood up at a lunch table in the Union at half past twelve and performed a Tuesday night for the table. It had evidently crossed the row by two." },
    { t: 'p', text: "“I wasn’t the one making them.”" },
    { t: 'p', text: "“No. I am told you ate a fry.”" },
    { t: 'p', text: "It was dry, and it was not cold. Her mouth was not quite straight, and he could not have said which way. She did not ask him one question. She did not say what the table had made of it, or who had sat at the head of it, or what that had been worth. He had said that thing aloud once, in this car, thirteen days ago, and she had never said it back. She did not say it now. She had heard about a girl from somebody with a telephone, and she had come out to a parking lot at four all the same and handed him the pencil." },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "“It was one fry,” he said." },
    { t: 'p', text: "“I do not doubt the figure.”" },
    { t: 'p', text: "She looked in the mirror. Pohl was two rows off, with her back to them." },
    { t: 'p', text: "She put the sheets and the planner up on the dash. Then she leaned across the handbrake and kissed him." },
    { t: 'p', text: "It was daylight, and she did it as if it were not. Her hand went to his jaw. He put his hand to the back of her neck, under her hair, where it was warm from the sun through the glass. She kissed him hard and for a good while, with her mouth open, and when he thought she was finished she was not. The pencil was still in her other hand, and he felt the end of it against his collarbone. The lunch table was somewhere in the kiss, and she did not trouble to keep it out." },
    { t: 'p', text: "A door banged on the far side of the building. It was the newsroom door, the one with the wire in the glass." },
    { t: 'p', text: "She sat back. She put her hand to her collar, and it was straight. She touched her hair, and it was in order. There was nothing to put right, and he watched that annoy her." },
    { t: 'p', text: "“It is ten to five,” she said. She took the stack off the dash and put it in his hands, all of it together. “Take these. Read the end again; it is not right. I shall telephone tonight.”" },
    { t: 'p', text: "She got out. He got out on his side with the pages. She locked the car and looked at him once across the dusty roof of it, and went in by the back door with her bag on her shoulder." },
    { t: 'p', text: "He was across Seventh Street before he felt the board under the pages." },
    { t: 'p', text: "He stopped on the far curb and looked. It was the planner, the brown leather with the green ribbon hanging out of it. She had handed him her whole fall as a thing to write on, and she had not noticed." },
    { t: 'p', text: "He did not open it. There was a Thursday in it with a single letter in the square, and he had never read her book except when she turned it toward him. He tucked the ribbon in and took out his phone." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "i have your planner.", time: 'Wed 5:03 PM' },
      { from: 'CORRECTIONS DESK', text: "You have. Do not bring it here. The side door at Kappa Rho, tomorrow, after two. I am on the desk until six.", time: 'Wed 5:12 PM' }
    ] },
    { t: 'set', fx: { flag: { s6PlannerOut: true } } },
    { t: 'card', kind: 'time', text: "11:35 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 11:35 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He was on his bed with the four sheets on his chest. The planner was in a manila envelope on the desk. The clock radio was on low, on the student station, and he knew whose shift it was." },
    { t: 'p', text: "“I am in my room, and the door is shut,” she said. “I have the end. Listen.”" },
    { t: 'p', text: "She read it as she always did, with no expression at all, so that the sentences had to stand on their own feet." },
    { t: 'p', text: "“‘It is good to have a date. A date can be written on things. When the recovery reaches Hamilton County it will find the date waiting for it, and somebody will show it where to sign.’”" },
    { t: 'p', text: "A song ended on the radio. A girl’s voice came on, close to the microphone, and gave the name of the band and the hour." },
    { t: 'p', text: "“That’s right,” he said. “It’s right now.”" },
    { t: 'p', text: "“It is. I knew it when I had the word *sign*.” He heard her pencil go down on wood. There was a pause. “You have the wireless on.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "She did not ask whose shift it was. She did not ask anything. She listened to it with him for the length of one sentence, from up Jordan and across." },
    { t: 'p', text: "“Goodnight,” he said." },
    { t: 'p', text: "As a rule she said it first, and went. Tonight there was a second of nothing. “Goodnight,” she said, second, for once. She stayed on the line a breath after it." }
  ],
  next: 'roster'
});
