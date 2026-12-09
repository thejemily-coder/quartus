// S4E06 the_binder — "The Incident" — Lambda Nu (Group D, the houses). Thu Apr 8, 2010, 4:30 – 4:52 PM. The chair's study off the
// front hall. Wes, Colin; Tack in the doorway (one line). One line first: Thursday's lunch under the clock, the three of them; nobody
// mentioned the duck (DAILY VISIBILITY). Colin hands over the two-inch RISK MANAGEMENT PLAN — DRAFT — DUE 30 APRIL: "Mark every sentence
// that is a lie." c13 (he leaves with it on every road); "You've been the incident." unasked on TAKE/AFTER; the long form on ASK.
// "Footnote:" on the Fifth Paper reading a calendar (Colin does not know who it is). April 27 circled on the blotter. He never says
// "risk manager" (riskManager is reserved for Apr 18). colin.bond +1. Flags: s4e6Binder, binderHeld. No Brick, no Strickland, no Reid.
PART('the_binder', {
  title: "The Incident",
  location: "Phi Lambda Nu · the chair’s study off the front hall",
  time: 'Thu Apr 8, 2010 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At lunch, under the clock, the three of them had eaten at the usual table, Kelsey in the middle with a story about a glue gun and a hundred and forty favors, and the clock four minutes fast, and nobody had mentioned the duck." },
    { t: 'p', text: "At half past four Colin’s text said *study. now. bring your hands. — C.A.*, and Wes went up Jordan with the Hamilton reading 4:26 and the afternoon gone warm and flat and white, the way April did it when it had not made up its mind." },
    { t: 'p', text: "The chair’s study was the little room off the front hall that had been a coat closet in 1962 and had been promoted. It held a desk, a lamp with a green shade, a window onto the porch, and a radiator that knocked in its code. Colin sat behind the desk in a tweed jacket over a house T-shirt with the reading glasses he did not need down on his nose, which meant he was reading, and a paperback in each jacket pocket so that he hung evenly. In front of him, squared to the edge of the blotter, lay a black three-ring binder two inches thick." },
    { t: 'p', text: "The label on the spine had been typed and taped. **RISK MANAGEMENT PLAN — DRAFT — DUE 30 APRIL.**" },
    { t: 'p', text: "“Sit,” Colin said. “The chair has written forty pages. It believes ten of them.”" },
    { t: 'p', text: "Wes sat. He knew what it was. Everybody in the house knew what it was; it had been in the letter from Columbus dated the fifth of February, the same letter that had cleared him, three lines below the line that said so. *A written risk management plan, by April.* The house had kept its charter and lost its new member educator and been handed homework, and Colin had been doing the homework at this desk since spring break, with the door shut, the way other men drank." },
    { t: 'p', text: "Colin put two fingers on the binder and slid it across the blotter until it was in front of Wes." },
    { t: 'p', text: "“Read it,” he said. “Mark every sentence that is a lie.”" },
    { t: 'p', text: "“A lie.”" },
    { t: 'p', text: "“A thing we would write down and not do.” Colin took the glasses off, which in this house was a ruling. “National can smell those. So can a dean. They have read four hundred of these, and every one of them says *sober monitors,* and *guest list at the door,* and *no new member activity between midnight and six,* and half of them were written by men who were at the party where it happened, and they wrote it in the same voice they used to tell the police nobody was upstairs.”" },
    { t: 'p', text: "Wes opened the cover. A table of contents, typed. Eleven sections. Section six was **New Member Education,** and the first sentence under it was one he had heard said aloud, in a pasture, in October, in this man’s voice: *No pledge activity between midnight and six in the morning.* Somebody had written *TRUE. (Oct.)* beside it in green ink." },
    { t: 'p', text: "He knew what a sentence like that was worth when it was true. He had learned ten days ago, on a floor in Teter, what one sounded like when it was not, and worked anyway. That was the thing a dean could smell, he thought. Not the lie. The working." },
    { t: 'choice', id: 's4e6c13_binder', style: 'dialogue', prompt: "*“Mark every sentence that is a lie.”*", options: [
      { tag: 'Take it', text: "“I’ll read it.”",
        fx: { flag: { s4e6Binder: 'take', binderHeld: true }, log: "Thu Apr 8, the chair’s study. Colin gave me the risk plan draft to mark for lies. I said I’d read it." },
        blocks: [
          { t: 'p', text: "“I’ll read it.”" },
          { t: 'p', text: "“I know you will.” Colin put the glasses back on. “That isn’t why it’s you. You’ve been the incident.”" },
          { t: 'p', text: "He said it the way he said everything, without ornament. Wes looked at the binder and did not argue with it." }
        ] },
      { tag: 'Ask', text: "“Why me?”",
        fx: { flag: { s4e6Binder: 'ask', binderHeld: true }, log: "Thu Apr 8, the chair’s study. Colin gave me the risk plan draft to mark for lies. I asked why me." },
        blocks: [
          { t: 'p', text: "“Why me?”" },
          { t: 'p', text: "Colin looked at him over the top of nothing, since the glasses were in his hand." },
          { t: 'p', text: "“Because you’re the only man in this house who has been the incident,” he said. “Every one of these plans is written by men describing a night they have never had, in the passive voice, for people who have. In November this house had one. It had a name on it, and the name was yours, and you carried it until February without once asking to put it down. I would like the plan read by somebody who knows what the night looks like from the inside. The rest of us have only seen the paperwork.”" },
          { t: 'p', text: "Wes had nothing to say to that, so he did not say it." }
        ] },
      { tag: 'After', text: "“After the weekend.”",
        fx: { flag: { s4e6Binder: 'after', binderHeld: true }, log: "Thu Apr 8, the chair’s study. Colin gave me the risk plan draft to mark for lies. I said after the weekend." },
        blocks: [
          { t: 'p', text: "“After the weekend.” He heard how it sounded and did not take it back. “There’s a formal.”" },
          { t: 'p', text: "“There is always a formal.” Colin did not take the binder back either. It stayed where he had pushed it. “It is due on the thirtieth. After the weekend is a date. The chair accepts a date.” He put the glasses back on. “Take it with you anyway. You’ve been the incident. It will do you no harm to be in the same room with it.”" },
          { t: 'p', text: "Wes put his hand flat on the cover. It was warm from the lamp." }
        ] }
    ] },
    { t: 'p', text: "Colin turned the blotter a few degrees so it faced the room. It was this year’s calendar, the big kind, a month to a sheet, and he had been writing on it in pencil the way he had written on last fall’s: ticks, initials, a phone number upside down in a corner. One square in the last week of the month had a circle round it in green ink, gone over more than once." },
    { t: 'p', text: "*27.* A Tuesday." },
    { t: 'p', text: "“Footnote,” Colin said. “Somebody at the *Fifth Paper* can read a calendar, which is more than I can say for my own executive board. A hearing is set for the twenty-seventh. A decision in three business days. All of it confirmed, all of it on the record, and not one adjective.” He tapped the circle once with the end of a pencil. “I would like to hire them. I expect they are unavailable.”" },
    { t: 'p', text: "Wes looked at the circle. For a moment he said nothing, and his face said what it had been saying all week, which was nothing either." },
    { t: 'p', text: "“It isn’t our hearing,” he said finally." },
    { t: 'p', text: "“It is not.” Colin laid the pencil down parallel to the binder’s spine. “The house across the street is about to be an example. I would like us to be a different one. That is the whole of what that binder is for. It is a letter to a dean we will never meet, explaining in eleven sections that we are not them, and every sentence in it that isn’t true is a sentence they could have written.”" },
    { t: 'p', text: "The radiator knocked. Through the window a pledge was sweeping the porch the way pledges swept, from the middle outward, so that it all ended up on the steps." },
    { t: 'p', text: "“I am leaving in May,” Colin said. “You know where. Somebody is going to own this in the fall. I would rather it were someone who reads.”" },
    { t: 'p', text: "He did not say who, or how, or that there was anything in the constitution about it. He said it to the window and then picked up the paperback out of his left pocket, which meant the audience was over, and that he had meant every word, and that he did not wish to be thanked." },
    { t: 'set', fx: { stat: { 'colin.bond': 1 } } },
    { t: 'p', text: "Wes stood and picked up the binder. It was heavier than two inches had any right to be." },
    { t: 'p', text: "Tack was in the doorway. Nobody had heard him come; nobody ever did. Blue Kentucky cap, a Folgers can of shells under one arm, the look of a man who had been standing there exactly as long as he wanted to." },
    { t: 'p', text: "“That’s a heavy book, Catcher,” he said. “Lift with your legs.”" },
    { t: 'p', text: "He stood aside to let him through, and did not wait for an answer, because he never did." },
    { t: 'p', text: "Wes carried it out under his arm, down the steps, past the sweeping, and up Jordan toward Briscoe in the flat white light, with a date circled in green behind him on a blotter in a promoted coat closet, and eleven sections against his ribs, and somewhere in them, he supposed, a night in November, written in the passive voice by a man who had tried very hard to leave his name out of it." }
  ],
  next: 'four_north'
});
