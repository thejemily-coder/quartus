// S6E12 the_saab — "The Saab" — TIER-1 (Group A). sc 15, target ~2,000 on the canon path.
// SUN Nov 7, 2010, 5:20-6:05 PM. The lot behind Kappa Rho; her car, parked. DECISIONS S6E12-4, -5, -B3 (her car), -B5 / REV-1 (she SAYS why she is
//   not asking to see it; she does not see it). The plain-truths pact: he tells her ALL of it, in order, and adds nothing to Piper's words.
// Caroline EXTERIOR ONLY, NO CONTRACTIONS. Her two true things are the sheet's, EXACT. She does not blame Piper, pity Piper, or blame him; the word
//   "careless" is NOT in her mouth here (it is the 6:52 text's); she never says they must be more careful; she never endorses the cover.
// NO KISS in this car tonight. His vow is NOT here (it is call #160's). Neither says "love".
// Reads s6BadYear = here ("You did not ask me, on Tuesday..."). Callback: the door on Friday, unquoted (Wes never heard it and does not ask).
// c13 s6e12c13_tell (plain | first | mine) -> s6SundayTell. Effects: s6ToldAll, s6CarolineKnowsPiperKnows. No stat moves (frozen at 43).
PART('the_saab', {
  title: "The Saab",
  location: "Behind Kappa Rho · the navy Saab",
  time: 'Sun Nov 7, 2010 · 5:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was dark at twenty past five. Yesterday at this hour there had still been light on the stadium. The clocks had taken it back overnight, with everything else." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "need ten minutes. in person. now if you can.", time: 'Sun 5:12 PM' },
      { from: 'caroline', text: "The car. Five minutes.", time: 'Sun 5:13 PM' }
    ] },
    { t: 'p', text: "He stood in the lot behind Kappa Rho, between the Saab and the dumpster enclosure, with his hands in his jacket. He had on a flannel buttoned to the second button. He had checked it in the closet mirror before he came out, and then he had checked it again on the stairs with his hand." },
    { t: 'p', text: "The side door opened. She came down the three steps in the camel coat, and under the coat there was a dark dress and stockings. Sunday dinner at Kappa Rho was at half past six, and it was not optional. She had her keys out. She did not say hello. She unlocked the car and got in on the driver’s side, since it was hers, and reached across and pulled up the lock on his." },
    { t: 'p', text: "He got in. The doors shut, one and then the other. The dome light stayed on for a few seconds over the two of them and went out." },
    { t: 'p', text: "She did not start the engine. She put the keys on the dash and both hands on the wheel, and she waited. She had been able to tell what kind of ten minutes it was from the text." },
    { t: 'choice', id: 's6e12c13_tell', style: 'dialogue', prompt: "A parked car, the lights off, and a dining room filling up forty feet away. She has to hear all of it. How do you begin?", options: [
      { tag: 'Plain', text: "“Piper ended it this morning. She saw a mark on my shoulder. She knows it’s you.”",
        fx: { flag: { s6SundayTell: 'plain' }, log: "Sun Nov 7, her car behind Kappa Rho. I told her straight out: Piper ended it, she saw a mark, she knows who." },
        blocks: [
          { t: 'p', text: "“Piper ended it this morning,” he said. “She saw a mark on my shoulder. She knows it’s you.”" },
          { t: 'p', text: "He had put all three of them down at once, as she liked a thing put. He watched them reach her. She did not turn her head. Her hands did not move on the wheel. A breath went into her and was a long time coming out." },
          { t: 'p', text: "“Now in order, please,” Caroline said. Her voice was very quiet. “From the beginning of the morning.”" }
        ] },
      { tag: 'Careful', text: "“You need to hear this from me before you hear any version of it.”",
        fx: { flag: { s6SundayTell: 'first' }, log: "Sun Nov 7, her car behind Kappa Rho. I told her she needed to hear it from me before she heard any version of it." },
        blocks: [
          { t: 'p', text: "“You need to hear this from me,” he said, “before you hear any version of it.”" },
          { t: 'p', text: "“There are versions,” Caroline said." },
          { t: 'p', text: "“There’s one. It’s on Facebook already. It isn’t the true one.”" },
          { t: 'p', text: "“Then give me the true one.” She looked straight ahead through the windshield. “From the beginning.”" }
        ] },
      { tag: 'Own it', text: "“I have to tell you something and all of it’s my fault.”",
        fx: { flag: { s6SundayTell: 'mine' }, log: "Sun Nov 7, her car behind Kappa Rho. I started by telling her all of it was my fault. She told me to say what happened first." },
        blocks: [
          { t: 'p', text: "“I have to tell you something,” he said, “and all of it’s my fault.”" },
          { t: 'p', text: "“Tell me what happened,” Caroline said. “We can assign it afterward.”" },
          { t: 'p', text: "She did not say it unkindly. She said it as an editor says it to a reporter who has come back with the adjectives first." }
        ] }
    ] },
    { t: 'p', text: "They had a rule, and it had been made in this car. Plain truths, all of them, with nothing rounded off. He had not thought, when they made it, about what it would be like to keep on a day like this one." },
    { t: 'p', text: "He told her in order. He had gone over it in his room all afternoon so that it would come out straight, and it did." },
    { t: 'p', text: "“I slept late. I went down the hall for a shower. When I came back she was in my room. Teo let her up. She’d brought two coffees.” He kept his eyes on the back wall of the house. “I had a towel on. I turned around to get a shirt. She saw it before I knew it was there. It’s on the back of my left shoulder, up high.”" },
    { t: 'p', text: "Caroline’s hands closed on the wheel. The leather made a small sound. That was all." },
    { t: 'p', text: "“There’s a second one. On my ribs. I found that one after she left.”" },
    { t: 'p', text: "“Two,” Caroline said. It was barely a word." },
    { t: 'p', text: "“She told me to put a shirt on. Then she ended it. She wasn’t loud. She didn’t cry. She was angry, and she had a right to be, and she said what at.” He made himself go on at the same pace. “She said that I’d told her at the start I was in love with somebody I couldn’t be with. She said she’d taken that to mean at all, and not just officially. Then she said, ‘Only *one* person makes sense for secret.’”" },
    { t: 'p', text: "He heard her stop breathing. She did not ask him to repeat it. He had put the weight on the one word, where Piper had put it." },
    { t: 'p', text: "The lot was quiet. A light came on in a second-floor window and laid a yellow square on the hood." },
    { t: 'p', text: "“She didn’t say a name. I didn’t either. I didn’t deny it. So she’s worked out that it’s you, and she knows it isn’t just talking. She had the thing right there on my shoulder to look at.”" },
    { t: 'p', text: "“Yes,” Caroline said. “She would have that.”" },
    { t: 'p', text: "“And she said she’s going to keep it to herself. Those were close to her words. ‘You warned me. For that I’ll keep the real reason to myself.’ I believe her. I’m not saying that so you’ll feel better. I’ve never caught her saying a thing she didn’t mean.”" },
    { t: 'p', text: "“Nor have I,” Caroline said." },
    { t: 'p', text: "“The row’s getting a different story. It’s hers, and it’s friendly. I wanted something more serious than she did, so she called it. She told me what it would be before she left, so I’d have it word for word. Gabe says it went up at four forty-one.” He stopped. “That’s all of it. I didn’t leave anything out.”" },
    { t: 'set', fx: { flag: { s6ToldAll: true, s6CarolineKnowsPiperKnows: true } } },
    { t: 'p', text: "She did not answer." },
    { t: 'p', text: "She sat with both hands on the wheel of a parked car and looked through the glass at a brick wall. She was entirely still. He had seen her still on a deadline, and in a church, and it had never been like this. She looked like a person who was letting a thing be the size it was." },
    { t: 'p', text: "The engine was cold and did not tick. The seconds went by without anything to count them. He thought that it might have been two minutes. He did not look at the Hamilton." },
    { t: 'p', text: "When she spoke she did not turn her head." },
    { t: 'p', text: "“I am not going to ask to see it,” Caroline said. “Either of them. I wish you to know that it is deliberate, and that it is not squeamishness.” Her thumb moved once on the wheel. “I shall assuredly kiss you there again. Wherever it was. And I do not particularly care to associate the place with this.”" },
    { t: 'p', text: "He had not expected that. He had expected almost anything else. It went into him and stayed." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“You did not ask me, on Tuesday, to make it smaller. I am not going to ask you to make this smaller.” She breathed in. “So I shall say two things, and they are both true, and I do not know what to do about the fact that they are both true.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“She held a door for me on Friday and told me the truest thing anyone said to me all week. She is a better person than this deserved. I should like that said once, by one of us, aloud, and I would rather it were me.”" },
    { t: 'p', text: "He did not know what Piper had said at a door. He had seen it from forty feet and heard none of it. He did not ask. It was hers, and she had just told him what it was worth." },
    { t: 'p', text: "“It’s said,” he said." },
    { t: 'p', text: "“Thank you.” Now she did turn her head. In the dark he could see the line of her cheek and one earring, and her eyes, which were on him and did not move off. Her voice had dropped. It was not the voice that she used at a desk. “I would have Saturday again. Every minute. I would not do it to her again. I do not know how to hold both of those, and I am not going to sit in my own car and pretend to you that I do.”" },
    { t: 'p', text: "There were a number of things that he could have done with that. He could have told her that it was his to carry, and tried to take it out of her hands. He could have told her that it would be all right. She had not asked him for either, and neither was true enough to say." },
    { t: 'p', text: "“I was happy all night,” he said. “The whole night. I woke up this morning and I still was. And then she was standing in my room with two coffees. I don’t know how to hold it either.”" },
    { t: 'p', text: "She looked at him for a while longer. Then she faced the windshield again. Her right hand came off the wheel. It did not reach for him. It came down on the console between the seats and turned over, and lay there, palm up, with the fingers a little open." },
    { t: 'p', text: "He put his hand on it. Her fingers closed. They were cold, and her grip was hard, harder than he had known her to hold anything." },
    { t: 'p', text: "Nobody was kissed in that car. They sat in it, holding on across the gearshift, and the yellow square on the hood went out and came on again. From the house came the sound of tables being set." },
    { t: 'p', text: "After some time her hand loosened. She took it back and laid it in her lap, and when she spoke next a little of the dryness had come back. It had not all come back." },
    { t: 'p', text: "“Reid is driving home tonight. He will have had it read to him by someone at a gas station. He will telephone you before he telephones me, because he will want to be the first to be amused.”" },
    { t: 'p', text: "“Yeah. He will.” He looked at his hand. “I don’t know what I’m going to say to him.”" },
    { t: 'p', text: "“I am not going to tell you what to say to him. I have never done that, and I do not propose to begin in a parking lot.” She said it gently. “I can tell you only that he will be kind about it. He is always kind about it. That is the difficulty with him.”" },
    { t: 'p', text: "“And Kasia will know by the bread course. She will not need to be told.” She took the keys off the dash. “I shall not enjoy it.”" },
    { t: 'p', text: "The clock on the dash said 6:02. She pulled the mirror down and looked in it, briefly and without vanity, as a person checks a page before it goes. She set the headband. She put two fingers to the collar of her own dress and ran them around the inside of it, once, and then seemed to hear what she was doing and took the hand away." },
    { t: 'p', text: "“I am going in to eat dinner with thirty-one women,” Caroline said. “Do not text me for an hour.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "She opened her door. The dome light came on over both of them. She had one foot on the asphalt, and she stopped there, and looked back at him across the seat in the light." },
    { t: 'p', text: "“Wes. Thank you for coming to tell me before anyone else could.”" },
    { t: 'p', text: "She got out. She went up the three steps without hurrying and in at the side door, and it closed behind her." },
    { t: 'p', text: "The dome light went out. He sat for one more minute in a parked Saab that was not his. The keys were on the driver’s seat, where she had left them for him. The car smelled like her coat." },
    { t: 'p', text: "He got out and locked both doors with the key. He went around to the front of the house, where the dining-room windows were lit and full of heads, and up onto the porch, and he put her keys through the mail slot. He heard them land on the mat. Then he walked home by the sidewalk, since he was allowed to be seen on it." }
  ],
  next: 'fork'
});
