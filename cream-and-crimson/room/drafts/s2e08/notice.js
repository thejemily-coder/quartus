PART('notice', {
  title: "The Schedule",
  location: "Wes’s bedroom, Carmel",
  time: 'Wed Jan 6, 2010 · 11:59 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "That night Indiana lost at Ohio State by twenty-five, and Teddy went to bed without being told to. He had no theory. He had got as far as “They were only—” at the foot of the stairs, and stopped, and gone up." },
    { t: 'p', text: "At midnight, which was eleven in Illinois, the phone did not ring. There was nobody in Illinois to ring it. He had been told as much. She was in a dormitory with a roommate asleep ten feet away, and Wednesday’s had gone to press at 4:38 from the right-hand lane." },
    { t: 'p', text: "He sat at the desk anyway. The card lay flat under the lamp. He watched the Hamilton go round to a minute short." },
    { t: 'p', text: "At 11:59 the phone lit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Notice: The desk closes at midnight and reopens on Bid Day, by order of people who have never read it. Corrections will accumulate. The desk regrets the schedule.", time: 'Wed 11:59 PM' }
    ] },
    { t: 'p', text: "The desk had stopped regretting things in December. Since then it had said so at the foot of nearly everything it ran, in the same six words. *We do not regret the error.* He had the form by heart, and this was not the form." },
    { t: 'p', text: "He read the last sentence twice. That was once more than he read things." },
    { t: 'p', text: "The second hand was past the six." },
    { t: 'choice', id: 'e8c5_last', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Wed 11:59 PM', prompt: "*One minute. One reply.*", options: [
      { tag: 'The form', text: "“Received.”", sms: "Received.",
        fx: { flag: { lastWord: 'received' }, log: "11:59. The desk regretted something. He had one minute." },
        blocks: [
          { t: 'p', text: "It was the only thing her own rule let a notice have. She had made the rule on a porch, and he had learned the word under a street. He put a period on it. It went." }
        ] },
      { tag: 'Hers, given back', text: "“The record will hold.”", sms: "The record will hold.",
        fx: { flag: { lastWord: 'hold' }, log: "11:59. The desk regretted something. He had one minute." },
        blocks: [
          { t: 'p', text: "He had never promised her anything in writing. He had stated, and reported, and filed, and once he had corrected. This was as near as the form allowed. It was four words, in her grammar, and he sent them back to where the grammar came from." }
        ] },
      { tag: 'The second word', text: "“Yet.”", sms: "Yet.",
        fx: { stat: { 'wes.belief': 1 }, flag: { lastWord: 'yet' }, log: "11:59. The desk regretted something. He had one minute." },
        blocks: [
          { t: 'p', text: "In December, on a staircase, he had said “Okay.” He had had both of her words for three weeks, and he had never said either one aloud. He typed the second. He put a period on it, as on a statement. It asked nothing. It went." }
        ] },
      { text: "“What happens on Bid Day?”", cond: "false",
        lockedHint: "She said two words on a staircase and you have both of them. A schedule would be a third." }
    ] },
    { t: 'p', text: "The screen put 11:59 beside it." },
    { t: 'p', text: "The phone rang." },
    { t: 'p', text: "It rang once. It stopped before he had it off the desk." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', missed: true, items: [] },
    { t: 'p', text: "He looked at that. Then he looked at the card, at the second line, in the capitals she had learned for an afternoon. *DO NOT CALL IT. IT CALLS.* It had called. He did not call it back." },
    { t: 'p', text: "The Hamilton went over the twelve. There was nothing. At 12:01 there was nothing, and the furnace came on under the floor." },
    { t: 'p', text: "He turned off the lamp. The door was open a hand’s width on the hall, and the hall light was on for Teddy. It came across the desk in a bar. The card could still be read by it." },
    { t: 'p', text: "*IT IS CLOSED. IT IS NOT DEAD.*" }
  ],
  next: 'snow_day'
});
