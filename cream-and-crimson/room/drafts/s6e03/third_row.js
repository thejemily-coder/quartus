// S6E03 third_row — "Third Row" — TIER-1. Group B. sc 19, target 800. heat 0.
// Fri Sep 17, 2010, 9:09 – 10:00 AM. The A201 Friday section (the basement room, published in S6E01). Then two phones; then hers (cutaway, ~90 words).
// He is four minutes late and sits at the back. Meera Iyer is in the third row, on time, two pencils. The quiz; the accruals question; she walks it
//    through at the board and does not turn around. She is not weird. He is.
// PHONE 10:02 to Hannah (the habit): *a201. thursday. she sits three rows ahead of me till december.* / *then you'll learn some accounting.*
// m11 s6e03m11_hannah2 (ha | deserved) -> s6e3Hannah2. hannah.bond +1 on deserved ONLY if not taken in foster (s6e3Hannah1 !== 'know'); guarded < 35.
// Hannah adds nothing more; her own September night is next week and neither mentions it.
// CUTAWAY (hers): the McNutt dining hall; she does not move seats; she outscores him on the next quiz and tells no one.
// NEVER: her hurt; him sitting near her; the roommate.
PART('third_row', {
  title: "Third Row",
  location: "Bloomington · the Kelley School, the A201 Friday section",
  time: 'Fri Sep 17, 2010 · 9:09 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was four minutes late. He had been asleep at two and up at eight, and it had taken him some time on the edge of his bed to get his shoes on. The basement room was full and silent when he came in. Sixty heads were down. The graduate student in the Kelley polo handed him a quiz without a word and pointed with it at the back." },
    { t: 'p', text: "He sat in the last row. He looked to see where she was before he had the cap off his pen." },
    { t: 'p', text: "Meera Iyer was in the third row, in the seat she had sat in for three weeks. She had been on time. The braid was done again, very straight. There were two pencils on the desk beside her paper, sharpened, parallel, and she was using a third. She did not look round when the door opened. She did not look round at all." },
    { t: 'p', text: "The quiz was ten questions. The bicycle company was on it, with its year of insurance paid in advance, and he put the cash on the correct side and felt a finger turn his page. The eighth was accruals. Wages earned and not paid. He had heard the answer to it ten hours ago, said quietly to a ceiling, and he wrote it down in her words." },
    { t: 'p', text: "He finished in eleven minutes. She had finished in nine. He knew, because he had seen her lay the pencil down." },
    { t: 'p', text: "When the papers were in, the graduate student asked who wanted to walk the room through number eight. One hand went up in the third row, to the height of a shoulder." },
    { t: 'p', text: "She went to the whiteboard. She drew the T-accounts square and small. She said, “Debit wages expense, credit wages payable, because the work’s been done and the cash hasn’t moved,” in the same level voice he had heard say other things. She faced the board while she wrote and the instructor while she spoke. She capped the marker and put it in the tray and walked back to her seat. Her eyes passed over the back row on the way. They passed over it as they passed over the clock and the door and the fifty-nine other people. Then she sat down and wrote the date on a clean page." },
    { t: 'p', text: "She had told him she was not weird about things, and she was not. He was the one sitting forty feet back with his ears hot. He had no idea where to look for the next thirty-five minutes. He looked at the back of her head, which he had already had three weeks of. There would be thirteen more, twice in the lecture hall and once down here, every week until the final." },
    { t: 'p', text: "At ten the room let out. She was gone up the stairs with her bag across her chest before he had his workbook shut. He had not hurried." },
    { t: 'card', kind: 'time', text: "10:02 AM" },
    { t: 'p', text: "He stood in the stairwell with people going up past him. He had never liked this building. Until last night there had at least been nobody in it. It had been three hundred backs and a woman with a laser pointer, and he could sit behind all of them and hold his breath. Now there was a person in it, in the third row, who knew what he looked like at midnight and had shaken his hand at one." },
    { t: 'p', text: "He got out his phone and did the habit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "a201. thursday. she sits three rows ahead of me till december.", time: 'Fri 10:02 AM' },
      { from: 'hannah', text: "then you’ll learn some accounting.", time: 'Fri 10:09 AM' }
    ] },
    { t: 'p', text: "It was the second one he had sent her that week. She had not counted them back to him. She would not have needed to." },
    { t: 'choice', id: 's6e03m11_hannah2', style: 'phone', app: 'sms', thread: 'hannah', time: 'Fri 10:10 AM', prompt: "*then you’ll learn some accounting.*", options: [
      { tag: 'Joke', text: "*ha*", sms: "ha",
        fx: { flag: { s6e3Hannah2: 'ha' }, log: "Fri Sep 17. Told Hannah about Thursday. She said then I'd learn some accounting. I sent back a laugh." },
        blocks: [
          { t: 'p', text: "He sent it. It was two letters, and it did not make him feel any better. It sat under her line. Nothing came after it. She had made a joke with an edge on it, and he had laughed where the edge was, and she let him." }
        ] },
      { tag: 'Own it', text: "*deserved*", sms: "deserved",
        fx: { flag: { s6e3Hannah2: 'deserved' }, log: "Fri Sep 17. Told Hannah about Thursday. She said then I'd learn some accounting. I told her I deserved that." },
        blocks: [
          { t: 'p', text: "He sent it. Nothing came after it. She did not tell him that he had, or that he had not. She let his own word stand as the last one in the thread, and he supposed that was the answer." },
          { t: 'if', cond: "f.s6e3Hannah1 !== 'know' && (s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "12:20 PM · McNutt, the dining hall" },
    { t: 'p', text: "Meera Iyer ate lunch alone, by choice, with a tray and her laptop open to the quiz key, which had been posted at noon. She had ten of ten. She ate a carrot stick and considered whether to move her seat on Mondays and Wednesdays. For as long as the carrot lasted she gave it honest thought. Then she decided against it. It was a good seat and she had chosen it first. If there was any awkwardness, it was his, and it would not go in her books. She shut the laptop. Two weeks later she outscored him on the second quiz, by four points, and mentioned it to no one." }
  ],
  next: 'coat'
})
