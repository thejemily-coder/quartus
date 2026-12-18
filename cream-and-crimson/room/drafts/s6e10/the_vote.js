// S6E10 the_vote — "The Vote" (sc 6; Group C; target ~1,500).
// WED Oct 27, 2010, 8:05 - 8:50 AM (the kitchen; the east side of Jordan still without power since Tuesday, per weather/royalties: power back at 4 PM);
//   6:30 - 7:40 PM (the chapter room). The row has it. A wall post by an A-D-Tau junior (Ashlyn Pace, NEW), lowercase, NO HASHTAG (post 1 is tonight);
//   two comments from the houses that stood with A-D-Tau in the spring: Theta Mu Xi ("Theta Mu"; Brett Kiefer, NEW) and Alpha Nu Psi ("a Nu Psi";
//   Lexi Voorhees, NEW). FIRST NAMING of the allied houses (s6RowSplitNamed). Wes's three facts; the house believes him with no follow-up (s6HouseBacks).
// COMIC BEATS (fold): Naveen (the pearls, backward, three times); Dell's whiteboard timeline (wants it notarized; erased before Friday); Lincoln's three
//   footnotes; Sully 257; Juice: REV-3 retraction of his own E9 eulogy (quotes a phrase only) + the FIRST FRIENDS JOKE of E10 (new form); Teo's law in a word.
// Rhett: "We don't call anybody a liar..." (verbatim; the word is used only in the negative; nobody calls anyone one). Drew: "That's the whole statement."
//   Row texture: three sororities asked about spring pairings, none a Tau or a Nu Psi; the borrowed luck.
// Chapter: Rhett's motion, the Old Spice Guy ("The man your man could smell like."), one no (Wes's). c5 s6e10c5_costume (towel | jeans | horse) -> s6Costume.
// REV-2: Teo's persimmon pudding (his aunt's recipe) made tonight, in foil: "Before the weekend. It's not a weekend errand." Owen's button.
// Effects: s6HouseBacks, s6RowSplitNamed; wes.exposure +1 (<40); wes.rep +1 (<30); teo.bond +1 (<30). NEVER: "ho"; a number; a hashtag; Piper or Reid present.
PART('the_vote', {
  title: "The Vote",
  location: "Lambda Nu · the kitchen; the chapter room",
  time: 'Wed Oct 27, 2010 · 8:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The power on their side of Jordan had been out since Tuesday evening, and the kitchen ran on gas and window. Teo had the back door propped and two burners going. The refrigerator was silent for the first time anyone could remember. It turned out it had been making a sound for years." },
    { t: 'p', text: "Rhett’s laptop was closed on the counter, dead, and the house had no morning paper. So Gabe read it off his phone." },
    { t: 'p', text: "He read it the way he read everything, flat, the weather and the Psalms alike. He read it once. Then he read it again, as though the second reading might be a different document." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'News Feed', items: [
      { from: 'Ashlyn Pace', text: "so wes kincaid cheated on caroline whitlock. which means shes his girlfriend. which means somebody owes kelsey arnett an apology since april", time: 'Tue 11:48 PM' },
      { from: 'Brett Kiefer', text: "some of us said so in april", time: 'Wed 12:02 AM' },
      { from: 'Lexi Voorhees', text: "we stood with yall then and we stand with yall now", time: 'Wed 12:09 AM' }
    ] },
    { t: 'p', text: "Ashlyn Pace was an A-D-Tau junior. Brett Kiefer was a Theta Mu, from the brick house farther up North Jordan. Lexi Voorhees was a Nu Psi. Those two houses had stood with A-D-Tau in the spring, when the row picked sides, and had not sat down since. Nobody in this kitchen had said either name all fall. Gabe had now said both, twice." },
    { t: 'set', fx: { flag: { s6RowSplitNamed: true } } },
    { t: 'p', text: "Wes had known since a little after five yesterday, when Ruth Ann told him in a library lobby. He had walked straight to a fire escape and said it to Piper, and later, in a basement, by flashlight, to the other one. He had not said it in this kitchen." },
    { t: 'p', text: "“That Friday I was single,” he said, to the eggs. Then he lifted his head and said it to the room. “That Friday I was single. The Union was a coffee. My girlfriend is Piper.”" },
    { t: 'p', text: "Teo turned an egg. Sully reached over and took a piece of Wes’s toast. Gabe locked his phone." },
    { t: 'p', text: "Nobody asked a follow-up question. There were fourteen men in that kitchen and not one of them said *which coffee* or *are you sure*. They had heard three facts from a brother and filed them under facts, and went back to eating in the gray light. It was the most useful thing Wes had ever seen this house do." },
    { t: 'set', fx: { flag: { s6HouseBacks: true } } },
    { t: 'p', text: "Naveen had come in the back door on schedule with a Pop-Tart. “Wait,” he said. “Which one is the pearls? Is the Collins girl the pearls?”" },
    { t: 'p', text: "“Caroline is the pearls,” said Gabe." },
    { t: 'p', text: "“So the Collins girl cheated on the pearls.”" },
    { t: 'p', text: "“Nobody cheated on anybody, Naveen,” Drew said, from the doorway." },
    { t: 'p', text: "“So the pearls is the girlfriend.”" },
    { t: 'p', text: "“*Piper* is the girlfriend,” said three people." },
    { t: 'p', text: "Naveen nodded slowly. It was clear from his face that he had it backward, and would have it backward for the rest of the semester, and would defend the backward version on his website." },
    { t: 'p', text: "Dell came in from the hall carrying the whiteboard off its nail with both arms, like a man bringing in a storm window. Under ***PROF. 3:05 AM*** and ***THE RADIO. 8:10 AM. (EGGS.)*** he had added, in red, with a ruler: ***FRI 10/15: SINGLE. SUN 10/17 NOON: NOT.***" },
    { t: 'p', text: "“It’s a timeline,” Dell said. “I want it notarized. Does anybody here know a notary? Rhett. You know a notary.”" },
    { t: 'p', text: "Lincoln set the coffee pot down and took out the pledge book, and read aloud as he wrote, because the pledge book was a public record. “*Wednesday, twenty-seven October. The house has heard that a brother cheated on a woman who is not his girlfriend with a woman he was not seeing, on a night when he was seeing no one.*” He made three small marks. “Footnote one. *Alleged.* Footnote two. *The pledge takes no position.*” He wrote the third and looked at it. “Footnote three. *The pledge has a position.*”" },
    { t: 'p', text: "Sully, through toast: “Two hundred fifty-seven days and I still can’t follow your week.”" },
    { t: 'p', text: "Juice had been silent at the end of the table, which for Juice was a form of preparation. He took his glasses off. He stood. He put a hand on his heart." },
    { t: 'p', text: "“Gentlemen. A correction for the record.” He looked at the ceiling, where the dead light fixture was. “Nine days ago, in this kitchen, I said that several houses on this street were going to have to find something to talk about at dinner.” He bowed his head. “I spoke too soon. They found it. I regret the error.”" },
    { t: 'p', text: "He sat down and put his glasses back on, and the table took a second, and then went." },
    { t: 'p', text: "Juice held up one finger, judicially, before it settled. “And I want to make one more point, as a matter of law. The row is saying he cheated on his *friend.*” The finger tilted toward the TV room, where a couch was. “You can’t cheat on a friend. That’s what makes her a *friend.* It’s the one thing friends are for. It’s airtight. I’d take it to the Supreme Court.”" },
    { t: 'p', text: "The table went up again, louder." },
    { t: 'p', text: "Teo did not turn around from the stove. “Law,” he said." },
    { t: 'p', text: "It was one word, and everybody knew all of it. Juice held up both hands. Dell lowered the whiteboard an inch." },
    { t: 'p', text: "“And the board’s erased by Friday,” Teo said to the eggs. “Every letter. I don’t care what it says. It’s erased.”" },
    { t: 'p', text: "Rhett had his legal pad, with one line at the top underlined twice. He tapped it with his pen, and the table quieted the way it did for Rhett, out of curiosity more than respect." },
    { t: 'p', text: "“The house’s position,” Rhett said. “For anybody who asks you at a party, at a class, at a gas pump. We don’t call anybody a liar. Not the Taus. Not Arnett. *Especially* not Arnett.” He looked down the table, once, at each of the men most likely to forget that. “We say Kincaid’s our guy and we pass the potatoes.”" },
    { t: 'p', text: "Drew, from the doorway: “That’s the whole statement.”" },
    { t: 'p', text: "It was." },
    { t: 'p', text: "“Calendar,” Rhett said, flipping the page. “Unrelated. Three sororities have asked about spring pairings this month. Three. In October.” He read their names off. Pi Theta was one. None of them was a Tau, and none was a Nu Psi. “I mention it as a calendar matter.”" },
    { t: 'p', text: "Wes heard what it was. When the row split, his house had landed on the side of Zeta Chi and Kappa Rho, and that side had been good to it since. Lambda Nu had not earned that. It had been lent, because a girl in pearls sat on the arm of a couch in this house twice a week and the row could see her doing it. The house’s luck was borrowed, and he knew from whom, and he ate the rest of his eggs." },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'card', kind: 'time', text: "6:30 PM · the chapter room" },
    { t: 'p', text: "The power came back at four. By chapter every clock in the house blinked twelve, and nobody had set them, and the meeting started by Drew’s watch." },
    { t: 'p', text: "Old business concerned a gutter. Under new business Drew said, “Saturday,” and Rhett rose." },
    { t: 'p', text: "“The chair recognizes the social chair, God help it.”" },
    { t: 'p', text: "“Brothers.” Rhett held the legal pad to his chest. “It has been a week in which this house has been in the news. I move that the brother who is the week’s headline attend our Halloween party as the Old Spice Guy.” He let it sit. “The man your man could smell like.”" },
    { t: 'p', text: "The room made the sound of a ballpark with a ball still in the air." },
    { t: 'p', text: "“Second,” said Sully, before Rhett had finished sitting down." },
    { t: 'p', text: "“Third,” said Dell, which was not a thing." },
    { t: 'p', text: "“Is there discussion?” Drew asked, in the voice of a man who knew there would be none worth having. Wes opened his mouth. “Seeing none,” Drew said. “All in favor.”" },
    { t: 'p', text: "The ayes took out a window." },
    { t: 'p', text: "“Opposed.”" },
    { t: 'p', text: "“No,” Wes said, alone, into the silence the ayes had left, which made it the funniest no in the history of the chapter." },
    { t: 'p', text: "“The ayes have it,” said Drew. “The headline goes as the Old Spice Guy. Mr. Kincaid. The chair invites you to say how far you’re prepared to commit.”" },
    { t: 'choice', id: 's6e10c5_costume', style: 'dialogue', prompt: "The chapter has spoken, with one dissent. Thirty men waiting to hear how far you’ll go.", options: [
      { tag: 'All in', text: "“If I’m doing it, I’m doing it. Towel. No shirt. The voice.”",
        fx: { flag: { s6Costume: 'towel' }, log: "Wed Oct 27, chapter. The house voted me the Old Spice Guy for Saturday. One no, mine. I said if I'm doing it, I'm doing it: towel, no shirt, the voice." },
        blocks: [
          { t: 'p', text: "“If I’m doing it,” Wes said, “I’m doing it. A towel. No shirt.” He paused. “The voice.”" },
          { t: 'p', text: "“Do the voice,” said thirty men." },
          { t: 'p', text: "He did not. “Saturday,” he said, low and level, looking just past Drew’s left ear. The room lost its mind anyway, because it turned out that was the voice." }
        ] },
      { tag: 'Terms', text: "“A towel. Over jeans. And I’m not doing the voice.”",
        fx: { flag: { s6Costume: 'jeans' }, log: "Wed Oct 27, chapter. The house voted me the Old Spice Guy for Saturday. One no, mine. I said a towel over jeans, and I'm not doing the voice." },
        blocks: [
          { t: 'p', text: "“A towel,” Wes said. “Over jeans. And I’m not doing the voice.”" },
          { t: 'p', text: "“Point of order,” said Rhett. “The voice is the costume.”" },
          { t: 'p', text: "“The towel is the costume,” said Drew. “The chair rules for the brother. Somebody else can do the voice.”" },
          { t: 'p', text: "Dell did it immediately, from the back, badly, and was told to stop." }
        ] },
      { tag: 'The horse', text: "“The towel. And I need a horse.”",
        fx: { flag: { s6Costume: 'horse' }, log: "Wed Oct 27, chapter. The house voted me the Old Spice Guy for Saturday. One no, mine. I said fine, the towel, and I need a horse. Teo's broom." },
        blocks: [
          { t: 'p', text: "“The towel,” Wes said. “And I need a horse.”" },
          { t: 'p', text: "Every head in the room turned to the back corner, where Teo stood with his arms folded, because anything in this house that could be ridden was in the kitchen." },
          { t: 'p', text: "Teo looked at the ceiling for some time. “The broom,” he said. “The red one. Not the good one. And it comes back with every bristle it left with.”" },
          { t: 'p', text: "The room applauded the broom." }
        ] }
    ] },
    { t: 'p', text: "Afterward the kitchen smelled of something dark and spiced, a little like a pumpkin that had gone to college. A baking dish of it was cooling on the counter by the window." },
    { t: 'p', text: "Teo had Nana Lou’s plate out. He cut the pudding into squares and laid them on the glass edge to edge, so that only the rim showed, and crimped foil over it all the way around with his thumb." },
    { t: 'p', text: "“Persimmon,” Teo said. “My aunt’s. It’s October, and it travels.” He put the plate into Wes’s hands. It was still warm on the bottom. “Before the weekend. It’s not a weekend errand.”" },
    { t: 'p', text: "“Thursday,” Wes said. “After class.”" },
    { t: 'p', text: "“Thursday.” Teo turned the water on in the sink. “Don’t put it on the seat loose. I’ll show you how to belt it.”" },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "Owen was at the second sink doing the chapter’s glasses. He had not said a word all day. He saved words up and spent one at a time, and he set a glass upside down on the towel and spent it." },
    { t: 'p', text: "“Does Piper know?”" },
    { t: 'p', text: "“She knew before you did.”" },
    { t: 'p', text: "Owen thought about that. “Okay,” he said. “Good.” He picked up the next glass." }
  ],
  next: 'royalties'
});
