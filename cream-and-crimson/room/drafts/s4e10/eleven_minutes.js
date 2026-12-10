// S4E10 eleven_minutes — "Eleven Minutes" — TIER-1 (Wes/Caroline). Dunn Meadow, Wed Apr 21, 3:20–4:10 PM. Wes, Caroline, Ruth Ann.
// Race week on the grass ("Airplanes," title only). Caroline at her warmest, in public: the correction read aloud, half his sandwich,
// does not move away for a passing Zeta. Mid-sentence she is asleep on his shoulder (touch #12; the second time; the first cost him a
// girlfriend by morning). Eleven minutes by the watch. c10 s4e10c10_nap (don't look | look once: Ruth Ann sees him look). AFTERMATH
// thought (this scene only): "You just get to watch." He builds a case; does not believe it all the way. Ruth Ann: "She does not do
// that at home." / "Sleep." Wakes: "What did I miss." Warm "Kincaid". 4:08, her watch; the Range Rover at half past.
// NEVER: "Wes"; a photograph; Reid on the grass; "backup" aloud; Ruth Ann's question; the Gulf; Wes reading Ruth Ann as a prospect.
// Flags: dunnNap ('still'|'looked'). Stats: caroline.bond +1 (cap 30).
PART('eleven_minutes', {
  title: "Eleven Minutes",
  location: "Dunn Meadow",
  time: 'Wed Apr 21, 2010 · 3:20 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "By Wednesday the meadow had turned into race week. Somebody had strung a slackline between two sycamores by the creek, and a line of people were waiting to fall off it. A speaker on a blanket was playing “Tik Tok” for the third time since he had sat down. Up by the sidewalk two riders in a house’s kit had set their bikes on rollers and were pedaling hard and going nowhere, for an audience of about thirty." },
    { t: 'p', text: "Caroline sat on her camel coat, which she had spread on the grass lining side up. She had five newspapers squared in a stack by her knee and a sixth open across her lap. Ruth Ann sat cross-legged a yard off with her skirt tucked under her and the pharmacology text open on it, and a pencil behind her ear. Wes had the binder. It was open to section four. It had been open to section four for half an hour." },
    { t: 'p', text: "“Kincaid. Listen to this. It is the best thing in any of the five.” Caroline folded the paper back on itself and held it up to read, with her chin lifted, like somebody about to sing. “‘A recipe on Sunday’s food page omitted the flour. The cake requires two cups. The paper regrets the result.’”" },
    { t: 'p', text: "“The *result,*” Wes said." },
    { t: 'p', text: "“Somewhere in this state there is a woman who followed that recipe to the letter and took it to church.” She was glowing. “They did not regret the error. They regretted the *result.* Someone on that desk has seen a photograph.”" },
    { t: 'p', text: "“What did she make?” Ruth Ann said, without looking up. “Without the flour.”" },
    { t: 'p', text: "“The paper doesn’t say.”" },
    { t: 'p', text: "“It would be a custard. A poor one.” She turned a page. “I would still have eaten it. A person went to trouble.”" },
    { t: 'p', text: "Caroline laughed. It was the real one, out loud, with her head back, on a lawn with five hundred people on it. He could count the times she had laughed like that in public, and most of them were this week." },
    { t: 'p', text: "She was sitting very near him. It was nearer than the Commons and much nearer than a porch. Her knee was four inches from his, and she had put her tea down on his side of the newspapers. The two houses had ordered them to be seen. This was something else, and she seemed entirely at ease with it. She reached across him and took the half of his sandwich that he had not eaten, off its paper, and ate it. She did not ask. She read the business page while she did it." },
    { t: 'p', text: "“That was mine,” he said." },
    { t: 'p', text: "“It had been yours for forty minutes and you had done nothing with it. The desk has a rule about abandoned copy.”" },
    { t: 'p', text: "A Zeta in a visor came along the path with a cooler on his shoulder. He looked at the three of them and lifted two fingers off the cooler. “Brother K.”" },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "The Zeta went on by. Caroline had not moved an inch. A month ago she would have found a reason to lean toward her newspapers. Her knee stayed where it was. She licked mustard off her thumb and turned to the editorial page." },
    { t: 'p', text: "She was tired, though. He had been seeing it since Monday. For a week she had been in chapter until eleven most nights, and then on the telephone with him until one. Today it had gone a faint gray-violet under her eyes. She had held the tea in both hands for a long time before she drank it." },
    { t: 'p', text: "“Now,” she said. “This one is merely stupid, but I want a witness. Page one, above the fold. ‘Council Mulls—’”" },
    { t: 'p', text: "She stopped." },
    { t: 'p', text: "He waited for the rest of the headline. It did not come. The paper sank an inch in her hands, and then another. Then her head came down, slowly, as if it had been set there, and rested on his right shoulder." },
    { t: 'p', text: "She was asleep." },
    { t: 'p', text: "He did not move. He did not breathe for a moment, and then he did it carefully, from low down, so that the shoulder would stay still. Her hair was against his jaw. It smelled of the same shampoo as it had at ten to one on the morning of the eleventh, when she had done this for the first time, in his room. That time had cost him a girlfriend by morning." },
    { t: 'p', text: "Ruth Ann had looked up. She looked at Caroline’s head and at where it was. Then she reached over, lifted the newspaper out of Caroline’s slack hands, and folded it. She laid it on the stack and squared it. She went back to her book." },
    { t: 'p', text: "His watch was on the left wrist, which was the one she was not on. He had not meant to time it. It said 3:41." },
    { t: 'choice', id: 's4e10c10_nap', style: 'action', prompt: "*Her head on his shoulder, on a lawn, at twenty to four in the afternoon.*", options: [
      { tag: 'Still', text: "Don’t look.",
        fx: { flag: { dunnNap: 'still' }, log: "Wed Apr 21, Dunn Meadow. She fell asleep on my shoulder in the middle of a headline. I didn't look at her once." },
        blocks: [
          { t: 'p', text: "He looked at the riders on the rollers." },
          { t: 'p', text: "He looked at them for eleven minutes. One was taller and rode with his elbows out. The other kept spitting to the left. The drums under their wheels made a steady whine that rose when they stood on the pedals. By the end he had learned nothing at all about cycling. He could not have picked either rider out of a lineup." },
          { t: 'p', text: "He knew exactly what was on his shoulder. He knew its weight, and where her breath landed on his collar, and that her hand had slid off her lap and lay open on the coat with the fingers curled. He knew all of that without turning his head. Not looking was the one decent thing he had to offer, and he kept at it." }
        ] },
      { tag: 'Look', text: "Look once.",
        fx: { flag: { dunnNap: 'looked' }, log: "Wed Apr 21, Dunn Meadow. She fell asleep on my shoulder in the middle of a headline. I looked once. Ruth Ann saw me." },
        blocks: [
          { t: 'p', text: "He looked once." },
          { t: 'p', text: "He turned his head a quarter inch and looked down. Her mouth was a little open. There was a dent beside her nose where the glasses sat on other days. There was a pencil mark too, a short gray line on the cheekbone, where she had pushed her hair back with the pencil in her hand. Her eyelashes were darker at the roots than at the ends. He had never been able to look at her for this long without her looking back." },
          { t: 'p', text: "It was three seconds, or four. He looked away, toward the path." },
          { t: 'p', text: "Ruth Ann was watching him. She had the pencil in her hand and her finger on a line of the page, and she had seen him look, all of it. Her face did not do anything. She let her eyes go back to the book and found her place. Then she underlined something, quite steadily." },
          { t: 'p', text: "He looked at the riders on the rollers for the rest of the eleven minutes, and learned nothing about cycling." }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "*You just get to watch.*" },
    { t: 'p', text: "It came into his head in Kelsey’s voice, from two days back, level and seated. He was trying very hard not to watch. He sat on the grass and argued with her. He built it the way he would build a proof." },
    { t: 'p', text: "A backup was somebody you kept for later. That was the meaning of the word. You kept him at a distance where he would stay warm, and you looked in from time to time. Nobody had ever been less kept for later than this. She had telephoned nearly every night for a week to ask what he had eaten. She had stood under a streetlight on Monday and come apart at the idea. She was asleep on him in front of the whole meadow, when her house would have preferred her awake. None of that was how a person treated a spare." },
    { t: 'p', text: "It was a good case. He went over it and could not find the hole." },
    { t: 'p', text: "There was one part it did not cover. She was asleep on his shoulder in a meadow, and in forty minutes she would wake up and go home to somebody else. The case had nothing to say about that. He let the case stand anyway. He did not believe it all the way." },
    { t: 'p', text: "“She does not do that at home,” Ruth Ann said. She said it low, and to the pharmacology." },
    { t: 'p', text: "“Do what?”" },
    { t: 'p', text: "“Sleep.”" },
    { t: 'p', text: "A page turned. That was all she was going to say about it. The speaker on the blanket started the song a fourth time, and somebody threw a shoe at it." },
    { t: 'p', text: "At 3:52 Caroline woke. There was no start in it and no confusion. Her eyes opened as if she had only blinked, and she sat up straight. She did not apologize, and she did not explain. She touched the back of her hair once, where it had been against him. Then she looked for the newspaper and found it folded on the stack. She looked at Ruth Ann, who went on reading. She squared the stack again, though it was already square." },
    { t: 'p', text: "“What did I miss,” she said." },
    { t: 'p', text: "“Lambda Nu is going to finish. Lincoln ran the numbers.”" },
    { t: 'p', text: "“How dispiriting for everyone.” She picked up her tea and found it cold, and drank it regardless. Her voice was lower than usual, and unguarded, and she did not seem to know it. “You have a crease in your shirt, Kincaid. There, at the shoulder. I can’t think how it got there.”" },
    { t: 'p', text: "“Me neither.”" },
    { t: 'p', text: "“Then we’re agreed.” One corner of her mouth went, and she let it." },
    { t: 'p', text: "She read him two more corrections. Neither was as good as the cake. She said so, and she said that a desk should not be judged by its best day. Ruth Ann asked what *mulls* meant, and was told. She said that her bishop mulled, and that it took him until October." },
    { t: 'p', text: "At 4:08 Caroline looked at her watch. It was a small look, down and up. The Range Rover was due in the circle at the Union at half past. She began to put the newspapers into her bag in the order she had read them. Neither of the other two said anything about it. Wes turned to section five of the binder, and read the first line of it four times." },
    { t: 'card', kind: 'location', text: "Jordan Avenue · 10:45 PM" },
    { t: 'p', text: "That night a house near Eighth had put a bicycle on its roof. Nobody on Jordan knew how. It stood up by the chimney with a work light on it, and the lawn below was full of people looking up at it and arguing about the method, and there was a keg on the porch, and a boy on a ladder whom a girl kept telling he was not going to be allowed to try." },
    { t: 'p', text: "Caroline and Ruth Ann had come to the porch at ten, Caroline from wherever the Range Rover had taken her, with her color back. They stopped on the curb to look up at the roof, the three of them, because everybody did." },
    { t: 'p', text: "“Pledges,” Caroline said. “Pledges are the pulley of the Greek system.”" },
    { t: 'p', text: "“I was a pledge.”" },
    { t: 'p', text: "“You would have carried it up yourself,” she said to the roof, “and come down, and said it was nothing.”" },
    { t: 'p', text: "“It’d be something. It’s a bike on a roof.”" },
    { t: 'p', text: "“It would be something, and you would say it was nothing, and I should have to correct it in print.” She looked at him then, sideways, for longer than the joke needed. “Don’t. I have enough to do.”" },
    { t: 'p', text: "Ruth Ann had been watching the ladder. “He will break his wrist,” she said. “The left one. He is holding on with the right.” Then, more quietly, to Wes in particular: “You would hold the ladder. You would not climb it.”" },
    { t: 'p', text: "“Probably.”" },
    { t: 'p', text: "“Yes,” Ruth Ann said, as though she had expected nothing else, and they walked on, and he left them both at the side door of Read." }
  ],
  next: 'anything'
});
