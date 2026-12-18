// S6E10 sanity — "Sanity" (sc 12; Group C; target ~1,300). TIER-1: Caroline in the room (exterior; no contractions; her line is to the ROOM, never to Wes).
// SAT Oct 30, 2010, 12:10 - 5:20 PM. Lambda Nu, the TV room (the kitchen radio). The Rally to Restore Sanity and/or Fear, live, noon-3 PM Eastern (verified
//   only: Stewart, Colbert, a very large crowd, signs; NO attendance figure, NO quote). Indiana-Northwestern at Memorial Stadium, noon, on Sully's radio:
//   NORTHWESTERN 20, INDIANA 17 (a late Indiana touchdown, not enough clock; at home). Naveen's costume: THE FIFTH PAPER / SUSPENDED (he does not know who
//   writes it; two people in the room do). 1:30 Caroline, notebook (the IDS wants a brief on who in Bloomington watched); the arm of the couch; her line on the sign.
// Political banter: Lincoln vs Caroline, is satire a vote ("a sample with a selection problem" / "a position that has declined to file"). m6 s6e10m6_rally
//   (sign | vote) -> s6e10Rally. Second FRIENDS joke of E10: TANNER (new; no Piper, no Halloran). Caroline to the room: "I am relieved. I should hate to have
//   to end a thing I am not in." Sully 260 on the kitchen board. Reid's text (iPhone 4). Caroline's BlackBerry turned over. She leaves to dress; five o'clock kegs.
// TIMING NOTE: the game (noon kickoff) ends after three; Caroline leaves at 3:25, after the final, not at three. Flags: s6RallyWatched. No stat.
PART('sanity', {
  title: "Sanity",
  location: "Lambda Nu · the TV room",
  time: 'Sat Oct 30, 2010 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There were a great many people on the National Mall, and nobody in the TV room agreed how many. The camera kept going up in the air to show them and coming back down without saying." },
    { t: 'p', text: "Rhett’s television had the rally on from noon: Jon Stewart on a stage in Washington, and Stephen Colbert due on it too, and the whole point seemed to be that there were two of them. Up the Mall as far as the camera would go, people held signs. The signs were mostly jokes. Some of them were jokes about signs." },
    { t: 'p', text: "In the kitchen Sully had the game on the radio, low, because Sully’s knee did not do bleachers in late October and Sully liked to suffer at a volume he could control. Indiana and Northwestern, at home. Every few minutes the TV room heard a crowd in Washington and a crowd in Bloomington at once, and they did not agree about anything." },
    { t: 'p', text: "Naveen was on the floor in front of the couch with a sheet of white poster board, two markers and a ruler. He had been at it since eleven. He had a string ready for his neck. The poster board said, in very careful capitals, ***THE FIFTH PAPER***, and under that, smaller, in red: ***SUSPENDED.***" },
    { t: 'p', text: "“It’s topical,” Naveen said, to no one, outlining the S. “Nobody else is going to get it, and I want that on the record.” He did not know who wrote it. He had spent most of a year trying to find out, and he had a list of suspects, and the list was wrong in every way a list can be." },
    { t: 'p', text: "Two people in that room knew who wrote it. At half past twelve only one of them was in it." },
    { t: 'card', kind: 'time', text: "1:30 PM" },
    { t: 'p', text: "Caroline came in at half past one with a reporter’s notebook and her camel coat over her arm, and the room did the thing it did now, which was nothing, very carefully." },
    { t: 'p', text: "“Good afternoon,” she said. “The *Daily Student* would like a brief on who in Bloomington watched a rally in Washington instead of a football game in Bloomington. I have been to two bars and the Union. I am told this room is representative.”" },
    { t: 'p', text: "“Of what?” said Dell." },
    { t: 'p', text: "“That is what I am here to find out.”" },
    { t: 'p', text: "She took the arm of the couch, ankles crossed, the notebook on her knee, a foot and a half from Wes’s shoulder. Nobody in the room looked at that foot and a half. Wes looked at the television." },
    { t: 'p', text: "Naveen held the poster board up for her with both hands, like a boy at an airport." },
    { t: 'p', text: "She read it. “It is spelled correctly,” she said. “That is more than it usually managed.”" },
    { t: 'p', text: "Naveen beamed. He took it as a review. Wes kept his eyes on Washington, where a man in a costume was being cheered by a great many people." },
    { t: 'p', text: "Caroline uncapped her pen and turned to the room. “Who here is watching this because they believe in it, and who is watching it because the other channel is losing?”" },
    { t: 'p', text: "“Both,” said Gabe. “It’s a both-and.”" },
    { t: 'p', text: "Lincoln was in the good chair with his own notebook, because he had been taking notes on the rally since noon on the grounds that someone should. He closed it on his finger. “May I object to the premise?”" },
    { t: 'p', text: "“You may object to anything, Mr. Zhou. I shall write it down.”" },
    { t: 'p', text: "“A rally is not an opinion,” Lincoln said. “It is a sample. The people who travel to Washington to hold a sign are not the people who did not. It has a selection problem. So does this room.” He gestured with the notebook at the room, which did not deny it. “Nobody here who disagrees with that stage has stayed to watch it.”" },
    { t: 'p', text: "Caroline wrote that down, all of it. “And the jokes?”" },
    { t: 'p', text: "“The jokes are not a vote. On Tuesday there is a vote. I am not permitted to cast one.” Lincoln said it plainly. He had said it before, at the leaf table, and he did not dress it up the second time. “So I find I am very interested in whether a joke counts for anything. If it does, I should like to know where I go to make mine.”" },
    { t: 'p', text: "“A joke is a position,” Caroline said, “that has declined to file.” She looked at the screen, at the stage, at the signs going on up the Mall to the dome. “It is very pleasant to hold. Nobody is held to it.”" },
    { t: 'p', text: "Lincoln considered this with real pleasure. “Then that is a very large number of positions that have declined to file.”" },
    { t: 'p', text: "“Put me down as declined,” said Dell." },
    { t: 'p', text: "Caroline did not look at Wes. She turned a page. She had his name on the next line of the notebook, he could see it from where he sat, *Kincaid*, and nothing after it, waiting." },
    { t: 'choice', id: 's6e10m6_rally', style: 'dialogue', prompt: "The notebook, open to your name. The rally on the screen. Tuesday is the election.", options: [
      { tag: 'Signs', text: "“The signs are the whole speech. Read the signs.”",
        fx: { flag: { s6e10Rally: 'sign' }, log: "Sat Oct 30, the TV room. The rally on TV. Caroline was writing a brief. I said the signs are the whole speech." },
        blocks: [
          { t: 'p', text: "“The signs are the whole speech,” Wes said. “Read the signs. Nobody up there is saying anything a guy with a piece of cardboard didn’t say better at eight this morning.”" },
          { t: 'p', text: "She wrote it down. “*A sophomore in the Kelley School,*” she read back, “*said the signs were the whole speech.*” She did not look up. “Your name is not going in. It would undermine your point.”" }
        ] },
      { tag: 'Tuesday', text: "“Tuesday’s the rally. This is the tailgate.”",
        fx: { flag: { s6e10Rally: 'vote' }, log: "Sat Oct 30, the TV room. The rally on TV. Caroline was writing a brief. I said Tuesday's the rally, this is the tailgate." },
        blocks: [
          { t: 'p', text: "“Tuesday’s the rally,” Wes said. “This is the tailgate.”" },
          { t: 'p', text: "She wrote it down. Lincoln, from the good chair, said, “I should like that attributed,” and she said, “It will be attributed to *a sophomore,* Mr. Zhou, as all the best things are,” and turned the page." }
        ] }
    ] },
    { t: 'p', text: "Tanner had been on the floor by the radiator all afternoon with a bag of pretzels. He was a Zeta whose own house had been dark since August, and he was earnest about most things, and when he was joking he was so earnest about it that it took people a second." },
    { t: 'p', text: "He stood up now. He brushed the pretzel salt off his jeans. He addressed the arm of the couch." },
    { t: 'p', text: "“Caroline. On behalf of the house.” He was not a member of the house. “I’ve been asked to tell you. Given the week. That the house’s official position is that Kincaid would never cheat on you.”" },
    { t: 'p', text: "A silence opened in the TV room, round and complete, with a crowd in Washington cheering inside it." },
    { t: 'p', text: "Caroline closed her pen. She looked at Tanner with grave attention, as though he had brought her a document." },
    { t: 'p', text: "“I am relieved,” she said, to the room. “I should hate to have to end a thing I am not in.”" },
    { t: 'p', text: "The room came apart. Dell put his face in a cushion. Gabe said “*Oh,*” in a voice that was almost pain. Naveen held up the poster board as if it, too, had said it." },
    { t: 'p', text: "Wes laughed with them. He did not look at the arm of the couch. She had just said a true thing in a costume, in front of eight people, at a quarter past two in the afternoon, eight hours before anybody else in the house was wearing one." },
    { t: 'set', fx: { flag: { s6RallyWatched: true } } },
    { t: 'card', kind: 'time', text: "3:14 PM" },
    { t: 'p', text: "The rally had gone off the air. In the kitchen the radio had gotten louder. Indiana had the ball and was going down the field, and the crowd at Memorial Stadium came to the house twice, once through the radio and once through the open back door, a half second apart." },
    { t: 'p', text: "Then the touchdown. The house heard it both ways. Somebody in the hall yelled. Then the man on the radio did the arithmetic out loud: down three, with less than a minute, and the ball going back to the other team." },
    { t: 'p', text: "It was not enough clock. It was never going to be enough clock." },
    { t: 'p', text: "Northwestern 20, Indiana 17. Sully turned the radio off. He did not say anything about it. He picked up the dry-erase marker on its string by the kitchen door and wrote, on the corner of the board, under the date: ***260.***" },
    { t: 'p', text: "The 3GS buzzed on Wes’s knee." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'reid', text: "LOST BY 3. gatsby will drink about it. tonight we talk DINNER brother k", time: 'Sat 3:21 PM' }
    ] },
    { t: 'p', text: "On the arm of the couch, a foot and a half away, a BlackBerry buzzed against a knee. Caroline looked down at it without picking it up. Then she turned it over, face down, on the notebook, and left her hand on it." },
    { t: 'p', text: "At twenty-five past three she stood. “I am told,” she said, to the room, “that I am to be dressed as 1922 by nine o’clock. It is a great deal of beading. Thank you, gentlemen. You were representative.” On her way out she stepped carefully over Naveen’s poster board, and did not look at it again." },
    { t: 'p', text: "At five the kegs came up the back steps, two brothers to a keg, and Teo went through the house opening every window on the first floor, as though he were letting something out before he let everything else in." }
  ],
  next: 'gatsby'
});
