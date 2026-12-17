// S6E05 session_five — "Session Five" — TIER-1 ★ (DECISIONS S6E05-10: the library is one of the three-plus). Group A. sc 9, target 1,900.
// Tue Sep 28, 2010, 7:40 AM to 5:40 PM. Lambda Nu kitchen; Wells Library fourth floor (session five, 3:30 PM); the upper stacks, 5:25.
// Sully: "Two twenty-eight." (221 last Tuesday.) sully.bond +1 (< 35). The sandwich is from one of his four sisters (ledger: four sisters; no name invented).
// Hannah habit text, FIXED WORDING: Wes 8:20 "bid night. a pledge's friend. she had me figured before i'd done anything." / Hannah 8:31 "people usually do."
// m8 s6e05m8_motion (aye | nay) -> s6e5Motion. Ruth Ann's motion to start at 3:15 FAILS 2-1 either way; she is non-voting: "Noted. Bitterly." ruthann.bond +1 (< 30).
//   Lincoln has a 2:30 that runs in BOTH versions; on *nay* he votes aye from the chair so the motion is recorded with a friend (no flip of fact).
// KNOWLEDGE FIX vs the sheet: Lincoln's titles are "Counsel" = WES and "Ambassador" = CAROLINE (ledger, s6e03 still_standing; s6e04 the_program).
//   So "may a pledge cite himself" is put to Wes, and the answer is Wes's.
// Fifth Paper thread: SUSPENDED stands; the table works an OUTLINE (Lincoln: an outline is not a paper). Section two, Caroline's marked copy, her margin QUESTION.
// K21 in the upper stacks (brief; hers). "Tonight. Nine. I have no errand." Flags s6Wells5, s6StacksTuesday.
// NEVER: Hannah's Halloween rule restated; Lincoln or Owen seeing the stacks; a destination named for tonight; a contraction from Caroline; "Wes" from her.
PART('session_five', {
  title: "Session Five",
  location: "Lambda Nu · then the Wells Library, fourth floor",
  time: 'Tue Sep 28, 2010 · 7:40 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Sully was at the coffee. He had the pot in one hand and his phone face up on the counter beside the sugar, and he was looking at the phone." },
    { t: 'p', text: "“Two twenty-eight,” he said." },
    { t: 'p', text: "It had been two twenty-one a week ago, in blue ballpoint on the back of his hand. Lately he said the number out loud on Tuesdays. He had not said why it was Tuesdays, and Wes had not asked him." },
    { t: 'p', text: "“Two twenty-eight,” Wes said." },
    { t: 'p', text: "“I told my sister. The oldest one.” Sully poured, and slid the first cup down the counter. “She texted a picture of a sandwich. That’s it. No words. I’m reading into the sandwich.”" },
    { t: 'p', text: "“What kind?”" },
    { t: 'p', text: "“Turkey. On a plate, Carmel. With a pickle. She *plated* it.” He turned the phone around with one finger so that Wes could see. It was a turkey sandwich on a blue plate, cut corner to corner, on a kitchen table in Chicago. “You don’t plate a sandwich for a guy you think is gonna let you down. You hand that guy a sleeve of crackers.”" },
    { t: 'p', text: "“That’s a good sandwich.”" },
    { t: 'p', text: "“That’s what I’m saying.” He turned the phone back and looked at it a while longer. Then he put it in his pocket, screen in, and buttoned the pocket." },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'p', text: "Wes took the coffee with him. He had an eight o’clock, and he had a jacket over his arm on a morning that did not call for one. Sully looked at the jacket and then at the sky through the kitchen window, and let it go." },
    { t: 'p', text: "In the back row of the eight o’clock he did what he did, inside a day. He gave it one line and no name." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "bid night. a pledge’s friend. she had me figured before i’d done anything.", time: 'Tue 8:20 AM' },
      { from: 'hannah', text: "people usually do.", time: 'Tue 8:31 AM' }
    ] },
    { t: 'p', text: "He read it and put the phone away. She had not graded it, and she never did. She had only told him what it weighed." },
    { t: 'p', text: "By noon he had the news from the house. Teo brought it to the Union with a tray. Lincoln and Owen had signed at five past eight in the chapter room, with Drew for a witness. Owen had used the house pen. Lincoln had looked at the house pen, and at the tooth marks in the cap, and had taken his own out of his breast pocket. Rhett had framed nothing yet. He was reported to be pricing frames." },
    { t: 'card', kind: 'time', text: "3:30 PM · the Wells Library, fourth floor" },
    { t: 'p', text: "The roster had been amended in pencil. *RENNER, O.* had lost *(GUEST)*, which was ruled through with a single line, and after it and after *ZHOU, L.* stood the same word in the same small capitals: *(PLEDGE)*. Lincoln had done the two of them with one sharpening of the pencil, so that they matched." },
    { t: 'p', text: "He was in a necktie. So was Owen. They were going to be in neckties on Tuesdays for sixteen weeks. Owen kept putting two fingers to the knot, as a man touches a tooth that has been worked on." },
    { t: 'p', text: "Ruth Ann Yoder had the green cushion and the lanyard, and the Timex face up on the oak. Caroline came in at twenty-five to four and took the chair beside Wes without looking to see whether it was free. When she had sat, she laid her left arm along the back of his chair and left it there, with her fingers hanging by his shoulder. Three people were at the table to see it. Lincoln minuted the attendance. Owen looked at his own knot. Ruth Ann did not look up at all, and Wes understood that this was her way of looking." },
    { t: 'p', text: "“Before the reading,” Ruth Ann said, “I have a motion.”" },
    { t: 'p', text: "Lincoln laid his pencil down parallel to the other two. “The member is non-voting.”" },
    { t: 'p', text: "“The member is aware. The member may still move.” She folded her hands on the cushion’s edge. “I move that sessions begin at a quarter past three. Some of us are now pledged, and will have less of Tuesday than we had.”" },
    { t: 'p', text: "“Some of us are sitting right here,” Owen said." },
    { t: 'p', text: "“I said it kindly, Owen.”" },
    { t: 'p', text: "“The motion is in order,” Lincoln said. “Mr. Renner’s guest status lapsed at five past eight this morning, and he votes. The Ambassador is excused for the fall and does not. Counsel will go first, as he is senior to both pledges and it will be good for us.”" },
    { t: 'choice', id: 's6e05m8_motion', style: 'dialogue', prompt: "A quarter past three, on the motion of a member who cannot vote for it. Yours is the first vote.", options: [
      { tag: 'Aye', text: "“Aye.”",
        fx: { flag: { s6e5Motion: 'aye' }, log: "Tue Sep 28, Wells. Voted for Ruth Ann's motion to start at 3:15. It failed two to one." },
        blocks: [
          { t: 'p', text: "“Aye,” Wes said. “She’s right. They’re going to own your Tuesdays.”" },
          { t: 'p', text: "“Nay,” Lincoln said. “The chair has a two-thirty that runs. It has run every week since August. The chair will not vote himself into arriving late at his own table.”" },
          { t: 'p', text: "They all looked at Owen. He took his fingers off the knot." },
          { t: 'p', text: "“I like three-thirty,” he said. “Nay. Sorry, Ruth Ann.”" },
          { t: 'p', text: "“Two to one,” Lincoln said, writing it. “The motion fails. The chair thanks the mover, and notes that she had a second in spirit.”" }
        ] },
      { tag: 'Nay', text: "“Nay.”",
        fx: { flag: { s6e5Motion: 'nay' }, log: "Tue Sep 28, Wells. Voted against Ruth Ann's motion to start at 3:15. It failed two to one." },
        blocks: [
          { t: 'p', text: "“Nay,” Wes said. “I’m barely making three-thirty. I’d be voting to be late.”" },
          { t: 'p', text: "They looked at Owen. He took his fingers off the knot." },
          { t: 'p', text: "“I like three-thirty,” he said. “Nay. Sorry, Ruth Ann.”" },
          { t: 'p', text: "“Then it has failed already,” Lincoln said, “and the chair is free.” He picked up his pencil. “The chair has a two-thirty that runs, and on the merits he is against. But no motion at this table ought to go into the minutes without a friend. The chair votes aye. Two to one. The motion fails.”" },
          { t: 'p', text: "Ruth Ann turned and looked at him for some time. He wrote it down and did not look back." }
        ] }
    ] },
    { t: 'p', text: "“Noted,” Ruth Ann said. She squared the Timex to the edge of the table. “Bitterly.”" },
    { t: 'p', text: "“The adverb is entered,” said Lincoln." },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'p', text: "Then they got to the work. The Fifth Paper stood suspended through the fall, and the chair did not discuss a suspended thing. In September, however, he had ruled that an outline was not a thing. It was only a threat to become one. So for two Tuesdays there had been four typed pages going around the table, headed *IF*, in five sections, and everybody had a copy to write on." },
    { t: 'p', text: "Caroline’s copy came across to him at the start of the second seventeen minutes. She moved it with one finger. Section two was his. It was called *Readers*, and it ran half a page, and it said that the paper had been read by the row and by nobody the row answered to. She had not corrected a word of it, and that worried him. In the margin beside the heading, in pencil, small and upright, she had written a single line with a question mark after it." },
    { t: 'p', text: "*Whom is it for, if he never reads it?*" },
    { t: 'p', text: "He knew who *he* was. He had put him in the fourth paragraph of a column of hers a week ago without his name. He was a roofer who was on short weeks and worked Saturdays for whoever would have him. Wes had been turning the same question over for ten days, at a desk in Carmel and since. There was a file on a computer there that nobody at this table knew about." },
    { t: 'p', text: "“It’s not for him,” he said, to the table. “He’s on a roof. He’s not going to read four thousand words about a budget, and he shouldn’t have to. It’s for the guy who decides something about him on a Tuesday afternoon and has never once met him. You can’t make that guy go up a ladder. You can make him read.” He turned the page toward her. “So it’s not *Readers*. That’s the wrong word. It’s the people who’d rather not be.”" },
    { t: 'p', text: "Nobody spoke for a moment. Ruth Ann wrote something on her own copy in her round hand." },
    { t: 'p', text: "“That is an answer,” Caroline said. “I had expected a paragraph.” She took the page back and struck the heading through, once, and wrote above it. He could read it upside down. *The Unwilling.* Her fingers, behind his shoulder, touched the seam of his shirt and went still again." },
    { t: 'p', text: "“A point of practice, Counsel,” Lincoln said. He had his own section three open, and a footnote in it that he had been guarding with his forearm. “May a pledge cite himself?”" },
    { t: 'p', text: "“A pledge may cite anyone who has been right,” Wes said." },
    { t: 'p', text: "“Then I am eligible.” He removed the forearm. “I had worried that there was a waiting period.”" },
    { t: 'p', text: "“There’s one for everything else,” said Owen, and put two fingers to his knot." },
    { t: 'p', text: "“That is seventeen,” said Ruth Ann." },
    { t: 'set', fx: { flag: { s6Wells5: true } } },
    { t: 'card', kind: 'time', text: "5:25 PM · the upper stacks" },
    { t: 'p', text: "They broke at a quarter past five. Lincoln and Owen went down in the elevator with their ties on, due in a kitchen at six. Ruth Ann went by the stairs, because she distrusted the elevator. Caroline stood, and looked at a call number she had written on the back of her hand an hour before, and said to nobody that there was a volume she wanted. She went up by the east stair." },
    { t: 'p', text: "He gave it two minutes by the watch, and then he went up by the west one." },
    { t: 'p', text: "The floor above was government documents. It had low ceilings and gray steel ranges, and the lights came on aisle by aisle as a person walked under them. One aisle was lit, far down. He went to it. She was standing in front of the *Congressional Record*, which ran bound in dark red from the floor to above her head. She had her hand on a volume and she was not reading the spine." },
    { t: 'p', text: "“It is not here,” she said. “I did not think that it would be.”" },
    { t: 'p', text: "She turned. She took his collar in the fingers of both hands, on either side of the top button, as if she meant to straighten it. Then she used it to bring him down to her. Her back came against the red spines. She kissed him once, briefly. She wasted no part of it. Her mouth was open, and she had hold of his lower lip a moment, and then it was done. A volume shifted behind her shoulder and settled. The light over the next aisle clicked off." },
    { t: 'p', text: "She did not let go of the collar. She put her mouth beside his jaw, under the ear, where he would feel the words as well as hear them." },
    { t: 'p', text: "“Tonight,” she said. “Nine. I have no errand.”" },
    { t: 'p', text: "For a month she had come for him with a reason in her hand. She had brought a page to be read, or a book that she had left, or a delivery for a side door. He had understood the reasons and had been glad of every one. She had never before taken the trouble to tell him that there was not one." },
    { t: 'p', text: "“Nine,” he said." },
    { t: 'p', text: "“Two blocks east of your house. You have the jacket. I saw it.”" },
    { t: 'p', text: "She let go of him. She straightened his collar after all, both sides, and looked it over. Then she reached behind her without looking and drew down a volume of the *Record*. It was from the Eighty-ninth Congress and it weighed about as much as a brick. She put it under her arm." },
    { t: 'p', text: "“That’s not the one you wanted.”" },
    { t: 'p', text: "“No. But I came up for a book, and I shall be seen to go down with one.” She tucked a strand of hair behind her ear with her free hand. “I shall read it, I expect. I dislike waste.”" },
    { t: 'set', fx: { flag: { s6StacksTuesday: true } } },
    { t: 'p', text: "She went down the aisle toward the east stair, and the lights came on over her one at a time and went off behind her. He waited where he was. He counted to a hundred against the spines of 1965, and then he went down the other way to get his jacket." }
  ],
  next: 'griffy'
});
