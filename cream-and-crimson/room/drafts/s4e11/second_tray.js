// S4E11 second_tray — "Eat, Kincaid" — TIER-1 (Wes/Caroline). The Commons, the table under the clock. Thu Apr 29, 12:15–1:20 PM. Heat 2.
// She is first, with his tray. His face does the thing; she is looking at the salt. HE NOTICES (Q9), by accumulation: the salt and pepper
// squared twice; two sentences ended a clause early; the salad turned over and not reduced; the approving smile arriving as fast as
// Sunday's word; four days without the word "roommate." HE SAYS NOTHING (interior names Dani's problem: what is he supposed to do while
// she is with Reid). c9 s4e11c9_tray (piece | stayed | almost): three ways of not asking. SHE READS HIM on all: the eyes a second longer;
// the hand flat on the table beside his tray, touching nothing; "Eat, Kincaid. You have not been." 1:15: "The desk will telephone. At its hour."
// NEVER: "Is something wrong?"; "Nothing is wrong, Kincaid."; Wednesday night referred to; a touch; "Wes"; a jealous line; an explanation;
// an apology; Reid named aloud; the phrase; a resolution. Flags: saidNothingLunch, sheReadHim, eatKincaid, s4e11Tray. Stats: none.
PART('second_tray', {
  title: "Eat, Kincaid",
  location: "The Commons · the table under the clock",
  time: 'Thu Apr 29, 2010 · 12:15 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "She was first. She was always first. His tray was squared across from hers with the fork laid over it: the grilled cheese, the fries, the Cherry Coke with the straw still in its paper. All of it was correct." },
    { t: 'p', text: "He felt his face do it, coming through the doors. It had done it all year, at the first sight of her, before he could arrange anything. Ten days ago she had told him in the dark that she had been counting the times. She had said she would be disappointed if it stopped. It had not stopped. It went across forty yards of cafeteria toward the table under the clock, and there was nobody at the other end to take delivery." },
    { t: 'p', text: "She was looking at the salt." },
    { t: 'p', text: "“Kincaid.” She looked up when he was already sitting, and the smile was there. “The desk filed at ten past midnight. Six hundred and forty words. Gretchen Pohl has had them for twelve hours and has not telephoned, which I am told means that she is reading or that she is dead.”" },
    { t: 'p', text: "“She’s reading.”" },
    { t: 'p', text: "“One hopes.”" },
    { t: 'p', text: "She looked the way she always looked. Anybody at the next table would have said so. The cardigan was buttoned right and the pearls were on, and her hair had been done by someone with time. To him she looked like someone who had been awake at one o’clock in the morning, and then at two." },
    { t: 'p', text: "He unwrapped the straw. He started on the fries, because a person who was eating was not required to speak, and he watched her without seeming to. He had learned how in a library in September." },
    { t: 'p', text: "The salt and the pepper stood side by side at the edge of the table, in a line with it, like two men waiting for an elevator. He took the salt and used it and set it down by his tray. She went on with what she was saying, which was about a statistics final. Her hand went out, and the salt was back beside the pepper, squared to the edge. He did not think she knew she had done it." },
    { t: 'p', text: "She started a sentence in the desk’s voice. “The desk observes that this dining hall has now played one song for eleven days, and that the song—” It stopped there, a clause early. She picked up her tea. A minute later she began another one about the comics page, and that one ended early too. It was like hearing somebody go down a familiar stair and stop at the landing." },
    { t: 'p', text: "She had not eaten. The salad had been turned over thoroughly with a fork and there was exactly as much of it as there had been." },
    { t: 'p', text: "“My mother called,” he said. “She says Ruth Ann’s keeping the pie plate. It’s been decided. Ruth Ann’s going to write and turn it down, and my mother’s not going to read the letter.”" },
    { t: 'p', text: "The approving smile came. It was the right smile and it was a kind one, and it arrived on top of the end of his sentence. It came exactly as fast as a word had come on Sunday night." },
    { t: 'p', text: "“How sensible of your mother,” Caroline said. “It will be a very good letter.”" },
    { t: 'p', text: "*She* will write, she had not said. She had not said a name. He went back over four days of lunches and telephone calls, and found that in none of them had she said the word “roommate.” She used to say it ten times a week. *My roommate has voted lattice. My roommate has asked whether a spec piece is paid.* It had gone out of her talk like a word struck from a style book." },
    { t: 'p', text: "He put the sandwich down." },
    { t: 'p', text: "She was upset. It was this that had upset her, and she was not going to say how. He was as sure of it as he had ever been of anything about her. He could not have told anyone how he knew. If he had tried, he would have had to say: she moved the salt. It sat under his breastbone like a swallowed stone. He had been happy at half past midnight, very simply happy, and he was the reason for both things." },
    { t: 'p', text: "So ask her, a reasonable person would have said." },
    { t: 'p', text: "He could not, and he knew exactly why. He was back where Dani had put him in December, at the first problem, the one nobody had ever answered for him. *What was he supposed to do while she was with Reid?* Sit at this table until he was thirty? He had not chased anybody. A girl had told him she had decided. That girl knew whose name it was, and had said the name back to him, and nobody had been lied to for the first time since October." },
    { t: 'p', text: "If he asked Caroline what was wrong, there were two things she could say. One was *nothing,* and he would have made her say it. The other was the truth. The truth was her asking him to stop, from a chair she would get up from in an hour to go and ride in another man’s car. Ten days ago on a dark path she had begged him not to think that of her. *I am not keeping you.* She would have to turn into the thing she had begged him not to see. He would not do that to her for the sake of his own stomach." },
    { t: 'p', text: "So there was no question he could ask. There was only the clock over their heads and what to do under it." },
    { t: 'choice', id: 's4e11c9_tray', style: 'action', prompt: "*He sees it. He is not going to ask.*", options: [
      { tag: 'Her work', text: "Ask about her eight hundred words.",
        fx: { flag: { s4e11Tray: 'piece', saidNothingLunch: true }, log: "Thu Apr 29, lunch. She was upset and would not say so. I did not ask. I asked about her piece instead." },
        blocks: [
          { t: 'p', text: "“Six hundred and forty,” he said. “It was eight hundred on Thursday.”" },
          { t: 'p', text: "Her chin came up a quarter inch. “It was eight hundred on Thursday because on Thursday I had not seen the form. The form does most of the work. One describes it and gets out of its way.” She turned her cup by the handle. “Pohl will cut it to six hundred and tell me she has improved it. She will have. I am preparing to be gracious and I am not far along.”" },
          { t: 'p', text: "“What’s the lede?”" },
          { t: 'p', text: "“You will read it in the newspaper like a citizen.”" },
          { t: 'p', text: "For ninety seconds she was nearly herself. He counted them. Then she looked at the salt again, and it was over, and he had not asked her anything." }
        ] },
      { tag: 'Stay', text: "Stay the whole hour. Miss the start of the 1:25.",
        fx: { flag: { s4e11Tray: 'stayed', saidNothingLunch: true }, log: "Thu Apr 29, lunch. She was upset and would not say so. I did not ask. I stayed the whole hour and was late to class." },
        blocks: [
          { t: 'p', text: "His 1:25 was on the other side of campus. On a Thursday he picked up his tray at five to one. Five to one came. He did not pick up his tray. He let her tell him about the statistics final. One o’clock came, and five past." },
          { t: 'p', text: "At ten past one she looked up at the clock over their heads. Then she looked at him. He ate a cold fry and did not explain. It was the only thing he had that he could put on the table, and he put it there. It was twenty minutes of a lecture, and he had not asked her anything." }
        ] },
      { tag: 'Almost', text: "“Are you—” Land it on the salad.",
        fx: { flag: { s4e11Tray: 'almost', saidNothingLunch: true }, log: "Thu Apr 29, lunch. She was upset and would not say so. I got two words out and asked about her salad instead." },
        blocks: [
          { t: 'p', text: "“Are you—” he said." },
          { t: 'p', text: "Her eyes came up. They were entirely steady, and they were not asking him to finish it." },
          { t: 'p', text: "“—going to eat that.”" },
          { t: 'p', text: "“I had not decided.” She turned the bowl a few degrees toward him. “The desk is open to bids on the cucumber.”" },
          { t: 'p', text: "He took a slice of cucumber he did not want and ate it. He had got two words out and had brought them down on a salad. He had not asked her anything." }
        ] }
    ] },
    { t: 'set', fx: { flag: { sheReadHim: true, eatKincaid: true } } },
    { t: 'p', text: "She had seen it." },
    { t: 'p', text: "He knew the moment that she did. She had watched him go round the question and set it down somewhere else, and she knew what the question was. She saw that he had counted the salt and the early sentences and the missing word. She saw what it was costing him to sit there, and that he was not going to say so. He had always been able to read her a little. He kept forgetting that she had been reading him for longer, and wrote it down." },
    { t: 'p', text: "For a moment the composed face was not the whole of her face. Her eyes came up from the salt to his and stayed there. They stayed a second longer than this week allowed. He looked for reproach in them and there was none. He did not have a word for what there was." },
    { t: 'p', text: "Her hand came out and rested flat on the table beside his tray. It did not touch the tray. It did not touch him. It lay there on the laminate with the fingers together, an inch from his plate. Then she took it back and put it in her lap." },
    { t: 'p', text: "“Eat, Kincaid. You have not been.”" },
    { t: 'p', text: "She had said it to him every night of the worst week of his spring, into a telephone, when there had been nothing else she could do from across a street. It was the only thing she had that she was allowed to hand him over this table. She handed it to him." },
    { t: 'p', text: "He ate. He ate the cold sandwich and the cold fries and all of it. She watched him do it with her hands in her lap, as you watch somebody take a pill. Her own fork stayed where it was." },
    { t: 'p', text: "Neither of them said anything true for what was left of the hour. She told him the comics page had lost a strip and gained a worse one. He told her Sully was at seventy-six. It was the closest they had been since Saturday afternoon, under a grandstand, in the rain." },
    { t: 'card', kind: 'time', text: "1:15 PM" },
    { t: 'p', text: "She stood and put the BlackBerry in her bag." },
    { t: 'p', text: "“The desk will telephone. At its hour.”" },
    { t: 'p', text: "Its hour. On Wednesday it had come at twenty to ten, early. She was putting it back where it lived. He nodded." },
    { t: 'p', text: "She took both trays, his stacked on hers. She carried them across the room to the belt with her back straight, and went out through the doors into the sun, and did not look round. She never did." },
    { t: 'if', cond: "f.s4e11Tray === 'stayed'", then: [
      { t: 'p', text: "He got to the lecture at twenty to two and took a seat on the aisle. He could not have said afterward what it had been about." }
    ], else: [
      { t: 'p', text: "He sat on a minute at the empty table. Then he ran for the 1:25, and made it, and could not have said afterward what it had been about." }
    ] }
  ],
  next: 'legal_pad'
});
