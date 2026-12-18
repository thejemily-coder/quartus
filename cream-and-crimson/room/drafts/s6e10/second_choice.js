// S6E10 second_choice — "Second Choice" — TIER-1 (sc 17; Group B; target ~1,900). DECISIONS PIPER SEES IT: THE MID STEP; S6E10-3; -B1.
// Sun Oct 31, 2010, 2:40 – 4:05 PM. Lambda Nu, the front steps; Jordan Avenue in daylight. Trick-or-treaters are costumes in passing only.
// Piper, in private, PLAIN: not angry, not hurt, not cold. What she saw (the cup; "My dad hands a wrench like that."); then, in the sheet's
// exact words (group A quotes them in not_you): "I'm not going to waste my time being jealous about it, because I know what this is. But I'd
// appreciate not being reminded to my face that I'm your second choice." / "It's her. I'm not asking you." / "Be friends. Be weirdly close
// friends. I'm not going to police you. Just remember you were open to more than sex with me, and part of it is this kind of stuff. Someone
// else, in front of me, is a different thing." Then c12. Then THE GUILT BEAT (the episode's): fourteen hours; she thinks the worst of it
// is a cup. He does not tell her. She stays the hour; "You're still a seven. The room's just got furniture in it now."
// c12 s6e10c12_second (sorry | right | what) -> s6SecondChoice. Every option is TRUE; "you're not second" does not exist.
// Fixed: s6MidStep. No stat.
// ORDER NOTE: the second passage is placed BEFORE c12 so that the *right* option ("the part about what I was open to") has its referent.
// KNOWLEDGE: she is certain WHO; she does not suspect anything physical and assumes "can't be with" means not at all; she has never heard
//   Nicole's line about the cup (the echo is the reader's); Nana Lou's scoring is used with no E9 number reused except "seven", once.
// NEVER: Piper angry, hurt, cold or pleading; a lie or a confession from Wes; the dinner (E11); Caroline run down; a child described
//   beyond a costume; anything sexual in or near the trick-or-treaters.
PART('second_choice', {
  title: "Second Choice",
  location: "Lambda Nu · the front steps",
  time: 'Sun Oct 31, 2010 · 2:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "In daylight the house looked like a place where something had been spilled. There were cups in the hedge. Somebody’s boater was on the porch rail with a dent in the crown." },
    { t: 'p', text: "The neighborhood families brought their small children up Jordan on Halloween afternoon, to the fraternity porches, because the fraternities always overbought. Teo had bought for two hundred. The bowl was a steel mixing bowl from the kitchen, and it sat on the top step with Wes beside it in jeans and a sweatshirt. An astronaut had been by. So had a pumpkin with legs, which had needed help with the stairs." },
    { t: 'p', text: "Piper came up the walk at twenty to three. She had slept from six until one. She was in the gray station hoodie, with her hair flat on one side, and she had a coffee from the gas station on Tenth. She did not hold it out to him. It was hers." },
    { t: 'p', text: "She sat down on the step below his, sideways, with her back against the rail post. A cowboy came up the walk with a pillowcase. She took a handful out of the bowl and gave him three pieces, one at a time, and told him the hat was doing most of the work. A bumblebee and a second, smaller cowboy got the same. Then the walk was empty, and she turned the coffee around in her hands." },
    { t: 'p', text: "“I’m going to say a thing,” Piper said. “It’s not a fight. I slept on it, and it’s still the same size, so I’m saying it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Last night. About ten after ten. She was talking to Halloran and two guys, and you came by behind her with the ice.” She said it in her own voice, not the booth’s, and without any heat in it. She might have been reading it off a sheet. “She held her cup out sideways. She didn’t look. You took it and drank and gave it back, and she didn’t look then either. Neither of you did.”" },
    { t: 'p', text: "He had not known that she saw it. He had hardly known that he did it. He sat with the bowl against his knee and felt it arrive." },
    { t: 'p', text: "“My dad hands a wrench like that,” Piper said. “He puts his hand out under a car and Ricky puts the nine-sixteenths in it and nobody says nine-sixteenths. It takes about nine years. You two’ve had what, one?” She drank some coffee. “That’s the coffee. Tuesday’s coffee. The one you walked over in a windstorm to tell me about. I got to watch it.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“You told me the truth about it. I want that on the board. You said sharing, and it was sharing. I just hadn’t seen what sharing looked like.” She looked out at the street. “I’m not going to waste my time being jealous about it, because I know what this is. But I’d appreciate not being reminded to my face that I’m your second choice.”" },
    { t: 'p', text: "A minivan went by slowly, looking for a house number." },
    { t: 'p', text: "“It’s her,” Piper said. “The one from my car, on the first. I’m not asking you. I’ve got a rule about not asking, and I can count. I counted a porch and a Thursday and a coffee, and last night I counted a cup. I’m just telling you I’m done pretending I haven’t added it up. You don’t have to do anything with your face.”" },
    { t: 'p', text: "He did nothing with his face. She had not asked, and so there was nothing to answer. He did not tell her she was wrong, because she was not, and he had told her he would not lie." },
    { t: 'p', text: "“She’s fine, by the way,” Piper said. “I’m not mad at her. She’s very good at it. She said three sentences to me last night and they were better than anything my house has said to me since August.” She put the coffee down on the step between her feet. “So here’s the rest, and then I’m going to hand out candy. Be friends. Be weirdly close friends. I’m not going to police you. Just remember you were open to more than sex with me, and part of it is this kind of stuff. Someone else, in front of me, is a different thing.”" },
    { t: 'p', text: "He had heard it, all of it, in the order she had said it. She had been saying *second* about herself since the seventeenth, and cheerfully. She had said it in a booth voice so that nobody else would get to say it first. This was the first time she had said that it could be done to her badly. She had not raised her voice to say it." },
    { t: 'choice', id: 's6e10c12_second', style: 'dialogue', prompt: "She has said what she saw, and what she is asking for. She has not asked you a single question.", options: [
      { tag: 'Apologize', text: "“I’m sorry. You shouldn’t have had to stand there for it.”",
        fx: { flag: { s6SecondChoice: 'sorry' }, log: "Sun Oct 31, the front steps. Piper told me plainly what she saw Saturday and what she won't be reminded of. I told her I was sorry she had to stand there for it." },
        blocks: [
          { t: 'p', text: "“I’m sorry,” Wes said. “You shouldn’t have had to stand there for it.”" },
          { t: 'p', text: "“No. I shouldn’t.” She nodded, once. “Thank you. That’s the right size of sorry. Don’t make it any bigger, or I’ll have to take care of it, and I’ve been up since one.”" },
          { t: 'p', text: "“I heard the rest too.”" },
          { t: 'p', text: "“I know you did. You do this thing with your ears.”" }
        ] },
      { tag: 'Take it', text: "“You’re right. And I heard the part about what I was open to.”",
        fx: { flag: { s6SecondChoice: 'right' }, log: "Sun Oct 31, the front steps. Piper told me plainly what she saw Saturday and what she won't be reminded of. I told her she was right, and that I heard what I'd been open to." },
        blocks: [
          { t: 'p', text: "“You’re right,” Wes said. “And I heard the part about what I was open to.”" },
          { t: 'p', text: "She turned her head and looked at him properly for the first time since she had sat down. She was checking whether he had only repeated it." },
          { t: 'p', text: "“Okay,” Piper said. “You did hear it. Most guys hear the first half and start defending the friend.” She picked the coffee back up. “You asked me twice. On a fire escape. I’m not the one who made this a thing with a front door. I just want it to act like one.”" },
          { t: 'p', text: "“It should.”" }
        ] },
      { tag: 'Ask', text: "“Tell me what you saw. I want it exactly.”",
        fx: { flag: { s6SecondChoice: 'what' }, log: "Sun Oct 31, the front steps. Piper told me plainly what she saw Saturday and what she won't be reminded of. I asked her to tell me exactly what she saw." },
        blocks: [
          { t: 'p', text: "“Tell me what you saw,” Wes said. “I want it exactly.”" },
          { t: 'p', text: "She did not ask why. She gave it to him as she would have given a caution to a booth." },
          { t: 'p', text: "“Ten-twelve. I looked at your hall clock after. I’m at the mantel with Sullivan, eight feet off, maybe nine. She’s got her back to the room. You come along behind her with the bag on your left hip. Her right hand comes out, about here.” She held her own hand out level, from the step, without looking at it. “Cup in it. You take it with your right. You drink. You put it back in her hand and her fingers close. She finishes her sentence. Two seconds. You never broke stride, and she never turned her head.” She took her hand back. “I’ve seen pit stops with more eye contact.”" },
          { t: 'p', text: "“I didn’t know I did it.”" },
          { t: 'p', text: "“I know you didn’t,” Piper said. “That’s the part. If you’d known, it’d be a different conversation. I heard the rest land too, so you don’t have to say it.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6MidStep: true } } },
    { t: 'p', text: "She was sitting on his front steps, a step below him, being fair to him." },
    { t: 'p', text: "Fourteen hours ago he had been on his knees on a rug in the library. The library was the second window on the floor above her head. If she had tipped her head back against the rail post she could have counted to it. She thought the worst of it was a cup. She had built the whole thing correctly out of a porch and a Thursday and a coffee, and she had stopped one floor short, because she believed what he had told her at her car. She thought *can’t be with* meant not at all." },
    { t: 'p', text: "He had promised not to lie to her. He had not lied to her. He had not said one false sentence to her since the day he promised, and he could have gone back through every one of them and checked. He understood now, with nothing in the way, what that promise was worth. It was worth exactly as much as what he left out of it. She had said she would hold him to the letter. He had kept the letter, and she was sitting on his steps thanking him for it." },
    { t: 'p', text: "He did not tell her." },
    { t: 'p', text: "The sentence was there. It was a short one. He looked at it, and he knew what it would cost him. He knew that was not the same as what it would cost her, and that he was choosing by the first number. He sat on the step with the bowl against his knee and kept his mouth shut, and nothing about the afternoon made that any better than it was." },
    { t: 'p', text: "A small ghost had come up onto the bottom step, with a pillowcase. Piper had her elbows on her knees and was asking it what it was supposed to be." },
    { t: 'p', text: "“A *ghost,*” the ghost said." },
    { t: 'p', text: "“I can see the sheet. I mean whose. You’ve got to be somebody’s ghost. That’s the whole job.” She put three pieces in the pillowcase, one at a time. “Think about it. Come back next year with a name.”" },
    { t: 'card', kind: 'time', text: "3:15 PM" },
    { t: 'p', text: "She stayed the hour. She had not said she would. She moved up onto his step and put the bowl between them, and they worked it together. He handed, and she talked." },
    { t: 'p', text: "She scored the costumes out loud as they came up the walk, as her grandmother would have, without lowering her voice. A firefighter was a six, and the six was for the boots. A princess was a four. “It’s a store one, she didn’t build anything.” Then the princess said thank you without being told, and went to a five on the spot. A box painted like a washing machine, with legs, was a nine. Piper stood up for it. A very small lion fell asleep on a father’s shoulder halfway up the walk and was given a number anyway, and candy for later." },
    { t: 'p', text: "“You do one,” she said, and pointed with her chin. A robot was coming, in a good deal of foil." },
    { t: 'p', text: "“Seven,” Wes said." },
    { t: 'p', text: "“You can’t give a seven. It’s taken. You’re sitting on it.”" },
    { t: 'p', text: "“Eight, then.”" },
    { t: 'p', text: "“For *foil?* You’re soft.” She gave the robot its three pieces. “They’re going to walk all over you, Lambda. In a classroom. Thirty of them. I want to stand in the back and watch.”" },
    { t: 'p', text: "Sully came out at half past three and sat on the rail, and disputed two of her scores, and lost both. Teo came out to check the level in the bowl. He looked at the two of them on the step, and went back in, and came out with a second bag." },
    { t: 'p', text: "It was easy. It was as easy as it had been on a roof in May. He noticed that, and he noticed what it was sitting on top of, and he handed a Kit Kat to a cat." },
    { t: 'p', text: "At four she stood up and knocked the leaves off the seat of her jeans. She had a production cut due Monday, she said, and a nap she was owed by the university. She looked into the bowl and took one piece, a peanut butter cup, and put it in the hoodie pocket." },
    { t: 'p', text: "“For Jo. She’ll say she doesn’t want it.” She looked down at him. The sun was behind her, and he could not see much of her face. “You’re still a seven, Lambda. The room’s just got furniture in it now.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Yeah. I heard that.”" },
    { t: 'p', text: "She did not kiss him. She had kissed him on these steps under a light the night before, in front of a window, and today she did not. She put her hand on the back of his neck instead and squeezed it once, hard, as a person does to a dog or a brother or somebody she intends to keep. Then she went down the walk with her hands in the hoodie pocket. Both of those were information, and he sat there with both." },
    { t: 'p', text: "Above him the library window had the sun on it. A pirate was coming up the walk. He picked up the bowl." }
  ],
  next: 'a_horse'
});
