PART('floor_morning', {
  title: "Just What You Saw",
  location: "Briscoe Quad · the fourth-floor hall; the RA office on three; the north dock",
  time: 'Fri Oct 9, 2009 · 6:25 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By twenty-five past six the fourth floor knew. Nobody had told it. Doors stood open that were never open before nine. The hall had the sound of a building where people are awake and keeping still." },
    { t: 'p', text: "Wes came down it with the navy sweatshirt under his arm. He had not put it down since the dock. He was going to wash." },
    { t: 'p', text: "Dani had gone up to five to dress. She had said twenty minutes. She had said it twice, from the stairs, and waited until he answered." },
    { t: 'p', text: "Tanner’s door was shut. It was the only one on the north side that was. There was a line of light under it." },
    { t: 'choice', id: 'e5m7_tanner', style: 'action', prompt: "*A door at 6:30.*", options: [
      { tag: 'Knock', text: "Knock.",
        fx: { flag: { tannerDoor: 'knocked' }, log: "Knocked on Tanner’s door." },
        blocks: [
          { t: 'p', text: "He knocked twice, with one knuckle." },
          { t: 'p', text: "The door opened four inches. Plaid pajama pants, and a face above them that had been crying or praying. With Tanner it was one face. He had his right hand closed, down at his side." },
          { t: 'p', text: "Wes had not said a word yet." },
          { t: 'p', text: "“I didn’t see anything, man.”" },
          { t: 'p', text: "Wes had not asked him whether he had seen anything. He had not asked him anything at all. He stood there with his own question still in his mouth. It had been *are you up.*" },
          { t: 'p', text: "The door shut. Tanner did it gently, with both hands, so that the latch made no noise." }
        ] },
      { tag: 'Pass', text: "Don’t.",
        fx: { flag: { tannerDoor: 'passed' }, log: "Let Tanner keep his door shut." },
        blocks: [
          { t: 'p', text: "He did not knock. A man was entitled to a shut door at half past six." },
          { t: 'p', text: "The light under it went out as he passed." }
        ] }
    ] },
    { t: 'p', text: "Juice’s door was open. He was on his bed with his shoes on. He was dressed, in a white shirt, and it was yesterday’s. He had his glasses on. His flashcards were fanned in one hand like a hand of euchre, and he was not reading them. The left cuff of the shirt had been scrubbed with something. It was still wet." },
    { t: 'p', text: "He looked up." },
    { t: 'p', text: "“Was he breathing?”" },
    { t: 'p', text: "Wes stopped in the doorway. Nobody had told Juice who. Wes had not said a name on this floor to anyone." },
    { t: 'p', text: "Juice heard it. “I mean. I heard. Somebody said.” He took the glasses off, and looked at them, and put them back on." },
    { t: 'p', text: "“He was breathing.”" },
    { t: 'p', text: "“What—” Juice stopped, and started again, more slowly. “How many?”" },
    { t: 'p', text: "“Six.”" },
    { t: 'p', text: "Juice Park did his math out loud. He had done it out loud since August, about orgo and about girls and about the odds of a parking pass. He did this one with his mouth shut. Then he looked down at the cards." },
    { t: 'p', text: "Wes looked at the cuff. He went on down the hall." },
    { t: 'card', kind: 'location', text: "The fourth-floor bathroom" },
    { t: 'if', cond: "f.sixAM === 'nobody'", then: [
      { t: 'p', text: "He had washed them once already, on three, for four minutes. He did it again. This time he went to the elbow." }
    ], else: [
      { t: 'p', text: "He hung the sweatshirt on a stall door and ran the hot tap and went to the elbow. It was how his father did it." }
    ] },
    { t: 'p', text: "Sully came in. He was still in lineup shorts, with the knee taped. Nobody had gone to Jordan. He took the next sink and did not turn it on." },
    { t: 'p', text: "“They’re gonna take a statement,” he said. He kept it low. “There’s a cop on three already. My old man says: what you saw, in order, and not one thing you think. Guy who guesses in a statement owns the guess.”" },
    { t: 'p', text: "Wes worked the soap up his forearm." },
    { t: 'p', text: "“But what you *saw,* you say all of it.” Sully was looking at him in the mirror. He did not call him Carmel. “Don’t tidy. People tidy. They think they’re helping.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I’m serious.”" },
    { t: 'p', text: "“I know you are.”" },
    { t: 'p', text: "He had heard Sully serious once before, on a Saturday, for the length of one sentence about a team. This was longer. Sully pulled four paper towels and held them out, and waited until Wes took them." },
    { t: 'card', kind: 'location', text: "The RA office, third floor" },
    { t: 'p', text: "The plate on her shirt said R. PURCELL. She was Indiana University Police, and about forty, and she had been up longer than he had. She had a clipboard. She had taken the RA’s desk, under a corkboard of fire-drill maps. On the file cabinet there was a fish tank with one fish in it. Somebody had fed it; the flakes were still on the water." },
    { t: 'p', text: "She was kind. She did not make a show of it. She asked him to sit, and he sat, with the sweatshirt folded on his knee." },
    { t: 'p', text: "What time did he find him? Twenty past five, by the watch. Who was there? His roommate, Isaiah Booker, 4 North. Did he know him?" },
    { t: 'p', text: "“Since Tuesday. The laundry room. About twenty minutes.”" },
    { t: 'p', text: "“What’d you make of him?”" },
    { t: 'p', text: "“He was folding somebody else’s clothes.”" },
    { t: 'p', text: "She wrote that down. He had not expected her to." },
    { t: 'if', cond: "f.owen === 'room'", then: [
      { t: 'p', text: "“The medic said there was a card on him. With your name.”" },
      { t: 'p', text: "It was in his back pocket. He put it on the desk: a square of cardboard, capitals, a bear on the reverse. She turned it around with one finger." },
      { t: 'p', text: "“This your handwriting?”" },
      { t: 'p', text: "“Yes, ma’am.”" },
      { t: 'p', text: "“If anything what?”" },
      { t: 'p', text: "“If he got locked out.”" },
      { t: 'p', text: "She looked at it a moment longer. Then she slid it under the clip. “That goes with his things. His mother’s going to want to know whose it is.”" }
    ] },
    { t: 'p', text: "She turned a page back. “I’ll tell you what I have, so you don’t get it off a stairwell. Somebody at his fraternity called us themselves, ten past six. They had a study table last night. Dry. He left about eleven-thirty, on his own, sober. His roommate’s home sick.” She rested the pen. “Kids go back to the room and keep going alone. We see it.”" },
    { t: 'p', text: "She wasn’t lying, and she wasn’t stupid. It was the likeliest thing. She had seen it, and more than once, and some of those kids had not been breathing." },
    { t: 'p', text: "“Anything else you noticed?”" },
    { t: 'choice', id: 'e5c8_statement', style: 'dialogue', prompt: "*“Anything else you noticed?”*", options: [
      { tag: 'The facts', text: "Time, breathing, the call. What she asked for.",
        fx: { flag: { statement: 'facts', hasSweatshirt: true }, log: "Gave a statement to IUPD." },
        blocks: [
          { t: 'p', text: "He gave it to her in order, the way he had given it once already that morning, and the numbers came out the same." },
          { t: 'p', text: "She wrote it as he said it, and read it back, and he signed where she put her finger." },
          { t: 'p', text: "“That’s clean. Thank you, Wes.”" },
          { t: 'p', text: "It was a true statement. It fit inside the one she already had, with room to spare. The sweatshirt had been on his knee the whole time. She had taken it for his." }
        ] },
      { tag: 'What he saw', text: "All of it. The number on the palm. The side he was lying on. The blood.",
        fx: { stat: { 'case.owen': 2, 'wes.exposure': 1, 'strickland.grudge': 2 }, flag: { statement: 'palm', hasSweatshirt: true }, log: "Gave a statement to IUPD." },
        blocks: [
          { t: 'p', text: "He gave her the times first. Then he did not stop." },
          { t: 'p', text: "“There was a number on his palm. Fourteen, in Sharpie, Roman. He was on his side with a sweatshirt under his head before we got there, and it wasn’t his. And the blood was dry.”" },
          { t: 'p', text: "Her pen stopped. It started again." },
          { t: 'p', text: "“On his side.”" },
          { t: 'p', text: "“Yes, ma’am.”" },
          { t: 'p', text: "“You’re sure you didn’t—”" },
          { t: 'p', text: "“I’m sure.”" },
          { t: 'p', text: "She wrote it. It took her three lines, and she did not shorten it. She read it back to him, and he signed where she put her finger." },
          { t: 'p', text: "“That’s helpful,” she said. She said it carefully." },
          { t: 'p', text: "The sweatshirt had been on his knee while he said the word. She had taken it for his. She did not ask where the other one had got to, and he did not tell her. He did not know why." }
        ] }
    ] },
    { t: 'p', text: "She needed his roommate next. He walked her up." },
    { t: 'p', text: "Teo was in the hall on four, coming back from the showers with a towel on his neck. He saw the uniform come through the fire door. He put his back against the wall. His student ID was out before she had looked at him, held in two fingers at the height of his chest." },
    { t: 'p', text: "“Morning,” Purcell said." },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "She glanced at the card, since it was being shown to her, and went on reading door numbers." },
    { t: 'p', text: "“Yes, ma’am,” Teo said again, to her back." },
    { t: 'p', text: "Teo Villarreal stood in front of things. He had said *hands in your pockets* to Wes twice this fall, and been obeyed twice. Wes had never once seen him small. He was small now. He stood against the cinder block until Isaiah’s door had shut behind her." },
    { t: 'p', text: "Then he put the ID away. He did not look up." },
    { t: 'p', text: "“Don’t.”" },
    { t: 'p', text: "Wes didn’t." },
    { t: 'p', text: "Isaiah gave his statement with the door open, sitting on the lower bunk, in the voice he kept for the press. It took six minutes. He did not mention a rail." },
    { t: 'card', kind: 'time', text: "7:31 AM" },
    { t: 'p', text: "The television in the lounge had left Oslo. It had a live picture of the moon on it now, gray and close, with a clock running down in one corner. NASA was about to fly a rocket into it to look for water." },
    { t: 'p', text: "Five of them were on the people’s couch. Naveen had the end by the window, with the MacBook shut on his knees." },
    { t: 'p', text: "“They’re bombing the moon,” he said, to nobody. “Today. Of course today.”" },
    { t: 'p', text: "Nobody took it up. Lincoln had the notebook, and he did not open it. The clock in the corner ran out. On the screen nothing happened that anyone could see." },
    { t: 'p', text: "Isaiah was not on the couch. He was down the hall with his door open, on the lower bunk, with the ball on his chest. He was looking at the slats." },
    { t: 'card', kind: 'location', text: "The north dock · 7:45 AM" },
    { t: 'p', text: "Brick’s truck was in the fire lane with the engine running. The sky over the lot had gone gray." },
    { t: 'p', text: "Tack got out of the passenger side with the thermos. He had the Kentucky cap on. He came up the dock steps slowly and stopped one below Wes." },
    { t: 'p', text: "“Catcher. You get his airway?”" },
    { t: 'p', text: "“He was on his side. I kept him there.”" },
    { t: 'p', text: "“That’s all there is. That’s the whole job.”" },
    { t: 'p', text: "He unscrewed the cap and poured it full and held it out. “Drink it like it owes you.”" },
    { t: 'p', text: "Wes drank it. It was black, and it had been made by a man who measured nothing. Tack looked at the jeans. He looked at the watch. He didn’t say anything nice." },
    { t: 'p', text: "“I’ll be on the porch,” he said. “All day.” It was not an invitation. It was a location, in case one was wanted." },
    { t: 'p', text: "Brick had stayed behind the wheel. The window was down. There was no whistle around his neck." },
    { t: 'p', text: "“Lineup’s off today.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "Brick kept his eyes on the windshield. “They take him to Bloomington Hospital?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "He nodded. It was the nod of a man who knew which bench was by which door." },
    { t: 'p', text: "“He was breathing when they got him.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Then somebody did one thing right.”" },
    { t: 'p', text: "He put it in gear. Tack set the thermos down on the top step, next to Wes’s boot, and left it there, and got in." },
    { t: 'if', cond: "f.sixAM !== 'hannah'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "you eating?", time: 'Fri 8:02 AM' }
      ] },
      { t: 'p', text: "He looked at it. He did not answer it." }
    ], else: [
      { t: 'p', text: "At eight he had not eaten. He had been told eight." }
    ] },
    { t: 'p', text: "He had the cap of a thermos in one hand. Under his other arm he had a navy sweatshirt, inside out, folded. Nobody had asked him for it all morning. He had not offered it once. He stood on the dock and held it." }
  ],
  next: 'cut_mass'
});
