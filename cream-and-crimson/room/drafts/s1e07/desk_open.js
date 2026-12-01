PART('desk_open', {
  title: "Open",
  location: "Briscoe 4 North · the hall floor, outside his own door",
  time: 'Sun Nov 1, 2009 · 4:51 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had walked Hannah to Forest. She let him, and neither of them said much. At her door she put two fingers on his wrist and counted against her own watch, out of habit, and said, “Eighty. Go to bed.” She did not ask who." },
    { t: 'p', text: "Dani was asleep on five, with a red bandana on the bedpost over a lanyard. Going up, she had said, “You did good. She’s good. She told me where to stand and I *went,* Carmel, I never do that.” She had kissed him at the collar, where the jacket was. She had not said Macy’s." },
    { t: 'p', text: "Isaiah was asleep. So he sat on the hall floor with his back against his own door, because the jacket smelled and he could not take it in there." },
    { t: 'p', text: "His watch said 5:51." },
    { t: 'p', text: "Every phone in the building had gone back an hour by itself. The Hamilton had not. It had been wrong since two, for the first time since he was given it, and he had worn it wrong through a walk-up on Dunn Street and all the way home." },
    { t: 'p', text: "He did not take it off. He pulled the crown out with his thumbnail and turned the hands back, on his wrist, under the hall light. It took a while. A sunk knuckle is not built for a crown that size. Half past five. Five. He stopped it at 4:51 and pushed the crown in." },
    { t: 'p', text: "*You have to tell it.*" },
    { t: 'p', text: "The phone buzzed on the linoleum beside him. It had been seven nights." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: On Sunday the 25th this desk described Mr. Kincaid as 'careful.' It was the wrong word. The right one is being checked.", time: 'Sun 4:51 AM' }
    ] },
    { t: 'p', text: "He read it by the hall light. There was no regret in it, and no error. There was a word taken back, and the place where the next one would go, held open." },
    { t: 'p', text: "A minute went by on the watch, which was right now. Then there was a second text. It was four words. They were not the four words it had been every night since September." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is open.", time: 'Sun 4:52 AM' }
    ] },
    { t: 'p', text: "He read it twice." },
    { t: 'p', text: "He did not reply. He never had, to a goodnight. He sat against the door with a stranger’s sick on his sleeve and the phone face up on his chest, and he understood that it had not been a goodnight." },
    { t: 'set', fx: { flag: { deskOpen: true }, log: "Seven nights. Then the desk, just before five." } }
  ],
  next: 'tag_queue'
});
