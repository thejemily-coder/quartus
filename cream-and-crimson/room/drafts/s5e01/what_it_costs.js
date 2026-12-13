// S5E01 what_it_costs — "Rule Four" — TIER-1 (Wes/Caroline). THE TALK, part two (bible 4.1 beats 5-7).
// Sat May 15, 5:40-8:55 PM, Tapawingo Park, the John T. Myers pedestrian bridge, the courthouse square in Lafayette and back.
// Heat 3. BEAT 5: mid-bridge, "Caroline." (his S5 #2) and the thing never said: c7 s5e01c7_reid (gentle | plain | rule4; greyed: the
// question, "Rule four."). She told him on the S1E10 porch, unasked, "I'm not happy" (DECISIONS correction); what is new is
// that he names the next one: Reid. She cannot deny the unhappiness and does not take it back; she does not confirm the Reid part; an honest answer exists, it would cost a great deal and not only her;
// "So far I am not able. I should like you to notice that I did not say never."; "That one is not mine alone to spend." Nothing
// sealed. BEAT 6: Ruth Ann told her Saturday morning, between two boxes; she has known all week; she will not ask what it means for
// him; she pays the porch's debt (why she held the door shut: "I was being decent. I have seldom been so miserable in a good cause.").
// He owns #94 (the first word of it; he let her fill the quiet) and that he read it right for thirteen days except the last line (she might stop paying). trust +1.
// BEAT 7: c8 s5e01c8_alone (honest_hurt | quiet | steady) sets s5TalkRegister; every option: it hurts; he will not sit alone; he is
// not moving on; what he said on the step is as true here. TOUCH #15: her hand over his on the rail. "I have not the standing to
// ask, and I find I have not the stomach to hear. Do not tell me names." He promises. jealous +1. He does not ask about Reid.
// NEVER: a kiss, a second touch, a name, a question about Reid, anything sealed, the words from the step, her interior, an ultimatum.
// Her "Wes": 0 in this scene. Flags: s5e1ReidReading, s5TalkRegister, s5NoNames, s5TalkDone.
PART('what_it_costs', {
  title: "Rule Four",
  location: "West Lafayette · the pedestrian bridge over the Wabash",
  time: 'Sat May 15, 2010 · 5:40 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The bridge was for walking on. It had carried a road once, and the cars had been taken off it. It was wide and flat, with iron lamps down both sides and benches that nobody was using. It went over the river to Lafayette, and on the far bank a courthouse dome stood up out of the roofs like something on a cake. They went up onto it side by side. She had the coat over her arm again and the bag on her shoulder. There were two feet of planking between them, and she kept it there as she had kept it on the step." },
    { t: 'p', text: "The river went by underneath, slowly, the color of a paper bag. He looked at it through the rail as they went. He had not answered her. It was still in his chest, where she had put it, and it had not got any lighter for being walked." },
    { t: 'p', text: "There was another thing under it. It had been there a great deal longer than an afternoon." },
    { t: 'p', text: "The first half of it she had said herself. A step in November, one in the morning, a dog asleep between them, and nobody's question: she had owed him one true thing, and she had looked at the street and given it to him unasked. *I’m not happy. That’s the whole item. Please don’t ask me the next one.* He had said he wouldn’t. He hadn’t. It had not been asked in twenty-four weeks, at a lunch table or on a telephone or on four late walks, on a stair, or on a step at first light, when he had said the other thing. There was a rule against it besides. She had written that one herself in September, and numbered it, and he had kept it so long it had stopped feeling like a rule and felt like a floor. But he had watched her at that table since September. He had watched what her face did when a certain name lit a telephone, and what it did a half second after, when it had been arranged. He knew what the next one was. He had an answer to it, his own, and he had never said it aloud to anyone." },
    { t: 'p', text: "She had said, two hours ago, *not when it is the two of us.*" },
    { t: 'p', text: "He stopped in the middle of the bridge." },
    { t: 'p', text: "She went on two steps before she knew he was not there. He said, “Caroline.”" },
    { t: 'p', text: "She turned at it. He did not use it often, and she knew to the number how often." },
    { t: 'choice', id: 's5e01c7_reid', style: 'dialogue', prompt: "*The middle of the bridge. The next one.*", options: [
      { tag: 'Gentle', text: "“You told me in November you weren’t happy. I think it’s him.”",
        fx: { flag: { s5e1ReidReading: 'gentle' }, log: "Sat May 15, the bridge. In November she told me she wasn’t happy. I told her I think it’s him, and that I never had the standing to say so." },
        blocks: [
          { t: 'p', text: "“You told me on a step in November that you weren’t happy,” he said. “You asked me not to ask the next one, and I haven’t. I’m not asking it now.” He kept his voice down, as you do with something asleep. “I think it’s him.”" },
          { t: 'p', text: "“I didn’t have the standing to say that. I’m not sure I’ve got it now. But you said we weren’t doing that anymore, the two of us, and I’ve been doing that one the longest.”" }
        ] },
      { tag: 'Plain', text: "“I think it’s him.”",
        fx: { flag: { s5e1ReidReading: 'plain' }, log: "Sat May 15, the bridge. She told me in November she wasn’t happy. I told her I think it’s him. That sentence, and nothing after it." },
        blocks: [
          { t: 'p', text: "“What you told me in November,” he said. “I think it’s him.”" },
          { t: 'p', text: "He said that, and he put nothing after it. There were three or four sentences that wanted to come along behind and soften the place where it landed. He kept his teeth shut on all of them." }
        ] },
      { tag: 'Rule four', text: "“I’m not asking the next one. I’m telling you what I think.”",
        fx: { flag: { s5e1ReidReading: 'rule4' }, log: "Sat May 15, the bridge. I told her I wasn’t asking the next one, by her rule or mine. I was telling her what I think: that it’s him." },
        blocks: [
          { t: 'p', text: "“You asked me in November not to ask the next one,” he said. “And rule four says I don’t. I’m not asking. I’m telling you what I think, and you don’t have to do anything with it.”" },
          { t: 'p', text: "She was very still." },
          { t: 'p', text: "“I think it’s him.”" }
        ] },
      { tag: 'Ask', text: "“Is it him?”", cond: 'false', lockedHint: "The next one. Rule four." }
    ] },
    { t: 'p', text: "She did not say anything." },
    { t: 'p', text: "She did not say *no.* He had been braced for it. He knew what a room sounded like when she said no in it. She did not tell him she was happy after all; she had set the other thing down on a step in November, and she was not a person who went back for a true thing once it was set down. She did not laugh it off, and she did not go behind the desk; there was no desk on the bridge to go behind. She did not say *yes* either. She turned away from him and put both hands on the rail, with the coat between her arms. She looked down the river to where it went round a bend into trees." },
    { t: 'p', text: "It was a long time. A man went by behind them with a dog. The dog looked at Wes, and the man did not. Wes stood where he was and let it be as long as it was going to be." },
    { t: 'p', text: "“There is an honest answer to that,” she said at last, to the water." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I know what it is. I have known what it is for some time. You will have to take my word that I do. I am not standing here working it out.” Her knuckles were pale on the iron. “Saying it aloud would cost a great deal. And not only to me. If it were only to me, I think that you might have had it in the autumn.” She breathed. “I am not able to pay that. So far I am not able. I should like you to notice that I did not say never.”" },
    { t: 'p', text: "“I noticed.”" },
    { t: 'p', text: "“I thought you would. You count my adverbs.”" },
    { t: 'p', text: "He came the two steps and stood at the rail himself, a yard along from her. *Not only to me.* He turned it over. He did not know who else there was in it. He did not ask." },
    { t: 'p', text: "“That one is not mine alone to spend.”" },
    { t: 'p', text: "She said it into the quiet, not unkindly, and she looked at him as she said it. It was not a door. It was a person telling him where the edge of her own property ran." },
    { t: 'p', text: "He let it go. He had been letting things of hers go by since August, and today it was not fear that did it." },
    { t: 'p', text: "“You have not denied it,” he said." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“You haven’t said it’s him.”" },
    { t: 'p', text: "“No. I told you in November that I was not happy, and I have not taken it back. I have told you now that there is an answer to the next one, and that I cannot afford it. That is every true thing I have on the subject. I should have liked to bring you more.” She took her hands off the rail and looked at the rust on them. “Come and look at this courthouse. I am told it has a hundred columns, and I do not believe it.”" },
    { t: 'card', kind: 'time', text: "7:10 PM" },
    { t: 'p', text: "It had a good many. They did not count them. They walked round the square once, slowly, past a shut bank and a bar with its door propped open and a ball game going inside. She walked on the inside of the sidewalk and he walked on the curb. People went by who had never seen either of them before. He noticed what that did to her shoulders." },
    { t: 'p', text: "On the east side there was a bench facing the dome. She sat down on it. He sat down at the other end. The light had gone long and orange down the street behind them." },
    { t: 'p', text: "“Ruth Ann told me,” Caroline said." },
    { t: 'p', text: "He turned his head." },
    { t: 'p', text: "“On Saturday morning. A week ago today, at about nine o’clock, between two boxes, not much more than two hours after I left your step. She had found her sentence. She stopped packing to say it, because she does not say a thing like that with her hands full.” She was looking at the courthouse. “So I have known all week. I knew on Sunday night, when you began a sentence with her name in it and I stopped you. I knew last night. I am not going to sit beside you and pretend that I did not.”" },
    { t: 'p', text: "The fifth finger. She had counted round it on a picnic table with her thumb tucked under, and he had not been able to think how she knew to." },
    { t: 'p', text: "“That’s why you stopped me.”" },
    { t: 'p', text: "“That is why. I wanted your face when I said that I knew. I have it now.” She looked at it. “It is doing what I thought it would.”" },
    { t: 'p', text: "“What’s it doing?”" },
    { t: 'p', text: "“It is being relieved that she got there first. It is a little ashamed of the relief.” She almost smiled. “She told me that you let her finish. I thanked her. I do not think it was enough. She told me little else, and I did not ask her. I am not going to ask you, either. I am not going to ask what it means for you, or how you have been, or what you intend. It is yours. I only decline to have known a thing for a week and act it otherwise.”" },
    { t: 'p', text: "A bus went round the square and took a long time over it." },
    { t: 'p', text: "“And I owe you one,” she said. “From the step. I told you that I had been holding a door shut with both hands, and that I would not tell you that morning why I thought I had to. You have not asked. You would not.” She folded the coat over once more on her knees. “I shall tell you now. I thought the decent thing was to leave you free to go to a girl who was free. She is the best person I have met in that town, and she slept eight feet from me. So I was correct with you, for two weeks, in order that you should have a clear road.” She shook her head. “I was being decent. I have seldom been so miserable in a good cause.”" },
    { t: 'p', text: "He looked at the dome. It had gone pink." },
    { t: 'p', text: "“I’ve got one too,” he said." },
    { t: 'p', text: "“Have you.”" },
    { t: 'p', text: "“A week ago Wednesday. Midnight. She’d ended it that afternoon, on a bench, and I picked up the phone and you knew in about four words that something was wrong. You asked if I was well. I said *Tired.*” He made himself say the rest at the speed of the first part. “I had the first word of it. A name. It didn’t come out. You said the desk would not press, and I let you fill the quiet. You read me an item about a parking meter that talks.”" },
    { t: 'p', text: "“I did. It was not a strong item.”" },
    { t: 'p', text: "“On the step I told you about a lie. That one wasn’t a lie. It was just me not saying it. I’m telling you it’s the same family.”" },
    { t: 'p', text: "“Why did you not say it?”" },
    { t: 'p', text: "“Because I thought I had it right.” He had not said this part to anybody. Tack had got the edge of it, on a fuel dock. “You said *noted.* Then you were correct with me, for thirteen days, and I could see what it cost you. I’m not blind. I could see it hurt. I thought you’d looked at the whole thing anyway and decided to let me go, because it was the decent thing, and that you were going to keep on deciding it. I thought the porch was you doing it nicely. I sat there till six in the morning thinking that was the goodbye, and it was a good one. I nearly thanked you for it. Twice. It got as far as my teeth.”" },
    { t: 'p', text: "She had turned on the bench. She was looking at him with her whole attention. It was not the look she had for a thing she had expected." },
    { t: 'p', text: "“You thought that I minded. And had decided anyway.”" },
    { t: 'p', text: "“I thought it was costing you a great deal. I thought you’d decided it was worth paying.”" },
    { t: 'p', text: "“It was,” said Caroline. “For thirteen days. You read every line of it but the last.”" },
    { t: 'p', text: "“I didn’t know there was a last one.”" },
    { t: 'p', text: "“Nor did I, for most of them.” She said it without any pity for herself. She said it as she had once told him, on a porch, what she would be good at. “Thank you for the Wednesday. I had wondered what it was that I heard. I shall stop wondering.”" },
    { t: 'set', fx: { stat: { 'caroline.trust': 1 } } },
    { t: 'card', kind: 'time', text: "8:30 PM" },
    { t: 'p', text: "They walked back the way they had come. The lamps on the bridge had not come on, and the sun was down in the trees past the far bank. The river had gone the color of the sky, and the whole length of it was orange and moving. There was nobody else on the bridge now. In the middle, where he had stopped before, he stopped again and put his hands on the rail. The iron was still warm." },
    { t: 'p', text: "He was ready. He did not feel ready. But it had been in him since twenty past three, and it had finished rising, and if he took it home with him it would go sour on the road." },
    { t: 'p', text: "“You said you’d understand if I didn’t wait,” he said. “I owe you an answer to that.”" },
    { t: 'p', text: "She stood beside him at the rail, a yard along, and waited." },
    { t: 'choice', id: 's5e01c8_alone', style: 'dialogue', prompt: "*His answer. All of it.*", options: [
      { tag: 'Honest', text: "The hurt first, and longest. Then the rest.",
        fx: { flag: { s5TalkRegister: 'honest_hurt', s5NoNames: true }, log: "Sat May 15, sundown, the bridge. I gave her my answer. I told her how much it hurt first. Then the rest of it." },
        blocks: [
          { t: 'p', text: "“It hurts,” he said. “I’m saying that first, because I’ve been sitting on it since the picnic table, and you said we weren’t doing that. It hurts a lot. I had a week. I’m not going to tell you what I thought all week, you can guess, you’re smart. I drove up here like a kid going to pick something up.”" },
          { t: 'p', text: "His voice went on the last of it. He let it, and waited for it to come back." },
          { t: 'p', text: "“And tonight you go home to that house. In August I move back into mine, across the street from his, and I watch the two of you go up his walk. I’ve done a year of that already. I did it this year with somebody, most of the time, and it was still the hardest thing in my week.” He breathed. “I can’t do it by myself. I won’t. I’m not going to sit on that porch all summer and all next year with nobody and call it waiting for you. I found out this year what I’m like. I’d make a bad monk and a worse friend. I’d get mean, and I’d get mean at you. So I’m not going to be alone, and I want you to have that from me, here, and not off that street.”" },
          { t: 'p', text: "The river went by." },
          { t: 'p', text: "“And I’m not moving on. That’s not what that is. I don’t know how to put those two next to each other so they sound right. They don’t sound right to me, either.” He looked at his hands. “What I said on the step is exactly as true here as it was there. It’s not going to be less true in August. That’s all of mine.”" }
        ] },
      { tag: 'Quiet', text: "Few words. Each one flat and true.",
        fx: { flag: { s5TalkRegister: 'quiet', s5NoNames: true }, log: "Sat May 15, sundown, the bridge. I gave her my answer. I didn’t use many words. All of them were true." },
        blocks: [
          { t: 'p', text: "“It hurts,” he said." },
          { t: 'p', text: "He let that have the bridge to itself for a while. She did not try to take any of it off him." },
          { t: 'p', text: "“I won’t sit alone. Not all summer. Not across a street from it, in the fall, on a porch, with nobody. I’d make a bad monk. I’d make a worse friend. I know that about me now.”" },
          { t: 'p', text: "A breath." },
          { t: 'p', text: "“I’m not moving on.”" },
          { t: 'p', text: "Another." },
          { t: 'p', text: "“What I said on the step. Same. It’s the same here. It’ll be the same in August.” He looked at the water. “That’s it. That’s the four things.”" }
        ] },
      { tag: 'Steady', text: "As a plan. One he can keep.",
        fx: { flag: { s5TalkRegister: 'steady', s5NoNames: true }, log: "Sat May 15, sundown, the bridge. I gave her my answer. I told it to her as a plan, one I can keep." },
        blocks: [
          { t: 'p', text: "“Here’s what I can do,” he said. “I’ve checked it. I checked it all the way round a courthouse.”" },
          { t: 'p', text: "“It hurts. It’s going to keep hurting, and I can carry that. I’ve carried worse for worse reasons. What I can’t carry is a summer of sitting by myself, and then a year across a street from your life, on a porch, with nobody, calling it waiting. I know what I’m like now. I’d make a bad monk and a worse friend. So I won’t be alone. I’m telling you tonight so that it’s never a thing you find out.”" },
          { t: 'p', text: "He kept his eyes on the river. His voice held, and he was grateful to it." },
          { t: 'p', text: "“I’m not moving on. I’m not looking for the door. And what I said on the step doesn’t have a date on it, either. You can’t give me one. Fine. Mine doesn’t have one. It was true there and it’s true here.” He nodded once, at the water. “That’s the plan. I can keep that one.”" }
        ] }
    ] },
    { t: 'p', text: "For a moment she did nothing at all." },
    { t: 'p', text: "Then she put her hand over his on the rail." },
    { t: 'p', text: "She did it deliberately, as she did everything. She set it down flat with the fingers together, and the palm was cool. It covered about two-thirds of his. Nobody had touched anybody since a pit lane in April. That was twenty-one days. He would have bet the Accord that she had the number. He did not turn his hand over. He did not do anything with it. He stood very still on a bridge and felt every place where she was." },
    { t: 'if', cond: "f.s5TalkRegister === 'quiet'", then: [
      { t: 'p', text: "“Thank you,” she said. “That was very few words. I counted. Not one of them was wasted.”" }
    ], else: [
      { t: 'if', cond: "f.s5TalkRegister === 'steady'", then: [
        { t: 'p', text: "“Thank you,” she said. “A plan, with a courthouse in it. I shall hold you to every line of it.”" }
      ], else: [
        { t: 'p', text: "“Thank you,” she said. “You said the hurt first. I noticed what it cost. And thank you for every one of the rest.”" }
      ] }
    ] },
    { t: 'p', text: "She kept the hand where it was." },
    { t: 'p', text: "“I am not going to ask you not to. I want that understood. I have not the standing to ask, and I find I have not the stomach to hear.” Her voice was quite even. Her hand tightened a very little on his. “Do not tell me names.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“Not one. Not on the telephone, when it is late and you are being honest. Not if I ask you. I may ask you. I am not at my best at midnight. You are to say that you promised me on a bridge.”" },
    { t: 'p', text: "“I promise.”" },
    { t: 'p', text: "Something went over her face then. It was there for perhaps half a second, and then it was put away. Then she nodded. It was the nod people give a bill when it is the amount they had expected." },
    { t: 'set', fx: { stat: { 'caroline.jealous': 1 }, flag: { s5NoNames: true } } },
    { t: 'p', text: "There was a question that went with hers. It was the same size, and it faced the other way: a house eleven minutes from hers, and a city in Ohio, and a whole summer. He did not ask it. He had not asked it in thirty-odd weeks. He found that the floor still held, on a bridge, with her hand on his." },
    { t: 'p', text: "The sun went. It did not make anything of it; the orange came off the water from the near bank outward, and the river was brown again, and then gray. Down the bridge the first lamp came on, and then the next one." },
    { t: 'p', text: "She had not moved her hand." },
    { t: 'p', text: "“Now,” said Caroline. “The practical part. I have brought nothing to write on.”" },
    { t: 'set', fx: { flag: { s5TalkDone: true } } }
  ],
  next: 'the_napkin'
});
