// S5E07 ink — "Ink" — standard. Group F. sc 13, cap 1,000.
// Fri Aug 20, 2010, 7:40 PM – ~8:50 PM EDT. The Lambda Nu steps, North Jordan. An hour down, an hour back (the drive is not staged).
// b1 the house in August, empty: the glider under a tarp, the hook row bare. Zeta Chi across Jordan: a notice under a university seal on
//    the door (suspended through the fall; one clause; Strickland unseen).
// b2 Colin Ambrose on the top step: pressed shirt, glasses in his hair, a paperback; a bottle of Skrip blue-black and a black binder.
//    Madison at six in the morning. LEDGER: Colin gave Wes the FIRST Skrip bottle on the Assembly Hall concourse in May ("A pen is a promise
//    to refill it."); this is a SECOND bottle, said so ("The first was a gesture. This one is a supply."). His Aug 1 text promised "a pen you
//    already have and a binder you do not want"; paid.
// b3 c10 s5e07c10_ink (both | ink | why) -> s5ColinInk. Fixed line in all: "It'll want feeding. So will the binder." + "Read the tabs
//    before you read the pages." The binder's contents are NOT stated (not the risk plan; that one is the chapter room's).
// b4 "I'm told it writes. I've never seen you use it." / "I use it." / "On what?" Wes does not say letters.
// b5 the real line (the house he leaves) + "You'll be fine. That's not a compliment. It's a forecast." The handshake of a man leaving an
//    office. Room addition: the front-door key Colin kept since May to give back to the risk manager in person (a return, his habit).
// b6 ninety seconds alone: the masking tape KINCAID in Drew's square capitals (matches discreetly); the window on Jordan; the far kerb and
//    the lamp over it (matches thursday / the_crossing). He does not know why he looks. Drives back.
// NEVER: the binder read; Lincoln named by Colin; the bid plan; Caroline.
// fx: colin.bond +1 (guarded at 25). Flags: s5ColinInk.
PART('ink', {
  title: "Ink",
  location: "Bloomington · the Lambda Nu steps, North Jordan",
  time: 'Fri Aug 20, 2010 · 7:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "A fraternity house in August with nobody in it looked like a set after the play had closed. The glider was under a blue tarp tied round its legs with clothesline. The row of hooks inside the screen door had nothing on any of them." },
    { t: 'p', text: "Across Jordan the Zeta Chi house had all its blinds down. There was a sheet of paper on the front door under the university’s seal, taped at the four corners, suspended through the fall, and the top left corner had already begun to curl." },
    { t: 'p', text: "Colin Ambrose was sitting on the top step in a pressed shirt with the sleeves rolled twice. It was the first time Wes had seen him without tweed. The reading glasses he did not need were pushed up into his hair and a paperback was in his back pocket. On the step beside him were a small bottle of ink and a black binder." },
    { t: 'p', text: "He had driven down from Gary that afternoon to return a library book. He was leaving for Madison from this step at six in the morning, which was on the way to nothing." },
    { t: 'p', text: "“Kincaid. You have driven an hour for a bottle of ink. I was going to say that the chair notes it, but the chair is in Zionsville and would not thank me.”" },
    { t: 'p', text: "“You said two objects.”" },
    { t: 'p', text: "“I did.” He held up the bottle first, between a finger and thumb, as he might have held up an exhibit. Skrip, blue-black. “The second bottle. The first was a gesture. This one is a supply.”" },
    { t: 'p', text: "“The first one’s half gone.”" },
    { t: 'p', text: "“Is it.” Colin looked at him over the top of nothing. “I’m told it writes. I’ve never seen you use it.”" },
    { t: 'p', text: "“I use it.”" },
    { t: 'p', text: "“On what?”" },
    { t: 'p', text: "Wes looked across the street at the curling corner of the notice. On paper, was the true answer, and then on envelopes, and then down the hill to a blue box on Main Street in Carmel. He did not say letters. Colin had spent four years reading dead men’s mail for a living, and he did not ask twice." },
    { t: 'p', text: "“And this,” Colin said, and put his hand flat on the binder, “which you do not want.”" },
    { t: 'p', text: "It was not the risk plan. That one lived in the chapter room and belonged to the house, and every man in the house had been told to read it, including the parts he thought were about somebody else. This one had no label on the spine. It was soft at the corners, and the tabs down its side were in Colin’s hand, in green ink, some of them written over." },
    { t: 'p', text: "“It belongs to nobody,” Colin said. “That is why it has to go to somebody. Read the tabs before you read the pages.”" },
    { t: 'choice', id: 's5e07c10_ink', style: 'action', prompt: "*Colin on the top step, with a bottle of Skrip and a binder he says you do not want.*", options: [
      { tag: 'Both', text: "Take both.",
        fx: { flag: { s5ColinInk: 'both' }, log: "Fri Aug 20, the Lambda Nu steps. Colin left for Madison in the morning. I took the ink and the binder." },
        blocks: [
          { t: 'p', text: "He took both. The bottle went into his shirt pocket, where the pen was, and the binder went under his arm. It was heavier than it looked." },
          { t: 'p', text: "Colin watched it go the way a man watches a dog he has given away get into somebody else’s car. “It’ll want feeding,” he said. “So will the binder.”" }
        ] },
      { tag: 'Carry it', text: "Take the ink. Make him carry the binder up himself.",
        fx: { flag: { s5ColinInk: 'ink' }, log: "Fri Aug 20, the Lambda Nu steps. Colin left for Madison in the morning. I took the ink and made him carry the binder up to my room himself." },
        blocks: [
          { t: 'p', text: "He took the ink. “The binder you can carry up yourself. Third floor front. You’ve never been in that room.”" },
          { t: 'p', text: "Colin considered this. Then he stood, took the binder under his arm, and went in and up all three flights at the pace of a man walking to a podium. Wes heard him on the last flight. He heard a shelf take the weight. He came back down a little pink, and stood on the porch and looked at the street as if he had won something." },
          { t: 'p', text: "“It’s on the shelf,” he said. “Squared to the edge. It’ll want feeding. So will the binder.”" }
        ] },
      { tag: 'Ask', text: "“Why me?”",
        fx: { flag: { s5ColinInk: 'why' }, log: "Fri Aug 20, the Lambda Nu steps. Colin left for Madison in the morning. I asked him why the binder was coming to me." },
        blocks: [
          { t: 'p', text: "“Why me?”" },
          { t: 'p', text: "“Because you will read the tabs first. Most men in this house would read the last page, to see how it comes out. It does not come out. It is not that kind of document.” He held the binder out with both hands, level, the way you would hand somebody a tray. “It’ll want feeding. So will the binder.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['colin.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] },
    { t: 'p', text: "Then he took a key out of his pocket, a brass Schlage with a paper tag on a string, and turned it over once." },
    { t: 'p', text: "“The front door. Drew asked for it by mail in July, on letterhead, in two paragraphs. I preferred to give it to the risk manager in person. It’s not an object. It’s a return.”" },
    { t: 'p', text: "Wes took it. Colin stood and brushed off the seat of his trousers and looked at the house: the porch, the tarp, the windows, the three wooden letters over the door that a brother had carved in 1962." },
    { t: 'p', text: "“I was handed a house that was one bad letter from Columbus from not being a house,” he said. “I am handing you one with a charter in good standing and a man on the third floor who has read the binder. Not this binder. The other one. That is more than I was left, and I wanted somebody to have heard me say so.”" },
    { t: 'p', text: "He held out his hand. Wes shook it. It was the handshake of a man leaving an office he has cleaned out, with the plant under his other arm." },
    { t: 'p', text: "“You’ll be fine,” Colin said. “That’s not a compliment. It’s a forecast.”" },
    { t: 'p', text: "He went down the steps and across the grass to a Corolla packed to the headliner, with a box marked *LIBRI* riding in the passenger seat in a seatbelt. At the corner he signaled to an empty street for a full five seconds." },
    { t: 'card', kind: 'time', text: "8:40 PM · the third floor front" },
    { t: 'p', text: "Wes let himself in with the key. The house smelled of floor wax and May. He went up through it without a light, past the composite wall with its one pale rectangle, to the top of the house." },
    { t: 'p', text: "On the third-floor front door somebody had stuck a strip of masking tape at eye level, and on the tape, in Drew Lindquist’s square capitals, it said KINCAID." },
    { t: 'p', text: "The room was bare: a mattress with a dip in the middle, a desk, a shelf. The window faced Jordan. He stood at it for about a minute. Below him was the near kerb and his own car. Across the street was the far one, under a streetlamp that had just come on, with nothing parked beneath it." },
    { t: 'p', text: "He looked at the far kerb for a while and did not know why he was looking at it. Then he went down and locked the front door, front, then back, then front again, and drove an hour north in the dark." }
  ],
  next: 'the_twenty_first'
})
