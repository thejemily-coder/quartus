// S3E04 cold_open — "A consultant's voice". Group E (Opus). heat 0. S3 caps: romance 30, others 20.
// e4m2_first (phone, 5:20 AM, sent in the dark before the main action): numMon ('25'|'12'|'0'). Hannah gets ONE number all week. No six offered.
// e4m1_shirt: shirt25 ('white'|'blue'); chapter_room reads it (white ironed on a towel with a borrowed iron; blue from the box).
// Fixed: isaiah.bond +1 ("We're discussing it."), clamp 20. Isaiah never names Dani. Sully: twenty-eight, same back.
// "Use Somebody" (Kings of Leon, 2008): title once, no lyric. No weather. Kristen's iron (5th floor; name on masking tape).
PART('cold_open', {
  title: "A Consultant’s Voice",
  location: "Briscoe Quad · 4N-12",
  time: 'Mon Jan 25, 2010 · 6:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'p', text: "The phone lit the ceiling before it made a sound. Isaiah’s bed was already empty and already made, the blanket squared to the corner like a rule somebody was going to check. He had been gone since five. Wes lay in the dark and read it at arm’s length." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-eight.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "twenty-eight.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'p', text: "Then the other thread, which had gone quiet on Saturday by agreement. It was Monday. It was the first Monday that was only a Monday, and the thread knew it. The last thing in it was hers, from Friday morning: a number, a time and an order. After that came the lobby, and the rule said out loud, and nothing." },
    { t: 'choice', id: 'e4m2_first', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 5:20 AM', prompt: "*One number. That is the whole week of it.*", options: [
      { tag: 'Plain', text: "“25”", sms: "25",
        fx: { flag: { numMon: '25' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "25. monday. see. it works.", time: 'Mon 5:38 AM' }
          ] }
        ] },
      { tag: 'Honest', text: "“12”", sms: "12",
        fx: { flag: { numMon: '12' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "12. of what. don't tell me. monday.", time: 'Mon 5:38 AM' }
          ] }
        ] },
      { tag: 'Odd', text: "“0”", sms: "0",
        fx: { flag: { numMon: '0' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "zero is a number. i checked. good luck with your monday.", time: 'Mon 5:38 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "She would be out on her run by now, with the phone zipped into her sleeve, answering it at a corner with her breath going. That was the week. He put the phone face down on the blanket and did not sleep again." },
    { t: 'card', kind: 'time', text: "6:55 AM" },
    { t: 'p', text: "The iron was Kristen’s. It said so, on a strip of masking tape across the handle in purple marker, **KRISTEN 5th FL — BRING IT BACK,** and under that, in a different pen, a second line somebody had added and somebody else had tried to scratch out. He had knocked on the fifth floor at ten the night before and been handed it without a word, the way you hand a man a fire extinguisher." },
    { t: 'p', text: "There was no ironing board on 4 North. There had been one in September, and it had gone where things went. He had a bath towel folded in four on his desk and a shirt on the towel, and he was doing the collar the way his mother did it, points first, then in from the points, so the middle took care of itself." },
    { t: 'p', text: "Isaiah was on his bed in practice gear with his ankle taped and an index card in his hand, back from the SRSC with his hair still wet. He had been told on Sunday night that there was a room at half past ten and a telephone in it with Ohio on the other end, and nothing else, and he had spent his free throws writing questions for it." },
    { t: 'p', text: "He read them in a voice he had built out of television. Part game-show host. Part the man on the business channel who said *going forward* as if it were a place." },
    { t: 'p', text: "“Mr. Kincaid.” He looked over the card. “In your own words. Would you describe yourself as a *liability.*”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Wrong. You say ‘Not currently.’ Makes ’em laugh.” He moved the card to the back of the stack. “Mr. Kincaid. What is your greatest weakness.”" },
    { t: 'p', text: "“I iron on a towel.”" },
    { t: 'p', text: "“That’s good. That’s a strength they can see.” Isaiah lowered the stack. He looked at the desk, where the white shirt lay half done, and at the bed, where a second one waited flat in the box it had come in. The box had a Kohl’s sticker on it and his mother’s handwriting on the lid: *W. — for something nice.* It had been there since August. It had come out of the closet last night for the first time." },
    { t: 'p', text: "“Which one you wearing to get asked about your character?”" },
    { t: 'choice', id: 'e4m1_shirt', style: 'action', prompt: "*The iron is hot. One shirt gets it.*", options: [
      { tag: 'Plain', text: "The white one.",
        fx: { flag: { shirt25: 'white' }, log: "A shirt, a number, a room at half past ten." },
        blocks: [
          { t: 'p', text: "He went on with the white one. The collar, the yoke, the cuffs, the long plain backs of the sleeves." },
          { t: 'p', text: "“White,” Isaiah said, in his own voice, considering it. “White says you got nothing to hide.” He thought about it a second longer. “Which is a thing a man says right before they find it. But it’s clean. I respect clean.”" }
        ] },
      { tag: 'Home', text: "The blue one his mother sent in August.",
        fx: { flag: { shirt25: 'blue' }, log: "A shirt, a number, a room at half past ten." },
        blocks: [
          { t: 'p', text: "He took the blue one out of the box. It held the shape of the box when he lifted it, a grid of creases folded into it at a factory, and he laid it on the towel and started taking the factory out of it, one square at a time." },
          { t: 'p', text: "“Blue,” Isaiah said, in his own voice. “Blue says somebody loves you and knows your collar size.” He watched a crease decline to leave. “They’re gonna see that one. That’s fine. Let ’em see your mama tried.”" }
        ] }
    ] },
    { t: 'p', text: "Isaiah’s clock radio was on low on the sill, the way it was most mornings, tuned to the station that played the same nine songs between six and eight. It was on “Use Somebody.” Neither of them had chosen it, and neither of them turned it off." },
    { t: 'p', text: "Isaiah shuffled to the next card. He did not change his voice for it. That was how Wes knew it was not on the card." },
    { t: 'p', text: "“Second item,” he said. “We’re discussing it.”" },
    { t: 'p', text: "Wes set the iron on its heel. He had been told *We’ll discuss it* twice now, a week ago and the day after, and both times the discussion had been the notice of one. He waited." },
    { t: 'p', text: "“You came in the front Friday.” The consultant had gone out of it somewhere in the middle of the sentence. “Saturday too.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“So you told her.”" },
    { t: 'p', text: "“Thursday.”" },
    { t: 'p', text: "“How’d she take it.”" },
    { t: 'p', text: "“She asked for a minute.”" },
    { t: 'p', text: "Isaiah looked at the card in his hand, which was blank on that side, and turned it over, and it was blank on that side too. He thought about it the way he looked at a free throw before he took it, a long breath in through the nose with his eyes on one spot. Wes had seen him pray before a free throw. This was the same face, with the praying left off." },
    { t: 'p', text: "“Then give the girl her minute,” he said. “Whole one. Don’t narrate at her.”" },
    { t: 'p', text: "“I wasn’t going to.”" },
    { t: 'p', text: "“You were fixing to.” He squared the cards against his knee and put a rubber band round them. “That’s the discussion. That’s the whole thing. I been carrying it a week. It was heavy.”" },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 20", then: [
      { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } }
    ] },
    { t: 'p', text: "Wes unplugged the iron and stood it on the sill beside the radio to cool, where he would remember it. He put the shirt on warm. He did the buttons from the bottom, the way Jim did, and the cuffs, and put the coat on over it." },
    { t: 'p', text: "The form was where it lived, folded once in the inside left pocket, against the laminated card, on the watch side. He put his hand flat on the outside of the coat over both of them, and then took it away." },
    { t: 'p', text: "“Mr. Kincaid,” Isaiah said, from the bed, in the voice again. “Any final questions for the panel.”" },
    { t: 'p', text: "“Is the iron going to be okay there.”" },
    { t: 'p', text: "“The iron’s gonna outlive us both.”" },
    { t: 'p', text: "Twelve minutes, Colin had said. He had caught nine innings on less notice than that." }
  ],
  next: 'chapter_room'
});
