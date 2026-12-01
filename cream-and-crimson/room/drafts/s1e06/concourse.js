PART('concourse', {
  title: "Yours",
  location: "Assembly Hall · the south concourse, a pretzel stand and a row of canned-food bins",
  time: "Fri Oct 16, 2009 · 8:12 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He gave her a ten count and went after her." },
    { t: 'p', text: "The concourse smelled of nacho cheese and hot salt. Steel bins stood along the wall, one for each section, and each was half full of cans. Through the arena doors came a song about a party in the U.S.A., for the second time that night. Out here it sounded like a grievance." },
    { t: 'p', text: "Nora was at the condiment island with a Diet Coke. She was not alone. Beside her stood a girl in a wax jacket and pearls, who was reading the sign on a food bin as though it were a masthead. They were not looking at each other. They were both looking at the arena doors, and they were having a conversation." },
    { t: 'p', text: "“They told me it was a game,” said Nora." },
    { t: 'p', text: "“It’s a pep rally with a budget. I’m told one screams.”" },
    { t: 'p', text: "“At what?”" },
    { t: 'p', text: "“Unclear. I’ve been screaming at the concept.”" },
    { t: 'p', text: "“Is it working?”" },
    { t: 'p', text: "“No. But I’ve been seen doing it, which was the assignment.”" },
    { t: 'p', text: "Nora’s mouth did the thing it did instead of smiling." },
    { t: 'p', text: "“There’s a sign in section F,” the girl in pearls went on. “One word. The A’s are in a second color.”" },
    { t: 'p', text: "“So people learn.”" },
    { t: 'p', text: "“Whose is it?”" },
    { t: 'p', text: "“My little brother’s. He’s eleven. He’s been right about everything since he was six, and it’s been hard on the house.”" },
    { t: 'p', text: "“Then he’s an editor. Tell him the second color was the correct call.”" },
    { t: 'p', text: "“I’m not telling him that. He’d laminate it.”" },
    { t: 'p', text: "He stopped six feet off, by the bin for section F. He knew what he was looking at. In a building of thirteen thousand people, each of them had found the only other one." },
    { t: 'choice', id: 'e6c9_nora', style: 'action', prompt: "*Two dry people at a pretzel stand.*", options: [
      { tag: 'Steer', text: "Get Nora out of there. “Nora. Dad’s looking for you.”",
        fx: { stat: { 'caroline.tension': 1 }, flag: { nora: 'steered' }, log: "My sister met Caroline Whitlock." },
        blocks: [
          { t: 'p', text: "He was there in four steps. “Nora. Dad’s looking for you.”" },
          { t: 'p', text: "“Dad knows where I am. He’s a surgeon. He keeps track of where he puts things.”" },
          { t: 'p', text: "She did not move. She looked from him to the pearls and back, and he watched her get all of it: that he had come fast, that he had lied badly, and that this one mattered. It took her about as long as a shutter." },
          { t: 'p', text: "The girl in pearls turned. It was the public voice, the one for thirty people. “Kincaid. You have a sister. You led me to believe you’d been assembled.”" },
          { t: 'p', text: "“Whitlock. There are five of us.”" },
          { t: 'p', text: "“Five. Somebody kept the instructions.”" },
          { t: 'p', text: "“You know each other,” said Nora. Nobody could have called it a question." },
          { t: 'p', text: "“We’ve been seated near each other,” said Caroline, and looked at the camera." }
        ] },
      { tag: 'Let it', text: "Stay where you are. Six feet. Let it be theirs.",
        fx: { stat: { 'nora.trust': 1, 'caroline.trust': 1 }, flag: { nora: 'let' }, log: "My sister met Caroline Whitlock." },
        blocks: [
          { t: 'p', text: "Six feet was the width of a hallway. He had crossed more than that, faster, for less. He leaned on the bin and became a person waiting for a Diet Coke. It was harder than a stadium step. He read the sign. It said *Hoosier Hills Food Bank,* and he read it four times." },
          { t: 'p', text: "Neither of them had seen him. The girl in pearls was looking at the camera." }
        ] },
      { tag: 'Introduce', text: "Walk up and do it properly. “Nora, this is Caroline Whitlock. She’s in my accounting lecture, and she’s the best argument I’ve had in Indiana. Whitlock: my sister. She set my ringtone.”",
        fx: { stat: { 'nora.trust': 2, 'caroline.bond': 1 }, flag: { nora: 'introduced' }, log: "My sister met Caroline Whitlock." },
        blocks: [
          { t: 'p', text: "He walked up and did it the way his mother would have, with his hands out of his pockets." },
          { t: 'p', text: "“Nora, this is Caroline Whitlock. She’s in my accounting lecture, and she’s the best argument I’ve had in Indiana. Whitlock: my sister. She set my ringtone.”" },
          { t: 'p', text: "He had put the lecture first. He heard himself do it. It was the cover, and it was true, and he had laid it down in front of both of them before anyone had to ask." },
          { t: 'p', text: "“Which ringtone?” said Caroline." },
          { t: 'p', text: "“‘Mr. Brightside.’”" },
          { t: 'p', text: "“As a joke?”" },
          { t: 'p', text: "“As a tax,” said both Kincaids." },
          { t: 'p', text: "The honk got as far as her teeth. She turned it into a cough, into her fist, in a concourse, in front of a food bin, and it was not a good cough. Nora watched that happen with great interest." },
          { t: 'p', text: "“Excuse me,” said Caroline Whitlock. “It’s the nacho cheese.” She looked at the camera." }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
    { t: 'p', text: "“What do you shoot?”" },
    { t: 'p', text: "“People who don’t know I’m there.”" },
    { t: 'p', text: "“That’s the only honest kind.”" },
    { t: 'p', text: "“That’s what I think.”" },
    { t: 'p', text: "“Film.”" },
    { t: 'p', text: "“Tri-X.”" },
    { t: 'p', text: "“You print them yourself.”" },
    { t: 'p', text: "“At school. There’s a darkroom nobody else uses.”" },
    { t: 'p', text: "“Then nobody edits you.”" },
    { t: 'p', text: "Nora looked at her directly, for the first time, for a full second." },
    { t: 'p', text: "“…No,” she said. “Nobody does.”" },
    { t: 'if', cond: "f.nora === 'let'", then: [
      { t: 'p', text: "Her eyes came past the pearls then and found him at the bin. She had known he was there; she always knew. She did not signal for rescue. She let her eyes go back." }
    ] },
    { t: 'p', text: "He thought of an upstairs extension on Sunday night, and a thumbnail clicking on a receiver, and *must be nice.* He kept his face where it was." },
    { t: 'p', text: "Then they found the movie. Nora wanted to see the one about the wild things, which had opened that day. She wanted it for the song in the trailer." },
    { t: 'p', text: "“The book is three hundred and thirty-eight words,” said Caroline. “I counted them when I was six. I’ve been waiting twelve years to see what they did with the other ninety minutes.”" },
    { t: 'p', text: "“You *counted.*”" },
    { t: 'p', text: "“I count.”" },
    { t: 'if', cond: "f.nora === 'let'", then: [
      { t: 'p', text: "“My brother does that.” A thumb went back over the army jacket, without a look. “He counts steps.”" },
      { t: 'p', text: "Caroline looked where the thumb went. It was the first she had seen of him. He watched her put a jaw and a camera and a surname together, in about a second. He lifted two fingers off the bin." }
    ], else: [
      { t: 'p', text: "“He does that.” A thumb at Wes. “He counts steps.”" }
    ] },
    { t: 'p', text: "“I’m aware,” said Caroline Whitlock." },
    { t: 'p', text: "Then her cheek went in. It had been a tenth of a degree too much, in a concourse. Nora’s eyes moved once, to the cheek, and came back." },
    { t: 'p', text: "Caroline had the roster they handed out at the doors, one page, folded. She tore a corner off it. She wrote on the corner in pencil, against the lid of the mustard pump, in the hand like a footnote. It was a number with an 847 in front of it. She held it out to a girl she had met four minutes ago." },
    { t: 'p', text: "“That’s a real one. It’s on at night.” And then, lightly, to the paper more than to Nora: “If you ever want to say something and have it be yours, call me. I’m good at that.”" },
    { t: 'p', text: "Nora’s face did nothing. It did nothing in a particular way, and Wes had seen it across a dinner table. It was what her face did when something had landed." },
    { t: 'p', text: "“That’s a weird thing to say to a stranger.”" },
    { t: 'p', text: "“Yes. I’m told I do that.”" },
    { t: 'p', text: "Nora took the paper. She read the handwriting, and turned it to the light." },
    { t: 'p', text: "“It’s so small.”" },
    { t: 'p', text: "“It saves paper.”" },
    { t: 'p', text: "She put the Diet Coke down. She turned the enV2 sideways and typed the number in with both thumbs. Then she folded the corner of the roster once and kept that too, in the breast pocket of the army jacket, where the film went." },
    { t: 'set', fx: { flag: { noraHasNumber: true } } },
    { t: 'p', text: "He could not ask either of them one thing. He had a rule with the first, and a great deal of practice with the second. He stood in a hallway that smelled of nacho cheese and was frightened by two people being kind to each other." },
    { t: 'p', text: "Dani and Teddy arrived at a run. Teddy was on her back with a tray of nachos held out to one side like a waiter’s." },
    { t: 'p', text: "“Carmel! Your brother knows the whole 1976—” She saw the pearls. “Hostage video! You came to a *basketball thing.*”" },
    { t: 'p', text: "“Under protest, and under Bernie.”" },
    { t: 'p', text: "“This is Nora. She’s the best one.”" },
    { t: 'p', text: "“We’ve met.”" },
    { t: 'p', text: "Teddy slid down and got Wes by the sleeve. He had cheese on his chin and a roster in his head. “Thirty-two and oh. Nobody since. Dani didn’t *know.* I had to do the whole bench.” Wes bent to hear the bench. Somewhere on his left a shutter went, as small as a knuckle cracking. He did not turn around. Nora was always taking something." },
    { t: 'p', text: "Then Teddy saw the pearls, and pointed a chip. “Who’s *that?*”" },
    { t: 'p', text: "Wes had his mouth open. So had Caroline. Nora got there before either of them, as flat as a weather report." },
    { t: 'p', text: "“Somebody from his accounting class.”" },
    { t: 'p', text: "She had known the girl in pearls for six minutes. She had already worked out that there was a story about her, and had decided to be the one who told it. Caroline’s eyes went to Nora and stayed there for one beat. *You, too,* was what it looked like." },
    { t: 'p', text: "“Is accounting hard?” said Teddy." },
    { t: 'p', text: "“Only the part where it has to add up.” Caroline considered him. “You’re the editor. Two A’s, second color.”" },
    { t: 'p', text: "“So people learn.”" },
    { t: 'p', text: "“They’ve learned. I’ll never spell it wrong again.”" },
    { t: 'p', text: "Teddy took that as his due, and ate the chip." },
    { t: 'if', cond: "f.official === 'yes' || f.official === 'hers'", then: [
      { t: 'p', text: "Then she turned to Dani, and it was flawless. “I understand the internet has caught up. Congratulations.”" },
      { t: 'p', text: "“I got it in *writing,*” said Dani, and took Wes’s arm with both hands." }
    ], else: [
      { t: 'p', text: "Then she turned to Dani, and it was flawless. “Miss Castellano. I’m told the cranberry sauce went over.”" },
      { t: 'p', text: "“Nobody’s ever been mad at cranberry,” said Dani, and took Wes’s arm with both hands." }
    ] },
    { t: 'p', text: "The PA came on, and the building roared at it. From the portal a girl in a Forest Park hoodie bellowed “WHITLOCK,” like a JV coach with a bus running." },
    { t: 'p', text: "“I’m being recalled,” said Caroline. She gave Nora a nod, and Teddy a graver one, which he returned. Then she gave the last one out at public width, to a classmate." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "There was a steel food bin at her elbow. It would have rung like a bell. She looked at it. She looked at his sister, and at his girlfriend’s hands on his sleeve. Then she nodded instead, and went." },
    { t: 'p', text: "He understood it. Not knocking, in front of people, was something she could do on purpose now. He understood that it was for him." },
    { t: 'if', cond: "f.nora === 'let'", then: [
      { t: 'p', text: "In the portal, with the noise coming up at them, Nora spoke to the court. “You just stood there.”" },
      { t: 'p', text: "“It was yours.”" },
      { t: 'p', text: "“…Yeah. Okay.”" },
      { t: 'p', text: "It was the good okay. She had got it from him." }
    ], else: [
      { t: 'if', cond: "f.nora === 'steered'", then: [
        { t: 'p', text: "In the portal, with the noise coming up at them, Nora spoke to the court. “Dad wasn’t looking for me.”" },
        { t: 'p', text: "“No.”" },
        { t: 'p', text: "“You’re bad at that,” said Nora. “Stay bad at it.” She went down the steps ahead of him." }
      ], else: [
        { t: 'p', text: "In the portal, with the noise coming up at them, Nora spoke to the court. “As a tax.”" },
        { t: 'p', text: "“It is one.”" },
        { t: 'p', text: "“I know what it is. I set it.” She went down the steps ahead of him, and she was nearly pleased." }
      ] }
    ] }
  ],
  next: 'cut_nora'
});
