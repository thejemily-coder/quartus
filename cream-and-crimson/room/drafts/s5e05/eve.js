// S5E05 eve — "Eve" — TIER-1 (Wes/Caroline, by phone). CALLS #122 (Tue Jul 20, 11:50 PM) and #123 (Thu Jul 22, 9:50 PM EDT). The back step.
// #122: Kagan (V: Judiciary Committee, Tue Jul 20, 13–6, one Republican yes). Her line verbatim: "Thirteen to six. One man crossed an aisle
//   and it is being described as courage. It is arithmetic." His is about what Ellen said (political banter paid).
// THE WIRE, as items, one line each (owed threads): Isaiah's Banneker kids ("Coach Zero"; last day the 30th); Zeta/Strickland (Drew's summer
//   letter; the GARAGE carton back in Zeta's chapter room; one line); Kasia (the three-day pass on Facebook, eleven exclamation points);
//   Simone (sublet to a cellist; Isaiah and the mute); Bernie ("alive, socially"). Caroline answers only the last: "Tell nobody anything. It is working."
// #123: no piece this week. E4 READ R2 (s5e4Driveway: weeks | belt | thanks; REAL = thanks), ONE if-block. Logistics as intimacy; "There is a place
//   on Broadway where they will not let you talk. I thought you ought to be made to listen to something." Her Friday to Sunday is her own,
//   said unasked; she does not say why; he does not ask. "Bring a jacket. They're saying rain." / "How much?" / "They never say."
// NEVER: Ontario named by Caroline (or by the narration: nothing on the E4 page gives Wes that weekend); Sean; "three days"; "Not yet.";
//   Reid by name or pronoun; his "Caroline". Her "Wes": 1 (the close).
// fx: calls.count +2 (-> 123). Touches: none.
PART('eve', {
  title: "Eve",
  location: "Carmel · the Kincaids’ back step",
  time: 'Tue Jul 20, 2010 · 11:50 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "On Tuesday the committee sent Kagan to the floor, and she had it out before he could raise it." },
    { t: 'p', text: "“Thirteen to six,” said Caroline. “One man crossed an aisle and it is being described as courage. It is arithmetic.”" },
    { t: 'p', text: "“My mother said his name at supper like he’d turned a paper in early.”" },
    { t: 'p', text: "“He has turned in the only paper. She will be confirmed next month by the same people, on the same sum, and I have no quarrel with her at all. I object to its being reported as suspense.”" },
    { t: 'p', text: "“You’d have run it on page four.”" },
    { t: 'p', text: "“I should have run it as a box score. Your brother would have filed it.”" },
    { t: 'p', text: "“And your mother grades. I knew it when I was afraid to salt her potatoes.” She sounded pleased to have it confirmed. “What did your father say?”" },
    { t: 'p', text: "“He said, ‘Hm.’”" },
    { t: 'p', text: "“Then the Senate may proceed. Now the wire. You have had a week, and I have had nothing but a credenza. Items.”" },
    { t: 'p', text: "He had them. He had been saving them since Sunday, as a man saves up change for a toll." },
    { t: 'p', text: "“Isaiah. A nine-year-old at Banneker’s renamed him Coach Zero, and he’s quit correcting it. His last day’s the thirtieth.”" },
    { t: 'p', text: "“Next.”" },
    { t: 'p', text: "“Drew’s summer letter. One of the cartons that went out of Zeta in May, the ones marked GARAGE, is back in their chapter room, and nobody over there will say who carried it in. Drew figures Strickland. Drew figures Strickland for the weather.”" },
    { t: 'p', text: "She let that one go by without a word. He heard her let it." },
    { t: 'p', text: "“Kasia put her three-day pass on Facebook. A picture of the actual pass. Eleven exclamation points; I counted. Simone’s sublet her room to a cellist, so Isaiah is learning what a mute is. And Bernie wrote under Kasia’s picture. She wants to know if you’re alive. Socially.”" },
    { t: 'p', text: "It was the only one of the five that she answered." },
    { t: 'p', text: "“Tell nobody anything,” said Caroline. “It is working.”" },
    { t: 'p', text: "He did not ask what was working. He had an idea. She had been ten weeks in Lake Forest, and he could not have named one thing that anybody had seen her do there." },
    { t: 'card', kind: 'time', text: "THURSDAY, JULY 22" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "On Thursday there was no piece. She had filed nothing; she said that the city had not done anything that week worth a hundred and fifty dollars. She rang at ten to ten all the same, and he was already on the step. The cicadas were going in the Dalys’ maples like a saw in a far-off shop." },
    // E4 READ R2 (s5e4Driveway): the planner, the night before. One if-block; all three options written.
    { t: 'if', cond: "f.s5e4Driveway === 'weeks'", then: [
      { t: 'p', text: "“Your measurement falls due tomorrow,” said Caroline. “I have checked it against the planner, as I said that I should. It was a little out. It was taken by eye, on a driveway, by a man in the building trades, and I have entered the difference as tolerance.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Driveway === 'belt'", then: [
        { t: 'p', text: "“Nothing travels tomorrow that wants a seat belt,” said Caroline. “I mention it because you have a record of instructions, and I should not like you to lie awake composing one.”" }
      ], else: [
        { t: 'p', text: "“It is tomorrow,” said Caroline. “I have stopped looking at the page. I know what is on it. You thanked me for coming to your house, and I ought to warn you that I have no house to offer in return. I have a corner under some tracks, and a city.”" }
      ] }
    ] },
    { t: 'p', text: "He had the Friday. His father had given it to him on Monday in two words, the same two as in June, looking at a set of forms while he said them." },
    { t: 'p', text: "“I’ll park at Rhett’s. I ought to be in by half past five, your time.”" },
    { t: 'p', text: "“I shall be out of the Loop by six, and under the tracks at the corner by twenty to seven. You are to have eaten nothing. I have a place for that as well, and it is not a good one, and you will like it.”" },
    { t: 'p', text: "“And after?”" },
    { t: 'p', text: "“There is a place on Broadway where they will not let you talk. I thought you ought to be made to listen to something.”" },
    { t: 'p', text: "“What does a person wear to not talk?”" },
    { t: 'p', text: "“A collar. They will forgive you the boots; it is that kind of room.”" },
    { t: 'p', text: "“I listen,” he said. “For the record.”" },
    { t: 'p', text: "“You listen to me. That is not the same accomplishment, and I am not so vain as to think it is. This has a bass in it.”" },
    { t: 'p', text: "He was smiling at the yard. He had done a good deal of that on this step since May, and the yard had never once told anybody." },
    { t: 'p', text: "“I ought to say,” said Caroline, in a different voice, a level one, “that my Friday is my own. And my Saturday, and my Sunday. All of it, until the evening.”" },
    { t: 'p', text: "She did not say why that was. He did not ask her. He sat with the telephone against his ear and let it be a thing she had given him, with nothing under it. It was a whole weekend of her that nobody else had a line through." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Yes. I thought that you would say exactly that, and in that tone.” The planner shut. “Bring a jacket. They are saying rain.”" },
    { t: 'p', text: "“How much?”" },
    { t: 'p', text: "“They never say.” A breath. “Wes.”" },
    { t: 'p', text: "She was gone. He sat a while longer. The sky over the Hendersons’ was perfectly clear, with every star in it that Carmel allowed." }
  ],
  next: 'green_mill'
});
