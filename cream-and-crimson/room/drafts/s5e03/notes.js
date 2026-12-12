// S5E03 notes — "Notes" — Sun Jun 6, 2010. Afternoon (later the same afternoon as `checkered`; the call itself not mentioned) and 9:00 PM EDT.
// The back step; the front hall; the den desk. Group E. Cap 1,000.
// Tack's Sunday (Clarksville): "Report." / a campus, a sister / "Huh." / the dozer, one line. Out.
// Jim's receipt card in the HOUSE FORMAT (S5E01: index card, block capitals, tax pencil): ***RECEIVED. L. ZHOU. 4 OF 15. J.R.K. 6/4/10.***
// (installment four came Friday; $36 per Lincoln's S5E01 line, not the sheet's $40: amount not printed). The footnote refolded off its crease:
// Jim has read it twice. Jim says nothing.
// Lincoln's first Sunday call, 9:00 exactly, from the sublet on East Tenth Street (ledger s5LincolnAddress; the sheet's "at home" is the sublet).
// Notes, numbered, a pause after each for objection. The reading (sent Tue in capitals): Tocqueville, Vol. II, Pt. II, Ch. 5, on associations.
// m7 s5e03m7_notes (notes on notes | argue point three | report East Tenth: "Flat." his own verdict). lincoln +1.
// NEVER: the Cup; Lincoln asking about Caroline; Jim on the money; the fifteen installments explained; Nora's porch or Kelsey.
// Flags: s5LincolnSundays (existing, left set), s5InstallmentFour.
PART('notes', {
  title: "Notes",
  location: "Carmel · the Kincaids’ den",
  time: 'Sun Jun 6, 2010 · 5:35 PM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Tack called at twenty-five to six, early for him, from what sounded like the inside of a truck with the windows down." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 5:35 PM' }
    ] },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "“Took my sister down to Bloomington yesterday. Campus tour. She liked it.”" },
    { t: 'p', text: "A long pause, with Tennessee going by in it." },
    { t: 'p', text: "“Huh.” Then: “Your daddy still checkin’?”" },
    { t: 'p', text: "“Most days. He doesn’t say anything.”" },
    { t: 'p', text: "“That’s what checkin’ is.” Another one. “Walgreens pad’s cleared. They pour Tuesday. Kaylee wants to know where the dozer goes when there’s a store on top of it. I told her the next field. She says that’s sad for the field.” The turn signal ticked. “She ain’t wrong. Sunday, Catcher.”" },
    { t: 'p', text: "That was the call. Tack did not believe in a telephone past the point where the thing had been said." },
    { t: 'card', kind: 'time', text: "8:40 PM" },
    { t: 'p', text: "The card was on the hall table, on the brass tray where the mail went, squared to the tray’s edge. An index card, in his father’s capitals, in the mechanical pencil he did the taxes with." },
    { t: 'p', text: "***RECEIVED. L. ZHOU. 4 OF 15. J.R.K. 6/4/10.***" },
    { t: 'p', text: "Beside it an envelope, stamped, not sealed, addressed in the same capitals to L. ZHOU on East Tenth Street. Under both, Lincoln’s own envelope from Friday, slit along the top with the letter opener and not torn. The footnote was in it. Wes did not take it out. He could see the edge of the sheet, folded in thirds, and he could see that it had been folded in thirds twice, the second time a sixteenth of an inch off the first, the way paper looks when a man who did not fold it has taken it out and read it and put it back, and then done that again." },
    { t: 'p', text: "The pull-chain light was on in the garage. His father was out there with a birdhouse roof. He had not said anything about the footnote at supper, and he was not going to, and Wes put the card back exactly where it had been, squared." },
    { t: 'set', fx: { flag: { s5InstallmentFour: true } } },
    { t: 'card', kind: 'time', text: "9:00 PM" },
    { t: 'p', text: "He was at the den desk, under the green glass lamp, with the Tocqueville open face down. Lincoln had texted the assignment on Tuesday: *READING, WEEK 1. TOCQUEVILLE, VOL. II, PT. II, CH. 5. FOUR PAGES. THE CHAPTER IS SHORT. THE SENTENCES ARE NOT.* Wes had read it on Garland’s tailgate over two lunches." },
    { t: 'p', text: "The phone rang when the clock on the cable box changed. Not a minute before." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Lincoln · incoming call", time: 'Sun 9:00 PM' }
    ] },
    { t: 'p', text: "“Counsel. It is nine o’clock. As established in May, there is no quorum by telephone. These are notes.” A page turned in Bloomington. “I will read them in order. After each, I will pause for objection. The pause is three seconds. I have timed it against a kitchen clock which I do not trust, so it may be four.”" },
    { t: 'p', text: "“Go ahead.”" },
    { t: 'p', text: "“One. Americans of all ages, all conditions and all dispositions constantly form associations. He says so in the first line, and then proves it for four pages, which is the reverse of how I would have done it.” Three seconds. Possibly four. “Two. In an aristocracy a few strong men do things. In a democracy every man is weak alone, and must combine with others or be nothing. I find this persuasive. I have been alone in a sublet since May and I have done nothing of note except purchase a ruler.” Three seconds. “Three. He writes that in democratic countries, the science of association is the mother of science. Everything else waits on it.”" },
    { t: 'choice', id: 's5e03m7_notes', style: 'dialogue', prompt: "*Three seconds. Possibly four.*", options: [
      { tag: 'Notes', text: "Take notes on his notes.",
        fx: { flag: { s5e3Notes: 'notes' }, log: "Sun Jun 6, 9 PM. Lincoln's first Sunday call. I took notes on his notes." },
        blocks: [
          { t: 'p', text: "Wes pulled the legal pad over and wrote *3. science of assoc. = mother* and underlined it, and the pen scratched louder than he meant." },
          { t: 'p', text: "There was a pause on the line that was not one of the timed ones." },
          { t: 'p', text: "“You are writing,” Lincoln said. “I can hear it. Nobody has ever taken notes on my notes.” Another pause. “It is a second-order record. I did not provide for it. I will provide for it. Entered.”" }
        ] },
      { tag: 'Object', text: "Argue point three.",
        fx: { flag: { s5e3Notes: 'argue' }, log: "Sun Jun 6, 9 PM. Lincoln's first Sunday call. I objected to point three." },
        blocks: [
          { t: 'p', text: "“Objection,” Wes said. “Associations aren’t a science. Some of them vote you down by two.”" },
          { t: 'p', text: "The line was very quiet in Bloomington." },
          { t: 'p', text: "“That is an objection from the floor,” Lincoln said at last, “and it is in order.” Paper moved. “I would answer that two is also a science. It is called arithmetic. But I will enter the objection in full, with your name. It is the best thing anybody has said to me about Tocqueville, and it was rude.”" }
        ] },
      { tag: 'East Tenth', text: "Report that he stood four blocks from East Tenth yesterday.",
        fx: { flag: { s5e3Notes: 'tenth' }, log: "Sun Jun 6, 9 PM. Lincoln's first Sunday call. I reported I'd been four blocks from East Tenth Street, and the building's still there." },
        blocks: [
          { t: 'p', text: "“Point of information,” Wes said. “I was four blocks from East Tenth yesterday. Your building’s still standing.”" },
          { t: 'p', text: "“I am in it,” said Lincoln. “I can confirm the report from the inside.” A pause, timed or not. “The building has been informed of your concern. It has asked me to say that it is load-bearing.”" },
          { t: 'p', text: "Wes waited." },
          { t: 'p', text: "“Flat,” said Lincoln, of himself, without mercy, and went on." }
        ] }
    ] },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "There were six points. Lincoln read all six. Four was that Tocqueville had not anticipated the telephone, and that an association of two by telephone was therefore outside the text and would be governed by the notes. Five came from the next chapter, which was not assigned, and which he would not hold against anybody for skipping: a newspaper, Tocqueville said, was the only way to put the same thought into a thousand heads at once. Lincoln held that this was still true, and entered it without waiting the three seconds. Between five and six he described the sublet, unprompted, as a man entering a document into the record: a desk he had squared to the window, a window onto a parking lot, a landlord who said *buddy,* a refrigerator that made a noise in the night like somebody clearing his throat before a speech he never gave." },
    { t: 'p', text: "“That concludes the notes,” he said at nine-forty. “Next week’s reading will be sent Tuesday. In capitals. The study group stands adjourned, which by telephone means I am going to put the telephone down.”" },
    { t: 'p', text: "He put the telephone down. Wes sat a while under the green lamp with the legal pad and a book a Frenchman had written in 1840 about Americans who could not stop starting clubs, and thought that the Frenchman would have liked Lincoln Zhou very much, and would have been made to wait three seconds, possibly four." }
  ],
  next: 'sunday_desk'
});
