PART('south', {
  title: "The Hour, Lost",
  location: "I-65 south, alone · then the cul-de-sac, Carmel",
  time: 'Sat Jan 2, 2010 · 5:40 PM Eastern',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was dark the whole way. The back seat had no rice cooker in it, and no Lincoln. On the passenger seat there was a red net bag of clementines, one short, and the phone." },
    { t: 'p', text: "The dash clock had been an hour fast since morning, for every street he had driven on. At the county line it was right again. He had been told to spend the hour, and he had. He gave it back." },
    { t: 'p', text: "After that came the windmills. At dawn there had been more of them than he could count, white, turning slowly, and Lincoln had filled a card. Now they were red lights. They stood on both sides of the road for miles and they all blinked together, like a town that wasn’t there." },
    { t: 'p', text: "The card was in his coat. He did not take it out. He knew it." },
    { t: 'if', cond: "f.curb === 'quiet'", then: [
      { t: 'p', text: "At the Lafayette exit the phone lit on the seat." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: The desk said “don’t ask.” The desk notes that you didn’t.", time: 'Sat 7:48 PM' }
      ] },
      { t: 'p', text: "He did not answer it. It was not a statement. It did not want a receipt." },
      { t: 'p', text: "The screen went dark again, beside the clementines. He drove the limit. Lebanon went by, and the 465 loop, and the Meridian exit, and the needle stayed where the sign said." }
    ], else: [
      { t: 'p', text: "The phone lay on the seat beside the clementines. It was dark through Lafayette. It was dark through Lebanon, and round the 465 loop, and up Meridian, and into the cul-de-sac. He drove the limit. He had it face up the whole way." }
    ] },
    { t: 'p', text: "At half past nine the porch light was on. It was on its timer, and had come on for nobody in particular. The television was going low in the den. The hall was dark except for what came in from the porch through the glass." },
    { t: 'p', text: "He put the clementines on the hall table. They were from an aunt." },
    { t: 'p', text: "The board was a pale square by the coat hooks. His own line was where he had left it, in the gray. *W. DRIVES. BACK LATE.* Under it somebody had been by with the purple." },
    { t: 'beat', text: "***LATE IS A TIME.***" }
  ],
  next: 'cut_study'
});
