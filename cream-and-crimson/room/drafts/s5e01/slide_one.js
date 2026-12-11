// S5E01 slide_one — "A Presentation in Four Parts" — Mon May 10, 2010, 7:15–8:20 PM, the den. Wes POV. heat 0.
// Teddy's phone lobby: Nora's laptop, hired ("It's a tax." / "How much." / "I'll bill you."); a title slide in capitals; a yardstick
// for a pointer. Slide one of four: safety. Box scores filed from his mother's phone, "a borrowed press box." Luis Reyes has a phone.
// Jim: "Thirteen." Ellen: "Or high school." Teddy: "Those aren't the same year." Jim: "Whichever's later." m8 s5e01m8_slide
// (abstain | nonbinding | thirteen). Slides two through four announced for future dates; the laptop closed with dignity. He loses.
// Behind it, the news on mute: Kagan at a podium in the East Room; never a judge. Wes says nothing and keeps it for the telephone.
// Nora stays after: Connor's graduation Saturday, on film; Dad puts two rolls of Tri-X on the arm of the couch. "You're carrying that
// like it's full." He does not answer. LOST tomorrow; Ellen's theory and yellow pad; the finale the twenty-third; "Hm."
// NEVER: Teddy's age; a phone granted; Nora naming anyone; the ask. Flags: s5TeddySlide (1), s5e1Slide.
PART('slide_one', {
  title: "A Presentation in Four Parts",
  location: "Carmel · the den",
  time: 'Mon May 10, 2010 · 7:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The presentation was at a quarter past seven, in the den, and attendance was mandatory. Teddy had put it on the board that morning in orange crayon under ***W. — HOME.***: ***7:15 DEN. PRESENTATION. ALL.*** Somebody, overnight, had added ***(ALL?)*** in purple, and somebody else had crossed the purple out in green." },
    { t: 'p', text: "He had borrowed Nora’s laptop for it. Borrowed was not the word Nora used." },
    { t: 'p', text: "“It’s a tax,” she said, from the end of the couch, when Teddy plugged it into the television with a cable he had found in the garage and labeled." },
    { t: 'p', text: "“How much,” said Teddy." },
    { t: 'p', text: "“I’ll bill you.”" },
    { t: 'p', text: "The family sat where it always sat. Their father in the leather chair, with his reading glasses on and nothing to read. Their mother on the near end of the couch with her feet under her and a cup of tea she was not going to drink. Nora at the far end in the army jacket. Wes on the floor with his back against the couch between them, because that had been his place since he was Teddy’s height, and the phone face up on the arm above his shoulder, where he could see it." },
    { t: 'p', text: "The television in the corner had been on the news when they came in, and Teddy had not been able to work out how to get his laptop onto the big screen without turning the news off, so the presentation went up on the big television and the news stayed on, muted, on the small one by the bookshelf. A woman stood at a podium in a room with chandeliers. The crawl under her said she would be the first nominee in nearly forty years who had never been a judge." },
    { t: 'p', text: "Wes looked at it for a second longer than he looked at anything else in the room. He did not say anything. He put it away, the way you put a coin in a pocket to show someone later." },
    { t: 'p', text: "The title slide came up. It was white letters on black, all capitals, in the font Teddy used for everything." },
    { t: 'p', text: "***THE CASE FOR A PHONE.*** / ***A PRESENTATION IN FOUR PARTS.*** / ***PART ONE: SAFETY.***" },
    { t: 'p', text: "Teddy stood beside the screen with a yardstick from Menards. He had a clipboard under the other arm. He waited for quiet, though there had not been any noise." },
    { t: 'p', text: "“Thank you for coming,” he said." },
    { t: 'p', text: "“It was on the board,” said their father." },
    { t: 'p', text: "“Thank you for coming anyway.” Teddy clicked. ***SLIDE ONE: SAFETY.*** It had three bullet points and a clip-art ambulance. He touched each bullet with the end of the yardstick as he read it." },
    { t: 'p', text: "The first was that a person on a ball field after dark with no phone was a person on a ball field after dark. The second was that he currently filed his box scores from his mother’s phone, which he called a borrowed press box, and which made him, he said, a reporter without credentials, and his mother a source he had to protect, which was a conflict. The third was a single line: ***LUIS REYES HAS A PHONE.***" },
    { t: 'p', text: "“Luis Reyes,” said their mother, “has a mother who delivers babies for a living and three people in that house who drive.”" },
    { t: 'p', text: "“That’s not on the slide.”" },
    { t: 'p', text: "“I know. I’m adding it.”" },
    { t: 'p', text: "Teddy looked at the yardstick as if it had let him down. Then he turned to the leather chair. He did not ask the question. He did not need to; he had put it in the font." },
    { t: 'p', text: "Their father took his glasses off." },
    { t: 'p', text: "“Thirteen,” he said." },
    { t: 'p', text: "“Or high school,” said their mother." },
    { t: 'p', text: "“Those aren’t the same year,” said Teddy." },
    { t: 'p', text: "“Whichever’s later,” said their father, and put his glasses back on." },
    { t: 'p', text: "There was a silence in which everybody in the den, including Teddy, understood exactly what had happened. Teddy turned the clipboard over and wrote something on the back of it. Then he turned to the floor, where his last hope was sitting with its back against the couch." },
    { t: 'p', text: "“Wes. You’re a voter. You’re the only one here who had a phone at school.”" },
    { t: 'p', text: "“Nora has a phone at school.”" },
    { t: 'p', text: "“Nora doesn’t count. Nora’s a *source.*” Nora did not look up. “You have to vote.”" },
    { t: 'choice', id: 's5e01m8_slide', style: 'dialogue', prompt: "*The motion is before the house.*", options: [
      { tag: 'Abstain', text: "“I abstain.”",
        fx: { flag: { s5e1Slide: 'abstain' }, log: "Mon May 10, the den. Teddy made the case for a phone. Slide one of four. I abstained." },
        blocks: [
          { t: 'p', text: "“I abstain.”" },
          { t: 'p', text: "“You can’t abstain. You’re a *brother.*”" },
          { t: 'p', text: "“He can abstain,” said their father, from behind his glasses. “He’s of age.”" },
          { t: 'p', text: "Teddy wrote that down too. He wrote it the way a man writes down the name of an official he intends to remember." }
        ] },
      { tag: 'Soft yes', text: "“Non-binding yes.”",
        fx: { flag: { s5e1Slide: 'nonbinding' }, log: "Mon May 10, the den. Teddy made the case for a phone. Slide one of four. I gave him a non-binding yes." },
        blocks: [
          { t: 'p', text: "“Non-binding yes.”" },
          { t: 'p', text: "Teddy’s whole face went up. Then it came down again as he worked out the first word. “What’s *non-binding.*”" },
          { t: 'p', text: "“It means I’m for you and it doesn’t do anything.”" },
          { t: 'p', text: "Teddy thought about that. “I’m putting it in the record anyway.”" },
          { t: 'p', text: "“There is no record,” said their mother." },
          { t: 'p', text: "“There’s always a record,” said Teddy, and wrote it on the clipboard, and underlined it." }
        ] },
      { tag: 'Side with Dad', text: "“Ask me when you’re thirteen.”",
        fx: { flag: { s5e1Slide: 'thirteen' }, log: "Mon May 10, the den. Teddy made the case for a phone. Slide one of four. I told him to ask me when he's thirteen." },
        blocks: [
          { t: 'p', text: "“Ask me when you’re thirteen.”" },
          { t: 'p', text: "Teddy looked at him for a long moment, the yardstick at his side like a sword someone had handed back to him hilt first." },
          { t: 'p', text: "“That’s Dad’s answer,” he said. “You just said Dad’s answer.”" },
          { t: 'p', text: "“It’s a good answer.”" },
          { t: 'p', text: "“It’s a *traitor* answer,” said Teddy, with great dignity, and Nora, at the end of the couch, made a sound into her sleeve that she would later deny." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5TeddySlide: 1 } } },
    { t: 'p', text: "Teddy clicked to the last slide. It was black, and said, in the same capitals, ***PARTS TWO THROUGH FOUR: DATES TO BE ANNOUNCED.***" },
    { t: 'p', text: "“Part two is cost,” he said. “Part three is responsibility. Part four is a surprise.” He closed the laptop. He did it slowly, with both hands, the way you close a book at a funeral, and unplugged the cable and wound it round his hand and put the yardstick under his arm. “Thank you. I’ll take questions at a later date.”" },
    { t: 'p', text: "He went upstairs. They heard each step. He had lost; he knew he had lost; and he had the whole summer, and a slide that said *surprise.* Their mother looked at their father over the cup of tea, and their father did not look back, which in that house was the same as looking." },
    { t: 'p', text: "“*LOST* is tomorrow,” said their mother, to the room, in the same voice she used to announce a quiz. She had a yellow legal pad on the arm of the couch with a column of names down the left side and arrows between them. “I have a theory. It involves the wine bottle and the cork. I am not sharing it until it has been tested. The last one is the twenty-third. I have it on the calendar, and I don’t want a single person in this house to make plans for the twenty-third.”" },
    { t: 'p', text: "“Hm,” said their father." },
    { t: 'p', text: "“That’s not a plan, Jim. That’s a noise.”" },
    { t: 'p', text: "Their father got up, and went out, and came back a minute later from the hall closet. He put two small yellow boxes on the arm of the couch by Nora’s elbow without a word, and went back to his chair." },
    { t: 'p', text: "Tri-X. Two rolls. Nora looked at them, and then at him, and he was reading again." },
    { t: 'p', text: "“Connor’s graduation,” she told Wes, when their parents had gone through to the kitchen. “Saturday. I’m shooting it. On film, not the little camera. I asked for two rolls.” She turned one of the boxes over in her fingers and read the back of it, which she knew by heart. “I asked last Tuesday. He didn’t say anything. That’s how you know he’s going to.”" },
    { t: 'p', text: "“Seventy-two pictures of Connor.”" },
    { t: 'p', text: "“Thirty-six of Connor. Thirty-six of whatever happens.” She put the boxes in the pocket of the army jacket, one in each, so that she was weighted evenly. Then she looked at the arm of the couch above his shoulder, where his phone lay face up, the screen dark, exactly where he had put it at a quarter past seven and checked, he now realized, at least four times." },
    { t: 'p', text: "“You’re carrying that like it’s full,” Nora said." },
    { t: 'p', text: "He did not answer. She did not need him to. She went down to the basement, and he sat on the floor of the den with the news still on, mute, the woman at the podium, the chandeliers, the crawl going round. He was going to tell somebody about her. He was going to tell somebody at about midnight tomorrow, and that somebody was going to have an opinion about the chandeliers." }
  ],
  next: 'holding_its_breath'
});
