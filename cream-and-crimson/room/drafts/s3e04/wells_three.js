// S3E04 wells_three — TIER-1 (W/C; Kelsey present 9:10-9:25) · set piece. A yard of table; no touch; surnames.
// Choices: e4m6_upstairs (wellsInvite up|warned; she comes up on both), e4c6_witness (studyCard wk|ka; kelsey.ledger +1 on wk).
// Fixed: kMetCaroline, everyDoor; kelsey.ledger +1; caroline.bond +1 (clamp 18). Reads kWord (stairs line) and wellsInvite/studyCard inline.
// RULING 10: while Kelsey is at the table Caroline says "I" (five times, counted on the page) and never "the desk"; Wes never "the source".
// Verbatim: "You thanked every door." / Kelsey's stairs line / "Twenty. The desk has amended its count." The laugh is not the honk.
// Kelsey's lines to be voice-checked by group B.
PART('wells_three', {
  title: "You Thanked Every Door",
  location: "Herman B Wells Library · the west stair · the fourth-floor table",
  time: 'Tue Jan 26, 2010 · 9:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "They were ten minutes late, and it was his fault only in the sense that he had been there. Kelsey had walked him the whole way from Teter with her hands in her coat pockets and the yellow scarf wound twice. At the foot of the west stair she stopped and looked up the well, four floors of it, like a person sizing up a gym she had not played in." },
    { t: 'p', text: "“So do I come up? Or is it, like, a members thing. Is there a knock.”" },
    { t: 'choice', id: 'e4m6_upstairs', style: 'dialogue', options: [
      { tag: 'Plain', text: "“Come up.”",
        fx: { flag: { wellsInvite: 'up' } },
        blocks: [
          { t: 'p', text: "“Come up.”" },
          { t: 'p', text: "“*Okay,* that was fast. I had a whole speech.” She took the first flight two at a time and waited for him on the landing. “It had points.”" }
        ] },
      { tag: 'Joke', text: "“It’s three people and a ledger. You’ll be bored in four minutes.”",
        fx: { flag: { wellsInvite: 'warned' } },
        blocks: [
          { t: 'p', text: "“It’s three people and a ledger. You’ll be bored in four minutes.”" },
          { t: 'p', text: "“I’ve got four minutes.” She looked at her wrist, where there had never been a watch. “Starting when I see the ledger. Go.”" }
        ] }
    ] },
    { t: 'p', text: "On the fourth floor she dropped to a whisper. It was the loudest whisper he had ever heard. A boy at a carrel forty feet off turned his head." },
    { t: 'p', text: "“It’s so *quiet,*” she said. “I feel like I’m going to get carded.”" },
    { t: 'p', text: "The table was where it always was, in the bound periodicals. Three chairs. The fourth still faced its wall. The light still hummed, and Lincoln was under it in the necktie with a letter laid flat beside his thermos. His folder said **SESSION 3 (SPRING) — TUESDAY, RESTORED.**" },
    { t: 'p', text: "“The library has replied,” he said, before anything else. “They say it is the bulb. It is unsatisfactory.”" },
    { t: 'p', text: "She was there already. The camel coat was on, and under it the gray cardigan, with the gold lamb on the collar an inch back from the point. The legal pad in front of her was headed **SESSION 3.** She was gray under the eyes." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She did not mention the ten minutes. She had seen that there were two of them, and the ten minutes had stopped being the item." },
    { t: 'p', text: "Lincoln rose. He did it in stages, like a man who has read how." },
    { t: 'p', text: "“The quorum recognizes a guest.” Then, because he was scrupulous: “The guest is also my captain. I declare the conflict.”" },
    { t: 'p', text: "“Linc! Hi!” She had her hand up for a high five before she had thought about where she was. He gave her one, gravely, and sat down. “He’s my best passer,” she told Wes. “Don’t tell Bree.”" },
    { t: 'p', text: "“It is minuted,” Lincoln said." },
    { t: 'if', cond: "f.wellsInvite === 'warned'", then: [
      { t: 'p', text: "“He said I’d be bored in four minutes,” Kelsey told the table. “I’m timing it.”" },
      { t: 'p', text: "“Then we have four minutes. Mr. Zhou, strike the agenda.”" },
      { t: 'p', text: "Lincoln struck it. He used a ruler." }
    ] },
    { t: 'p', text: "Then Caroline stood up." },
    { t: 'p', text: "She did not stand for people. In five months he had not once seen her do it. She came round the end of the table in the coat and put her hand out, and it was a real handshake. Then her other hand went over it." },
    { t: 'p', text: "“Caroline Whitlock.”" },
    { t: 'p', text: "“Kelsey Arnett! Hi!”" },
    { t: 'p', text: "For half a second Caroline looked at her as she looked at a page she already knew." },
    { t: 'p', text: "“You thanked every door.”" },
    { t: 'p', text: "“…What?”" },
    { t: 'p', text: "“Recruitment. I was behind you at nineteen houses. On the way out, every time. The door had one to itself. I counted.”" },
    { t: 'p', text: "“You *saw* that?” Kelsey went pink from the scarf up. She was astonished, and then she was delighted, and both showed. “Oh my gosh. My sister says I do it to elevators.”" },
    { t: 'p', text: "“Do you?”" },
    { t: 'p', text: "“…Yes.”" },
    { t: 'p', text: "He watched the laugh get to Caroline’s mouth. It had got that far on Thursday, over his forehead, and been turned back. Tonight some of it was let out. It was short and real, and it was a public laugh: not the other one, with the goose in it, which had never been inside a library. He had heard her give this one to nobody but Bernie." },
    { t: 'set', fx: { flag: { kMetCaroline: true, everyDoor: true }, stat: { 'kelsey.ledger': 1 } } },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "Kelsey had not let go of the hand. “You’re *freezing,* though. Do you want my gloves? I’ve got gloves.”" },
    { t: 'p', text: "“That is very kind. It is the building. Mr. Zhou has written to it.”" },
    { t: 'p', text: "“On another matter,” Lincoln said. “But I can add a paragraph.”" },
    { t: 'p', text: "He found he had been holding the back of his own chair. He had not come up the stair braced for anything. He let go of it anyway, and sat." },
    { t: 'p', text: "Kelsey took the chair that faced the wall. She turned it round herself and sat on it sideways, with her arm along the back, and two weeks of nobody daring were over." },
    { t: 'p', text: "“Okay, has he told you about the serve? Not his. The one he *caught.*” She did it for them: the toss, the arm coming through, and then the flat of her hand arriving on her own forehead. “*Bonk.* And then nothing! He just sort of thought about it.”" },
    { t: 'p', text: "“He lay down,” Lincoln said." },
    { t: 'p', text: "“I was told there was a seam,” Caroline said. “I asked to have it kept out of the sun.”" },
    { t: 'p', text: "“You can still see it when he frowns. Frown, bud.”" },
    { t: 'p', text: "“I’m not frowning on request.”" },
    { t: 'p', text: "“There. That’s it. That’s the panel.”" },
    { t: 'p', text: "Caroline looked, with interest, from a yard off, and confirmed the panel." },
    { t: 'p', text: "“So what do you guys actually study? He said accounting, and then he said Russia.”" },
    { t: 'p', text: "“Mr. Zhou does accounting. Kincaid does a retreat. My house has set me eleven songs and forty presidents, and none of it will be on anyone’s examination but theirs.”" },
    { t: 'p', text: "“*Eleven?* We’ve only got six, and one of them’s a round.” Kelsey had seen the legal pad. She tipped her head to read the ruled margin. “Do you rule your own paper? With a ruler?”" },
    { t: 'p', text: "“With the handbook. It has one straight edge, and that is its use.”" },
    { t: 'p', text: "Kelsey laughed out loud, in a library, and put her hand over her mouth a second late. The boy at the carrel looked round again. Caroline did not hush her. She looked, for a moment, like a person who had been given the right change." },
    { t: 'p', text: "“We have to sand a sunflower,” Kelsey said. “For our paddles? Mine looks like a hubcap.”" },
    { t: 'p', text: "“Mine is a lamb. It looks like a lamb. I am told that is to my credit and cannot see how.”" },
    { t: 'p', text: "“No, that’s worse! A hubcap is at least an accident.” Kelsey’s eyes had gone to the collar, and past the lamb, quickly, as a pledge’s would. “Is that a lavalier? Whose?”" },
    { t: 'p', text: "“Zeta Chi. Reid Halloran.”" },
    { t: 'p', text: "“Oh! Everybody knows him. He’s, like, the mayor. That’s so pretty, though. The chain’s so little.”" },
    { t: 'p', text: "“He would like that very much. He shan’t be told.”" },
    { t: 'p', text: "Wes had by then heard her say *I* five times at that table. It was five more than in January." },
    { t: 'p', text: "Kelsey looked from one of them to the other. She missed nothing small." },
    { t: 'p', text: "“Wait. You guys call each other by your last names? Like cops?”" },
    { t: 'p', text: "“Mr. Zhou keeps minutes,” Caroline said. “A surname is easier to minute.”" },
    { t: 'p', text: "“It is true,” said Lincoln." },
    { t: 'p', text: "“What am I in the minutes?”" },
    { t: 'p', text: "Lincoln turned the folder a quarter of the way round and read from it. “Guest. Arnett, K. Strong audience.”" },
    { t: 'p', text: "“*Strong audience.* Put that on my paddle.”" },
    { t: 'p', text: "Caroline had the handbook open. The buff card came out of it early tonight, crest at the top, the column of dates, the boxes. In the box for the twenty-first there were two letters and two careful periods." },
    { t: 'p', text: "“If the guest will forgive a formality. My house wants my hours witnessed.”" },
    { t: 'choice', id: 'e4c6_witness', style: 'action', prompt: "*The box for the twenty-sixth is empty. Her pen is on the table.*", options: [
      { tag: 'Plain', text: "Sign it as always: W.K.",
        fx: { flag: { studyCard: 'wk' }, stat: { 'kelsey.ledger': 1 } },
        blocks: [
          { t: 'p', text: "He took the pen. Kelsey had got up to see, and she leaned on his shoulder with her whole weight, as she leaned on everything, while he wrote **W.K.** in the box for the twenty-sixth, under the one for the twenty-first." },
          { t: 'p', text: "“That’s so official,” she said, by his ear. “You’re her *witness.*”" },
          { t: 'p', text: "“On the card he is two letters,” Lincoln said. “I remain a chair.”" },
          { t: 'p', text: "Caroline took the card back by its edge. It went into the handbook, and the handbook shut." }
        ] },
      { tag: 'Warm', text: "“Kelsey’s the better witness.”",
        fx: { flag: { studyCard: 'ka' } },
        blocks: [
          { t: 'p', text: "“Kelsey’s the better witness,” he said." },
          { t: 'p', text: "Caroline weighed it for exactly as long as she weighed a comma." },
          { t: 'p', text: "“Miss Arnett is eligible. She is a guest of the building, not of the session.”" },
          { t: 'p', text: "“Wait, really? I get to?” Kelsey took the pen in her fist and printed **K.A.** in the box for the twenty-sixth, and gave the A a tail, and regretted it at once. “Oh no. I did a flourish. Can it have a flourish?”" },
          { t: 'p', text: "“The house reads initials. It has never ruled on a flourish.”" },
          { t: 'p', text: "Caroline read the two letters for as long as two letters take. The card went into the handbook, and the handbook shut." }
        ] }
    ] },
    { t: 'p', text: "At twenty-five past, Kelsey saw the clock over the stair door and came up off the chair all at once." },
    { t: 'p', text: "“Shoot. Okay. I have a house thing. We have a song. There’s a *sunflower song.*”" },
    { t: 'p', text: "“Then you have my whole sympathy,” Caroline said. “Good night, Miss Arnett. It was a pleasure.” She said it as a fact, like the rest of what she entered." },
    { t: 'p', text: "“You too! Bye, study group! Thank you!” She turned the fourth chair back to its wall, because that was how she had found it. Then she thanked the table, with a pat." },
    { t: 'p', text: "He walked her out by the west stair. The fire door let them through and began to close on its arm, and on her way past she thanked it, quietly, out of habit. He looked back through the wired glass. At the table a pen had stopped. It started again when the door had finished." },
    { t: 'p', text: "She held it in as far as the third-floor landing." },
    { t: 'p', text: "“Oh, I *like* her. She’s so tired, though. Is she okay? She’s like a really nice clock.”" },
    { t: 'p', text: "“She’s a pledge. They’ve got her polishing silver.”" },
    { t: 'if', cond: "f.studyCard === 'ka'", then: [
      { t: 'p', text: "“And you sign her hours. I mean, tonight *I* signed her hours. But you do. That’s a nice thing. That’s a nice thing to do for a person.”" }
    ], else: [
      { t: 'p', text: "“And you sign her hours. That’s a nice thing. That’s a nice thing to do for a person.”" }
    ] },
    { t: 'p', text: "She kissed him on the landing, once and properly, with a cold nose and both hands on his coat. Then she went down two at a time." },
    { t: 'if', cond: "f.kWord === 'score'", then: [
      { t: 'p', text: "“Don’t be late for your own study group, boyfriend.” It came up the well from a floor below. “That’s nine-nothing!”" }
    ], else: [
      { t: 'if', cond: "f.kWord === 'captain'", then: [
        { t: 'p', text: "“Don’t be late for your own study group, boyfriend.” It came up the well from a floor below. “Captain’s orders!”" }
      ], else: [
        { t: 'p', text: "“Don’t be late for your own study group, boyfriend.” It came up the well from a floor below, and the word was three hours old, and she was still trying it on things." }
      ] }
    ] },
    { t: 'p', text: "He stood on the landing with his hand on the rail. He was glad of it; a man’s friend ought to like his girlfriend, and here was the proof that he had two good ones." },
    { t: 'p', text: "He went back up. Lincoln had chapter four open. Caroline was writing and did not look up when he sat down." },
    { t: 'p', text: "“Twenty,” she said, to the pad. “The desk has amended its count.”" },
    { t: 'p', text: "The desk was back. Nobody said that it had been gone. Lincoln, who had the minutes, turned a page of them." },
    { t: 'p', text: "Then they worked, and it was real work. Lincoln had a delivery van out of the Kelley book and by ten o’clock had depreciated it three ways. He was fond of none of them, and said the van would have been better off stolen. Wes had a river, and what was left of an army going back over it in December, by a bridge it had crossed in June. She wanted to know who had counted the men on the near bank and whether he had been in any state to count." },
    { t: 'p', text: "“Nobody,” he said. “There’s three figures. They’re all from men who weren’t at the bridge.”" },
    { t: 'p', text: "“Then the desk takes none of them, and will say ‘few.’” She turned his notes back round to him with one finger. “It is a good word. It has never had to be corrected.”" },
    { t: 'p', text: "“And the songs?” he said, when she let him up." },
    { t: 'p', text: "“There are eleven. The desk has four notes. It is told the notes are the right four.”" },
    { t: 'p', text: "“In the right order?”" },
    { t: 'p', text: "“That has not been raised, Kincaid, and the desk would thank you not to raise it.”" },
    { t: 'p', text: "She said nothing more about the guest. The fourth chair faced its wall. At twenty-five past ten the coat was done up, every button, and the lamb went under the lapel." },
    { t: 'p', text: "“Mr. Zhou.”" },
    { t: 'p', text: "“Ma’am.”" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She went by the east stair. He and Lincoln took the west, Lincoln ahead with the thermos under his arm and the library’s letter folded in his breast pocket, where he could go on being dissatisfied with it." },
    { t: 'p', text: "“I have scored it,” he said, on the third-floor landing, without turning round. “Strong audience. Strong guest.”" },
    { t: 'p', text: "“I’ll tell her.”" },
    { t: 'p', text: "“She knows. It was minuted.” He went down four steps. “You good?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“They good?”" },
    { t: 'p', text: "He had made it plural. He did not explain that, and he did not turn round." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "They went out by the front. It was cold, and their breath went ahead of them. Lincoln talked about the van as far as the Briscoe lot, and Wes let him." },
    { t: 'set', fx: { log: "Kelsey met the study group. Nineteen doors, and one more." } }
  ],
  next: 'desk_likes'
});
