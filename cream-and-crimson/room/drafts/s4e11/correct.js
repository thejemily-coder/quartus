// S4E11 correct — "Calloway" — TIER-1 (Wes/Caroline). CALL #86. Briscoe 4N-12, Isaiah out at Banneker. Mon Apr 26, 11:55 PM – Tue 12:04 AM.
// She asks properly for the morning, in order, and listens. He gives her Calloway (went in on his own, Thursday): "James." / "He has been
// carrying my trays since September. I did not know he could carry anything else." She was named; nobody wrote her down. THE PUT-BACK
// SENTENCE (Q4): "The desk heard something at dinner that it—" / "No. It was nothing. A remark about salad dressing." He does not press and
// cannot decode it. "You did well today, Kincaid. I mean that without ornament." Nine minutes. No Item.
// NEVER: the phrase; a decodable hint; "Wes"; Ruth Ann; the bench; "What did you hear?". Flags: calloTold. Stats: calls.count +1 (-> 86).
PART('correct', {
  title: "Calloway",
  location: "Briscoe Quad · 4N-12",
  time: 'Mon Apr 26, 2010 · 11:55 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Isaiah was at Banneker and the room was his. The gray tie was back over the chair. He sat on the floor with his back against the bed frame, because the bed was too soft for this, and answered on the first ring." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Mon 11:55 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { calloTold: true } } },
    { t: 'p', text: "“Kincaid. The desk would like the morning, in order.”" },
    { t: 'p', text: "She asked it properly, and then she was quiet and let him have the line. He gave it to her as he had given it across a table at ten. It was a small room, with a recorder the man asked leave to turn on. October came first and it was short, because October was the Dean’s. Then the stairs. One punch, the right hand, and where the man went afterward. He told her he had said it was not all right, and that he had not asked to be excused for it. He told her it went across the street now with two statements, and that a letter would come or would not." },
    { t: 'p', text: "It did not take long. He was getting good at the order." },
    { t: 'p', text: "“He said one thing at the door,” Wes said. “That the complaint got signed in March for something that happened in November. He said he’d been doing this a long time and he notices a thing like that.”" },
    { t: 'p', text: "“So does the desk. It is glad of the company.” She did not make more of it than that, and he understood that he was not to make more of it either. Nothing had been decided by anyone yet." },
    { t: 'p', text: "“Two statements,” she said." },
    { t: 'p', text: "“That’s the part I didn’t know. Jimmy Calloway went in last Thursday. On his own. Nobody sent for him. The detective asked me who else was on the stairs, and I told him, and he didn’t write any of it down. He already had it.”" },
    { t: 'p', text: "The line was quiet." },
    { t: 'p', text: "“James,” she said. It was not said to him. Then: “He has been carrying my trays since September. I did not know he could carry anything else.”" },
    { t: 'p', text: "It was the warmest sentence on the call, and it was about someone else. He was glad to hear it all the same." },
    { t: 'if', cond: "f.s4e11Stairs === 'hospital'", then: [
      { t: 'p', text: "“You’re in it,” he said. “I told him the one thing you did. That you told Calloway to get him to a hospital. He said Jimmy had said that too, in nearly the same words. He didn’t write you down either.”" }
    ], else: [
      { t: 'p', text: "“You’re in it,” he said. “Three names. Yours was the last. Jimmy had already given it, and what you said to him. The man didn’t write you down. He just turned his pad a little.”" }
    ] },
    { t: 'p', text: "“Then it is on a pad on Seventeenth Street in a policeman’s hand.” She said it dryly. “I have been in worse places.”" },
    { t: 'p', text: "It was nearly her own voice. He smiled at the radiator." },
    { t: 'p', text: "“The desk heard something at dinner that it—”" },
    { t: 'p', text: "She stopped. It lasted one second. He could hear a room behind her, and a door somewhere in it." },
    { t: 'p', text: "“No. It was nothing. A remark about salad dressing.”" },
    { t: 'p', text: "He had heard a sentence get put back. He did not know what it had been. He turned it over once and found no edge on it. A week ago he had pressed her on a dark path, and she had begged. He was not going to press her this week about dinner. He filed it beside last night’s word, under things she had lately taken to finishing early." },
    { t: 'p', text: "“You did well today, Kincaid. I mean that without ornament. Good night.”" },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "Nine minutes. There had been no Item. He stayed on the floor a while with the phone on the carpet beside him and looked at the tie." }
  ],
  next: 'run_through'
});
