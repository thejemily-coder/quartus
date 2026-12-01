PART('midterm_wed', {
  title: "Until I’m Bored",
  location: "Ballantine Hall · Lowell’s seminar room",
  time: 'Wed Oct 21, 2009 · 2:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lowell came in at 2:31, sat on the table, and did not take attendance. He had not taken it since 1998. He took a piece of chalk out of his corduroy pocket instead, the way other men take out keys, and wrote the midterm on the board in one go without looking back at them." },
    { t: 'p', text: "*Forces or people. Pick one and defend it until I’m bored.*" },
    { t: 'p', text: "Then, underneath, smaller, with a little flourish on the K:" },
    { t: 'p', text: "*You may not use the French Revolution, Mr. Kincaid.*" },
    { t: 'p', text: "Twelve chairs. Eleven people turned to look at the twelfth." },
    { t: 'p', text: "“Bread guy’s been disarmed,” said Pruitt, under the Colts hat, with real joy." },
    { t: 'p', text: "“Mr. Pruitt is correct, which I’d like the record to show is a first.” Lowell pushed his reading glasses up into his hair and left them there. “Blue books are on the radiator. Ninety minutes. Pen or pencil, I don’t care. Partial credit is a force. Resist it.”" },
    { t: 'p', text: "Ms. Ferris passed the stack down. Wes took one off the top and opened it flat. The paper was faintly blue and very thin, the lines a little crooked, and the whole thing smelled like a filing cabinet. Eight pages. Nobody had written anything in it yet. That was the most frightening thing about it." },
    { t: 'p', text: "No France. He had been leaning on four pounds of bread since August and somebody had just taken it out from under him, kindly, in chalk." },
    { t: 'p', text: "In September he had stood up in a basement under a stain shaped like Ohio and said *forces* to a room of twelve with a radiator knocking, and he had meant it. Hail on the wheat. The price of a loaf. Swap every name in Paris for a different one. He had liked the argument because it let a person off. You could stand anywhere in it and not be the one." },
    { t: 'p', text: "Since September: a boy on a landing, already on his side. A clerk on the night shift who copied two names off two IDs because copying names was his job, and did it neatly. A girl with a ruler who looked at the neat thing on a Monday and did not look away from it." },
    { t: 'if', cond: "f['page.road'] === 'LEVERAGE'", then: [
      { t: 'p', text: "The page was on a shelf on Jordan Avenue tonight, in a borrowed book, between fish and a green margin. His bag was lighter by a sheet of paper. He kept noticing it, the way you keep noticing a tooth." }
    ], else: [
      { t: 'p', text: "The page was in his bag, under the chair, folded once in chapter eight of an accounting text. He could feel where it was without looking, the way you can feel where a door is in the dark." }
    ] },
    { t: 'p', text: "Tonight at eleven his name went on the internet, in a paper that had no editor, next to a box the police had checked. He had said *on.* He had meant that too." },
    { t: 'p', text: "Lowell swung one foot and read a paperback with the cover folded back. Pruitt was already writing, fast, something with Napoleon in it." },
    { t: 'choice', id: 'e7m2_midterm', style: 'action', prompt: "*One blue book. No France.*", options: [
      { tag: 'Forces', text: "Forces. The record cold, the midnight-to-six rule, a house’s mortgage, a law that doesn’t exist yet.",
        fx: { stat: { 'wes.grades': 1 }, flag: { midterm: 'forces' }, log: "Wednesday. A blue book, in pen." },
        blocks: [
          { t: 'p', text: "He wrote *Forces* at the top and underlined it once, and then he did what he knew how to do." },
          { t: 'p', text: "*A rule that says no one may be called between midnight and six is a force. So is a mortgage. So is a law that would protect the person who picks up the telephone, in a state that has not written it yet. Put a different boy on any landing in this state and the telephone costs the same.*" },
          { t: 'p', text: "It was good. It moved. He could defend every line of it until anybody was bored." },
          { t: 'p', text: "He believed about two-thirds of it. Somewhere on page five he noticed the third, the part that knew it had been somebody’s hand on the boy’s shoulder and not the weather, and he wrote around it in a long sentence with a semicolon, the way you walk around a wet spot on a floor." }
        ] },
      { tag: 'People', text: "People. Somebody rolled him on his side. Somebody said take him home. Somebody copied the names.",
        fx: { stat: { 'colin.bond': 1 }, flag: { midterm: 'people' }, log: "Wednesday. A blue book, in pen." },
        blocks: [
          { t: 'p', text: "He wrote *People* at the top. It looked wrong in his own hand, like a signature he had practiced." },
          { t: 'p', text: "*Somebody turned him on his side. That is not a force. A force does not fold a sweatshirt. Somebody else said take him home. Somebody wrote down the names because it was his job, and somebody read them because it was hers. Every one of these was a person who could have done otherwise, and that is the whole of my argument and also the problem with it.*" },
          { t: 'p', text: "He was changing sides in ink, on the record, for a grade. In the middle of page three a sentence was in the room with him that he had not written: a girl on a fire escape in August, not looking at him. *You only think it’s forces because you’re afraid of what you’d do if it were people.*" },
          { t: 'p', text: "He did not cite it. He did not have to. It was in the margin of everything." }
        ] },
      { tag: 'The record', text: "Refuse the frame: whoever writes it down. A binder is a force until somebody opens it; then it’s a person.",
        fx: { stat: { 'wes.grades': 1 }, flag: { midterm: 'record' }, log: "Wednesday. A blue book, in pen." },
        blocks: [
          { t: 'p', text: "He wrote *Neither* at the top, crossed it out, and wrote *Whoever writes it down.*" },
          { t: 'p', text: "*A record is a force. It sits in a building and does nothing, and it is very patient. A binder on a desk is a force until somebody opens it. Then it is a person, and the question is no longer what happened but who is willing to have read it.*" },
          { t: 'p', text: "It was the Rubicon again, the goats and the farmers, the ones somebody could afford to keep. He had said it to this room in September and not known yet that it was about him. He knew now. He wrote faster." }
        ] }
    ] },
    { t: 'p', text: "He wrote for eighty-eight minutes and did not look at the door once. When he finally lifted his head the radiator was ticking and Pruitt was asleep sitting up and the window had gone from white to gold." },
    { t: 'p', text: "He took the book up himself. Lowell turned it over in his hands and opened it to the first page and looked at the ink, not the words." },
    { t: 'p', text: "“You wrote in pen.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“Reckless.” He closed it and put it on top of the stack, squared. “Good.”" },
    { t: 'if', cond: "f['page.road'] === 'PRESS'", then: [ { t: 'goto', scene: 'page_press' } ] }
  ],
  next: 'cut_fifth'
});
