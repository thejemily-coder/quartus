// S4E10 the_number — "Vitals" — Hannah's Monday. The Briscoe north stair, the landing between three and four.
// Mon Apr 19, 4:52–5:14 PM. Wes; Hannah by phone (Forest lobby). Teo's 12:40 text (the house has it).
// m3 s4e10m3_order (the number first | the yelling first; both said inside two minutes). "Four." for two Mondays ("Accepted.").
// The shouting: "Where was your hand." "On my watch." Pulse: ninety-two. He says three pieces of Kelsey's verdict aloud
// (AFTERMATH thought for this scene: "take it out on some other girl"); "Four," again. "Is she right?" (opinion only because asked).
// c6 s4e10c6_hannah ★ (plain | breath | kelsey): "I'm in love with her." NO NAME. "I know. I counted." The December reminder as
// already said. "You can love two people, Wes. You can only be in love with one. That's the number." "Eat a thing with a fork."
// Saturday: she'll be at the race, the sober one. 5:14 text: four. that's a number. i'm not grading it. monday.
// NEVER: Caroline's name from either; "six"; Hannah angry; "corners"; a plan to tell Caroline; Dani named; April 2008's facts.
// Flags: hannahFour, toldHannahLove, s4e10Hannah. Stats: wes.want +2 (clamped at 20) on every c6 option.
PART('the_number', {
  title: "Vitals",
  location: "Briscoe Quad · the north stair, between three and four",
  time: 'Mon Apr 19, 2010 · 4:52 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had been in 4N-12 since eleven with the binder open on the desk at section one. He had read the first sentence of section one a number of times. It was about the purpose of a risk management plan." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Teo', items: [
      { from: 'teo', text: "heard. you ok. plate's in the oven regardless.", time: 'Mon 12:40 PM' }
    ] },
    { t: 'p', text: "So the house had it. It had taken two and a half hours to get from Rose Avenue to a kitchen on Jordan, and Teo had read it and turned on an oven." },
    { t: 'p', text: "He had not gone to his eleven-fifteen. He had not gone to the seminar at two-thirty either. He had sat at the desk in the clean shirt and listened to the floor come and go past his door. Twice somebody had slowed outside it and then walked on. He could not have said which of the two things he was ashamed of was making them slow down, the week or the morning. He supposed that by now it was the morning." },
    { t: 'p', text: "At ten to five he went out to the north stair and down half a flight to the landing between three and four, where he did his waiting, and sat on the top step under the light in its wire guard. It was Monday. He owed a number. He looked at the box where the number went, and then he called her instead." },
    { t: 'p', text: "She picked up on the second ring. Behind her there was a lobby: a vending machine dropping something, a door on a slow closer, girls." },
    { t: 'p', text: "“It’s Monday,” Hannah said. “You’re calling instead of texting. So it’s a number with a story.”" },
    { t: 'choice', id: 's4e10m3_order', style: 'dialogue', prompt: "*Two things to give her. One first.*", options: [
      { tag: 'The number', text: "“Four.”",
        fx: { flag: { hannahFour: true }, log: "Mon Apr 19. Called Hannah with the number for two Mondays: four. Then told her I yelled at Kelsey." },
        blocks: [
          { t: 'p', text: "“Four,” he said." },
          { t: 'p', text: "“For which week.”" },
          { t: 'p', text: "“Both. It was one week. It just had a Monday in the middle of it.”" },
          { t: 'p', text: "“One number for two Mondays.” There was a pause while she decided. He could hear her deciding; she did it with her breath. “Accepted. Don’t make it a habit.”" },
          { t: 'p', text: "She did not ask who. She never had. Four was a count of girls since the Sunday before last, and she took it as a count and wrote it down." },
          { t: 'p', text: "“That’s not the story, though,” Hannah said." },
          { t: 'p', text: "“No. I yelled at Kelsey this morning. On the steps of her building. In front of people.”" },
          { t: 'p', text: "“Yelled how.”" },
          { t: 'p', text: "“Once. Loud.”" },
          { t: 'p', text: "“Where was your hand.”" },
          { t: 'p', text: "“On my watch.”" },
          { t: 'p', text: "“Okay.”" }
        ] },
      { tag: 'The worst of it', text: "“I yelled at Kelsey this morning.”",
        fx: { flag: { hannahFour: true }, log: "Mon Apr 19. Called Hannah and told her first that I yelled at Kelsey. Then the number for two Mondays: four." },
        blocks: [
          { t: 'p', text: "“I yelled at Kelsey this morning,” he said. “On the steps of her building. In front of people.”" },
          { t: 'p', text: "The lobby went on behind her. She did not."  },
          { t: 'p', text: "“Yelled how.”" },
          { t: 'p', text: "“Once. Loud.”" },
          { t: 'p', text: "“Where was your hand.”" },
          { t: 'p', text: "“On my watch.”" },
          { t: 'p', text: "“Okay.” A breath. “And the number. I’m still collecting. I said I would.”" },
          { t: 'p', text: "“Four.”" },
          { t: 'p', text: "“For which week.”" },
          { t: 'p', text: "“Both. It was one week. It just had a Monday in the middle of it.”" },
          { t: 'p', text: "“One number for two Mondays.” There was a pause while she decided. “Accepted. Don’t make it a habit.”" },
          { t: 'p', text: "She did not ask who. She never had. Four was a count of girls since the Sunday before last, and she took it as a count and wrote it down." }
        ] }
    ] },
    { t: 'p', text: "“So you yelled,” Hannah said. It was not soft. It was the voice she used for reading a chart back to the person it belonged to. “That’s what you did. It’s enough to feel like garbage about, so feel like garbage. Don’t make it bigger than it was so you’ve got somewhere to hide.”" },
    { t: 'p', text: "“There’s a part I can’t put down,” he said. “When I did it. She was scared of me. For about a second. I was looking right at her and I watched it come.”" },
    { t: 'p', text: "“And then?”" },
    { t: 'p', text: "“And then it was gone. She picked up her bag. She said, *That’s what I thought,* and she went to class.”" },
    { t: 'p', text: "Hannah was quiet. She knew the night he was thinking of better than Kelsey ever would, and she did not bring it up." },
    { t: 'p', text: "“Yeah,” she said. “She would. You told her, right? About you. Then that’s the price of having told her. You’d still rather she knew.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Give me fifteen seconds.”" },
    { t: 'p', text: "He put two fingers under his jaw, as she had taught him, and found it, and counted against the second hand of the Hamilton. “Twenty-three.”" },
    { t: 'p', text: "“Ninety-two. You’re fine. You’re not good. You’re fine.”" },
    { t: 'p', text: "Someone came down from four in flip-flops with a laundry bag and stepped round him. He waited until the door on three had shut." },
    { t: 'p', text: "“She said some things. Before I yelled. I can’t get them to go anywhere.” He did not give her the whole speech. He gave her three pieces of it, in his own words, and they were worse in his own words. “She said I follow her around. The other one. That when she calls, I answer. That I’m a backup boyfriend who doesn’t get to be the boyfriend. I just get to watch. And then I take it out on some other girl.”" },
    { t: 'p', text: "He heard the last one as he said it. It went down the stairwell and he stopped talking." },
    { t: 'p', text: "“Four,” Hannah said." },
    { t: 'p', text: "She did not say it unkindly. It was only the number again." },
    { t: 'p', text: "“Is she right?”" },
    { t: 'p', text: "“About which part.”" },
    { t: 'p', text: "“Any of it.”" },
    { t: 'p', text: "“You’re asking, so I’ll say. She’s right about what it looks like from where she had to stand. I don’t know what it is. Neither does she. She’s guessing about the other girl.” The vending machine dropped something else. “She’s not guessing about you.”" },
    { t: 'p', text: "He sat on the step with the phone at his ear and looked at the cinder-block wall across the landing. Someone had written a phone number on it in pencil, years ago, and someone else had crossed out one digit." },
    { t: 'p', text: "There was a sentence. He had known its shape since a Monday in March, when it had broken in the middle of another sentence, on a rug. He had never said it. He had said its opposite, to a girl he loved, and she had quoted that back to him this morning. He had gone eight days and four girls without saying it. Hannah had asked him one thing last Monday, whether he was going to be honest with her this week, and he had said yeah." },
    { t: 'choice', id: 's4e10c6_hannah', style: 'dialogue', prompt: "*He has never said it to anyone.*", options: [
      { tag: 'Plain', text: "“I’m in love with her.”",
        fx: { flag: { s4e10Hannah: 'plain', toldHannahLove: true }, log: "Mon Apr 19, the north stair. I said it out loud for the first time, to Hannah: I'm in love with her." },
        blocks: [
          { t: 'p', text: "“I’m in love with her,” he said." }
        ] },
      { tag: 'All at once', text: "“It’s four. And I’m in love with her.”",
        fx: { flag: { s4e10Hannah: 'breath', toldHannahLove: true }, log: "Mon Apr 19, the north stair. I gave Hannah the number again and said it in the same breath, for the first time: I'm in love with her." },
        blocks: [
          { t: 'p', text: "“It’s four,” he said, “and I’m in love with her.”" },
          { t: 'p', text: "It came out in one breath, the number and the reason for the number, as you would read off a pulse and a pressure." }
        ] },
      { tag: 'Concede', text: "“Kelsey’s right about one thing. I’m in love with her.”",
        fx: { flag: { s4e10Hannah: 'kelsey', toldHannahLove: true }, log: "Mon Apr 19, the north stair. I told Hannah Kelsey was right about one thing, and said it for the first time: I'm in love with her." },
        blocks: [
          { t: 'p', text: "“Kelsey’s right about one thing,” he said. “I’m in love with her.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.want'] || 0) <= 18", then: [ { t: 'set', fx: { stat: { 'wes.want': 2 } } } ], else: [ { t: 'set', fx: { setStat: { 'wes.want': 20 } } } ] },
    { t: 'p', text: "He did not say a name. Hannah had never taken the name and did not need it." },
    { t: 'p', text: "Two floors down a door banged open against a wall and swung, and banged again, and settled. Neither of them said anything until it had finished." },
    { t: 'p', text: "“I know,” Hannah said. “I counted.”" },
    { t: 'p', text: "She was not surprised. She did not tell him it was good that he had said it, or bad, or late." },
    { t: 'p', text: "“I told you this in December. In a basement, with the lights on. I said I didn’t even know if I’d want to, you and me, and it didn’t matter, because I wasn’t going down that road while you were in love with somebody in Illinois. You said that wasn’t what it was. A minute later you said *Illinois* to the ceiling, and I said I was the place you could say it.” A beat. “I’ve been waiting about four months for you to catch up to a sentence I already used.”" },
    { t: 'p', text: "“I remember.”" },
    { t: 'p', text: "“I know you remember. You remember everything. You just don’t always let it mean anything.”" },
    { t: 'p', text: "He had thought that saying it would feel like setting something down. It did not. It felt like reading his own name off a list he had been told was somebody else’s. The girl he had just told was the one girl who had never once asked him to say it, and that was why it could be her." },
    { t: 'p', text: "He said the other thing, then, because it was also true and she ought to have both. “I told Kelsey I loved her this morning. Fifteen minutes before I yelled at her. I meant it. I still mean it.”" },
    { t: 'p', text: "“I believe that.”" },
    { t: 'p', text: "“So what is that.”" },
    { t: 'p', text: "“You can love two people, Wes. You can only be in love with one.” She said it plainly, as she had once named a broken collarbone on a snow hill. “That’s the number.”" },
    { t: 'p', text: "He let his head go back against the rail. The steel was cold through his hair." },
    { t: 'p', text: "“What do I do with it.”" },
    { t: 'p', text: "“I’m not your recovery room, Wes. I’m somebody you called.” Somebody called her name on her end, and she covered the phone and said *two minutes* and came back. “You say true things to people at the speed they can stand. You’re not there yet. You said it to me. That’s one.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I’ve got to go. I’m on the clock for a clinical. Eat a thing with a fork.” He could hear her picking up a bag. “And Wes. Saturday. I’ll be at the race. Marcus’s team is riding, and I told my floor I’d be the sober one. If you see me, say hi like a person.”" },
    { t: 'p', text: "“I will.”" },
    { t: 'p', text: "“Okay,” Hannah said, and closed the chart, and was gone." },
    { t: 'p', text: "He stayed on the landing. The light buzzed in its guard. He had said it, and the stairwell looked the same as before. There was a plate in an oven a quarter mile away." },
    { t: 'p', text: "The phone buzzed in his hand at 5:14." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "four. that's a number. i'm not grading it. monday.", time: 'Mon 5:14 PM' }
    ] }
  ],
  next: 'the_face'
});
