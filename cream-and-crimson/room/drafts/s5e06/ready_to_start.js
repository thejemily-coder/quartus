// S5E06 ready_to_start — "Ready to Start" — cap 1,400. GROUP F (Lolla's edges). VISIT #4, Friday morning.
// Fri Aug 6, 2010. I-65 north 6:10 AM EDT; Sheffield Avenue 9:30 AM CDT; the Congress Parkway gate, noon CDT.
// b1 the drive: Arcade Fire "Ready to Start" (The Suburbs, out Aug 2/3; V), twice; the Skyway; the slip in the cup holder with the others
//   (June's on the bottom; nobody reads these). Wes took the Friday off the crew (ruling 14; the make-up Saturday is E7's problem).
// b2 Rhett's garden unit (E5 green_mill continuity: four concrete steps, the drain, "Strand has descended"; the futon LOST AT SEA, so
//   no futon; an air mattress "on principle"); Sleigh Bells "Crown on the Ground" (Treats, May 2010; V) off laptop speakers; the robe;
//   the fourth season of a show about men in suits (premiered Jul 25, 2010; unnamed on the page).
// b3 the gate: Teo (laminated schedule; one card per person, KINCAID on his: teo.bond +1) and Yesenia off the South Shore from the Region
//   (Region gossip); Sully off the Rock Island from Beverly, lemonade: "A hundred seventy-five. I'm told there's music."; Kasia (lanyard,
//   small silver camera; hugs everyone; asks nobody where Caroline is).
// b4 Rhett on Kirk/Giannoulias; the governor's jury (deliberating since Jul 28-29: "still out", true to Aug 17); the Zeta line (§11 (6)),
//   aimed via Reid's Facebook status (Rhett and Reid are both social chairs; a status is public to friends): Rhett does NOT ask about Caroline.
// b5 m12 s5e06m12_fair: *Doug* from the Indiana State Fair, opening day (V Aug 6); stamped in Wes's zone (CDT). Piper knows only "north".
// NEVER: a beer in Sully's hand; Rhett asking about Caroline; the price of a pass; wristbands described (U).
// fx: teo.bond +1 (guarded at 25). Flags: s5e6Fair.
PART('ready_to_start', {
  title: "Ready to Start",
  location: "I-65 north · Sheffield Avenue · Grant Park",
  time: 'Fri Aug 6, 2010 · 6:10 AM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He was on 65 by ten past six with the sky going gray over the beans and nothing in the northbound lanes but trucks. The new Arcade Fire had been out three days. He had bought it Tuesday night off the iTunes store with a pour starting at five the next morning, and not played it, because he had decided, without telling himself so, that it was for this road." },
    { t: 'p', text: "The second song on it was “Ready to Start.” It came through the cassette adapter with the hiss the adapter put on everything, a drum like somebody running in boots and a guitar that would not settle down. He played it twice. The second time Lafayette went by on the left, and the sun came up red behind the grain elevators, and he did not touch the volume at all." },
    { t: 'p', text: "He had the day off. He had traded a Saturday for it and had not thought yet about which Saturday. That was a September kind of problem, and it was the sixth of August." },
    { t: 'p', text: "Past Gary the mills came up, flaring, and then the Skyway lifted him over the Calumet and all its rusted water. He paid the toll at the plaza and put the slip in the cup holder with the other two. June’s was on the bottom, the one Immy had read. Nobody was going to read these. The city came at him all at once off the bridge, the whole wall of it standing in the lake light, and he went up the Drive with the water on his right and the windows down." },
    { t: 'card', kind: 'time', text: "9:30 AM CDT · Sheffield Avenue" },
    { t: 'p', text: "There was no saucepan on the top step. There was no futon on the kerb. Down the four concrete steps the door stood open on a room that smelled powerfully of bleach and faintly, underneath, of the river. A dehumidifier in the corner was filling its bucket with a sound like a man thinking. In the middle of the floor the drain had a new grate on it, very shiny, as if it had been promoted." },
    { t: 'p', text: "Out of a laptop on an upturned milk crate came Sleigh Bells, “Crown on the Ground,” at a volume that was clearly the latest move in an argument with somebody upstairs. It sounded like a cheerleading squad being fed through a wood chipper. Rhett Strand stood over it in a silk robe and bare feet with a mug of coffee and did not turn it down." },
    { t: 'p', text: "“Kincaid. You have come to the waterfront.” He waved the mug at the room. “Strand has purchased air. It is a mattress. It is in that bag. He will be sleeping on his own floor, darling, as a point of honour. The landlord is to understand that Strand was not defeated by a drain. Strand has chosen the drain.”" },
    { t: 'p', text: "“It looks good, Rhett.”" },
    { t: 'p', text: "“It looks like a surgery. Put your bag by the drain. Everybody puts their bag by the drain now. It is the hearth.”" },
    { t: 'p', text: "The laptop, between songs, showed a paused man in a gray suit at a desk with a drink in his hand. Rhett was two episodes into the new season and had opinions about the ties. He gave several of them while he dressed, behind the bathroom door, at volume. The ties had got narrower since last year, and Strand regarded this as a moral development and not a fashion one. He came out in seersucker shorts and a linen shirt and a straw hat with a black band. “The park,” said Rhett. “Strand has been told there is shade. Strand has been lied to before.”" },
    { t: 'card', kind: 'time', text: "12:00 PM · the Congress Parkway gate" },
    { t: 'p', text: "It was hot already, the flat kind of heat that came up off the pavement and met the kind coming down. The crowd went up the steps from Michigan Avenue in hundreds, in cut-off shorts and borrowed hats, and the music from inside came over the trees in pieces." },
    { t: 'p', text: "Teo and Yesenia were at the gate first, off the South Shore from the Region since before ten. Teo had a backpack, a crucifix and a laminated schedule. He had made one for each of them. Each had a name on it in his block capitals. He gave Wes his without a word: *KINCAID*, the three days in three colors, the stages down the side, and on the back, in smaller capitals, *WATER. SHADE. MEET AT THE FOUNTAIN IF LOST. DO NOT GET LOST.*" },
    { t: 'p', text: "“You laminated it,” Wes said." },
    { t: 'p', text: "“It’s going to rain on somebody,” said Teo. “It won’t be us.”" },
    { t: 'if', cond: "s['teo.bond'] < 25", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "Yesenia hugged Wes as if he had come back from somewhere. She had the Region in her mouth and the whole of it on her mind: whose cousin had finally got on at the mill, and on which shift, and what his mother had said about it at church; which bakery in Hammond had shut, after fifty-one years, and whose fault that was. It was nobody’s fault, which made it worse. Teo listened to all of it as if he had not heard it on the train." },
    { t: 'p', text: "Sully came up from the Loop end, off the Rock Island from Beverly, with Tack’s blue Kentucky cap pushed back on his head and a lemonade already in his hand, the big kind with a lemon going round in it like a life ring." },
    { t: 'p', text: "“A hundred seventy-five,” said Sully. “I’m told there’s music.”" },
    { t: 'p', text: "Kasia was last, with the pass on a lanyard round her neck and a small silver camera on a cord at her wrist. She had got off the Blue Line from her cousin’s in Logan Square, and she had her ring flipped down and a pair of Docs on in the heat, on principle. She hugged everybody, Rhett twice. She took a picture of Teo’s schedule. She did not ask a single person where Caroline was, and Wes, who had braced for it, felt the question go by unasked like a car that had decided not to pull out." },
    { t: 'p', text: "They went in through the gate and down the long gravel walk under the trees, six abreast and then in twos." },
    { t: 'p', text: "Rhett had the Senate race. Rhett always had something. “Illinois,” he told the group, walking, fanning himself with the hat, “is offered a choice in November. One of them misplaced a medal. The other one’s family bank fell down. Illinois asks only that you pick a lane.”" },
    { t: 'p', text: "“And the governor?” said Yesenia, who wanted the whole set." },
    { t: 'p', text: "“The former governor. And the jury is still out, darling, which in this state is a tourism slogan.” He put the hat back on. “Meanwhile, in Bloomington, Zeta Chi is suspended through the fall, and its heir apparent has announced on Facebook that he will be attending Lady Gaga. Three exclamation points. The system works.”" },
    { t: 'p', text: "Teo laughed through his nose. Kasia looked at the trees. Wes looked at the schedule, at Friday, at the south stage, at the last name in the south column, and said nothing. Rhett did not look at him. He had said a thing about Zeta, and it was about Zeta." },
    { t: 'p', text: "At five past twelve a car went by in his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "live from the fairgrounds. the butter cow has been unveiled. its a cow. nana lou scored it a six and says the 1994 cow would have lapped it", time: 'Fri 12:05 PM' }
    ] },
    { t: 'p', text: "Speedway, the first day of the State Fair, with her grandmother on the midway and a new phone that would take a picture of a butter cow. She thought he was north. North was all he had given her, and she had taken it like a lap time, and asked nothing else." },
    { t: 'choice', id: 's5e06m12_fair', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*the butter cow has been unveiled.*", options: [
      { tag: 'Copy', text: "lambda copies. calling it monday", sms: "lambda copies. calling it monday", time: 'Fri 12:07 PM',
        fx: { flag: { s5e6Fair: 'copy' }, log: "Fri Aug 6, noon. Piper texted from the State Fair. I copied and said I'd call Monday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "monday. doug will hold the cow for you", time: 'Fri 12:09 PM' }
          ] },
          { t: 'p', text: "He put the phone away grinning. Sully watched him do it and said nothing about it, in the loud way he said nothing about things." }
        ] },
      { tag: 'Hold it', text: "Don't answer until he's south.", noSend: true,
        fx: { flag: { s5e6Fair: 'hold' }, log: "Fri Aug 6, noon. Piper texted from the State Fair. I held it till I was south." },
        blocks: [
          { t: 'p', text: "He read it twice and put it back in his pocket unanswered. It would keep. Her things always kept: she sent them the way she called a race, and she did not stand by the phone after. He would answer it from Indiana, where it had come from." }
        ] }
    ] },
    { t: 'p', text: "Ahead of them, past the trees, the park opened up into grass and people as far as the lake, with a stage at each end of it like the two ends of an argument. Teo held up the schedule like a referee’s card and pointed them north." }
  ],
  next: 'the_rail'
});
