// S6E09 session_eight — "Session Eight" (Group D). sc 5, target ~1,700.
// TUE Oct 19, 2010, 3:22-5:10 PM. Wells Library: the lobby; the fourth-floor group room.
// [S] Rhett's check-in in the News Feed (*Rhett Strand was at Monroe County Justice Building.* 10:14 AM, no caption). No meaning; never asked.
//   m2 s6e09m2_rhett (scroll | twice) -> s6e9Rhett. Fixed: s6RhettCheckin.
// Sully 3:25 *249.* Ruth Ann comes late FROM THE GALLERY (E7: "I shall be in the gallery on the nineteenth"); the calendar item had not come up.
// Lincoln moves (strike "non-voting"); c5 s6e09c5_second (second | overdue | cushion) -> s6RuthAnnVote. Roster in INK: *YODER, R.A.*
//   (ledger form of the old line: MEMBER, NON-VOTING, WITH CUSHION). "You took my cushion." / "You keep the chair. You lose the title."
// Federalist No. 62 (mutability): Wes explains well; teach unsaid. Her first vote: no to a 4:30 break.
// Lincoln's national form went certified Monday; green card not back ("It's been a day."). (He is NOT a Marine; the form is the fraternity national's.)
// Owen at 4:40 with his pledge book; Julie's text (— J.R.) about Lincoln eating. Ruth Ann at the door: Caroline "told me five. She will not be."
// Effects: ruthann.bond +1 (< 30); lincoln.bond +1 (< 35).
PART('session_eight', {
  title: "Session Eight",
  location: "Wells Library · the lobby; the fourth floor",
  time: 'Tue Oct 19, 2010 · 3:22 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lincoln was late, which meant that it was twenty-two minutes past three and Lincoln was not yet early. Wes waited by the turnstiles with his bag between his feet and the 3GS in his hand, scrolling the way a person scrolls in a lobby, with no intention of finding anything." },
    { t: 'p', text: "Piper’s status was still near the top, with Dani’s ***lol*** under it and Reid’s ***BROTHER K!!!***, which had been shouting since eight o’clock yesterday morning. He went past it." },
    { t: 'p', text: "Further down, a little gray pin." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'News Feed', items: [
      { from: 'Facebook', text: "Rhett Strand was at Monroe County Justice Building.", time: 'Tue 10:14 AM' }
    ] },
    { t: 'p', text: "No caption. Rhett, who in August had checked himself in at a dry cleaner and a Kroger as though each were an opening night, had written nothing at all." },
    { t: 'choice', id: 's6e09m2_rhett', style: 'action', prompt: "Rhett, downtown, this morning. No caption.", options: [
      { tag: 'Scroll', text: "Keep scrolling.",
        fx: { flag: { s6e9Rhett: 'scroll' }, log: "Tue Oct 19, the Wells lobby. Rhett had checked in downtown. I kept scrolling." },
        blocks: [
          { t: 'p', text: "He kept going. A Kelley girl’s lunch. A pledge’s shirtless mirror. The feed closed over the pin the way water closes over a stone, and he did not think about it again." }
        ] },
      { tag: 'Look twice', text: "Look at it again.",
        fx: { flag: { s6e9Rhett: 'twice' }, log: "Tue Oct 19, the Wells lobby. Rhett had checked in downtown. I looked at it twice and let it go." },
        blocks: [
          { t: 'p', text: "He scrolled back up and looked at it a second time. A Tuesday morning. A building with a metal detector at the door and a flag out front. Rhett, at a quarter past ten, when Rhett was not generally upright at a quarter past ten." },
          { t: 'p', text: "He waited for a thought to attach itself to it. None did. He let it go back under, and the feed carried it off." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6RhettCheckin: true } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'SULLY', text: "249.", time: 'Tue 3:25 PM' }
    ] },
    { t: 'p', text: "He wrote back ***holding it*** and put the phone away, and Lincoln came through the turnstile at 3:26 with a thermos under his arm and the index cards in their rubber band, squared at the corners, and an expression that said the minute he had lost would be accounted for." },
    { t: 'p', text: "“Counsel.”" },
    { t: 'p', text: "“You washed your hand.”" },
    { t: 'p', text: "Lincoln turned the back of his left hand over and looked at it, as if to check. The ink from Friday was gone. “I acted on it. It was a hand. It was not meant to be permanent.” They started up the stairs. “The form went certified yesterday, at the post office, at eleven. Return receipt requested. The green card has not come back.”" },
    { t: 'p', text: "“It’s been a day.”" },
    { t: 'p', text: "“I am aware that it has been a day.” Lincoln took the landing without slowing. “I am reporting a status, Counsel. When I complain of it you will know, because I will have a copy.”" },
    { t: 'card', kind: 'time', text: "3:30 PM · the fourth floor" },
    { t: 'p', text: "The room was the room: oak, west windows, a radiator that knocked twice an hour. Lincoln laid the roster on the table by the thermos, where it had lain every Tuesday since August, and dealt three cards face down beside it. On the top card, in his small capitals: ***SESSION EIGHT.***" },
    { t: 'p', text: "He did not turn the cards over. He looked at the chair against the wall." },
    { t: 'p', text: "“We will wait,” he said. “The member is in the gallery.”" },
    { t: 'p', text: "Ruth Ann Yoder came in at nineteen minutes to four with the green cushion under one arm and her coat over the other, a little pink across the cheekbones, which on her was the equivalent of running. She put the cushion on the chair against the wall, where it went, and sat on it, and took off the Timex and laid it face up on the oak." },
    { t: 'p', text: "“I am late,” she said. “I was in the gallery. They have not come to the calendar. They spent the first hour on a correction to September’s minutes. A man from Chemistry had a comma.” She folded her hands. “Mr. Zhou asked me to be here in person. Mr. Zhou does not ask that.”" },
    { t: 'p', text: "Then she looked at Wes across the table for a moment longer than the agenda required. She had heard something since last Tuesday. It was there in the set of her eyebrows, and she did not take it out and show it to him. She uncapped her pen." },
    { t: 'p', text: "Lincoln stood. He did not usually stand. He buttoned his jacket, which he never did indoors." },
    { t: 'p', text: "“Before the cards,” he said. “The chaperone of record has a motion.” He did not look at his notes because he had none. “That Ruth Ann Yoder, who attended this group by letter when she could not attend in person, and in person whenever she could, and who has been right more often than its members, and has kept its time, be made a voting member of it. That the words *non-voting* be struck from the roster. I so move.”" },
    { t: 'p', text: "Ruth Ann did not move at all. Her pen stayed exactly where it was, a quarter inch off the paper." },
    { t: 'p', text: "Lincoln looked at Wes. It was a look with a procedure in it." },
    { t: 'choice', id: 's6e09c5_second', style: 'dialogue', prompt: "The motion wants a second.", options: [
      { tag: 'Second', text: "“Second.”",
        fx: { flag: { s6RuthAnnVote: 'second' }, log: "Tue Oct 19, Wells. Lincoln moved to make Ruth Ann a voting member. I seconded it. One word." },
        blocks: [
          { t: 'p', text: "“Second,” Wes said, and nothing else." },
          { t: 'p', text: "Across the table Ruth Ann’s mouth did something small at one corner. Of the things he could have said, it was the one she would have chosen. A thing done plainly needed no decoration." }
        ] },
      { tag: 'Overdue', text: "“Second. It’s overdue.”",
        fx: { flag: { s6RuthAnnVote: 'overdue' }, log: "Tue Oct 19, Wells. Lincoln moved to make Ruth Ann a voting member. I seconded it and said it was overdue." },
        blocks: [
          { t: 'p', text: "“Second,” Wes said. “It’s overdue.”" },
          { t: 'p', text: "“The seconder’s remarks are noted,” said Lincoln, “and the chair concedes them. The chair has been meaning to since April.”" }
        ] },
      { tag: 'Cushion', text: "“Second. She keeps the chair.”",
        fx: { flag: { s6RuthAnnVote: 'cushion' }, log: "Tue Oct 19, Wells. Lincoln moved to make Ruth Ann a voting member. I seconded it on the condition she keeps the chair." },
        blocks: [
          { t: 'p', text: "“Second,” Wes said. “She keeps the chair.”" },
          { t: 'p', text: "“The chair was never in question,” said Lincoln. “The chair is the library’s. The seconder’s condition is accepted as an amendment of affection.”" }
        ] }
    ] },
    { t: 'p', text: "“Those in favor.” Lincoln raised his own hand and counted it aloud. “One.” Wes raised his. “Two. Opposed.” He looked around the room with great formality at no one. “None. The Ambassador is excused for the fall and is not counted, though the chair presumes that she favors anything that improves her old roommate’s standing. Carried, two to nothing.”" },
    { t: 'p', text: "He sat down and drew the roster toward him. Ruth Ann’s line had been there since spring, carried over in pencil every week since August. ***YODER, R.A. (MEMBER, NON-VOTING, WITH CUSHION).***" },
    { t: 'p', text: "Lincoln took a pen out of his breast pocket. Not a pencil. He had said once, at this table, that pencil was the correct medium for a status that could still be revoked by a vote. A vote had now been taken. He drew one clean line through the parenthesis, end to end, and wrote the line again beneath it in ink." },
    { t: 'p', text: "***YODER, R.A.***" },
    { t: 'p', text: "And nothing after it." },
    { t: 'p', text: "He turned the roster around and slid it across the oak to her. Ruth Ann looked at her name. Then she looked at the space after her name, where the parenthesis had been, and she looked at that a beat longer than she had looked at the name." },
    { t: 'p', text: "“You took my cushion,” she said." },
    { t: 'p', text: "“You keep the chair,” said Lincoln. “You lose the title.”" },
    { t: 'p', text: "She put one finger on the blank, briefly, the way she might have touched a sleeping child to see that it was breathing. Then she slid the roster back." },
    { t: 'p', text: "“Thank you, Mr. Zhou. Thank you, Wesley.” She picked up her pen. “The cards, please. I should like to vote on something.”" },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "3:52 PM" },
    { t: 'p', text: "Federalist Number Sixty-Two. The Senate, and why there should be one. Lincoln turned the first card." },
    { t: 'p', text: "*“It will be of little avail to the people, that the laws are made by men of their own choice, if the laws be so voluminous that they cannot be read, or so incoherent that they cannot be understood; if they be repealed or revised before they are promulgated, or undergo such incessant changes that no man, who knows what the law is to-day, can guess what it will be to-morrow.”*" },
    { t: 'p', text: "“Mutability,” Lincoln said. “Explain it to me as if I were a farmer.”" },
    { t: 'p', text: "“You are not a farmer,” said Ruth Ann. “I am. I will tell you if he gets it wrong.”" },
    { t: 'p', text: "So Wes did it for her. He said it was not about bad laws. It was about laws that would not hold still. A man had to plant in April for October, and he could not do it if the rules in April were going to be different by June. A rule you could not plan around was worse than a hard one, because a hard one you could at least get ready for. Madison wanted one house of Congress that stayed in its seat long enough to remember what it had promised. He said it was the same reason you did not change a pitcher’s signs in the middle of an inning." },
    { t: 'p', text: "Ruth Ann considered it. “Correct,” she said. “Except that a farmer plants corn in May.”" },
    { t: 'p', text: "“Except May.”" },
    { t: 'p', text: "He had enjoyed that. He noticed it go by, the small clean pleasure of a thing understood across a table because he had found the right way in. He did not say anything about it. He let Lincoln turn the second card." },
    { t: 'card', kind: 'time', text: "4:29 PM" },
    { t: 'p', text: "At twenty-nine minutes past four Wes said that the Timex was about to say seventeen on, and he moved they break for coffee." },
    { t: 'p', text: "“Seconded, for the purpose of debate,” said Lincoln. “Those in favor.”" },
    { t: 'p', text: "Wes raised his hand. Lincoln, who had seconded only for the purpose of debate, did not." },
    { t: 'p', text: "“Opposed,” said Ruth Ann Yoder, and raised hers, and kept it up for exactly as long as it took Lincoln to see it. “I have just been given a vote. I am not going to spend it on a biscuit.”" },
    { t: 'p', text: "“Failed,” said Lincoln, and wrote it down with every appearance of joy. “The member’s first vote is in the negative. It is minuted. It is the most parliamentary thing that has happened in this room.”" },
    { t: 'card', kind: 'time', text: "4:40 PM" },
    { t: 'p', text: "Owen Renner came in at twenty to five with his pledge book under his arm and his tie tucked into his shirt, and began at once to copy something out of the book onto a flash card. Halfway down the card his Droid buzzed against the oak." },
    { t: 'p', text: "He read it. He looked up at Lincoln with the apologetic face he used for passing on things his mother said." },
    { t: 'p', text: "“It’s my mom,” he said. “It’s about you.” He read it aloud, as she had written it." },
    { t: 'phone', app: 'sms', owner: 'owen', thread: 'Mom', items: [
      { from: 'Mom', text: "Is Lincoln eating. You told me he skips lunch on Tuesdays. Tell him I asked. — J.R.", time: 'Tue 4:41 PM' }
    ] },
    { t: 'p', text: "Lincoln took this in as he took in a motion from the floor." },
    { t: 'p', text: "“Tell her yes, ma’am,” he said." },
    { t: 'p', text: "“She’s going to ask what.”" },
    { t: 'p', text: "“A sandwich. Tell her it had a vegetable in it.” Lincoln considered. “Tell her I am prepared to name the vegetable.”" },
    { t: 'p', text: "Owen typed it with both thumbs. Wes watched him do it and thought of a woman on a telephone in February, in a slow square voice, telling him to tell her son to eat a vegetable because he would not take it from her. She counted everything. She had counted Lincoln now too. It was not nothing, to be on Julie Renner’s list." },
    { t: 'card', kind: 'time', text: "5:10 PM" },
    { t: 'p', text: "They adjourned at ten past five, by the Timex. Lincoln squared the cards. Owen went on copying. Ruth Ann tucked the green cushion under her arm and put on her coat, and stopped in the doorway, and turned back, but only to Wes." },
    { t: 'p', text: "“I am going back to the gallery to watch it hang,” she said. “Caroline is at the press table with her notebook. She told me that she would be done by five.” “She will not be.”" },
    { t: 'p', text: "She lifted two fingers off the cushion, and put them back, and went." }
  ],
  next: 'it_passed'
});
