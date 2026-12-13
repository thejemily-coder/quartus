// S6E01 stinger — "Noted" — TIER-1. Group A. sc 23, cap 500. Last scene of the premiere.
// Fri Sep 3, 2010, 11:58 PM. The Lambda Nu front steps.
// Reads s6CourtneyMorning (porch | library; set in sc 14) and s6e1Habit (plain | more; set in sc 17). fx hannah.bond +1 (guarded 35).
// Hannah's reply to his 9 AM habit text, fifteen hours late. She means the Pi Theta; she does not know about tonight and never names Caroline.
// He types *I will.* (capital) and deletes it; nothing is sent. The lamp: a bare bulb on Sat Aug 28, a linen shade tonight; off at midnight.
// NEVER: a text to or from Caroline; a reply sent; a smile; a summing-up line.
PART('stinger', {
  title: "Noted",
  location: "Bloomington · the Lambda Nu front steps, North Jordan",
  time: 'Fri Sep 3, 2010 · 11:58 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At two minutes to midnight he was on the front steps. He had walked up from the corner of Tenth at twenty past ten, and he had sat down there, and he had not moved since." },
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "He had not been able to face the porch at twenty to six that morning. He had sat in the library instead, with his knees up, and watched the walk through a window. That was eighteen hours ago. It did not seem possible that both ends belonged to the one day, and they did." }
    ], else: [
      { t: 'p', text: "They were the same boards he had sat on at twenty to six that morning, with his feet bare and the wood still wet. That was eighteen hours ago. It did not seem possible that both ends belonged to the one day, and they did." }
    ] },
    { t: 'p', text: "The house was loud behind him. Somebody had found the couch a third position. The two chairs stood behind him, side by side, his with the tape and hers with the paint, and nobody was in either. He had not gone in. There were forty people in there who would have looked at his face. The kiss was still on him, at the mouth and along the jaw and in one place on his breastbone the size of a palm." },
    { t: 'if', cond: "f.s6e1Habit === 'more'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "noted. be kind to yourself, carmel. or at least to her.", time: 'Fri 11:58 PM' },
        { from: 'hannah', text: "she usually is. that’s the trouble.", time: 'Fri 11:58 PM' }
      ] }
    ], else: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "noted. be kind to yourself, carmel. or at least to her.", time: 'Fri 11:58 PM' }
      ] }
    ] },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'p', text: "She meant the Pi Theta. She had had his report at five past nine that morning, from the back row of an accounting lecture, and she had answered it when her own Friday was finished, in order, as she answered everything. She did not know that there was anything else tonight for a man to be kind about." },
    { t: 'p', text: "He typed two words." },
    { t: 'beat', text: "*I will.*" },
    { t: 'p', text: "It had a capital on it. He did not send capitals. He looked at what he had written, and at the word in hers that it was answering. *Her.* He did not know which." },
    { t: 'p', text: "He took it out a letter at a time, the period first, until the box was empty. He sent nothing. The screen dimmed and went dark in his hand. Hannah would get no answer tonight, and would take it that he had read her. She had never asked more of him than that." },
    { t: 'p', text: "Up Jordan, on the second floor of the Kappa Rho house, at the front, a window was lit. On Saturday it had been a bare bulb, white and hard, throwing the shadow of a box. It was not that now. The light was warm, the color of oatmeal, and it was held. It stopped at the edges of the blind and did not go hunting round the room. It was a lamp with a linen shade on it." },
    { t: 'p', text: "He watched it for as long as it was on. It went off at midnight exactly." },
    { t: 'card', kind: 'act', text: "END OF EPISODE ONE." },
    { t: 'card', kind: 'act', text: "Next: “Careful.”" },
    { t: 'end', summary: "A street crossed in front of eleven men, and a box fan carried indoors. A walk of two hundred yards that was made to take longer. A ladder, a front hall, a plate shared on a lawn until half past eight. A rush card out of a drawer; an adjective held back; two coffees and a magnet for day two hundred; one question on the Ballantine steps. A bad joke at a table, and half of an answer that was true. A girl who asked, and a morning nobody was proud of. Then fourteen dollars’ worth of pleated linen, a county road, a chained gate, and a question in four pieces. Season Six is one week old." }
  ]
});
