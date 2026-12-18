// S6E08 first — "First" — TIER-1 (sc 13; Group B; target ~2,000). DECISIONS S6E08-5 (noon, the fire escape) as amended by B6 / REV-5.
// Sun Oct 17, 2010, noon – 12:45 PM. Sigma Theta Rho, the fire escape outside the second-floor back.
// Piper says yes. Bible §4.5 lines, once each, hers: "You said it straight. I'm saying it straight." / "And in second place, Piper Stroud,
// running clean, no fuel issues." / "You heard it from me. First." She has the terms; she is nobody's victim; five rules, no sixth.
// He asks her twice (Tack's note; unattributed: "A guy with a truck."). REV-5: she asks for ONE DAY where only two people know; he AGREES
// AND KEEPS IT (nobody hears it from him while it is Sunday, including the one person owed it first; he goes to her after midnight).
// The Oct 23 ask (bible §7.9: her father's shop, Speedway, morning): "I'm there." The narration does NOT flag the collision.
// c11 s6e08c11_yes (yes | cup | terms) -> s6YesReply. Fixed: s6PiperYes true; s6PiperGirlfriend true; piper.closer +1 (< 20).
// Carried: s6Warning plain; s6NotThinking copy ("You said copy."); s6ToldTeach / s6RoomTrue major ("Have you entered the car yet?").
// KNOWLEDGE FIXES vs the sheet: (1) her room is the second-floor back (ledger), so the landing is the one outside her window, not "the third";
//   (2) she refers to her own Oct 3 line ("a yes with its shoes off") as her own; (3) "her father" is Mick; Nana Lou scores things.
// Piper knows WHO by sight and says only that she thinks she does; Wes learns that here. She does NOT know it is physical. She is never told Friday.
// NEVER: Caroline's name aloud; any assurance about her; Friday mentioned; a sixth rule; "I love you"; a NASCAR result.
PART('first', {
  title: "First",
  location: "Bloomington · Sigma Theta Rho, the fire escape",
  time: 'Sun Oct 17, 2010 · 12:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had never opened the padlock in daylight." },
    { t: 'p', text: "It was four, one, one, as it had been since August, but at noon he could see the numbers, and the rust on the chain, and a cat asleep on the lid of the dumpster enclosure with one eye on him. The sky over the alley was a hard clean blue. He hung the chain on its hook and went up in a clean shirt that was not a good one." },
    { t: 'p', text: "She had sent the order on Saturday, between station IDs. *noon. the fire escape. bring nothing. don’t dress up.*" },
    { t: 'p', text: "Piper was on the landing outside her window. She had on the gray station hoodie and a pair of thick white socks, and no makeup, and her hair was pushed behind her ears. There were two mugs on the sill. She was standing with her back against the brick and her arms folded. It was a way of standing that she had picked, and she had been up since about eight picking it." },
    { t: 'p', text: "“Charlotte’s on the DVR,” she said, before he had both feet on the grating. “Last night’s race. Downstairs. I haven’t watched it. I’ve been off the internet since eleven p.m. like it’s got a rash. If you know how it came out, you keep that to yourself, or this is over before it starts.”" },
    { t: 'p', text: "“I don’t know how it came out.”" },
    { t: 'p', text: "“Good. Stay that way.” She unfolded her arms and handed him one of the mugs. It was hot. She had made him a coffee before she knew what he would say to anything. She did not keep the other for herself. She left it on the sill and put her hands in the front pocket of the hoodie." },
    { t: 'p', text: "“You said copy,” Piper said. “Wednesday. I’m about to find out if you did.”" },
    { t: 'p', text: "She did not make him wait for it, and she did not do a bit first. He had thought that she might. She looked at him with her chin level, and the scar through her eyebrow was white in the sun." },
    { t: 'p', text: "“You said it straight. I’m saying it straight.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I’ve had sixteen days. I used every one. I know what you told me at my car. You’re in love with somebody and you can’t be with her. It’s been more than a year. It took out the last two. I didn’t lose any of that between then and now, and I’m not standing here hoping it wore off.” She breathed in through her nose. “And I think I know who. I’m not going to say it. Rule two. You’re not going to say it either, and I don’t want you to tell me by making a face. Don’t make a face.”" },
    { t: 'p', text: "He did not make a face. It took some doing. He had not known that she had anyone in mind, and now he stood on a fire escape in the sun and found that she had been carrying it, quietly, for he could not tell how long." },
    { t: 'p', text: "“I’m not confused about the standings,” Piper said. “I looked at the board.”" },
    { t: 'p', text: "Then her voice changed. It went up into her nose and out toward a grandstand that was not there. It was the booth voice, the one that had called a stolen cup in a fountain in April." },
    { t: 'p', text: "“And in second place, Piper Stroud, running clean, no fuel issues.”" },
    { t: 'p', text: "She let it hang over the alley. She was not smiling. It was a joke and it was not one, and she had built it so that he could not tell her which." },
    { t: 'p', text: "He did not tell her that it was not so. She would have heard the lie before he got to the end of it, and she would not have forgiven the manners. She had looked at the board herself and read it right. The only decent thing he could do was stand there and let her have read it." },
    { t: 'p', text: "“I’m saying that once,” she said, in her own voice. “Me. Out loud. So nobody else ever gets to say it to me like it’s news. That’s done now.” She took one hand out of the pocket and pushed it through her hair. “So here’s the ask. I want to be your girlfriend. The actual word. Front door, both houses. For as long as it’s good, and with my eyes open, and they’re open. I’m not asking for a pit crew for life, Lambda. I’m asking for a season. I’d like it to be a good one. That’s all of it. I told you once what a yes looks like with its shoes off. This is the real one. I put socks on so you could tell them apart.”" },
    { t: 'p', text: "He held the mug. Thirty-two hours ago he had come out from under a stone arch on Woodlawn with a number in his phone under the name of a building. That was inside her sixteen days. There was no rule that it broke. Her first rule was that nobody asked. Sixteen days ago, at her car, he had told her the truth. Today she was asking for it again, and he was giving her the true part." },
    { t: 'choice', id: 's6e08c11_yes', style: 'dialogue', prompt: "Piper has said it straight. *“I want to be your girlfriend. The actual word.”*", options: [
      { tag: 'Plain', text: "“Okay. Yes.”",
        fx: { flag: { s6YesReply: 'yes' }, log: "Sun Oct 17, noon. On her fire escape Piper asked to be my girlfriend, eyes open. I said okay, yes." },
        blocks: [
          { t: 'p', text: "“Okay,” Wes said. “Yes.”" },
          { t: 'p', text: "She stared at him." },
          { t: 'p', text: "“That’s it? I *rehearsed.* I had a whole second segment in case you went long.”" },
          { t: 'p', text: "“Yes, Piper.”" },
          { t: 'p', text: "He did not often use her name. She heard it. The color came up under her freckles, and she looked off down the alley at the cat to give it somewhere to go." }
        ] },
      { tag: 'Callback', text: "“You took my cup in April. I’ve been behind ever since.”",
        fx: { flag: { s6YesReply: 'cup' }, log: "Sun Oct 17, noon. On her fire escape Piper asked to be my girlfriend, eyes open. I told her I'd been behind since she took my cup." },
        blocks: [
          { t: 'p', text: "“You took my cup in April,” Wes said. “I’ve been behind ever since.”" },
          { t: 'p', text: "Her mouth went sideways. She had not been ready for him to hand her own fountain back to her." },
          { t: 'p', text: "“You were behind before the cup, Lambda. The cup was a mercy.” She looked at him hard. “Is that a yes? Say it in a way I can log.”" },
          { t: 'p', text: "“It’s a yes.”" },
          { t: 'p', text: "“Logged,” Piper said, and let out all the breath she had." }
        ] },
      { tag: 'Ask', text: "“What does it change? Tell me your version.”",
        fx: { flag: { s6YesReply: 'terms' }, log: "Sun Oct 17, noon. On her fire escape Piper asked to be my girlfriend, eyes open. I asked what it changed, and she told me, and I said yes." },
        blocks: [
          { t: 'p', text: "“What does it change?” Wes said. “Tell me your version.”" },
          { t: 'p', text: "She nodded. She seemed glad to be asked. She had that part ready too." },
          { t: 'p', text: "“Three things. You pick up when I call. Not every time. But you don’t look at it and put it back in your pocket. Two, I walk into your house as me. I’ve been in your house. I ate the pretzels. I was the radio girl. I want to get introduced by a guy who knows what I am to him and says it. Three, you come to things. I’ve got things. I’ll tell you when they are.” She held up the three fingers a second longer and then put them down. “That’s what it changes. The rest we’re already doing.”" },
          { t: 'p', text: "“Okay,” Wes said. “Yes. All three.”" },
          { t: 'p', text: "“*Okay,*” Piper said, in his voice, and then in her own: “Okay.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6PiperYes: true, s6PiperGirlfriend: true } } },
    { t: 'p', text: "She started to come off the wall toward him. He put the mug down on the sill, next to hers." },
    { t: 'p', text: "“Wait,” he said. “I’m going to ask you one more time. Knowing what I told you. Knowing it hasn’t changed, and I’m not telling you it will. Is this what you want.”" },
    { t: 'p', text: "She stopped. She did not answer fast. She looked at him for a while, and he let her look. He saw that she was taking the question seriously. She went through the sixteen days one more time, in front of him. A pan clattered somewhere down in the house." },
    { t: 'p', text: "“Who taught you to do that?” Piper said." },
    { t: 'p', text: "“A guy with a truck.”" },
    { t: 'p', text: "“Huh.” She thought about the guy with the truck. “The second answer’s the same. It’s what I want. But I liked being asked.” Her voice had dropped, about a third. “Nobody does the second one. They get the yes and they run with it.”" },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "She came the rest of the way then. She got up on the toes of her socks on the cold iron and kissed him, in the sun, in an alley with a cat watching. She tasted of coffee. It was a short kiss, and when it was done she kept hold of the front of his shirt." },
    { t: 'p', text: "“You heard it from me,” Piper said. “First.”" },
    { t: 'p', text: "He knew the word. It was his own rule five. He had made it up on a Ferris wheel in August, at the State Fair, and had paid it at her car on the first of October. She had turned it around on purpose, and she wanted him to see her do it." },
    { t: 'p', text: "“Before my house. Before my dad. Before Nana Lou, who’s going to give it a number. Before a status line. The status line is tomorrow, eight a.m., before class. I already wrote it, and it’s short.” She smoothed the place on his shirt where her fist had been. “But not today. Today I want one day where it’s just a thing two people know. No takes. Nobody’s face about it. Your house doesn’t get it, and mine doesn’t, and the guy with the truck doesn’t. One day. Can you do that?”" },
    { t: 'p', text: "“One day,” he said. “Till midnight, or till noon tomorrow?”" },
    { t: 'p', text: "“Listen to him. He wants it in writing.” She was pleased. “Till midnight. I’m not greedy. At midnight it’s Monday, and Monday it’s everybody’s. I just want to have had it first. I’ve never had a thing first. I grew up with a scanner on. Everything that ever happened to me, forty people heard it on the way in.”" },
    { t: 'p', text: "“Till midnight,” Wes said. “Yes.”" },
    { t: 'p', text: "He meant to keep it to the letter. He decided that as he said it. Nobody was going to hear this from him while it was still Sunday. That included one person, on Jordan Avenue, who ought to have it from him before she had it from anybody, and he had known that since about four minutes ago. A day ended at midnight. He would go to her after it did. He stood on the grating and added it up. He had made two promises, and he had found the hour where one ended and the other came due. He had never had to do that sum before. It bothered him that he was quick at it." },
    { t: 'p', text: "“Okay,” Piper said. She had watched him say it, and seemed satisfied with how it had sounded. “Then here’s the first ask. Girlfriend ask, it’s a new category. Saturday. The twenty-third. Speedway, my dad’s shop. I need you there. Morning.”" },
    { t: 'p', text: "“I’m there.”" },
    { t: 'p', text: "He said it at once. She blinked." },
    { t: 'p', text: "“You’re supposed to ask what time. It’s early. He thinks nine is the afternoon.” She was looking at him with her head a little on one side. “You’re also supposed to be scared. It’s a crew chief. He reads people like tire wear. He’s going to look at your hands.”" },
    { t: 'p', text: "“I worked construction all summer.”" },
    { t: 'p', text: "“I know you did. I’m counting on it. Don’t wash them too good.”" },
    { t: 'p', text: "“I’m there,” he said again, and she laughed, and let go of his shirt." },
    { t: 'p', text: "She picked up her own mug at last and leaned on the rail beside him with her shoulder against his arm. Down in the alley the cat got up and turned around and lay down again." },
    { t: 'p', text: "“Have you entered the car yet?” she said." },
    { t: 'p', text: "“February.”" },
    { t: 'p', text: "“Okay.” She did not push on it. She never had. “I’m coming to that too. Whatever there is to come to. If they make you sign something, I want to stand there.”" },
    { t: 'p', text: "He thought that there would be a form and a counter and a woman with a stamp. He thought that Piper Stroud would stand there and call it. He found that he would not mind." },
    { t: 'p', text: "She reached over and took his coffee out of his hand, though she had her own. She drank from it, looking at him over the rim, and handed it back." },
    { t: 'p', text: "“That’s allowed now,” she said. “I checked.” She put one socked foot over the sill. “Come inside. It’s Sunday. I have a whole one.”" }
  ],
  next: 'night_fifteen'
});
