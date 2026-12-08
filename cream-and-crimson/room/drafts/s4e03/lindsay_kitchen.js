// S4E03 lindsay_kitchen — "The Most Just-Friends Thing There Is" — TIER-1 (Group B, Kelsey) — [ext] EXTERIOR. Thu Mar 25, 4:10 - 5:00 PM.
// Lindsay's rented house on Smith Avenue (†; consistent with the ledger's "south of Third Street"), the kitchen. Kelsey in the black cape
// on a kitchen chair; Lindsay trims her bangs "for Kilroy's, because you look like a sheepdog, Kels". The chore wheel with Lindsay's face
// on DISHES; the PT-school letters under the Indiana magnet; Peyton on Kelsey's foot. No interior for anyone.
// Kelsey tells all of it, in her voice and out of order: Brick's nineteen minutes, how often (the answer per s4e3Often: dodge|alot|
// honest, each written plainly on its own road), the watch, the alcove, the stairwell, "I'm so glad he found you."
// Lindsay's verdict, THE E3 HALF ONLY (ruling 9), through "however weird it looks sometimes." "He's such a great guy... worth putting up
// with the weird." is HELD for E4 and appears nowhere here. "She knew it was twenty, though." / "So she's observant... Same disease."
// The announcer comes back: "Arnett exits the chair. Arnett has *bangs.*" / "Arnett owes ten dollars." (Kelsey quotes Lindsay's own
// ten-dollar rule back to her, knowingly.) Flags s4e3LindsayKnows, s4e3LindsayVerdict. No choices; no meters. -> kilroys.
PART('lindsay_kitchen', {
  title: "The Most Just-Friends Thing There Is",
  location: "Smith Avenue · Lindsay’s kitchen",
  time: 'Thu Mar 25, 2010 · 4:10 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The kitchen of the house on Smith Avenue had a linoleum floor the color of weak tea, a window over the sink that looked out on a chain-link fence and a neighbor’s trampoline, and a refrigerator that ran like a man clearing his throat. On the front of the refrigerator, under a magnet shaped like the state of Indiana, three envelopes were held flat, one on top of another, each with a university crest in the corner. On the wall by the back door the chore wheel hung from a nail: four slices, four faces cut out of photographs and glued on, and the arrow on the slice marked DISHES pointed at Lindsay, who had been on DISHES, according to the wheel, since Valentine’s Day." },
    { t: 'p', text: "Kelsey sat on a kitchen chair in the middle of the floor in the black cape, with a clip at the back of her neck and her hands folded under the nylon in her lap like a girl in a portrait. Peyton was lying on her left foot. Peyton had lain down on it the moment the cape went on, the way he lay on every foot that held still long enough, and sighed, and gone to sleep." },
    { t: 'p', text: "Lindsay stood in front of her with the long silver scissors and the comb, and considered her." },
    { t: 'p', text: "“For Kilroy’s,” Lindsay said, “because you look like a sheepdog, Kels. You look like something they let into a nursing home on Sundays.”" },
    { t: 'p', text: "“They’re *growing out.*”" },
    { t: 'p', text: "“They’re growing *in.* Into your *eyes.* Hold still.”" },
    { t: 'p', text: "She combed the bangs straight down over Kelsey’s face, all of them, so that Kelsey looked out from behind a curtain of her own hair, and took the first cut. A little rain of blonde came down on the cape." },
    { t: 'p', text: "Kelsey started talking." },
    { t: 'p', text: "She told it the way she told everything, which was all at once and out of order, with her hands coming up under the cape and making shapes in the nylon because they were not allowed out. She started with the Twix. Then she went back to Monday. She did Brick at the house dinner, the whole thing, with his mouth full: *a girl calling the house phone at two in the morning, Kincaid in his socks, nineteen minutes, I timed it.* She did Brick’s face afterward, when he got up and rinsed a clean cup. Twice. “He rinsed it *twice,* Linds. It was *clean.*”" },
    { t: 'p', text: "“Hold *still.*”" },
    { t: 'p', text: "“And so I asked. I said, how often does she call you. *Exactly.* Like a normal person.”" },
    { t: 'if', cond: "f.s4e3Often === 'dodge'", then: [
      { t: 'p', text: "“And he goes—” Kelsey dropped her voice into a reasonable baritone, patient, very kind. “*‘Is there a right number?’*” She let it sit. “Like a *lawyer.* Like a *lawyer,* Linds. And the worst part is, there *isn’t.* There isn’t a right number. I sat there and *thought* about it and there isn’t one.”" },
      { t: 'p', text: "Lindsay said, “Hm,” and cut." }
    ] },
    { t: 'if', cond: "f.s4e3Often === 'alot'", then: [
      { t: 'p', text: "“And he goes, *‘A lot.’*” Kelsey said it flat, in his voice, low and patient. “Just: a lot. Which, like, thank you. That’s honest. I asked and he told me. It’s a lot.”" },
      { t: 'p', text: "Lindsay said, “Hm,” and cut." }
    ] },
    { t: 'if', cond: "f.s4e3Often === 'honest'", then: [
      { t: 'p', text: "“And he said, *‘Most nights. Since before Christmas.’*” Kelsey did not do the voice for it. She said it in her own. “He said it really nice. He said it like he was handing it to me. So that’s—I mean. Most.”" },
      { t: 'p', text: "Lindsay said, “Hm,” and cut." }
    ] },
    { t: 'p', text: "Then the watch. Kelsey did the watch for Lindsay the way she had done it on the rug last night, the tiny crown between finger and thumb, the frown, the old man at the kitchen table; and then she stopped doing it, and told the part after, flat, without the mime: *twenty turns, he counts them under his breath,* and then the half-second, and *or so I’d imagine.* Then the hall. The vending machine. *He’d kill me for telling you this.* The stairwell at Briscoe, the night Dani ended it, for a while. *Happier than I’ve seen him all year.* *Things worked out exactly how they were supposed to. They usually do.*" },
    { t: 'p', text: "“And then she said,” said Kelsey, and stopped, and her chin came up a little under the cape, “*I’m so glad he found you.*”" },
    { t: 'p', text: "The refrigerator cleared its throat. Peyton, on her foot, sighed in his sleep." },
    { t: 'p', text: "Lindsay combed a section of bangs flat between two fingers and held it out from Kelsey’s forehead and looked at it, not at Kelsey, with her lower lip pushed out, the way their mother looked at a pie through the oven door." },
    { t: 'p', text: "“See, that’s just friendship,” Lindsay said." },
    { t: 'p', text: "She cut. The scissors made their small expensive sound." },
    { t: 'p', text: "“You don’t say those sorts of things about somebody you’re into. Nobody does that. Nobody goes up to the girlfriend in a *hallway* and says *I’m so glad he found you* about a guy she wants. That’s not a thing that happens. And you don’t just sit with somebody on a stairwell during a breakup.” She moved the comb over, took the next section. “That’s the most just-friends thing there *is,* Kels. That’s what friends are *for.* That’s like the whole *job description.*”" },
    { t: 'p', text: "Kelsey looked up at her through what was left of the bangs." },
    { t: 'p', text: "Lindsay snipped. She stood back half a step and looked at the line, and came in again and took a hair off the left end of it." },
    { t: 'p', text: "“I get it, Kels,” she said, lower. “I really do. Because I’d hate it too. I’d hate it so much. If any boy of mine had a girl he talked to every night I’d have set his *car* on fire.” She did not smile. “But I’m telling you there’s no way they’re anything but friends. However weird it looks sometimes.”" },
    { t: 'p', text: "She put the comb in her back pocket. She did not say anything else. She took the spray bottle off the counter and misted the bangs twice and combed them again, slowly, one stroke, and looked at the line." },
    { t: 'p', text: "Kelsey was quiet. Under the cape her hands had stopped. On the floor Peyton stretched out one back leg in his sleep and put it down again on her shoe." },
    { t: 'p', text: "“She knew it was twenty, though,” Kelsey said." },
    { t: 'p', text: "“So she’s observant.” Lindsay leaned in with the scissors flat and nicked the tiniest corner off, a hair, a nothing, the kind of cut she made only to have made it. “You *told* me she noticed you thank doors on your first day. You said it last night, on the floor, with your mouth full. *Who notices that.*” She stood back. “Same disease. She’s one of those. She’d know how many turns *I* do on a *jar.*”" },
    { t: 'p', text: "Kelsey thought about this. It was visible, the thinking; it went across her face behind the hair and her mouth moved a little at the corner, the way it moved when somebody she was losing to made a good point at the net." },
    { t: 'p', text: "“Same disease,” she said." },
    { t: 'p', text: "“Same disease. It’s not *catching,* Kels. It’s just how she’s built.” Lindsay took the clip out of the back of Kelsey’s neck and shook out the cape at the shoulders, and a little blonde snow went down onto the linoleum and onto Peyton, who did not wake. “Close your eyes.”" },
    { t: 'p', text: "Kelsey closed her eyes. Lindsay brushed her face off with the soft brush from the drawer, forehead, nose, cheeks, the way you brush flour off a counter, and blew once across her eyelids." },
    { t: 'p', text: "“Okay. Open.”" },
    { t: 'p', text: "Kelsey opened her eyes. Lindsay turned the chair, with Kelsey in it and the dog still on her foot, a quarter turn, so that she was facing the black glass door of the microwave over the stove, which was the only mirror in the kitchen. Kelsey looked at herself in it." },
    { t: 'p', text: "The bangs were short and straight and exactly even, just clear of her eyebrows. Her eyes looked bigger under them, and bluer, and younger." },
    { t: 'p', text: "She looked for a long second. Then she put her chin up, and her hand up under the cape to an invisible headset at her ear, and her voice dropped into the booth, low and grave, a man in a blazer at the end of a tournament." },
    { t: 'p', text: "“Arnett,” said Kelsey, “exits the chair.” She stood up out of it, carefully, sliding her foot out from under the dog. Peyton opened one eye and shut it. She swept the cape off over her head like a matador and handed it to her sister. “Arnett has *bangs.*”" },
    { t: 'p', text: "“Arnett owes ten dollars,” said Lindsay." },
    { t: 'p', text: "“*What?* You said—” Kelsey pointed at her, outraged and delighted. “You *said,* in this *kitchen,* to my *boyfriend,* ten dollars is for people you don’t have opinions about.”" },
    { t: 'p', text: "Lindsay folded the cape in half and in half again and put it in the drawer with the scissors and the brush, and shut the drawer with her hip." },
    { t: 'p', text: "“I have *no* opinions about your bangs,” she said. “None. They’re perfect. Ten dollars.”" },
    { t: 'p', text: "Kelsey laughed. It was a real one, the first big one since she had sat down, loud enough that Peyton lifted his whole head off the linoleum to see what had happened. She went to her bag on the counter and dug in it for her wallet, still laughing, and Lindsay leaned against the sink with her arms folded and watched her dig, and did not smile, and the corner of her mouth went anyway." },
    { t: 'p', text: "At five Kelsey left for Teter to change, with the ten dollars paid in a five and five ones and her bangs in the window of every parked car she passed, checking. Lindsay stood at the back door until she had gone round the corner. Then she came back in and swept up the hair off the linoleum into a dustpan, and stood holding the dustpan for a moment at the trash can, looking at the refrigerator, at the three envelopes under the Indiana magnet, before she tipped it in." },
    { t: 'set', fx: { flag: { s4e3LindsayKnows: true, s4e3LindsayVerdict: true } } }
  ],
  next: 'kilroys'
});
