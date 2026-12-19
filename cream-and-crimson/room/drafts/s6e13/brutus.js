// S6E13 brutus — "Brutus" (Group C). sc 6, target ~2,300.
// TUE Nov 9, 2010, 7:45 - 10:10 AM. The Lambda Nu kitchen; Wells Library, fourth floor. WELLS SESSION ELEVEN as a full scene (thread).
// Kitchen: Sully 270 (shown); Dell's board 8; Teo looks (the law does not cover looking); Gabe reads W8-4 VERBATIM, flat; the friend request.
// REV-6 (OVERRIDES the sheet's m6 *self*): GABE clicks yes on Natalie's request at Wes's say-so; Wes NEVER touches Facebook. The request reached
//   Wes's phone as Facebook's notification email; he does not open it; he slides the phone across and Gabe taps Confirm in the email.
//   m6 s6e13m6_natalie (gabe | clerk) -> s6NatalieFriend: on BOTH options Gabe does it (*clerk* replaces the sheet's *self*).
// Session eleven: Federalist 78 vs Brutus XV. Quote ONLY "neither FORCE nor WILL, but merely judgment", "least dangerous", and Brutus's
//   "independent of heaven itself". No certified figures; no certification date. Caroline excused (roster), never in the room.
// m7 s6e13m7_brutus (heaven | own) -> s6e13Brutus. Owen casts the deciding vote. Ruth Ann: "a man with one" (sealed plant; nothing follows).
// Effects: s6SessionEleven, s6NatalieRequest; owen.trust +1 (< 30); wes.grades +1 (< 30); natalie.spark +1 (< 30).
PART('brutus', {
  title: "Brutus",
  location: "Lambda Nu · the kitchen",
  time: 'Tue Nov 9, 2010 · 7:45 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had been up since six with Brutus. The dissent had been under a ruler on his desk since Friday, as Lincoln had pointed out on Saturday, in front of witnesses. At six he had taken the ruler off it and carried it down to the long table with a pencil, and read it twice while the house slept off the war. He had drawn a box around one sentence, which was not a thing he did." },
    { t: 'p', text: "By a quarter to eight the house was coming down the stairs in stages, by rank of hangover. Sully came first. He set the Razr on the table beside Wes’s elbow, face up, so that the number was there for anybody to see, and sat down with his bad knee out straight on the next chair." },
    { t: 'p', text: "“Two seventy,” Sully said. “I like the ones that end in something, Carmel.”" },
    { t: 'p', text: "“Two seventy.”" },
    { t: 'p', text: "Sully nodded at that as though it had been seconded, and took the Razr back." },
    { t: 'p', text: "Dell had already been by the board in the hall. It said ***DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED: 8*** in red, ruled, and Dell had added a small green check mark beside the eight, which was new, and which he declined to explain to anyone who asked." },
    { t: 'p', text: "Teo was at the stove with the eggs. He turned around once, with the spatula, and looked at Wes for one beat longer than eggs needed. He said nothing. The law said what you could not say in this kitchen, and in front of whom. It had never once said anything about looking. Teo turned back to the eggs." },
    { t: 'p', text: "Gabe had the laptop open at the end of the table. He read the row to the house in the mornings now, by the house’s arrangement, in the voice of a man reading a gas meter: one reading, no comment, next house." },
    { t: 'p', text: "“Meghan Doyle,” Gabe said. “Kappa Rho. Seven twenty this morning.” He read it. “***“She didn’t say faithful.” She also didn’t say he can juggle. Things a person did not say are not evidence. This has been a public service. #ADTRASH***”" },
    { t: 'p', text: "Drew Lindquist was at the counter in a tie, with toast. He chewed, and swallowed, and pointed the toast at the laptop. “That’s the best one she’s written.”" },
    { t: 'p', text: "“It is a good one,” Gabe agreed. “It’s a claim about claims. Those are the only ones that ever win anything.” He scrolled, in the same voice. “Also you have a friend request. It came to your email too, so you’ve probably already got it. Natalie Weller. Kappa Rho. Mutual friends, forty-one.”" },
    { t: 'p', text: "He had. His phone had buzzed at ten past seven beside Brutus, and the screen had said, in the gray of an unread email, that *Natalie Weller added you as a friend on Facebook.* He had not opened it. He knew the name. Caroline had said it to him in September, in a car, in advance: a girl in her house had asked whether he was a good guy. He had not thought about it since." },
    { t: 'p', text: "Drew put the toast down. He had a ruling face, and he put it on. “Off the site through Thanksgiving. That was the deal. No reading. No posting.” He considered. “Confirming is clerical. Reading is reading.”" },
    { t: 'set', fx: { flag: { s6NatalieRequest: true } } },
    { t: 'choice', id: 's6e13m6_natalie', style: 'dialogue', prompt: "A friend request from a girl in Caroline’s house, waiting in an email you have not opened. You are off the site.", options: [
      { tag: 'Gabe', text: "“Gabe. Hit yes for me.”",
        fx: { flag: { s6NatalieFriend: 'gabe' }, log: "Tue Nov 9, the kitchen. A friend request came by email from a girl in Kappa Rho. I asked Gabe to hit yes for me." },
        blocks: [
          { t: 'p', text: "“Gabe,” Wes said. “Hit yes for me.” He slid the phone down the table without looking at it, the email still unopened, the way you slide a man the salt." },
          { t: 'p', text: "Gabe caught it. He looked at it with real interest, as a philosophy major looks at anything that has been handed to him with instructions." },
          { t: 'p', text: "“That’s a proxy,” he said. “You understand that’s a proxy. I’m saying yes in your name. There’s a whole literature on whether that’s a lie.”" },
          { t: 'p', text: "“Is it?”" },
          { t: 'p', text: "“Not if you meant it when you asked.” Gabe opened the email, touched the one button in it, waited for the phone to think about Facebook, and read exactly one line off the page that loaded, aloud, in the gas-meter voice. “*You and Natalie are now friends.*” He locked the screen and slid the phone back. “Clerical. Nothing was read. Drew, note that nothing was read.”" },
          { t: 'p', text: "“Noted,” Drew said, with toast." }
        ] },
      { tag: 'The clerk', text: "“Drew says it’s clerical. You’re the clerk.”",
        fx: { flag: { s6NatalieFriend: 'clerk' }, log: "Tue Nov 9, the kitchen. A friend request came by email from a girl in Kappa Rho. I let Gabe confirm it, as the clerk." },
        blocks: [
          { t: 'p', text: "“Drew says it’s clerical,” Wes said. “You’re the clerk.” He slid the phone down the table without looking at it, the email still unopened, the way you slide a man the salt." },
          { t: 'p', text: "Gabe caught it. He looked at it with real interest, as a philosophy major looks at anything that has been handed to him with instructions." },
          { t: 'p', text: "“I accept the appointment,” he said. “I want it understood that a clerk has no opinions. I’m saying yes in your name, and the yes is yours. If she asks, I was a pen.”" },
          { t: 'p', text: "He opened the email, touched the one button in it, waited for the phone to think about Facebook, and read exactly one line off the page that loaded, aloud, in the gas-meter voice. “*You and Natalie are now friends.*” He locked the screen and slid the phone back. “Clerical. Nothing was read. Drew, note that nothing was read.”" },
          { t: 'p', text: "“Noted,” Drew said, with toast." }
        ] }
    ] },
    { t: 'if', cond: "(s['natalie.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'natalie.spark': 1 } } } ] },
    { t: 'p', text: "Wes put the phone face down on Brutus and forgot it was there. It was a button. He had other business." },
    { t: 'p', text: "At the far end of the table, past the hot sauce, the pledges were in session. Lincoln Zhou had a sheet of legal paper headed ***WEEK*** in his own hand, underlined twice, and Owen Renner had a pen, and they were going down the list together in low voices, as men go over a route. The week was the week before initiation. Neither of them said its other name at the table, because pledges did not." },
    { t: 'p', text: "“Item four,” Lincoln said. “*Sleep, banked.* Three nights at nine hours, in advance.”" },
    { t: 'p', text: "Owen drew a line through it. “You can’t bank sleep, Lincoln. That’s not a thing people do.”" },
    { t: 'p', text: "“It is a thing people attempt.”" },
    { t: 'p', text: "“It’s not a thing people *do.*” Owen looked down the sheet. There was already one other line through one other item, in the same pen. Wes could not read it upside down. He could read Owen’s face, which was the face of a man who was right twice before breakfast and was trying not to enjoy it." },
    { t: 'p', text: "Lincoln let the item go. He stood, folded the sheet into his pledge book, and stopped beside Wes’s chair on the way to the door with his coat over his arm. He looked at the dissent under the phone, and at the pencil, and at the box." },
    { t: 'p', text: "“Seventy-eight,” Lincoln said, to Wes only. “You have Brutus. I trust you have met him.”" },
    { t: 'p', text: "“We’ve met.”" },
    { t: 'p', text: "“Good. He is a difficult man to be introduced to at the table.” Lincoln went out. Owen went after him with the tray of coffees he had not been asked to bring, which by now was simply what Owen carried." },
    { t: 'card', kind: 'location', text: "Wells Library · the fourth floor · 8:30 AM" },
    { t: 'p', text: "The fourth floor of Wells at half past eight on a Tuesday was carpet, radiator, and a long oak table in a room with a glass wall, which they had held since August by being in it. The radiator knocked as if it had heard something about them." },
    { t: 'p', text: "Lincoln had the head of the table, with the green thermos at his right hand and three pencils laid beside it in a row, sharpened, in order of length. The cards were in their rubber band. Ruth Ann Yoder was on the green cushion with the Timex face up on the oak. Owen set a coffee at each place, his own last, and sat." },
    { t: 'p', text: "The roster was taped inside the cover of Lincoln’s binder, and Wes could read it from where he sat. The last line said *WHITLOCK, C. (EXCUSED, FALL),* in Lincoln’s capitals, as it had said since September. Her chair was pulled out from the table six inches, as it had been every Tuesday since September. Nobody pushed it in. Nobody had ever discussed not pushing it in." },
    { t: 'p', text: "“Before the business,” Lincoln said. “The county has not certified. I do not collect on an uncertified count.” He made a small mark on the attendance sheet, which was the bets, staying where they were. “Number Seventy-Eight. Owen.”" },
    { t: 'p', text: "Owen took the top card. He read the way he had learned to read at this table, slowly and all the way to the period, without looking up to see whether it was going well." },
    { t: 'p', text: "“Hamilton says the courts are the weakest of the three. Congress has the money. The President has the army. The judges don’t have either. They have—” he found it on the card, “—*neither FORCE nor WILL, but merely judgment.* He capitalized it. So it’s the *least dangerous* branch. It can’t make anybody do anything. It can only say what the law is, and then it has to hope.”" },
    { t: 'p', text: "“A branch that owns nothing,” Lincoln said, with deep approval. “It has no budget. It has no soldiers. It has a robe and an opinion. It is the only branch of government I would trust with a key to my room.” He turned to Wes. “Counsel. Ruth Ann has assigned you the dissent. The chair is curious whether you have read it, or whether it has merely been near you.”" },
    { t: 'p', text: "Ruth Ann had assigned it to him, and Ruth Ann did not assign a thing twice." },
    { t: 'p', text: "“I read it,” Wes said. “Twice. This morning.” He opened it to the box." },
    { t: 'p', text: "He gave them Brutus straight. A judge under this plan sat for life, and nobody could lower his pay or vote him out, and there was no court above the highest one and nobody whose job was to tell it that it was wrong. Hamilton said that was safe because the judges had no power. Brutus said that was exactly backward: a man with no one over him did not need an army. He only needed time. Give him enough of it, alone at the top, and he would stop feeling that he answered to the people, or to Congress, or to anybody at all." },
    { t: 'p', text: "He was in a good mood, and it did a thing to him that he noticed partway through. It made him fair. He said that Hamilton had a point about the money and the army, and that a man writing about the future is always half right and does not know which half. He gave the other side its best sentence before he took it apart. Across the table Lincoln wrote something in the margin of his binder and turned the binder an inch so that Wes could read it upside down. It said ***uncharacteristic.***" },
    { t: 'choice', id: 's6e13m7_brutus', style: 'action', prompt: "You have one sentence in a box. The table is waiting for the end of the argument.", options: [
      { tag: 'The sentence', text: "Read the sentence in the box aloud, and sit back.",
        fx: { flag: { s6e13Brutus: 'heaven' }, log: "Tue Nov 9, Wells session eleven. I argued Brutus's dissent and closed it by reading his one sentence aloud." },
        blocks: [
          { t: 'p', text: "He did not try to improve it. He read the sentence in the box aloud, exactly, the way Owen read the cards: men placed like that, Brutus said, with nobody over them, *will generally soon feel themselves independent of heaven itself.*" },
          { t: 'p', text: "Then he sat back in his chair and let it stay on the table by itself. It was a good sentence. It did not need him to stand next to it." },
          { t: 'p', text: "Owen wrote it down. Lincoln did not write anything, which from Lincoln was a form of applause." }
        ] },
      { tag: 'Own words', text: "Close the book and say it in your own words.",
        fx: { flag: { s6e13Brutus: 'own' }, log: "Tue Nov 9, Wells session eleven. I argued Brutus's dissent and closed it in my own words, with the book shut." },
        blocks: [
          { t: 'p', text: "He shut the book on his finger, and then took the finger out." },
          { t: 'p', text: "“He isn’t saying they’ll be bad,” Wes said. “He’s saying that if nobody’s over you for long enough, you forget anybody ever was. You start to think the only person checking is you. He’s got a line for it. He says they’ll feel *independent of heaven itself.* That’s the whole dissent. Everything else is him showing his work.”" },
          { t: 'p', text: "Owen wrote it down. Lincoln did not write anything, which from Lincoln was a form of applause." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.grades'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.grades': 1 } } } ] },
    { t: 'p', text: "Ruth Ann had listened to all of it with her hands folded on her book, the way she listened in church, as a matter of attention and not of agreement. Now she turned the Timex a quarter inch on the oak." },
    { t: 'p', text: "“He is not saying that they will be wicked,” she said. “He is saying that nobody will be able to check. Those are different sermons.”" },
    { t: 'p', text: "“A man can keep a promise nobody can check,” Wes said." },
    { t: 'p', text: "He heard it after he said it. It had come out of him whole and at an ordinary volume, in a library, at a table, in front of three people who did not know that there was a telephone call on Sunday night or what had been said in it. It was true. It was the truest thing he had said all morning, and he had not meant to say it out loud." },
    { t: 'p', text: "Ruth Ann looked at him over the Timex. She looked for a little longer than was usual, the way she looked at a chart before she signed it." },
    { t: 'p', text: "“He can,” she said. “My father would say that is the only kind that counts.” She did not look away. “I notice you said it like a man with one.”" },
    { t: 'p', text: "He said nothing. The radiator knocked twice. Ruth Ann let it be, exactly as she let a thing be once she had seen it, and went back to her book, and turned a page that she had already read." },
    { t: 'card', kind: 'time', text: "9:50 AM" },
    { t: 'p', text: "“The question,” Lincoln said. “Publius or Brutus. On the merits. Not on the history, which Publius won, and not on the twentieth century, which is not on the syllabus.” He looked down the table. “Ruth Ann.”" },
    { t: 'p', text: "“I do not vote,” Ruth Ann said. “I am a member without one. I will say that I would not vote for a man who tells me that something is safe because it is weak. In my experience the weak thing is the one that gets into the barn.” She folded her hands. “That is not a vote.”" },
    { t: 'p', text: "“It is entered as not a vote.” Lincoln entered it. “The chair votes Publius. The chair has always voted Publius. The chair finds him well organized.” He looked at Wes." },
    { t: 'p', text: "“I have the dissent,” Wes said. “Brutus.”" },
    { t: 'p', text: "“Bound to his brief. One each.” Lincoln turned to Owen. “The pledge.”" },
    { t: 'p', text: "Owen did not answer right away. He had the Seventy-Eight card in front of him, and he looked at it for a long time, long enough that Lincoln picked up the shortest pencil and put it down again. He turned the card over, and back." },
    { t: 'p', text: "“Brutus,” Owen said. “Not because he’s right. Because nobody answered him well enough.”" },
    { t: 'p', text: "Nobody said anything for a second. Ruth Ann looked at Owen with something in her face that she usually kept for the end of a long shift, when a patient she had worried about sat up and asked for toast." },
    { t: 'p', text: "Lincoln wrote it in the minutes in his small upright hand, and read it back as he wrote. “*Session eleven. The dissent carried, two to one, by a pledge.*” He drew a line under it. “*The chair will be insufferable about it in private.*”" },
    { t: 'p', text: "“You’re always insufferable in private,” Owen said, and then looked as if he could not believe that he had said it, and Lincoln, to everyone’s astonishment, laughed, once, out loud, in Wells." },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
    { t: 'set', fx: { flag: { s6SessionEleven: true } } },
    { t: 'card', kind: 'time', text: "10:05 AM · the north stairs" },
    { t: 'p', text: "They adjourned at five past ten by the Timex. Lincoln and Owen went down the elevator with the thermos and the list headed ***WEEK***. Ruth Ann took the stairs, as she always did, because an elevator was a machine for people who had not been raised on a farm, and Wes went down with her, a step behind, carrying nothing." },
    { t: 'p', text: "On the landing between the third floor and the second she stopped. She did not turn all the way around. She spoke to the window, which looked out at the gray stone of the library’s other wing." },
    { t: 'p', text: "“I am sorry about the girl with the radio program,” Ruth Ann said. “I read what she wrote about you, and I thought it decent of her. I shall not say more than that.”" },
    { t: 'p', text: "“Thank you,” Wes said." },
    { t: 'p', text: "She nodded once, as though a form had been signed, and went on down. He stood a second on the landing. It had been the plain thing, with no joke in front of it and no question behind it, from the one person at that table who never used either. He went down after her into the morning, and the good mood came with him, and the other thing came along beside it, the way it had all week, and neither one of them crowded the other." }
  ],
  next: 'furniture'
});
