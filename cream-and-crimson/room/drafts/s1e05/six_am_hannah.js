PART('six_am_hannah', {
  title: "Twelve Minutes",
  location: "Briscoe Quad · the north dock",
  time: "Fri Oct 9, 2009 · 5:52 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "Hannah · calling", time: '5:52 AM' }
    ] },
    { t: 'p', text: "She answered on the first ring." },
    { t: 'p', text: "“Where.”" },
    { t: 'p', text: "Not *what.* She ran at six, and she was already up. He could hear that she was standing." },
    { t: 'p', text: "“Briscoe. The north dock.”" },
    { t: 'p', text: "The line closed. That was the whole call. He had not said what it was, or that he was not the one who was hurt. In all the time he had known her she had never needed the second sentence." },
    { t: 'p', text: "It was a mile and a half from Forest. He stood with the sweatshirt and watched the second hand. At 5:57 the ambulance door shut. The rig pulled out of the fire lane, and the siren did not start until it was on Fee Lane." },
    { t: 'card', kind: 'time', text: "6:04 AM" },
    { t: 'p', text: "She came into the dock light at a run. She had on running shoes and scrub pants, and the ponytail, and the black Garmin, and she was not breathing hard." },
    { t: 'p', text: "She did not look at him first. She looked at the fire lane, which was empty, and he told her what it had done: the door, the lights, the siren on Fee Lane and not before." },
    { t: 'p', text: "“Then they were working,” she said. “Not running. Working’s good. If they were running I’d tell you.”" },
    { t: 'p', text: "He believed it. She had never once told him a comfortable thing because it was comfortable." },
    { t: 'p', text: "Then she took his left wrist. She put two fingers on the inside of it and turned her own wrist over to see the Garmin. It was three weeks since she had done that in a chemistry lab, and she had got fifty-eight." },
    { t: 'p', text: "“One-ten. Sit.”" },
    { t: 'p', text: "He sat down on the edge of the dock. She let go of the wrist, and that was all the touching there was. She looked at his hands. She looked at them as she had when she was sixteen and they were on the wrong part of a rubber jaw." },
    { t: 'p', text: "“You kept the head.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "It was the only praise he could have heard just then, and she knew it. She had put it there herself, on a basement carpet. She did not ask what was on his jeans." },
    { t: 'p', text: "Then her eyes left him. It was triage, and it took ten seconds: Naveen, cold, fine. Lincoln, fine. Sully and Teo in the doorway, fine. Then the bottom step of the north stairs, inside the door, and Isaiah Booker with a hand on the rail." },
    { t: 'p', text: "She looked at him two seconds too long." },
    { t: 'p', text: "“How long’s your roommate looked like that?”" },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "“He ran a flight.”" }
    ], else: [
      { t: 'p', text: "“He’s the one who found him.”" }
    ] },
    { t: 'p', text: "“Mm.”" },
    { t: 'set', fx: { flag: { hannahSawIsaiah: true } } },
    { t: 'p', text: "She did not write it down. Hannah kept things. He had answered a different question from the one she asked, and she had heard him do it." },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "Dani had been standing six feet off the whole time. She had gone up for shoes and come back down in them and in his gray shirt, with her arms crossed against the cold. She came over now." }
    ], else: [
      { t: 'p', text: "The dock door opened. It was Dani, in the Bears fleece, with her hair not done. The siren had got as far as the fifth floor. She took in the fire lane and his jeans and the girl with her eyes on his roommate, and she came straight over." }
    ] },
    { t: 'p', text: "The two of them met over his head." },
    { t: 'p', text: "“I’m Hannah.”" },
    { t: 'p', text: "“I know who you are. I’m Dani.”" },
    { t: 'p', text: "Neither of them put out a hand. It was not unfriendly. Hannah looked at her as she had looked at the medics, to see what she was doing. Dani let her." },
    { t: 'p', text: "“Make him eat by eight,” Hannah said. “He’ll say he did.”" },
    { t: 'p', text: "“He says ‘a bad sandwich.’”" },
    { t: 'p', text: "“…Yeah.” Something went across Hannah’s face and was put away. “That counts.”" },
    { t: 'p', text: "They had just agreed about him, in front of him. Neither one looked down to see how he took it." },
    { t: 'p', text: "Hannah checked the Garmin. She had clinic at seven. She looked once more at the bottom step, and then at Wes, and what she said to him was a single word." },
    { t: 'p', text: "“Eight.”" },
    { t: 'p', text: "She left at a jog, south, the way she had come." },
    { t: 'p', text: "“She’s good,” Dani said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Okay.” She put her hand flat on the top of his head, and left it there. “Come inside. You’re sitting on concrete.”" }
  ],
  next: 'floor_morning'
});
