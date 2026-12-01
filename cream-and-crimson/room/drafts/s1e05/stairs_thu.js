PART('stairs_thu', {
  title: "Four Mornings",
  location: "Briscoe Quad · the north stairs, then the SRSC",
  time: "Thu Oct 8, 2009 · 5:12 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“Four mornings.”" },
    { t: 'p', text: "The landing, the ball in the left hand, the tap. Wes was a step behind on four hours of sleep and a correction about the U.S. Senate, and he watched the back of Isaiah’s neck all the way down. His color was good today. It was the good one, the one with blood in it. Wes hated that he knew what good looked like. On the turn at three the ball tapped once, and Isaiah didn’t look at the rail, and Wes made a point of not watching him not look." },
    { t: 'card', kind: 'location', text: "The SRSC" },
    { t: 'p', text: "Isaiah talked through the whole first rack. He did that on good mornings, and on the other kind he talked more." },
    { t: 'p', text: "“My daddy called last night. From the bus barn, on the pay phone, because he doesn’t trust his cell inside the garage.” Make. “He put in for Monday off.” Make. “To be by the phone.”" },
    { t: 'p', text: "Wes fed him. “By the phone.”" },
    { t: 'p', text: "“He doesn’t know it’s a list on a door. He thinks somebody *calls.* He thinks Coach gets on the line personally, like the draft.” Isaiah laughed, the big one, his father’s. Then he didn’t. He caught the ball and held it. “He told the whole number eight I’m trying out. He told *passengers,* Wes. There’s a lady gets on at Shadeland with a walker, she’s praying on it. I got a congregation on a bus.”" },
    { t: 'p', text: "He shot. Make." },
    { t: 'p', text: "After that he made eleven in a row and talked through every one of them, the way a man hums past something he has decided not to look at. Hysteria was a week from tomorrow, and Teddy had already asked twice what he was wearing. He had decided which sock went on first Monday. Left. He would not say why. It was not superstition, it was *procedure.* The twelfth went in and out, and he pointed at the rim like it owed him money." },
    { t: 'p', text: "On the baseline, between racks, toweling off, he said it without looking at Wes, to the far basket." },
    { t: 'p', text: "“Tuesday. I made the appointment. Tuesday at ten, the day after.” He folded the towel in half, and in half again. “I said I’d tell you the day.”" },
    { t: 'p', text: "“You did.”" },
    { t: 'p', text: "“Don’t make a face.”" },
    { t: 'p', text: "“I’m not making a face.”" },
    { t: 'p', text: "“You got a whole face going. It’s a picture of a heart, Wes. They do them for babies.”" },
    { t: 'p', text: "Wes said nothing about babies or what they did them for. He was a surgeon’s son, and he had a date now, the thirteenth, ten a.m., and that was a thing a person could hold. He fed the next rack. The count came out right. He counted it twice." },
    { t: 'p', text: "Isaiah watched him do it. “You counting again.”" },
    { t: 'p', text: "“I’m counting makes.”" },
    { t: 'p', text: "“You’re counting Tuesdays.” He took the ball out of Wes’s hands, gently, the way you take the remote off a man asleep in a chair. “Monday’s basketball. Tuesday’s a picture. Today’s Thursday. You got a girl on five told the whole lobby what shirt you’re wearing tonight. Be in *today,* Wes.”" },
    { t: 'p', text: "They walked back up Fee Lane in the half dark with their breath going up ahead of them. At the north door Isaiah held it, and then he didn’t go through. He had the grin on, bright as a porch light." },
    { t: 'p', text: "“You staying up there tonight?” He tipped his head at the sky, where the fifth floor was. “Fifth floor? Thursday?”" },
    { t: 'choice', id: 'e5m4_stairs', style: 'dialogue', prompt: "“You staying up there tonight?”", options: [
      { tag: 'Word', text: "“I’ll be on the stairs at five-twelve.”",
        fx: { flag: { saidStairs: true }, log: "Thursday morning on the north stairs." },
        blocks: [
          { t: 'p', text: "“I’ll be on the stairs at five-twelve.”" },
          { t: 'p', text: "“I ain’t your alarm clock, Wes.” He went in ahead of him, with the ball on his hip. “But all right.”" },
          { t: 'p', text: "Nobody had said the word *promise.* Wes hadn’t, and Isaiah wouldn’t. Isaiah went up the stairs taking it with him anyway, the way he took everything you gave him, as if it were his to keep." }
        ] },
      { tag: 'Truth', text: "“I don’t know yet.”",
        fx: { log: "Thursday morning on the north stairs." },
        blocks: [
          { t: 'p', text: "“I don’t know yet.”" },
          { t: 'p', text: "Isaiah considered him, head on one side, like a ref looking at a replay he had already called. “That’s a yes with a tie on.”" },
          { t: 'p', text: "He went in laughing. Wes stood in the door a second longer, and let it shut on its closer." }
        ] },
      { tag: 'Ask', text: "“Would it be all right if I wasn’t, one time?”",
        fx: { stat: { 'isaiah.bond': 1, 'wes.asks': 0 }, flag: { askedOff: true }, log: "Thursday morning on the north stairs." },
        blocks: [
          { t: 'p', text: "“Would it be all right if I wasn’t? One time?”" },
          { t: 'p', text: "Isaiah thought about it. He actually did. He stood in the doorway with the cold coming in around him and the ball on his hip, and gave it the time he gave a free throw." },
          { t: 'p', text: "“It’d be all right,” he said. “I’d rather you were.” He nodded, once, as if he had checked the math. “Both of those.”" }
        ] }
    ] }
  ],
  next: 'dani_a'
});
