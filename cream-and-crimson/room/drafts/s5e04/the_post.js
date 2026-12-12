// S5E04 the_post — "Section Twelve" — TIER-1 (Wes/Caroline). CALL #112. Wed Jun 23, 2010, 11:50 PM EDT (10:50 CDT). The Kincaids' back step.
// Caroline EXTERIOR ONLY. She opens on the day: a floor of accountants shouting at a conference-room television (Donovan), then a general.
// POLITICAL BANTER: McChrystal (V: relieved Wed Jun 23 after the Rolling Stone profile; Petraeus named) and what a civilian is for. Hers is the last word.
// THE FIFTH PAPER, kept alive by telephone: Wes reads the Dean of Students' summer letter to chapter presidents (forwarded Tue Jun 22 by Drew,
//   "Risk, this is yours."; Colin: read section twelve first) AS THE POST THE PAPER WOULD HAVE RUN. She edits it aloud for nobody: cuts the
//   Dean's adverbs, moves his one fact to the top, supplies a headline in the paper's semicolon form. The banner still reads SUSPENDED
//   THROUGH FALL 2010. He does not say he checked at noon; she does not say she has not looked (both stated plainly as unsaid).
// IDS: Pohl's six hundred words; she has two hundred and forty and dislikes forty more of them than she did.
// The planner has Saturday the third in ink; what does one bring to a mother (seam: hamilton_county "I was told that one does not arrive in
//   Indiana empty-handed, and then I was not told what one carries"). Close on "Wes." (her S5 "Wes" +1).
// SPENT (not used): "I have not opened it since April."; "a little scale on her desk"; "A suspended paper is a paper holding its breath."
//   (referred to, not requoted). NEVER: the E. Reade piece; Reid; a name; "Not yet."
// Flags: none new. fx: calls.count +1 (-> 112). Touches: none.
PART('the_post', {
  title: "Section Twelve",
  location: "Carmel · the Kincaids’ back step",
  time: 'Wed Jun 23, 2010 · 11:50 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had the letter on his knee, four pages, with the gray stripe the den printer left down every margin. Section twelve was on page four, where Colin had said it would be." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 11:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid. I have spent the day on a floor of accountants.”" },
    { t: 'p', text: "“That’s your job.”" },
    { t: 'p', text: "“It is not usually so loud. At a quarter to eleven, our time, forty men in shirtsleeves stood in a conference room shouting at a television that had been put there for the quarterly figures. Somebody had scored in Africa. A partner hit the table with his hand and then looked at the hand.” A pause. “And at four o’clock there was a general.”" },
    { t: 'p', text: "“He’s out.”" },
    { t: 'p', text: "“He is out. He let a magazine come along with him for a month, and his staff said in front of it what they thought of the Vice President, and this afternoon the President accepted his resignation and sent the other general.” He heard her shift; a bed, by the give in it. “The floor took that more quietly. There was a great deal of saying *well,* which in an accounting firm is a whole school of thought.”" },
    { t: 'p', text: "“He said what he thought,” Wes said. “Somebody ought to let a guy like that say what he thinks.”" },
    { t: 'p', text: "“Somebody did. He was let say it to the one man who could answer him, in a room, with the door shut, as often as he liked. A general may have every opinion there is. What he may not have is an audience.” The bed gave again. “The audience is the rest of us. It is the whole of what a civilian is for. We are allowed to be wrong in public, and he is not. He forgot which one he was. It happens to the best ones. It is why they are the ones it happens to.”" },
    { t: 'p', text: "She had the last word on it, and she let it sit a second to make sure he knew." },
    { t: 'p', text: "“I have a letter,” he said." },
    { t: 'p', text: "“From whom?”" },
    { t: 'p', text: "“The Dean of Students. To chapter presidents. Drew forwarded it from a lake and said it was mine. Colin says read section twelve before I answer anybody.”" },
    { t: 'p', text: "“Read it to me,” said Caroline, “as the post. As if it were going up at noon. You know how they go.”" },
    { t: 'p', text: "He knew how they went. He flattened page one." },
    { t: 'p', text: "“*As we look forward to what promises to be an exciting fall, the Office of the Dean of Students would like to warmly remind all chapter leadership—*”" },
    { t: 'p', text: "“Strike *warmly.*”" },
    { t: 'p', text: "“*—that the summer months are an important time to proactively—*”" },
    { t: 'p', text: "“Strike *proactively.* Strike *important.* Go on.”" },
    { t: 'p', text: "She went through it like a closet on moving day. *Truly* went. *Strongly encouraged* became *told.* A paragraph about the Office’s ongoing commitment to partnership went entire; she said “Out,” and he crossed it out in pen, although nobody would ever read his copy but him. Then he turned to four." },
    { t: 'p', text: "“*Section twelve. Organizations whose recognition is suspended may not conduct, sponsor or co-sponsor recruitment activities of any kind, on or off their premises, for the duration of the sanction. Members of recognized organizations are strongly encouraged not to attend events hosted by organizations under sanction.*”" },
    { t: 'p', text: "There was a short silence on the line." },
    { t: 'p', text: "“That is the letter,” said Caroline. “The other three pages are the envelope. Section twelve at the top, in his words; they are the only ones he meant. Then the calendar, in one line. Then stop.”" },
    { t: 'p', text: "“Headline.”" },
    { t: 'p', text: "She did not take long. She never had." },
    { t: 'p', text: "“*Dean Writes Warmly; See Section Twelve.*”" },
    { t: 'p', text: "He laughed, quietly, so as not to wake the kitchen. It was exactly how one of them would have looked, at two in the morning, with nobody’s name anywhere on it." },
    { t: 'p', text: "“That answers the comment,” he said. “Who’s watching them this summer.”" },
    { t: 'p', text: "“In the Dean’s words. That is the difficulty. The paper would have to say it in its own, and the paper is not saying anything.” Something rustled. “It was a very good post, Kincaid. I am glad nobody will read it.”" },
    { t: 'p', text: "The paper still said ***SUSPENDED THROUGH FALL 2010.*** It had said so at noon; he had looked, on the dirt pile, with the radio still going in Spanish on the cooler. He did not tell her that. She did not tell him whether she had looked. They let the two of those sit side by side on the line, like a pair of shoes nobody was going to remark on." },
    { t: 'p', text: "“How’s Pohl?”" },
    { t: 'p', text: "“Pohl is August. I have two hundred and forty words. I dislike forty more of them than I did on the sixth, which I count as progress, since they are new ones. There is a sentence about the student fee that may be true and is certainly dull. I shall have to decide which matters more.”" },
    { t: 'p', text: "“True.”" },
    { t: 'p', text: "“You would say that. You tie steel.” Paper: the heavier page, the ribbon. “The planner has Saturday the third in ink. I have never written anything in that planner in ink that was not a funeral.”" },
    { t: 'p', text: "The Hendersons’ sprinkler came round and hit the fence and went away." },
    { t: 'p', text: "“What does one bring,” said Caroline, “to a mother? In Lake Forest one sends flowers ahead, and the flowers arrive before one does and are the guest. I do not think that is how it is done in Hamilton County.”" },
    { t: 'p', text: "“You can’t come empty-handed,” he said. “And whatever you bring, she’ll say you shouldn’t have.”" },
    { t: 'p', text: "“That is not an answer. That is the whole of the Midwest in a sentence.”" },
    { t: 'p', text: "“That’s what I’ve got.”" },
    { t: 'p', text: "“Then I shall have to guess. I am good at it; I do not enjoy it.” The ribbon went back across the page. “Go to bed. You were shouting at something at noon. I heard it the moment you said *That’s your job.*”" },
    { t: 'p', text: "He had not told her. He shut his mouth on *how,* because she had just said how." },
    { t: 'p', text: "“Wes,” she said." }
  ],
  next: 'twelve'
});
