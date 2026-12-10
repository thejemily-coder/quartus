// S4E08 cold_open — "Go Home, Wes" — TIER-1 (Group B; Kelsey aftermath; SHE NEVER APPEARS).
// Third Street, the A-D-Tau front walk. Sun Apr 11, 2010, ~1:50–2:15 PM. Wes POV.
// He goes anyway, three hours after "Okay. Not today." (canon; owned in one line, no excuse). The porch fills: Tori at the top step,
// Bree (arms crossed; no "Hi, Wes."), Callie (has been crying), Jordyn (phone low), Shayna, Ardis, a French-braid senior.
// Piper plant: ONE clause, unnamed, far curb (white-blond pixie growing out; jacket too big).
// m1 s4e8m1_porch (to the porch, BEFORE Lindsay speaks; nobody answers any of the three).
// Lindsay: "Go home, Wes." He stays a breath; starts to turn; THE VERDICT (DECISIONS Q1), her voice, ten points in order:
// minority / not cheated, not lied (outvoted) / not a good guy / "I was wrong about that." / chose again and again, not Kelsey /
// "They don't. But I believe you when you say you love her." / shitty way to love someone / kind, considerate, not his priority at
// every available opportunity / almost worse; scumbags; "We always have." / told unequivocally you matter less by the person you
// think the world of (unfinished) / "Goodbye, Wes." She goes in; the porch after her, Bree last; the screen door does not slam.
// Q1b: WES SAYS NOTHING after it. The street watches (two Zetas on a balcony; a Kappa Rho car slowing). wes.exposure +1 (clamped).
// NOT here: Kelsey at all; Lindsay driving/sending Kelsey; the PT letters; the word "slut"; any either-or about E7.
// Flags: wentAnyway, porchVerdict.
PART('cold_open', {
  title: "Go Home, Wes",
  location: "Third Street · the Alpha Delta Tau front walk",
  time: 'Sun Apr 11, 2010 · 1:52 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At eight minutes to two on Sunday afternoon, Wes Kincaid was on Third Street." },
    { t: 'p', text: "He had said *Okay. Not today.* that morning, in his own room, to the one person who had asked him not to go. He had meant it. He had gone on meaning it for about three hours. Then he had put on a clean shirt and tied his shoes and walked the whole length of the campus in the sun, and he was here. He had no better account of it than that." },
    { t: 'set', fx: { flag: { wentAnyway: true } } },
    { t: 'p', text: "It was warm and dry, the kind of April Sunday the university put on its brochures. Moms’ Weekend was letting out. All down the row there were sedans and minivans at the curb with their trunks up, and daughters leaning into passenger windows to be kissed, and mothers pulling away slowly with one hand out of the glass. The lawns were full of what a weekend leaves: a folding table on its side, a strip of crepe paper let go at one end." },
    { t: 'p', text: "The Alpha Delta Tau house stood back from the street behind a long straight walk. It had a deep porch with white rails, and sky blue and yellow in the flower boxes. When he turned in at the foot of the walk there were two girls on that porch. By the time he was halfway up it there were nine." },
    { t: 'p', text: "They came out through the screen door one and two at a time. Nobody hurried. Tori Halvorsen took the top step and stood in the middle of it with her arms at her sides, tall, with all that dark hair, and it was no longer a step; it was a door, and it was shut. Bree Novak was at the rail to her left with her arms crossed. On Friday night, by a punch bowl, Bree had said *Hi, Wes,* with a face on it. She did not say it now. Callie Duvall had been crying, and not the way Callie usually cried; her face was blotched and she was not enjoying it. Jordyn had her phone open, held low against her leg. Shayna stood at the back, six feet of her, with her glasses on. Next to her was the quiet one, Ardis, who had danced on Friday, and a senior with a French braid whom he did not know, who was looking at him with open and impersonal interest, as you would look at a car that had been in the paper." },
    { t: 'p', text: "He stopped a few yards short of the steps. He had not decided to stop there. It was simply as far as the walk went, for him." },
    { t: 'p', text: "Behind him the street had noticed. A mother at the next house had paused with a cooler in her arms. Two boys on bicycles had put a foot down. On the far curb a few people had slowed to watch and then quit pretending to walk, among them a girl with white-blond hair growing out of a pixie cut, in a jacket too big for her." },
    { t: 'p', text: "Nine girls looked at him from a porch. He knew what he had come to say to one person, and that person was not on the porch, and he opened his mouth anyway." },
    { t: 'choice', id: 's4e8m1_porch', style: 'dialogue', prompt: "*The porch waited.*", options: [
      { tag: 'Ask', text: "“I just want to talk to her.”",
        fx: { log: "Sun Apr 11, the A-D-Tau walk. I told the porch I just wanted to talk to her. Nobody answered." },
        blocks: [
          { t: 'p', text: "“I just want to talk to her,” he said." },
          { t: 'p', text: "It came out reasonable. He had a reasonable voice; he had been told so. It went up the walk and onto the porch and nobody picked it up. Tori did not move. Bree looked at him steadily over her crossed arms, with a setter’s eyes, the look she gave a ball that was going out and was not hers to save. Callie made a small wet sound and turned her face into Shayna’s shoulder." },
          { t: 'p', text: "Nobody said *she doesn’t want to talk to you.* They did not need to. There were nine of them standing there instead." }
        ] },
      { tag: 'Ask', text: "“Is she okay?”",
        fx: { log: "Sun Apr 11, the A-D-Tau walk. I asked the porch if she was okay. Nobody answered." },
        blocks: [
          { t: 'p', text: "“Is she okay?” he said." },
          { t: 'p', text: "He heard it as it crossed the grass. It was the question a person asks about an accident he has come upon, and he had not come upon this one. Tori’s chin lifted a quarter of an inch. Bree’s mouth opened and shut again; she had evidently been told not to, or had told herself. Callie made a small wet sound and turned her face into Shayna’s shoulder." },
          { t: 'p', text: "Nobody answered him. He supposed that it was an answer." }
        ] },
      { tag: 'Silence', text: "Stand there.",
        fx: { log: "Sun Apr 11, the A-D-Tau walk. I stood in front of the porch and didn't say anything." },
        blocks: [
          { t: 'p', text: "He shut it again." },
          { t: 'p', text: "There was not a sentence he owned that would go up three steps past Tori Halvorsen. So he stood on the walk in a clean shirt with his hands open at his sides, and let them look. Bree looked. Jordyn’s thumb moved once on the phone against her leg. Callie made a small wet sound and turned her face into Shayna’s shoulder." },
          { t: 'p', text: "It went on long enough that a car on Third Street slowed down, went by, and then picked up speed again." }
        ] }
    ] },
    { t: 'p', text: "The screen door opened again." },
    { t: 'p', text: "The porch parted for it without looking round. Lindsay Arnett came through the gap and past Tori and down the three steps to the walk." },
    { t: 'p', text: "She was in a gray T-shirt and the jeans from yesterday, and her hair was tied up in a knot with a pencil through it, and she had not slept. He could see that from where he stood. She had her car keys in one hand. She had the family chin and Kelsey’s ears, and she was taller than her sister. She had cut his hair in her kitchen with her face six inches from his, and danced with him on Friday. This morning, through a windshield, she had given him one flat look with nothing in it but anger. He had been carrying that look around since nine. He had thought it was the worst she had." },
    { t: 'p', text: "It was not anger now. She only looked tired, and very clear." },
    { t: 'p', text: "She did not come all the way down. She stopped on the walk with ten feet of concrete between them, as you stop when you have a thing to hand over and do not intend to stay." },
    { t: 'p', text: "“Go home, Wes.”" },
    { t: 'p', text: "It was not unkind. She said it the way you would tell somebody the office was closed." },
    { t: 'p', text: "He stayed where he was. He did not have anything to say to it; he only could not make his feet do it yet. He stood for the length of one breath, in and out, with the sun on the back of his neck and the porch above her like a jury that had been let out early. Then he found that he could. He began to turn." },
    { t: 'p', text: "“I’m in the minority up there.”" },
    { t: 'p', text: "She said it to his shoulder. He turned back." },
    { t: 'p', text: "“You should know that. It’s me, and then it’s everybody.” She did not raise her voice. Lindsay never did; she had three brothers and had found out early that it was the quiet one they listened for. “I don’t think you cheated on her. I’ve been over it since last night, I’ve been over it like a *chart,* and I don’t. And I don’t think you lied to her, either. She does. She’s got a sentence of yours and she’s decided what it was. I think you meant it when you said it. I’m outvoted.”" },
    { t: 'p', text: "She moved the keys from one hand to the other." },
    { t: 'p', text: "“That doesn’t make you a good guy.”" },
    { t: 'p', text: "A pause. It cost her something, and she paid it standing up." },
    { t: 'p', text: "“I said you were one. I said it to people who were counting on me to know. I was wrong about that.”" },
    { t: 'p', text: "Behind her, on the porch, Bree looked down at the boards." },
    { t: 'p', text: "“Because you chose, Wes. It wasn’t one time. You got to choose, and then you got to choose again, and it kept coming back around to you like a bill, and you kept on choosing. Every time. And it wasn’t Kelsey.” She said her sister’s name plainly, the whole of it, with none of the house’s shortenings." },
    { t: 'p', text: "He stood there and took it. There was nowhere to put it down." },
    { t: 'p', text: "She tipped her head back, an inch, at the nine girls behind her. “They don’t. But I believe you when you say you love her. I do. I think it’s true. I think you’d say it to me right now and it’d still be true.”" },
    { t: 'p', text: "He would have. She saw that he would have, and went on before he could." },
    { t: 'p', text: "“And it is such a *shitty* way to love somebody.”" },
    { t: 'p', text: "It was the only word in it she leaned on. Somewhere behind him a car door shut." },
    { t: 'p', text: "“You’re so kind. You’re so *considerate.* You say ma’am to my mother and you mean it. You remember what people tell you. And then every chance there was, every single one that came available, you made it completely clear to her that she wasn’t the priority. Politely. In a nice shirt.” She looked at the shirt. “You never even had to say it. You’d just go.”" },
    { t: 'p', text: "“It’s almost worse. You know that? Girls can deal with scumbags. We always have. That’s a clean break. You ice it, you tell it at a wedding in ten years, everybody laughs.” She shook her head, once, slowly. She was going to be a physical therapist. She had the voice for it already, the one that tells you how long it will be before you can put weight on a thing. “This doesn’t set like that. To get told, flat out, no room in it anywhere, that you matter less. And to get told it by the person you think the *world* of—”" },
    { t: 'p', text: "She stopped. She looked past him, at the street, at a minivan pulling away from the curb with a hand waving out of it. Her jaw worked once. She did not finish the sentence. She left it where it was, on the walk between them, and he understood that it was his to finish, and that he would be at it for some time." },
    { t: 'p', text: "“Goodbye, Wes.”" },
    { t: 'p', text: "She turned and went up the three steps. Tori moved aside for her and then followed her in. Shayna took Callie by the shoulders and steered her through the door. Ardis went, and the senior with the French braid, and Jordyn, closing the phone. Bree was last. She stood at the rail a second longer with her arms still crossed, and looked at him, and he could not have said what the look was; then she went in too, and caught the screen door behind her with two fingers, and let it shut. It did not slam." },
    { t: 'p', text: "The porch was empty. There was a porch swing on it, and a flower box, and a doormat." },
    { t: 'set', fx: { flag: { porchVerdict: true } } },
    { t: 'p', text: "He did not say anything. There was nobody to say it to, and there was nothing to say. She had not left a single clause open. Every word of it had been fair. He had stood in the sun and listened for the place where she was wrong, as he would have listened for it in a seminar, and it was not there." },
    { t: 'p', text: "He turned round and went back down the walk." },
    { t: 'p', text: "The street watched him do it. The mother with the cooler was still holding the cooler. The boys on the bicycles had not gone anywhere. On a second-floor balcony across the street two Zetas were leaning on the rail with red cups, and one of them said something to the other without taking his eyes off the sidewalk. A white Jetta with Kappa Rho’s letters in the back window came up Third at the speed of a parade float, with four faces turned in it, and went by, and its brake lights came on at the corner and stayed on." },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 25", then: [
      { t: 'set', fx: { stat: { 'wes.exposure': 1 } } }
    ] },
    { t: 'p', text: "He turned left at the foot of the walk. He kept his hands out of his pockets, because putting them in would have been a way of saying something. He walked at an ordinary pace up Third Street toward Jordan, past the minivans and the mothers and the crepe paper, and the row turned its head and followed him the whole way: a tall boy in a clean shirt, from the back, getting smaller." },
    { t: 'p', text: "Nobody called anything after him. There was no music from any of the houses. It was a Sunday." }
  ],
  next: 'agrees'
});
