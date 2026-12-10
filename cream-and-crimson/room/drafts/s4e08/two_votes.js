// S4E08 two_votes — "Inside the Margin" — Lincoln (Group C). Tue Apr 13, 7:35–7:58 PM. Wells Library, fourth floor west, the table
// by the windows (Session 12's venue, S4E06). Lincoln early: folder SESSION 13, printed agenda, three sharpened pencils, his thermos
// (the LINCOLN mug lives on the fourth hook at Lambda Nu; cited, not present). "You're twenty-five minutes early. I'll note it as
// enthusiasm." He asks NOTHING about the weekend. m9 s4e8m9_rush (straight | as a statistics question). LINCOLN IN ORDER (the PLAN):
// the numbers (two votes, Oct 5, 2009; a sample, not an injury); a statistics question (the electorate turns over; inside the margin;
// "I would not publish on it. I would also not bet against it."); declares the conflict (House Statistician, Non-Member, For Life,
// thirty to nothing, "Thirty. I counted."; a bid ends the title; he has a mug, as previously noted); merits not favor (asked in
// September by someone who slept). Wes's true half. "I'll take it as tabled. Tabled is not dead." as a self-citation ("As previously
// held."). Not a yes. Ruth Ann arrives with a thermos; hand-off to session_thirteen. NEVER: a yes; Owen present; the weekend; pity.
// Flags: lincolnRushAsked, rushTabled, s4e8Rush. Stats: lincoln.bond +1 (clamped 25).
PART('two_votes', {
  title: "Inside the Margin",
  location: "Herman B Wells Library · the fourth floor, the west windows",
  time: 'Tue Apr 13, 2010 · 7:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lincoln was already there. Lincoln was always already there. He sat at the end of the long blond table with the scar down the middle, in the necktie, with the window going orange behind him, and in front of him in a row, each square to the table’s edge: the folder, the printed agenda, his thermos, and three pencils sharpened to the same length, as if they had been issued." },
    { t: 'p', text: "The folder had a new label. **SESSION 13 (SPRING) — TUESDAY.**" },
    { t: 'p', text: "He looked up when Wes came round the stacks, for exactly as long as he did on any Tuesday, about one second, and then at his watch." },
    { t: 'p', text: "“You’re twenty-five minutes early,” Lincoln said. “I’ll note it as enthusiasm.”" },
    { t: 'p', text: "He wrote something very small in the top margin of the agenda and set the pencil back in its row." },
    { t: 'p', text: "Wes sat down in the chair with its back to the stacks. He waited for the question. Lincoln lived four doors down; the fourth floor of Briscoe had heard Sunday morning through its own windows. Wes waited for him to mention it." },
    { t: 'p', text: "Lincoln uncapped his thermos and poured a capful of tea and drank it and looked at the agenda." },
    { t: 'p', text: "That was all. Lincoln was not going to ask. Not tonight, not in the minutes. He was going to call the session to order at eight as if it were any Tuesday, and that was the kindest thing anybody had done for Wes in two days, and Lincoln would have denied it was a thing at all." },
    { t: 'p', text: "Wes had come up early for a reason. He had been carrying it since Owen passed him the bread twice." },
    { t: 'choice', id: 's4e8m9_rush', style: 'dialogue', prompt: "*Owen. The fall. Lincoln.*", options: [
      { tag: 'Straight', text: "“Rush with Owen in the fall.”",
        fx: { flag: { s4e8Rush: 'straight' }, log: "Tue Apr 13. I asked Lincoln to rush Lambda Nu again in the fall, with Owen." },
        blocks: [
          { t: 'p', text: "“Owen Renner says to ask him in the fall,” Wes said. “So I’m going to ask him in the fall. I want to ask you at the same time.” He put his hands flat on the table. “Rush again. With him. In September.”" },
          { t: 'p', text: "Lincoln set the cap of the thermos down on the table, upside down, precisely." }
        ] },
      { tag: 'Statistics', text: "“Question for the statistician.”",
        fx: { flag: { s4e8Rush: 'stats' }, log: "Tue Apr 13. I asked Lincoln, as a statistics question, whether he'd rush Lambda Nu again in the fall, with Owen." },
        blocks: [
          { t: 'p', text: "“I have a question for the House Statistician,” Wes said." },
          { t: 'p', text: "Lincoln picked up a pencil." },
          { t: 'p', text: "“A candidate falls short of a bid by two votes. Seven months later the house has turned over. Owen Renner says ask him in the fall. What are the odds on the same candidate, same house, in September, if he runs with Owen?”" },
          { t: 'p', text: "Lincoln looked at him over the pencil for some time." },
          { t: 'p', text: "“You have framed it as my second point,” he said. “I will have to give my first point anyway. It is in the order.”" }
        ] }
    ] },
    { t: 'p', text: "“The numbers,” Lincoln said. “October fifth, two thousand nine. A Monday. I was denied by two votes. I was told so by the chair, in person, so that I would not have it from a hallway. He was very correct about it.” He said it the way he read an attendance figure. “I have not regarded it as an injury. I have regarded it as a sample.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“So it is a statistics question.” He drew a line on the agenda’s margin, short, and a second one beside it. “The electorate is not the electorate that voted. In May a number of seniors will leave. In the fall a pledge class will enter, and some of that pledge class has eaten my rice. Two votes is inside the margin. It is noise.” He looked at the two lines. “I would not publish on it. I would also not bet against it.”" },
    { t: 'p', text: "Wes started to say something and Lincoln lifted one finger from the table, not high." },
    { t: 'p', text: "“I declare a conflict,” Lincoln said. “I am the House Statistician, Non-Member, For Life. By a vote of thirty to nothing.” A pause, which he left for the number. “Thirty. I counted. A bid ends the title. A member cannot be a non-member. I like the title. It is the only title I have in this country that is not on a visa.” He turned the thermos cap a quarter turn on the table. “And I have, as previously noted, a mug. It hangs on the fourth hook. I do not want to stop seeing it when I come in.”" },
    { t: 'p', text: "“You’d still have the mug.”" },
    { t: 'p', text: "“It would be the same mug. It would be a different mug.” He let that stand. “The last point. I want it on the merits. If I am asked, I want to be asked because the house is better with me in it. I do not want to be asked because Counsel is having a week.” He said *a week* without any weight on it at all, the way he said *Tuesday,* and it was the only time he came near it, and he came no nearer. “If that is the reason, I would prefer to be asked in September, by someone who has slept.”" },
    { t: 'p', text: "Wes looked at the scar in the table." },
    { t: 'p', text: "“It isn’t that,” he said." },
    { t: 'p', text: "It was partly that. He knew it was. He wanted one thing next fall that was simply good, that would not need a sentence to make it sound kind. He did not say that half. He said the half that was true without him in it." },
    { t: 'p', text: "“The house is better with you in it,” he said. “Thirty people already said so. You counted.”" },
    { t: 'p', text: "Lincoln looked at him for longer than one second. It was the longest look he had given him all evening. Then he picked up the second pencil, the middle one, and wrote one line in the margin of the agenda, beside the two short strokes, in his small upright hand. Wes could read it upside down." },
    { t: 'p', text: "*Item (not on agenda). Rush, fall. Tabled.*" },
    { t: 'p', text: "“I’ll take it as tabled,” Lincoln said. He held the pencil up, point to the ceiling, like a man about to cite a case. “Tabled is not dead. As previously held. The precedent concerned a different participle.”" },
    { t: 'p', text: "*Closed is not dead.* He had said that in January, in the passenger seat, ten miles down 37 with a clementine in his hand, and he had got it off a laminated card in the inside pocket of Wes’s coat. He knew he had. He was citing himself, and through himself the card, and he let Wes watch him know it." },
    { t: 'p', text: "“That’s not a yes.”" },
    { t: 'p', text: "“It is not a yes. It is a tabled item. The two are formatted differently.” He set the pencil back in the row, in its own place, between the other two. “Bring it back in September. Bring Mr. Renner. I will have the figures.”" },
    { t: 'set', fx: { flag: { lincolnRushAsked: true, rushTabled: true } } },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "Footsteps on the west stair; not the ones Wes listened for. Ruth Ann came up into the light with her flat blue cushion under one arm and a thermos held against her chest like something she was nervous to be carrying." },
    { t: 'p', text: "“I am early,” she said. “Is that permitted?”" },
    { t: 'p', text: "“It is entered,” Lincoln said. “He was earlier.” He moved the folder an inch toward the center of the table, which meant the session was nearly a session. It was seven fifty-eight." }
  ],
  next: 'session_thirteen'
});
