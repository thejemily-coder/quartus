// S6E05 anonymous — "Anonymous" — Group D. sc 6, target ~800 + CUTAWAY: LACEY (~200).
// Mon Sep 27, 2010, daytime. A201 lecture (canon: Mon/Wed 11:15, three hundred seats; Meera IYER three rows up: the sheet's "Kulkarni" is an error).
// m6 s6e05m6_formspring (now | twice) -> s6e5Formspring; deleted in both. POST-PUBLISH FIX: Wes has NO Formspring (deleted S5E02); the question arrives as an anonymous text from an unsaved 812 number. s6FormspringDog true. wes.exposure +1 (< 40).
// Reid (texts moved after the lecture): *BEST DOG ON THE ROW...*; Dani: *heard a thing about a dog. u ok* / *its a zeta joke about a true thing. those are the ones that last.* / *then dont feed it.*
// Lincoln on the Ballantine steps with an apple: the property line. Bid night is tonight; nobody's face says anything.
// CUTAWAY: LACEY (Mon 12:40 PM, the Willkie dining hall; her POV): the story with the name Whitlock and the word dog; who Whitlock is with; *This was a good one!* -> no "!" -> deleted.
//   Per her approved profile she saw nothing Saturday; she puts it together now ("that afternoon").
// NEVER: Lacey crying or contacting him; the texter identified; Wes answering it.
PART('anonymous', {
  title: "Anonymous",
  location: "Bloomington · the Kelley School; Ballantine Hall; Willkie",
  time: 'Mon Sep 27, 2010 · 11:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "A201 met at a quarter past eleven in the hall that held three hundred. The professor with the reading glasses on a cord was depreciating a delivery truck, straight-line, and the truck was losing value at a steady and dignified rate that Wes envied. Three rows down Meera Iyer had her two pencils out, sharpened and parallel, and her braid over one shoulder, and her hand up exactly as high as her shoulder. She was right. He was a chapter behind, and he knew which chapter, and he copied the truck into his notes as if that would bring him level." },
    { t: 'p', text: "He did not think about tonight. Bids went out tonight, and nobody in the house had a face until they did; Rhett had said so on Sunday, and the house had kept to it at breakfast like a monastery. He thought about the truck." },
    { t: 'p', text: "At twenty past twelve, on the steps outside with the crowd going both ways around him, he looked at his phone." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(812) 555-0147', items: [
      { from: 'anonymous', text: "is it true ur whitlocks dog lol", time: 'Mon 12:21 PM' }
    ] },
    { t: 'p', text: "He did not have the number. It was an 812, so it was somebody here, which narrowed it to about forty thousand people. In May he had deleted the Formspring page Kelsey made him, the answers with it, so that nobody could ask him anything without putting a name on it. It turned out nobody needed a page. They needed ten digits, and his were on every list a Lambda's were on." },
    { t: 'choice', id: 's6e05m6_formspring', style: 'action', prompt: "*is it true ur whitlocks dog lol* · a number he does not have, 12:21 PM. There is a button for this.", options: [
      { tag: 'Delete', text: "Delete it. Now.",
        fx: { flag: { s6e5Formspring: 'now' }, log: "Mon Sep 27. A text from a number I didn't have asked whether I was Whitlock's dog. I deleted it without reading it twice." },
        blocks: [
          { t: 'p', text: "He knew where the button was. He pressed it. The phone asked him whether he was sure, as if anybody ever was, and he told it yes, and the question went wherever deleted texts went. He did not answer it first. He did not save the number either." },
          { t: 'p', text: "It was gone from his phone. It was not gone. It was in whoever had typed it, and in whoever they had told they were going to, and in the forty faces at the tent who had his number from somewhere." }
        ] },
      { tag: 'Twice', text: "Read it twice. Then delete it.",
        fx: { flag: { s6e5Formspring: 'twice' }, log: "Mon Sep 27. A text from a number I didn't have asked whether I was Whitlock's dog. I read it twice, then deleted it." },
        blocks: [
          { t: 'p', text: "He read it twice, standing still in the middle of the steps with people going around him. He read the *lol* the second time. It was doing a lot of work, the *lol*. It was not a joke. It was a question somebody wanted answered." },
          { t: 'p', text: "Then he pressed the button. The phone asked him whether he was sure. He told it yes. He did not answer it and he did not save the number. It had been on his phone for under two minutes, and he had read it twice, and both of those were going to stay true." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'set', fx: { flag: { s6FormspringDog: true } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'Reid', text: "BEST DOG ON THE ROW. Raskin's doing dishes till Thanksgiving. Lunch Wed.", time: 'Mon 12:34 PM' }
    ] },
    { t: 'p', text: "Reid in capitals was Reid happy. He had been happy since Saturday. He had told it at the tent twice and at the Zeta vote on Sunday night, by the sound of the row, and he would tell it on Wednesday over lunch to whoever brought the food. Wes put the phone away without answering. It buzzed again before he reached the bottom step." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "heard a thing about a dog. u ok", time: 'Mon 12:41 PM' },
      { from: 'wes', text: "its a zeta joke about a true thing. those are the ones that last.", time: 'Mon 12:44 PM' },
      { from: 'dani', text: "then dont feed it.", time: 'Mon 12:44 PM' }
    ] },
    { t: 'p', text: "Dani had a desk at Briscoe and the whole building went past it, and the whole building had a cousin on the row. She had had it by noon on a Monday. That was about the speed of it, then. He looked at *dont feed it* for a while. It was good advice. It was Dani’s, so it was short and it was right, and it was not about Zetas." },
    { t: 'card', kind: 'time', text: "1:50 PM · Ballantine Hall" },
    { t: 'p', text: "Lincoln was on the Ballantine steps eating an apple, in a collared shirt on a Monday, for no reason he would give. He ate apples the way he did everything, by a method, around the equator and then the poles. He watched Wes come up the steps." },
    { t: 'p', text: "“Counsel.”" },
    { t: 'p', text: "“Linc.”" },
    { t: 'p', text: "“Quentin Dunphy brought me the term that is being used,” Lincoln said. “He had it from a boy on his floor, who had it from a Zeta. About you. I want to say only this.” He turned the apple a quarter turn and considered it. “Technically a dog is not livestock. Under most state codes it is property. I checked. I thought you would want the correct category.”" },
    { t: 'p', text: "Wes sat down on the step below him. He found that he was laughing, a little, with no sound." },
    { t: 'p', text: "“Thanks, Linc.”" },
    { t: 'p', text: "“It is a distinction with consequences. Livestock may be taxed. Property may only be stolen.” Lincoln took another bite. He did not mention what night it was, or what would go out on a porch at half past six, and neither did Wes. They sat on the steps and watched the quad until Lincoln’s two-thirty, and the apple came down to its core by stages, on schedule." },
    { t: 'card', kind: 'time', text: "Monday · 12:40 PM · Willkie" },
    { t: 'p', text: "Lacey Pfaff had a tray with a grilled cheese on it and her phone beside the tray, and on the phone a text half typed to a number she had put in on Saturday night as *Wes*, with no last name: *This was a good one!*" },
    { t: 'p', text: "Two girls from the far end of her floor, who had not come out Saturday, were across the table telling a story from the tailgate. Not hers; she had been at a tailgate on the other side of the stadium, with a cousin’s Bud Light she had not drunk. Theirs was about a parking lot that afternoon, and a girl on Jordan they called the ice queen, and a Lambda Nu who had gone across the gravel at a Zeta about it and said a thing about his brother’s girlfriend. And the Zetas called him Whitlock’s dog now. Whitlock was the girl. She went with Reid Halloran. That was who she went with. The Lambda was a Wes. Wes Kincaid." },
    { t: 'p', text: "Lacey looked at her phone. She took out the exclamation point. She looked at it without one, which was more like what she meant. Then she deleted the text, all of it, and turned the phone over." },
    { t: 'p', text: "She was not hurt. She checked, the way you check your pockets. She had told him about Jared. He had not told her about anybody, and there had been somebody the whole time, the same afternoon, in a parking lot. That was fine. It had been her night. She had wanted it to be hers, and it had been; it just had not been his too, and she had not asked it to be. She had only guessed wrong about what was in the room with them." },
    { t: 'p', text: "She ate half the grilled cheese, and put the tray on the belt, and went to her one twenty-five." }
  ],
  next: 'unanimous'
});
