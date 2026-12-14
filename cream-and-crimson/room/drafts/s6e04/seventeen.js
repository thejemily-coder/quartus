// S6E04 seventeen — "Seventeen" — TIER-1 · FAMILY ONLY (DECISIONS B1: Nora b. Sep 19, 1993; 17 today; REV-9 gift is the player's). Group C. target 2,000.
// Sun Sep 19, 2010, 12:40 – 3:10 PM. The Kincaid kitchen and dining room, Carmel.
// m2 s6e04m2_sheet (initial | check) -> s6e4Sheet. c2 s6e04c2_gift (meter | film) -> s6NoraSeventeen. nora.trust +1 (both; guarded < 35).
// Teddy files the WKU final (38-21; Chappell 366; verified per sheet). *13 = 278 DAYS* (Jun 24, 2011). Connor on speaker from COLUMBUS (he lives
//    and works there since June; the sheet's "West Lafayette" is corrected). Maggie, third-year, in scrubs, one hour.
// The board: Nora's purple box (the 847, NO NAME) over the gray ghost of Ellen's green; seen once by the narration; nobody mentions it.
// NEVER: romantic framing near Nora or Teddy; any of the week's women named; Ellen asking who he talks to; "Miss Whitlock"; Jim's "Hm" (sc 3 owns it).
PART('seventeen', {
  title: "Seventeen",
  location: "Carmel · the Kincaid kitchen",
  time: 'Sun Sep 19, 2010 · 12:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "His mother ran a table the way she ran a fourth-period class, from the front and without appearing to. Plates went out in an order. Serving spoons arrived in dishes a half second before anybody could ask for one. By twenty to one the pot roast was on the trivet, and the rolls were in the basket under a dish towel folded in thirds, and the green beans had been sent round once and were on their way round again, and nobody had been told to do any of it." },
    { t: 'p', text: "It was what Nora had asked for. She asked for it every year: pot roast at noon on the nineteenth of September, whatever the weather, with the windows open. The windows were open. The air coming in smelled of somebody’s cut grass and the Hendersons’ sprinkler, which was running at the wrong time of day out of what Teddy called civil disobedience." },
    { t: 'p', text: "His father sat at the head with the *Indianapolis Star* folded to a quarter beside his plate, face down, the way a man keeps a pager. Teddy sat on his left with a yellow legal pad. At the top of the pad, in orange marker, it said ***BIRTHDAY (N.K., 17). MINUTES.*** He had already entered the time." },
    { t: 'p', text: "Nora’s chair was empty." },
    { t: 'p', text: "“She’s doing it on purpose,” Teddy said." },
    { t: 'p', text: "“It’s her birthday,” said their mother. “She may arrive when she likes. Pass your brother the butter.”" },
    { t: 'p', text: "At twelve forty-four the fourth stair spoke, and Nora came in. She had on the army jacket over a dress, and the Pentax round her neck on its strap, and her hair still wet at the ends. She sat down, put the camera beside her plate, and looked at the four of them as if they were the ones who were late." },
    { t: 'p', text: "“Four minutes,” said Teddy, writing." },
    { t: 'p', text: "“Happy birthday, Nora,” said their father." },
    { t: 'p', text: "“Thank you, Dad.”" },
    { t: 'p', text: "Maggie arrived during the beans. She came in through the garage in blue scrubs with her hospital badge flipped round backward on its clip, kissed the top of Nora’s head and then everybody else’s, said, “I have one hour, and I have counted it,” and began eating standing up at the counter, out of a bowl, with her keys still in her hand. Their mother did not say anything. She looked at the empty chair. Maggie sat down in it." },
    { t: 'p', text: "At ten past one the house phone rang, and Teddy got there first and put it on speaker in the middle of the table among the rolls." },
    { t: 'p', text: "“Is it seventeen?” said Connor, from Columbus. There was a clunk on the line, and then, away from the phone, “Sorry.” He had hit something. He was always hitting something. “Sorry. Cabinet. Is she seventeen? Have the candles been load-tested?”" },
    { t: 'p', text: "“The candles are fine,” said their mother." },
    { t: 'p', text: "“There’s seventeen and one to grow on,” said Teddy. “That’s eighteen points of failure. I’m just putting it on the record.”" },
    { t: 'p', text: "“That’s my guy,” said Connor. “Nor. Happy birthday. I sent a thing. It’s late. It’s coming Tuesday. It’s not a mustard.”" },
    { t: 'p', text: "“Thank you,” said Nora, to the phone, as gravely as if it were a person. “I’ll believe that when it’s not a mustard.”" },
    { t: 'p', text: "He stayed on for six minutes. Teddy timed it. He talked to their father about a drainage easement and to their mother about whether a man who lived alone needed a whole ham, and then he said that he loved them and that he had to go, because somebody in his building was moving a couch and it was going badly, and he could hear it going badly through the floor, and he was going to go and be tall at it." },
    { t: 'p', text: "Teddy wrote *6 MIN.* and underlined it." },
    { t: 'p', text: "Then he turned in his chair, all the way round, to face Wes. He had been waiting to do this since the beans. He cleared his throat." },
    { t: 'p', text: "“Indiana thirty-eight, Western Kentucky twenty-one,” he said. “Chappell was three hundred sixty-six yards passing. Doss ran the opening kick back eighty-seven. I have it written down.” He tapped the pad. “It’s on page one. Under the minutes.”" },
    { t: 'p', text: "“I heard the kick,” Wes said. “On a roof. Well. Under a roof. On a truck.”" },
    { t: 'p', text: "Teddy considered this. “That’s a primary source,” he said finally, and made a note of it." },
    { t: 'p', text: "Then he tore a sheet off the back of the pad, where he had evidently prepared it in advance, and slid it across the tablecloth past the gravy. It was a single line in orange marker, in capitals, ruled underneath with a ruler." },
    { t: 'p', text: "***13 = 278 DAYS***" },
    { t: 'p', text: "It was the twenty-fourth of June. Teddy had been counting down to the twenty-fourth of June since last June, on a sheet taped to the refrigerator, one square of tape a night. Wes knew the count. He had had it on Tuesday from his mother’s phone: two hundred and eighty-three. It had come down by five since then, exactly as the calendar said it should, and Teddy had made him a copy to keep." },
    { t: 'choice', id: 's6e04m2_sheet', style: 'action', prompt: "*13 = 278 DAYS.* Teddy, twelve, waits with a pen held out.", options: [
      { tag: 'Initial it', text: "Initial it.",
        fx: { flag: { s6e4Sheet: 'initial' }, log: "Sun Sep 19. Teddy gave me his countdown sheet, 278 days to thirteen. I initialed it." },
        blocks: [
          { t: 'p', text: "He took the pen and wrote *W.K.* in the corner, small, the way you sign for a package." },
          { t: 'p', text: "Teddy looked at the initials. He took the sheet back and looked at them again, closer." },
          { t: 'p', text: "“Countersigned,” he said, and put it in the back of the pad, behind the minutes, where things went that he meant to keep." }
        ] },
      { tag: 'Check the math', text: "Do the subtraction on the pad.",
        fx: { flag: { s6e4Sheet: 'check' }, log: "Sun Sep 19. Teddy gave me his countdown sheet, 278 days to thirteen. I checked his math. It was right." },
        blocks: [
          { t: 'p', text: "He took the pad and the pen and did it in the margin. Eleven days left in September. October, November, December. Then the year, month by month, to the twenty-fourth of June. He carried a one he did not need to carry and crossed it out. It came to two hundred and seventy-eight." },
          { t: 'p', text: "“It’s right,” he said." },
          { t: 'p', text: "“It’s always right,” said Teddy. “I want that on file.”" },
          { t: 'p', text: "He wrote it on file. *CHECKED BY W.K. ALWAYS RIGHT.* Then he tore off Wes’s arithmetic, because it was messy, and kept that too." }
        ] }
    ] },
    { t: 'p', text: "Maggie looked at her watch, and then at the oven, and said that if there was going to be cake it had better be soon, because there was a man on the fourth floor at Methodist who had been told she would be back by two and who had believed her." },
    { t: 'card', kind: 'time', text: "1:40 PM" },
    { t: 'p', text: "He stood at the counter with his mother and the cake knife. It was a yellow cake with chocolate frosting, from the card in the tin box with the grease spot on it, because that was the cake; there was only ever the one. His mother had the candles out of their box and was standing them up in two rings, the way she had done it for every child in the house, eight on the outside and nine on the inside and the one to grow on in the middle." },
    { t: 'p', text: "“Are you sleeping?” she said." },
    { t: 'p', text: "She said it to the candles. She did not look up." },
    { t: 'p', text: "“Some.”" },
    { t: 'p', text: "“You came in at ten to six yesterday with a roof on you. And the lamp in the den was on at one this morning, Wesley. I could see it from the landing.”" },
    { t: 'p', text: "“I couldn’t sleep.”" },
    { t: 'p', text: "“I know.” She stood the last candle in the middle. “That was not a criticism.”" },
    { t: 'p', text: "She did not ask him who he talked to. She did not ask him anything else at all. She had the matches out, and she was looking for the long ones, and she found them in the drawer with the rubber bands." },
    { t: 'p', text: "Through the kitchen door he could see the front hall and the board, with the week on it in five colors. In the exact middle, where anybody coming in the front door would see it first, there was still a box drawn in purple round ten digits, and over the box, in Nora’s hand, *NO NAME*. Under the purple, if you knew to look, there was a faint gray ghost of the same number in green. Nobody had touched it since July. Nobody had to." },
    { t: 'p', text: "His mother struck a match and lit the candles in order, outside ring first." },
    { t: 'p', text: "“Carry it,” she said. “Don’t walk fast.”" },
    { t: 'card', kind: 'time', text: "1:50 PM" },
    { t: 'p', text: "They sang. Teddy sang loudest and a little ahead. Their father sang bass, on pitch, the way he did at nine o’clock Mass. Maggie sang with her mouth full. Nora sat through it with her hands in her lap and an expression of someone enduring a ceremony at which she was the only defendant, and then leaned in and blew out all eighteen in one breath, and Teddy wrote it down." },
    { t: 'p', text: "The presents came with the cake. Their parents’ was an envelope, and Nora opened it and looked inside, and said, “Oh,” in a voice she did not use often, and put it in the inside pocket of the army jacket without showing anybody. Maggie’s was a spa voucher in Zionsville that she had clearly also given their mother in May. Teddy’s was a laminated card that said ***GOOD FOR ONE (1) DAY WITHOUT BEING ASKED ANYTHING. — T.K.*** Nora read it twice and put it in the same pocket." },
    { t: 'p', text: "Wes’s was in a paper bag from Bloomington, folded over twice at the top." },
    { t: 'choice', id: 's6e04c2_gift', style: 'action', prompt: "Nora is seventeen. The bag from Bloomington is on the table in front of her. What’s in it?", options: [
      { tag: 'The meter', text: "A used light meter, from a camera shop in Bloomington.",
        fx: { flag: { s6NoraSeventeen: 'meter' }, log: "Sun Sep 19. Nora turned seventeen. I gave her a used light meter from a camera shop in Bloomington." },
        blocks: [
          { t: 'p', text: "She unfolded the top of the bag, and looked in, and took it out." },
          { t: 'p', text: "It was a hand-held light meter, older than she was, in a brown leather case gone soft at the corners. He had found it in a glass case in a camera shop off Kirkwood, between a lens that cost more than the Accord and a box of old flashbulbs, and the man behind the counter had tested it in front of him against the window and said it read true, which was the only thing Wes had known to ask." },
          { t: 'p', text: "Nora took it out of the case. She turned the dial with her thumb. She held it up toward the open window, and watched the needle swing over and settle. Then she turned on her chair and pointed it at him, at his face, across the table, and watched the needle again." },
          { t: 'p', text: "She looked at the number for a while." },
          { t: 'p', text: "“ok,” she said." }
        ] },
      { tag: 'The film', text: "Three rolls of Tri-X, and an index card with a date on it.",
        fx: { flag: { s6NoraSeventeen: 'film' }, log: "Sun Sep 19. Nora turned seventeen. I gave her three rolls of Tri-X and a card with the date of her IU visit." },
        blocks: [
          { t: 'p', text: "She unfolded the top of the bag, and looked in, and tipped it out on the tablecloth." },
          { t: 'p', text: "Three yellow boxes of Tri-X, and under them an index card. On the card, in his capitals, he had written a Saturday in October. He had checked it twice against the football schedule. Under the date it said ***SENIOR VISIT. AWAY GAME. THE WHOLE DAY IS YOURS. — W.***" },
          { t: 'p', text: "Nora did not look at the film. She already had more film than anybody in Hamilton County, and they both knew it. She read the card. Then she read it again, slower, the way she looked at a negative held up to a window." },
          { t: 'p', text: "“ok,” she said." }
        ] }
    ] },
    { t: 'p', text: "“That’s it?” he said. “Ok?”" },
    { t: 'p', text: "Nora looked at him, the long flat darkroom look, and did not blink." },
    { t: 'p', text: "“That’s *my* ok,” she said." },
    { t: 'p', text: "She said it in lower case. You could hear it. It was the highest grade she gave." },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "Their mother cut the cake. Their father ate a corner piece and folded the *Star* another quarter smaller and did not say anything, which in that chair at that table was approval of the whole proceeding." },
    { t: 'p', text: "At two Maggie stood up and found her keys, which she had been holding the entire time. On her way out she stopped beside Wes at the door to the garage and put her hand flat on his back between the shoulders, as if she were listening to something through a stethoscope." },
    { t: 'p', text: "“That was the right present,” she said, low, so that only he heard it." },
    { t: 'p', text: "That was all she said. The garage door went up and the Civic went down the drive, and she was gone, back to the man on the fourth floor who had believed her." },
    { t: 'card', kind: 'time', text: "3:05 PM · the front hall" },
    { t: 'p', text: "He was carrying plates through to the kitchen when Nora caught him in the hall, by the board. She had the Pentax up already. She did not ask." },
    { t: 'p', text: "“Stand there.”" },
    { t: 'p', text: "He stood there, with four plates and a fork across the top one. He began, without meaning to, to do something with his face." },
    { t: 'p', text: "“Don’t fix your face,” Nora said, from behind the camera. “I didn’t ask for that one. I asked for this one.”" },
    { t: 'p', text: "He stopped fixing it. The shutter went once, the soft clack of the Pentax, and she wound on with her thumb." },
    { t: 'p', text: "“What did you get?”" },
    { t: 'p', text: "“I don’t know yet,” she said. “I’ll know when it’s dry.” She let the camera down on its strap. She looked at him a second longer than she needed to, the way she looked at a print she had not decided about. Then she took two of the plates off the top of his stack, because it was her birthday and she could do as she liked, and carried them into the kitchen ahead of him." },
    { t: 'p', text: "His mother was at the sink with her sleeves pushed up. She took the plates from Nora, and then the rest from him, and set them in the water one at a time without a sound." },
    { t: 'p', text: "“Your father’s in the garage,” she said." },
    { t: 'p', text: "She did not say it as a suggestion. She said it the way she gave a page number." }
  ],
  next: 'pegboard'
});
