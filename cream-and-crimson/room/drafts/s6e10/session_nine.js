// S6E10 session_nine — "Session Nine" (sc 3; Group D; target ~1,500). DECISIONS S6E10-B7 (Ruth Ann brings the rumor first; he walks straight to Piper).
// TUE Oct 26, 2010, 3:22 - 5:12 PM. Wells Library: the lobby; the fourth-floor group room; the lobby. The wind by adjective only (§0.11): no figure, no siren.
// [S] m3 s6e10m3_rhett (look | leave) -> s6e10Rhett. There is no second check-in either way. No meaning on the page.
// Session nine: Lincoln, Ruth Ann (voting member since E9, s6RuthAnnVote), Owen, Wes. Caroline ("the Ambassador") at the paper for the storm.
// The work: Federalist No. 52 (the House; biennial elections), paired against last week's No. 62 (the Senate). Units used before: 10, 51, 62, 70.
// KNOWLEDGE FIX: Ruth Ann's FIRST vote was E9's (no to Wes's coffee break; it failed). So this is her FIRST MOTION, and the first of her votes that
//   CARRIES against him. Lincoln notes she has voted twice and both times against the same member. Session ten: Tue Nov 2, 8:30 AM.
//   m2 s6e10m2_vote (grace | count) -> s6e10Vote. The sheet's "Three to one" is arithmetic-corrected to "Two to one, with an abstention."
// Thread: the green card still not back. No sealed installment. Lincoln's rumor comic beat NOT here (he has not heard).
// Lobby 5:05: Ruth Ann, flat, in order (Read, since last night; his full name; a girl in Collins; "a Kappa Rho who wears pearls," unnamed; a text).
//   She never names Caroline. He gives his two facts. "Then somebody should tell the girl you are actually seeing. Before a hallway does."
// Effects: s6RuthAnnAgainst; s6RumorHeardFrom = "ruthann". No stat.
PART('session_nine', {
  title: "Session Nine",
  location: "Wells Library · the lobby; the fourth floor",
  time: 'Tue Oct 26, 2010 · 3:22 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The wind had come through in the morning and it had not left. It had been at the windows of every classroom he had sat in since nine, and now it was at the doors of Wells, which were heavy, and which breathed in their frames every time somebody came through them. Leaves came in across the floor with each person and lay down on the tile by the turnstiles." },
    { t: 'p', text: "Wes stood out of the way with his bag between his feet and the 3GS in his hand. Lincoln was already upstairs. Lincoln had texted at 3:14 to say so." },
    { t: 'choice', id: 's6e10m3_rhett', style: 'action', prompt: "The News Feed, in the lobby. A week ago there was a gray pin here.", options: [
      { tag: 'Look', text: "Look for another one.",
        fx: { flag: { s6e10Rhett: 'look' }, log: "Tue Oct 26, the Wells lobby. I scrolled back for another check-in of Rhett's. There wasn't one." },
        blocks: [
          { t: 'p', text: "He scrolled back through the week, past Reid’s capitals and a pledge’s haircut and somebody’s photograph of a recycling bin halfway up a stranger’s lawn, looking for a little gray pin with Rhett’s name on it." },
          { t: 'p', text: "There was not one. Rhett had checked in nowhere since, and posted nothing. Wes put the phone away and did not know what he had expected to find, and did not try to work it out." }
        ] },
      { tag: 'Leave it', text: "Put the phone away.",
        fx: { flag: { s6e10Rhett: 'leave' }, log: "Tue Oct 26, the Wells lobby. I put the phone away. I didn't go looking for anything." },
        blocks: [
          { t: 'p', text: "He put it away without scrolling. A week ago it had been a pin, and a pin was a pin. The doors breathed. He went up." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "3:30 PM · the fourth floor" },
    { t: 'p', text: "The room was the room. The radiator knocked. Things went past the west windows sideways that had been part of a tree." },
    { t: 'p', text: "Lincoln had the thermos at his right hand, the cards in their rubber band, and a spreadsheet printed on two pages and taped together at the seam, with the remaining sessions of the semester down the left side and the days of the week across the top. Owen was across from him with his pledge book and his tie tucked in. Ruth Ann Yoder was on the green cushion in the chair against the wall, with the Timex face up on the oak and her coat still on." },
    { t: 'p', text: "“The Ambassador is at the paper,” Lincoln said, and made a small mark on the roster. “The weather has taken an interest in Bloomington, and she has taken an interest in the weather. Excused.” He turned the spreadsheet a quarter turn so that the others could see it, and did not explain it yet. “The status of the green card is unchanged. That is itself a status. Number Fifty-Two.”" },
    { t: 'p', text: "He turned the first card over." },
    { t: 'p', text: "*“As it is essential to liberty that the government in general should have a common interest with the people, so it is particularly essential that the branch of it under consideration should have an immediate dependence on, and an intimate sympathy with, the people. Frequent elections are unquestionably the only policy by which this dependence and sympathy can be effectually secured.”*" },
    { t: 'p', text: "“The House,” Lincoln said. “Two years. Last week the long term. This week the short one. Counsel.”" },
    { t: 'p', text: "Wes had read it on Sunday night with his feet on the sill. “It’s the other half of last week. Sixty-Two says you need one body that holds still long enough to remember what it promised. This one says you need one that can’t. The House has to come home every two years and get looked at. That’s the whole design. It isn’t supposed to be wise. It’s supposed to be scared of the people who sent it.”" },
    { t: 'p', text: "“Scared,” said Ruth Ann, “is your word.”" },
    { t: 'p', text: "“*Dependence.* His word. Same thing with a better coat on.”" },
    { t: 'p', text: "She considered that, and wrote one short line in her round hand, and did not show it to anybody." },
    { t: 'p', text: "Owen looked up from the pledge book. “So which one’s better? The two years or the six?”" },
    { t: 'p', text: "“That is the point,” said Ruth Ann. “Neither. You need one that hears you and one that does not hurry. If you had only the first you would change the law every time the corn came up short. If you had only the second, nobody would ever have to come home.”" },
    { t: 'p', text: "“Entered,” said Lincoln, and entered it. “Mr. Renner. The next card.”" },
    { t: 'p', text: "Owen read it out, slowly, the passage on how old a man had to be to sit in the House, and how long a citizen, and whether he had to live in the state he stood for, and stumbled on *inhabitant*, and read it again. Wes walked him through it. He did it without thinking about doing it, the way he would have walked a pitcher through a count: here is what he is afraid of, here is what he does about it, here is what it costs him. Owen wrote it down in the margin of the pledge book, where it did not belong. Wes noticed that he liked watching him write it, and let that go by like the leaves past the window." },
    { t: 'card', kind: 'time', text: "4:46 PM" },
    { t: 'p', text: "At a quarter to five Lincoln put his finger on the spreadsheet." },
    { t: 'p', text: "“New business. Session ten falls on Tuesday the second of November.” He did not need to say what else fell on it." },
    { t: 'p', text: "“Move we cancel it,” Wes said. “Nobody’s going to read Madison on Election Day. Everybody’ll be in a line or watching one.”" },
    { t: 'p', text: "Ruth Ann took her hand off the Timex." },
    { t: 'p', text: "“I move to amend,” she said. “That session ten be held. At half past eight in the morning, instead of the afternoon.” She folded her hands on the cushion’s edge. “Election Day is not a holiday. It is a Tuesday that people have feelings about.”" },
    { t: 'p', text: "Lincoln looked at her the way a man looks at a ball he has been waiting all season to see hit. “Seconded,” he said, “by the chair, who will be awake regardless, and who will not be standing in any line that day, since none of them is his.” He did not make a face about it. He wrote *8:30* in the margin in pencil. “On the amendment. Those in favor.”" },
    { t: 'p', text: "Ruth Ann raised her hand. Lincoln raised his." },
    { t: 'p', text: "“Opposed.”" },
    { t: 'p', text: "Wes raised his." },
    { t: 'p', text: "“Mr. Renner.”" },
    { t: 'p', text: "“I abstain,” Owen said, “as a pledge.”" },
    { t: 'p', text: "“The pledge abstains, as a pledge. Carried, two to one.” Lincoln took up the pen, not the pencil, and wrote it over the pencil. “The chair notes for the minutes that this is the member’s first motion, and that it has carried. The chair further notes that the member has now voted twice in this body, and both times against the same man.”" },
    { t: 'p', text: "Ruth Ann did not smile. Something in the general neighborhood of her mouth was pleased, and she kept it there." },
    { t: 'choice', id: 's6e10m2_vote', style: 'dialogue', prompt: "Outvoted, at half past eight in the morning, on Election Day.", options: [
      { tag: 'Grace', text: "“Carried. I’d have voted with you if I’d thought of it.”",
        fx: { flag: { s6e10Vote: 'grace' }, log: "Tue Oct 26, Wells. Ruth Ann moved session ten to 8:30 on Election Day and outvoted me. I told her I'd have voted with her if I'd thought of it." },
        blocks: [
          { t: 'p', text: "“Carried,” Wes said. “I’d have voted with you if I’d thought of it.”" },
          { t: 'p', text: "“You did think of it,” said Ruth Ann. “You thought of it the other way around. That is also thinking.”" }
        ] },
      { tag: 'Count', text: "“Two to one, with an abstention. I’m keeping that.”",
        fx: { flag: { s6e10Vote: 'count' }, log: "Tue Oct 26, Wells. Ruth Ann moved session ten to 8:30 on Election Day and outvoted me. I said I was keeping the count." },
        blocks: [
          { t: 'p', text: "“Two to one,” Wes said, “with an abstention. I’m keeping that.”" },
          { t: 'p', text: "“Keep it,” said Ruth Ann. “It is the first thing I have ever won with my hand in the air. I intend to keep it too.”" }
        ] }
    ] },
    { t: 'p', text: "They adjourned at five past five by the Timex. Lincoln squared the cards and slid the spreadsheet into its folder, and Owen put on a coat with a hood that was not going to be enough, and the four of them went down the stairs into the sound of the doors." },
    { t: 'card', kind: 'time', text: "5:05 PM · the lobby" },
    { t: 'p', text: "Ruth Ann stopped by the turnstiles to button her coat to the neck. She did it slowly. She was waiting, he understood, for Lincoln and Owen to be through the doors, and she did not look up from the buttons until the doors had breathed twice and let them out into it." },
    { t: 'p', text: "Then she looked at him, and told him, as she told everything, flat and in order." },
    { t: 'p', text: "“There is a story on my floor,” she said. “Since last night. It came from a boy who goes with a girl in Collins. By breakfast it was in the bathroom, and by lunch it was in the stairwell. It has your whole name in it. It says that you have a girlfriend and that you were unfaithful to her with a girl in Collins. The girlfriend in it is a Kappa Rho who wears pearls. Nobody on my floor has a name for her. There is a text message in it, which you are supposed to have sent, and which the girls who tell it say proves it.”" },
    { t: 'p', text: "The doors breathed behind him. A leaf went past his shoe." },
    { t: 'p', text: "“I am not asking you whether it is true,” Ruth Ann said. “I can count, and I know which nights the telephone rings. I am telling you because you would rather hear it from someone who does not enjoy it.”" },
    { t: 'p', text: "There were a great many things he could have said, and most of them were not his to say. He found the two that were." },
    { t: 'p', text: "“I was single that Friday,” he said. “And the Union was a coffee.”" },
    { t: 'p', text: "She nodded once, as if he had read her a figure that matched the one on her own sheet. She did not ask him which Friday, or whose coffee, and she did not say the name that both of them were not saying. She pulled on her gloves, one finger at a time." },
    { t: 'p', text: "“Then somebody should tell the girl you are actually seeing,” she said. “Before a hallway does.”" },
    { t: 'set', fx: { flag: { s6RuthAnnAgainst: true, s6RumorHeardFrom: 'ruthann' } } },
    { t: 'p', text: "She went out through the doors with the cushion under her arm, and the wind took the end of her scarf and she put it back." },
    { t: 'p', text: "He was already walking. He went out after her into it and turned the other way, with his head down and his hands in his jacket. Sigma Theta Rho was eleven minutes from the doors of Wells on an ordinary day. Today it was eleven minutes into the wind, and he used every one of them to put the thing in order, so that when he got there he could hand it to her the way it had happened and not the way it was being told." }
  ],
  next: 'plain_account'
});
