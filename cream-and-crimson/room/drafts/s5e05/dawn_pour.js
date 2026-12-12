// S5E05 dawn_pour — cap 1,300. Group C. Fri Jul 9, 2010, 5:05–5:50 AM EDT. The site truck (Noblesville job; Walt's keys; no make, model or colour on the page), Carmel to Noblesville.
// DECISIONS "S5: THE KINCAIDS ASK" + S5E04 Q4: Jim's ONE plain Kelsey question, in the truck, on the way to a dawn pour. His never having asked is part of it.
// Jim does not say Kelsey's name ("the girl from Franklin"); Wes says it once (opt yes). Every answer true, owns it, NO Caroline (no name, no "somebody else", no fire escape), no reason offered.
// Clear of both almost-tells: no teaching, no HISTORY, no page two; the parcel is not raised by Jim in any option (R8).
// PROVISIONAL E4 R8 (ONE if-block): s5e4Line (exact | ask | yet). Provisional = exact. Other options written from the actual s5e04.js the_statement text
//   (ask: "It means nobody's built on it. And somebody means to."; yet: "I'm not much of one yet." / "You read it right."), not the beat sheet's paraphrase.
// m1 s5e05m1_kelsey (yes | one | both) -> s5e5JimKelsey. fatherSon +1 fixed, guarded at cap 25. Flag s5JimKelseyAsked.
// Sunrise Indianapolis Jul 9 ~6:24 AM EDT: dark at 5:05, grey by 5:50. Ellen does not appear. Jim asks no second question.
PART('dawn_pour', {
  title: "Dawn Pour",
  location: "Carmel to Noblesville · the site truck",
  time: 'Fri Jul 9, 2010 · 5:05 AM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The kitchen was dark except for the light over the stove, and there were two thermoses on the counter under it, side by side, the old green one and the steel one, both full. His father was at the back door lacing the twenty-year-old boots with one foot up on the step. He did not say good morning. He said, “Pour’s at six. They want it down before the heat,” and went out, and Wes took the thermoses and followed him." },
    { t: 'p', text: "The site truck had spent the night in the driveway because Walt had said so. It smelled of form oil and old coffee and a sun visor full of delivery tickets. His father drove. He drove the way he did everything, at exactly the limit, with both hands, and he did not turn on the radio, and Wes did not reach for it." },
    { t: 'p', text: "Carmel was asleep. The sprinklers were on along the parkway, ticking in the dark. It came to Wes somewhere around Gray Road that this was the longest the two of them had been alone in a closed space since May, and that it was going to go on being that, for twenty minutes, with nothing to look at but the road." },
    // PROVISIONAL E4 R8 — s5e4Line (exact | ask | yet). Provisional: 'exact'. In no option does Jim raise the parcel.
    { t: 'if', cond: "f.s5e4Line === 'ask'", then: [
      { t: 'p', text: "Neither of them had said a word about the statement since the night in the den. Wes had asked, that night, what *held for development* meant, and had been told that nobody had built on it and somebody meant to. He had not asked again. The answer rode along on the bench seat between them like a third passenger, with its hands in its lap, and nobody spoke to it." }
    ], else: [
      { t: 'if', cond: "f.s5e4Line === 'yet'", then: [
        { t: 'p', text: "Neither of them had said a word about the statement since the night in the den. Wes had said he was not much of an accounting student yet, and his father had lifted one finger off the page and told him he had read it right, and that had been the end of it. It rode along on the bench seat between them like a third passenger, with its hands in its lap, and nobody spoke to it." }
      ], else: [
        { t: 'p', text: "Neither of them had said a word about the statement since the night in the den. Wes had read the line exactly as printed, to the cent, and his father had said “Hm,” and the parcel in Monroe County had gone back into its envelope. It rode along on the bench seat between them now like a third passenger, with its hands in its lap, and nobody spoke to it." }
      ] }
    ] },
    { t: 'p', text: "They stopped at the light at 146th Street. There was nobody else at it, in any direction. The light was red for a long time, the way lights are at five in the morning, as if they had forgotten anyone would come." },
    { t: 'p', text: "His father looked at the road through the windshield and said, “I haven’t asked you about the girl from Franklin.”" },
    { t: 'p', text: "The light changed. The truck went through it." },
    { t: 'p', text: "“Not in April, when your mother told me it was over. Not at supper, when she stopped coming up in your mother’s sentences. Not when Teddy kept her on his clipboard.” He checked the mirror, though there was nothing in it. “I haven’t asked. That was a choice. I’m not sure it was the right one.” A pause the length of a pole. “I’m asking now.”" },
    { t: 'p', text: "Wes waited for the rest of it. With his father there was usually a rest of it, a second question tucked behind the first like a sponge in a closed wound, the one that was the point." },
    { t: 'p', text: "There was only the one." },
    { t: 'p', text: "“Did you do wrong by her?”" },
    { t: 'choice', id: 's5e05m1_kelsey', style: 'dialogue', prompt: "*He had asked one thing. He was going to get one thing back.*", options: [
      { tag: 'Truth', text: "“Yes, sir. I did.”",
        fx: { flag: { s5e5JimKelsey: 'yes' }, log: "Fri Jul 9. In the truck before the pour my father asked if I'd done wrong by the girl from Franklin. I said yes, sir, I did." },
        blocks: [
          { t: 'p', text: "“Yes, sir,” Wes said. “I did.”" },
          { t: 'p', text: "He heard it go out of him, plain, without a single word in front of it to soften the floor. Then, because it was owed to her and not to anybody in the truck: “Kelsey didn’t do anything wrong. That part’s all mine.”" }
        ] },
      { tag: 'Truth', text: "“I told her one thing that wasn’t so. One was enough.”",
        fx: { flag: { s5e5JimKelsey: 'one' }, log: "Fri Jul 9. In the truck before the pour my father asked if I'd done wrong by the girl from Franklin. I said I told her one thing that wasn't so, and one was enough." },
        blocks: [
          { t: 'p', text: "“I told her one thing that wasn’t so,” Wes said. “One was enough.”" },
          { t: 'p', text: "It was the size of the truth, and it had no handle on it. He did not say what the thing was. The thing had a name, and the name was not his to put in this truck." }
        ] },
      { tag: 'Truth', text: "“We both got it wrong. Mine was first.”",
        fx: { flag: { s5e5JimKelsey: 'both' }, log: "Fri Jul 9. In the truck before the pour my father asked if I'd done wrong by the girl from Franklin. I said we both got it wrong, and mine was first." },
        blocks: [
          { t: 'p', text: "“We both got it wrong,” Wes said. “Mine was first.”" },
          { t: 'p', text: "He made himself leave it there. Everything she had done after, she had done because of what he had done before, and he was not going to stand in his father’s truck and divide it up into shares." }
        ] }
    ] },
    { t: 'p', text: "His father did not answer. He drove. The fields began, black and flat, and a farmhouse with one lit window went by, and a quarter mile of fence, and a mailbox shaped like a fish. The engine and the tires made the only sound there was." },
    { t: 'p', text: "Wes sat with his hands on his knees and the steel thermos warm against his boot and did not add anything. He had wanted to, in the first ten seconds. He had wanted to give the rest of it, the floor and the supper and the steps of the Education building, the whole account in order, the way his father liked things told, so that it would at least be told well. He understood, about the fish mailbox, that he had not been asked for the account. He had been asked whether, and he had said." },
    { t: 'p', text: "“All right,” his father said." },
    { t: 'p', text: "Another fence post, and another." },
    { t: 'p', text: "“You don’t get to fix it,” he said, to the road. “You get to not do it twice.”" },
    { t: 'p', text: "Then the turn signal, ticking, for a turn that was still a half mile off. That was all. He did not ask what the thing had been, or whose fault the rest was, or what Wes meant to do about any of it. He did not ask about anyone else, then or after. He had asked his one question in nineteen years about a thing like this, and he had been given an answer, and he had filed it, and the file was closed." },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
    { t: 'set', fx: { flag: { s5JimKelseyAsked: true } } },
    { t: 'p', text: "Wes looked out his own window so his father would not have to see his face do whatever it was doing. The sky over Noblesville had gone the gray of a cut board." },
    { t: 'p', text: "The gate was open. Two mixer trucks were already idling at the edge of the slab with their drums turning slowly, like they were thinking it over, and the work lights threw everybody’s shadow forty feet long across the forms. Walt stood in the middle of it with the clipboard." },
    { t: 'p', text: "“Doctor,” said Walt." },
    { t: 'p', text: "“Walt.”" },
    { t: 'p', text: "Beto went by with a rake over his shoulder and looked at Wes coming down out of the passenger side. “Doc.”" },
    { t: 'p', text: "His father reached back across the seat without looking, took the steel thermos, and held it out. Wes took it. Their hands did not touch. Then the first driver leaned out of his cab and hollered, and the chute swung round over the steel, and the concrete came down gray and heavy and steaming in the cool, and there was no more time for anything but that." }
  ],
  next: 'clarksville'
});
