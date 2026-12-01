PART('sunday_call', {
  title: "Two A’s",
  location: "Briscoe Quad · Wes and Isaiah’s room, fourth floor",
  time: 'Sun Oct 11, 2009 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Sunday call went on speaker because Teddy required it. Tonight he had a visual aid and no way to show it, and he took that as a hardship." },
    { t: 'p', text: "“It’s poster board. The big kind. It says ISAIAH in crimson marker, and the two A’s are in a different color.”" },
    { t: 'p', text: "“Why’s that, little man?”" },
    { t: 'p', text: "“So people learn.”" },
    { t: 'p', text: "Isaiah was on the bottom bunk, taping the ring finger of his left hand to the one beside it. It was the second time. The first job had a wrinkle in it. The tryout was in twenty hours. Above him his father stood in 1986 with his arms folded." },
    { t: 'p', text: "“What’s your number? I left room.”" },
    { t: 'p', text: "“Don’t have one yet. Got to have a name on a list first.”" },
    { t: 'p', text: "“When’s the list?”" },
    { t: 'p', text: "“Tomorrow.”" },
    { t: 'p', text: "“I’m going to throw up.”" },
    { t: 'p', text: "“Me first.”" },
    { t: 'p', text: "Lincoln was in the doorway with the notebook. He had come to learn what a walk-on *did* before Friday. “Teddy. ‘Hysteria.’ In my dictionary this is a medical problem.”" },
    { t: 'p', text: "“It’s practice,” said Wes. “But they turn the lights off, and everyone screams, and it’s free if you bring a can.”" },
    { t: 'p', text: "Lincoln wrote, and read it back. “*Admission is free. A can is requested. America will let you watch basketball for soup.*”" },
    { t: 'p', text: "“No laugh,” said Teddy." },
    { t: 'p', text: "There was a click on the line. “laugh inside,” said the upstairs extension." },
    { t: 'p', text: "Nobody in his family left a gap. You took one. “Dad. You there?”" },
    { t: 'p', text: "The cordless changed hands. “I’m here.”" },
    { t: 'p', text: "“I found a kid on the stairs Friday morning. He’d been drinking. He wasn’t breathing right.”" },
    { t: 'p', text: "The kitchen behind his father went quiet, one chair at a time." },
    { t: 'p', text: "“Airway?”" },
    { t: 'p', text: "“He was on his side. I kept him there and kept his head.”" },
    { t: 'p', text: "“Good.” Then there was a pause, in which a surgeon filed a film. “Good, Wes.”" },
    { t: 'p', text: "Isaiah leaned toward the phone with the tape in his teeth. “Your son did the whole thing, Dr. Kincaid. I just hollered.”" },
    { t: 'p', text: "“Is he dead?” said Teddy." },
    { t: 'p', text: "“No. He asked for his socks.”" },
    { t: 'p', text: "“*Good.*”" },
    { t: 'p', text: "His mother had not said anything. He had been listening to her not say it since *I found a kid.* When she spoke it was the classroom voice, and there was nothing in it at all. She kept that voice for the last page of things." },
    { t: 'p', text: "“Did you talk to the police, Wesley?”" },
    { t: 'choice', id: 'e6m3_ellen', style: 'dialogue', prompt: "“Did you talk to the police, Wesley?”", options: [
      { tag: 'Truth', text: "“I gave a statement. Everything I saw.”",
        fx: { stat: { 'nora.trust': 1 }, flag: { ellen: 'all' }, log: "Sunday night. Told Carmel." },
        blocks: [
          { t: 'p', text: "“I gave a statement. Everything I saw.”" },
          { t: 'p', text: "A silence came down the line. It was the exact shape of a kitchen in Carmel eighteen months ago. Lincoln looked up from the notebook. He did not know what he was hearing, and he had the sense not to score it." },
          { t: 'p', text: "“Just what you saw,” Ellen said. It was almost a question." },
          { t: 'p', text: "“All of what I saw.”" },
          { t: 'p', text: "His father spoke quietly, and not to the phone. “That’s right. That’s how you do it.”" }
        ] },
      { tag: 'Deflect', text: "“It’s handled, Mom.”",
        fx: { stat: { 'nora.trust': -1, 'fatherSon': -1 }, flag: { ellen: 'handled' }, log: "Sunday night. Told Carmel." },
        blocks: [
          { t: 'p', text: "“It’s handled, Mom.”" },
          { t: 'p', text: "He heard the word come out of his own mouth. It was a house word. He had not known he owned a copy. The upstairs extension heard it too. He could hear it hearing." },
          { t: 'p', text: "Nobody spoke for three seconds. Isaiah counted them with the scissors open." },
          { t: 'p', text: "“Is Crean going to be good?” said Teddy. “Dad says wait. I don’t like wait.”" }
        ] },
      { tag: 'Reassure', text: "“Yes. I’m fine. He’s going to be fine.”",
        fx: { flag: { ellen: 'fine' }, log: "Sunday night. Told Carmel." },
        blocks: [
          { t: 'p', text: "“Yes. I’m fine. He’s going to be fine.”" },
          { t: 'p', text: "“that’s not a feeling,” said the extension. “that’s a forecast.”" },
          { t: 'p', text: "“Nora.”" },
          { t: 'p', text: "“i’m quoting myself. it’s allowed.”" },
          { t: 'p', text: "His mother let it go. She let most things go now, a little too fast, like a plate that had turned out to be hot." }
        ] }
    ] },
    { t: 'p', text: "The kitchen moved on to Friday. Who was driving, and the motel on the bypass, and whether a sign could ride in a trunk. Lincoln went home to write up the soup. Somebody set the cordless down on a counter in Carmel, and Wes could hear the dishwasher being loaded." },
    { t: 'p', text: "The extension was still on. He took the phone off speaker and stood at the window with it." },
    { t: 'if', cond: "f.ellen === 'handled'", then: [
      { t: 'p', text: "“handled,” said Nora. She let it sit. “did you tell them all of it. or the handled amount.”" },
      { t: 'p', text: "“All of it. What I saw.”" }
    ], else: [
      { t: 'p', text: "“so you told them all of it,” said Nora." },
      { t: 'p', text: "“What I saw.”" }
    ] },
    { t: 'p', text: "“huh.”" },
    { t: 'p', text: "There was a small click, and another. It was her thumbnail on the receiver. She had done it since she was nine." },
    { t: 'p', text: "“must be nice.”" },
    { t: 'p', text: "He had the careful voice ready. It came up by itself, the way a hand comes up. She got in ahead of it." },
    { t: 'p', text: "“that wasn’t a shot. okay it was a little bit a shot. i’m coming friday. dad says we’re staying over. mom’s not. mom doesn’t do bloomington on weekends. too many carmel plates.”" },
    { t: 'p', text: "Click. He stood there holding a dishwasher. He did not ask himself what would be nice. He knew, and that was why." },
    { t: 'p', text: "At lights-out the bottom bunk prayed at the ceiling, by name. His mother’s feet. Imani’s eyes. A list with names on it, and Thy will, but he would take any line they had. A boy named Owen Renner, and his mama, who had come up from Batesville with a blanket." },
    { t: 'p', text: "“…and bless my roommate Wes, who’s from Carmel, which ain’t his fault, and who wasn’t on the stairs Friday and was Saturday and was today. I ain’t keeping count, Lord. You are.”" }
  ],
  next: 'cut_ids'
});
