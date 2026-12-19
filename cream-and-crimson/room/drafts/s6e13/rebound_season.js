// S6E13 rebound_season — "Rebound Season" — TIER-1 (Reid) (sc 10; Group D; target ~1,900). DECISIONS S6E13-8, -9; REV-1, REV-6, REV-7.
// WED Nov 10, 2010, 12:10 – 1:05 PM. The Indiana Memorial Union, a four-top in the food court.
// Reid is the REBOUND CHEERLEADER (lovable-scoundrel stage): warm, loud, delighted, entirely on Wes's side. He NEVER hears, guesses or is told
//   the vow (the only "done" in this file is 31 across, in her ink, unseen by Reid). Radar +1 only (6 -> 7), from what he can see; resolved by him
//   aloud as "PR" (the remembered beat). The hamburger he owed is PAID with the fries (reads s6e12Burger = fries). REV-1: Tallent is TOMORROW
//   (Thursday) at seven; the foam is HIS E11 bit, so he calls back to it rather than coining it. REV-6: Gabe accepted Natalie's request.
//   REV-7: W8-6 is posted at the table with Wes TAGGED (his name goes blue; Gabe reads it to him tonight in sign_off).
// Caroline: EXTERIOR ONLY; NO contractions; soup, the crossword in ink; she endorses nothing; she does not look at Wes until the last forty seconds.
// VERBATIM (§17A): W8-4 (Meghan Doyle, Kappa Rho), W8-5 (Tessa Haverly, Alpha Delta Tau), W8-6 (Reid). THE COUNT IS HIGH: Reid's one general number.
// c7 s6e13c7_first (line | mourning | screen) -> s6Rebound; m9 s6e13m9_burger (square | terms) -> s6e13Paid.
// Fixed: s6ReboundSeason, s6BurgerPaid, s6ReidPosted; reid.radar +1 (< 15); wes.rep +1 (< 30).
// NEVER: the not-dating line; Wes volunteering Hannah or Nicole; Reid unkind about Piper; a FRIENDS joke; the 31-across beat explained.
PART('rebound_season', {
  title: "Rebound Season",
  location: "Indiana Memorial Union · the food court",
  time: 'Wed Nov 10, 2010 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Reid had the table before Wes got there. He had a four-top by the pillar with two trays on it, both full, and he was standing up behind them with his arms out like a man presenting a car on a game show." },
    { t: 'p', text: "Caroline sat beside him. She had a bowl of soup and the *Times* folded small to the crossword, and a black pen. She had her coat on the back of the chair and her hair up. She looked up when Wes sat down and said, “Kincaid,” and looked back at the puzzle." },
    { t: 'p', text: "“Sit,” Reid said. “Sit, sit. This is yours.” He slid the second tray across. A hamburger in paper. Then, with a separate push, a cardboard boat of fries the size of a shoebox, which he set down on its own as though it might go off. “Fries. As negotiated. For the bereaved.”" },
    { t: 'set', fx: { flag: { s6BurgerPaid: true } } },
    { t: 'choice', id: 's6e13m9_burger', style: 'dialogue', prompt: "A hamburger, owed since a grill line on a Thursday. And fries, which you asked for from a man doing sixty on a state road.", options: [
      { tag: 'Square', text: "“We’re square.”",
        fx: { flag: { s6e13Paid: 'square' }, log: "Wed Nov 10. Reid bought me the hamburger he owed me, with fries. I told him we were square." },
        blocks: [
          { t: 'p', text: "“We’re square,” Wes said." },
          { t: 'p', text: "“We are *never* square. I don’t believe in square. Square is for people who don’t like each other.” Reid sat down. “But on this account, yes. Paid in full. Write it down, Care.”" },
          { t: 'p', text: "Caroline did not write it down." }
        ] },
      { tag: 'Terms', text: "“Fries were in the terms.”",
        fx: { flag: { s6e13Paid: 'terms' }, log: "Wed Nov 10. Reid bought me the hamburger he owed me, with fries. I told him the fries were in the terms." },
        blocks: [
          { t: 'p', text: "“Fries were in the terms,” Wes said." },
          { t: 'p', text: "“They were *in the terms.* Listen to him. He’s a lawyer now. He’s grieving and he’s a lawyer.” Reid sat down, delighted. “I honor the terms. I am a man of the terms. The girl tried to give me the small boat and I said, ma’am, there are *terms.*”" }
        ] }
    ] },
    { t: 'p', text: "Wes ate a fry. It was hot and too salty and it was very good. He had eaten breakfast, too, which he noticed only because the last three times he had been where Reid thought he was now, he had gone days without noticing food at all." },
    { t: 'p', text: "“Okay,” Reid said. He put both hands flat on the table. “Here’s where we are. It’s rebound season, Brother K. It’s a recognized season. It runs from the end of football to the start of basketball, and you are in the first week of it, and I want to hear about all of it. Every single thing. I’m serious. I’ve been looking forward to this.”" },
    { t: 'p', text: "“There’s nothing to hear.”" },
    { t: 'p', text: "“There’s *always* something to hear. That’s what the season is *for.*” He leaned in. “So who’s first? It’s been three days. Don’t tell me there’s no first.”" },
    { t: 'p', text: "Caroline did not look up. She dipped her spoon into the soup and brought it up and ate it, and filled in a word with the other hand." },
    { t: 'choice', id: 's6e13c7_first', style: 'dialogue', prompt: "*So who’s first? It’s been three days.* Reid wants all of it, and he wants it in front of her. Give him a joke.", options: [
      { tag: 'The line', text: "“There’s a line? Nobody told me there was a line.”",
        fx: { flag: { s6Rebound: 'line' }, log: "Wed Nov 10. Reid declared it rebound season at lunch. I asked him when there got to be a line." },
        blocks: [
          { t: 'p', text: "“There’s a line?” Wes said. “Nobody told me there was a line.”" },
          { t: 'p', text: "Reid pointed a fry at him. “*That.* That’s the attitude. No, there’s no line yet, because nobody’s *organized* it, because you’ve been sitting in your room listening to sad music.”" },
          { t: 'p', text: "“I haven’t been listening to sad music.”" },
          { t: 'p', text: "“Everybody listens to sad music. It’s in the season. It’s week one.” He considered the fry. “Okay. A line. A line I can work with.”" }
        ] },
      { tag: 'Mourning', text: "“I’m in mourning, Halloran. You said so yourself. You bought the fries.”",
        fx: { flag: { s6Rebound: 'mourning' }, log: "Wed Nov 10. Reid declared it rebound season at lunch. I told him I was in mourning; he'd bought the fries to prove it." },
        blocks: [
          { t: 'p', text: "“I’m in mourning, Halloran,” Wes said. “You said so yourself. You bought the fries.”" },
          { t: 'p', text: "“I bought the fries for the *mourning.* The mourning is Monday and Tuesday. It’s Wednesday.” Reid held up three fingers and put one down. “It’s a short mourning. That’s the modern way. My grandmother wore black for a year and then she married a guy from the club.”" },
          { t: 'p', text: "“That’s not true.”" },
          { t: 'p', text: "“It’s a *little* true. He had a boat.”" }
        ] },
      { tag: 'Screen', text: "“You can’t screen. You’d wave everybody through.”",
        fx: { flag: { s6Rebound: 'screen' }, log: "Wed Nov 10. Reid declared it rebound season at lunch and said he'd screen for me. I told him he'd wave everybody through." },
        blocks: [
          { t: 'p', text: "“You can’t screen,” Wes said. “You’d wave everybody through.”" },
          { t: 'p', text: "“I would *not.*” Reid looked genuinely wounded, for a second, and then genuinely pleased. “Okay, I would. I would let everybody through. I’d say, you seem nice, go on in.” He thought about it. “That’s why I’d be good at it, actually. You need a guy who believes in people.”" }
        ] }
    ] },
    { t: 'p', text: "“You know what Sean asked me?” Reid said. “My brother. I talked to him Monday, and I told him about your week, and he said, ‘Is that the one who’s had a different girl every weekend since school started?’ And I said, Sean, he had a *girlfriend.* He was in a *relationship.* And Sean said, ‘Had.’” He grinned. “He wants to buy you a drink. He said that. He said, ‘I want to meet the guy again.’”" },
    { t: 'p', text: "Wes ate another fry and let the number stand where Sean had put it. He had not corrected one yet this fall. He was not going to start with Reid’s brother." },
    { t: 'p', text: "“Care thinks I’m being crass,” Reid said." },
    { t: 'p', text: "“I think that you are being thorough,” Caroline said, to the crossword." },
    { t: 'p', text: "“*See?* Thorough.” He had his phone out, the new one, and was thumbing it with the speed of a man who had been waiting all morning to. “Okay. The row. You’re not allowed on Facebook, so I’m your Facebook. Gabe can’t do voices. Yesterday morning, Tessa Haverly. Alpha Delta Tau.”" },
    { t: 'p', text: "He did a voice. It was high and slow and slightly bored, and it was not fair to anyone, and it was very nearly exactly right." },
    { t: 'p', text: "***funny how the side with all the pull keeps telling us what counts as evidence. we know what we saw last spring and we can read a calendar. #RiggedRow #LambdaLies***" },
    { t: 'p', text: "“A *calendar,*” Reid said in his own voice. “What does that even mean? What’s on the calendar? Thanksgiving?” He scrolled. “And then your girl Doyle, Care. Before that. Seven twenty in the morning. Your girl Doyle can *write.*”" },
    { t: 'p', text: "***“She didn’t say faithful.” She also didn’t say he can juggle. Things a person did not say are not evidence. This has been a public service. #ADTRASH***" },
    { t: 'p', text: "“*Juggle,*” Reid said, with love. “That’s the best one in weeks. Can you juggle?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“See, that’s *also* not evidence.” He set the phone down beside his tray, face up, and looked at Wes with a growing light in his eyes. “No. You know what. I’m doing it. I’m announcing it. Somebody has to announce it, and you can’t, you’re grounded.”" },
    { t: 'p', text: "He picked the phone back up. He typed with both thumbs and said every word aloud as he typed it, slowly, in the voice of a man reading a proclamation off a castle wall." },
    { t: 'p', text: "“Attention. Ladies. Of Bloomington. Colon.” Tap, tap. “Brother Kincaid is a free agent, and it is *officially* rebound season. Form an orderly line.” He paused with his thumbs up. “Period. *I’m screening.*” He looked up. “‘I’m screening.’ That’s the part. That’s what makes it classy.”" },
    { t: 'p', text: "“Don’t,” Wes said, mildly. He was smiling. He could not have said for certain that he meant it." },
    { t: 'p', text: "“And,” Reid said. He typed the at sign. He typed a W, an E, an S. Wes watched his own name come up under Reid’s thumb in a little box, and Reid touched it, and it went blue at the end of the line. “Tag. Now it’s on your wall. Now it’s *yours.* Gabe can read it to you tonight in his voice.” He hit the button. “Twelve forty-eight. Posted. History.”" },
    { t: 'p', text: "***Attention ladies of Bloomington: Brother Kincaid is a free agent and it is officially rebound season. Form an orderly line. I’m screening.***" },
    { t: 'set', fx: { flag: { s6ReidPosted: true, s6ReboundSeason: true } } },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'p', text: "Caroline wrote something in the margin of the puzzle. “Seven letters,” she said, without looking up. “‘Tiresomely eager.’”" },
    { t: 'p', text: "Reid put a hand on his chest. “Me?”" },
    { t: 'p', text: "“It does not fit,” Caroline said. “I checked.”" },
    { t: 'p', text: "Reid laughed so hard that a girl at the next table looked over, and he waved at her, and she looked away. He leaned over and kissed Caroline on the temple. She allowed it, and ate a spoonful of soup." },
    { t: 'p', text: "“Okay,” Reid said, recovering. “Okay. Here’s the other thing. Here’s my *intelligence.* Somebody in Care’s house friended you yesterday. I have sources. Care. Tell him.”" },
    { t: 'p', text: "Caroline set the pen down on the paper and lined it up with the fold. Her voice was level and pleasant and told nobody anything." },
    { t: 'p', text: "“Natalie Weller sent a friend request,” she said. “Gabe accepted it. That is the whole of the event.”" },
    { t: 'p', text: "“That is *not* the whole of the event.” Reid turned back to Wes. “She asked Care about you. Back in September. If you were a good guy. Care told me that one, I didn’t make it up. *September,* Brother K. And now the whole row’s saying you were the one who wanted a real thing?” He spread his hands. “I’m not saying anything. I’m just saying. I’m screening.”" },
    { t: 'p', text: "“She’s in Caroline’s house,” Wes said. “Leave her alone.”" },
    { t: 'p', text: "“I’m leaving her *completely* alone. I’m a *wall.* I’m a wall that she wrote on.” Reid picked up a fry from Wes’s boat without asking, which he had paid for and felt entitled to, and stopped with it halfway to his mouth." },
    { t: 'p', text: "He looked at Wes across the table. It was a long look, for Reid. It took nearly two seconds." },
    { t: 'p', text: "“You know what’s weird?” he said. “You look *better.* Than when you were with her. I’m serious. I liked her, I said that, I meant it. But you look better now than you did the whole month. You look like a guy who *got* something.”" },
    { t: 'p', text: "There was nothing Wes could do about his face. It was the face he had. He had woken up with it on Monday and it had not come off since, not for Dani, not in a basement, not in front of a hamburger. He kept it where it was and he did not say anything, because there was nothing true he could say to that that Reid could be allowed to hear." },
    { t: 'p', text: "Reid resolved it himself. He did it out loud, and fondly, and in about a second." },
    { t: 'p', text: "“Mr. PR,” he said. He ate the fry. “I taught him too well. He’s got a *glow.* He’s doing a *glow* for the row.” He shook his head at Caroline as if they were two parents. “Different PR. I said perception matters one time, in *March,* and look at him. He’s a professional.”" },
    { t: 'if', cond: "(s['reid.radar'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'reid.radar': 1 } } } ] },
    { t: 'p', text: "Wes grinned at him. He did not have to force this one. That was worse, and he knew it was worse while he was doing it, and he did it anyway, because the alternative was his face as it actually was, and that face had a reason behind it with her name on it." },
    { t: 'p', text: "Caroline ate her soup." },
    { t: 'p', text: "“Anyway,” Reid said, with his fry hand still in the air, “tomorrow night I’m taking this one to Tallent. Just us. Since *somebody* bailed on Tuesday, and then went and got himself dumped. Seven o’clock. I told you about the foam. The foam is still there. I called and asked.”" },
    { t: 'p', text: "“They do have a foam,” Caroline said." },
    { t: 'p', text: "So that was where she would be tomorrow night. Wes learned it the way he learned the weather: from Reid, at a lunch table, with a French fry pointed at him for emphasis. He picked up the hamburger and ate some of it. It was a good hamburger. It had been owed him since a grill line, and it had been paid, and it was not the hamburger’s fault." },
    { t: 'p', text: "“Look who it is,” Reid said, and stood halfway up." },
    { t: 'p', text: "Simone was coming down the aisle between the tables with her backpack on one shoulder and a ring of flash cards in her hand, flipping them with her thumb as she walked. She stopped at the end of the table without sitting." },
    { t: 'p', text: "“Psych,” she said, and showed them the ring. “Tomorrow. Eight a.m. I want to die.” She looked at Wes. “Isaiah says you look suspiciously well. That’s a quote. He said ‘suspiciously.’ He said it twice.”" },
    { t: 'p', text: "“*Thank* you,” Reid said. “That’s what I said. That’s exactly what I said, I just said it.”" },
    { t: 'p', text: "“Then you’re both right,” Simone said, “and I have to go learn what a schema is.” She tapped the table twice with the flash cards and went on toward the stairs." },
    { t: 'p', text: "Reid looked at his phone. “Oh, no. Oh, I’m late. I’m so late. Hendricks locks the door.” He stood and got his jacket and his bag in one motion, and came around the table, and put a hand on Wes’s shoulder and squeezed it." },
    { t: 'p', text: "“Week one, Brother K,” he said. “I want reports.”" },
    { t: 'p', text: "He bent and kissed the top of Caroline’s head, and said, “Seven tomorrow,” into her hair, and went off through the food court at a jog, saying “Sorry, sorry,” to a man with a tray." },
    { t: 'p', text: "Then it was the two of them at a table in the Union at five past one, in public, with a burger wrapper and a boat of fries between them and a pillar at Wes’s back." },
    { t: 'p', text: "She did not say anything. She did not look at him either, not at first. She finished the spoonful she had. Then she put the spoon in the bowl and turned the folded newspaper around on the table with two fingers, so that the puzzle faced him, and took her fingers away." },
    { t: 'p', text: "Thirty-one across was filled in. She had filled it in while Reid was talking about rebounds. The ink in those four squares was darker than anywhere else in the grid, as if the pen had gone over them twice." },
    { t: 'p', text: "***DONE.***" },
    { t: 'p', text: "He looked at it. He did not look up at her. He did not need to and he did not trust himself to." },
    { t: 'p', text: "She let it lie there for about as long as it took to read four letters twice. Then she turned the paper back around, folded it once more along the crease, put it under her arm, and stood up with her tray." },
    { t: 'p', text: "“Kincaid,” she said, pleasantly, as anyone would to anyone. She went." },
    { t: 'p', text: "He sat there and finished the fries. All of them. Somebody had paid for them." }
  ],
  next: 'kelsey_five'
});
