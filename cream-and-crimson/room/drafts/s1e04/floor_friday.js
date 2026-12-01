PART('floor_friday', {
  title: "Rule One",
  location: "Briscoe 4 · the mall · Tenth Street",
  time: "Fri Oct 2, 2009 · 6:40 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Juice came back from Zeta at twenty to seven with green frosting on his cuff. “I had two pieces,” he said, from the doorway. He pushed his glasses up. “It was a grief environment.”" },
    { t: 'p', text: "He did not do the four seconds. He had done them once, to himself, on the walk back, and he was not going to do them out loud." },
    { t: 'p', text: "Wes had the laptop open on the desk. Facebook at dinnertime was a wall of Chicago." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'status', from: 'Megan Dwyer', text: "is speechless. Rio??? RIO???", time: '12:58pm' },
      { kind: 'status', from: 'Pat Gallagher', text: "is not surprised. well. there goes my dad’s weekend", time: '1:20pm' },
      { kind: 'status', from: 'sully', text: "is FINE. chicago still has the sox. (the sox are in third)", time: '2:15pm' }
    ] },
    { t: 'p', text: "There were forty of them, and it wasn’t his city. He knew two people it belonged to. One had sent him two question marks before noon. The other had cut a cake." },
    { t: 'choice', id: 'e4m3_chicago', style: 'phone', prompt: "*Forty statuses. It isn’t his city.*", options: [
      { tag: 'Her', text: "To CORRECTIONS DESK: “Sorry about Chicago.”",
        fx: { stat: { 'caroline.bond': 1 }, flag: { wesTexted: true, chicago: 'her' }, log: "Texted the desk about Chicago." },
        blocks: [
          { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
          { t: 'p', text: "He had never started one. He typed three words and looked at them a while, and sent them before he could improve them." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "Sorry about Chicago.", time: '6:46 PM' }
          ] },
          { t: 'p', text: "Nine minutes. He counted those, too." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Correction: Chicago is fine. Chicago has been losing since 1871 and has had practice.", time: '6:55 PM' },
            { from: 'CORRECTIONS DESK', text: "Thank you.", time: '6:55 PM' }
          ] },
          { t: 'p', text: "The second one was not house style. It had no desk in it. Two words, a capital and a period, from a person." }
        ] },
      { tag: 'Him', text: "“Juice. If you see Reid, tell him I said sorry about Chicago.”",
        fx: { flag: { chicago: 'reid' }, log: "Sent condolences across Jordan Avenue." },
        blocks: [
          { t: 'if', cond: "s['reid.radar'] > 0", then: [ { t: 'set', fx: { stat: { 'reid.radar': -1 } } } ] },
          { t: 'p', text: "Juice uncapped a pen with his teeth and wrote it on the heel of his hand, under *ORGO QUIZ.* “Sorry about Chicago. From Kincaid. He’s gonna like that.” He looked at the hand. “Why don’t you just text him?”" },
          { t: 'p', text: "“I don’t have his number.”" },
          { t: 'p', text: "“Huh,” said Juice, who had it on two devices." }
        ] },
      { tag: 'Leave', text: "Nothing. It isn’t his city.",
        fx: { flag: { chicago: 'none' }, log: "Closed the laptop on Chicago." },
        blocks: [
          { t: 'p', text: "He closed the laptop on forty statuses. Juice was already telling the hall." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "9:10 PM · the mall" },
    { t: 'p', text: "*Zombieland*, opening night, the 9:40. Isaiah had left at 8:40 for his nine o’clock, towel on his neck: “Tell me who lives.” That left eight for one row. Dani had come off the desk at eight, and she sat between Wes and Teo with a large Coke that was ninety percent ice." },
    { t: 'p', text: "In the lobby, first, Juice did business beside the claw machine. He had his glasses on. He took them off for parties and wore them to work. He had a zippered pencil case, the clear-fronted kind a fourth-grader keeps a protractor in, and three customers: two guys from Briscoe 3 and one from his lab. Bills went in folded small, and the zipper went an inch and back. He checked each one off on the BlackBerry." },
    { t: 'p', text: "“It’s not dealing,” he said to Wes, who hadn’t said anything. “It’s a pharmacy with a waitlist.” The Curve buzzed. He checked it for the little D and the little R, like a man taking a pulse. “Midterms are in two weeks. I’m basically the Red Cross.”" },
    { t: 'p', text: "He turned the case toward the floor’s end of the lobby, out of pure hospitality." },
    { t: 'p', text: "“Jason.” Dani said it at volume, across a multiplex, with the Coke in her fist. “I am *on scholarship.* I will take that case and I will put it in the *Icee machine.*”" },
    { t: 'p', text: "Two families turned around. Juice beamed at her. He liked her enormously for it; you could watch it happen. Then he sold one to the usher." },
    { t: 'p', text: "Naveen had the camcorder up. It had been pointed at the claw machine for some time. “For the record,” he said, and lowered it. He didn’t say whose." },
    { t: 'p', text: "Somebody opened the doors on the early show, and “For Whom the Bell Tolls” came out into the lobby with screaming under it." },
    { t: 'p', text: "The movie turned out to be a list of rules. A kid numbered the ways to stay alive, and they came up on the screen in white letters. By the time the last bus let them off on Tenth Street the floor was speaking in them." },
    { t: 'p', text: "Sully came off the curb half a step behind his own leg. “Rule one: cardio,” he said, before anyone could decide not to say it. “I’m dead in the first reel. Bury me in the shorts.”" },
    { t: 'p', text: "Lincoln had the notebook out under a streetlight. “Rule thirty-two. Enjoy the little things. This is not a joke. Why did they laugh?”" },
    { t: 'p', text: "“Because it’s true,” Naveen said." },
    { t: 'p', text: "Lincoln wrote that down as well. “*STRONG AUDIENCE.*”" },
    { t: 'p', text: "Tanner had been quiet since noon. He walked on the street side with the blazer buttoned, and he said one thing all night, low, to Wes. “I almost said a thing today. In a room.” A Civic went by with its windows down and “Whatcha Say” coming out of it. He watched it go. “I’m glad I’m slow.”" },
    { t: 'p', text: "Teo dropped back beside Wes past the library. He had the sheet in his fist. It had lived in a back pocket for two weeks. Tonight he was just carrying it." },
    { t: 'p', text: "“Two hundred by Monday. I got sixty-one.”" },
    { t: 'p', text: "Wes heard the number. He had counted his own wallet in a basement eleven days ago and got the same one. He kept that to himself. It wasn’t the same sixty-one." },
    { t: 'p', text: "“I’m not asking you,” Teo said. “I’m saying it out loud to see what it sounds like.”" },
    { t: 'p', text: "“What’s it sound like?”" },
    { t: 'p', text: "“Like a door, Kincaid.” He folded the sheet once more than it wanted to go. “I just don’t know which side I’m on.”" },
    { t: 'p', text: "Dani was ten yards ahead, and she didn’t turn around. “I can hear you two. Region ears.”" },
    { t: 'p', text: "“Then hear this: mind your own.”" },
    { t: 'p', text: "“Never.” She cracked a piece of ice." },
    { t: 'card', kind: 'time', text: "12:20 AM · Briscoe" },
    { t: 'p', text: "The floor went up in the elevator, arguing about rule two. Dani lived on five and didn’t wait on machinery. She had the stairwell door open on her hip." },
    { t: 'if', cond: "f.daniDefined === 'yes'", then: [
      { t: 'p', text: "“Saturday. You’re mine at eight. Wear the gray one.”" }
    ], else: [
      { t: 'p', text: "“Saturday. Come find me after eight. Wear the gray one.”" }
    ] },
    { t: 'p', text: "“There’s a kid coming.”" },
    { t: 'p', text: "“What kid?”" },
    { t: 'p', text: "“A brother’s. She’s four.”" },
    { t: 'p', text: "The door stayed where it was. “…A four-year-old. On *four.* With Sullivan.” He watched it arrive on her face: pure joy, the kind she usually made you work for. “I’m signing her in *myself.*”" },
    { t: 'p', text: "The door shut on its closer. He could hear her on the stairs, taking them two at a time." }
  ],
  next: 'cut_night'
});
