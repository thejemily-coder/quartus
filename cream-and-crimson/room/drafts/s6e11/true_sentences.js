// S6E11 true_sentences — "True Sentences" — TIER-1 cutaway (Group A). sc 5, target ~600. EXTERIOR ONLY; Wes absent and never told.
// MON Nov 1, 2010, 5:20-5:45 PM. Kappa Rho, the kitchen. DECISIONS S6E11-5: Natalie asks Caroline; ONLY true sentences; Natalie believes it is baseless;
//   a little hope stirs for her own sake. Caroline: no contractions; never the cover ("we are just friends" is NOT said); never unkind about Piper or Natalie.
// Her four sentences are the sheet's (beat 2), and no others on the facts. Kasia is in the doorway for the last line and says nothing.
// Effects: s6NatalieAskedRumor (NOT s6NatalieAsked, S6E02's), s6NatalieBelieves; natalie.spark +1 (< 30); caroline.jealous +1 (< 40).
// NEVER: interior; "Is he a good guy?"; "Huh."; the word from Monday's post.
PART('true_sentences', {
  title: "True Sentences",
  location: "Kappa Rho · the kitchen",
  time: 'Mon Nov 1, 2010 · 5:20 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Kappa Rho kitchen at twenty past five smelled of the chicken that was forty minutes from being dinner. The cook had the radio on low. Somebody had left a bowl of fun-size candy on the counter with a note on it that said *TAKE THESE AWAY FROM ME.*" },
    { t: 'p', text: "Caroline Whitlock stood at the counter with her coat already on. It was the camel one, buttoned. Her BlackBerry lay face up beside the cutting board, and her keys lay beside the BlackBerry. She was slicing an apple into eighths. She had eaten one of them." },
    { t: 'p', text: "Natalie Weller came in for a yogurt. She had her pen on its string around her neck and her pink BlackBerry in her hand. She got the yogurt out and found a spoon, and then she did not leave. She stood with the refrigerator door open against her hip." },
    { t: 'p', text: "“Okay, so,” Natalie said. “Can I ask you a thing, and you can tell me it’s not my business.”" },
    { t: 'p', text: "“You may ask.”" },
    { t: 'p', text: "“Is any of it true? The Collins thing. The whole…” She moved the spoon in a circle, to stand for the row. Her face had gone a little pink. “I wasn’t going to ask. I’d just rather know than not. And then today a guy walked up the entire street.”" },
    { t: 'set', fx: { flag: { s6NatalieAskedRumor: true } } },
    { t: 'p', text: "Caroline cut the next slice before she answered. Her voice was dry and unhurried." },
    { t: 'p', text: "“I was at the Union with Wes on a Friday. We had a coffee. One coffee.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“His girlfriend is Piper Stroud. It has been on Facebook for two weeks.”" },
    { t: 'p', text: "“Right. I saw that.”" },
    { t: 'p', text: "“I am not his girlfriend. One cannot be unfaithful to a person one is not going out with; the row has not worked out the grammar.” She set a slice down on the board. “A girl in Collins saw a cup and drew a conclusion. I do not blame her for the cup.”" },
    { t: 'p', text: "Natalie let out a breath. It was nearly a laugh. She shut the refrigerator." },
    { t: 'p', text: "“So it’s just, like, trash.”" },
    { t: 'p', text: "“It is a hashtag.”" },
    { t: 'p', text: "“That’s what I *said.* I said that to Meghan.” She peeled the foil off the yogurt and licked it, and looked at the foil. “He walked up the *whole street,* though.”" },
    { t: 'p', text: "“It was a stupid thing to do.”" },
    { t: 'p', text: "“Oh, totally. So stupid.”" },
    { t: 'set', fx: { flag: { s6NatalieBelieves: true } } },
    { t: 'p', text: "Natalie had opened the refrigerator again, for no reason that the refrigerator could have supplied. She was smiling into it. It was a small smile. She seemed to think that the door was hiding it." },
    { t: 'p', text: "The knife stopped." },
    { t: 'p', text: "Caroline looked at the side of Natalie’s face for a moment. Then she looked down at the board. She laid the knife beside it. There were two halves of the apple still uncut, and she set them together, and turned them so that the cut faces met and the edges were square." },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'if', cond: "(s['natalie.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'natalie.spark': 1 } } } ] },
    { t: 'p', text: "She said nothing about it." },
    { t: 'p', text: "Natalie shut the refrigerator for the second time and went as far as the door to the back stairs. She turned around there, with the spoon in the yogurt." },
    { t: 'p', text: "“Piper Stroud. The radio one.” She said it lightly. “Is that, like, serious?”" },
    { t: 'p', text: "“You would have to ask him,” Caroline said." },
    { t: 'p', text: "“Okay. Yeah. Maybe I will.” Natalie nodded several times, as people do who have been handed something. She went up the back stairs two at a time, and the pen swung on its string." },
    { t: 'p', text: "Kasia Kowalczyk was in the other doorway, the one from the hall. She had her portfolio under her arm and her jacket half on. Nobody could have said how long she had been there. She looked at the two halves of the apple, squared on the board, and then at Caroline. She did not say anything at all." },
    { t: 'p', text: "Caroline picked up her keys." },
    { t: 'p', text: "The clock on the stove said 5:45. The slice she had eaten was the only one that anybody was going to eat." }
  ],
  next: 'rather'
});
