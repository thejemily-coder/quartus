PART('teddy_sun', {
  title: "Box Score",
  location: "Briscoe Quad · 4 North, their room",
  time: 'Sun Nov 8, 2009 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Sunday call went on speaker because Teddy required it. Wes set the phone on the desk between the two beds, and Isaiah, on the bottom bunk with a box score of his own on his knee, said, “Go ahead, Ted,” like a man opening the floor to questions." },
    { t: 'p', text: "“Okay. Wisconsin. In three acts.” Teddy breathed in. “Act one, we’re tied. Act two, they get ahead and we sort of let them. Act three, we score last, which is good, and then they just *kept the ball,* Wes. For the whole rest of the game. They didn’t even try to score. They just ran it into the middle and fell down and the clock went. That should be illegal.”" },
    { t: 'p', text: "“It’s called a four-minute offense, Ted,” said Isaiah." },
    { t: 'p', text: "“I know what it’s *called.* I’m saying it should be illegal.”" },
    { t: 'p', text: "“That’s fair,” Isaiah said. “Write your congressman.”" },
    { t: 'p', text: "“Okay, and the other thing.” Teddy had notes. “I’m making my sign for the Bucket. One side’s for you. The other side’s for Isaiah, ’cause he’s a Hoosier and his dad was a Hoosier, so I was gonna put his dad’s number on it, like a legacy. So I looked up Isaiah’s dad. I been wondering since Hysteria, but the lights went down.”" },
    { t: 'p', text: "Isaiah’s pencil stopped." },
    { t: 'p', text: "“There’s no Booker on the ’87 team. I checked the whole roster. Then I checked ’86, and ’88, in case. There’s no Booker on any team.” A pause, perfectly honest, perfectly helpful. “Is it a different Booker?”" },
    { t: 'p', text: "Above Isaiah’s head, on the wall, Reggie Booker stood in crimson in 1986 with his arms folded." },
    { t: 'p', text: "Wes opened his mouth, and did not know what was supposed to come out of it, and his mother was already there." },
    { t: 'p', text: "“Teddy. Go set the table.” Ellen Kincaid’s voice, close, the cordless taken out of a boy’s hand. It was the voice she used to end a fire drill. “Now, please. Forks on the left.”" },
    { t: 'p', text: "“But I didn’t—”" },
    { t: 'p', text: "“*Left.*”" },
    { t: 'p', text: "Feet, going. Then, evenly, to the speaker, as if nothing at all had been said in the last minute: “Are you eating?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Something green?”" },
    { t: 'p', text: "“There was lettuce in it.”" },
    { t: 'p', text: "“That’s not a vegetable, that’s a garnish.” Then, a little away from the phone: “Jim. It’s Wes.”" },
    { t: 'p', text: "His father, from across a kitchen in Carmel. “How’s the grip?”" },
    { t: 'p', text: "Wes looked down at his left hand on his knee, and at the watch on it. “Fine.”" },
    { t: 'p', text: "“Good.” A cabinet. “Tell Isaiah *most likely benign* is a very good sentence. Tell him I said December’s a fine month for it.”" },
    { t: 'p', text: "“He can hear you, Dad.”" },
    { t: 'p', text: "“Then I’ve told him.”" },
    { t: 'p', text: "Nobody on the call said anything about a website. Nobody on the call said anything about a barn. His mother said they would see him the twenty-fifth, and to drive in the daytime, and to call his sister, and she hung up first, the way she always did, so that nobody had to." },
    { t: 'p', text: "The room was quiet. Down the hall somebody had the pregame on." },
    { t: 'p', text: "Isaiah lay back on the bunk with the box score on his chest and talked to the ceiling." },
    { t: 'p', text: "“Warren Central. Good guard. Not that good.” His voice was easy. “He came down here for a camp the summer of ’86, and they gave every kid the shirt. That’s the picture. He walked on that fall. They cut him the first week.” A while. “He’s been saying IU so long I think it’s true in there. I think it’s true where he keeps things.”" },
    { t: 'p', text: "“I’ve known since I was twelve,” Isaiah said. “Looked it up in the library at school. Same as Ted.” He almost laughed. “I been saving him the trip.”" },
    { t: 'choice', id: 'e8m10_thanksgiving', style: 'dialogue', prompt: "*A legend, a box score, a roommate who heard.*", options: [
      { tag: 'Drive', text: "“You want me to drive you home for Thanksgiving?”",
        fx: { stat: { 'isaiah.bond': 1 }, flag: { thanksgiving: 'drive' }, log: "Sunday night. A box score, and a ride home." },
        blocks: [
          { t: 'p', text: "“You want me to drive you home for Thanksgiving?”" },
          { t: 'p', text: "Isaiah turned his head on the pillow and looked up at the slats of the top bunk." },
          { t: 'p', text: "“Wednesday. Yeah.” Then the sun came back into it, on purpose. “Then you’re gonna meet him. And he’s gonna tell you about the ’87 team. And you’re gonna say *yes, sir.*”" },
          { t: 'p', text: "“Yes, sir.”" },
          { t: 'p', text: "“See? You’re a natural.”" }
        ] },
      { tag: 'Invite', text: "“Come to Carmel.”",
        fx: { stat: { 'isaiah.bond': 1 }, flag: { thanksgiving: 'carmel' }, log: "Sunday night. A box score, and an eighth chair." },
        blocks: [
          { t: 'p', text: "“Come to Carmel.”" },
          { t: 'p', text: "Isaiah laughed, the real one. “I seen four of y’all at once. At Hysteria. It was a weather system.” He thought about it. He actually thought about it, which Wes had not expected. “Ask your mama first. Then ask me again.”" }
        ] },
      { tag: 'Sit', text: "Say nothing. Sit with it.",
        fx: { flag: { thanksgiving: 'none' }, log: "Sunday night. A box score, and nothing said." },
        blocks: [
          { t: 'p', text: "He said nothing. He sat on the edge of the desk chair with his elbows on his knees and stayed in the room with it." },
          { t: 'p', text: "After a while Isaiah turned the lamp off. He prayed the way he did every night, low, in his father’s cadence. He prayed for his father first, by his whole name, middle name and all, the way it would be read off a certificate. He prayed for his mama and Imani and Joy. And he prayed for Teddy Kincaid, in Carmel, “who checked.”" }
        ] }
    ] }
  ],
  next: 'cut_jrd'
});
