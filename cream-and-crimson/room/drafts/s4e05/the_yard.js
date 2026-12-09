// S4E05 the_yard — "Without Anybody Noticing" — TIER-1 (Group A, the desk). Call #68. Sat Apr 3, 10:40 – 10:52 PM EDT (9:40 PM CDT).
// Franklin, the Arnett back yard by the pole barn; the barn's security light on its timer; the curved-screen TV in the barn dark. Inside,
// Duke finishing West Virginia. Kelsey lifts a hand through the kitchen window (exterior; she does not ask; she never asks about the calls).
// Warm all week; cold at night (adjectives only). Talk: her Saturday (her mother's dinner; Nonny's coach house; the eggs being done, method
// held for two_oh_seven; the Hallorans' luncheon tomorrow at one; no Sean). His: Denny came; Butler; Mamaw Jean's sandwich line (the desk
// honks once). Q8 / c9 THE SECRECY ASK (wording-only major: plain / desk / broken). The narration says ONCE, plainly, that this is the first
// time he has arranged secrecy around her; no rationalization offered. Two-second pause; she does not remark on it: "...Let us look." Both
// Sundays laid out aloud (hers: church at nine, the Hallorans at one, dinner with her mother; his: the pew at ten-thirty, the ham at one,
// the drive back at five with Kelsey). No window. She: "Then when the houses are asleep." He: "I'll text you." "Goodnight, Kincaid."
// Twelve minutes. The light clicks off; he is in the dark. Stats: calls.count +1 (-> 68). Flags: s4e5Ask, secrecyAsk. No "Wes" from her.
PART('the_yard', {
  title: "Without Anybody Noticing",
  location: "Franklin · the Arnett back yard, by the pole barn",
  time: 'Sat Apr 3, 2010 · 10:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "In the living room Duke was taking West Virginia apart without hurry, and nobody was watching it very hard. The house had used up everything it had a little after eight, when a boy from Brownsburg came down with a rebound under a basket in Indianapolis, and since then it had been running on what was left." },
    { t: 'p', text: "At 10:40 the phone buzzed against his leg." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 10:40 PM' }
    ] },
    { t: 'p', text: "He got up. Nobody looked. He went through the kitchen, where Pam had the dishwasher going and Kelsey was at the counter in her socks, wrapping the deviled eggs that had not been eaten in plastic, very carefully, as if they were going somewhere. She looked up. She saw the phone in his hand, lit. She lifted one hand off the plastic wrap, a small wave, and went back to the eggs." },
    { t: 'p', text: "She did not ask. She had never asked." },
    { t: 'p', text: "He went out the back door and down the two steps into the yard and answered it walking." },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Good evening. The desk is calling from Illinois, where it is an hour earlier and no better.”" },
    { t: 'p', text: "The security light on the corner of the pole barn clicked on as he crossed under it, the way it did for raccoons and for Rick, and threw his shadow out long across the grass toward the field. The big door was shut; behind it the plywood mound, and the old curved-screen television on its cart, dark. It had been warm all week, warm for April, and now at night it had remembered it was April and gone cold, and the wet grass soaked the hems of his jeans." },
    { t: 'p', text: "She gave him her Saturday. Her mother had given a dinner for ten, at which the desk had been seated between a man who sold reinsurance and a man who wished to tell her about reinsurance. Nonny had not come up from the coach house for it; Nonny had been doing the eggs, which took all day and could not be left, and which the desk would describe later, if asked, because it required a diagram. Tomorrow was church at nine, and then the Hallorans, in Winnetka, for luncheon at one." },
    { t: 'p', text: "“Luncheon,” he said." },
    { t: 'p', text: "“It is a lunch,” she said, “that has been told it is important.”" },
    { t: 'p', text: "He gave her his. Carmel at noon, and Denny, who had said he would think on Easter, and had come. Then Franklin, and the game, on two televisions, one a second behind the other, so that every basket in the house went off twice. Butler, by two. Hayward with the ball at the end." },
    { t: 'p', text: "“And Kelsey’s grandmother,” he said, “looked at the television for a long time, and then she said, ‘That Hayward boy needs a sandwich.’”" },
    { t: 'p', text: "The desk honked. Once, loud, straight out, the honk at the back of the laugh with nothing in front of it to hide behind; and then he heard her hand go over the phone, too late, and her voice come back, slightly strangled. “The desk apologizes to Lake Forest.”" },
    { t: 'p', text: "He laughed. He stood in the wet grass in the white light and laughed, and looked back at the house, at the kitchen window, yellow, where Kelsey was putting the eggs in the refrigerator, bent over, with Pam saying something to her back." },
    { t: 'p', text: "Tomorrow was Easter. Tomorrow there was the pew at ten-thirty, and then the ham, and then the drive. There would be no stairwell. There would be no hour in it where he could walk off down a hall in his socks and be gone and not have it be something somebody saw." },
    { t: 'p', text: "He heard himself ask it before he had finished thinking it." },
    { t: 'choice', id: 's4e5c9_ask', style: 'dialogue', prompt: "*Tomorrow is Easter.*", options: [
      { tag: 'Plain', text: "“Is there a time this weekend that works for both of us? Where nobody notices.”",
        fx: { flag: { s4e5Ask: 'plain', secrecyAsk: true }, log: "Sat Apr 3, the Arnetts' yard. I asked the desk for a time this weekend that works for both of us, where nobody notices." },
        blocks: [
          { t: 'p', text: "“Is there a time this weekend that works for both of us?” he said. “Where nobody notices.”" }
        ] },
      { tag: 'Desk', text: "“Does the desk have an opening this weekend? Off the record.”",
        fx: { flag: { s4e5Ask: 'desk', secrecyAsk: true }, log: "Sat Apr 3, the Arnetts' yard. I asked the desk for an opening this weekend, off the record." },
        blocks: [
          { t: 'p', text: "“Does the desk have an opening this weekend?” he said. And then, because the question by itself was the kind he asked every week, he heard himself add the rest. “Off the record.”" }
        ] },
      { tag: 'Broken', text: "“Can we find a time that’s just— Without anybody noticing.”",
        fx: { flag: { s4e5Ask: 'broken', secrecyAsk: true }, log: "Sat Apr 3, the Arnetts' yard. I asked the desk if we could find a time without anybody noticing." },
        blocks: [
          { t: 'p', text: "“Can we find a time that’s just—” He stopped. He looked at the kitchen window. “Without anybody noticing.”" }
        ] }
    ] },
    { t: 'p', text: "He had never asked her that. In seven months of calls and walks and tables under clocks, a whole public life that half of Greek Row had been reading about in a thread, he had never once asked for a minute of it to be hidden. It had all been out where anyone could look at it. Now he had, standing in somebody’s back yard, with her family’s kitchen light on him." },
    { t: 'p', text: "He did not have a reason ready. He did not look for one." },
    { t: 'p', text: "On the line, two seconds of nothing. He counted them. Behind her, a big quiet house on Green Bay Road, the kind of quiet that costs money." },
    { t: 'p', text: "She did not say anything about it. Not one word, not about the asking or the way he had asked it." },
    { t: 'p', text: "“...Let us look,” she said." },
    { t: 'p', text: "So they looked. They laid it out between them out loud, the way she laid out a schedule, the way he laid out a ledger, both columns." },
    { t: 'p', text: "Hers: church at nine, the Whitlock pew. Then Winnetka. The Hallorans at one, and luncheon, which would go until it went, which with the Hallorans was not a time but a condition. Then home, and her mother, who would want an hour of her alone in the morning room and had had it on the calendar since February. Then the Saab, and the drive down." },
    { t: 'p', text: "His: the pew at ten-thirty, the Arnett row. The ham at one, Pam’s table with every leaf in it. The dishes, which nobody was excused from. The drive back to Bloomington at five, with Kelsey." },
    { t: 'p', text: "They went through it twice. He knew before the end of the first time." },
    { t: 'p', text: "There was no window. There was not ten minutes in the whole of Sunday, on either side, that belonged to nobody. They both heard what it would mean to make one: to say *I have to make a call* in the middle of somebody’s Easter, to step out of a luncheon, to leave a dish half dried. Neither of them said that. Neither of them needed to." },
    { t: 'p', text: "The security light clicked once, the way it did before it thought about going off, and stayed on." },
    { t: 'p', text: "“Then when the houses are asleep,” she said." },
    { t: 'p', text: "He looked at the house. The upstairs was dark already at one end. The television flickered blue in the living room window, Duke still at it." },
    { t: 'p', text: "“I’ll text you,” he said." },
    { t: 'p', text: "“Good.” Then, the desk again, all of it, every starched inch: “The desk will be at its post. Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night, Whitlock.”" },
    { t: 'p', text: "She hung up first." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Twelve minutes. The screen said so and went dark." },
    { t: 'p', text: "He stood there a while with the phone in his hand. Inside, somebody laughed, and a cabinet shut. He did not go in yet. He stood under the light with his shadow laid out across the grass, very long, pointing at the field." },
    { t: 'p', text: "Then the light clicked off on its timer, and he was standing in the dark." }
  ],
  next: 'the_den'
});
