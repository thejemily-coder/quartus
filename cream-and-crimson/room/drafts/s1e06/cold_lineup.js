PART('cold_lineup', {
  title: "Do It Thursday",
  location: "Phi Lambda Nu · the front lawn, the side yard, the kitchen",
  time: "Thu Oct 15, 2009 · 5:58 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Thirty-one degrees, and the grass on North Jordan was white. Brick’s Ram idled at the curb with the windows down, playing “All Summer Long” at the frost as a joke about the weather." },
    { t: 'p', text: "The Carhartt had come out of the closet that morning for the first time since August. Brown duck, blanket-lined, the corduroy collar gone pale along the fold from somebody else’s neck. It had been Connor’s for three Purdue winters before it was his. It was the warmest thing he owned, and it made him look like he had come to fix the furnace." },
    { t: 'p', text: "“Kincaid came dressed as a union,” said Brick, from the top step." },
    { t: 'p', text: "Sully was in shorts. His knee was taped in its white figure eight and his legs were the color of ham. “He looks like my uncle at a wake.”" },
    { t: 'p', text: "Ten pledges on the frost, breathing like a stable. On the public sidewalk, eleven inches off the line, Lincoln stood in his Yankees cap and a scarf with a moose on it, notebook out. “I am on the municipality. It is also frozen.”" },
    { t: 'p', text: "It was the first lineup since Monday’s rulings, and the first ruling said nothing before six. Brick stood on the top step with the whistle in his teeth and his Casio at his eye, and waited." },
    { t: 'p', text: "Then he took the whistle out. “*Watch check!*”" },
    { t: 'p', text: "“On, sir.”" },
    { t: 'p', text: "“What’s it say?”" },
    { t: 'p', text: "Wes turned his wrist to the porch light. The second hand on the Hamilton went up the last few ticks and crossed the twelve. “Six, sir.”" },
    { t: 'p', text: "“Then it’s *legal.*” Whistle." },
    { t: 'p', text: "Upstairs a window went up. Rhett Strand leaned out of it in the silk robe and a ski hat and applauded, slowly, like a man at the opera." },
    { t: 'p', text: "Brick was different and the same. Nobody was told to take anything off. There was no bucket. He walked the line and counted every man in it, out loud, by name, one to ten, and then he did it again, start to finish, as if he had been told to and was not going to be caught not doing it. Then he was Brick. “Push-ups. By the count. *Down.*”" },
    { t: 'p', text: "The ground did not give. It was a parking lot that had grown grass as a disguise. Brick counted like an auctioneer." },
    { t: 'p', text: "On six Sully’s knee went." },
    { t: 'p', text: "Not on nine this time. On six. Wes was beside him and heard it, the change in how a man is carrying himself. Sully’s face stayed exactly where it was. Brick saw it. Everyone saw it. Lincoln wrote something down." },
    { t: 'choice', id: 'e6m9_thursday', style: 'action', prompt: "*He said “Do it Thursday.” It is Thursday.*", options: [
      { tag: 'Cover', text: "Slow down. Again. Make the count wait.",
        fx: { stat: { 'sully.bond': 1, 'brick.interest': 1 }, flag: { e6thursday: 'covered' }, log: "Thursday, six sharp. Thirty-one degrees." },
        blocks: [
          { t: 'p', text: "He went down on seven and stayed there a while, studying the frost. Eight took him a long, thoughtful time. The count waited, because Brick finished things, and beside him Sully got a breath, and another." },
          { t: 'p', text: "Brick crouched in front of him. “Second time’s a habit, Kincaid. I collect habits.” But he counted at Wes’s pace to the end." },
          { t: 'p', text: "Afterward, at the porch steps, Sully knocked his shoulder. “We’re square.”" },
          { t: 'p', text: "“We were square.”" },
          { t: 'p', text: "“Now we’re square with *interest.*”" }
        ] },
      { tag: 'Ask', text: "Catch Sully’s eye first. Wait for him to say.",
        fx: { stat: { 'wes.asks': 1, 'sully.bond': 2 }, flag: { e6thursday: 'asked' }, log: "Thursday, six sharp. Thirty-one degrees." },
        blocks: [
          { t: 'p', text: "He turned his head on the way down and found Sully’s eye, a foot away, over the frost. He waited." },
          { t: 'p', text: "Sully gave him the smallest shake of the head in the world." },
          { t: 'p', text: "So Wes kept the count, and Sully did every one of them, last, a full beat behind, on one and a half legs, grinning at the grass the whole time as if it were a bit he was doing for them. It cost him. It was his. Brick watched him finish and said nothing at all, which from Brick was a medal." }
        ] },
      { tag: 'Say it', text: "“His knee’s gone, sir. I’ll take his.”",
        fx: { stat: { 'lambda.standing': 1, 'sully.bond': -1, 'brick.interest': 1 }, flag: { e6thursday: 'said' }, log: "Thursday, six sharp. Thirty-one degrees." },
        blocks: [
          { t: 'p', text: "He came up onto his knees. “His knee’s gone, sir. I’ll take his.”" },
          { t: 'p', text: "Brick looked at him a while. “Honest. I like honest.” He gave Wes twenty, by himself, on the frost, while the lawn watched, and Wes did all twenty and stood up with his hands gone white." },
          { t: 'p', text: "Sully did not look at him again until the kitchen." }
        ] }
    ] },
    { t: 'p', text: "At 6:40 Brick counted them again, one to ten, out loud, twice. Then he blew the whistle and let them go." },
    { t: 'card', kind: 'time', text: "7:00 AM" },
    { t: 'p', text: "The display stood in the side yard, where the surveyor’s stakes were still in the ground with their pink ribbons stiff with frost. Nobody had pulled them. Nobody had been told they could." },
    { t: 'p', text: "On Sunday it had been a frame. Now it was a twelve-foot chicken-wire Herman B Wells in candy-striped warm-ups, mid-dunk, one arm over the rim, and under the rim, much smaller, a figure in a stovepipe hat with his hands up in protest. Illinois was coming Saturday. Illinois was the Land of Lincoln." },
    { t: 'p', text: "The pledges stuffed squares of tissue paper into the wire, one square at a time, red and white for the candy stripes, black for the president, with fingers that had stopped working at about six-fifteen." },
    { t: 'p', text: "Lincoln came up the sidewalk and stood on the municipality and studied it with his head on one side." },
    { t: 'p', text: "“You are dunking on me.”" },
    { t: 'p', text: "“Different Lincoln,” said Wes." },
    { t: 'p', text: "“This is what they said at the bid.”" },
    { t: 'p', text: "Somebody laughed, and then the whole side yard did, all ten of them, steaming. It was the first time anyone had laughed at that. Lincoln had made them. He wrote it down, and Wes could see the page from where he stood: *STRONG AUDIENCE (about myself).*" },
    { t: 'card', kind: 'location', text: "The kitchen" },
    { t: 'p', text: "Hysteria was tomorrow, and admission was free if you brought a can, and forty brothers had discovered Teo’s walk-in." },
    { t: 'p', text: "Teo stood in front of it with a ledger on a clipboard and his arms folded over it. “One can each. You sign. Nobody takes the chickpeas. The chickpeas are *spoken for.*”" },
    { t: 'p', text: "Sully signed for creamed corn. He signed with a flourish, then took the can to the counter by the window and stood there with his back to the room. From the sink Wes could see his hands. An amber bottle, a white cap, a Chicago pharmacy’s label, and folded around it the pale corner of a refill slip. One pill, dry. The bottle went back into the shorts. The hand closed on nothing." },
    { t: 'p', text: "“Knee,” Sully said. He did not turn around. “It’s for the knee.”" },
    { t: 'p', text: "Nobody had asked." },
    { t: 'if', cond: "f.e6thursday === 'said'", then: [
      { t: 'p', text: "Then he turned around, and he was not joking. “I didn’t ask you to say it out *loud,* Carmel.”" }
    ] },
    { t: 'set', fx: { flag: { sullyBottle: true } } },
    { t: 'p', text: "Wes dried a pot. Out the window the stakes stood in the side yard with their ribbons, and the tissue-paper Herman B Wells went on dunking, and at the curb Brick sat in the Ram with the heater on and his head back, counting something on his fingers with his eyes closed." }
  ],
  next: 'balloon'
});
