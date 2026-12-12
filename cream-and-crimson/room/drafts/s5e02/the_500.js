// S5E02 the_500 — "Back Home Again" — SET PIECE — TIER-1 (Piper). USER BEAT (3), Q3. Speedway, Indiana.
// Sun May 30, 2010, 5:50 AM - 6:15 PM. Heat 2. The 94th Indianapolis 500, from the Turn Three infield, with Jo Batista and Ricky Voss
// (crew kids, 18 and 19). Piper is OFF DUTY and narrates the WHOLE race live in the booth voice into his left ear; she goes silent ONCE,
// at the lap-199 crash in the north short chute. Verified race facts only (section 9): the pole car leads into One and the red car passes
// within a lap; a crash before the field has come round once; the red car leads most of the day; the pole-sitter stalls in his pit;
// a Brazilian from the last row comes through the field; the end is fuel; the last-lap crash into the catch fence; the winner takes it
// under yellow; the driver in the fence is awake; a Scotsman drinks the milk; about 95 degrees. Mick's car: no number, driver, sponsor
// or place; "running at the finish." Mick on the scanner only. Nana Lou seen across Sixteenth Street, not met.
// c10 s5e02c10_stand (fence | cooler | truck). 6:05 PM on Sixteenth Street: SULLY 107., Teddy on Mom's phone, and the desk's race Item
// (FIXED TEXT, sent 4:52 PM); m12 s5e02m12_item (Received. | You listened. | The fence held.). "Tower's calling Lambda."
// The Item's "inside of the fence" is read two ways, keyed to s5RaceTold (set in a_friends_family on the race roads of c9).
// NEVER: Mick or Nana Lou met; a driver named in Piper's mouth; a lap count for the leader; the crash as spectacle; Piper asking who
// the tower is; Wes hiding the phone; Wes drunk (two beers by three, water after). Needle-drop: Ke$ha, "Your Love Is My Drug" (Jan 2010).
// Flags: s5e2Stand, s5InfieldDay, s5RaceItem, s5e2Item. No stat fx.
PART('the_500', {
  title: "Back Home Again",
  location: "Speedway · Sixteenth Street, then the Turn Three infield",
  time: 'Sun May 30, 2010 · 5:50 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Sixteenth Street at ten to six was already a river running one way. Every lawn was a parking lot and every lot had a sign, hand-lettered on the back of something else: *$15.* *$20 EZ OUT.* *PARK HERE GOD BLESS.* A man in a Colts jersey and bedroom slippers took Wes’s fifteen dollars, pointed the Accord at a gap between a conversion van and a birdbath, and said “Whoa” with his whole arm when the bumper was a foot from the birdbath." },
    { t: 'p', text: "It was seventy-six degrees and the sun was not properly up. People were walking west in the street itself with coolers on their shoulders and folding chairs on their backs, and nobody was in a hurry, and all of them were going to the same place. He had lived twenty miles from this his whole life. He had only ever heard it on the radio in the garage, with his father sorting screws." },
    { t: 'p', text: "Across the street from the corner, on a square of grass in front of a white house, a small old woman sat in a lawn chair in a cash apron. Her sign said *$20 NO EXCEPTIONS.* She was waving a minivan up over her curb with two fingers, like a ramp agent bringing in a jet, and the minivan was doing exactly what it was told." },
    { t: 'p', text: "“That’s Nana Lou.” Piper was on the curb beside him; he had not seen her arrive. “Don’t make eye contact. She’ll charge you.”" },
    { t: 'p', text: "She had the red jacket tied round her waist by its cream sleeves, so that *DOUG* hung upside down across the backs of her legs. A scanner the size of a brick was clipped to her hip. A headset sat round her neck, and off the scanner ran a splitter with one loose earbud swinging on its wire. The bleached hair was jammed up under a team cap, plain black, a small stitched crest, the kind nobody sells. She had a white stripe of zinc across her nose already, and under it the grin with the chip in it." },
    { t: 'p', text: "“You’re early,” Wes said." },
    { t: 'p', text: "“I’ve been up since three. I *live* here.” She took his left wrist, turned it over, and cinched a paper wristband on it with her teeth holding the tab. “There. You’re livestock. Come on.”" },
    { t: 'p', text: "They went up Georgetown Road with the crowd, under the back of a grandstand as long as a town, and through a gate where a man in a yellow shirt looked at their wrists and not their faces. Then the road went down and into a tunnel. It was cool in there and it smelled of wet concrete and last night’s beer, and a thousand feet rang in it, and somebody up ahead howled to hear the echo and forty people howled back. Over their heads was the racetrack. He was walking under it." },
    { t: 'p', text: "They came up into the light on the inside." },
    { t: 'p', text: "“*Lambda.*” She had turned round to watch his face do it, walking backward. “You came through the *tunnel.*”" },
    { t: 'p', text: "It was a county. That was his first thought. There was a golf course in it. There were roads, and a hospital, and a tower shaped like a stack of dinner plates, and two and a half miles of banked asphalt going round the whole of it behind a fence, flat and gray and empty, so wide across that the grandstands on the far side were a low line of haze." },
    { t: 'p', text: "“Close your mouth,” Piper said kindly. “You look like a tourist.”" },
    { t: 'card', kind: 'location', text: "THE TURN THREE INFIELD · 6:40 AM" },
    { t: 'p', text: "The truck was a white three-quarter-ton with a ladder rack and a shop’s name on the door under a skin of dust, backed in forty yards from the fence where the track bent left out of the back straight. On the tailgate were a girl and a boy and a cooler. The cooler was red. Across the lid, in black marker, in capitals a foot long, it said ***LAMBDA.***" },
    { t: 'p', text: "“It’s real,” Wes said." },
    { t: 'p', text: "“Doug doesn’t lie.”" },
    { t: 'p', text: "The girl was Jo Batista. She was eighteen and built like a middle infielder, with a braid through the back of a ball cap and a tire gauge on a lanyard round her neck for no reason he ever learned. Her father changed right fronts. She ran the cooler like a pit box: you asked, she handed, the lid was shut again before the cold got out. The boy was Ricky Voss, nineteen, a fabricator’s kid with welder’s freckles up both forearms, and he was sunburned by eight o’clock in the morning and at peace with it." },
    { t: 'p', text: "“So you’re the fraternity,” Jo said." },
    { t: 'p', text: "“I’m one of them.”" },
    { t: 'p', text: "“She said you fell in a fountain.”" },
    { t: 'p', text: "“I was taken into a fountain.”" },
    { t: 'p', text: "Jo considered that and handed him a water, which he understood to be a ruling in his favor. They had done this every year of their lives, the three of them. It showed in how little they looked at any of it. Ricky slept for twenty minutes sitting up. Two rows over somebody’s truck had Ke$ha going with all four doors open, *your love, your love, your love is my drug,* and a girl in a bikini top and rubber boots was dancing to it on a cooler at seven in the morning. To the south, toward the far turn, the infield got louder and lower: couches hauled in on trailers, a kiddie pool, a man asleep in the kiddie pool." },
    { t: 'p', text: "“That’s the Snake Pit,” Jo said, not turning her head. “We don’t go down there. We *come from* something.”" },
    { t: 'p', text: "The heat came up with the sun and did not stop when the sun was up. By ten the tailgate was too hot for the backs of his knees. Piper thumbed the scanner through its channels, a wash of static and men saying numbers, and stopped on one. A flat voice said a tire pressure. It said it again, to somebody who had not written it down." },
    { t: 'p', text: "“That’s my dad.” She held the loose earbud out to him by its wire. “That’s him *happy.*”" },
    { t: 'p', text: "He put it in his right ear. The voice said *copy* and nothing else. A quarter of a mile away, across the grass and a road and the far side of a wall, there was a line of men in firesuits the size of matchheads, and one of them was hers." },
    { t: 'p', text: "“He doesn’t know you exist,” Piper said. “Which is the correct amount.”" },
    { t: 'p', text: "The ceremony reached the infield in pieces, through speakers that had been bad since Eisenhower. A prayer, most of it wind. The anthem, and a quarter of a million people taking their hats off at slightly different times, and jets coming over low enough that Ricky woke up. Then a man’s big easy voice started *Back Home Again in Indiana,* and the whole place stood." },
    { t: 'p', text: "Wes had not known they would stand. Nobody had told them to. Three hundred thousand people in ninety-degree heat got to their feet for a song about new-mown hay and a river, and a great many of them sang it, badly, and he found that he knew every word and had never once learned them. It was the Wabash in the song. He had stood on it two Saturdays ago. He let that be a fact and kept singing." },
    { t: 'p', text: "The balloons went up on the last line, thousands, all colors, out of a tent by the tower, and slid away east on the hot wind. Jo was crying. She was doing it with her jaw set, straight ahead, like somebody driving in rain." },
    { t: 'p', text: "“I’m not,” Jo said." },
    { t: 'p', text: "“Nobody said anything,” Ricky said." },
    { t: 'p', text: "“It’s the balloons. They’re bad for birds.”" },
    { t: 'p', text: "Then the command came, an old woman’s voice gone to gravel through the speakers, and Piper said every word of it along with her without making a sound. Thirty-three engines caught. He felt it in the tailgate before he heard it. Up in the flag stand an old movie star in sunglasses was holding the green flag like a man who had been handed somebody’s baby, and Ricky said they would never get him down from there, they would have to send a truck." },
    { t: 'p', text: "Piper pulled the headset up over the cap and settled one cup on her right ear and left the other off. She looked at him. Her whole face had changed; it had gone still and bright, like a shop with the lights just switched on." },
    { t: 'p', text: "“Earbud in the right,” she said. “That’s the world. I’m the left.”" },
    { t: 'choice', id: 's5e02c10_stand', style: 'action', prompt: "*Three warm-up laps. Where does he want to be when they come round at speed?*", options: [
      { tag: 'Close', text: "At the fence, with her.",
        fx: { flag: { s5e2Stand: 'fence', s5InfieldDay: true }, log: "Sun May 30, the 500. I stood at the fence in Turn Three for the green flag." },
        blocks: [
          { t: 'p', text: "She took him down to the fence by the shirt. There were four rows of people on it already and she went through them sideways, small and absolute, saying “crew, crew, sorry, crew,” which was not true today and worked anyway." },
          { t: 'p', text: "They came round slow three times, in rows of three, bright as candy, weaving to heat the tires. Then the sound on the far side of the grounds went up an octave and stayed there." },
          { t: 'p', text: "He was not ready. Nobody could have got him ready. They came off the back straight into Three at two hundred and twenty miles an hour, thirty-three of them in a pack, and it was not a noise so much as a thing done to his chest: a tearing, a sheet of it, with the air behind it sucking his shirt flat to his ribs. He had his fingers in the chain link. The fence was shaking in his hands. They were gone into Four before his eyes had picked one car out of the rest, and the smell came after them, hot rubber and something sweet." },
          { t: 'p', text: "“*YEAH,*” Piper screamed, in no voice at all, and beat on his shoulder with her open hand." }
        ] },
      { tag: 'The view', text: "On the cooler, above the crowd.",
        fx: { flag: { s5e2Stand: 'cooler', s5InfieldDay: true }, log: "Sun May 30, the 500. I stood on the cooler with my name on it for the green flag." },
        blocks: [
          { t: 'p', text: "“Up,” Piper said, and slapped the lid. “It’s got your name on it. It’s load-rated.”" },
          { t: 'p', text: "He stood on *LAMBDA* in the bed of the truck and she stood on the rail beside him with one hand in the back of his belt. From up there he had the whole bend: the end of the back straight, the turn, the short flat run to Four, and six rows of the backs of heads between him and the fence." },
          { t: 'p', text: "They came round slow three times, in rows of three, bright as candy. Then the sound on the far side of the grounds went up an octave and stayed there, and they came off the back straight at two hundred and twenty miles an hour, thirty-three of them, and from above he could see what the fence people could not. It was a single thing. A string of color pulled through the turn in one long draw, nose to tail, so close together and so exactly on one line that it looked like something on a wire. The noise arrived a half-second behind it and went through the truck bed into his boots." },
          { t: 'p', text: "“*YEAH,*” Piper screamed, in no voice at all, and hauled on his belt like a bell rope." }
        ] },
      { tag: 'Listen', text: "Back by the truck, one earbud in.",
        fx: { flag: { s5e2Stand: 'truck', s5InfieldDay: true }, log: "Sun May 30, the 500. I stayed back by the truck with one earbud in for the green flag." },
        blocks: [
          { t: 'p', text: "He stayed where the shade was, a strip of it a foot wide along the side of the truck, and she looked at him and then stayed too. “The radio seats,” she said. “Okay. Purist.”" },
          { t: 'p', text: "In his right ear a man was saying the names of the front row with forty years of the same Sunday in his voice. They came round slow three times; he saw them as color between people’s shoulders. Then the sound on the far side of the grounds went up an octave and stayed there, and the man in his ear said *green, green, green,* and a second and a half later they came off the back straight at two hundred and twenty miles an hour and the radio was simply gone. So was everything else. It went through the truck door at his back and into his teeth. The side mirror was shaking. He could see about a yard of racetrack and it was a smear." },
          { t: 'p', text: "“*YEAH,*” Piper screamed, in no voice at all, six inches from him, and beat on the fender with her open hand." }
        ] }
    ] },
