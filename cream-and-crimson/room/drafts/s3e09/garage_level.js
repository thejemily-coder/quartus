// S3E09 garage_level — "In Writing" — TIER-1 (Group D; ★ jimMoney). Sun Feb 28, 2:55 - 3:12 PM, the Kincaid garage. Heat 0.
// The S2E05 garage, kept: one bulb on a pull chain, cold, every tool inside its own black-marker outline, the AM radio off, the bench's
// bottom drawer (where the Whitlock, Pruitt statements went; not pointed at). Lincoln's envelope, INSTALLMENT 1 OF 15, $40, goes into
// that drawer unopened; the receipt on a prescription pad: "Received $40.00, L. Zhou, 1 of 15. J.R.K." "He'll want this."
// Jim's second-choice sentence, said once, to the pegboard, on both roads before the fork (fatherSon >= 14): "I'd have built houses.
// I'd have been good at it." / "I'm good at this instead."
// ★ e9c7_jimmoney. TOLD (canon expectation): verbatim line; his hand stops on the level; he does not turn round; "You know the
// daughter." (December's sentence; this time Wes does not deny it); "…All right."; he does not ask who or why. fatherSon +1 (clamp 20).
// HELD: Wes hands him the level he did not need; one sentence of interior: it stays in his coat with the receipt.
// The long look (sunday_dinner calls back "the one from the garage") is on both roads. SURFACE ONLY: "the Chicago people", never
// LaSalle, Caroline, a loan, insolvency or Halloran. No hug. 3:12, Teddy: "IT'S STARTING." The door stinger is B's (sunday_dinner).
PART('garage_level', {
  title: "In Writing",
  location: "The Kincaid house, Carmel · the garage",
  time: 'Sun Feb 28, 2010 · 2:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The garage was as cold as it had been in December; his father had never put a heater in it and did not intend to start for company. One bulb on its pull chain. Along the back wall the pegboard went the whole length, every tool inside its own outline in black marker, so that if anything was gone you could see the shape of what was missing." },
    { t: 'p', text: "Nothing was missing. His father was at the bench in his Sunday sweater, sleeves pushed up, putting the morning away. After the driveway game he had gone out with the four-foot level, because the backboard had come out of it with a lean nobody else on the cul-de-sac could have seen, and now it did not. The level lay on the bench. A coping saw was in his hand." },
    { t: 'p', text: "“Lincoln sent something,” Wes said." },
    { t: 'p', text: "He held out the envelope. It was a business envelope, white, the flap tucked in, and on the front in Lincoln’s block capitals, ruled underneath with a straightedge, it said DR. J. R. KINCAID, and under that, INSTALLMENT 1 OF 15." },
    { t: 'p', text: "“Two twenties,” Wes said. “He showed me before he tucked the flap in. One of fifteen.”" },
    { t: 'p', text: "His father hung the coping saw inside its outline before he took it. He read the front. He turned it over, and turned it back, and did not open it. Then he bent and pulled open the bottom drawer of the bench, the deep one, and laid the envelope in on top of whatever else lived there, flat, and shut the drawer with his knee." },
    { t: 'p', text: "From the pocket of the shirt under the sweater his father took a prescription pad, the small green kind with the group’s name printed across the top, and a pen, and wrote on it against the bench, and tore the sheet off clean along the perforation." },
    { t: 'p', text: "*Received $40.00, L. Zhou, 1 of 15. J.R.K.*" },
    { t: 'p', text: "“He’ll want this.”" },
    { t: 'p', text: "Wes took it. “He’ll laminate it.”" },
    { t: 'p', text: "“Hm.” Something that was nearly a laugh went through his father’s nose and was not let out. He put the pad back where it lived." },
    { t: 'p', text: "Wes put the receipt in his coat, in the inside pocket where a folded form had lived for six weeks. There was a sentence in there now instead. He had carried it since Wednesday at ten to midnight, when a voice from a parked car, with the blower going, had set it down in front of him, hypothetically, and said it would not take questions. He did not know what it was for. He knew who had said it, and that she had never once said a thing she did not mean." },
    { t: 'p', text: "“Kelsey liked the pegboard,” he said instead." },
    { t: 'p', text: "“Did she.”" },
    { t: 'p', text: "“She told me about it upstairs in a whisper. Like it was a museum.” He leaned on the Odyssey. “Her dad has a barn. He does furnaces. It’s got about nine hundred things on nails, and he knows where every one of them is, and none of them have outlines.”" },
    { t: 'p', text: "His father did not say anything for a while. He reached up and touched the handle of a hammer, not to take it down, only to square it a sixteenth of an inch inside its line." },
    { t: 'p', text: "“I’d have built houses,” he said. He said it to the pegboard. “I’d have been good at it.”" },
    { t: 'p', text: "The bulb hummed on its chain. Wes did not move." },
    { t: 'p', text: "“I’m good at this instead.”" },
    { t: 'p', text: "He did not turn round or say it again, and Wes understood that he had been handed something that would not be handed twice. His father picked the level up off the bench. Four feet of aluminum, the bubble sliding to the middle of its little window and settling there. He lifted it toward its outline." },
    { t: 'choice', id: 'e9c7_jimmoney', style: 'dialogue', prompt: "*The level, going up into its outline. The sentence, in your coat.*", options: [
      { tag: 'Told', text: "“Somebody I trust said to ask for a statement of what you’ve got with the Chicago people. In writing. This quarter.”",
        fx: { flag: { jimMoney: 'told' }, log: "Sun Feb 28. Told Dad to ask the Chicago people for it in writing." },
        blocks: [
          { t: 'if', cond: "(s['fatherSon'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
          { t: 'p', text: "“Somebody I trust,” Wes said, “said to ask for a statement of what you’ve got with the Chicago people. In writing. This quarter.”" },
          { t: 'p', text: "His father’s hand stopped on the level." },
          { t: 'p', text: "It stopped an inch short of the pegboard, the bubble dead center. He did not turn round. Wes looked at his father’s back, the Sunday sweater, and waited." },
          { t: 'p', text: "“You know the daughter.”" },
          { t: 'p', text: "It was the same sentence. It was word for word the sentence from December, at this bench, under this bulb, over a page of cream paper, and in December Wes had let his father answer it for him: *From the study group.*" },
          { t: 'p', text: "He did not say it now." },
          { t: 'p', text: "The radio on the shelf was off. Down the basement stairs somebody slapped a card on the carpet and said “*Mine,*” in Kelsey’s voice, and Teddy yelled, and the house went quiet again. His father stood with the level held out in front of him for what Wes would have called a long time, if anybody had asked." },
          { t: 'p', text: "“…All right,” said his father." },
          { t: 'p', text: "He hung the level. He set it into its outline and took his hand away and looked at it hanging there, inside its black line, exactly where it went." },
          { t: 'p', text: "He did not ask who. He did not ask why. He turned round then and looked at Wes, the long look, the one he gave an X-ray that was fine, in case it was going to change its mind; and Wes stood against the Odyssey and let himself be looked at, and did not look away, and did not add anything." },
          { t: 'p', text: "His father nodded, once, about something. Then he pulled the chain on the bulb, and the garage went gray with the light from the little windows in the door." }
        ] },
      { tag: 'Held', text: "Hand him the level. Say nothing.",
        fx: { flag: { jimMoney: 'held' }, log: "Sun Feb 28. Handed Dad the level. Kept the rest." },
        blocks: [
          { t: 'p', text: "Wes pushed off the Odyssey and put a hand under the far end of the level, as if it needed two people, and steadied it up the last inch into its outline." },
          { t: 'p', text: "His father had not needed him. They both knew it. He let Wes do it anyway, and then took his own hand away and looked at the level hanging there, inside its black line, exactly where it went." },
          { t: 'p', text: "Then he turned and looked at Wes, the long look, the one he gave an X-ray that was fine, in case it was going to change its mind. Wes did not look away. He did not say anything either." },
          { t: 'p', text: "The sentence was in his coat with the receipt, and that was where it stayed." },
          { t: 'p', text: "His father nodded, once, about something. Then he pulled the chain on the bulb, and the garage went gray with the light from the little windows in the door." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "3:12 PM" },
    { t: 'p', text: "From the den, through two doors and a kitchen, at a pitch that brought Ellen’s head round at the sink:" },
    { t: 'p', text: "“*IT’S STARTING.*”" }
  ],
  next: 'gold_medal'
});
