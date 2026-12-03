PART('cut_draft', {
  title: "Held",
  location: "Read Center · the room at the end",
  time: 'Mon Nov 23, 2009 · 11:20 PM',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'p', text: "Ruth Ann Yoder was asleep on her side with her hair down. Under her alarm clock was a bus schedule, with one departure circled in pencil." },
    { t: 'p', text: "The laptop was open on the other desk, beside the Royal. It showed *The Fifth Paper* from the back, the editor’s window, and one post that had not been published. The post ran to fourteen hundred words. Its headline was in capitals, and she had scrolled that off the top of the screen. What showed was a paragraph that began with a time, *2:51 a.m.* There was a name in the piece four times." },
    { t: 'p', text: "It was her boyfriend’s." },
    { t: 'p', text: "The BlackBerry lay next to the trackpad. The last thing on it was an hour old, and it was from that name." },
    { t: 'phone', app: 'bbm', owner: 'caroline', thread: 'reid', items: [
      { from: 'reid', text: "garrett had ur buddy kincaid in for a chat thurs. said he was v polite. lol. u packed?", time: 'Mon 10:22 PM' },
      { from: 'caroline', text: "Nearly.", time: 'Mon 10:26 PM' }
    ] },
    { t: 'p', text: "Under hers there was a D, and then an R." },
    { t: 'p', text: "The cursor was on *Publish.* It had been there on other nights, and had been taken away again." },
    { t: 'p', text: "She read the piece from the top, as she read everything, for one wrong word. She went slowly, with a pencil in her hand and no paper under it." },
    { t: 'p', text: "There was no wrong word. That was the trouble with it." },
    { t: 'p', text: "She took her hand off the trackpad and put it in her lap. Then she put it back." },
    { t: 'if', cond: "f.tell !== 'none' && f.offer === 'owen'", then: [
      { t: 'p', text: "She did not press it. She clicked into the title instead, and in front of the capitals she typed four letters, a dash and a month." },
      { t: 'p', text: "*HOLD — JAN.*" }
    ], else: [
      { t: 'p', text: "She did not press it. She clicked into the title instead, and in front of the capitals she typed four letters and a full stop." },
      { t: 'p', text: "*HOLD.*" },
      { t: 'p', text: "She waited, with her hands on the keys, to see whether anything came after it. Nothing did." }
    ] },
    { t: 'p', text: "She saved it. The window closed on a list of drafts, and this was now the only one of them with a label." },
    { t: 'p', text: "Then the black notebook. She wrote one line under the day’s date. It took her longer than a line takes, and she had the inside of her left cheek between her teeth the whole way across the page." },
    { t: 'card', kind: 'time', text: "11:57 PM" },
    { t: 'if', cond: "f.tell === 'problem'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Problem 10-C was presented as hypothetical. The desk has ruled on it as though it were not. The desk is closed.", time: 'Mon 11:57 PM' }
      ] }
    ] },
    { t: 'if', cond: "f.tell === 'dont'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Mr. Kincaid has released this desk from an obligation it did not have. There is another, and it is not to him. The desk is closed.", time: 'Mon 11:57 PM' }
      ] }
    ] },
    { t: 'if', cond: "f.tell === 'kill'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Mr. Kincaid has asked this desk not to publish. The desk had already decided. It would have preferred not to be asked.", time: 'Mon 11:57 PM' }
      ] }
    ] },
    { t: 'if', cond: "f.tell === 'none'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: none filed. The desk was given nothing to correct. The desk is closed.", time: 'Mon 11:57 PM' }
      ] }
    ] },
    { t: 'p', text: "Send." },
    { t: 'p', text: "She put the phone face down on the notebook, which was face down on the steno pad, and turned out the lamp over all three." }
  ],
  next: 'dani_tue'
});
