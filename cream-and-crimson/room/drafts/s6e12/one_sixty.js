// S6E12 one_sixty — "One Sixty" — TIER-1 (Group A). sc 19, target ~1,500 on the canon path. ENDS THE EPISODE.
// SUN Nov 7, 2010, 10:02-10:44 PM. Lambda Nu, third floor front. CALL #160 (his; eleven minutes).
// DECISIONS S6E12-11 (he CALLS instead of texting; he was careless too; he chose to date Piper; he is done dating other people; "I thought I could do
//   it without hurting people. I clearly can't." VERBATIM on every option), -11a (he means DATING; nothing here defines it or promises more),
//   -11b / -B7 (a long silence; she neither argues it nor praises it; "I had not let myself want that."; then "Wear a collar tomorrow.").
// Caroline EXTERIOR ONLY (a voice on a telephone), NO CONTRACTIONS. No "I love you"; no "Not yet."; no promise from her; she does not say "good"
//   or anything that endorses or condemns the cover. One word from the Classic is not used anywhere on this call. No reply to Hannah. No second
//   call; no text after.
// Hannah's two texts are the bible's, EXACT. c14 s6e12c14_call (list | plain | slow) -> s6CallBlame.
// Effects: s6HannahHeard; hannah.bond +1 (< 35); s6Call160, calls.count +1 (-> 160); s6DoneDating; s6BlameTaken; s6NotLetMyselfWant;
//   wes.cover -1 (> -10); wes.belief +1 (< 10). End cards: END OF EPISODE TWELVE. / Next: “Iced.” The `end` summary is the assembler's (placeholder).
PART('one_sixty', {
  title: "One Sixty",
  location: "Lambda Nu · third floor front",
  time: 'Sun Nov 7, 2010 · 10:02 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "heard. you okay. dont answer if no.", time: 'Sun 10:02 PM' },
      { from: 'hannah', text: "carmel.", time: 'Sun 10:02 PM' }
    ] },
    { t: 'p', text: "He read it. He did not answer it. She had told him what not answering would mean, and she would read it correctly, as she read a chart." },
    { t: 'set', fx: { flag: { s6HannahHeard: true } } },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'p', text: "He went back to the other thread. It had one new line in it, three hours old." },
    { t: 'p', text: "***That was careless of me.***" },
    { t: 'p', text: "He had tried to answer it at seven and had deleted two beginnings. He had not tried since. The box under it was the wrong size. What he had would not go into a box of any size, and he had known that for certain since Reid hung up." },
    { t: 'p', text: "A text could be read at a dinner table and put face down. It could be answered with one word, or with *Noted.* He did not want this one put face down. He had decided a thing, and it was the first thing in a long time that he had decided all the way to the bottom, and he wanted her to hear him say it and to hear whatever she did next. If she was going to be silent, he wanted the silence too." },
    { t: 'p', text: "At twenty past ten he sat down on the floor, with his back against the bed frame, and called her." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Sun 10:20 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s6Call160: true } } },
    { t: 'p', text: "It rang three times. It was the hundred and sixtieth call. He did not often call her at this hour without a text first, and she would know that before she picked up." },
    { t: 'p', text: "She picked up. He heard a hallway, with a hair dryer going somewhere in it and two girls laughing." },
    { t: 'p', text: "“One moment,” Caroline said. Her steps went along a floor. A door closed, and the hair dryer was gone. It was quiet on her end, and close. “Yes.”" },
    { t: 'p', text: "It was the *yes* of a person who had sent a text at eight minutes to seven, and had been given nothing back for three and a half hours, and did not intend to mention it." },
    { t: 'p', text: "“Your text was wrong,” Wes said. “I’m not answering it there. It doesn’t fit there.”" },
    { t: 'p', text: "“Then tell me here.”" },
    { t: 'choice', id: 's6e12c14_call', style: 'dialogue', prompt: "You have three things. You decided them an hour ago, after Reid. She is waiting.", options: [
      { tag: 'The list', text: "“One. I was careless too. Two. I’m the one who decided to date her. Three. I’m done dating other people.”",
        fx: { flag: { s6CallBlame: 'list' }, log: "Sun Nov 7, call #160. I gave it to her as a list: I was careless too, I chose to date Piper, and I'm done dating other people." },
        blocks: [
          { t: 'p', text: "“One,” he said. “It wasn’t careless of you. I was careless too. There were two of us in that room.”" },
          { t: 'p', text: "She said nothing. He could hear that she was there." },
          { t: 'p', text: "“Two. I’m the one who decided to date her. Nobody made me. You never asked me to. You never once told me it was a good idea. That part’s all mine.” He had his eyes on the paper plate on the door. “Three. I’m done dating other people. I decided it tonight.”" },
          { t: 'p', text: "It was the voice with the list in it. She had heard it one time before, in her car, when he was angry. He was not angry. It was the only voice that he had which could carry three things that heavy in a row and not drop one." }
        ] },
      { tag: 'Plain', text: "“It wasn’t you. I was careless too, and I’m the one who chose to date Piper. I’m done. I’m done dating other people.”",
        fx: { flag: { s6CallBlame: 'plain' }, log: "Sun Nov 7, call #160. I said it plainly: it wasn't her, I was careless too, I chose to date Piper, and I'm done dating other people." },
        blocks: [
          { t: 'p', text: "“It wasn’t you,” he said. “It wasn’t careless of you. I was careless too. And I’m the one who chose to date Piper.”" },
          { t: 'p', text: "She said nothing. He could hear that she was there." },
          { t: 'p', text: "“Nobody made me do that. You never asked me to. You never once told me it was a good idea. That part’s all mine.” He breathed. “I’m done. I’m done dating other people. I decided it tonight.”" },
          { t: 'p', text: "It had come out in one piece and without any shape to it. He had not dressed it at all. He found that he did not want it back to fix." }
        ] },
      { tag: 'Slow', text: "Say the first two. Take as long as the third one takes.",
        fx: { flag: { s6CallBlame: 'slow' }, log: "Sun Nov 7, call #160. I told her I was careless too and that I chose to date Piper. The third thing took me a while, and she waited for it." },
        blocks: [
          { t: 'p', text: "“It wasn’t careless of you,” he said. “I was careless too. That’s the first thing.”" },
          { t: 'p', text: "“Go on.”" },
          { t: 'p', text: "“I’m the one who chose to date Piper. Nobody made me. You never asked me to. You never once told me it was a good idea. That part’s all mine.”" },
          { t: 'p', text: "Then he could not get to the next one. He had it. It was sitting right behind his teeth, and it would not come. He looked at the paper plate on the door. The second hand on the Hamilton went all the way around." },
          { t: 'p', text: "She did not prompt him. She did not say his name. She waited, and he could hear her breathing, evenly, as a person breathes who has decided to wait as long as it takes." },
          { t: 'p', text: "“I’m done dating other people,” he said. “I decided it tonight.”" }
        ] }
    ] },
    { t: 'p', text: "“I thought I could do it without hurting people,” Wes said. “I clearly can’t.”" },
    { t: 'p', text: "The line was silent." },
    { t: 'p', text: "“I liked her. You know I did. I liked her and I did it anyway, and this morning she walked out of here carrying something for me that she never signed up to carry. She’s going to carry it right, too. That’s the part I can’t get around.”" },
    { t: 'p', text: "“I said something to Reid an hour ago that was true and wasn’t. I was good at it.” He pressed the back of his head against the bed frame. “I don’t want to be good at it.”" },
    { t: 'set', fx: { flag: { s6DoneDating: true, s6BlameTaken: true } } },
    { t: 'if', cond: "(s['wes.cover'] || 0) > -10", then: [ { t: 'set', fx: { stat: { 'wes.cover': -1 } } } ] },
    { t: 'if', cond: "(s['wes.belief'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.belief': 1 } } } ] },
    { t: 'p', text: "That was all he had. He stopped talking." },
    { t: 'p', text: "She did not say anything." },
    { t: 'p', text: "He waited for the correction. She always had one. She would tell him that a text was not a contract, or that he was being dramatic at an hour when she had not the patience for it. Or she would tell him that the word in the text had been hers and that she would thank him not to take it from her. He had answers ready for all three." },
    { t: 'p', text: "None of them came. The silence went on. He heard the radiator under his window knock twice and settle. He heard a car go down Jordan with its windows up and the bass on. He heard nothing from her at all, not a chair, not the BlackBerry shifting against her ear. It went on for so long that he took the phone away from his ear and looked at it, to see whether he had lost her. He had not. The screen said ***CORRECTIONS DESK*** and under that ***4:12***, and then ***4:13***. He put it back against his ear. She was breathing. It was not even now." },
    { t: 'p', text: "When she spoke he did not at first know the voice. It was hers. But the Desk had gone out of it. It was lower than she let it go, and slower, and there was no edge on it anywhere. He had heard it only a few times in fourteen months, and never on a telephone." },
    { t: 'p', text: "“I had not let myself want that,” Caroline said." },
    { t: 'set', fx: { flag: { s6NotLetMyselfWant: true } } },
    { t: 'p', text: "He shut his eyes." },
    { t: 'p', text: "She had not told him whose doing it was. She had not told him that he was right, or kind, or that it was about time. She had not said one word about what he had decided. She had told him what it had found when it got to her, and she had said it with nothing in front of it." },
    { t: 'p', text: "He did not ask her what *that* covered. He knew what he had said to her, word for word, and he knew its size. So did she. She had not asked him to make it larger, and she had not held it up to the light. She had only told him that she had been keeping herself from wanting it. For how long, he could not guess." },
    { t: 'p', text: "There was silence again. Then she spoke more quietly still." },
    { t: 'p', text: "“Do not say it a second time tonight. I should like to have heard it once and keep it.”" },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "It was his own *okay,* the plain one. He did not say it again. He did not explain it, either, and she did not ask him to." },
    { t: 'p', text: "They stayed on the line. Neither of them spoke. Downstairs somebody ran the kitchen tap and shut it off. On her end a door opened far away and closed. He watched the Hamilton, which was right again. The second hand went from the twelve around to the ten. In those fifty seconds he could hear her breathing, and she could certainly hear him. He did not think about anything. It was the first time since eleven that morning that there had been nothing he was required to say to anyone, and he was spending it on a telephone with her, saying nothing. He would not have traded it for sleep." },
    { t: 'p', text: "Then she drew a breath that had some purpose in it. When her voice came it had found most of its usual height." },
    { t: 'p', text: "“And Wes.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Wear a collar tomorrow.”" },
    { t: 'p', text: "He breathed out through his nose. It was very nearly a laugh. The same sound came back to him down the line, small and unsteady." },
    { t: 'p', text: "“Good night,” Caroline said." },
    { t: 'p', text: "“Night, Caroline.”" },
    { t: 'p', text: "She hung up first. The screen said eleven minutes. For perhaps four of them somebody had been talking." },
    { t: 'p', text: "He sat on the floor with the phone in his hand. From there the room was mostly its edges. The print over the desk, with the boots on the step and nobody in them. The half of a paper plate on the door. A paper cup of coffee on the clean place on the desk, which had been cold since noon and which he had not thrown out. The Hamilton on his wrist, set right." },
    { t: 'p', text: "Hannah’s two lines were still unanswered. So was the one from the dinner table, in a way, and in another way it had been answered as well as he knew how. There was nothing to send anyone. He got up and turned the light off." },
    { t: 'card', kind: 'act', text: "END OF EPISODE TWELVE." },
    { t: 'card', kind: 'act', text: "Next: “Iced.”" },
    { t: 'end', summary: "A minivan and two cameras. A darkroom with a sink the size of a car. Three kinds of fries, a held door, one line said ten feet from the person meant to hear it, and a hot chocolate with a name on it. The best night, called as such. A typed list, a question asked to a ceiling, and a decision made in September. Two tents on one lot and a man being very mild. A horse that lost by a head. A law amended, a stool for two, and an hour that did not count. Two coffees on a Sunday, a shirt, and a track closed. A parked Saab. A fork set down. A friendly story, a call from the road, and a call instead of a text." }
  ]
});
