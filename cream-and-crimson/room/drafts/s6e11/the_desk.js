// S6E11 the_desk — "The Desk" — TIER-1 (Group A). sc 9, target ~3,000. [S plant: Graham's call; DISCLOSURE RUNG 3, bible-exact]
// TUE Nov 2, 2010, 7:40-11:50 PM. Ernie Pyle Hall, the IDS newsroom; outside the glass. DECISIONS S6E11-8; bible 7.11 A.
// VERIFIED RESULTS ONLY, NO CALL TIMES, no totals or percentages beyond "eleven": Coats over Ellsworth; Young over Hill; Kirk over Giannoulias
//   (the family bank closed by regulators in the spring); Quinn-Brady NOT called.
// THE BET (s6Election, set in session_ten; Lincoln "over ten" wins on the newsroom's count): the bible's two lines VERBATIM:
//   Lincoln: "I said 'over ten.' I meant it as a statistician." / Caroline: "You meant it as a man who wanted to be right."
// [S] 10:40 her BlackBerry; outside the glass; "Yes, Daddy" twice, then nothing for a minute. NOTHING else of the call. Never explained.
// RUNG 3 (bible 6.5, EXACT): "My father's firm is having a bad year. It has had several." He asks NOTHING; nothing about Jim's money in any version.
// Caroline EXTERIOR ONLY, no contractions; "Kincaid" in the newsroom. No kiss in the newsroom. The Fifth Paper is NOT posted (pages under the stapler).
// Posts on Tobin's monitor: W4-2, W4-3 verbatim (17A); W4-1 mention only. Wes is off Facebook: he sees a screen that is not his.
// c7 s6e11c7_young (district | lede | bet) -> s6YoungHill. c8 s6e11c8_badyear (okay | long | here) -> s6BadYear.
// m7 s6e11m7_coats (bayh | early) -> s6e11Coats. m8 s6e11m8_kirk (bank | seat) -> s6e11Kirk. m9 s6e11m9_glass (watch | pad) -> s6e11Glass.
// Effects: s6GrahamCall [S], s6Rung3, s6FifthPaperPad, s6BetPaid; owen.trust +1 (< 30). No caroline stat (frozen at 43).
// GEOGRAPHY NOTE for the continuity editor: S6E03 puts the newsroom on a ground-floor corridor behind a wired-glass door; S6E10 `weather` puts it
//   "in the basement". This scene names no floor: "the door with the wire in the glass", and "the back hall" for the bound volumes (uncalled).
PART('the_desk', {
  title: "The Desk",
  location: "Ernie Pyle Hall · the IDS newsroom",
  time: 'Tue Nov 2, 2010 · 7:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The newsroom was louder than he had ever heard it. Every screen was lit. Somebody had put a television on top of a file cabinet and run the cable across the floor under a strip of duct tape, and it was showing a map with most of the country still gray. The scanner was going. There were six pizza boxes on the layout table and a seventh on the floor. Gretchen Pohl sat at the slot with a pencil behind each ear. Tobin had been taken off his camera and put on a telephone, and he was saying “Spell that” into it for the third time." },
    { t: 'p', text: "Caroline was on the local desk. She had on a navy sweater with the sleeves pushed up to the elbow and a pencil through her hair, and a sheet of paper taped to her monitor with three county clerks’ numbers on it in her own hand. She was on the telephone to one of them. She did not look up when they came in. Her chair turned about two inches toward the door and turned back." },
    { t: 'p', text: "“Back table,” Pohl said, without looking up either. “A laptop, a legal pad, and silence. That was the arrangement. Whitlock vouched for the silence.”" },
    { t: 'p', text: "“The silence will be observed,” Lincoln said." },
    { t: 'p', text: "They took the back table. Lincoln opened the laptop, and the spreadsheet was already on it. It had a column for every county in the Ninth District and a tab for Illinois. Wes put the legal pad down and squared it. Owen Renner had come as a pledge and did not sit at all. He looked at the coffee maker, which was empty, and at the room, which was not, and went and filled it." },
    { t: 'p', text: "A sophomore at the sports desk had been looking at Wes since the door. He rolled his chair back a foot." },
    { t: 'p', text: "“Hey. Aren’t you the guy from the picture? On Jordan, with the—”" },
    { t: 'p', text: "“Not in my newsroom,” Pohl said. “He’s furniture.”" },
    { t: 'p', text: "The sophomore rolled his chair back in. Wes sat and was furniture. He found that he did not mind it. It was the first room in two days where nobody wanted him to account for himself." },
    { t: 'p', text: "The polls had closed at six. By eight the map had begun to fill in from the right." },
    { t: 'p', text: "Indiana went early. The Senate seat that Evan Bayh had held went to Dan Coats, and the television said so over a picture of a man at a podium in Indianapolis. Three people at the copy desk groaned and one clapped, alone, and stopped." },
    { t: 'choice', id: 's6e11m7_coats', style: 'dialogue', prompt: "Coats over Ellsworth. Lincoln has not looked up from the spreadsheet.", options: [
      { tag: 'History', text: "“Bayh walked away from that seat in February. This is the paperwork.”",
        fx: { flag: { s6e11Coats: 'bayh' }, log: "Tue Nov 2, the IDS. Coats took the Senate seat. I said Bayh walked away from it in February and this was the paperwork." },
        blocks: [
          { t: 'p', text: "“Bayh walked away from that seat in February,” Wes said, low. “This is the paperwork.”" },
          { t: 'p', text: "“It has been the paperwork since August,” Lincoln said. He entered something in a cell. “I had it then. The television has only now been informed.”" }
        ] },
      { tag: 'Dry', text: "“That was early.”",
        fx: { flag: { s6e11Coats: 'early' }, log: "Tue Nov 2, the IDS. Coats took the Senate seat. I said it was early. Lincoln said he'd had it since August." },
        blocks: [
          { t: 'p', text: "“That was early,” Wes said, low." },
          { t: 'p', text: "“It was not early. I have had it since August.” Lincoln entered something in a cell. “The television has only now been informed.”" }
        ] }
    ] },
    { t: 'p', text: "Owen came by with four cups on a pizza-box lid. He set two on the back table and took the others to the copy desk. A copy editor with a green eyeshade, a real one, looked at the cup and then at Owen." },
    { t: 'p', text: "“Who are you?”" },
    { t: 'p', text: "“Owen. I’m a pledge.”" },
    { t: 'p', text: "“Of what?”" },
    { t: 'p', text: "“Not of this,” Owen said. “I just saw it was empty.”" },
    { t: 'p', text: "Inside an hour the copy desk had given him a chair, a slice, and the job of reading county names aloud off a fax. He knew how to say Vevay. Nobody else in the room did. He looked happier than Wes had seen him since rush." },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
    { t: 'p', text: "The Ninth District came in by counties, slowly, and Caroline took it down by hand. She stood to do it. She had the receiver against her shoulder and a clerk in Jeffersonville on the line, and she wrote the figures in a column and read each one back before she let the woman go. Then she called the next clerk. Lincoln typed what Tobin shouted across the room. Wes kept the legal pad and wrote down nothing that he could have explained." },
    { t: 'p', text: "Then the television had it, and so did she. Todd Young had beaten Baron Hill. The campus district had sent home a man it had sent to Washington five times." },
    { t: 'p', text: "Pohl said “Whitlock,” and held up ten fingers, and then one more." },
    { t: 'p', text: "“Eleven inches,” Caroline said. “Yes.”" },
    { t: 'p', text: "She began it standing. She came past the back table on her way to the printer with a pencil in her teeth, and took it out." },
    { t: 'choice', id: 's6e11c7_young', style: 'dialogue', prompt: "Young over Hill. It is her story tonight, and she has about four seconds.", options: [
      { tag: 'Wry', text: "“Your district just fired its congressman, and I couldn’t even vote in it.”",
        fx: { flag: { s6YoungHill: 'district' }, log: "Tue Nov 2, the IDS. Young beat Hill. I told her that her district had just fired its congressman and I couldn't even vote in it." },
        blocks: [
          { t: 'p', text: "“Your district just fired its congressman,” Wes said, “and I couldn’t even vote in it.”" },
          { t: 'p', text: "“It is not mine. I have only been lent it for eleven inches.” She did not slow down much. “You voted in a county where nothing was in doubt, and then wagered on one where you had no ballot. I should call that a clean conscience, Kincaid. It is the only one in the building.”" }
        ] },
      { tag: 'Shop', text: "“What’s your lede?”",
        fx: { flag: { s6YoungHill: 'lede' }, log: "Tue Nov 2, the IDS. Young beat Hill. I asked her what her lede was." },
        blocks: [
          { t: 'p', text: "“What’s your lede?” Wes said." },
          { t: 'p', text: "“That he is going home. One puts the news first.” She did not slow down much. “Pohl would like an adjective in it. Pohl is not getting one. The number will do the work, when I am sure of the number.”" }
        ] },
      { tag: 'The bet', text: "“Lincoln says over ten. Tell me he’s wrong.”",
        fx: { flag: { s6YoungHill: 'bet' }, log: "Tue Nov 2, the IDS. Young beat Hill. I asked her to tell me Lincoln was wrong about the margin." },
        blocks: [
          { t: 'p', text: "“Lincoln says over ten,” Wes said. “Tell me he’s wrong.”" },
          { t: 'p', text: "“I shall tell you what three clerks tell me, when the third has told me.” She did not slow down much. “I do not rule on a partial count. Neither, I should have thought, does Mr. Zhou.”" },
          { t: 'p', text: "“I do not,” Lincoln said. “I project from one.”" }
        ] }
    ] },
    { t: 'p', text: "She took her page off the printer and read the top of it. Then she spoke to the page, in a voice that carried exactly as far as the back table." },
    { t: 'p', text: "“The district has sent a five-term man home on the day that your study group read Madison on how often a man ought to be made to ask. I was excused. I did the reading anyway.” She folded the page in half. “He thought two years was often enough to keep them honest. I have a paragraph for it and no room.”" },
    { t: 'p', text: "She went back to her desk and wrote the rest standing up." },
    { t: 'p', text: "Illinois came next, and it was her state. The Senate seat there, the one a president had held, went to Mark Kirk over Alexi Giannoulias. The television put both faces up. Caroline looked at them for one second across the room and went back to Indiana." },
    { t: 'choice', id: 's6e11m8_kirk', style: 'dialogue', prompt: "Kirk over Giannoulias. She is an Illinoisan with a deadline. You are furniture, but you are near her desk.", options: [
      { tag: 'Rib', text: "“Illinois just turned down a banker, Whitlock. How’s that feel?”",
        fx: { flag: { s6e11Kirk: 'bank' }, log: "Tue Nov 2, the IDS. Kirk took Illinois. I asked her how it felt that her state turned down a banker." },
        blocks: [
          { t: 'p', text: "He had gone up for a slice, and the pizza was by her desk. “Illinois just turned down a banker, Whitlock,” he said. “How’s that feel?”" },
          { t: 'p', text: "“It feels like arithmetic.” She kept typing." }
        ] },
      { tag: 'Rib', text: "“That was the President’s seat, Whitlock. Your state gave it away.”",
        fx: { flag: { s6e11Kirk: 'seat' }, log: "Tue Nov 2, the IDS. Kirk took Illinois. I told her that her state had given away the President's old seat." },
        blocks: [
          { t: 'p', text: "He had gone up for a slice, and the pizza was by her desk. “That was the President’s seat, Whitlock,” he said. “Your state gave it away.”" },
          { t: 'p', text: "“My state was asked to give it to a particular person.” She kept typing." }
        ] }
    ] },
    { t: 'p', text: "“A man whose family’s bank was closed by regulators in the spring asked Illinois for its Senate seat in the fall,” Caroline said. “I do not find the result mysterious.”" },
    { t: 'p', text: "“That’s your whole opinion.”" },
    { t: 'p', text: "“It is the whole of the part that is a fact. Go and sit down. You are furniture, and you are in my light.”" },
    { t: 'p', text: "He went and sat down. The fourth race stayed where it was. Pat Quinn and Bill Brady, for governor of Illinois, sat side by side at the bottom of the screen with no check mark beside either name. The anchors came back to it every twenty minutes and left again." },
    { t: 'p', text: "“I am not leaving until that is called,” Lincoln said." },
    { t: 'p', text: "“You can’t vote in it. You can’t vote in anything.”" },
    { t: 'p', text: "“That is precisely why I am able to care about it properly.”" },
    { t: 'p', text: "The Ninth firmed up a little after that. Caroline put down the telephone on the third clerk and wrote a number on her blotter and underlined it. On the paper’s count the margin was eleven." },
    { t: 'p', text: "Lincoln saw the word go by on Tobin’s screen. He did not smile. He placed both hands flat on the table, like a man at a séance." },
    { t: 'p', text: "“Eleven,” Wes said. “You said over ten like you were reading it off a card.”" },
    { t: 'p', text: "“I said ‘over ten.’ I meant it as a statistician.”" },
    { t: 'p', text: "“You meant it as a man who wanted to be right,” Caroline said, without turning from her screen." },
    { t: 'p', text: "Lincoln opened his mouth and closed it." },
    { t: 'p', text: "“He was right, however,” she said. “Eleven, on our count. Pay him, Kincaid.”" },
    { t: 'p', text: "The pledge book came out of Lincoln’s bag. He had brought it. He had also brought a pen for the purpose, and he uncapped it and laid it on the open page with the nib toward Wes. The terms had been set that morning in Wells: the loser entered the result in his own hand, with a footnote conceding." },
    { t: 'p', text: "Wes wrote: *Tues. Nov. 2, 2010. Ninth District. Young over Hill by eleven, per the IDS. Zhou said over ten. —W. Kincaid.*" },
    { t: 'if', cond: "f.s6Election === 'hill'", then: [
      { t: 'p', text: "Under it he put the footnote. *The undersigned said that Hill would hold it, on the ground that five terms is five terms. Five terms was five terms. Conceded.*" }
    ], else: [
      { t: 'if', cond: "f.s6Election === 'five'", then: [
        { t: 'p', text: "Under it he put the footnote. *The undersigned said Young by five and told Zhou to write it down. He is writing it down himself. Conceded.*" }
      ], else: [
        { t: 'p', text: "Under it he put the footnote. *The undersigned said under ten, on the ground that it is a college town. It is a college town. Conceded.*" }
      ] }
    ] },
    { t: 'p', text: "Lincoln read it twice and blew on the ink." },
    { t: 'p', text: "“I will show it to Ruth Ann,” he said. “She is holding the stakes. She has said that she is not.”" },
    { t: 'set', fx: { flag: { s6BetPaid: true } } },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "He knew the hour by the wrist. He unbuckled the Hamilton under the edge of the back table and gave it the twenty turns, with the scanner going and a man on the television saying the word *wave.*" },
    { t: 'p', text: "Across the room Caroline’s eyes came up from her screen. They stayed up for the twenty turns. When he buckled the strap they went back down, and her hands had never stopped moving on the keys." },
    { t: 'p', text: "His phone went against the table." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "coats. ugh.", time: 'Tue 10:04 PM' }
    ] },
    { t: 'p', text: "It had cost her a dime. He looked at it for a while. It was the first thing that she had sent him since Monday night, and it was not about Monday." },
    { t: 'p', text: "He put the phone face down and found that he had been writing. He had not decided to. The legal pad had four paragraphs on it in his own hand, about a district that had fired a man it had hired five times, and what a town full of people who could not vote there had made of it. The second paragraph was good. There was a sentence in the third that he would have fought for." },
    { t: 'p', text: "He knew what it was. It was a Fifth Paper. It had the voice and the length, and it had come out of him the way they used to, in a noisy room, without being asked." },
    { t: 'p', text: "He read it over once. Then he tore the two pages off the pad along the perforation, and folded them in thirds, and put them under the stapler at the end of the back table. The page online still said *SUSPENDED THROUGH FALL 2010.* It would say so in the morning." },
    { t: 'set', fx: { flag: { s6FifthPaperPad: true } } },
    { t: 'card', kind: 'time', text: "10:40 PM" },
    { t: 'p', text: "Her BlackBerry was on the desk beside the blotter, face up. It lit, and it moved a quarter inch on the wood." },
    { t: 'p', text: "She looked at the name. She did not look at it long. She took the pencil out of her hair and laid it across the keyboard, and stood, and picked the thing up. She went down the room past the copy desk with it in her hand and out through the door with the wire in the glass. The door swung shut behind her." },
    { t: 'choice', id: 's6e11m9_glass', style: 'action', prompt: "She has taken a call outside the glass. From the back table you can see the corridor.", options: [
      { tag: 'Watch', text: "Watch her.",
        fx: { flag: { s6e11Glass: 'watch' }, log: "Tue Nov 2, 10:40 PM. Her phone rang and she took it out in the corridor. I watched her through the glass." },
        blocks: [
          { t: 'p', text: "He watched her. He did not pretend to himself that he was doing anything else." },
          { t: 'p', text: "She stood in the corridor with her back half to the door and the phone at her ear. The wire in the glass cut her into small squares. She was standing very straight. Her free hand had taken hold of her own elbow." }
        ] },
      { tag: 'Look away', text: "Look at the legal pad.",
        fx: { flag: { s6e11Glass: 'pad' }, log: "Tue Nov 2, 10:40 PM. Her phone rang and she took it out in the corridor. I looked at the legal pad, and saw her anyway." },
        blocks: [
          { t: 'p', text: "He looked at the legal pad. It was blank now. It was hers, whatever was out there, and she had carried it out of the room so that nobody would have it." },
          { t: 'p', text: "The monitor beside him was dark. It had the door in it. He saw her anyway, small and gray in the dead screen, in the corridor with the phone at her ear. She was standing very straight. Her free hand had taken hold of her own elbow." }
        ] }
    ] },
    { t: 'p', text: "He could not hear anything through the door. Nobody could have. He saw her mouth move, and it was two words, and they were short." },
    { t: 'p', text: "“Yes, Daddy.”" },
    { t: 'p', text: "She listened. The clock over the slot said 10:43. She said the two words a second time, in exactly the same way." },
    { t: 'p', text: "“Yes, Daddy.”" },
    { t: 'p', text: "Then she said nothing. She stood with the phone against her ear for a full minute and did not speak, and did not nod, and did not move her hand from her elbow. Behind Wes the television went on about the House." },
    { t: 'set', fx: { flag: { s6GrahamCall: true } } },
    { t: 'p', text: "She took the phone down and looked at it. She came back in. She walked the length of the room at her ordinary speed and sat, and put the BlackBerry face down this time, and put the pencil back through her hair in the same place. She began to type." },
    { t: 'p', text: "Twenty minutes later Tobin said “Whitlock, look at this” in the voice of a man who had found something on the floor. He had his own monitor turned. It was a feed, and it was the row." },
    { t: 'p', text: "Wes could read it from the back table. He had not looked at one in a day and a half. Somebody had made a joke that morning about voting early and often. Under that there was a Theta Mu Xi named Shane Mulroy, from half past ten: ***Calling it early: Lambda Nu loses this one too. #LambdaLies*** And on top, three minutes old, a Kappa Rho junior: ***One of our sisters is putting out a newspaper tonight. Some of you could use a hobby. #ADTRASH***" },
    { t: 'p', text: "Caroline did not turn around." },
    { t: 'p', text: "“I am informed that I am being defended,” she said. “I have a jump to cut.”" },
    { t: 'p', text: "Tobin turned his monitor back. She cut the jump. She filed eleven inches on Young and Hill at a quarter past eleven, and Pohl read it through with a pencil in her hand and did not use the pencil." },
    { t: 'p', text: "“Whitlock,” Pohl said." },
    { t: 'card', kind: 'time', text: "11:30 PM" },
    { t: 'p', text: "The page was gone. The room let its breath out. Somebody opened the seventh pizza. Owen was collecting cups on his box lid, and the copy editor in the eyeshade was teaching him a mark. Lincoln had carried his laptop up to the file cabinet and stood under the television with it open on his forearm, as though being nearer to Illinois would help." },
    { t: 'p', text: "Caroline came down the room and sat in Lincoln’s chair." },
    { t: 'p', text: "She had pulled the sleeves of the navy sweater down to her wrists. She looked tired in a clean way, like a person who has run a distance correctly. She looked at the stapler and at what was under it, and she did not ask. She put her two hands on the edge of the table." },
    { t: 'p', text: "“My father’s firm is having a bad year,” Caroline said. “It has had several.”" },
    { t: 'set', fx: { flag: { s6Rung3: true } } },
    { t: 'p', text: "She said it to the table and then she looked at him. He had not asked her anything. He had not been going to ask about a telephone call." },
    { t: 'p', text: "He thought once, and privately, of a statement that his own father had once slid across a desk in Carmel. He left it where it was, and said nothing about it." },
    { t: 'choice', id: 's6e11c8_badyear', style: 'dialogue', prompt: "Two sentences, unasked. She is looking at you, and she has not said a third.", options: [
      { tag: 'Receive it', text: "“Okay. Thank you for telling me.”",
        fx: { flag: { s6BadYear: 'okay' }, log: "Tue Nov 2, after deadline. She told me her father's firm is having a bad year, and has had several. I thanked her for telling me and asked nothing." },
        blocks: [
          { t: 'p', text: "“Okay,” he said. “Thank you for telling me.”" },
          { t: 'p', text: "She nodded once. Her hands eased on the edge of the table, and he saw then how hard they had been holding it." }
        ] },
      { tag: 'Stay with it', text: "“Several is a long time to have a bad year.”",
        fx: { flag: { s6BadYear: 'long' }, log: "Tue Nov 2, after deadline. She told me her father's firm is having a bad year, and has had several. I said several is a long time to have a bad year." },
        blocks: [
          { t: 'p', text: "“Several is a long time to have a bad year,” he said." },
          { t: 'p', text: "“Yes,” Caroline said. “It is.” She did not add to it. Her hands eased on the edge of the table, and he saw then how hard they had been holding it." }
        ] },
      { tag: 'Leave the door open', text: "“I’m not going to ask. I’m here if there’s more.”",
        fx: { flag: { s6BadYear: 'here' }, log: "Tue Nov 2, after deadline. She told me her father's firm is having a bad year, and has had several. I told her I wasn't going to ask, and that I'm here if there's more." },
        blocks: [
          { t: 'p', text: "“I’m not going to ask,” he said. “I’m here if there’s more.”" },
          { t: 'p', text: "“I know that you are not going to. It is why I was able to say it.” Her hands eased on the edge of the table, and he saw then how hard they had been holding it." }
        ] }
    ] },
    { t: 'p', text: "She did not say more. He did not ask. They sat at the back table with a stapler between them, and that was all that was said about it." },
    { t: 'p', text: "After a minute she reached over and turned his legal pad a few degrees, so that it was square with the edge. It had been square already." },
    { t: 'p', text: "“You were very good furniture,” she said. “Pohl has remarked on it. She said that you did not hum.”" },
    { t: 'p', text: "“High praise.”" },
    { t: 'p', text: "“From her it is a reference.”" },
    { t: 'p', text: "The clock over the slot said ten to twelve. On the television the bottom of the screen had not changed. Two names for governor of Illinois sat side by side with no mark next to either. Lincoln stood under them with the laptop on his arm. He had not moved in twenty minutes, and he did not look like a man who intended to." }
  ],
  next: 'uncalled'
});
