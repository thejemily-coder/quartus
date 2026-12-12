// S5E04 sunday_wire — Group E — cap 1,100 (three movements; none over 450). Sun Jun 20, 2010, 7:30 PM and 9:00-9:45 PM EDT; Tue Jun 22.
// 1. TACK, 7:30 PM, a truck in Tennessee. "Report." It is Father's Day and Tack is a father: Kaylee's card (the dozer). The Walgreens is poured
//    (E3: "They pour Tuesday"). He SETS THE DATE: Sat-Sun Jul 10-11; Kaylee's splash pad. "I got a thing to say to you, Catcher, and it don't go
//    on a phone." m4 s5e04m4_tenth (there | phone | kaylee) -> s5TackDateSet. tack +1 on any (cap 30). The hard truth is E5's: NOT here.
// 2. LINCOLN, 9:00 PM, the sublet on East Tenth. Notes. E3 READ §1.5 #16 (ONE if-block): f.s5e3Notes (notes | argue | tenth);
//    canon = argue (Jun 6: "Associations aren't a science. Some of them vote you down by two." Entered "in full, with your name"). The Cup and the parade AS DATA: the overtime goal nobody saw go in; two million and its denominator (Lincoln disputes).
//    "Somebody stood on a roof and multiplied" is Caroline's: NOT lent. The fall drawer (Lincoln's, S4E12: "I have not opened the drawer.
//    I have noted where it is."). m5 s5e04m5_drawer (open | phone | cup) -> s5e4Drawer. lincoln +1 on any (cap 30). Installment five by post the first.
// 3. TUE JUN 22. Drew forwards the Dean of Students' summer letter to chapter presidents ("Risk, this is yours. I'm at a lake."); Teo replies-all
//    from East Chicago, one word; Colin (Gary; still on the exec list) texts: section twelve, read it before answering anybody. Wes prints it.
//    The letter's TEXT is not quoted (the_post reads it).
// SPENT, not reused: "Noted."; "Flat."; "Huh." is Tack's standing form (fine); "Sunday, Catcher." (standing close).
// NEVER: the hard truth; the rush ask; the Dean's letter's text; Caroline; Chicago's company.
// Flags: s5TackDateSet, s5e4Drawer, s5DeanLetter.
PART('sunday_wire', {
  title: "Sunday Wire",
  location: "Carmel · the back step; the den",
  time: 'Sun Jun 20, 2010 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Tack called at half past seven with the windows down and Tennessee going by at fifty." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 7:30 PM' }
    ] },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "“Father’s Day. Ate at my roommate’s. His dad drives a bus.” Wes looked at the yard. “Happy Father’s Day, Tack.”" },
    { t: 'p', text: "There was a long pause with a truck in it." },
    { t: 'p', text: "“Huh,” said Tack. Then: “She made me a card. It’s the dozer. She give it a face. It’s smilin’, which it don’t do.” The turn signal. “Brandi wrote the words on it. Kaylee told her what to put. It says *DADDY AND THE DOZER,* and then it says *THE END.* That’s the whole card. I got it on the dash.”" },
    { t: 'p', text: "Wes could see it, a piece of folded construction paper against a windshield in Tennessee, sliding a little on every curve." },
    { t: 'p', text: "“Walgreens is poured. They’re framin’ Monday. I’m on another field.”" },
    { t: 'p', text: "“Is it sad for the field?”" },
    { t: 'p', text: "“She ain’t said yet.” And then, in the same voice, which was the only voice he had for anything: “The tenth. Saturday, the tenth of July, and the Sunday. You come down. Kaylee’s got a splash pad she wants to show somebody, and she’s showed me, and I don’t count.” A pause. “And I got a thing to say to you, Catcher, and it don’t go on a phone.”" },
    { t: 'choice', id: 's5e04m4_tenth', style: 'dialogue', prompt: "*It don’t go on a phone.*", options: [
      { tag: 'There', text: "“I’ll be there.”",
        fx: { flag: { s5TackDateSet: 'there' }, log: "Sun Jun 20. Tack set the date: Clarksville, July 10 and 11. I said I'd be there." },
        blocks: [
          { t: 'p', text: "“I’ll be there.”" },
          { t: 'p', text: "“I know it,” said Tack. “I was tellin’ you the date.”" }
        ] },
      { tag: 'Ask', text: "“What doesn’t go on a phone?”",
        fx: { flag: { s5TackDateSet: 'phone' }, log: "Sun Jun 20. Tack set the date: Clarksville, July 10 and 11. I asked what didn't go on a phone. He didn't put it on one." },
        blocks: [
          { t: 'p', text: "“What doesn’t go on a phone?”" },
          { t: 'p', text: "“That’s how come it don’t go on one,” Tack said, perfectly reasonably. “The tenth.”" }
        ] },
      { tag: 'Kaylee', text: "“I’ll bring something for Kaylee.”",
        fx: { flag: { s5TackDateSet: 'kaylee' }, log: "Sun Jun 20. Tack set the date: Clarksville, July 10 and 11. I said I'd bring something for Kaylee." },
        blocks: [
          { t: 'p', text: "“I’ll bring something for Kaylee.”" },
          { t: 'p', text: "“Don’t tell her what. She’ll want to know before you get here. Don’t tell her.” A pause. “She don’t respect a man who tells.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "“Sunday, Catcher.” And the road took him." },
    { t: 'card', kind: 'time', text: "9:00 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Lincoln · incoming call", time: 'Sun 9:00 PM' }
    ] },
    { t: 'p', text: "“Counsel. There is no quorum by telephone. These are notes.”" },
    // E3 READ (§1.5 #16): f.s5e3Notes. Canon = 'argue'.
    { t: 'if', cond: "f.s5e3Notes === 'argue'", then: [
      { t: 'p', text: "“Before the notes. Point three, which you contested from the floor two weeks ago. I have reviewed it. Association remains the mother of the sciences. It stands. Your objection also stands, beside it, in full, with your name, which is untidy and which I have permitted. I have not yet been voted down by two. I am watching for it.”" }
    ], else: [
      { t: 'if', cond: "f.s5e3Notes === 'tenth'", then: [
        { t: 'p', text: "“Before the notes. You inspected my building, two weeks ago, from four blocks off. I can report that it has not moved. I check.”" }
      ], else: [
        { t: 'p', text: "“Before the notes. You annotated me, two weeks ago. I have kept the annotations. They are in a second folder, which I purchased for the purpose.”" }
      ] }
    ] },
    { t: 'p', text: "The reading had been the newspaper chapter, the one Lincoln had declined to hold against anybody for skipping and had then assigned. Point one was a sentence he read twice: that a newspaper is an adviser who does not have to be sought, but comes of its own accord and talks to you briefly every day about the common weal. Wes had read it on Garland’s tailgate on Friday, at lunch, the day after he had read something else there first. He did not say so. He let the three seconds go by, possibly four." },
    { t: 'p', text: "Then Lincoln wanted the Cup. He wanted it as data. Wes gave it to him: an overtime goal from a bad angle that nobody in the building saw go in but the man who shot it, who was halfway down the ice celebrating before the light came on; a review; a trophy. Then the parade. The city said two million." },
    { t: 'p', text: "“The city of Chicago,” Lincoln said, “has two million eight hundred thousand residents. Either seven persons in ten stood on one street on a Friday, which would be the most remarkable fact in the history of association, or the figure includes persons counted twice by enthusiasm. I dispute the denominator. I do not dispute that you were there. You sound like a man who was there.”" },
    { t: 'p', text: "Three seconds. Possibly four." },
    { t: 'p', text: "“One item, not on the reading. Has Counsel looked in the fall drawer?”" },
    { t: 'choice', id: 's5e04m5_drawer', style: 'dialogue', prompt: "*The fall drawer.*", options: [
      { tag: 'Open', text: "“It’s open.”",
        fx: { flag: { s5e4Drawer: 'open' }, log: "Sun Jun 20, 9 PM. Lincoln asked about the fall drawer. I told him it's open." },
        blocks: [
          { t: 'p', text: "“It’s open.”" },
          { t: 'p', text: "“I did not open it,” Lincoln said, after a while. “I will enter who did.”" }
        ] },
      { tag: 'Not by phone', text: "“Not by telephone.”",
        fx: { flag: { s5e4Drawer: 'phone' }, log: "Sun Jun 20, 9 PM. Lincoln asked about the fall drawer. I said not by telephone. He approved." },
        blocks: [
          { t: 'p', text: "“Not by telephone.”" },
          { t: 'p', text: "“Correct,” said Lincoln, and Wes could hear that he was pleased. “There is no quorum by telephone. The drawer is likewise not a telephone item.”" }
        ] },
      { tag: 'Arithmetic', text: "“Forty-nine years between Cups. I can wait till August.”",
        fx: { flag: { s5e4Drawer: 'cup' }, log: "Sun Jun 20, 9 PM. Lincoln asked about the fall drawer. I answered with the Cup's arithmetic: forty-nine years, I can wait till August." },
        blocks: [
          { t: 'p', text: "“Forty-nine years between Cups,” Wes said. “I can wait till August.”" },
          { t: 'p', text: "“That is a deferral dressed as a statistic,” said Lincoln. “I will accept it in costume.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "“Installment five goes by post on the first. The notes are concluded. I am going to put the telephone down.” He did, at nine-forty-four, which he would have entered." },
    { t: 'card', kind: 'time', text: "TUESDAY · 4:10 PM" },
    { t: 'p', text: "Drew forwarded it from his phone to the executive list, which still had Colin on it because nobody had had the heart: the Dean of Students’ summer letter to chapter presidents, four pages, a PDF with a seal on it. Drew’s whole cover note was one line." },
    { t: 'p', text: "It came through on the 3GS at the edge of the slab at ten past four, while Chuy was coiling the last of the hose, and Wes read the subject line, which was long and began *IMPORTANT:*, and the cover note, which was not." },
    { t: 'p', text: "*Risk, this is yours. I’m at a lake.*" },
    { t: 'p', text: "Teo replied all, from East Chicago, eleven minutes later, with one word: *Amen.* Teo had never in Wes’s hearing wasted a word on a Dean, and did not appear to think he had wasted one now." },
    { t: 'p', text: "Colin did not reply all. Colin texted, from Gary, in full sentences, with the punctuation in." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'colin', text: "Read section twelve before you answer anyone. Then answer them in its voice, not theirs. That is all the advice I have left in me until August.", time: 'Tue 4:31 PM' }
    ] },
    { t: 'p', text: "Wes printed it on the family Dell in the den, four pages and the seal, and stapled it in the corner, and did not read it yet. It looked like what it was, which was a building telling a house how to behave in August. He put it in his work shirt’s pocket, folded in thirds, where a thing goes when you mean to read it to somebody." },
    { t: 'set', fx: { flag: { s5DeanLetter: true } } }
  ],
  next: 'update'
});
