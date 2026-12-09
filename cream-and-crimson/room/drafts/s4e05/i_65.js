// S4E05 i_65 — "We're Good?" — TIER-1 (Group C; Kelsey). Easter Sun Apr 4, 5:10 – 6:25 PM. The Accord, Franklin to Bloomington (144
// west, 37 south; no other route names). Warm, windows cracked (adjectives only). The foil plate on her lap; Brody's drawing in STUBS in
// her bag (m11 STUBS) / in his wallet (WALLET), via if blocks. She sleeps twenty minutes with her feet on the dash, wakes and asks once:
// "We're good?" (she asks stuff twice; this time she doesn't need to). c13 s4e5c13_good: GOOD "We're good." -> "Okay. Good." / BETTER
// "Better than good." -> "Don't get *cocky.*" / SCOREBOARD (canon) "Scoreboard." under her holiday ruling (s3e05) -> she laughs: "That's
// *allowed.*" Kb +1 (fixed). Teter, 6:25: she thanks the Accord's door. He watches her go in; his hand on his wrist. No Kelsey interior.
PART('i_65', {
  title: "We’re Good?",
  location: "The Accord · Franklin to Bloomington",
  time: 'Sun Apr 4, 2010 · 5:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.s4e5Brody === 'after'", then: [
      { t: 'p', text: "Before the car he kept the promise. Ten throws on the gravel by the barn, the T. ARNETT mitt out of the trunk and held up square, Brody counting them aloud and wrong, and Kelsey on the porch step with the foil plate on her knees, not hurrying him." }
    ] },
    { t: 'p', text: "They left at ten past five, which in that family meant they began leaving at a quarter to. There was a hug from Pam on the porch that happened before he had decided how to stand for it, and he stood for it right. There was a nod from Rick, and one from Travis over the hood of his truck, and Tyler in the yard lifting one hand off a football without turning round. Mamaw Jean had gone home with Cody at four. Lindsay hugged her sister for a long time on the step and said something into her hair that Wes did not hear, and then let go and looked at him over Kelsey’s head, a short look this time, and went inside." },
    { t: 'p', text: "The foil plate rode in Kelsey’s lap. She held it level with both hands down the gravel drive as if it were full of water." },
    { t: 'if', cond: "f.s4e5Drawing === 'wallet'", then: [
      { t: 'p', text: "Brody’s drawing was in his wallet, in his back pocket, folded in four behind his license. He could feel it there when he sat, a quarter inch, the way you feel a thing you have decided to keep." }
    ], else: [
      { t: 'p', text: "Brody’s drawing was in her bag at her feet, flat inside a library book so it would not bend, on its way to a shoebox in Teter that said *STUBS* on the end in marker." }
    ] },
    { t: 'p', text: "West on 144, through Bargersville ten minutes on, then 37, south. It was warm for April, and they had the windows cracked an inch each, and the air coming in smelled like fields that somebody had just been through with a disc. The radio was on the first button, hers, low. He did not change it. The other five were his to waste, and he had never wasted them." },
    { t: 'p', text: "She talked for the first ten minutes: Butler on Monday, and whether a whole state could will a team past Duke; the sandwich, again, which she was going to have put on a T-shirt." },
    { t: 'p', text: "Then she put her seat back two notches and her bare feet up on the dash, on either side of the plate, and said, “I’m resting my eyes. I’m not asleep. I’m *resting.*” And was asleep before they were on 37." },
    { t: 'p', text: "He drove." },
    { t: 'p', text: "She slept the way she did everything, all the way, with her mouth a little open and her hands still holding the plate on her stomach and her head turned toward him on the seat. The road went south through the hills where 37 began to have opinions. The sun came across the car from the right, warm and bright, and lay across her feet on the dash. He drove the limit. He drove it exactly." },
    { t: 'p', text: "His phone was in the cup holder, face down, quiet. It was not late yet." },
    { t: 'p', text: "Thirty-five minutes. She woke a little past Martinsville, all at once, the way a light comes on, and took her feet down off the dash and looked out at the road as if she had been watching it the whole time." },
    { t: 'p', text: "She did not say anything for a mile." },
    { t: 'p', text: "Then she turned her head on the seat and looked at him." },
    { t: 'p', text: "“We’re good?”" },
    { t: 'p', text: "She asked it once. She asked everything twice; it was her rule, she had told him so in January, the first time she asked him anything that mattered. *I ask stuff twice.* She did not ask this one twice. She asked it once, and waited, with the plate in her lap and the sun on her face, as though once were all it needed." },
    { t: 'choice', id: 's4e5c13_good', style: 'dialogue', prompt: "*“We’re good?”*", options: [
      { tag: 'Good', text: "“We’re good.”",
        fx: { flag: { s4e5Good: 'good' }, log: "Easter, driving back. Kelsey asked if we're good. I said we're good." },
        blocks: [
          { t: 'p', text: "“We’re good,” he said." },
          { t: 'p', text: "She looked at him a second longer." },
          { t: 'p', text: "“Okay,” she said. “Good.” And put her head back against the seat and looked out at the road, satisfied." }
        ] },
      { tag: 'Better', text: "“Better than good.”",
        fx: { flag: { s4e5Good: 'better' }, log: "Easter, driving back. Kelsey asked if we're good. I said better than good." },
        blocks: [
          { t: 'p', text: "“Better than good,” he said." },
          { t: 'p', text: "She looked at him sideways, narrow, the way she looked at a setter who had called a play she had not approved." },
          { t: 'p', text: "“Don’t get *cocky,*” she said. But she was smiling at the windshield, and kept smiling at it for about a mile." }
        ] },
      { tag: 'Scoreboard', text: "“Scoreboard.”",
        fx: { flag: { s4e5Good: 'scoreboard' }, log: "Easter, driving back. Kelsey asked if we're good. I said scoreboard. It's a holiday." },
        blocks: [
          { t: 'p', text: "“Scoreboard,” he said." },
          { t: 'p', text: "Her mouth fell open. It was her word. It had been her word since a flip cup on a folding table in January, and it was ruled hers by her, in writing, more or less, with one exception that she had granted him herself in February in a fit of generosity she had regretted ever since." },
          { t: 'p', text: "“It’s a holiday,” he said." },
          { t: 'p', text: "She laughed. It came out of her all at once, the whole laugh, the one that filled a car, and she put her feet back up on the dash and pointed at him with her whole arm." },
          { t: 'p', text: "“That’s *allowed,*” she said. “That is *so* allowed. I *hate* that that’s allowed.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } } ] },
    { t: 'p', text: "She found his hand on the gearshift and put hers over it, and left it there, and they came down into Bloomington like that with the sun still high over the trees on the west side of town and the windows still cracked." },
    { t: 'p', text: "It was true, what he had said. That was the thing. They were good. He had not lied to her in the car. He had only answered the question she had asked." },
    { t: 'card', kind: 'time', text: "6:25 PM" },
    { t: 'p', text: "He pulled into the Teter circle and stopped by the doors. She got her shoes on, and her bag, and the plate, and kissed him across the seat, quick, with the plate held out of the way in one hand like a waitress." },
    { t: 'p', text: "“Eat that,” she said. “I’m going to ask Mom if you ate that. She’ll know if you didn’t. She knows *everything.*”" },
    { t: 'p', text: "She put the plate in his lap and got out." },
    { t: 'p', text: "She shut the door, and then she bent down and put her hand flat on the roof of the Accord, above the door, and patted it twice." },
    { t: 'p', text: "“Thank you,” she told it." },
    { t: 'p', text: "Then she went up the walk with her bag over her shoulder, holding the Teter door with her hip, and went in without looking back, because she did not need to." },
    { t: 'p', text: "He sat in the circle with the engine running and the plate in his lap. *WES — EASTER — EAT THIS.* He watched the door until it had stopped moving." },
    { t: 'p', text: "His right hand went to his left wrist, and held it, and the watch went on under his fingers, small and dry and steady, as if nothing at all were the matter." }
  ],
  next: 'tag'
});
