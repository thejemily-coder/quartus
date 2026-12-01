PART('kitchen_post', {
  title: "A Person Present",
  location: "Phi Lambda Nu · the kitchen",
  time: "Wed Oct 7, 2009 · 6:50 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lineup two was the song. The house had exactly one, written in 1931 to the tune of a hymn, and Brick knew the first verse and the general mood of the second. He taught it to them on the wet lawn by shouting it, and when it fell apart he made Gabe Ostrowski conduct, on the grounds that Gabe had asked whether a song could be a promise. Gabe conducted in four with a spatula from the bucket. Nobody had put a spatula in the bucket. It was never explained." },
    { t: 'p', text: "By ten to seven the kitchen belonged to Teo." },
    { t: 'p', text: "He had come in at 5:20, before lineup, with a key Drew had given him on Monday on a ring by itself. The walk-in was shelved by date now, oldest in front, every box turned so its label faced out. On the wall by the dish pit was a rota in block capitals, a week of it, with every brother’s name spelled right, which nobody in the house could have done, *STRAND* and *LINDQUIST* and *AMBROSE* and the Lithuanian name on the second floor that Wes had been mumbling since September. A towel hung over the oven door, folded, at exactly the midpoint of the handle." },
    { t: 'p', text: "“Kincaid. Drying. Sullivan. The pot.”" },
    { t: 'p', text: "Sully had the pot. It was the chili pot, the one the size of a baptismal font, and it had been soaking since rush. He was scrubbing it with his whole arm inside, up to the shoulder, talking into it so that everything he said came back out with a church echo. “I can see Thursday in here. Teo. There’s a *bean* from *rush.*”" },
    { t: 'p', text: "“Then get it out.”" },
    { t: 'p', text: "Tack was at the counter, eating eggs. He was standing up to do it, with a plate in one hand and a fork in the other, in a kitchen with five people in it. Three weeks ago he had eaten out of a blue box with the door shut. Nobody remarked on it. Wes made sure of that by remarking on nothing at all, and found that the whole kitchen was doing the same thing, the way a family doesn’t mention a cast." },
    { t: 'p', text: "The radio over the sink said that it was eight years today since the first strikes in Afghanistan. It had a man in Washington ready to say what that meant. Tack reached up without looking and turned the dial until he found Dwight Yoakam instead, “Guitars, Cadillacs,” and went back to his eggs." },
    { t: 'p', text: "At 7:02 Rhett came in, in a robe, carrying his laptop flat on both hands like a tray of drinks." },
    { t: 'p', text: "“Gentlemen. We are *literature.*”" },
    { t: 'p', text: "Wes put down the towel." },
    { t: 'p', text: "He had known the hour since ten to eleven on Tuesday night. At one minute past six this morning his phone had been in a white bucket on the lawn, under Gabe’s bracelet. He was going to hear it the way the house did." },
    { t: 'if', cond: "f.e5hour === 'hold'", then: [
      { t: 'p', text: "He had asked her to hold it a week. It had not held." }
    ] },
    { t: 'p', text: "Rhett set the laptop on the island and read from it in a newsreel voice, the kind that comes with a trumpet. “*The Fifth Paper.* Six a.m., by the clock. ‘Fraternity Covets Neighbor’s Porch; Survey Says.’” He looked around for applause and got Herman B, who had come in to see about the eggs." },
    { t: 'p', text: "He did the voice for one paragraph. *ZX Housing Corp. of Indiana. A survey of the lot on North Jordan, September 17.* By the second paragraph he had dropped it. He read the rest in his own voice, and then in a lower one." },
    { t: 'p', text: "*A person present read the client’s name off the surveyor’s clipboard. In 2006 the corporation took a mortgage of $1,340,000 against the Zeta Chi house, recorded with the county under the instrument number below. The corporation is working with a development partner this paper could not confirm. Its registered agent did not return a message.*" },
    { t: 'p', text: "Then the last line, which Rhett read twice, because the first time he hadn’t believed it." },
    { t: 'p', text: "*This paper has been told more than it can print. It prints what it can prove.*" },
    { t: 'p', text: "Sully had come out of the pot. His arm was wet to the shoulder and he held it up like a surgeon. “We’re in the *paper.* Is that good?” He turned around. “Carmel, is that good?”" },
    { t: 'p', text: "Teo had stopped with a tray of cups. He said it low, to the cups. “They’d take a *house?*”" },
    { t: 'p', text: "Drew was in the doorway with a mug, reading over Rhett’s shoulder. His lips moved on the instrument number. He read like a treasurer: he wanted to know what each line had cost, and who had paid." },
    { t: 'p', text: "“That’s the recorder,” he said. “That’s public. Anybody with a dollar could pull it.” He touched the screen, one line above. “The survey isn’t.”" },
    { t: 'p', text: "Brick said nothing at all. He was at the sink, rinsing a cup that was already clean. He rinsed it for a while. Wes had known the man for four weeks and had never once heard him be quiet in a room with an audience in it. For Brick, quiet was new." },
    { t: 'p', text: "Then Colin came down the back stairs. He had a bicycle clip on one trouser leg and a sheet of paper in his hand, already printed, still faintly warm. He did not look at anyone. He read one sentence off it aloud." },
    { t: 'p', text: "“‘A person present read the client’s name off the surveyor’s clipboard.’” He lowered the page. “A person present. I count one person present who could read.”" },
    { t: 'p', text: "He set the page on the counter beside Tack’s plate and squared it with two fingers. That was all. He did not ask. He stood there in his tweed not asking, and the not-asking took up the whole kitchen." },
    { t: 'choice', id: 'e5c4_colin', style: 'dialogue', prompt: "*He hasn’t asked.*", options: [
      { tag: 'Own it', text: "“It was me. On the record. I chose that.”",
        fx: { stat: { 'colin.bond': 1, 'lambda.standing': -1 }, flag: { colin: 'owned' }, log: "A page on a kitchen counter." },
        blocks: [
          { t: 'p', text: "“It was me,” Wes said. “On the record. I chose that.”" },
          { t: 'p', text: "Colin looked at him for a long time over the glasses he did not need. “Did the writer get anything wrong?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Then I am in the appalling position of a historian who has been accurately quoted.” He turned to the room. “Mr. Kincaid has a source’s conscience. We’ll discuss whether that’s a virtue on Monday.”" },
          { t: 'p', text: "In the doorway Drew let out a breath he had apparently been holding since the instrument number. At the sink Brick turned off the water. He looked at Wes for the first time that morning, and kept looking, and dried the clean cup." }
        ] },
      { tag: 'Curate', text: "“She had the yard. I told her what I saw in the yard.”",
        fx: { stat: { 'colin.bond': -1 }, flag: { colin: 'yard' }, log: "A page on a kitchen counter." },
        blocks: [
          { t: 'p', text: "“She had the yard,” Wes said. “I told her what I saw in the yard.”" },
          { t: 'p', text: "It was true. It was less than true, and the proof of that was lying on the counter by Tack’s plate: *told more than it can print.*" },
          { t: 'p', text: "Colin read the line again, though he had it by heart. “You saw a clipboard. Somebody *told* this person the rest.”" },
          { t: 'p', text: "His eyes went, without his meaning them to, to the doorway. To Drew, with his mug, and his father on the email list, and the folded printout he had buttoned into his pocket on Saturday. It was half a second. Drew saw it. So did Wes, who had to stand there drying a pot and watch a man get looked at for something Wes had done." }
        ] },
      { tag: 'Silence', text: "Say nothing. Dry the pot.",
        fx: { stat: { 'wes.temperFloor': 1 }, flag: { colin: 'silent', drewSuspected: true }, log: "A page on a kitchen counter." },
        blocks: [
          { t: 'p', text: "Sully handed him the pot. Wes took it and dried it, inside and out, with Teo’s towel." },
          { t: 'p', text: "Colin watched him do the whole thing. “I see,” he said. “You give Brick one word, and me none.”" },
          { t: 'p', text: "He picked the page up off the counter and went back up the stairs with it, and the bicycle clip went with him, ticking." },
          { t: 'p', text: "Rhett closed the laptop. He said it to Drew, lightly, and it was not light. “Your dad still on that email list, Lindquist?”" },
          { t: 'p', text: "Drew didn’t answer. He put his mug in the sink, on top of Brick’s clean cup, and left." }
        ] }
    ] },
    { t: 'p', text: "Tack scraped the last of his eggs together and spoke to the plate. “Paper didn’t get one thing wrong. I’d be more worried if it had.”" },
    { t: 'p', text: "He rinsed the plate and put it on the rack himself, which was against Teo’s system, and Teo let him." },
    { t: 'set', fx: { flag: { postRan: true } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
      { from: 'naveen', text: "the semicolon person is back and she has PAPERWORK", time: '7:31 AM' },
      { from: 'tanner', text: "who is this guy", time: '7:33 AM' },
      { from: 'juice', text: "can't talk. study table tmrw. reid says bring nothing", time: '7:36 AM' }
    ] },
    { t: 'p', text: "He had the page from the counter in his head by then, all of it, the way he kept a box score. Going down the walk to Jordan he noticed what he had done when Rhett first read it: before he had heard a single word that was in the post, he had listened for the one that wasn’t. She had kept a name off a page. It was not his to ask why." }
  ],
  next: 'cut_zeta_wed'
});
