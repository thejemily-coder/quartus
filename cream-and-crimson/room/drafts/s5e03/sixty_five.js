// S5E03 sixty_five — "Sixty-Five" — Sat Jun 5, 7:10 AM EDT. The Accord, I-65 south; Columbus, Indiana; SR 46 west. pov wes. Heat 0.
// Group D (Nora). Nora with the Pentax in her lap (shown, not said), the D40 in the bag, one earbud, a burned CD she does not claim
// (Arcade Fire's new single on it; narration names it once). Ellen's green felt-tip list for Connor on the back of an envelope.
// Columbus: Connor near the church, starts Monday; comes down in socks; ten minutes; one question about the crew, none about girls.
// m5 s5e03m5_connor (up | curb | Nora alone: a photograph and an opinion of his refrigerator). SR 46 west through Nashville:
// two true things; he almost starts the ask; she asks him to wait till she has seen it. NEVER: Caroline named to Connor; Kelsey;
// the ask itself; the crush named or teased. Nora 16: family frame only. Flag s5ConnorColumbus.
PART('sixty_five', {
  title: "Sixty-Five",
  location: "I-65 south · Columbus, Indiana · State Road 46",
  time: 'Sat Jun 5, 2010 · 7:10 AM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Their mother caught them at the door with a green felt-tip in her teeth and an envelope from the bank flattened against the frame, writing on the back of it upside down to herself." },
    { t: 'p', text: "“For your brother,” Ellen said, around the pen, and then took the pen out. “It’s on the way if you go the long way. Go the long way.” She held it out to Nora, not Wes. That was a ruling too." },
    { t: 'p', text: "Nora read it in the passenger seat while he backed out past the Hendersons’ sprinkler, which was off, for once, the lawn steaming a little in the early sun. *CONNOR. 1. Renter’s insurance. Get it IN WRITING. 2. A plunger BEFORE you need one. 3. A vegetable that is not corn. 4. Sunday. Love, Mom.* Number four had been underlined and then, it looked like, reconsidered and underlined again." },
    { t: 'p', text: "“She wrote *Sunday* as a list item,” Nora said." },
    { t: 'p', text: "“It is one.”" },
    { t: 'p', text: "She folded it in half and put it in the cup holder and sat back. She had the Pentax in her lap, both hands on it, the strap wound twice round one wrist, the way somebody holds a thing they have no intention of needing yet. The D40 was in the bag at her feet with its lens cap on. One earbud in. The other one hung down against the army jacket and ticked faintly whenever the music got loud." },
    { t: 'p', text: "At the light at Rangeline she reached over without asking and put a CD in the player. It was a burned one, silver, nothing written on it at all. She did not say where it had come from or who it was for. The first song was the new Arcade Fire, the one about the suburbs, a piano going along like somebody walking home and not in a hurry about it, and she turned it up one notch and looked out her window at Carmel going past, and Wes understood he had been given a present and that if he said so it would be taken back." },
    { t: 'p', text: "He did not say so. He took 465 around to 65 and pointed the car south." },
    { t: 'p', text: "Sixty-five on a Saturday in June was trucks, corn not yet knee-high, and billboards for fireworks and for Jesus. Nora shot none of them. The Pentax did not get wasted on billboards." },
    { t: 'p', text: "Columbus was an hour. Connor’s new place was a brick two-story off a quiet street, three blocks from the church with the tall thin spire like a pencil somebody had stood on end, the one their brother had been explaining to people since May as “by the guy who did the airport in Washington,” as if that settled where it was. He started Monday. The F-150 was out front with the Purdue flag back on its antenna." },
    { t: 'p', text: "He came down in socks, gray ones, carrying a mug, ducking at the top of the outside stairs out of a lifetime’s habit and then remembering there was no frame there and straightening all six foot four of himself, surprised." },
    { t: 'p', text: "He looked at the car first. Then at Nora, through the windshield, who lifted two fingers off the Pentax. Then at Wes, a long brother look, top to bottom, as if checking a part he had signed for." },
    { t: 'p', text: "Wes held out the envelope. Connor read it standing there and laughed once through his nose at number three." },
    { t: 'p', text: "“They put you on wire yet?” he said." },
    { t: 'p', text: "“Two weeks. Tying steel with Beto. Two out of three hold.”" },
    { t: 'p', text: "“Two out of three.” Connor nodded slowly, the way he nodded at a load figure. “That’s a passing grade on a bridge nobody drives on.” He folded Ellen’s list and put it in the mug hand, against the mug. He did not ask anything else. Wes stood on the curb in the sun and felt how much a brother could say by asking only about rebar." },
    { t: 'choice', id: 's5e03m5_connor', style: 'action', prompt: "*Ten minutes. Connor’s new door is open at the top of the stairs.*", options: [
      { tag: 'Go up', text: "Go up and see the apartment.",
        fx: { flag: { s5ConnorColumbus: 'up' }, log: "Sat Jun 5, Columbus. Went up and saw Connor's new apartment on the way south." },
        blocks: [
          { t: 'p', text: "It was two rooms and a kitchen with a window over the sink that looked at another window. There was a mattress on the floor made up with hospital corners, which was their father, and a drafting lamp clamped to a card table, which was Connor, and the Old Oaken Bucket, travel size, on the windowsill where the light could get at it." },
          { t: 'p', text: "Connor hit his head on the kitchen doorframe going through. “Sorry,” he said to it, and rubbed the place, and showed Wes where the plunger was going to go." }
        ] },
      { tag: 'Curb', text: "Stay on the curb. It’s his.",
        fx: { flag: { s5ConnorColumbus: 'curb' }, log: "Sat Jun 5, Columbus. Stayed on the curb with Connor ten minutes. He asked about the crew." },
        blocks: [
          { t: 'p', text: "He stayed where he was. Connor seemed to understand that the apartment would keep and that the curb was the visit. They stood with the engine ticking and talked about the heat and a dog two doors down that had been barking since Tuesday, until the ten minutes were up." },
          { t: 'p', text: "Going back up, Connor caught his shoulder on the outside rail. “Sorry,” he told the rail." }
        ] },
      { tag: 'Nora', text: "Let Nora go up. She’s already got the door open.",
        fx: { flag: { s5ConnorColumbus: 'nora' }, log: "Sat Jun 5, Columbus. Nora went up to see Connor's apartment. She came back with a photograph and an opinion." },
        blocks: [
          { t: 'p', text: "Nora was already out of the car. She went up the outside stairs with the D40 out of the bag, past Connor, without asking, and the screen door banged behind her, and the brothers stood on the curb and listened to the small dry shutter go four times upstairs." },
          { t: 'p', text: "She came down with one frame she was satisfied with and an opinion. “He has a refrigerator with a mustard in it,” she said, getting back in. “Only a mustard. It’s on the middle shelf. Like it’s in a museum.”" },
          { t: 'p', text: "“It’s a good mustard,” Connor said through the window." },
          { t: 'p', text: "“I didn’t say it wasn’t a good mustard.”" }
        ] }
    ] },
    { t: 'p', text: "Connor stood back from the curb with his mug and lifted it, and they went." },
    { t: 'p', text: "State Road 46 went west out of Columbus flat and then stopped being flat all at once, as if somebody had remembered the rest of the state was supposed to be interesting. The hills came up wooded and close. The road went around them instead of through them. Nashville went by with its fudge shops still dark and a whole store of wind chimes going." },
    { t: 'p', text: "Nora took the earbud out." },
    { t: 'p', text: "“Tell me what the tour won’t,” she said." },
    { t: 'p', text: "He thought about it for a whole curve. “It’s farther than it looks. Everything. They show you a map and the map lies. You’ll walk four miles a day and not know it till your shoes go.” Another curve. “And the stone gets warm. The limestone. By about three in the afternoon in September every building on campus is warm to the touch, and people sit up against them like they’re stoves. Nobody tells you that. You find out with your back.”" },
    { t: 'p', text: "Nora considered both of these as if they were prints on a line." },
    { t: 'p', text: "“Those are good,” she said. “Those are true.”" },
    { t: 'p', text: "There was a stretch after that where the trees closed over the road and the light came down green and broken, and the CD had gone on to something he did not know, and he could feel the next thing in his mouth. He had been carrying it since January." },
    { t: 'p', text: "“Nor—”" },
    { t: 'p', text: "“I know,” she said, looking out her window. Not unkind. “I know you’re going to ask. Wait till I’ve seen it.”" },
    { t: 'p', text: "He shut his mouth. The road came out of the trees, and there was a sign that said BLOOMINGTON 12, and she lifted the Pentax off her lap for the first time since Carmel, looked through it at nothing, and put it down again." }
  ],
  next: 'the_porch'
});
