PART('open_mic', {
  title: "No Laugh",
  location: "A comedy club upstairs off Walnut Street; the sidewalk",
  time: "Wed Sep 23, 2009 · 8:40 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The club was up a flight of stairs off Walnut: a long room, a brick wall, a stool, a microphone, and a red bulb at the back that the comics were supposed to watch and didn’t. Lincoln had got his guests past the door with a list he had laminated himself." },
    { t: 'p', text: "The floor took three tables pushed together. Isaiah was between sessions, in sweats, with a banana and twenty minutes. Teo had the sheet from Drew in his back pocket, folded in four, where it had lived for a week. Juice had his glasses on. Tanner had the blazer. Naveen had a Flip camera. Dani sat at Wes’s elbow with a club cup, chewing its ice, off the clock." },
    { t: 'p', text: "At the next table, in a row, sat Rhett and four Lambda Nu men. “A wall of support, darling,” Rhett said, and showed Lincoln his rhinestone phone with the timer already set. Lincoln wrote *wall* in the notebook and underlined it like a threat." },
    { t: 'p', text: "From Read: Bernie Travers and Ruth Ann Yoder, invited on Lincoln’s stationery as *the Ambassador’s delegation.* The Ambassador was not with them." },
    { t: 'p', text: "“She asked me to tell no one where she is tonight,” said Ruth Ann, sitting down with her purse on her knees. She considered the table. “So I’m telling everyone she’s busy. She is.”" },
    { t: 'p', text: "“That’s a lie,” said Bernie, “in a nice coat.”" },
    { t: 'p', text: "“It isn’t a lie. It’s less than all of it.” Ruth Ann folded her hands. “That’s allowed.”" },
    { t: 'p', text: "Wes had not expected her. He checked the door twice anyway, and Dani watched him not look at the door, and chewed her ice." },
    { t: 'p', text: "Three townies went up, and a grad student in a cardigan who did eleven minutes about his advisor. A man in a fleece did four on the President’s speech. Most of the room laughed. Bernie, at the back, two chairs from Tanner, did not. Tanner did not. They looked at each other along the row like two people who had found the same exit in a burning building." },
    { t: 'p', text: "Then the host: “Please welcome… *Lincoln.*”" },
    { t: 'p', text: "He had five minutes and a notebook. He held the notebook like a passport." },
    { t: 'p', text: "“In America, ‘How are you’ is not a question,” he said. “I answered it for two weeks. Completely. My sleep, my father’s factory, my bowels. A woman at the Campus Store has stopped asking. She just nods. It is very sad.”" },
    { t: 'p', text: "A cough. Rhett’s wall laughed, a beat early, all five of them." },
    { t: 'p', text: "“My name is Lincoln. I chose it. In *Prison Break*, Michael is the smart brother. Lincoln is the brother somebody breaks *into prison* for.” He let it sit. “Nobody has broken into Briscoe for me. I leave the door open.”" },
    { t: 'p', text: "Sully laughed at *Prison Break*, which was the setup. Nobody laughed at the door." },
    { t: 'p', text: "It went like that. Not cruelly. Politely, which was worse: a room of strangers being decent to a boy in an Abercrombie moose, every line a half-beat off the way a translated poem is off, each joke arriving just after the room had moved. The bit about a roommate who footnoted his own sneezes got a smile from Naveen, who was the roommate. Lincoln scored it all in real time. You could watch it on his face: *no laugh, no laugh, small laugh, polite.*" },
    { t: 'p', text: "At three minutes and forty seconds he closed the notebook. He looked at the three tables pushed together, and at the wall of Lambda Nu men, and at Bernie and Ruth Ann sitting up straight, and Dani, and Isaiah holding a banana like a candle at a vigil." },
    { t: 'p', text: "“My friends are here,” he said. “They are being very kind. I can hear it.”" },
    { t: 'p', text: "The room laughed. All of it, the strangers too, the real one, from the chest. Lincoln stood very still in the light while it happened. He did not know why. He opened the notebook and wrote that down before he did anything else, and then he said goodnight." },
    { t: 'card', kind: 'time', text: "9:31 PM" },
    { t: 'p', text: "Isaiah had gone on ahead, before the set. “Nine o’clock don’t move,” he’d said at the top of the stairs, and given Lincoln a hand on the shoulder on the way past, and jogged off north up Walnut. Wes had watched him go. He was running a little flat-footed, Wes thought, like a man on a bad floor, and then Dani said something about Rhett’s phone and he stopped thinking it." },
    { t: 'p', text: "On the sidewalk Tanner and Bernie had found each other." },
    { t: 'p', text: "“You’re Ferdinand,” Tanner said. “You liked my status.”" },
    { t: 'p', text: "“I liked one sentence of it.”" },
    { t: 'p', text: "“Which one?”" },
    { t: 'p', text: "“‘Somebody had to say it.’ Not the shouting. That somebody had to.”" },
    { t: 'p', text: "It was the one he had been least sure of. He turned all the way around. By the corner they were on the Hyde Amendment at full speed, and Bernie was saying that a rider you have to renew every year is a promise with an expiration date, and Tanner was saying that the votes were the votes, and she was saying then you believe in votes, Tanner, and I believe in what they’re about, and she was winning, and he knew it, and he was having the best time he’d had since Evansville." },
    { t: 'p', text: "“You’re the only person on this campus who’s to my right,” he said, delighted, wounded, “and I can’t stand it.”" },
    { t: 'p', text: "“Huh,” said Bernie. It was the most she had smiled since August." },
    { t: 'p', text: "Lincoln came down last, with the notebook under his arm. Everyone on the sidewalk put on a face. He walked past the faces and stopped in front of Wes." },
    { t: 'choice', id: 'e3m9_lincoln', style: 'dialogue', prompt: "“Brother. Tell me. Laugh, or no laugh.”", options: [
      { tag: 'Truth', text: "“No laugh. Except the last one. Do the last one for five minutes.”",
        fx: { stat: { 'lincoln.bond': 2 }, log: "Told Lincoln the truth about his set." },
        blocks: [
          { t: 'p', text: "Lincoln wrote for a long time, under the streetlight, with people stepping around him." },
          { t: 'p', text: "“The last one was not a joke.”" },
          { t: 'p', text: "“I know. That’s why.”" },
          { t: 'p', text: "“*Hm.*” He underlined something twice. It was the sound of a man who had been handed a door." }
        ] },
      { tag: 'Kind lie', text: "“Strong audience.”",
        fx: { log: "Told Lincoln it was a strong audience." },
        blocks: [
          { t: 'p', text: "Lincoln looked at him over the notebook." },
          { t: 'p', text: "“That is my line. You are using it wrong. It is for when it is *true.*” He was not angry. He was disappointed, which he had learned from his mother, and which was worse." }
        ] },
      { tag: 'Logistics', text: "Say nothing. Buy him a slice.",
        fx: { stat: { 'lincoln.bond': 1 }, log: "Bought Lincoln pizza after his set." },
        blocks: [
          { t: 'p', text: "Pizza X, two slices, the curb. Lincoln ate both. “In my family this is also how we do it,” he said, folding the second. “Nobody says. Somebody feeds.” He chewed. “I prefer if somebody says.”" }
        ] }
    ] },
    { t: 'p', text: "They walked back up through the dark in a loose herd, Tanner and Bernie six feet behind and still at it. Naveen fell in next to Wes with the Flip in his hand." },
    { t: 'p', text: "“You filmed it,” Wes said." },
    { t: 'p', text: "“All of it.” He put the camera in his pocket. “I’m not posting it. I aggregate. I don’t execute.” He patted the bag with the laptop in it. “I’ve got something else on here, though. When we get up. You’re gonna want to see it.”" }
  ],
  next: 'link_floor'
});
