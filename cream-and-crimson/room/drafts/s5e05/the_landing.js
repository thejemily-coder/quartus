// S5E05 the_landing — "The Landing" — TIER-1 (Wes/Caroline). [S] PLANT 1. Sat Jul 24, 2010, 5:40 – 6:05 PM CDT. The Lakeview flat.
// The power came back at four. The Bold RINGS on the counter (it does not buzz). Her face: the one he saw once, on West 18th, in June
//   (the held, level not-looking). Wes attaches no meaning to it.
// "I have to take this. It is a woman I write to." The landing; the door pulled to; twenty minutes; low, mostly listening; once,
//   "Say the year again." [S: the graduate student; the file advances; nothing else reaches the page.]
// c10 s5e05c10_landing: greyed "Who was that?" (cond false; lockedHint "Rule four.") | stove (tea on the top stair) | work (wringing out
//   his boots) | wait (the chair turned to the window, where she can see he isn't listening) -> s5e5Landing. She sees what he did.
// "Thank you for that." (not for what). caroline.trust +1 fixed (guarded at 35).
// The Green Mill matchbook, dried stiff on the stove overnight (high_water seam): *August: the park.* in ink, propped against the candle stub.
// NEVER: who; where; what year; any link to Pilsen, the postcards or 2007; Wes guessing; "Not yet."; a kiss.
// Flags: s5e5Landing, s5LandingCall.
PART('the_landing', {
  title: "The Landing",
  location: "Chicago · Lakeview, the third-floor flat",
  time: 'Sat Jul 24, 2010 · 5:40 PM CDT',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The power had come back at four, all at once, with every lamp in the flat coming on in an empty afternoon and the refrigerator starting up like a man clearing his throat. Nobody had turned the lamps off since. His boots stood on newspaper by the door." },
    { t: 'p', text: "The black telephone rang on the kitchen counter." },
    { t: 'p', text: "It did not buzz. She had it set to ring, and it rang, a plain bright double note, and she went to it and looked at the screen and did not pick it up yet. Her face did a thing he had seen it do once before, on West 18th Street, in June, going by a green door at half speed: everything in it set level, and held there, and nothing let through." },
    { t: 'p', text: "“I have to take this,” said Caroline. “It is a woman I write to.”" },
    { t: 'p', text: "She went out to the landing with it and pulled the door to behind her. It did not latch. It stood an inch off the jamb." },
    { t: 'p', text: "Through the inch he could hear her voice, low, and not the words. Mostly he could hear her not using it. There were long gaps in which somebody else was talking, a long way off, and Caroline was saying nothing at all on a stair landing in a borrowed shirt. Once, clearly, a little louder, as if she had leaned toward the telephone: “Say the year again.”" },
    { t: 'p', text: "The clock on the stove had come back blinking twelve. Five minutes. Ten." },
    { t: 'choice', id: 's5e05c10_landing', style: 'action', prompt: "*Twenty minutes on the landing. A number she won’t name.*", options: [
      { tag: 'Ask', text: "“Who was that?”", cond: "false", lockedHint: "Rule four." },
      { tag: 'Tea', text: "Light the burner. Leave her tea on the top stair.",
        fx: { flag: { s5e5Landing: 'stove', s5LandingCall: true }, log: "Sat Jul 24, the flat. She took a call on the landing for twenty minutes. I made her tea and left it on the top stair. I didn't ask." },
        blocks: [
          { t: 'p', text: "He lit the burner with a match, out of habit. He made the tea the way she took it, which he had watched her do twice now and thought he had right. He opened the door the rest of the way with his foot, without looking out, and set the cup on the top stair, on the inside edge, where she would not kick it, and pulled the door back to its inch." }
        ] },
      { tag: 'Boots', text: "Go back to wringing out his boots.",
        fx: { flag: { s5e5Landing: 'work', s5LandingCall: true }, log: "Sat Jul 24, the flat. She took a call on the landing for twenty minutes. I went back to wringing out my boots. I didn't ask." },
        blocks: [
          { t: 'p', text: "He sat down on the floor by the door with his boots. He pulled the wet newspaper out of them in gray wads and wrung the tongues out over the sink, and put in dry paper, a page at a time, the sports section first, and pressed it down into the toes with two fingers, carefully, like a man doing the most interesting job in Chicago." }
        ] },
      { tag: 'Wait', text: "Sit where she can see he isn’t listening.",
        fx: { flag: { s5e5Landing: 'wait', s5LandingCall: true }, log: "Sat Jul 24, the flat. She took a call on the landing for twenty minutes. I turned a chair to the window and sat with my back to the door. I didn't ask." },
        blocks: [
          { t: 'p', text: "He took a kitchen chair and turned it round to the front window and sat in it, with his back square to the door and the inch of landing, and looked out at the street drying in the evening sun. Anybody coming in would see the back of his head first, and know where his ears had been pointed." }
        ] }
    ] },
    { t: 'p', text: "It was twenty minutes. Then the door opened, and she came in with the telephone held flat against her chest in both hands, screen inward, as she had held nothing else all weekend." },
    { t: 'if', cond: "f.s5e5Landing === 'stove'", then: [
      { t: 'p', text: "She had the teacup on one finger by its handle. It was empty. She stood and looked at him at the stove." }
    ] },
    { t: 'if', cond: "f.s5e5Landing === 'work'", then: [
      { t: 'p', text: "She looked at him on the floor among his wads of newspaper, and at the boots stuffed to the ankle, standing side by side like two well-behaved dogs." }
    ] },
    { t: 'if', cond: "f.s5e5Landing === 'wait'", then: [
      { t: 'p', text: "She looked at the back of his head, and at the chair turned to the glass, and he heard her stop just inside the door and take that in." }
    ] },
    { t: 'p', text: "“Thank you for that,” said Caroline." },
    { t: 'p', text: "She did not say for what. He did not say for what. She set the telephone face down on the counter and left it there, and did not look at it again that night." },
    { t: 'if', cond: "s['caroline.trust'] < 35", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'p', text: "Supper was what a stranger kept in her cupboard: good spaghetti, a tin of tomatoes, half a block of hard cheese. She cooked. He grated. They ate at the glass table with the lamps on and the candle stub between them anyway, because she had set it there." },
    { t: 'p', text: "The matchbook from the Green Mill had dried overnight on the back of the stove. It was warped and stiff as a shingle. She took it off the stove and turned it over to the plain side, and took a pen out of her bag, and wrote on it in ink, in her small slanted hand, without saying anything." },
    { t: 'p', text: "She stood it up against the candle stub, facing him." },
    { t: 'p', text: "*August: the park.*" },
    { t: 'p', text: "He read it. The napkin in his wallet had a question mark on it that had come all the way from May. It did not have one now. He looked up and she was eating her spaghetti, with great attention, as if the matchbook had been put there by somebody else." }
  ],
  next: 'lap_by_lap'
});
