// S6E05 the_porch — "The Porch" — TIER-1 ★ (DECISIONS S6E05-6, -17 / REV-7; plus-one rule S6E03-7; PIPER'S ENDING REWORKED). Group A. sc 14, target 2,400.
// Fri Oct 1, 2010, 10:00–11:10 PM. Lambda Nu's porch, after The Social Network (no showtime, no chain name, no film dialogue).
// c10 s6e05c10_zuck (villain | friend | built) -> s6Zuckerberg: one answer from Caroline and one from Lincoln on each. Fixed lines:
//   Lincoln "He is a statistician who was dumped." / Caroline "He is a man who was told no and built a building around it." / Lincoln "Every founding story is a lawsuit." /
//   Reid "Guy's worth a billion dollars. I'd let 'em sue me." / Teo on Rahm / Naveen, "Over my dead masthead." / Caroline "It will be discussed."
// Dani meets Piper at the cooler (dani.bond +1, < 30). Reid goes in. NINETY SECONDS (the Lolla thing; not staged for anyone). Kasia watches Piper watch; Kasia looks away first.
// c11 s6e05c11_huh (nothing | what | walk) -> s6HuhOkay: Piper's "Huh. Okay." piper.closer +1 (< 20).
// 11:00 Reid takes Caroline home FIRST: "Night, Brother K. Night, dog." / "Goodnight, Kincaid." Caroline and Piper exchange nothing. Ends 11:10 on "Walk me, Lambda. I'm on Eighth."
// Piper is NOT his date: she came with Jo and Sig Thetas; he does not touch her, introduce her, or stand as hers. Lincoln: "Counsel" = Wes, "Ambassador" = Caroline.
// s6e5Dani is NOT set here (it belongs to m13, Dani's text, in night_twelve).
// NEVER: Piper introduced as his anything; Wes touching Piper; Caroline and Piper speaking; Kasia speaking to Piper; Reid noticing the ninety seconds;
//   Piper saying Caroline's name; a public kiss; a contraction from Caroline; "Wes" from her.
PART('the_porch', {
  title: "The Porch",
  location: "Lambda Nu · the front porch",
  time: 'Fri Oct 1, 2010 · 10:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Everybody ended up on the porch, because Teo had the grill going at ten o’clock at night. He had it on the front walk at the foot of the steps. He had a pack of bratwurst and a stack of paper plates. He held that a movie about rich people made a person hungry, and nobody could prove otherwise." },
    { t: 'p', text: "Wes had wound the watch at ten by his phone, at the foot of his own steps, while the coals caught. He came up the steps with a plate. The night was mild. The porch light was on, and there were forty people where there was room for twenty." },
    { t: 'p', text: "Lincoln and Owen had the swing, in their neckties, with a ginger ale each. Sully was on the top step with his bad knee out straight. Naveen was on the rail. Dani Briscoe had come up from the theater with two of her sports desk, a boy and a girl, who stood behind her like deputies. Kasia had the post by the door, with her camera at her wrist and a cup." },
    { t: 'p', text: "Reid and Caroline came by for one. Reid said so as he came up the walk. “One, Brother K, we’re here for *one*.” He took a bratwurst off the grill with his fingers. Caroline was at his side in a camel coat. She nodded to Wes as she would have nodded to any Lambda on the porch, and she went with Reid to the far end, by the swing. There was a half step of air between her shoulder and his arm. She managed it by turning to speak to Owen." },
    { t: 'p', text: "And up the walk, behind six or seven Sig Thetas who had drifted down Jordan after the same show, came Piper Stroud with her roommate. She had on the red jacket with DOUG across the back, and she was eating Junior Mints out of the box. She was not looking for anybody. She looked at the grill, and then at the porch, and then she found him on it. Her chin came up an inch, as it had in the lobby. She gave him nothing more than that. Then she asked Teo whether a person needed a Greek letter to get a sausage." },
    { t: 'p', text: "“You need a plate,” Teo said, and gave her one." },
    { t: 'p', text: "Both of them were on his porch. That had not happened before. He stood with his plate and felt the boards under his feet very exactly." },
    { t: 'p', text: "The argument had started in the parking lot and had come up the hill in three cars." },
    { t: 'p', text: "“He is a statistician who was dumped,” Lincoln said, from the swing. “The film says so in its first scene and then spends two hours pretending that it is about something else.”" },
    { t: 'p', text: "“He is a man who was told no,” said Caroline, “and built a building around it.” She had a cup that she was not drinking from. “I do not say that I admire him. I say that I recognized the architecture.”" },
    { t: 'p', text: "“Every founding story is a lawsuit,” Lincoln said. “One has only to wait for discovery.”" },
    { t: 'p', text: "“Guy’s worth a billion dollars,” Reid said, with his mouth full. “I’d let ’em sue me. I’d let ’em sue me *twice*.” He looked around. “Brother K. You’re the accountant. Settle it.”" },
    { t: 'choice', id: 's6e05c10_zuck', style: 'dialogue', prompt: "Forty people on a porch, a movie two hours old, and you have been asked to settle it.", options: [
      { tag: 'Verdict', text: "“He’s the bad guy. It’s not close.”",
        fx: { flag: { s6Zuckerberg: 'villain' }, log: "Fri Oct 1, the porch. Argued the movie. I said he was the bad guy and it wasn't close." },
        blocks: [
          { t: 'p', text: "“He’s the bad guy,” Wes said. “It’s not close. Count how many people he’s still got at the end.”" },
          { t: 'p', text: "“He is the only person in the film who is ever seen to do any work,” Caroline said, across the porch, to the middle of it. “I should be slow to convict a man of that. I should want something further.”" },
          { t: 'p', text: "“A villain requires intent, Counsel,” said Lincoln. “He had only velocity. The law distinguishes them. So does the insurance.”" },
          { t: 'p', text: "“He had a little intent,” Owen said." },
          { t: 'p', text: "“He had a *little* intent,” Lincoln agreed, and marked it." }
        ] },
      { tag: 'The friend', text: "“It’s not about him. It’s about the friend.”",
        fx: { flag: { s6Zuckerberg: 'friend' }, log: "Fri Oct 1, the porch. Argued the movie. I said it wasn't about him, it was about the friend." },
        blocks: [
          { t: 'p', text: "“It’s not about him,” Wes said. “It’s about the friend. The guy who put up the money and found out in a conference room what he’d owned. That’s the movie. The other guy’s just the weather in it.”" },
          { t: 'p', text: "“Yes,” Caroline said. She said it to the porch at large. She did not look at him to do it, and she did not need to. “That is the film. The rest is furniture.”" },
          { t: 'p', text: "“The friend signed papers that he had not read,” said Lincoln. “I have no sympathy for him, and I recognize him completely. The chair notes that Counsel has identified the plaintiff. He usually does.”" },
          { t: 'p', text: "“That’s dark, K,” Reid said, comfortably. “It’s a movie about a website.”" }
        ] },
      { tag: 'The defense', text: "“He built it. The rest is people being mad they didn’t.”",
        fx: { flag: { s6Zuckerberg: 'built' }, log: "Fri Oct 1, the porch. Argued the movie. I said he built it and everybody else was mad they hadn't." },
        blocks: [
          { t: 'p', text: "“He built it,” Wes said. “The rest is people being mad they didn’t.”" },
          { t: 'p', text: "“*Thank* you,” said Reid, and pointed at him with the bratwurst." },
          { t: 'p', text: "“That is the whole of the defense’s case,” Caroline said, across the porch, “and you have made it in fewer words than they used. I do not find it any truer for being shorter.”" },
          { t: 'p', text: "“Counsel has stated the Halloran position,” said Lincoln, “and has kindly supplied it with a verb.”" },
          { t: 'p', text: "“Hey,” Reid said. He was grinning. He had not understood it, and he knew it was a compliment to somebody." }
        ] }
    ] },
    { t: 'p', text: "Teo spoke from the grill without turning around. He said that the real story of the day was Rahm Emanuel, who had walked out of the White House that morning to go and run for mayor of Chicago. Teo had been saying so since lunch. “He quit the *White House* to run a *city*,” he said. “That’s a man who knows where the power is.”" },
    { t: 'p', text: "“He has first to be elected,” said Lincoln. “I understand that Chicago still observes the form.”" },
    { t: 'p', text: "“Barely,” said Sully, who was from there." },
    { t: 'p', text: "Naveen had been waiting on the rail for an opening, and he took that one. He said that the movie had proved his point. The point was that the *Daily Student* ought to have a page on Facebook like everything else did, and that a person could set one up in ten minutes." },
    { t: 'p', text: "“Over my dead masthead,” Wes said." },
    { t: 'p', text: "“You’re not on the masthead,” said Dani." },
    { t: 'p', text: "“Over hers, then.”" },
    { t: 'p', text: "“It will be discussed,” Caroline said. She did not turn her head. Dani’s two deputies looked at each other. Somebody on the masthead had just promised them a meeting, on a fraternity porch." },
    { t: 'p', text: "The cooler was at the top of the steps. Piper had come up for a ginger ale and Dani had come over for the same thing, and they reached the lid together." },
    { t: 'p', text: "“Sorry. You first,” Piper said. “Piper. I’m with the people who came for the grill.”" },
    { t: 'p', text: "Dani stopped with her hand on the lid. She looked at her, and she looked pleased. She had put a voice to a face." },
    { t: 'p', text: "“You did Richmond,” she said. “From a roof.”" },
    { t: 'p', text: "“You *heard* that?”" },
    { t: 'p', text: "“I edit sports. I hear everything twice.” Dani got two cans out and handed her one. “And then soccer, last Friday, the second half. You said ‘crimson’ like it was a person. Dani Briscoe. Don’t ever let them put you on in the morning. You’re a night voice.”" },
    { t: 'p', text: "“Oh, I like you,” Piper said. “I’m going to quote you to my program director and he’s going to ignore it.”" },
    { t: 'p', text: "They stood and talked for about a minute, close together, the way two people do who are good at the same thing. Dani did not look at Wes once while she did it. He knew her well enough to know how much work went into that." },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] },
    { t: 'p', text: "Reid’s phone went. He looked at it and said, “I gotta take this,” and then he said that he also needed the bathroom, in that order. He went in through the screen door with the phone at his ear. The door clapped shut behind him." },
    { t: 'p', text: "Caroline crossed the porch." },
    { t: 'p', text: "She did not hurry. She came through the people between the swing and the steps, and they made room for her, as the house had made room for her since August. She stopped in front of him and laid her hand on his forearm. It rested there, with the fingers spread, just above the watch." },
    { t: 'p', text: "With her other hand she took the plate out of his fingers. He had left half a bratwurst on it. She picked it up and ate it, in three bites, without remark. She set the plate back in his hand." },
    { t: 'p', text: "“Mr. Zhou turned in his letter this morning with my line still through the adverb,” she said. “He has footnoted the line. The footnote reads *Ed.*”" },
    { t: 'p', text: "He laughed. It got out of him before he could do anything about it. It was the laugh he had for her and for nobody else. Sully turned his head on the step to see what had been said and had been too late to hear it." },
    { t: 'p', text: "She looked at the plate. He was holding it at a slant. She set it level in his fingers with two of her own, and held it a moment to be sure that it would stay." },
    { t: 'p', text: "The whole of it took perhaps ninety seconds. She had done every part of it a dozen times in that house, and nobody on the porch looked twice. She had not arranged it. It was simply what she did when the half step of air was not required of her. One thing did show, though, if a person had been watching from the rail. He had stood on that porch for half an hour, talking to Naveen and to Sully and to the grill. The whole time he had been turned a little to the left, toward the swing. He had not known it. He knew it now, because she was standing in front of him and for the first time all night he was facing straight ahead." },
    { t: 'p', text: "The screen door opened. Reid came out, pocketing the phone. “Where’s my one? Somebody moved my one.”" },
    { t: 'p', text: "By then she was at the swing again, with the half step of air back in its place. Wes had not seen her cross." },
    { t: 'p', text: "He looked up, and what he saw first was Kasia. She was at her post by the door with the cup under her chin. She was not looking at him, or at Caroline. She was looking at the rail. Piper was leaning there with a can of ginger ale in one hand and a tortilla chip stopped halfway to her mouth, and she was looking at the place where Caroline had just been standing. She looked at it for a long moment, levelly, the way she looked at a field before a restart. Then her eyes went to the swing, and stayed there about a second, and came back." },
    { t: 'p', text: "Kasia watched her do all of it. Kasia’s face did nothing whatever. Then she looked away, first, down into her cup." },
    { t: 'p', text: "A minute later Piper was beside him. She had not come straight over. She had gone around by the grill and got a handful of chips out of the bag, and she ate one before she said anything." },
    { t: 'p', text: "“Huh,” she said. “Okay.”" },
    { t: 'choice', id: 's6e05c11_huh', style: 'dialogue', prompt: "Two words, beside you, with a chip. She is not asking you anything. She does not have to.", options: [
      { tag: 'Say nothing', text: "Say nothing.",
        fx: { flag: { s6HuhOkay: 'nothing' }, log: "Fri Oct 1, the porch. Piper stood beside me and said, 'Huh. Okay.' I said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing. He had three or four things he could have said, and he could hear how each of them would sound. He looked at his plate." },
          { t: 'p', text: "She nodded, slowly, twice, as if he had answered and the answer had been complete. She ate another chip." }
        ] },
      { tag: 'Ask', text: "“Okay what.”",
        fx: { flag: { s6HuhOkay: 'what' }, log: "Fri Oct 1, the porch. Piper stood beside me and said, 'Huh. Okay.' I asked her okay what." },
        blocks: [
          { t: 'p', text: "“Okay what,” he said." },
          { t: 'p', text: "“Okay I’ve got eyes, Lambda. That’s all.” She said it easily, in her own voice and not the booth one. She tipped her head at his hand. “Eat your plate. Somebody else did.”" },
          { t: 'p', text: "There was nothing on the plate. He looked at it anyway." }
        ] },
      { tag: 'Offer', text: "“I’ll walk you to your car.”",
        fx: { flag: { s6HuhOkay: 'walk' }, log: "Fri Oct 1, the porch. Piper stood beside me and said, 'Huh. Okay.' I told her I'd walk her to her car." },
        blocks: [
          { t: 'p', text: "“I’ll walk you to your car,” he said. “When you go.”" },
          { t: 'p', text: "She looked at him sideways. She was not smiling, and she was not unfriendly either." },
          { t: 'p', text: "“Yeah,” she said. “I think you will.”" }
        ] }
    ] },
    { t: 'p', text: "She did not leave. He had half thought that she would. She stayed another twenty minutes and she was good company for all of it. She sat down on the top step beside Sully and asked him which knee, and then told him what was wrong with the White Sox, at length, and was right about two things out of three. Sully told her that she ought to be on the radio. Jo said, “Don’t,” and it was too late. Wes stayed where he was. He did not go and stand over her, and he did not put himself at the far end of the porch either. She had come with her own people and she was sitting with them." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "At eleven Reid put his cup down on the rail." },
    { t: 'p', text: "“That was one,” he said to the porch. It had been one, and he had made it last an hour. He got his arm around Caroline’s shoulders and steered her to the steps, and people moved their feet for them. Sully did, and so did the girl in the red jacket beside him, who took her ginger ale out of the way. Caroline went down past her with her eyes on her footing. She had never been told that the girl on the radio had a face, and nothing on that porch had given her one." },
    { t: 'p', text: "At the bottom Reid turned and walked backward for three steps, with his free arm up." },
    { t: 'p', text: "“Night, Brother K,” he called. “Night, dog.”" },
    { t: 'p', text: "The porch laughed. It had been laughing at that for six days, and it was a friendly laugh by now. Caroline had stopped on the walk with Reid’s arm around her. She looked back up at the porch light." },
    { t: 'p', text: "“Goodnight, Kincaid,” she said." },
    { t: 'p', text: "It was what she said to him every night, on the telephone, in the dark. She said it here in front of forty people in the same voice, and it went by all forty of them. Then the Range Rover’s lights came on at the curb, and she was gone up Jordan." },
    { t: 'p', text: "The porch thinned after that. Dani took her deputies home and did not say goodnight to him. From her that was a kind of comment. Kasia had gone when the Range Rover went, on foot, without a word to anybody. Teo shut the lid of the grill." },
    { t: 'p', text: "At ten past eleven Piper stood up off the step and went through the pockets of the red jacket, one after another, until she found her keys. She said something to Jo, and Jo looked at Wes and then went off down the walk with the other Sig Thetas. Piper stood at the bottom of the steps with the keys in her fist and looked up at him." },
    { t: 'p', text: "“Walk me, Lambda,” she said. “I’m on Eighth.”" }
  ],
  next: 'fourth'
});
