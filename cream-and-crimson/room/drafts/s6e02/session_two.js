// S6E02 session_two — "Session Two" — standard. Group D. sc 8, target 1,400, cap 1,500.
// Tue Sep 7, 2010, 5:15 AM (Sully's text) and 8:30-11:00 AM. The Wells Library, fourth floor, the seminar room, west windows. Wells study group, fall session 2.
// b1 E1 READ P10 (s6e1Sully number | proud | joke): *207.* and the reply. sully.bond +1 (<35). Tie on by 8:10 (Drew's laminated sheet: rush dress on open-house days).
// b2 the room as Lincoln sets it; roster *YODER, R.A. (NON-VOTING; CUSHION)*, *BY LETTER* ruled through; Ruth Ann IN PERSON (cushion; hospital-volunteer lanyard);
//    "The member is present. The chair notes it. The chair is glad, which is not a category the minutes recognize." Caroline's chair pulled out six inches.
// b3 ★ m5 s6e02m5_tie (fix | ask | house) -> s6e2Tie; ruthann.bond +1 any (<30). Her own remark (she does not know others have reviewed his knots).
//    Ruth Ann: the car was clean again on Saturday; reported three times, thanked for none.
// b4 old business: E1 READ P11 (s6e1Customary hold | argue): the status on Lincoln's sheet. Wes: "Today." Lincoln: "Quite." lincoln.bond +1 (<35).
//    (Agrees with nouns_work's P11 block: hold = no defense tried; argue = he tried "it's the trustees' own word" and lost.)
// b5 Federalist 51; Ruth Ann's best sentence, minuted under *N.V.*
// b6 politics: Ellsworth, "a county that regards the Democrats as a weather event. One does not vote for weather. One reports it and goes indoors."
//    E1 READ P12 (s6e1Ninth hill | young | abstain). m6 s6e02m6_wind (ells | coats | out) -> s6e2Wind; wes.politics -1 / +1 / 0 (within ±10).
//    Ruth Ann: "In LaGrange we do not have Democrats. We have a man named Harold." No poll, ad or debate cited.
// b7 the Fifth Paper: a reader comment under the suspension banner, *any chance this comes back?*; Lincoln declines to discuss it, having raised it to decline. Wes: he'll ask the desk.
// b8 the door: Lincoln, knowingly, on "the capacity of a man with a card" (his own Aug 30 phrase); Ruth Ann invited generally; "a thing with chairs".
// NEVER: Caroline present; the byline; the envelope / post office; a Coats or Ellsworth specific; Ruth Ann contracting.
// Flags: s6Wells2, s6e2Tie, s6e2Wind. fx lincoln +1, ruthann +1, sully +1.
PART('session_two', {
  title: "Session Two",
  location: "Bloomington · the Wells Library, fourth floor, west windows",
  time: 'Tue Sep 7, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At a quarter past five the phone moved on the desk, in the dark, once." },
    // E1 READ (P10: s6e1Sully — the day count and the reply)
    { t: 'if', cond: "f.s6e1Sully === 'joke'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
        { from: 'sully', text: "207. 43 to the banner", time: 'Tue 5:15 AM' },
        { from: 'wes', text: "207.", time: 'Tue 5:16 AM' }
      ] },
      { t: 'p', text: "Sully was still costing out the banner. He had been costing it out for a week, at the rate of one text a morning, and it was going to be enormous." }
    ], else: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
        { from: 'sully', text: "207.", time: 'Tue 5:15 AM' },
        { from: 'wes', text: "207.", time: 'Tue 5:16 AM' }
      ] },
      { t: 'if', cond: "f.s6e1Sully === 'proud'", then: [
        { t: 'p', text: "The number and a full stop. A week ago, across the kitchen table, Wes had said the other thing, and Sully had told the refrigerator that once was the correct number. Wes kept to the ruling. He sent the number back and nothing with it, and it said the same." }
      ], else: [
        { t: 'p', text: "The number and a full stop. It was all there was to say, and they both said it." }
      ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'p', text: "He did not go back to sleep. By ten past eight he had a tie on, because Drew’s laminated sheet, taped to the inside of every door on the third floor, said *RUSH DRESS FROM FIRST CLASS ON OPEN-HOUSE DAYS* in a font Drew had chosen to sound like a statute, and tonight was the first open house." },
    { t: 'card', kind: 'time', text: "8:30 AM · the Wells Library, fourth floor" },
    { t: 'p', text: "Lincoln had set the table. The green thermos at his right hand. Three pencils of the same length. A folder labeled by machine, *SESSION 2 (FALL) — TUESDAY*. The roster squared to the edge of the oak." },
    { t: 'p', text: "Caroline’s chair, second from the end on the window side, was pulled out six inches for the sun, which would not reach it until a quarter to eleven." },
    { t: 'p', text: "And at the foot of the table, on a flat green cushion she had brought from LaGrange County, sat Ruth Ann Yoder, with her hands folded on a library copy of the reading. She was in a plain blue dress and a cardigan. Round her neck, forgotten, she had a lanyard from the hospital that said *VOLUNTEER* on it in purple." },
    { t: 'p', text: "The roster had been amended in pencil. *YODER, R.A. (NON-VOTING; CUSHION).* After it there had been the words *BY LETTER*, and Lincoln had drawn one ruled line through them, neatly, with a straightedge." },
    { t: 'p', text: "“The member is present,” Lincoln said. “The chair notes it.” He made a small mark. “The chair is glad, which is not a category the minutes recognize.”" },
    { t: 'p', text: "“I am glad also,” said Ruth Ann. “You may put me under the same heading.”" },
    { t: 'p', text: "“There is no heading.”" },
    { t: 'p', text: "“Then I am glad without one.”" },
    { t: 'p', text: "“How was the hospital?” Wes said." },
    { t: 'p', text: "“Thorough,” said Ruth Ann. “They oriented us for three mornings. I now know where every fire extinguisher is on four floors, and I have been shown how to wash my hands by a woman who did not believe that I could. I let her show me twice. It seemed to matter to her.”" },
    { t: 'p', text: "She looked at Wes. She looked at him for the time it took her to be sure of something, which in Ruth Ann was not long, and then she said it." },
    { t: 'p', text: "“Your tie is not right, Wes.”" },
    { t: 'choice', id: 's6e02m5_tie', style: 'dialogue', prompt: "“Your tie is not right, Wes.”", options: [
      { tag: 'Hold still', text: "Hold still and let her.",
        fx: { flag: { s6e2Tie: 'fix' }, log: "Tue Sep 7, Wells. Ruth Ann was back in person and said my tie was not right. I held still and let her fix it." },
        blocks: [
          { t: 'p', text: "He held still. Ruth Ann got up off the cushion, came round the end of the table and did it in four movements, without hurry, the way she would have done a halter. Then she went back and sat down." },
          { t: 'p', text: "“My brothers cannot do it either,” she said. “It is not a moral failing.”" }
        ] },
      { tag: 'Ask', text: "“What’s wrong with it?”",
        fx: { flag: { s6e2Tie: 'ask' }, log: "Tue Sep 7, Wells. Ruth Ann was back in person and said my tie was not right. I asked her what was wrong with it." },
        blocks: [
          { t: 'p', text: "“What’s wrong with it?”" },
          { t: 'p', text: "Ruth Ann considered it with her head a little to one side. “It is leaning,” she said. “It looks as though it is listening to something on the left.”" }
        ] },
      { tag: 'Regulation', text: "“It’s regulation. Lindquist laminated a sheet.”",
        fx: { flag: { s6e2Tie: 'house' }, log: "Tue Sep 7, Wells. Ruth Ann was back in person and said my tie was not right. I told her it was house regulation." },
        blocks: [
          { t: 'p', text: "“It’s regulation,” he said. “Lindquist laminated a sheet.”" },
          { t: 'p', text: "“Then the sheet should have included a drawing,” said Ruth Ann." }
        ] }
    ] },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'p', text: "She turned to the head of the table. “I should like to add, Mr. Zhou, that Caroline’s car was clean again on Saturday. I have now reported that three times, by letter, by postscript and in person, and I have been thanked for none of them.”" },
    { t: 'p', text: "Lincoln wrote it down. “The chair thanks the member,” he said, “on behalf of whoever ought to have.” He did not look at Wes. That was how Wes knew he had thought about it." },
    { t: 'p', text: "“Old business,” Lincoln said, and laid a finger on a line of the roster where a single word stood in quotation marks." },
    // E1 READ (P11: s6e1Customary — the status of the adjective on Lincoln's sheet; must agree with nouns_work)
    { t: 'if', cond: "f.s6e1Customary === 'argue'", then: [
      { t: 'p', text: "In the margin beside it, in pencil, it said *argued by Counsel; lost; conveyed (pending).*" },
      { t: 'p', text: "“I minuted the order,” Lincoln said. “The argument is in the record and the loss is in the record. The adjective, I observe, is still in transit. It has been in transit for a week. Parcels from Wenzhou travel faster.”" }
    ], else: [
      { t: 'p', text: "In the margin beside it, in pencil, it said *conveyed (pending).*" },
      { t: 'p', text: "“The adjective,” Lincoln said, “has been in transit for a week. I do not complain. I observe. Parcels from Wenzhou travel faster.”" }
    ] },
    { t: 'p', text: "“Today,” Wes said." },
    { t: 'p', text: "Lincoln looked at him over the thermos for a moment." },
    { t: 'p', text: "“Quite,” he said, and made a mark that was very slightly darker than his other marks." },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "The reading was the Federalist Number Fifty-One, by Counsel’s rotation. They went through it as they went through everything, Wes reading and Lincoln stopping him. Ambition was made to counteract ambition. If men were angels, no government would be necessary. Lincoln liked that sentence a great deal and distrusted it on principle. “It is the only sentence in the papers,” he said, “that begins with a hypothesis its author knows to be false. I find that restful.”" },
    { t: 'p', text: "Ruth Ann, non-voting, said the best thing about it, and said it to her folded hands. “My father says the same of fences. A fence is not for the good cow. It is for the day the good cow has an idea.”" },
    { t: 'p', text: "Lincoln wrote it down in full under a heading he ruled on the spot, *N.V.*, and underlined *idea*." },
    { t: 'p', text: "Then he took up a pencil that was already sharp and began to sharpen it, which was how he came to politics." },
    { t: 'p', text: "“The Senate seat,” he said, to the pencil. “Mr. Ellsworth was a sheriff in Evansville. He is a decent man. I have said so and I say it again. He is asking for the votes of a county that regards the Democrats as a weather event.” He blew the shavings off the point. “One does not vote for weather. One reports it and goes indoors.”" },
    // E1 READ (P12: s6e1Ninth — Lincoln's record of Wes's ninth-district forecast)
    { t: 'if', cond: "f.s6e1Ninth === 'young'", then: [
      { t: 'p', text: "“You have Mr. Young by four,” he went on. “I have it written down. I have the incumbent, as a matter of form, and I find that I should now like the form to win. You will read me the township returns in November, or I will read you yours, standing. The Ambassador holds the stakes. The Senate seat is a separate instrument.”" }
    ], else: [
      { t: 'if', cond: "f.s6e1Ninth === 'abstain'", then: [
        { t: 'p', text: "“You declined to forecast the ninth,” he went on. “I entered the abstention. It does not cover the Senate. An abstention is not an umbrella.”" }
      ], else: [
        { t: 'p', text: "“You have Mr. Hill, barely,” he went on. “I have it written down. You will read me the township returns in November, or I will read you yours, standing. The Senate seat is a separate instrument.”" }
      ] }
    ] },
    { t: 'choice', id: 's6e02m6_wind', style: 'dialogue', prompt: "“A county that regards the Democrats as a weather event.”", options: [
      { tag: 'Ellsworth', text: "“Weather hits. Ellsworth was a sheriff. Sheriffs get votes you don’t count.”",
        fx: { flag: { s6e2Wind: 'ells' }, log: "Tue Sep 7, Wells. Lincoln called the Senate race weather. I stuck up for Ellsworth: sheriffs get votes you don't count." },
        blocks: [
          { t: 'p', text: "“Weather hits,” Wes said. “Ellsworth was a sheriff. Sheriffs get votes you don’t count. Guys who never voted for a Democrat in their life vote for the man who came out when their barn was on fire.”" },
          { t: 'p', text: "“That is an argument,” said Lincoln, writing, “from barns. I will enter it. I do not find it persuasive. I find it touching, which is worse for you.”" },
          { t: 'if', cond: "(s['wes.politics'] || 0) > -10", then: [ { t: 'set', fx: { stat: { 'wes.politics': -1 } } } ] }
        ] },
      { tag: 'Coats', text: "“Coats by nine. You’ve had it since August and I can’t fault it.”",
        fx: { flag: { s6e2Wind: 'coats' }, log: "Tue Sep 7, Wells. Lincoln called the Senate race weather. I said I couldn't fault his Coats-by-nine." },
        blocks: [
          { t: 'p', text: "“Coats by nine,” Wes said. “You’ve had it since August. I can’t fault it.”" },
          { t: 'p', text: "Lincoln was quiet for a second. “It is unsettling,” he said, “to be agreed with before nine in the morning. I will enter it with a mark of caution.”" },
          { t: 'if', cond: "(s['wes.politics'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.politics': 1 } } } ] }
        ] },
      { tag: 'Out', text: "“I’m keeping my money in the ninth.”",
        fx: { flag: { s6e2Wind: 'out' }, log: "Tue Sep 7, Wells. Lincoln called the Senate race weather. I kept out of it; my money stays on the ninth." },
        blocks: [
          { t: 'p', text: "“I’m keeping my money in the ninth.”" },
          { t: 'p', text: "“Counsel declines the Senate.” Lincoln entered it. “Counsel has a portfolio of one district. It is a cautious portfolio. I respect it and expect nothing of it.”" }
        ] }
    ] },
    { t: 'p', text: "“In LaGrange,” Ruth Ann said, “we do not have Democrats. We have a man named Harold.”" },
    { t: 'p', text: "Lincoln wrote that down as well." },
    { t: 'p', text: "Under any other business he produced a single sheet, printed off a screen, and held it at the distance at which he read things he disapproved of. It was the Fifth Paper’s page, the black banner across the top that said it was suspended through fall, and under it, where the page let readers leave a line, one reader had left one." },
    { t: 'p', text: "He read it aloud with its punctuation. “*Any chance this comes back.* Question mark.” He laid the sheet face down. “The chair does not propose to discuss a suspended thing. The chair has brought it up in order to decline to discuss it. That is now done.”" },
    { t: 'p', text: "“I’ll ask the desk,” Wes said." },
    { t: 'p', text: "“Ask whichever desk you like. The chair has raised nothing.” He put the sheet back in the folder, face down, between two other sheets, as if to keep it warm." },
    { t: 'set', fx: { flag: { s6Wells2: true } } },
    { t: 'p', text: "At a quarter to eleven the sun reached the empty chair and lay on the seat, and at eleven Lincoln squared the roster to the edge of the table and stood, with the folder and the thermos under his arm." },
    { t: 'p', text: "At the door he stopped, with his back to them. There was a rush card in his breast pocket. Wes could see the cream edge of it." },
    { t: 'p', text: "“I said on the first day of classes,” Lincoln said, “that I would attend in the capacity of a man with a card. I am informed that there is an event this evening, and that there will be food. This evening is the capacity.” He considered the hallway. “I will be on time. I am telling you so that it is not mistaken for enthusiasm.”" },
    { t: 'p', text: "He went. Ruth Ann was putting her cushion under her arm, and the library book on top of it." },
    { t: 'p', text: "“You should come by the house,” Wes said. “Any time. For a thing, or a dinner. Not just tonight. You’re asked.”" },
    { t: 'p', text: "Ruth Ann gave it the same look she had given the tie." },
    { t: 'p', text: "“I will come to a thing,” she said, “when there is a thing with chairs.”" }
  ],
  next: 'nouns_work'
})
