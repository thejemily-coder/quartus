// S4E11 session_fifteen — "Sine Die" — TIER-1 (Wes/Caroline present). Wells Library, the fourth floor (west windows, as Session 14;
// the beat header's "east" not used: no notice of change of venue was issued). Tue Apr 27, 7:55–10:20 PM. Wes, Caroline, Ruth Ann, Lincoln.
// THE STATISTICAL EVENT: Wes and Ruth Ann up the west stair at once: "Arrivals... simultaneously. First instance in fifteen sessions...
// Entered without inference." / "The chair observes that a first instance is not a series." / "Thank you, Mr. Zhou. I had wondered how
// it would be written." Owen's 4:52 text under the table (*said it. me. cole's tomorrow.*). Ruth Ann on Lincoln's left, not beside Wes.
// Season return ("fifteen of fifteen"; "absent from a ten o'clock class Monday. Reason not solicited."). PUBLICATIONS: *Tue 4/27. 5:31 PM.
// "HEARD." Nine words.* ("The chair has no further information and seeks none."; Caroline turns a page; the HOLD untouched). Half-sheet:
// the Senate hearing that began at ten (first Item since Saturday); she keeps it under the Hobsbawm. THE RUSH c6 s4e11c6_rush (numbers |
// want | owen): 28%; the title's cost ("Thirty to nothing. I counted."); "bid on the return"; "By whom? I would be the candidate."; Owen;
// "referred to the fall. That is a different drawer." Caroline: "The Ambassador thinks the candidate has just written his own bid."
// m7 s4e11m7_courier (accepts | commencement): INSTALLMENT 3 OF 15, $40, J. R. KINCAID, M.D.; carried on both. "Sine die. The chair thanks
// the table." Caroline first: "eight hundred words due Thursday and a car downstairs"; Reid's Range Rover on Tenth; the east stair.
// NEVER: Lincoln asking about the weekend; "noted"; Ruth Ann and Wes touching or seated together; Caroline remarking on their arrival;
// the HOLD; the author said aloud; a yes from Lincoln; the half-sheet signed; Wes telling the table about IUPD.
// Flags: session15, owenSpoke, raStatEvent, rushUntabled, hearingHeld, installment3, s4e11Rush. Stats: lincoln.bond +1, case.owen +1.
PART('session_fifteen', {
  title: "Sine Die",
  location: "Wells Library · the fourth floor, the west windows",
  time: 'Tue Apr 27, 2010 · 7:55 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had walked over by way of Read, because it was on the way if you were generous about the way. Ruth Ann was coming out of the side door as he passed it, with the blue cushion in its canvas bag and the dented green thermos, and she looked at him and at the walk and said, “You are going to the library,” as a finding, and they went to the library." },
    { t: 'p', text: "They came up the west stair at the same time. There was no help for it; there was one stair, and they were both on it, and the fourth floor rose into view over the top step at the same time for both of them." },
    { t: 'p', text: "Lincoln was at the end of the table in the necktie. The thermos was at his right hand, the three pencils beside it sharpened to one length, and the folder from the label maker: **SESSION 15 (SPRING) — TUESDAY. LAST BEFORE FINALS.** The green Kelley ledger lay open in front of him, and he was already writing. He did not look up." },
    { t: 'p', text: "“Arrivals,” he said, to the ledger. “Member Kincaid and Member Yoder, non-voting. Simultaneously. First instance in fifteen sessions. Prior frequency, zero.” The pencil moved. “Entered without inference.”" },
    { t: 'p', text: "He laid a ruler under the line, and drew a second line under it, and put the ruler away." },
    { t: 'p', text: "“The chair observes that a first instance is not a series.”" },
    { t: 'p', text: "It was the kindest thing he could have done. Wes saw that it was, and saw that Lincoln had worked it out in advance, possibly on paper. Ruth Ann stood at the end of the table with the cushion against her chest." },
    { t: 'p', text: "“Thank you, Mr. Zhou,” she said. “I had wondered how it would be written.”" },
    { t: 'set', fx: { flag: { session15: true, raStatEvent: true } } },
    { t: 'p', text: "Caroline was there first. She was at her own place on the far side, with the Hobsbawm open and a legal pad squared beside it and her pen across the pad. She had watched them come up the stair. It was the stair where, two weeks ago, Ruth Ann had stood and watched Caroline’s face while Caroline watched his." },
    { t: 'p', text: "“Kincaid,” she said. “Ruth Ann.”" },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Good evening, Caroline.”" },
    { t: 'p', text: "Ruth Ann went round the table and set her cushion on the chair at Lincoln’s left, where she had sat for three Tuesdays, and sat on it, and opened the pharmacology to her ribbon. She did not look at Caroline. She was finding her place. Wes took his own chair, at the corner, where it always was. Nothing at the table had moved an inch." },
    { t: 'p', text: "His phone had buzzed on the stair. He looked at it under the table as he sat." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Owen Renner', items: [
      { from: 'Owen Renner', text: "said it. me. cole's tomorrow.", time: '4:52 PM' }
    ] },
    { t: 'set', fx: { flag: { owenSpoke: true, hearingHeld: true } } },
    { t: 'if', cond: "(s['case.owen'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'case.owen': 1 } } } ] },
    { t: 'p', text: "Nothing else. Five words, from a boy who had been found on a landing in October and had spent the spring being spoken for. Wes read it twice and put the phone face down on his thigh and did not answer it here. It was not a thing to answer at a table." },
    { t: 'p', text: "“The chaperone of record calls the session to order,” said Lincoln. “Present: the Ambassador. It is minuted. Present: Counsel. Present: Member, Yoder, R.A., non-voting, with cushion.” He turned a page. “This is the last session before finals. By custom the chair reads the season’s return into the minutes. There is no custom. I began it now.”" },
    { t: 'p', text: "He read it in the voice for temperatures. Fifteen sessions since January. Two held without members, at the bound periodicals, and valid. Mean time of adjournment, ten twenty-six. Thermoses brought by members, eleven, all green. Arguments about railways, four. Problem sets completed at the table by Counsel, nine of fourteen, the fourteenth being completed now, he hoped." },
    { t: 'p', text: "“Attendance of the two named members at the quorum: point eight seven. Attendance of the two named members at each other.” He did not look up. “Fifteen of fifteen.”" },
    { t: 'p', text: "Ruth Ann turned a thin page of the pharmacology." },
    { t: 'p', text: "“A further line. Member Kincaid: absent from a ten o’clock class on Monday. Reason not solicited.”" },
    { t: 'p', text: "He wrote it, and that was all. Wes looked at the top of his head for a second, at the neat part in his hair. Lincoln had a wall in common with him and a class in common with him, and he had put both in the record and asked nothing about either." },
    { t: 'p', text: "Lincoln took the sheet in the plastic sleeve out of the back of the folder. *PUBLICATIONS.* Last week’s pencil line had been inked over. Under it was a new line, in ink, because it was a fact now." },
    { t: 'p', text: "“The Fifth Paper,” he read. “Tuesday, four twenty-seven. Five thirty-one p.m. One word of headline. *HEARD.* Nine words in all.” On the pocket calendar clipped inside the folder, the ringed date that said *HEARING* in his square capitals had been struck through, once, with a ruler. “Nothing since the ninth, then this. The chair has no further information and seeks none.”" },
    { t: 'p', text: "Caroline turned a page of Hobsbawm." },
    { t: 'p', text: "That was all she did. Nobody at the table said anything else about it, and nobody looked at anyone, and Lincoln put the sheet back in its sleeve and the sleeve back in the folder as a man puts a thermometer back in its case." },
    { t: 'card', kind: 'time', text: "8:40 PM" },
    { t: 'p', text: "They worked. His regression, the last one of the term. Her railways, the last chapter. Ruth Ann’s lips moving over the beta-blockers, a finger under each line, and once, very quietly, “Oh, that is clever,” to the book. Out the west windows the light went orange over the parking lot and then went." },
    { t: 'p', text: "A little before nine Caroline’s left hand went under the table." },
    { t: 'p', text: "Nothing above the table changed. He put his hand down into the dark and found the half-sheet held flat between two fingers, and took it, and opened it on his knee. It was the first Item since Saturday." },
    { t: 'p', text: "*Item. A Senate subcommittee began asking a bank’s officers questions at ten o’clock this morning and has not stopped. The witness has now been asked the same question by six senators. The desk recognizes the technique.*" },
    { t: 'p', text: "He wrote under it, against his thigh, with Lincoln’s third pencil." },
    { t: 'p', text: "*Received. The correspondent was raised by the technique. It says Hm between questions.*" },
    { t: 'p', text: "He passed it back under the table. She read it between one page and the next. The corner of her mouth moved. It moved and she let it, for about as long as it takes to read nine words, and then she slid the half-sheet under the Hobsbawm, beneath the book, where her hand rested on it. Not into her bag." },
    { t: 'p', text: "The other half-sheet, last Tuesday’s, the one she still owed him a signature on, was in his wallet. She did not ask for it. He did not take it out." },
    { t: 'card', kind: 'time', text: "9:50 PM" },
    { t: 'p', text: "“New business,” said Lincoln." },
    { t: 'p', text: "Wes put the pencil down. “I move to take the tabled item from the table.”" },
    { t: 'p', text: "Lincoln looked at him over the ledger for the first time all evening. Ruth Ann looked up from the beta-blockers. Caroline did not look up. Her pen stopped on the legal pad." },
    { t: 'p', text: "“For one question,” Lincoln said. “The chair declares the conflict, as previously.” He folded his hands on the ledger. “Counsel may put it.”" },
    { t: 'choice', id: 's4e11c6_rush', style: 'dialogue', prompt: "*The tabled item. One question.*", options: [
      { tag: 'Numbers', text: "“The men who voted are gone.”",
        fx: { flag: { rushUntabled: true, s4e11Rush: 'numbers' }, log: "Tue Apr 27, Wells, Session 15. I took the rush off the table. I put it in numbers: the men who voted are gone." },
        blocks: [
          { t: 'p', text: "“The men who voted in October are leaving,” Wes said. “Not all of them. Enough. You told me it was inside the margin. I want to know if you still think so, because in eleven days it’s a different house.”" },
          { t: 'p', text: "“Counsel has brought the chair its own argument.” Lincoln did not quite smile. “That is unsporting. It is also admissible.”" }
        ] },
      { tag: 'Want', text: "“I want you in the house. Not on a mug.”",
        fx: { flag: { rushUntabled: true, s4e11Rush: 'want' }, log: "Tue Apr 27, Wells, Session 15. I took the rush off the table and told Lincoln I want him in the house, not on a mug." },
        blocks: [
          { t: 'p', text: "“I want you in the house,” Wes said. “Not on a mug. I’ve slept since the last time I asked. It’s September in four months. I’m asking now so it’s on the record before anybody’s had a week.”" },
          { t: 'p', text: "Lincoln looked at him for a while. “The mug,” he said finally, “is load-bearing. I will come to the mug.”" }
        ] },
      { tag: 'Owen', text: "“Owen’s going through in the fall. He shouldn’t go alone.”",
        fx: { flag: { rushUntabled: true, s4e11Rush: 'owen' }, log: "Tue Apr 27, Wells, Session 15. I took the rush off the table. I told Lincoln that Owen's going through in the fall and shouldn't go alone." },
        blocks: [
          { t: 'p', text: "“Owen’s going through in the fall,” Wes said. “He told me the house one was still the fall. He shouldn’t go alone. He’s gone into enough rooms by himself this year.”" },
          { t: 'p', text: "Lincoln was quiet. “Counsel has brought a second candidate to a motion about the first,” he said. “The chair will allow it. The chair was going to raise him regardless.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { rushUntabled: true } } },
    { t: 'p', text: "Lincoln turned to a clean page in the ledger and wrote a heading, and spoke while he wrote." },
    { t: 'p', text: "“It is a statistics question first, so I will answer it first. Thirty-two men voted on October the fifth. Nine of them graduate on May the eighth. The electorate has turned over by twenty-eight percent. Two votes is inside that. I have run it. I ran it on Sunday, and once more this afternoon, in case the house had changed its mind about anybody since Sunday.” He underlined something. “It had not.”" },
    { t: 'p', text: "“Then the cost. I say it is a cost because it is one.” He set the pencil down. “House Statistician. Non-Member. For Life. Thirty to nothing. I counted. A member cannot be a non-member. A title of which I am proud is not a small thing to surrender for a ballot. I want the table to understand that I am not being modest. I am being an accountant.”" },
    { t: 'p', text: "“Understood,” said Caroline, to her legal pad." },
    { t: 'p', text: "“Then the condition. If I am bid, I am bid on the return. On the house as it is in September, and on what it thinks of me then. Not on the motion of Member Kincaid. I would require that to be minuted.”" },
    { t: 'p', text: "“It’ll be minuted,” Wes said." },
    { t: 'p', text: "“By whom?” said Lincoln. “I would be the candidate.”" },
    { t: 'p', text: "Ruth Ann made a sound into the pharmacology. It was nearly a laugh, and it came half a second late, after the rest of them had heard it too." },
    { t: 'p', text: "“And the last.” Lincoln looked out the dark window for a moment, at nothing, at the lights on Tenth. “Mr. Renner stood up today in a room with a Dean in it and spoke for himself. I had it from the third floor at five. Nobody typed him.” He looked back at the ledger. “I should like to stand in a line with a man like that. The chair observes for the record that it has not said yes.”" },
    { t: 'p', text: "He wrote one more line, and read it out." },
    { t: 'p', text: "“The item is removed from the table and referred to the fall.” He capped the pen. “That is a different drawer.”" },
    { t: 'p', text: "Caroline did not look up from her book. But the old warmth got out through the one crack it was allowed this week, and he heard it get out." },
    { t: 'p', text: "“The Ambassador thinks,” she said, “that the candidate has just written his own bid.”" },
    { t: 'p', text: "Lincoln’s ears went faintly red. He did not enter it." },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "From the inside pocket of his blazer he took an envelope, square and white, addressed in block capitals: ***J. R. KINCAID, M.D. — INSTALLMENT 3 OF 15.*** He laid it in front of Wes with two fingers, as he might have laid down a trump." },
    { t: 'p', text: "“Forty dollars. Due the first of May, which is Saturday. You will see your uncle on Saturday. He is a Kincaid; the note is payable to Dr. Kincaid; I have checked, and your uncle is not a doctor. You will see your father in eleven days. The chair requires a courier and a receipt.”" },
    { t: 'choice', id: 's4e11m7_courier', style: 'dialogue', prompt: "*INSTALLMENT 3 OF 15.*", options: [
      { tag: 'Accept', text: "“The courier accepts.”",
        fx: { flag: { installment3: 'accepts' }, log: "Tue Apr 27, Wells. Lincoln gave me installment three for Dad. The courier accepted." },
        blocks: [
          { t: 'p', text: "“The courier accepts.”" },
          { t: 'p', text: "“The courier is in good standing.” Lincoln made a mark. “The courier was on probation in April. I want the record to show the probation has run.”" }
        ] },
      { tag: 'Tease', text: "“Hand it to him yourself at commencement.”",
        fx: { flag: { installment3: 'commencement' }, log: "Tue Apr 27, Wells. Lincoln gave me installment three for Dad. I told him to hand it over himself at commencement, and carried it anyway." },
        blocks: [
          { t: 'p', text: "“Hand it to him yourself at commencement.”" },
          { t: 'p', text: "“Commencement is for persons who are commencing,” Lincoln said, shocked. “On the eighth of May I will be in a statistics final, and then I will be in a lavatory. Neither is a place to collect a debt. Even in Wenzhou. Especially in Wenzhou.” He pushed the envelope one inch further across the table. “The courier is required.”" },
          { t: 'p', text: "Wes took it." }
        ] }
    ] },
    { t: 'p', text: "He put the envelope in the inside pocket of his jacket, against the wallet with the unsigned half-sheet in it." },
    { t: 'card', kind: 'time', text: "10:18 PM" },
    { t: 'p', text: "“Time,” said Lincoln. He squared the folder, and laid the green ledger on top of it, and the three pencils on top of that. He looked at the three of them one after another, for the same length each." },
    { t: 'p', text: "“The session is adjourned, in good order, with all members.” A pause. “That is the fifth week. I have stopped counting it as a series. It is a practice.”" },
    { t: 'p', text: "He seemed about to stand. He did not." },
    { t: 'p', text: "“And because it is the last.” He opened the ledger again, once, to the last written page, and wrote two words, and read them. “*Sine die.*” He looked up. “It means without a day. The body adjourns and names no date to meet again. It is what parliaments say in the summer. The chair thanks the table.”" },
    { t: 'p', text: "He closed the ledger with both hands, the way a man closes a hymnal." },
    { t: 'p', text: "Nobody said anything for a second. Ruth Ann put her hand flat on the cover of the pharmacology. Caroline sat with her pen across the pad, not writing." },
    { t: 'p', text: "Then Caroline stood first." },
    { t: 'p', text: "“The desk has eight hundred words due Thursday,” she said, “and a car downstairs. Good night, all.”" },
    { t: 'p', text: "Through the west windows, four floors down, the Range Rover was at the curb on Tenth with its parking lights on. His house had been in front of a Dean today. He wanted her, and he had come to get her, which was a perfectly reasonable thing for him to want." },
    { t: 'p', text: "She slid the legal pad into her bag. She closed the Hobsbawm on the half-sheet, so that it stayed inside the back cover, and put the book under her arm. “Mr. Zhou. Ruth Ann. Kincaid.” And she went down the east stair, at her even pace, the same weight on every step, and was gone before Ruth Ann had got the cushion zipped into its bag." },
    { t: 'p', text: "Last Tuesday the three of them had walked home down Jordan abreast, and somebody had booed him into a bed of tulips. He stood at the table with his jacket over his arm and listened to her go down." },
    { t: 'p', text: "Lincoln was watching him, and wrote nothing." }
  ],
  next: 'tuesday_notice'
});
