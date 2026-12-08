// S4E01 briscoe_desk — "Public Now" — TIER-1 (Dani; Formspring). Group C (Opus, tier-1 care). Thu Mar 11, 4:55 – 5:30 PM; coda 7:18 PM.
// Briscoe Quad, the front desk; the elevator; the lobby. Heat 0.
// The covered Thursday: Dani has the desk. The lobby TV has IU-Northwestern on (Big Ten tournament, first round, Conseco; §9). NO tip
// time on the page; nobody watches closely. Ellen's late birthday box (cookies; Teddy's card in block capitals). "ID."
// daniDec13Slip 'id': he slides the ID from its sleeve and a quarter inch of the pink slip (DEC. 13. — D.C., her own handwriting) shows
// behind it. He does not notice. She looks exactly as long as it takes to read an ID. She slides the box across.
// VERBATIM: "Public now, huh, Carmel?" Cool, not cruel. She saw them yesterday at 5:10 (the_window, every road). Dani's whole E1 is
// this line; dani.anger +0 (DECISIONS: DANI IN E1: ONE COOL LINE; the user's E1 GAPS 1). s4e1m5_dani: allowed ("Good for her.") /
// hi [canon] ("Hi." back to the binder; left to sit) / lunch ("It was Kirkwood." | "It was a bench." | "It was the gates." by s4e1Window;
// "Yesterday. At five. Have a good break."). Her voice: Region, short, "Carmel".
// FORMSPRING #2 (the elevator; Safari, no app; anonymous; lowercase): "does ur gf know about the study group lol". Wes made a page the
// week after Kelsey's (she asked him to: so she could ask him things anonymously); four questions so far. s4e1c6_formspring: plain
// ("she knows. she's met all of them.") / binder [canon] ("she knows everything. she has a binder.") / delete. KL +1 (clamp 25) on plain
// or binder (◆ hidden; no hint). All answers true; no lie. He does not wonder who asked. Seam: on plain/binder, B's 9:40 text appears
// in the_desk_is_born.
// 7:18 PM coda (sheet: "on the elevator TV or his phone"): the lobby TV, on his way out to the house; the final score on the screen and
// not said; Dani at the desk does not look up. Isaiah's 9:02 text is the walk's (long_way_*), not here.
// No Caroline on the page. Flags: s4e1DaniPublic allowed|hi|lunch; s4e1Fs2 plain|binder|delete.
PART('briscoe_desk', {
  title: "Public Now",
  location: "Briscoe Quad · the front desk",
  time: 'Thu Mar 11, 2010 · 5:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was a yellow slip in his mailbox that said he had a parcel at the desk, and Dani was at the desk." },
    { t: 'p', text: "It was not her day. Her days were Tuesdays. But a girl from Briscoe 2 had gone home early for break with a sinus infection and a mother who drove fast, and somebody had to cover Thursday, and Dani Castellano covered things; it was what she did instead of saying she needed the hours." },
    { t: 'p', text: "She was in the crimson hoodie with the cuffs gone soft, hair up in the clip, the red pen behind her ear and the mock-trial binder open flat on the counter, weighted at the corner with the stapler. A cup of ice sat at her elbow, and every so often a piece of it cracked between her back teeth like a small bone." },
    { t: 'p', text: "Above the mailboxes, on the bracket in the corner of the lobby, the television had the game on: IU and Northwestern, the first round of the Big Ten tournament in Indianapolis, the crimson jerseys small and bright on a court the color of a pancake. Nobody in the lobby was really watching. Two guys on the vinyl couch had it on the way you have weather on. It had been a long season." },
    { t: 'p', text: "He put the yellow slip on the counter." },
    { t: 'p', text: "Dani read it as if she suspected it of fraud, and went back into the shelves, and came out with a box." },
    { t: 'p', text: "It was his mother’s box, taped on every seam whether the seam needed it or not, and it said KINCAID across the top in Ellen’s capitals, and under that, in the green felt-tip she kept for packages: *LATE ON PURPOSE. COOKIES. HALF ARE ISAIAH’S.* Tucked under the tape on the side was an envelope with no stamp on it, addressed in a different hand entirely, in block capitals that had been gone over twice: *WES. FROM TEDDY. GAME 8 IS SATURDAY. CALL AFTER.*" },
    { t: 'p', text: "Dani set the box on the counter between them and kept one hand flat on top of it." },
    { t: 'p', text: "“ID.”" },
    { t: 'p', text: "He took his keys out. His student ID lived in a clear plastic sleeve on the ring, where it had lived since September, and he worked it out of the sleeve with his thumb and held it out to her across the box." },
    { t: 'p', text: "Behind it in the sleeve, where it had been folded once and put nine days ago, a quarter inch of pink showed at the corner. It was a corner of a slip from the pad on this counter. There were letters on it, in red pen, and you could see the edge of one, the foot of a D." },
    { t: 'p', text: "He did not notice it. He had stopped noticing it the way you stop noticing your own house key." },
    { t: 'p', text: "Dani took the ID. She looked at it for exactly as long as it takes to read an ID: the name, the photograph from August with his hair too short, the number. Her eyes did not go anywhere else. Then she handed it back and took her hand off the box and slid it across the counter to him, the full length of her arm, so that it stopped at the edge in front of him." },
    { t: 'p', text: "“**Public now, huh, Carmel?**”" },
    { t: 'p', text: "She said it cool. Not mean. Cool, the way she reported weather: as a fact about a front moving through, which you could do what you liked with. She did not raise her eyebrows when she said it. She did not do anything with her face at all. She cracked a piece of ice." },
    { t: 'choice', id: 's4e1m5_dani', style: 'dialogue', prompt: "*Dani, the box between you, the ice cup, the binder. She saw you yesterday.*", options: [
      { tag: 'Allowed', text: "“Yeah. She’s allowed now.”",
        fx: { flag: { s4e1DaniPublic: 'allowed' }, log: "Thu Mar 11. Dani said, Public now. I said Caroline's allowed now." },
        blocks: [
          { t: 'p', text: "“Yeah,” he said. “She’s allowed now.”" },
          { t: 'p', text: "“Good for her.”" },
          { t: 'p', text: "It sounded like she meant it, and he thought she probably did. She looked past him. A girl with a laundry basket had come up behind him with a slip of her own, and Dani turned to her with the whole of her attention, and that was that." }
        ] },
      { tag: 'Hi', text: "“Hi, Dani.”",
        fx: { flag: { s4e1DaniPublic: 'hi' }, log: "Thu Mar 11. Dani said, Public now. I said hi." },
        blocks: [
          { t: 'p', text: "“Hi, Dani.”" },
          { t: 'p', text: "“Hi.”" },
          { t: 'p', text: "She went back to the binder. She uncapped the red pen from behind her ear and found her place in a fact pattern about a landlord and a furnace, and underlined something, hard." },
          { t: 'p', text: "The line stayed where she had put it, on the counter between them, next to the box. She did not pick it up again and she did not take it back." }
        ] },
      { tag: 'It’s lunch', text: "“It’s lunch, Dani.”",
        fx: { flag: { s4e1DaniPublic: 'lunch' }, log: "Thu Mar 11. Dani said, Public now. I said it's just lunch." },
        blocks: [
          { t: 'p', text: "“It’s lunch, Dani.”" },
          { t: 'if', cond: "f.s4e1Window === 'wells'", then: [ { t: 'p', text: "“It was a bench.”" } ] },
          { t: 'if', cond: "f.s4e1Window === 'gates'", then: [ { t: 'p', text: "“It was the gates.”" } ] },
          { t: 'if', cond: "f.s4e1Window !== 'wells' && f.s4e1Window !== 'gates'", then: [ { t: 'p', text: "“It was Kirkwood.”" } ] },
          { t: 'p', text: "She did not look up from the binder to say it. She turned a page." },
          { t: 'p', text: "“Yesterday. At five.” A piece of ice, cracked. “Have a good break.”" }
        ] }
    ] },
    { t: 'p', text: "He took the box." },
    { t: 'p', text: "Behind him on the television somebody in a crimson jersey missed a free throw, and one of the guys on the couch said *come on* without any hope in it, the way you say it to a vending machine." },
    { t: 'card', kind: 'location', text: "The elevator · 5:22 PM" },
    { t: 'p', text: "The elevator was one of the slow ones and it smelled of somebody’s microwave popcorn from the Clinton administration. He balanced the box on the rail and took out his phone." },
    { t: 'p', text: "There was an email from Formspring. *You have a new question!*" },
    { t: 'p', text: "He had a Formspring of his own, separate from hers, because Kelsey had made him one, cross-legged on his bed, so that she could ask him things anonymously and pretend it was not her. It had four questions on it. One was hers (*whats ur favorite thing about ur gf. be honest*). Two were Lincoln’s, about American breakfast, signed *Lincoln*. One was Sully’s and could not be repeated." },
    { t: 'p', text: "He opened it in Safari. It took a long time to load, the little blue bar crawling across the top of the screen." },
    { t: 'beat', text: "*does ur gf know about the study group lol*" },
    { t: 'p', text: "He read it. The elevator stopped at four and opened, and he stepped out and stood in the hall with the box under his arm." },
    { t: 'p', text: "He did not wonder who had asked it. Somebody on a floor somewhere with a laptop and nothing to do the Thursday before break. It was an easy question. Of course she knew. She had founded a table on the strength of it. She had waved Caroline down in the Union herself." },
    { t: 'choice', id: 's4e1c6_formspring', style: 'action', prompt: "*does ur gf know about the study group lol*", options: [
      { tag: 'Plain', text: "“she knows. she’s met all of them.”",
        fx: { flag: { s4e1Fs2: 'plain' }, log: "Thu Mar 11. A second Formspring question. I answered: she knows, she's met all of them." },
        blocks: [
          { t: 'p', text: "He typed it with his thumb and posted it." },
          { t: 'beat', text: "*she knows. she’s met all of them.*" },
          { t: 'p', text: "It was true. He put the phone away." },
          { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] }
        ] },
      { tag: 'Binder', text: "“she knows everything. she has a binder.”",
        fx: { flag: { s4e1Fs2: 'binder' }, log: "Thu Mar 11. A second Formspring question. I answered: she knows everything, she has a binder." },
        blocks: [
          { t: 'p', text: "He typed it with his thumb, grinning a little, and posted it." },
          { t: 'beat', text: "*she knows everything. she has a binder.*" },
          { t: 'p', text: "It was true. She had index cards for a birthday. She would have a binder for anything that mattered. He put the phone away." },
          { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] }
        ] },
      { tag: 'Delete', text: "Delete it.",
        fx: { flag: { s4e1Fs2: 'delete' }, log: "Thu Mar 11. A second Formspring question. I deleted it." },
        blocks: [
          { t: 'p', text: "He pressed delete. The page asked him if he was sure, the way those pages did, as if he might be in shock. He was sure. The question went wherever deleted questions went, and the page went back to four questions, one of them Kelsey’s, two of them Lincoln’s, and one of them Sully’s." },
          { t: 'p', text: "He put the phone away." }
        ] }
    ] },
    { t: 'p', text: "In 4N-12 he put the box on Isaiah’s bed, because half the cookies were Isaiah’s, and opened Teddy’s envelope standing up. It was a birthday card with a dog on it in sunglasses. Inside, under the printed verse, which had been crossed out, it said in the same twice-traced capitals: *19 IS OLD. ALSO HAPPY BIRTHDAY.* Under that, in green felt-tip, smaller: *He insisted on crossing out the poem. — Mom.*" },
    { t: 'p', text: "He stood the card on the desk next to the notebook with nothing written in it yet, and lay on his bed with his shoes on for twenty minutes and did nothing at all, which was the first time he had done that since about August." },
    { t: 'card', kind: 'time', text: "7:18 PM" },
    { t: 'p', text: "He came back down through the lobby at eighteen past seven in a clean shirt, on his way to Jordan Avenue." },
    { t: 'p', text: "The game was over. The television was still on, on its bracket over the mailboxes, showing a graphic with two school names and two numbers on it, and a man at a desk in a suit already explaining it to the people who had watched it. *NORTHWESTERN 73 · INDIANA 58.* The vinyl couch was empty. Somebody had left a Big Red can on the arm of it, standing up, like a small memorial." },
    { t: 'p', text: "That was the season, then. Isaiah would be on a bus home with it before long." },
    { t: 'p', text: "Dani was at the desk with the binder and the ice cup, which had been refilled. She was writing in the margin of the landlord and the furnace with the red pen. She did not look up when he went by, and he did not stop, and the doors let him out into an evening that was warm for March, warm enough that he left his coat open, and he went south toward the house." }
  ],
  next: 'the_desk_is_born'
});
