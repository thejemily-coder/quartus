// S5E07 the_drawer — "The Drawer" — standard. Group F. sc 21, cap 1,200.
// Tue Aug 24, 2010, 4:00 PM – ~4:40 PM EDT. The steps of the Herman B Wells Library. CALL #137 that night (summary; calls.count +1).
// b1 Lincoln Zhou on the third step with a folder, on time to the second. // E6 read (§1.5 #15; real save: s5e6Minutes 'second',
//    s5e6City 'hold'): the minutes read in one clause keyed on s5e6Minutes (second "as amended and seconded" | stand "as they stood" |
//    dispute "the denominator remains in dispute"), then the Aug 8 session in one line keyed on s5e6City (park | minutes | hold), each a
//    knowing minute of what he said on the night (not a new joke).
//    Installment 7 due Wed Sep 1; he says so before Wes can.
// b2 the Wells group: Tuesdays, 8:30 to 11, the same table, first meeting Tue Aug 31 (ruling 10); a list of who is returning; Wes is on it.
// b3 "The item remains in the fall drawer. I have not opened the drawer." (his own S4E12 formula, read back as standing business: a
//    knowing restatement, not a new coinage). c12 s5e07c12_drawer (twice | leave | owen) -> s5LincolnDrawer. Wes does not make the ask
//    outright in any option. Fixed close: "I will open it on the first day of classes. Not before. I would like it noted that I named a date."
// b4 one sentence on an electorate that has turned over (knowingly: he has said it before); "two votes" once, without context.
// b5 politics: Coats by nine (his own number; he distrusts it); "the Chicago correspondent" (his coinage) on Illinois: "Tied. She says
//    tied." He writes it down. The trustees piece: one adjective objected to (he does not name the author).
// b6 the Fifth Paper, sideways. DEVIATION (flagged): the sheet has Wes say "It has a HOLD." The ledger does not show Wes knowing the HOLD
//    draft's title (Caroline's own, s1e10; [WDK] in the S4 addenda), and saying it to Lincoln would leak the paper's internals. Wes says
//    "It's on hold." (public: the banner reads SUSPENDED); Lincoln: "A hold is not a deadline."
// b7 call #137 in summary: she laughs at "tied" being minuted; one letter to the editor, from a trustee's wife; the weather.
//    // E6 read (§1.5 #21; real save: s5ReidRelieved true, so Reid is NOT in this call): if NOT s5ReidRelieved she says "Reid drives down Sunday." here (seam: thursday quotes it as Tuesday's,
//    "between a trustee's wife and the weather"); if set, Reid is not in this call (his own text places him Thursday).
// NEVER: the bid asked; Owen present; the binder opened; Caroline named by Lincoln.
// fx: lincoln.bond +1 (guarded at 30). Flags: s5LincolnDrawer.
PART('the_drawer', {
  title: "The Drawer",
  location: "Bloomington · the steps of the Wells Library",
  time: 'Tue Aug 24, 2010 · 4:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Wells Library at four on a Tuesday in late August was eleven stories of limestone with its back to the heat, and a great many steps in front of it with nobody on them but one." },
    { t: 'p', text: "Lincoln Zhou was on the third step, in a short-sleeved shirt and a necktie, with a green thermos and a folder on his knees. He had his watch on the outside of his wrist so that he could see it without turning his hand. As Wes came up the walk he looked at it, and then at Wes, and the minute hand and Wes arrived together." },
    { t: 'p', text: "“Four o’clock. Counsel.” He opened the folder. The tab said *SESSION 1 (FALL) - PRELIMINARY - STEPS.* “Before new business, the minutes of the summer.”" },
    // E6 read (§1.5 #15): one clause, keyed on s5e6Minutes; then the Aug 8 session, keyed on s5e6City.
    { t: 'if', cond: "f.s5e6Minutes === 'stand'", then: [
      { t: 'p', text: "He read them: eleven Sunday sessions by telephone, one absence, as they stood; two readings moved; one change of room." }
    ], else: [
      { t: 'if', cond: "f.s5e6Minutes === 'dispute'", then: [
        { t: 'p', text: "He read them: eleven Sunday sessions by telephone, one absence, the denominator remains in dispute; two readings moved; one change of room." }
      ], else: [
        { t: 'p', text: "He read them: eleven Sunday sessions by telephone, one absence, as amended and seconded; two readings moved; one change of room." }
      ] }
    ] },
    { t: 'if', cond: "f.s5e6City === 'park'", then: [
      { t: 'p', text: "“The eighth: attended, remote. The ground a park; the air described separately.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6City === 'minutes'", then: [
        { t: 'p', text: "“The eighth: attended, remote. One city entered, without a name.”" }
      ], else: [
        { t: 'p', text: "“The eighth: attended, remote. Ten seconds of a city received as an exhibit.” He did not look up. “The exhibit is retained.”" }
      ] }
    ] },
    { t: 'p', text: "“Installment seven,” Wes began." },
    { t: 'p', text: "“Is due on Wednesday, the first of September. By post. It will reach Dr. Kincaid on the third. I have allowed for the holiday on the sixth and I have not allowed for sentiment.” He turned a page. “The study group. Tuesdays, half past eight to eleven, the same table, fourth floor, west windows. The first session is Tuesday the thirty-first. These are returning.”" },
    { t: 'p', text: "He held up a sheet. It said *COUNSEL* at the top, and under it *YODER, R.A. (NON-VOTING; CUSHION; BY LETTER)*, and two names from the Kelley floor, and at the bottom, in smaller capitals, *THE CHAPERONE OF RECORD.* Nobody had asked Wes whether he was returning. He was on it first." },
    { t: 'p', text: "“Noted,” said Wes." },
    { t: 'p', text: "Lincoln had spent the summer in a sublet on East Tenth Street with a window unit he referred to as a colleague, and it showed: he was the only person on the walk who did not look hot. On Saturday he had moved out of the sublet into his room for the year, in two trips with a borrowed cart. He reported that the rice cookers had survived the summer in a closet, that one of them had developed a noise, and that he had decided to regard the noise as character." },
    { t: 'p', text: "“You are across Jordan now,” he added. “I have adjusted your walking time to the fourth floor by four minutes. If you are early, I shall enter it as enthusiasm, as before.”" },
    { t: 'p', text: "“It was not a question. Old business.” Lincoln closed the folder on one finger and looked out at the empty walk, and his voice went into the register he kept for standing orders. “One item. The tabled item. The item remains in the fall drawer. I have not opened the drawer.”" },
    { t: 'p', text: "He had said it in May over a rice paddle, word for word, and he said it now word for word, because that was what you did with a motion on the table: you read it as it stood." },
    { t: 'choice', id: 's5e07c12_drawer', style: 'dialogue', prompt: "*Lincoln: “The item remains in the fall drawer.”*", options: [
      { tag: 'Twice', text: "“This is the house asking twice.”",
        fx: { flag: { s5LincolnDrawer: 'twice' }, log: "Tue Aug 24, the Wells steps. Lincoln said the item is still in the fall drawer. I told him this was the house asking twice." },
        blocks: [
          { t: 'p', text: "“This is the house asking twice,” Wes said." },
          { t: 'p', text: "Lincoln looked at him for some time. “That is my sentence. You have returned it in good condition. It is not yet true. A member of the house on a library step is not the house. I know the difference. I wrote the sentence.” But he wrote something in the folder, small, and did not let Wes see it." }
        ] },
      { tag: 'Leave it', text: "“Open it when you open it.”",
        fx: { flag: { s5LincolnDrawer: 'leave' }, log: "Tue Aug 24, the Wells steps. Lincoln said the item is still in the fall drawer. I told him to open it when he opens it." },
        blocks: [
          { t: 'p', text: "“Open it when you open it,” Wes said." },
          { t: 'p', text: "“That is the correct answer.” Lincoln uncapped the thermos and recapped it without drinking. “I dislike it very much. It leaves the whole of the decision with me, where it belongs.”" }
        ] },
      { tag: 'Owen', text: "“Owen’s on that porch too. Ask him what it costs.”",
        fx: { flag: { s5LincolnDrawer: 'owen' }, log: "Tue Aug 24, the Wells steps. Lincoln said the item is still in the fall drawer. I told him to ask Owen what a porch costs." },
        blocks: [
          { t: 'p', text: "“Owen’s on that porch too,” Wes said. “Ask him what it costs.”" },
          { t: 'p', text: "“Mr. Renner.” Lincoln considered the name like a figure he had not expected in a column. “I have eaten with him. He would tell me the truth, and it would be expensive, and I would believe every word. That is a great deal to ask of a Tuesday.”" }
        ] }
    ] },
    { t: 'p', text: "“The electorate has turned over again,” Lincoln said. “I have said so before. It continues to be true, which is the difficulty with true things: they do not wear out. Two votes.” He let it sit on the step between them, without context, the way he had let a great many numbers sit. Then he closed the folder." },
    { t: 'p', text: "“I will open it on the first day of classes. Not before. I would like it noted that I named a date.”" },
    { t: 'p', text: "“It’s noted.”" },
    { t: 'p', text: "“By you. I will note it also. We will compare.”" },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "Then, because it was a Tuesday and the business was done, they did the other thing." },
    { t: 'p', text: "“Indiana,” said Lincoln. “I have Mr. Coats by nine. I arrived at nine myself, from three polls and a feeling, and I distrust it, because I like it. What has the Chicago correspondent got Illinois at?”" },
    { t: 'p', text: "It was the first Wes had heard of a Chicago correspondent. Lincoln appeared to have arrived at one, as at the nine, from the evidence: Wes’s opinions about Illinois had improved since June beyond anything a man could get from a newspaper." },
    { t: 'p', text: "“Tied,” Wes said. “She says tied.”" },
    { t: 'p', text: "Lincoln wrote it down, *ILL. — TIED (CORRESP.)*, and underlined *TIED* once, and did not underline anything else. “I have also read the piece on the trustees, in yesterday’s paper. It is very good. It is six hundred words, and it contains one adjective, *customary*, in the fourth paragraph, and I object to it. It is doing a noun’s work. Everything else in it is a noun or a verb or a number, and it is the best thing I have read in that newspaper in a year.” He capped his pen. “You may pass along the objection. You need not say from whom.”" },
    { t: 'p', text: "Wes said he would pass it along. He did not say to whom." },
    { t: 'p', text: "Lincoln stood, and squared the folder against his chest, and looked up at the library, where the fourth floor’s west windows had the sun on them. “I am told there was at one time a fifth paper,” he said, to the windows. “I ask only whether it has a deadline.”" },
    { t: 'p', text: "“It’s on hold.”" },
    { t: 'p', text: "“A hold is not a deadline.” He went down the steps, one at a time, the thermos under his arm. At the bottom he turned. “Tuesday. Half past eight. Bring the readings. Bring nothing else.”" },
    { t: 'card', kind: 'time', text: "10:15 PM · the third floor front" },
    { t: 'p', text: "She rang at a quarter past ten. He told her that Illinois had been entered in the minutes as tied, on the strength of her word, and she laughed, the short real one, and said she had never before been a source for a statistician and intended to be insufferable about it. The piece had drawn one letter to the editor, which Pohl had forwarded with no comment at all: two paragraphs, very civil, from the wife of a trustee, who wished it known that the August meeting was not *customary*, it was *traditional*." },
    // E6 read (§1.5 #21): Reid placed in this call only if NOT s5ReidRelieved (thursday quotes it as Tuesday's line).
    { t: 'if', cond: "f.s5ReidRelieved", then: [
      { t: 'p', text: "Then she told him about the weather on the North Shore, which was close and gray, and he told her about the weather on Jordan, which was the same with more cicadas, and they let the rest of the call be about nothing that would ever be printed." }
    ], else: [
      { t: 'p', text: "Then, between the trustee’s wife and the weather, in the voice she kept for timetables, she said, “Reid drives down Sunday,” and said nothing more about it, and he did not ask. They let the rest of the call be about nothing that would ever be printed." }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } }
  ],
  next: 'tracks_open'
})
