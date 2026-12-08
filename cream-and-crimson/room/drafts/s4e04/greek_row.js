// S4E04 greek_row — "Within Minutes" — TIER-1 (Group A, the desk) — [ext] EXTERIOR (no interior; narration without contractions).
// Sat Mar 27, 4:31 – 5:20 PM EDT. Greek Row by phone (Jordyn's Razr; a Zeta pledge's iPhone; a Kappa's BlackBerry), then Caroline's room
// at Read (4:38), then Reid's Range Rover at the light at Jordan and Third (page-canon intersection), 5:02. Butler-Kansas State on the
// car radio, low (tip ~4:30 EDT; ruling 1). USER (3): Caroline is NOT at the darty; the witnesses text it across Greek Row within
// minutes; she has every word by 4:38. Jordyn's text quotes B's c2 refusal VERBATIM per road (`s4e4Refusal` both/plain/sorry), with
// one misspelling per road (both: "ture"; plain: "freind"; sorry: "sory"), which Caroline cites on the porch. Hadley 4:38 (verbatim):
// *ur sweatshirt boy refused arnett on the tau steps. she dumped him. like publicly.* / *sorry. thought u should know before reid does.*
// Reid at the light: "Ha. Arnett dumped Kincaid. On their steps. Ouch. Poor guy." / "That's the internet for you. People get *bored.*"
// Caroline: "Yes." Her tell, the exact minute: "It was four thirty-one." Reid: "Huh. You're plugged in." (fond; radar +0).
// Who-knows: Caroline every word by 4:38; Reid the breakup and "on their steps". No choices, no stats.
PART('greek_row', {
  title: "Within Minutes",
  location: "Greek Row; then Read Center; then Jordan Avenue",
  time: 'Sat Mar 27, 2010 · 4:31 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "4:31 PM" },
    { t: 'p', text: "It took less time to go up Third Street than she had." },
    { t: 'p', text: "On the Alpha Delta Tau lawn, at hip level, with the screen turned in against her jeans so that nobody could see it was open, Jordyn’s thumb had been moving since the first thing Kelsey said. It did not stop when Kelsey went down the steps. It did not stop when the lawn went quiet. It stopped once, for about a second, when Bree turned around and looked at the lawn, and then it went on." },
    { t: 'if', cond: "f.s4e4Refusal === 'plain'", then: [
      { t: 'phone', app: 'sms', owner: 'jordyn', thread: 'tau pc', items: [
        { from: 'jordyn', text: "omg. kels just did her or me ON THE STEPS. in front of EVERYONE", time: 'Sat 4:31 PM' },
        { from: 'jordyn', text: "he said “no kels. i wont stop being her freind. and i love you.” and she just LEFT", time: 'Sat 4:32 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s4e4Refusal === 'sorry'", then: [
        { t: 'phone', app: 'sms', owner: 'jordyn', thread: 'tau pc', items: [
          { from: 'jordyn', text: "omg. kels just did her or me ON THE STEPS. in front of EVERYONE", time: 'Sat 4:31 PM' },
          { from: 'jordyn', text: "he said “im sory. i cant do that. i love you.” and she just LEFT", time: 'Sat 4:32 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'jordyn', thread: 'tau pc', items: [
          { from: 'jordyn', text: "omg. kels just did her or me ON THE STEPS. in front of EVERYONE", time: 'Sat 4:31 PM' },
          { from: 'jordyn', text: "he said “im not going to stop being her friend. i love you. both of those are ture.” and she just LEFT", time: 'Sat 4:32 PM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "Jordyn sent it to eleven people. Four of them were on the lawn, and read it standing ten feet from her, and looked up from their phones at the place on the steps where it had happened, as if to check it against the original." },
    { t: 'p', text: "By 4:33 it was in a Zeta pledge’s iPhone on a couch across Jordan, where the boy read it aloud in a high voice meant to be a girl’s, and somebody said, “Wait, send me that.” By 4:34 it was on a BlackBerry on the porch of a house on North Jordan, where a junior in sunglasses read it twice and said, “Oh, that poor *thing*,” meaning it, and forwarded it. By 4:36 the transcript had a shape. Everyone who sent it on sent it on the same way: what she had asked, and what he had said back, word for word, in quotation marks, with the same misspelling in it, because nobody fixed anything." },
    { t: 'p', text: "Nobody who sent it on had been asked a question in front of sixty people. Everybody who sent it on wanted to know what they would have said." },
    { t: 'card', kind: 'location', text: "Read Center · 4:38 PM" },
    { t: 'p', text: "Caroline was standing at the mirror on the back of her door with one earring in and the other in her palm when the BlackBerry on the desk behind her buzzed twice." },
    { t: 'p', text: "She put in the second earring first. Then she crossed the room and picked it up." },
    { t: 'phone', app: 'sms', owner: 'caroline', thread: 'Hadley', items: [
      { from: 'Hadley', text: "ur sweatshirt boy refused arnett on the tau steps. she dumped him. like publicly.", time: 'Sat 4:38 PM' },
      { from: 'Hadley', text: "sorry. thought u should know before reid does.", time: 'Sat 4:38 PM' }
    ] },
    { t: 'p', text: "Under them Hadley had forwarded the thing itself, as it had come to her: the two lines from the lawn, the quotation marks, the misspelling." },
    { t: 'p', text: "Caroline read it standing up. Ruth Ann’s bed across the room was made, the corners turned under. On Caroline’s desk the pitcher that had held roses in February held pencils now, and beside it the white kitchen timer sat where it always sat, its dial at zero." },
    { t: 'p', text: "She read the second line from the lawn again, slowly, as if she were proofing it." },
    { t: 'p', text: "Then she typed *Thank you, Hadley.* and sent it, and put the BlackBerry in her bag, and went to the closet for the camel coat, and buttoned it from the bottom up." },
    { t: 'card', kind: 'location', text: "Jordan Avenue · 5:02 PM" },
    { t: 'p', text: "Reid’s Range Rover smelled of new leather and the pine tree that hung from the mirror, which he replaced every month whether it needed it or not. The game was on the radio, low: Butler and Kansas State, from Salt Lake City, a man’s voice saying numbers. Reid had one hand on the wheel and was explaining the lawyer." },
    { t: 'p', text: "“—and he’s *good*, Care, he’s really good, but he talks like a guy who bills by the word. So tonight, if he does the thing where he says ‘with respect,’ that means he’s about to tell me I’m an idiot, and I need you to laugh at something, anything, just so I have a second.”" },
    { t: 'p', text: "“I shall laugh at the bread.”" },
    { t: 'p', text: "“Laugh at the bread. Perfect.” The light at Third went yellow and he let it go red and stopped, which he did not usually do, and in the cupholder between them his iPhone buzzed against the plastic. He picked it up and read it with his thumb, the way he read everything, all at once." },
    { t: 'p', text: "He laughed." },
    { t: 'p', text: "“Ha. Arnett dumped Kincaid.” He held the phone a little toward her, not so she could read it, just to show her that it existed. “On their steps. At the darty. Ouch.” He shook his head, and put the phone back in the cupholder face down. “Poor guy.”" },
    { t: 'p', text: "“That’s the internet for you,” Reid said. “People get *bored.*”" },
    { t: 'p', text: "“Yes,” Caroline said." },
    { t: 'p', text: "On the radio the man’s voice went up, and a crowd somewhere in Utah went up under it, and came down." },
    { t: 'p', text: "“When was this, like half an hour ago?”" },
    { t: 'p', text: "“It was four thirty-one,” Caroline said." },
    { t: 'p', text: "The light turned green. Reid went through it. Then he glanced at her sideways, once, pleased, the way a man glances at a passenger who has read the map before he asked for it." },
    { t: 'p', text: "“Huh,” he said. “You’re plugged in.”" },
    { t: 'p', text: "“Hadley,” she said." },
    { t: 'p', text: "“God bless Hadley.” He reached across and squeezed her knee through the coat, once, and put his hand back on the wheel. “Okay. ‘With respect.’ Bread. You got it?”" },
    { t: 'p', text: "“I have it.”" },
    { t: 'p', text: "She sat with her hands in her lap and her bag at her feet and looked straight ahead out of the windshield, at Jordan Avenue going south in the last of the afternoon. She did not look back at the corner. There was nothing at the corner to look at." }
  ],
  next: 'smith_avenue'
});
