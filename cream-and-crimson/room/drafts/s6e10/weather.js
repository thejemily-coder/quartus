// S6E10 weather — "Weather" — TIER-1 (Group A). sc 5, target ~2,200. [H: kisses only; K41 his, K42 hers; steps stay 5]
// TUE Oct 26, 2010, 9:20-11:40 PM. Ernie Pyle Hall, the IDS basement on the generator. DECISIONS S6E10-1 (kisses only; "This is the weather's fault."), S6E10-B6.
// Caroline EXTERIOR ONLY, no contractions; never endorses the cover; never unkind about Piper or the girl from Collins (she does not learn the name "Nicole").
// Outage: the show's own fiction, by adjective only (no figure, no siren, no "tornado"). IDS thread: the storm desk (limb/branch; a street spelled; a caption).
// THREE PLAIN TRUTHS in order (the pact): the rumor; his own text started it (read verbatim); he told Piper tonight, the coffee by Caroline's name.
// RECEIVED: "It is not the sentence's fault what was done with it." HERS, unguarded: she can tell the difference. 10:00 the Hamilton, she holds the light.
// c4 s6e10c4_storm (here | work | quiet) -> s6StormSaid. Flags: s6StormKiss, s6ToldCarolineText, s6CarolineKnowsRumor. No stat (her meters frozen at 43).
// DEVIATION (ledger accuracy): at the Union she ADVISED the sentence ("It costs less than the other kind"), so "I told you the cost. I did not tell you not to."
//   is written as "I recommended it. I told you that it cost less than the other kind. I was wrong about the price." The verbatim received line stands.
PART('weather', {
  title: "Weather",
  location: "Ernie Pyle Hall · the IDS basement",
  time: 'Tue Oct 26, 2010 · 9:20 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The east side of Jordan had been dark since a little after seven. The west side had its lights, which seemed unfair to both. A limb had come down across a line somewhere behind the row, and the wind had not finished with the rest of the tree. Wes went down Seventh with the house’s big flashlight in one hand and Teo’s thermos under his arm. He stepped over half a maple at the corner of Woodlawn. The leaves on it were still yellow and still wet." },
    { t: 'p', text: "Ernie Pyle was running on its generator. He could hear it from the walk, a diesel mutter around the back. Inside, every third light in the stairwell was on and the rest were not. In the basement the newsroom had three screens going out of thirty. There was a work lamp clipped to a filing cabinet, and the scanner was talking to itself about a tree on Atwater. Somebody had propped the door with a bundle of yesterday’s paper." },
    { t: 'p', text: "Caroline was at one of the three screens. She had on the gray sweater that she had worn yesterday, and a pencil through her hair, and her coat over the back of the chair as though she might still need it. She was typing. She did not look up for a full minute. He stood in the door with the flashlight pointed at the floor and let her finish the paragraph, because he knew what it cost her to be stopped in the middle of one." },
    { t: 'p', text: "Then she looked up." },
    { t: 'p', text: "“Kincaid,” she said. “The power is out on your side of the street. I have it in the fourth paragraph.”" },
    { t: 'choice', id: 's6e10c4_storm', style: 'dialogue', prompt: "Three screens, one lamp, and her. You walked eight blocks through it.", options: [
      { tag: 'Truth', text: "“I walked over because the lights were out and I knew which basement you’d be in.”",
        fx: { flag: { s6StormSaid: 'here' }, log: "Tue Oct 26, the IDS basement. The power was out. I told her I knew which basement she'd be in." },
        blocks: [
          { t: 'p', text: "“I walked over because the lights were out,” he said, “and I knew which basement you’d be in.”" },
          { t: 'p', text: "She took that in. She did not make it smaller, and she did not say anything clever to it." },
          { t: 'p', text: "“It was not a difficult deduction,” she said. “I am glad that you made it.” She held out her hand for the thermos." }
        ] },
      { tag: 'Deflect', text: "“File it. I’ll hold the light.”",
        fx: { flag: { s6StormSaid: 'work' }, log: "Tue Oct 26, the IDS basement. The power was out. I told her to file it and I'd hold the light." },
        blocks: [
          { t: 'p', text: "“File it,” he said. “I’ll hold the light.”" },
          { t: 'p', text: "“You have brought your own. That is more than the university has done.” She looked at the flashlight, and then at him, a second longer than the flashlight had needed. She held out her hand for the thermos." }
        ] },
      { tag: 'Say nothing', text: "Say nothing. Hold the flashlight where she needs it.",
        fx: { flag: { s6StormSaid: 'quiet' }, log: "Tue Oct 26, the IDS basement. The power was out. I didn't say anything. I held the flashlight where she needed it." },
        blocks: [
          { t: 'p', text: "He did not say anything. He came around the desk and put the beam on the notebook beside her keyboard, where her own handwriting was going gray in the light of the screen." },
          { t: 'p', text: "She looked at the lit page, and then up at him. “Yes,” she said. “There. Thank you.” She held out her other hand for the thermos without having been told what it was." }
        ] }
    ] },
    { t: 'p', text: "It was the house’s coffee, which was not good, and it was hot. She drank it from the cap and did not review it." },
    { t: 'p', text: "He was useful for twenty minutes. A photographer named Tobin had come in soaked to the knee with a card full of trees, and the card reader was plugged into a machine that had no light near it. Wes held the beam on the slot. Pohl, across the room, wanted to know from anybody at all whether Hawthorne had an *e* on the end. Caroline said that it did, without turning around. She read a caption off Tobin’s screen and stopped at the fourth word." },
    { t: 'p', text: "“That is not a branch,” she said. “A branch is what a child climbs out on. That went through the roof of a Buick. It is a limb.”" },
    { t: 'p', text: "Tobin changed it to *limb*." },
    { t: 'p', text: "The story was the cover: what was down, and where, street by street, and who had been told to expect what by morning. She had no numbers that she trusted, so she had not used any. She had the streets. Pohl wanted it by eleven. Caroline filed it at twenty to ten, and Gretchen Pohl said “Whitlock” in the tone that she used in place of thanks." },
    { t: 'p', text: "“They will send a proof down when they have one,” Caroline said to him. She took the pencil out of her hair and put it back in the same place. “That is an hour. Come and see where we keep the past.”" },
    { t: 'p', text: "The back hall ran behind the newsroom to the stairs. It had one bulb, on the generator’s circuit by somebody’s mercy, and along the whole of one wall the bound volumes stood in their red cloth, every year of the paper, with the months stamped on the spines in gold. She stopped by the Octobers. She leaned her shoulder against 1968." },
    { t: 'p', text: "He had come eight blocks to say three things. He had told her in a parked car on Thursday that he would tell her the true ones. He said them in order." },
    { t: 'p', text: "“There’s a story going around Read. Ruth Ann told me after Wells today. It says I cheated on my girlfriend with a girl from Collins.” He kept his voice level. “The girlfriend in the story is a Kappa Rho in pearls.”" },
    { t: 'p', text: "Caroline did not move her shoulder off the wall." },
    { t: 'p', text: "“I told you on Friday that she had concluded it,” she said. “I did not anticipate distribution.”" },
    { t: 'set', fx: { flag: { s6CarolineKnowsRumor: true } } },
    { t: 'p', text: "“That’s one. Two is that it started with a sentence I sent.” He made himself go on at the same speed. “You said on Friday I might send her one. I did. From the Union steps, that same morning, after you’d gone. I didn’t tell you. Her roommate got hold of it, and the roommate decided it was a confession.”" },
    { t: 'p', text: "“Read it to me.”" },
    { t: 'p', text: "He got the phone out. The screen was very bright in that hall. He found the thread, which had one message in it, and read it as he had written it, capital and comma and all." },
    { t: 'p', text: "“*Hey, I owe you an apology and a conversation if you’re ever interested in either.*”" },
    { t: 'p', text: "The generator ran. Down the hall the scanner said something and nobody answered it. Caroline was quiet for long enough that he put the phone away to have something to do." },
    { t: 'p', text: "“That is a good sentence,” she said at last. “You put a comma in it.”" },
    { t: 'p', text: "“It’s the only one I’ve used all year.”" },
    { t: 'p', text: "“I know. I have your other correspondence.” She did not smile at it. She looked at him directly, and her voice came down to the pitch that she kept for things that she did not intend to say twice. “It is not the sentence’s fault what was done with it. I recommended it. I told you that it cost less than the other kind. I was wrong about the price, and you paid it, and I should like that entered under my name as well as yours.”" },
    { t: 'p', text: "He had come ready to be told that he should have known better. He stood there with nothing to push against." },
    { t: 'p', text: "“Okay,” he said. It came out rougher than he liked." },
    { t: 'p', text: "“She has not answered it.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“No. I should not have either.” She said it without unkindness to anyone. “Do not tell me her name. I have a tan coat and a binder, and I have been trying to keep the inventory there.”" },
    { t: 'set', fx: { flag: { s6ToldCarolineText: true } } },
    { t: 'p', text: "“Three,” he said. “I told Piper tonight. I went straight from Wells. All of it. The Friday, the text, the coffee. I told her the coffee was with you. By name.”" },
    { t: 'p', text: "There was one beat. He counted it." },
    { t: 'p', text: "“Good,” Caroline said. Then: “What did she say?”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“She says that a great deal.”" },
    { t: 'p', text: "“She means it a great deal.”" },
    { t: 'p', text: "“I believe that she does.” She turned her head and read the spine beside her, *OCT 1968*, as if it had been put there for the purpose. Her hand had come up and was flat against the red cloth." },
    { t: 'p', text: "“I find that I do not mind what the row will say about me and a girl from Collins,” she said. “I have been said about before. I have a good coat for it.” She took the hand down. “I find that I mind that she is somewhere tonight, in a room on the far side of this weather, and her own Friday is in a story that she did not agree to be in. She told one person. I am nearly certain that she told one person.” She looked back at him. “You have seen me be cool about a great many things, and I am not always able to judge how it looks from outside. I should like you to know that I can tell the difference.”" },
    { t: 'p', text: "“I know you can,” he said." },
    { t: 'p', text: "She nodded once. Nothing was solved by it. A girl in Collins was having the night that she was having, and the two of them were in a hall under one bulb, and both of those went on being so." },
    { t: 'p', text: "“It will be on the row by Thursday,” Caroline said, in her arithmetic voice. “Read to the Union is a day. The Union to North Jordan is a day and a half, if somebody has a little sister in Collins, and somebody always has. Half the row will be delighted.” She did not say which half." },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "He knew the hour by the wrist before he looked. He unbuckled the Hamilton. The bulb over them was the color of weak tea, and he tilted the watch to find the crown." },
    { t: 'p', text: "She took the flashlight out of his jacket pocket. She did not ask. She switched it on and held it on his hands, steady, a little to the left so that his own knuckles would not shadow the dial. He wound it the twenty turns. Neither of them spoke. She had watched him do it on a stair in the dark, and in a parked car, and in a library with the door open. She had never before been the one who held anything." },
    { t: 'p', text: "He buckled it. She kept the light where it was for a second more, on the back of his right hand." },
    { t: 'p', text: "The generator coughed. It was one deep hitch, around the back of the building, like a man clearing his throat in church. The bulb went brown and then went out. Down the hall somebody said “no, no, no” to a screen. Caroline clicked off the flashlight." },
    { t: 'p', text: "It was his, the first one. He found her in the dark by the sound of her breath and kissed her, and she was already most of the way there. Her back went against the bound Octobers, and a volume shifted on the shelf behind her shoulder and held. His hands were on the gray sweater at her waist, over it, and they stayed over it. She tasted of the house’s bad coffee." },
    { t: 'p', text: "The bulb came back. They stood apart by the width of a breath and looked at each other in the weak light like two people caught by a camera." },
    { t: 'p', text: "The second was hers. Her hand closed on his collar and she brought him down to it, slowly, with her eyes open until the last. It went on a good deal longer than the first. Her other hand lay flat on his chest, over the sweater, over his shirt, with nothing under anything. He had told one woman the truth at six o’clock, on a fire escape, and he was here at ten, and both of those were him." },
    { t: 'p', text: "She let go of the collar first. She smoothed it down with two fingers, which she did not need to do." },
    { t: 'set', fx: { flag: { s6StormKiss: true } } },
    { t: 'p', text: "“This,” Caroline said, a little out of breath and entirely composed, “is the weather’s fault.”" },
    { t: 'p', text: "He did not argue with the weather. He had seen what it had done to a Buick." },
    { t: 'p', text: "They stood in that hall a while longer, not touching, with their backs against forty years of October. She told him about a man on Hawthorne who had refused to be quoted about his own garage. He told her that Lincoln had moved next week’s session to the morning. The wind went on outside like something being dragged." },
    { t: 'p', text: "At a quarter past eleven Pohl’s voice came down the hall. “Whitlock. Proof.”" },
    { t: 'p', text: "“That is mine,” Caroline said. She handed him the flashlight, handle first. “Walk in the middle of the street, Kincaid. The trees are not finished.” She went back up the hall toward the three screens, and she took the pencil out of her hair as she went." },
    { t: 'p', text: "He walked home down the middle of Seventh. There were limbs in the road the whole way, and the dark side of Jordan was still dark. He kept the beam on the pavement. He could still feel where the collar had been pulled." }
  ],
  next: 'the_vote'
});
