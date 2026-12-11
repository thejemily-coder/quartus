// S5E01 taxi_cab — "5/15." — Sat May 15, 10:40 PM – 12:50 AM EDT. Tapawingo lot, then I-65 south, then Carmel. Wes POV.
// Seam in: the_napkin ends 10:40 PM; napkin and Colin's Sheaffer in his shirt pocket; she left first. The Accord, dome light,
// *Vol. 1.* from the glove box under *5/7.*: m14 s5e01m14_vol1 (write | leave). He reads the napkin through the cloth.
// 10:52 PM CONNOR: *covered. mom thinks its a study thing. dad said hm. sunday.* I-65, Vampire Weekend "Taxi Cab" (Contra, Jan 2010)
// on the iPhone through the tape adapter (title only). The hurt arrives alone, without self-pity: she wants him and is going home to
// another man's summer; both true, forty miles. Lindsay's line as aired (S4E12: "You're the one who's going to do this again."),
// m12 s5e01m12_lindsay (argue | ride | file). The fourth girl, one interior sentence. The postcard, one clause, no conclusion.
// Seam out: the cul-de-sac, one light at the kitchen end (contact_sheet opens at the keypad, 12:52 AM).
// NEVER: a call or text to Caroline; a conclusion about the sealed track; self-pity; the retired two-word line; LCD Soundsystem. Flags: s5e1Vol1, s5e1Lindsay.
PART('taxi_cab', {
  title: "5/15.",
  location: "West Lafayette · Tapawingo Park, the lot; then I-65 south",
  time: 'Sat May 15, 2010 · 10:40 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He got into the Accord and shut the door and turned on the dome light, and then did not turn the key. The lamp over the picnic table was still burning across the grass. There was nobody under it." },
    { t: 'p', text: "*Vol. 1.* was in the glove box, where he had put it that morning for no reason he had given himself. He took it out and opened it on the steering wheel. Black cover, gone soft at the corners. He found the last page with writing on it. There was one line, in his own hand, eight days old." },
    { t: 'p', text: "***5/7.***" },
    { t: 'p', text: "The Sheaffer was in his shirt pocket, beside the napkin. He could feel the clip against his chest." },
    { t: 'choice', id: 's5e01m14_vol1', style: 'action', prompt: "*The page under 5/7.*", options: [
      { tag: 'Write it', text: "Write the date under it.",
        fx: { flag: { s5e1Vol1: 'write' }, log: "Sat May 15, the lot at Tapawingo. I wrote the date under 5/7., with Colin’s pen." },
        blocks: [
          { t: 'p', text: "He uncapped the Sheaffer. It had been in her bag for eight days and she had written a summer with it an hour ago, and it was still warm from his pocket. He wrote under the other one, in the same size, with the same period at the end." },
          { t: 'p', text: "***5/15.***" },
          { t: 'p', text: "Two dates, a week apart, and nothing else on the page. Anybody who opened it would learn nothing. He would never need to be told." }
        ] },
      { tag: 'Leave it', text: "Leave the page as it is.",
        fx: { flag: { s5e1Vol1: 'leave' }, log: "Sat May 15, the lot at Tapawingo. I opened Vol. 1. to 5/7. and left the page as it was." },
        blocks: [
          { t: 'p', text: "He looked at it for a while and did not uncap the pen. *5/7.* had been a night he did not understand until two in the morning. This one he understood. He did not need to write down a day he was going to carry around anyway." }
        ] }
    ] },
    { t: 'p', text: "He shut the book and put it back. He did not take the napkin out. He put two fingers on his pocket and read it through the cotton, the four lines in her small slanted hand, the question mark at the bottom. He knew it already. He read it anyway." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CONNOR', items: [
      { from: 'connor', text: "covered. mom thinks its a study thing. dad said hm. sunday.", time: 'Sat 10:52 PM' }
    ] },
    { t: 'p', text: "He typed *thanks* and sent it, and Connor did not answer, because Connor never answered *thanks.* Then he started the car, and sat a long while longer with it running, and then he drove." },
    { t: 'card', kind: 'time', text: "11:45 PM" },
    { t: 'p', text: "Sixty-five south was empty and straight and black, with the lane lines coming up out of the dark one at a time. He had the iPhone on the seat beside him, wired into the cassette adapter, on shuffle, because he did not want to choose anything. It chose Vampire Weekend. ‘Taxi Cab.’ A harpsichord, or something that thought it was one, and a voice very close to the microphone. He let it play. He did not know what it was about and did not try to find out." },
    { t: 'p', text: "Somewhere south of the river, with the lights of the town gone out of the mirror, it arrived." },
    { t: 'p', text: "It had been waiting for him to be alone. She wanted him. She had said so on a picnic table with her sunglasses off, twice, and once more because he asked. And she was going home tonight up the same road she had come down, to a house near a lake and another man’s summer, and she would be there in the morning, and in June, and she had not said when she would not be. Both of those were true. He had them both at once. Neither one cancelled the other, which was the thing about it he had not expected. He held the two of them for about forty miles, with his hands at ten and two, the way his father had taught him, and did not put either one down." },
    { t: 'p', text: "It hurt. He let it. He did not tell himself a story about it." },
    { t: 'p', text: "Then, the way things come to you on an interstate at night, something Lindsay Arnett had said into the trunk of a Buick on Smith Avenue, eight days ago, with a cap and gown hanging over the back seat. *You’re the one who’s going to do this again.* He had told her congratulations, and he had meant it, and she had laughed at the trunk. He tried her sentence now against what he had said on a bridge at sundown, that he would not sit by himself all summer and call it waiting. It did not fit as well as it had on Smith Avenue. It did not stop fitting altogether, either." },
    { t: 'choice', id: 's5e01m12_lindsay', style: 'action', prompt: "*Lindsay’s line, on I-65.*", options: [
      { tag: 'Argue', text: "Argue with it.",
        fx: { flag: { s5e1Lindsay: 'argue' }, log: "Sat May 15, I-65. I remembered what Lindsay said, that I’d do this again. I argued with it." },
        blocks: [
          { t: 'p', text: "It was not the same, he told the windshield. Last time nobody had known anything. This time the one person it would hurt had heard it first, to his face, on a bridge, and asked him for one thing, and he had promised it. That was not doing it again. That was doing it differently. He was most of the way to Indianapolis before he noticed he was still arguing." }
        ] },
      { tag: 'Let it ride', text: "Let it ride.",
        fx: { flag: { s5e1Lindsay: 'ride' }, log: "Sat May 15, I-65. I remembered what Lindsay said, that I’d do this again. I let it ride." },
        blocks: [
          { t: 'p', text: "She might be right. She had been right about him before, more than once, in a voice with no satisfaction in it. He let her have the sentence and drove under it. It did not have to be settled tonight. Very little did." }
        ] },
      { tag: 'File it', text: "File it.",
        fx: { flag: { s5e1Lindsay: 'file' }, log: "Sat May 15, I-65. I remembered what Lindsay said, that I’d do this again. I filed it." },
        blocks: [
          { t: 'p', text: "He put it away, carefully, in the place where he kept things he would find out about later. August, maybe. It was a fair sentence and he did not want to lose it. He just did not want it on the seat beside him tonight." }
        ] }
    ] },
    { t: 'p', text: "On a bench outside Read, on Wednesday the fifth, he had laughed before he said it, too high and a second too long, and told a kind girl that she was the fourth; he counted again now, on the interstate, out of habit, and then he made himself stop counting." },
    { t: 'p', text: "There was one more thing, and it came and went. A postcard he had handed back picture side up across a library table, with one letter where a name goes, and a sentence from the bridge: *not mine alone to spend.* He did not know what the one had to do with the other. He did not know that it had anything. He let it go by like an exit sign." },
    { t: 'p', text: "465 round the north side. Meridian. The Carmel exits, one after another, all of them his. The song had been over for an hour and the phone had gone on choosing things, and he had not heard any of them." },
    { t: 'p', text: "He came into the cul-de-sac at ten to one with his lights down. Every house on it was dark but one. In his parents’ house one light was burning, at the kitchen end." }
  ],
  next: 'contact_sheet'
});
