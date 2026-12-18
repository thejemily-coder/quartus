// S6E09 union_cup — "One Cup" (Group A). sc 13, target ~1,030 (REV-3: -150; REV-8: +80).
// FRI Oct 22, 2010, 10:35-11:05 AM, the IMU Starbucks; CUTAWAY 5:40 PM, the Collins lounge (exterior; Nicole and Jen).
// Lolla template in a coffee line: ONE cup (hers), her arm through his, the pearls, the camel coat. NICOLE, six back, reads the pearls and goes.
// m10 s6e09m10_nicole (nod | cup) -> s6e9Nicole. Caroline: "Who is that?" He tells the truth (S6E09-B4). "She has concluded that I am the girlfriend." /
//   "How efficient of us." / "You might send her one honest sentence. It costs less than the other kind." "With them."
// REV-8 / S6E09-B8 (user, verbatim; capitalized and punctuated): after he leaves the Union, alone, he texts Nicole:
//   "Hey, I owe you an apology and a conversation if you're ever interested in either." Caroline is not told. NO REPLY in E9.
// CUTAWAY keyed to s6SureHow (kiss | look | door; canon: kiss): "He has a girlfriend. Pearls. It's fine. I knew." She has the text; she does not answer it tonight.
// Effects: s6NicoleUnion, s6e9Nicole, s6NicoleText (new, REV-8); wes.exposure +1 (< 40). PLANT: Nicole believes the girlfriend is a Kappa Rho in pearls; she knows no names.
PART('union_cup', {
  title: "One Cup",
  location: "Indiana Memorial Union · the Starbucks line",
  time: 'Fri Oct 22, 2010 · 10:35 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Starbucks line in the Union on a Friday morning ran out the door and along the wall, and it moved at the speed of a girl counting out change for a drink with four words in it." },
    { t: 'p', text: "Caroline had a cup already, and stood in the line because he was in it. She wore the camel coat and the pearls, and her arm was through his. It had been through his in this line since the fall of last year, and nobody standing in it looked twice. By six tonight she would be on someone else’s arm for the weekend. It was half past ten." },
    { t: 'p', text: "He took the cup out of her hand without asking and drank from it. It was the dark roast, with nothing in it. He handed it back turned, so that the hole in the lid faced her. She took it without looking and drank from the same place." },
    { t: 'p', text: "He had no idea, afterward, what made him look around." },
    { t: 'p', text: "Six people back there was a girl by herself in a tan coat, with brown hair past her shoulders and a fat white binder held against her chest in both arms. He had last seen her in a doorway in Collins at three in the morning, a week ago tonight. She had asked him to text her so that she would know he had not been hit by a bus." },
    { t: 'p', text: "Nicole was not looking at him. She had been, a second before. Now she was looking at the cup, and then at the arm through his arm, and then, for somewhat longer, at the pearls." },
    { t: 'p', text: "He could see her face, and that was all of her that he could see. It was doing a small sum. It took her about as long as it takes to add a tip. She got an answer, and he watched it arrive, and it was not the answer to anything that he had ever told her." },
    { t: 'p', text: "Then she looked at him. She had been raised right. She did not look away." },
    { t: 'choice', id: 's6e09m10_nicole', style: 'action', prompt: "She is six people back, with a binder, and she has just finished working something out.", options: [
      { tag: 'Nod', text: "Nod to her. Once.",
        fx: { flag: { s6e9Nicole: 'nod' }, log: "Fri Oct 22, the Union. Nicole was in the coffee line behind us. I nodded to her. She left." },
        blocks: [
          { t: 'p', text: "He nodded to her, once. It was the least that he could do and still have done anything, and he knew what it looked like from six people back. It looked like a boy saying hello to someone he knew a little." }
        ] },
      { tag: 'The cup', text: "Lift the cup an inch.",
        fx: { flag: { s6e9Nicole: 'cup' }, log: "Fri Oct 22, the Union. Nicole was in the coffee line behind us. I lifted the cup to her. It wasn't my cup. She left." },
        blocks: [
          { t: 'p', text: "The cup had come back to him. He lifted it an inch, the way a man does across a room, and knew as he did it that it was worse than nothing. It was not his cup." }
        ] }
    ] },
    { t: 'p', text: "Nicole lifted two fingers off the binder. It was a wave about the size of a postage stamp. Then she turned and took herself out of the line. She gave up six people’s worth of waiting and went out through the far doors, with the binder held a little higher than before." },
    { t: 'set', fx: { flag: { s6NicoleUnion: true } } },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'p', text: "Caroline had seen him see. She did not turn around. She waited until the line had moved up one place." },
    { t: 'p', text: "“Who is that?”" },
    { t: 'p', text: "“Homecoming,” he said, low. “Friday. The one I told you about. She asked if she’d see me again, and I said sure.”" },
    { t: 'p', text: "“And she has not.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "Caroline looked, then, at the doors that the girl had gone out by. She looked for a moment only. Her arm did not leave his." },
    { t: 'p', text: "“I told you in a side yard that I did not wish to know one thing about her,” she said. “I now know a binder and a tan coat. It is two more than I asked for.” She turned the cup a quarter turn in her fingers. “She has concluded that I am the girlfriend.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“How efficient of us.”" },
    { t: 'p', text: "It was not a joke. She did not smile, and she did not look at him to see whether he would. The line moved again. She waited until it had, and then she said the rest, because he was not going to say it for himself." },
    { t: 'p', text: "“You might send her one honest sentence, Kincaid. It costs less than the other kind.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Yes. I rather thought that you did.” She did not tell him that it was all right. She had said on Saturday whose doing that night had been, and she did not spend it twice. She drank from the cup." },
    { t: 'p', text: "“I am at Zeta’s idea of a restaurant tonight,” she said. “He would like to discuss a dinner.”" },
    { t: 'p', text: "“With them.”" },
    { t: 'p', text: "“With them.” She said it to the lid." },
    { t: 'card', kind: 'time', text: "11:05 AM · the Union, the west doors" },
    { t: 'p', text: "She went off toward Ernie Pyle with the cup. He went out alone into the cold on the Seventh Street side and stopped at the top of the steps. He found the name, *Nicole / Collins*, and wrote it slowly, with the capital and the comma and the period, as he did not write to anyone." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Nicole / Collins', items: [
      { from: 'wes', text: "Hey, I owe you an apology and a conversation if you're ever interested in either.", time: 'Fri 11:07 AM' }
    ] },
    { t: 'set', fx: { flag: { s6NicoleText: true } } },
    { t: 'p', text: "He put the phone away." },
    { t: 'card', kind: 'time', text: "5:40 PM · Collins, the second-floor lounge" },
    { t: 'p', text: "There was a bag of microwave popcorn open on the cushion between them, and a television on that neither of them was watching. Nicole sat with her feet up under her and her phone in her lap. Jen had the remote and was not using it." },
    { t: 'p', text: "“He has a girlfriend,” Nicole said. “Pearls. It’s fine. I knew.”" },
    { t: 'p', text: "“You did not know.”" },
    { t: 'if', cond: "f.s6SureHow === 'look'", then: [
      { t: 'p', text: "“I knew when he looked right at me to say it. I thought that was a good sign. Nobody looks at you that hard who’s coming back. They look at you like that so they’ll remember.”" }
    ], else: [
      { t: 'if', cond: "f.s6SureHow === 'door'", then: [
        { t: 'p', text: "“I knew when he said it with his hand on the door. I thought he was just late for something. Nobody says sure with a hand on the door who’s coming back.”" }
      ], else: [
        { t: 'p', text: "“I knew when he kissed my forehead. Nobody kisses your forehead who’s coming back.”" }
      ] }
    ] },
    { t: 'p', text: "Jen ate a piece of popcorn and thought about it. “I could hate him for you. I’ve got room this semester.”" },
    { t: 'p', text: "“He’s not worth a whole hate.” Nicole pulled a thread on the couch arm. “They had one coffee. Between them. She didn’t even look when she took it back. You don’t do that with somebody new.”" },
    { t: 'p', text: "“So what’d he say?”" },
    { t: 'p', text: "Nicole turned the phone around and held it out. Jen read it. She read it a second time, with her lips moving a little at the end." },
    { t: 'p', text: "“*Either*,” Jen said. “He gave you a menu.”" },
    { t: 'p', text: "“He used a comma.” Nicole took the phone back and looked at the sentence again herself. It had come at seven minutes past eleven that morning, and she had read it perhaps a dozen times since. “He saw me see. That’s all that is. He’s sorry I was standing there.”" },
    { t: 'p', text: "“Are you going to answer it?”" },
    { t: 'p', text: "“Not tonight.”" },
    { t: 'p', text: "She did not put the phone face down. She set it on the cushion beside the popcorn with the screen up, where she could see it go dark. The phone stayed where it was, with one sentence on it and nothing under the sentence, and she let it." }
  ],
  next: 'a_leaf'
});
