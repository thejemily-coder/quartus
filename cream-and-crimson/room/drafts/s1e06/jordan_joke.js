PART('jordan_joke', {
  title: "Not for Me",
  location: "North Jordan Avenue · the east sidewalk, walking north to the stadium",
  time: "Sat Oct 17, 2009 · 6:05 PM",
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Jim had taken Nora and Teddy on ahead to find the seats, with the sign rolled under his arm like a set of films. The rest of them walked north up the east sidewalk of Jordan at six, in a crowd going the same way, the sun low and orange behind them and the cold already coming up out of the ground." },
    { t: 'p', text: "Teo on the curb side, hands in his jacket. Sully limping as if it were a style. Lincoln with the Nikon around his neck, shooting nothing, scoring everything. And Isaiah." },
    { t: 'if', cond: "f.hysteria === 'line' || f.hysteria === 'still'", then: [
      { t: 'p', text: "Isaiah was still lit from last night. He had a team backpack on, crimson, with the block I on it, and he kept reaching back to touch the strap as if to make sure it was still issued to him." }
    ], else: [
      { t: 'p', text: "Isaiah was in a plain coat, and he was as sunny as a man can be on purpose. He had been sunny since eight o’clock last night. It was the best acting Wes had ever seen and it had not let up once." }
    ] },
    { t: 'p', text: "Jordan was a river of crimson going one way: kids in striped overalls, a grandfather in a 1987 championship sweatshirt, a man selling programs out of a shopping cart, an Illinois family in orange keeping their heads down like tourists in a bad neighborhood. Every porch on the street had a keg and an opinion. Lincoln was keeping a tally of the opinions." },
    { t: 'p', text: "They passed the Zeta lawn. The tent, the caterer, the banner: WELCOME HOME BOARS. Forty men in quarter-zips and a smell of charcoal and money." },
    { t: 'p', text: "Across the grass Cole Mahler was carrying a tub of ice from the side door to the tent, in a T-shirt, in the cold. He saw Wes. He did not stop." },
    { t: 'if', cond: "f.sweatshirt === 'iupd'", then: [
      { t: 'p', text: "No. He did stop, for one second, with the tub against his hip. It was not a look Wes had had from him before. It was past the hate and out the other side, into something tired, like a man looking at a bill he already knew he would pay. Then he went on to the tent." }
    ] },
    { t: 'if', cond: "f.sweatshirt === 'kept'", then: [
      { t: 'p', text: "His arms were red to the elbow from the ice. On a shelf in Briscoe, a mile south, there was a navy sweatshirt folded in a square, inside out again. Wes did not know why that was the thing he thought of. He thought of it." }
    ] },
    { t: 'if', cond: "f.sweatshirt === 'julie'", then: [
      { t: 'p', text: "His arms were red to the elbow from the ice. Wes thought of a woman from Batesville with a tote bag, holding something by the shoulders, and of a sentence she wanted said to somebody’s face." }
    ] },
    { t: 'p', text: "At the curb a Zeta in a backward visor stood with a red cup, sunburned even in October. Wes knew him. The Den stairs, the first night in August, a hand around Ruth Ann Yoder’s wrist. The visor knew Isaiah’s face, from the introductions, or from their absence." },
    { t: 'if', cond: "f.hysteria === 'stands'", then: [
      { t: 'p', text: "“Yo, *walk-on.*” Loud, for the lawn. “Where were you last night, walk-on? Walk *off?*”" }
    ], else: [
      { t: 'p', text: "“Yo, *walk-on.*” Loud, for the lawn. “Walk on over here and grab me a beer.”" }
    ] },
    { t: 'p', text: "Laughter from four alumni by the tent. On the lawn Dez Fuller, in a green tie, Isaiah’s AAU friend, looked at his shoes." },
    { t: 'p', text: "Wes stopped moving." },
    { t: 'p', text: "That was one. He did not decide it. It was simply that the sidewalk was going on without him, the crowd parting around the five of them like water around a post. Sully had stopped too, a half step late. Lincoln’s hand went to the Nikon and came away from it, empty, on purpose." },
    { t: 'p', text: "“I am sorry,” he said, pleasantly, to the visor. “I did not catch that.”" },
    { t: 'p', text: "No contractions. That was two. His voice had come down from where it lived. His hands were at his sides and the watch was on his wrist, and he had not decided anything." },
    { t: 'p', text: "Across the lawn, by the tent, a man in a fleece with a flag pin had turned his head. Beside him a very big man in an overcoat had stopped talking in the middle of a sentence." },
    { t: 'choice', id: 'e6c11_joke', style: 'action', prompt: "*He has not decided anything. His hands are at his sides.*", options: [
      { tag: 'Step forward', text: "One step onto the grass.",
        fx: { stat: { 'wes.temper': 3, 'wes.exposure': 1, 'strickland.grudge': 1, 'isaiah.bond': -1, 'teo.bond': 1 }, flag: { joke: 'stepped' }, log: "North Jordan. A joke from a lawn." },
        blocks: [
          { t: 'p', text: "He took one step off the sidewalk onto the grass. It was Zeta’s grass and it was very well kept." },
          { t: 'p', text: "His ears went red. His face did not. That was three." },
          { t: 'p', text: "The visor stopped laughing first. Then the alumni, one at a time, the way a room goes quiet from the back." },
          { t: 'p', text: "Teo was at his shoulder. Wes had not heard him arrive. Flat, low, to nobody else: “Hands in your pockets. I’m not asking.”" },
          { t: 'p', text: "And they went in his pockets. Because of a recording on a house phone in East Chicago, and a form with Wes’s number on it now and nobody else’s. Because Teo had not asked him for anything, ever, until this." },
          { t: 'p', text: "Isaiah stepped between them, between Wes and the lawn, smiling for the lawn. He said it to Wes and not to the visor." },
          { t: 'p', text: "“Not for me. Do not make this about you doing it for me.”" },
          { t: 'if', cond: "f.hysteria === 'stands'", then: [
            { t: 'p', text: "A beat. Quieter. “That’s twice in two days I said that to you, Wes. I don’t want to say it a third time.”" }
          ] },
          { t: 'p', text: "Across the lawn Strickland said something to the big man without moving his lips. The big man looked at Wes Kincaid for the first time, with interest, the way you look at a parcel that has turned out to be addressed to you." }
        ] },
      { tag: 'Teo', text: "Don’t move. Let Teo.",
        fx: { stat: { 'wes.temper': 1, 'teo.bond': 1 }, flag: { joke: 'teo' }, log: "North Jordan. A joke from a lawn." },
        blocks: [
          { t: 'p', text: "He did not move. He stood there and let the sidewalk go on without him, and waited." },
          { t: 'p', text: "Teo said it first, low, to Wes: “Hands in your pockets. I’m not asking.” They went in." },
          { t: 'p', text: "Then Teo turned to the curb, friendly as a cop at a parade. “He’s got a locker in Assembly Hall, chief. You got a visor.”" },
          { t: 'p', text: "The alumni laughed, at their own guy this time. It was over. They walked. Teo’s hand, the one he showed his ID with, was shaking a little at his side. Wes saw it. Neither of them said so." }
        ] },
      { tag: 'Isaiah', text: "Look at Isaiah. It’s his.",
        fx: { stat: { 'wes.temper': -1, 'isaiah.bond': 1, 'wes.asks': 1 }, flag: { joke: 'isaiah' }, log: "North Jordan. A joke from a lawn." },
        blocks: [
          { t: 'p', text: "He looked at Isaiah. Not at the visor. It was Isaiah’s." },
          { t: 'p', text: "Isaiah saw him look, and turned on the sunlight. “Brother, I *love* that for you. You pay eight hundred a semester to stand in a yard. They gave me *shoes.*” He pointed at the red cup. “Stay hydrated.”" },
          { t: 'p', text: "Dez laughed out loud on the lawn, and then looked at Strickland, and stopped. On the curb side Teo let out a breath that went all the way down, and kept his hands where they were." },
          { t: 'p', text: "Walking on, quietly, Isaiah said, “You looked at me first.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“That’s twice now.”" }
        ] }
    ] },
    { t: 'p', text: "They kept walking. Nobody had touched anybody. Wes did not look back at the lawn, and he knew without looking that the man with the flag pin was still watching him go, pleasantly, filing. Far off to the north the Marching Hundred was stepping off, drums first, and the sound came down Jordan over the roofs." },
    { t: 'p', text: "Isaiah walked with his eyes front and said it to whoever needed it. “That’s four hundred dollars of visor on a two-dollar head. I got a *locker.*”" },
    { t: 'p', text: "Sully laughed so hard he had to stop and hold a parking meter. Lincoln wrote it down. About a block later, Teo’s hands came out of his own pockets." }
  ],
  next: 'jacket_walk'
});
