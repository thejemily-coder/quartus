PART('backfire', {
  title: "Civic",
  location: "Kirkwood Avenue at Grant · a row of parked cars",
  time: 'Sun Nov 1, 2009 · 12:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By the calendar it was Sunday. Nobody on Kirkwood had been told." },
    { t: 'p', text: "The line for slices went out the door and around the corner onto Grant, and Dani was in it, eleven people from the window, in her father’s shirt. She had sent them away. “Go stand somewhere. You’re looming. I’ll bring it to you, I know what you want, I *asked* you in August.”" },
    { t: 'p', text: "So they stood somewhere: Wes and Teo, at the curb by a row of parked cars, in a hat and stripes." },
    { t: 'p', text: "Tack had walked down from the house a little after midnight “to count heads,” with Rhett’s half of the pledges strung out up the block behind him. He had counted them twice already. He walked on the curb side of the sidewalk, always, a half step out from everybody else. His eyes went up while he talked, to the rooflines and the windows over the bars, and came back down, and went up. Wes did not think he knew he was doing it." },
    { t: 'p', text: "“Eight of ten,” said Tack. “Strand’s got Sullivan somewhere. God help us both.” He felt in his pocket for seeds. He had been out of seeds since Jordan Avenue and had said so twice." },
    { t: 'p', text: "Teo blew his whistle at a moving car. It was the right call." },
    { t: 'p', text: "A pickup came up to the light at Grant, a lifted one with a muffler somebody had paid to make louder. The light changed. The truck backfired twice, flat and hard, like two boards slapped together." },
    { t: 'p', text: "Kirkwood was full of guns. Cowboys had them, and gangsters, and a Rambo with a bandolier of fun-size Snickers. It was still the wrong sound. A few people jumped and then laughed at themselves for jumping." },
    { t: 'p', text: "Tack was not there." },
    { t: 'p', text: "He was behind the front wheel of a parked Civic, down on one knee, and he was small. Wes had not known he could be small. He had both hands flat over his ears and his mouth open, the way a man opens his mouth on a plane when the pressure changes. His eyes were open too. They were not on anything on this street." },
    { t: 'p', text: "The Kentucky cap lay on the asphalt by the curb, upside down." },
    { t: 'p', text: "It had taken less than a second. Nobody had seen it but Wes, and Teo, and a girl dressed as a crayon. She was Burnt Sienna, according to her hat, and she had stopped with a phone halfway to her ear." },
    { t: 'p', text: "Wes knew exactly what he was looking at. He had been on the inside of something with that shape. He had always wondered what it looked like from out here." },
    { t: 'p', text: "It looked like a person who was somewhere else, and very busy." },
    { t: 'p', text: "A pirate stopped. Then a couple in matching togas. The crayon said, “Is he—?” to nobody." },
    { t: 'choice', id: 'e7c7_tack', style: 'action', prompt: "*He is behind a wheel with his hands over his ears. People are starting to look.*", options: [
      { tag: 'Shield', text: "Get between him and the street. Stand there, back to him, big. A wall with a hat on. Say nothing.",
        fx: { stat: { 'tack.bond': 1 }, flag: { backfire: 'shield' }, log: "A truck backfired on Kirkwood." },
        blocks: [
          { t: 'p', text: "He stepped off the curb and turned around, so that his back was to the Civic and his front was to Kirkwood. He stood there. He was a big man in a fedora, and it was the most use he had been all night." },
          { t: 'p', text: "The pirate looked at him and decided to be somewhere else. The togas went with him. Wes stood with his arms at his sides and looked at the bars across the street, as if he were waiting for a bus, and did not turn around." },
          { t: 'p', text: "It was what he would want done for Nora. It was what got done to him, by Teo, by Isaiah, on the bad days. He had never been the one doing it. It felt like standing in a door." },
          { t: 'p', text: "Fifteen seconds. Then there was a scrape on the asphalt behind him, and a breath, and a voice at the level of his shoulder blades." },
          { t: 'p', text: "“I ain’t a thing you stand in front of.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "A pause. “’Preciate the shade, though.”" }
        ] },
      { tag: 'A job', text: "Crouch, catcher’s squat, eye level. Normal voice. “Tack. I can’t find Sullivan. I need you to find Sully for me.”",
        fx: { stat: { 'tack.bond': 3, 'wes.temper': -1 }, flag: { backfire: 'job' }, log: "A truck backfired on Kirkwood." },
        blocks: [
          { t: 'p', text: "He went down into a catcher’s squat beside the wheel, an arm’s length off, no closer, so that his face was level with Tack’s face. He did not touch him. He used the voice you use to ask somebody to pass the salt." },
          { t: 'p', text: "“Tack. I can’t find Sullivan. I need you to find Sully for me.”" },
          { t: 'p', text: "He saw Tack hear it. He saw him know it by the second word: what it was, and whose. It worked anyway. That was what it was for." },
          { t: 'p', text: "The eyes came back. They came up Kirkwood the way they always went, roofline, window, gap between cars, and on the second pass they found something." },
          { t: 'p', text: "“…He’s with Strand. By the bank.” The hands came down off his ears. “The balloon. You can see the balloon.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Don’t you *okay* me, you little—” A breath went in, and stayed, and came out slow. “That was mine. You ran my play on me.”" },
          { t: 'p', text: "“It’s a good play.”" },
          { t: 'p', text: "Tack looked at him from a foot away for a long second, the way a man looks at a thing before he puts it in a pocket he means to keep." }
        ] },
      { tag: 'Wait', text: "Pick up the cap. Hold it out. Wait.",
        fx: { stat: { 'tack.bond': 2 }, flag: { backfire: 'cap' }, log: "A truck backfired on Kirkwood." },
        blocks: [
          { t: 'p', text: "He bent and picked the cap up off the asphalt and turned it right side up. He knocked the grit off the brim against his leg. Then he held it out, low, at the height of a man on one knee, and he did not say a word." },
          { t: 'p', text: "He did not count out loud. He counted. The pirate went by. The togas went by. Teo moved around to the street side of the Civic without being asked and stood there as if he were reading a parking meter." },
          { t: 'p', text: "Forty seconds, by the watch. It was a long time to hold a hat out. He held it." },
          { t: 'p', text: "Then a hand came up and took it." },
          { t: 'p', text: "“You’d have made a decent medic,” said Tack, to the brim. “They don’t say much either.”" }
        ] }
    ] },
    { t: 'if', cond: "s['wes.temper'] < 1", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 1 } } } ] },
    { t: 'if', cond: "f.backfire === 'cap'", then: [
      { t: 'p', text: "Tack stood. He checked the brim of the cap with his thumb, all the way around, and put it on." }
    ], else: [
      { t: 'p', text: "Tack stood. He picked the cap up off the street, checked the brim with his thumb, all the way around, and put it on." }
    ] },
    { t: 'p', text: "His hands were shaking. He held them out in front of him and looked at them, with open dislike, like two dogs that had got into the trash. Then he put them in his pockets." },
    { t: 'p', text: "“Nobody saw that.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Catcher.”" },
    { t: 'p', text: "“Nobody saw it.”" },
    { t: 'p', text: "Tack turned his head and spat a seed he did not have. He watched the pickup’s taillights go up Kirkwood toward Indiana. Then he looked at Wes, straight, which he did not do often." },
    { t: 'p', text: "“That’s what yours looks like. From out here.” He settled the cap. “’Cept yours walks *toward.*”" },
    { t: 'p', text: "Nobody at IU had ever said it to him. Not in plain words. Not out loud, on a sidewalk, like the weather." },
    { t: 'p', text: "Wes did not answer. There was nothing in it that needed one. Beside them Teo had become very interested in the crayon. He was asking her about her hat. She was explaining that Burnt Sienna had been discontinued, which was untrue, and Teo was nodding as if it were the saddest thing he had heard all year." },
    { t: 'p', text: "Dani came around the corner from Grant with two slices on one paper plate, held up high over the crowd like something carried out of a church. Pepperoni. Not sausage. She looked at three men standing oddly beside a Civic." },
    { t: 'p', text: "“What’d I miss?”" },
    { t: 'p', text: "“A truck,” said Tack. “It was loud.”" },
    { t: 'p', text: "“This whole town’s loud.” She held out the plate. “Eat.”" },
    { t: 'p', text: "Two slices, on one plate, in the cold, with the grease already coming through." }
  ],
  next: 'cut_kasia'
});
