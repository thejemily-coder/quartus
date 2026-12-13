// S5E05 clarksville — cap 2,100. Sat Jul 10, 2010. Carmel 4:40 AM EDT -> Clarksville, Tennessee 8:30 AM CDT; the day until 5 PM CDT.
// Kaylee (5 since April 2010; DECISIONS S5E05 KAYLEE): FAMILY FRAMING ONLY. She REMEMBERS Wes from Oct 3, 2009 (s1e04: the scar, slept on him, "You're loud in there.", Sully's hair). Brandi does not speak (a car at the curb, a hand out the window); everything about her is as Tack tells it.
// E4 R1 (ONE if-block): Tack's first line keys to f.s5TackDateSet (there | phone | kaylee). Canon (real save) = there.
// c2 s5e05c2_kaylee (dozer | chalk | hat) -> s5e5Kaylee. m2 s5e05m2_splash (in | bench) -> s5e5Splash. tack.bond +1 fixed (guarded at cap 30).
// Route (checked): I-65 to Bowling Green, the two-lane west through Russellville and Guthrie, under I-24 into Clarksville. Central time from
//   mid-Kentucky on. "Laredo" (Band of Horses) and "Find Your Love" (Drake) named once each, no lyric. The park is not named.
// LEDGER: the blue Kentucky cap went to Sully in April (S4E10-11); Tack wears the GRAY cap. Brandi's white Cavalier; her typed half-page of
//   October ("NO RED DYE... red is a flavor, it is not"; "She will fall asleep on whoever is warmest") is Wes's to remember. The dozer's name
//   is between Kaylee and the dozer. "Is it sad for the field?" is Kaylee's idiom, known to Wes by telephone.
// Tack echoes "House is where the men are, Catcher. The rest is lumber." knowingly and says so.
// NEVER: Brandi speaking; a named park; the May floods; the hard truth (tacks_porch); Caroline's name; anything adult near the child.
// Flags: s5Clarksville true, s5e5Kaylee, s5e5Splash.
PART('clarksville', {
  title: "Clarksville",
  location: "Clarksville, Tennessee · off the Fort Campbell road",
  time: 'Sat Jul 10, 2010 · 8:30 AM CDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He left Carmel at twenty to five with the thermos between his knees and the house dark behind him. Interstate 65 was trucks and their running lights as far as Seymour. He had Louisville before the heat: the bridge at sunup, the Ohio underneath it pink and perfectly flat, the city still deciding whether to get up." },
    { t: 'p', text: "South of Elizabethtown the phone gave him an hour back, and the shuffle in the cassette adapter came round to Band of Horses, “Laredo,” and he let it run. At Bowling Green he left the interstate for a two-lane going west through tobacco, with a barn every half mile and a church every mile. Russellville. Guthrie. The Tennessee line was a green sign and a fireworks store." },
    { t: 'p', text: "Clarksville began on the far side of Interstate 24 and faced one way, toward a gate. Fort Campbell Boulevard ran out to it between barbershops with flags in the windows, pawnshops, title loans, a tattoo parlor with a chapel next door. The apartments were off that road, two stories of tan brick with the stairs on the outside. Tack was sitting on the bottom step of his with a coffee, in the gray cap, as if he had been issued there." },
    { t: 'p', text: "He did not get up. He looked at the Accord, and at the bugs on the front of it, and at Wes." },
    // E4 R1 — Tack's first line keys to s5TackDateSet (there | phone | kaylee). Canon (real save): 'there'.
    { t: 'if', cond: "f.s5TackDateSet === 'phone'", then: [
      { t: 'p', text: "“You asked what don’t go on a phone,” Tack said. “Tonight. Porch. Not before.”" }
    ], else: [
      { t: 'if', cond: "f.s5TackDateSet === 'kaylee'", then: [
        { t: 'p', text: "“She’s been askin’ is the dozer man comin’,” Tack said. “I said he asked after you first.”" }
      ], else: [
        { t: 'p', text: "“Said you’d be here. You’re here,” Tack said. “That’s two for two, Catcher.”" }
      ] }
    ] },
    { t: 'p', text: "“Hello, Tack.”" },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "“Four hours forty.”" },
    { t: 'p', text: "“You stopped.”" },
    { t: 'p', text: "“Once.”" },
    { t: 'p', text: "“Huh.” He moved over six inches on the step, which was the welcome, and held the coffee out. It was the same coffee. It could have patched a road." },
    { t: 'p', text: "The Ranger was nosed in at the curb with a ratchet strap still coiled in the bed. On the dash, against the glass, stood a piece of folded construction paper that a month of Tennessee sun had taken from orange to the color of a peach. He could read it through the windshield. ***DADDY AND THE DOZER.*** He had heard it described on a telephone, on Father’s Day, and had pictured it larger." },
    { t: 'p', text: "“It slides,” Tack said, seeing where he was looking. “Every left turn. I put it back.”" },
    { t: 'p', text: "At nine a white Cavalier pulled up to the curb and stood there running. A rear door opened. A hand came out of the driver’s window, flat, and lifted once at the two of them, and that was all he saw of Brandi all day. She was due at work. The door shut and the car went on." },
    { t: 'p', text: "What it had left on the walk was five years old, as of April, and wore a backpack wider than her back. She had Tack’s jaw, set level, and she did not run to anybody. She came up the walk at her own speed and stopped in front of Wes and inspected him from the boots up. When she got to his face she reached up and put one finger on the scar through his eyebrow, the way she had in October, to check it was still where she had left it." },
    { t: 'p', text: "“You’re the one I slept on,” she said." },
    { t: 'p', text: "“I’m the one.”" },
    { t: 'p', text: "“You were loud in there.” She took the finger back. “Where’s the hair man?”" },
    { t: 'p', text: "“Sully’s in Chicago. He kept his hair. He says you owe him a little bit of it.”" },
    { t: 'p', text: "She considered that and let it stand. Then she looked at his boots again, which had concrete on the toes. “Daddy says you’re the dozer man now.”" },
    { t: 'p', text: "“I told her you work in the dirt,” Tack said. “She’s made up her mind about what that is.”" },
    { t: 'p', text: "“I don’t have a dozer,” Wes said. He got down on his heels. It was the only height from which he had ever been any good to anyone. “I tie steel. It goes inside the concrete, so it doesn’t crack.”" },
    { t: 'p', text: "Kaylee thought about that. “Then nobody sees it.”" },
    { t: 'p', text: "“Nobody sees it.”" },
    { t: 'p', text: "“That’s sad for the steel,” she said, and looked at the sack in his hand, since business was business." },
    { t: 'choice', id: 's5e05c2_kaylee', style: 'action', prompt: "*He had not come four hours forty empty-handed.*", options: [
      { tag: 'The dozer', text: "A yellow die-cast bulldozer.",
        fx: { flag: { s5e5Kaylee: 'dozer' }, log: "Sat Jul 10, Clarksville. I brought Kaylee a yellow die-cast bulldozer." },
        blocks: [
          { t: 'p', text: "It was a yellow bulldozer the length of her forearm, die-cast, with a blade that went up and down. She worked the blade twice. She turned it over and looked at the underneath, as her father would have." },
          { t: 'p', text: "“It don’t have a face.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“I’ll do it one,” said Kaylee, and put it under her arm for good." },
          { t: 'p', text: "“What’s the big one called?” Wes asked. “The real one.”" },
          { t: 'p', text: "“That’s private.”" }
        ] },
      { tag: 'The chalk', text: "A bucket of sidewalk chalk.",
        fx: { flag: { s5e5Kaylee: 'chalk' }, log: "Sat Jul 10, Clarksville. I brought Kaylee a bucket of sidewalk chalk." },
        blocks: [
          { t: 'p', text: "It was a bucket of sidewalk chalk, twenty sticks as thick as broom handles. She counted the colors out loud and got to eleven before she repeated one. Then she sat down on the walk where she stood and drew the dozer, yellow, with a face on it." },
          { t: 'p', text: "Under it she laid down a row of hard gray lines and scrubbed them over with her palm until they were gone." },
          { t: 'p', text: "“That’s the steel,” Kaylee said. “I put it in. You can’t see it.”" },
          { t: 'p', text: "“That’s how you know it’s done right,” Wes said." }
        ] },
      { tag: 'The hat', text: "A kid’s hard hat from the site trailer, with her name on it.",
        fx: { flag: { s5e5Kaylee: 'hat' }, log: "Sat Jul 10, Clarksville. I brought Kaylee a kid's hard hat from the site trailer, with her name on it in Walt's paint pen." },
        blocks: [
          { t: 'p', text: "It was a child’s hard hat, yellow, out of the box in the site trailer that was kept for owners’ grandchildren. Across the front, in white paint pen and capitals an inch high, it said ***KAYLEE.***" },
          { t: 'p', text: "She could read that much. She put it on with both hands and it came down to her eyebrows, and she left it there. She would wear it into the water." },
          { t: 'p', text: "“Who lettered that?” Tack said." },
          { t: 'p', text: "“Walt. The superintendent.”" },
          { t: 'p', text: "“He letters good.”" }
        ] }
    ] },
    { t: 'p', text: "She accepted tribute. She gave him her backpack to carry, which was his answer." },
    { t: 'p', text: "The apartment was on the second floor and took a minute to see. A cot along one wall, made tight enough to bounce a quarter. His mamaw’s pan on the stove, black, alone. The lamp was new and the chair was not. Above the table a horse in crayon was taped to the wall by its four corners; it had six legs, as it had had in a basement in Bloomington, and had come four hundred miles without losing one." },
    { t: 'p', text: "Off the kitchen there was a second room the size of a closet. It held a small bed with a quilt, a night-light shaped like a moon, and a shelf with nine books on it standing in order of height. Everything in it had been bought new. Nothing else in the apartment had." },
    { t: 'p', text: "Kaylee changed for the water in there with the door shut, and announced through it that nobody was to come in, and nobody had been going to." },
    { t: 'card', kind: 'time', text: "10:15 AM · a city park" },
    { t: 'p', text: "The splash pad was a slab of blue concrete with a fountain in the middle and jets set flush in a ring, going off in an order no child had ever worked out. Kaylee ran laps of the fountain with her elbows out. Tack sat on the bench with a paper cup for the hulls, and counted them aloud like pitches." },
    { t: 'p', text: "“Nine. Ten. That’s a ball, you cut the corner. Eleven.”" },
    { t: 'p', text: "“School’s in a month,” he said, between eleven and twelve, without turning his head. “I been to the office. Woman took my license and run a copy of it and put me in a book.”" },
    { t: 'p', text: "“The line,” Wes said. He had been told about the line on a porch in May: the trucks pulling up one at a time, the children walked out, each driver’s face checked against a list." },
    { t: 'p', text: "“The line. I’m on it.” A hull went into the cup. “She looked at the picture and she looked at me. Said I didn’t need to stand at attention for it. I said I wasn’t. I was.”" },
    { t: 'p', text: "“How’d your face do?”" },
    { t: 'p', text: "“Passed,” said Tack. “First thing it ever passed without a board.”" },
    { t: 'choice', id: 's5e05m2_splash', style: 'action', prompt: "*“Dozer man! It’s not cold!”*", options: [
      { tag: 'Go in', text: "Boots off. Jeans on. Go in.",
        fx: { flag: { s5e5Splash: 'in' }, log: "Sat Jul 10. I went into the splash pad in my jeans. I was told where to stand." },
        blocks: [
          { t: 'p', text: "He unlaced the boots and set them under the bench with the socks in them and went in in his jeans. It was cold. Kaylee took him by two fingers and stood him over a jet that was not doing anything and told him not to move." },
          { t: 'p', text: "It caught him under the chin. She laughed so hard she sat down in the water." },
          { t: 'p', text: "“Twelve,” Tack said, from the bench. “Catcher’s interference.”" }
        ] },
      { tag: 'The bench', text: "Hold the towel.",
        fx: { flag: { s5e5Splash: 'bench' }, log: "Sat Jul 10. I held the towel at the splash pad. It was a job." },
        blocks: [
          { t: 'p', text: "He held the towel. It had ducks on it. Every third lap she came off the concrete at a run, was wrapped, was rubbed once about the head, and went back out dripping, and he understood that he had been assigned a base." },
          { t: 'p', text: "“Twelve,” Tack said. “You’re doin’ fine. Towel’s a position.”" }
        ] }
    ] },
    { t: 'p', text: "They ate at the Sonic on the boulevard, in the Ranger, three across, with the tray hung on Tack’s window. Tater tots. Drake was on the lot speaker, “Find Your Love,” for the second time since they had parked. Wes’s cherry limeade came with the paper still on the end of the straw, and Kaylee looked at the color of it for some time." },
    { t: 'p', text: "“Red is a flavor,” she said." },
    { t: 'p', text: "“It ain’t,” said Tack." },
    { t: 'p', text: "“No red dye,” Wes said. “I got the memo. It was typed.”" },
    { t: 'p', text: "Tack looked at him across the top of his daughter’s head. “That was October.”" },
    { t: 'p', text: "“It was a good memo.”" },
    { t: 'p', text: "Kaylee ate a tot. She had the middle of the seat and the run of both men. “Do you got a girl?” she asked Wes." },
    { t: 'p', text: "“He’s got a schedule,” Tack said, to the tray." },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "“Your dad says he’s on a new field,” Wes said to her. “Is it sad for the field?”" },
    { t: 'p', text: "She gave it the thought it deserved. “It’s getting houses,” she said. “Houses is okay. It was sad for the *store* one.”" },
    { t: 'p', text: "“She’s got a whole docket,” said Tack." },
    { t: 'p', text: "Kaylee did not follow that and did not mean to be left out of it. She explained the Sonic to Wes instead. The girls had wheels on their feet. You pushed the red button and a voice came out, and you did not push it twice, because the voice could tell. The mints were for after. She had it all in order, and she gave it to him like a safety briefing, and he listened to it like one." },
    { t: 'p', text: "By one it was too hot to be anywhere. Tack backed the truck under a water oak at the end of the lot at the apartments and dropped the tailgate and opened both doors of the cab, so that what air there was could come through, and spread a moving blanket in the bed. Kaylee lay down on it between them to show how it was done and was asleep before she had finished showing." },
    { t: 'p', text: "She had gone over on her side against her father, with one fist shut in his shirt. Wes remembered the last line of the typed half-page. *She will fall asleep on whoever is warmest.* In October that had been Wes, and her mother had told him why it was not Lyle yet. He did not bring it up. Tack was looking at the fist." },
    { t: 'p', text: "For fifty minutes neither of them moved. A fly worked the tailgate. Somewhere on the post, a long way off, something heavy was being fired at nothing." },
    { t: 'p', text: "“This is the job,” Tack said, low, with his mouth hardly open. “Rest’s lumber.” A while went by. “I said that about a house once.”" },
    { t: 'p', text: "“I was there.”" },
    { t: 'p', text: "“I know you was. I’m sayin’ I hear myself.” He looked up into the oak. “Her mama’s raisin’ her right. She’s just doin’ it tired. On her feet all day at a bakery, and then this one, and then me turnin’ up in May with a diploma like it was a paycheck.” He breathed out through his nose. “I’d be tired of me too.”" },
    { t: 'p', text: "At five the Cavalier came back to the same place at the curb. There was a booster seat, and a buckle that Tack did and then tested, as he tested everything. Before she would be lifted in, Kaylee stood on the curb and looked up at Wes, squinting, a contractor at the end of a walk-through." },
    { t: 'p', text: "“You can come back,” she said. “Bring the steel. I want to see it before it goes in.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "She waved out the back window with her whole arm, at both of them and then, on reflection, at the truck." },
    { t: 'p', text: "Tack watched the car to the corner. It signaled and turned and was gone. He stood there for some time afterward with his hands hanging, looking at the corner. Wes found something to look at on the Accord." },
    { t: 'set', fx: { flag: { s5Clarksville: true } } }
  ],
  next: 'tacks_porch'
});
