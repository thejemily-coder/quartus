// S3E07 lindsay_kitchen — TIER-1 (Kelsey), heat 0. The neckline (paid: "Thursday. My kitchen."), Franklin's report, then the walk.
// Canon save: rickPorch 'silence' ("that boy can stand on a porch"), brodyLeg 'stays', tylerTry 'tried', bullpen 'caught'.
// Lindsay's one look reads kRepair (road: how Kelsey watches his right hand; plain: an ease; joke: nothing, "Huh. Okay.").
// She does not ask; she has not met Caroline and says nothing of her. Wes says nothing of the bench in front of Lindsay ("It's mine.").
// Fixed: kelsey.family +1 (clamp 20; E7 stop 7).
// THE WALK: major e7c3_naptold (napTold plain|strange). Both options TELL her; there is no option not to, and no line about that.
// "Aw, *good,* she needs it." verbatim on both roads. plain: kelsey.ledger +1 hidden (stop 8). strange: kelsey.trust +1 (stop 16),
// ledger +0. No narrator's aside after it (guardrail 11). "bud" once (strange road only). The television show is not named.
// Nothing sexual on the page tonight. He stays (one sentence).
PART('lindsay_kitchen', {
  title: "The Left Side",
  location: "Lindsay’s kitchen, south of Third Street · then the walk to Teter",
  time: 'Thu Feb 11, 2010 · 8:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“Chin down. More. You’re not being arrested, you’re being improved.”" },
    { t: 'p', text: "He had a bath towel round his neck with a clothespin on it, and he was on the same kitchen chair as in January, on the same square of linoleum. The radio on the refrigerator was playing country, low. Kelsey sat up on the counter with her heels knocking against a cabinet door. She was eating dry cereal out of the box by the fistful." },
    { t: 'p', text: "The beagle came in from the front room and looked the matter over. He lay down on Wes’s left foot, all of him, with a sigh." },
    { t: 'p', text: "“Prelim’s still confirmed,” Lindsay said. She did not look down. The scissors went on along the back of his neck, cold and small and very sure. “Okay. Franklin has been heard from.”" },
    { t: 'p', text: "“Oh, here we go,” Kelsey said, into the box." },
    { t: 'p', text: "“Dad told Mom that boy can stand on a porch.” Lindsay let that hang over his head for a moment. “That’s it. That’s the whole review. Do you know how long Travis’s wife waited for a *sentence?* She was *pregnant.* She got ‘Amber seems fine.’ You got a porch.”" },
    { t: 'p', text: "“I didn’t say anything out there.”" },
    { t: 'p', text: "“That’s what he liked. Hold still.” She turned his head with two fingers. “Brody wants to know where the leg went. He asked at breakfast. He thinks it comes separate. Tyler said a word about you, and I’m not telling you which word.”" },
    { t: 'p', text: "“Is it a good word?”" },
    { t: 'p', text: "“It’s a Tyler word. He’s only got about nine. And Mamaw wants to know if you iron your own.”" },
    { t: 'p', text: "He thought of Lincoln, who had taken the iron out of his hand. “I had help with the back.”" },
    { t: 'p', text: "“I’m telling her yes. She doesn’t need the footnotes.”" },
    { t: 'p', text: "The scissors went on. Hair came down inside the towel anyway. Kelsey held the cereal box out across the kitchen at the full length of her arm, and he took some, and the dog watched it go by." },
    { t: 'p', text: "“And she told me,” Lindsay said. She had not been asked. “Wednesday. She cried on my couch and ate my good ice cream. And I said, Kels, you did the caveman at his *face?* And she said, I know. And I said, so go say it. And she said, I’m going to, I’m buying coffee.” The scissors snipped twice, for emphasis. “So that’s me. I did that. You’re welcome.”" },
    { t: 'p', text: "“I did it,” Kelsey said, with her mouth full. “You *witnessed.*”" },
    { t: 'p', text: "“I supplied a couch and a pint of the kind with the caramel. That’s material support.” She came round to his left side and bent to look at the ear. “And then at twenty to eight this morning I texted this one, in case it was his fault.”" },
    { t: 'p', text: "“You said you had scissors.”" },
    { t: 'p', text: "“I do have scissors. Look. That wasn’t a threat, that was an inventory.”" },
    { t: 'p', text: "He reached up for the corner of the towel, to get a hair out of his eye. Lindsay stopped the scissors. She stood back from the chair, and looked at him, and then across the kitchen at her sister on the counter, and at him again." },
    { t: 'if', cond: "f.kRepair === 'road'", then: [
      { t: 'p', text: "It was his right hand that had gone up. Kelsey watched it go, and watched it come down, and went back to the cereal. Lindsay saw the second." },
      { t: 'p', text: "She did not ask. She put her tongue in her cheek, and looked at the two of them a moment longer, and let it go by." }
    ], else: [
      { t: 'if', cond: "f.kRepair === 'plain'", then: [
        { t: 'p', text: "There was something easy between them tonight that had not been there on Sunday. Kelsey sat with her whole weight down and did not perform a single thing at him across the room." },
        { t: 'p', text: "She did not ask. She put her tongue in her cheek, and looked at the two of them a moment longer, and let it go by." }
      ], else: [
        { t: 'p', text: "They looked as they had looked on Sunday. Kelsey waved the cereal box at her. Wes had a hair in his eye. There was nothing to see, and Lindsay, who had come round the chair expecting to see something, saw that too." },
        { t: 'p', text: "“Huh,” she said. “Okay.” She did not ask." }
      ] }
    ] },
    { t: 'p', text: "“The left side’s learning,” she said, and went back in over the ear. “I’m proud of the left side.”" },
    { t: 'p', text: "She did the rest quickly, and brushed him down with the flat of her hand, hard." },
    { t: 'p', text: "“Sunday. What are you doing for my sister on Sunday.”" },
    { t: 'p', text: "“I can’t say.”" },
    { t: 'p', text: "“*Good* answer. Kels, he can’t say.”" },
    { t: 'p', text: "“I’ve been told to dress up and bring an appetite.”" },
    { t: 'p', text: "“Oh, I love him. Do you need a tie? Travis left one here in 2008.”" },
    { t: 'p', text: "“I have one.”" },
    { t: 'p', text: "“*One.*”" },
    { t: 'p', text: "“One.”" },
    { t: 'p', text: "“Okay. Keep it away from soup.” Lindsay unpinned the towel and shook it out the back door into the snow. The dog got off his foot at last and went to see about the hair. “Go home. Both of you. Somebody has an eight o’clock and it isn’t me. I’m a senior. I’m basically retired.”" },
    { t: 'if', cond: "(s['kelsey.family'] || 0) < 7", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': 1 } } }
    ] },
    { t: 'card', kind: 'time', text: "9:10 PM" },
    { t: 'p', text: "They went up to Third Street and turned north. It had got colder. The snow squeaked under their boots, and the plowed banks stood up along the curb as high as the parking meters. Kelsey put her arm through his and her mitten into his coat pocket, on top of his hand. The back of his neck was cold in a new place." },
    { t: 'p', text: "She told him about ed psych, where she had been awake to an extent that had alarmed the girl beside her. He told her about the chair at Lambda Nu, and Cicero, and a paper plate that said *LATIN: 4.* She wanted to know who had given him a four." },
    { t: 'p', text: "“Brick.”" },
    { t: 'p', text: "“Is Brick the big sad one? With the neck?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Okay. He can have a four.” She thought about it for a few steps. “He looks like he needed to give somebody a four. I’d have let him.”" },
    { t: 'p', text: "There was the afternoon, too. It had been part of his day, and he told her his days." },
    { t: 'choice', id: 'e7c3_naptold', style: 'dialogue', prompt: "*Third Street. Her arm is through yours. The afternoon.*", options: [
      { tag: 'Plain', text: "“I sat with Caroline this afternoon while she napped in her car.”",
        fx: { flag: { napTold: 'plain' } },
        blocks: [
          { t: 'p', text: "“I sat with Caroline this afternoon while she napped in her car. She’d been up thirty-one hours. She needed somebody to wake her for study hours.”" },
          { t: 'p', text: "“Aw, *good,* she needs it,” Kelsey said." }
        ] },
      { tag: 'Truth', text: "“I sat with Caroline this afternoon while she napped in her car. It was a little strange.”",
        fx: { flag: { napTold: 'strange' } },
        blocks: [
          { t: 'p', text: "“I sat with Caroline this afternoon while she napped in her car. She’d been up thirty-one hours. She needed somebody to wake her for study hours.” They went on a few steps. “It was a little strange.”" },
          { t: 'p', text: "“Strange how?”" },
          { t: 'p', text: "“Sitting in a car while somebody sleeps. I didn’t know where to look. I did three problems of a problem set.”" },
          { t: 'p', text: "Kelsey laughed. It was the warm one, and she squeezed his arm against her side with it." },
          { t: 'p', text: "“Aw, *good,* she needs it. And it’s strange because you’re *polite,* bud. You’d be weird watching a dog sleep.”" },
          { t: 'p', text: "They took another step, and one more." },
          { t: 'p', text: "“Thanks for saying the strange part,” she said. “I like having the whole thing.”" }
        ] }
    ] },
    { t: 'if', cond: "f.napTold === 'plain' && (s['kelsey.ledger'] || 0) < 8", then: [
      { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } }
    ] },
    { t: 'if', cond: "f.napTold === 'strange' && (s['kelsey.trust'] || 0) < 16", then: [
      { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } }
    ] },
    { t: 'p', text: "“She looked *wrecked* at the table yesterday,” Kelsey said. “Pretty wrecked. Like a tired deer. Thirty-one hours, oh my gosh. I’d be seeing bugs. I’d be thanking doors that weren’t there.”" },
    { t: 'p', text: "Her phone went in her coat. It was the flip phone, and she got it open with her teeth and one mitten, and read it under a streetlight, and stopped walking." },
    { t: 'p', text: "“Bree has done something.”" },
    { t: 'p', text: "There had been a show on in the Teter lounge at half past eight. He gathered that it had been watched by nine girls and a bag of microwave popcorn, and that by nine o’clock Bree Novak had instituted a holiday." },
    { t: 'p', text: "“Saturday. The thirteenth. *Galentine’s.*” Kelsey read it off the screen in the voice of a town crier. “Girls only, waffles, you’re not invited, it’s in the treaty now.” She thumbed down. “She’s writing a constitution. There’s a preamble. I’m in charge of syrup.”" },
    { t: 'p', text: "“I accept the terms.”" },
    { t: 'p', text: "“You don’t get to accept. You’re not a party.” She shut the phone and took his arm again, and they went on. After half a block she said, more lightly, and to the street ahead, “Saturday’s the thirteenth. That was my night. I’d be laying my clothes out for Nashville right now and being so *mature* about it.”" },
    { t: 'p', text: "“Any regrets?”" },
    { t: 'p', text: "“About moving it up? *No.* Oh my gosh. Imagine if I’d waited.” She bumped him with her hip, and he went a step toward the snowbank." },
    { t: 'p', text: "Teter stood up ahead of them with half its windows lit. On her door the treaty was where it always was, a column of yellow Post-its in two hands, and there was a new one at the bottom, in Bree’s capitals: *ART. 9. GALENTINE’S (FEB. 13). NO BOYS. WAFFLES.* Kelsey initialed it with a pen off the whiteboard." },
    { t: 'p', text: "He stayed until the lamp went out. The night apart had been Wednesday, and it had been one." },
    { t: 'set', fx: { log: "Thu Feb 11. Lindsay did the neck. Told Kelsey about the nap." } }
  ],
  next: 'desk_thursday'
});
