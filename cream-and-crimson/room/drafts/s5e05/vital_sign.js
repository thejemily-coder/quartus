// S5E05 vital_sign — TIER-1 (Hannah; NON-SEXUAL) — cap 800. Group D.
// Mon Jul 19, 2010, 3:00 – 3:25 PM. The Noblesville site, the hottest afternoon of the month (adjective only; no figure).
// Opens off madison ("tied steel until three"). She is on nights this week (said Jul 12), so this is the Monday: a cooler, no night.
// 72-HOUR RULE: Piper Fri Jul 16 ~11 PM -> text Sat 10:05 AM (the_top coda) -> here, 3 PM Mon (~64 h). Immy Sun Jul 18 night -> here (~17 h).
//   Both told in person, in order, plainly; no names. Her next night is Mon Aug 2 (E6).
// c6 s5e05c6_breath (order | count | short) -> s5e5Breath; all three tell both, in order. "Countersigned. Twice." (her ritual word, its one recurrence).
// E4 R6 (s5HannahToldImmy: place | school | order; canon = order) and R7 (s5e4Chicago: more | both | august; canon = more): one if-chain each.
// Her basis for the vital sign: Jul 12 he over-reported a Sunday gas-stop call from Speedway (one_fifty); today she asks about yesterday.
// VERBATIM: "Speedway calls you on Sundays now. That's not a judgment. That's a vital sign."
// No stat moves (hannah.bond at cap 25). Flag s5HannahSiteDay.
// NEVER: names; advice; hurt; the map (E6's); "Lift with your legs."; Caroline.
PART('vital_sign', {
  title: "Vital Sign",
  location: "Noblesville · the clinic site",
  time: 'Mon Jul 19, 2010 · 3:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was the hottest afternoon of the month, and the slab had been taking it since six and was now handing it back through the soles of everybody’s boots. At three o’clock a white Camry came up the gravel with its belt singing, and Hannah got out in shorts and a CARMEL FIRE T-shirt and lifted a red cooler out of the back seat, and then two bags of ice, one on each hip." },
    { t: 'p', text: "Walt Ziegler, who had now seen two girls at his gate in five days, came to the trailer door, looked, and said nothing at all. From Walt it was a paragraph." },
    { t: 'p', text: "She set the cooler on Garland’s tailgate, split the ice into it with the heel of her hand, and sent bottles down the line of men without a word, one each, like a nurse doing a med pass. Garland, who had proposed to the last one, took his and said nothing, out of loyalty to Wanda. Wes sat on the far end, out of earshot, with river still somewhere in his hair under the hard hat. She sat at the other end and waited. The rule did not need her to ask." },
    { t: 'choice', id: 's5e05c6_breath', style: 'dialogue', prompt: "*Two things. In the order they happened. One breath.*", options: [
      { tag: 'In order', text: "Two sentences, in the order they happened.",
        fx: { flag: { s5e5Breath: 'order' }, log: "Mon Jul 19, the site. I told Hannah both, in order: Friday in Speedway, Sunday on the river." },
        blocks: [
          { t: 'p', text: "“Friday I was in Speedway. That’s the fourth time,” he said. “Sunday I drove down to Madison and I was with the river girl again. That’s the second.”" }
        ] },
      { tag: 'The count', text: "“Fourth time. Second time.”",
        fx: { flag: { s5e5Breath: 'count' }, log: "Mon Jul 19, the site. I told Hannah both, by the count: Speedway Friday, the fourth; the river Sunday, the second." },
        blocks: [
          { t: 'p', text: "“Speedway, Friday. Fourth time. The river, Sunday. Second time.”" }
        ] },
      { tag: 'Short', text: "“Friday, Speedway. Sunday, the river.”",
        fx: { flag: { s5e5Breath: 'short' }, log: "Mon Jul 19, the site. I told Hannah both, short: Friday, Speedway. Sunday, the river." },
        blocks: [
          { t: 'p', text: "“Friday, Speedway. Sunday, the river.”" },
          { t: 'p', text: "She waited a second to see if there were numbers coming. There weren’t. She supplied them herself, under her breath, the way she would have read back a dose. “Four. Two.”" }
        ] }
    ] },
    { t: 'p', text: "“Countersigned,” Hannah said. “Twice.” She did not grade it. She looked at him for the length of a count and kept whatever she got." },
    // E4 R6 — the second item keys to f.s5HannahToldImmy (place | school | order). Canon: 'order' (Jun 28: "I was with somebody from school, not the one in Speedway"; hers: "River girl.").
    { t: 'if', cond: "f.s5HannahToldImmy === 'school'", then: [
      { t: 'p', text: "“The one you knew at school,” she said." },
      { t: 'p', text: "“Same one.”" }
    ], else: [
      { t: 'if', cond: "f.s5HannahToldImmy === 'order'", then: [
        { t: 'p', text: "“Madison. The river. Somebody from school, not the one in Speedway.” She gave it back to him in the order he had filed it at her side door in June, every item where he had put it. “Nothing’s moved?”" },
        { t: 'p', text: "“Nothing’s moved.”" }
      ], else: [
        { t: 'p', text: "“River girl,” she said. “Same river?”" },
        { t: 'p', text: "“Same river.”" }
      ] }
    ] },
    { t: 'p', text: "Across the slab Chuy stood up from the form stakes, and then sat down again, too fast, on nothing in particular." },
    { t: 'p', text: "Hannah was across the gravel before Wes had turned his head. She had two fingers on the inside of Chuy’s wrist and her eyes on her own watch, and she did the full thirty, the way she did when she did not like the first fifteen. Chuy looked at Beto for help. Beto looked at the sky." },
    { t: 'p', text: "“Drink that. All of it.” She put a bottle in his hand out of the cooler, and a second one on his knee. “Then the other one. Then sit in the shade till I say, and I’m not going to say for a while.”" },
    { t: 'p', text: "Chuy drank. She stood over him with her arms folded and told Wes, without taking her eyes off the bottle, one call from her week: a man in Fishers who had driven himself in with a chest pain at four in the morning, walked through the bay doors holding his own left arm, and apologized to everybody for the way he had parked. “He was worried about the parking. He was having an MI and he wanted us to know he’d been raised right.” She watched Chuy finish the first bottle. “He’s fine. He’s going to be fine. He moved the car himself on Thursday.”" },
    { t: 'p', text: "She came back to the tailgate and sat. “Speedway ring you yesterday?”" },
    { t: 'p', text: "“Six-ten. On the way down.”" },
    { t: 'p', text: "“And the Sunday before, at a gas station.” She shut the cooler lid and latched it, and looked at him over it, entirely without opinion." },
    { t: 'p', text: "“Speedway calls you on Sundays now. That’s not a judgment. That’s a vital sign.”" },
    // E4 R7 — her one line after the vital sign keys to f.s5e4Chicago (more | both | august). Canon: 'more'.
    { t: 'if', cond: "f.s5e4Chicago === 'both'", then: [
      { t: 'p', text: "“And north is still both.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Chicago === 'august'", then: [
        { t: 'p', text: "“And you still don’t know till August.”" }
      ], else: [
        { t: 'p', text: "“And north is still more. I can see you carrying it.”" }
      ] }
    ] },
    { t: 'p', text: "He did not argue with either. There was nothing in them to argue with. She had taken the one twice, a week apart, the way you take a pressure, and had not said a number until the second reading agreed with the first. They were readings." },
    { t: 'p', text: "“North Friday,” he said." },
    { t: 'p', text: "“I know. You said.” She stood and picked up the empty ice bags. “Monday week I’ve got a double. So it’s August.” She rapped the cooler lid twice with her knuckles. “That stays. Your guys can bring it back to me whenever.”" },
    { t: 'set', fx: { flag: { s5HannahSiteDay: true } } },
    { t: 'p', text: "The Camry went out the gate with its belt singing the first minute. Chuy, in the shade, raised the second bottle after it like a toast." }
  ],
  next: 'house_bill'
});
