PART('sully_wed', {
  title: "The Walk",
  location: "Briscoe Quad · 4 North, Sully and Tanner’s room; the hall",
  time: 'Wed Dec 2, 2009 · 12:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The door was open two inches. On four North that meant *come in* or *I forgot,* and with Sully it had always meant the first one." },
    { t: 'p', text: "A phone was going off on the desk. It was the cracked Razr, face up, buzzing itself in a slow circle and playing “Go Go White Sox” out of a speaker the size of a lentil. The screen said COLLEEN. Under that it said *3 missed.* It finished its circle and went quiet." },
    { t: 'p', text: "Sully was on the bottom bunk in shorts and the Sox hat, on top of the covers, with one arm over his eyes. Somebody had placed a wastebasket beside the bed with care, square to the frame, a clean liner in it. He was the color of the wall." },
    { t: 'p', text: "“Carmel.” He did not move the arm. “Don’t sit by me. I’m contagious. It’s the swine thing. Everybody’s got it. I’m a hero for staying in.”" },
    { t: 'p', text: "Wes had gone out with a nurse’s daughter, and he knew what a fever looked like. It looked wet, and it looked red. This was dry, and it was gray, and the hand lying open on the blanket was moving a little, on its own, like a thing in a current." },
    { t: 'p', text: "He took the other desk chair instead." },
    { t: 'p', text: "The other half of the room was Tanner’s, and it was a different country. The bed was made to a standard. A pocket Constitution sat on the pillow where another boy would have left a phone. Tanner was not there. His quarter-zip was over the back of his chair, the Southern Tide one with the fish on it, and when Wes moved it to sit down, it was still warm from a body. Somebody had set a wastebasket straight against a bed frame ten minutes ago, and heard the stairwell door, and gone." },
    { t: 'p', text: "“How long have you been like this?”" },
    { t: 'p', text: "“Like what? Gorgeous? Since birth. Ask my ma.” It came from under the arm. “Ask Colleen. No, don’t ask Colleen, she’s on a tear. Three times she’s called to say hi. Nobody’s got that much hi in them. That’s a welfare check with a ringtone.”" },
    { t: 'p', text: "“You could pick up.”" },
    { t: 'p', text: "“I could do a lot of things, Carmel. I could’ve played at Illinois.”" },
    { t: 'p', text: "Wes went out to the fountain to fill the cup off the desk. Juice was at the fountain already, with his glasses on and a BlackBerry in both thumbs. He did not look up from it." },
    { t: 'p', text: "“He’s paid through Sunday,” Juice said. “That’s all I’m saying. I’m not saying anything. Probability I’m saying anything: zero.”" },
    { t: 'p', text: "“Paid what?”" },
    { t: 'p', text: "“See, that would be me saying something.” He looked up then, for about as long as it takes to see whether a stove is on. Then he went into his room, and the lock turned." },
    { t: 'p', text: "Wes took the water back. Sully had got up on an elbow. He drank half of it, carefully, as if it were hot." },
    { t: 'p', text: "“I missed the Monday thing,” Sully said. “At the health place. Two Mondays ago. Reyes signed me in and I didn’t go. So now I got to go, and it’s got to be a person that walks me. She said. It can’t be me walking me. I’ve been found unreliable as a escort.”" },
    { t: 'p', text: "He grinned. There was nothing behind it today. It was like a porch light on a house with nobody home." },
    { t: 'p', text: "“And you got your history thing. Two-thirty. Don’t look at me like that, I know your whole schedule, I’m in love with you.” He lay back down. “Go on. Go learn about France. I’ll go tomorrow.”" },
    { t: 'p', text: "It was Wednesday. He had been going tomorrow since the sixteenth of November. Dani’s pink slip was in Wes’s coat pocket, *1:20 WED. FLU SHOT. YOU.,* and the building on the slip was the same building." },
    { t: 'choice', id: 'e1c5_sully', style: 'action', prompt: "*Lowell’s last full session is at 2:30. Your own flu shot is at 1:20, in the same building he needs walking to.*", options: [
      { tag: 'Waited', text: "Walk him over yourself. Wait as long as it takes.",
        fx: { stat: { 'sully.bond': 1, 'wes.grades': -1 }, flag: { sullyWalk: 'waited' }, log: "Wednesday. A wastebasket. Somebody walked him." },
        blocks: [
          { t: 'p', text: "Wes found the shoes under the bunk and set them on the floor by the bed, left and right." },
          { t: 'p', text: "“No,” Sully said. “You’ll miss the Russians.”" },
          { t: 'p', text: "“They’ll still be retreating at four.”" },
          { t: 'p', text: "“They’re *chasing,* Carmel. The French are retreating. Jesus. I listen.” He sat up, and waited for the room to agree with him about where it was. Then he held out one foot like a kid on a shoe-store bench, and Wes put the shoe on it and tied it. He had a little brother. It was not a new job." },
          { t: 'p', text: "“Double knot,” said Sully. “I got four sisters, I know what a double knot’s for.”" },
          { t: 'p', text: "The Razr started up again on the desk. COLLEEN. Sully looked at it until it stopped, and put it in his pocket without opening it." },
          { t: 'p', text: "On the north stairs he took the rail in both hands and went down one step at a time, and called it like a race." },
          { t: 'p', text: "“And they’re *off.* Sullivan breaks slow. Sullivan is *laboring,* folks, on the rail, he does not like this surface. Kincaid is alongside, a big horse, a kind horse, no speed whatever. At the third-floor landing it’s Sullivan by a *nose*—”" },
          { t: 'p', text: "He was out of breath by the second floor. He called it anyway, quieter, all the way down." }
        ] },
      { tag: 'The house', text: "Call the house. Tack and Colin walk their own.",
        fx: { stat: { 'lambda.standing': 1 }, flag: { sullyWalk: 'house' }, log: "Wednesday. A wastebasket. Somebody walked him." },
        blocks: [
          { t: 'p', text: "There was a house on Jordan Avenue with a way of doing this. It was older than the floor. Wes went out into the hall and called the bunker landline." },
          { t: 'p', text: "It rang twice." },
          { t: 'p', text: "“Tackett.”" },
          { t: 'p', text: "Wes gave it to him in four sentences: Sullivan, the bunk, the color, the appointment he had not kept. There was a short quiet on the line. It was the sound of a man standing up." },
          { t: 'p', text: "“I got him.”" },
          { t: 'p', text: "He was at the loading dock in eleven minutes, in Colin’s Corolla, with the heat on high and the Kentucky cap pulled down. He did not come up. Wes got the shoes on Sully and brought him down in the elevator, and Sully looked at the car through the dock doors for a while before he went out to it." },
          { t: 'p', text: "“This is an intervention,” Sully said, getting in. “This is an intervention with a Kentucky hat.”" },
          { t: 'p', text: "“It’s a ride, Sullivan. Seat belt.”" },
          { t: 'p', text: "Sully did the seat belt. Tack looked across him at Wes on the dock and lifted two fingers off the wheel. *Go on. Mine now.* The Corolla pulled out at the speed of a man driving somebody else’s car. Wes had forty minutes and a pink slip, and he walked to the same building by himself." }
        ] }
    ] }
  ],
  next: 'clinic'
});
