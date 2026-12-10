// S4E10 usual_hour — "Brief" — TIER-1 (Wes/Caroline). CALL #84. Jordan Avenue, walking; the corner of Third. Sun Apr 25, 1:14–1:16 AM.
// SHE CALLS at the usual hour; SHORT, PLEASANT, ASKS NOTHING (Q6); no silence anywhere in it; one minute fifty. He looks at the name
// for one full ring (never before) and answers on the second. "You wrote a good plan." m13 s4e10m13_call (short | one thing: the boy
// in the infield, without Hannah's name; she receives it pleasantly and asks nothing). "Good night, Kincaid." (the public one.)
// He hears the difference and does not name it; does not call back; does not tell her about the kiss.
// NEVER: silence; coldness; a jab; "Wes"; a question from her of any kind; him naming it; the kiss told; "Noted."; an Item; a box score.
// Flags: shortCall, s4e10Call. Stats: calls.count +1 (-> 84).
PART('usual_hour', {
  title: "Brief",
  location: "Jordan Avenue · the corner of Third",
  time: 'Sun Apr 25, 2010 · 1:14 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was two blocks from Read when it rang." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 1:14 AM' }
    ] },
    { t: 'p', text: "It was 1:14, the usual hour. He stopped on the wet sidewalk and looked at the name. He let it ring once all the way through while he looked. He had never done that. He had picked up eighty-three of these, and most of them before the first ring was finished. He answered on the second." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { shortCall: true } } },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Kincaid. The desk is open, briefly.” Her voice was pleasant and awake. He could hear a room round it, not a stairwell. “It wished to say that Lambda Nu finished a bicycle race today, and that nobody was arrested at your house tonight. Both seemed worth marking.”" },
    { t: 'p', text: "“Thanks.”" },
    { t: 'p', text: "“You wrote a good plan. I sat in it for an hour this evening. There was water where one could find it, and a sober person who knew who was in the yard. I don’t think most of your guests knew that anything had been arranged, and that is the compliment.”" },
    { t: 'p', text: "She meant it. It was the kindest thing she was going to say on this call, and it was about a binder." },
    { t: 'choice', id: 's4e10m13_call', style: 'dialogue', prompt: "*She has not asked him anything.*", options: [
      { tag: 'Brief', text: "Keep it as short as hers.",
        fx: { flag: { s4e10Call: 'short' }, log: "Sun Apr 25, 1:14 AM. She rang at the usual hour. It was short. I kept my end as short as hers." },
        blocks: [
          { t: 'p', text: "“It was a good day,” he said." },
          { t: 'p', text: "“It was.”" },
          { t: 'p', text: "She said it warmly enough. She did not ask which part." }
        ] },
      { tag: 'Offer', text: "Offer one thing about the day.",
        fx: { flag: { s4e10Call: 'offered' }, log: "Sun Apr 25, 1:14 AM. She rang at the usual hour. It was short. I told her about the kid in the infield. She was glad, and asked nothing." },
        blocks: [
          { t: 'p', text: "“There was a kid in the infield,” he said. “After I left you guys. During the delay. He was passed out in the mud, by himself, breathing wrong. Somebody had already called it in, and she was staying with him. I held his head till the medics came. Both hands. They took him out breathing.”" },
          { t: 'p', text: "“I’m glad you were there.”" },
          { t: 'p', text: "It was pleasant. It was sincere, as far as it went. Nothing came after it. She did not ask who had called it in. She did not ask how old he was, or whose letters he had on, or what the officer wrote down. This was the subject of the piece she was writing. On Thursday she would have asked him nine things and written down the answers." }
        ] }
    ] },
    { t: 'p', text: "She asked nothing. She did not ask who had walked whom to which door. She did not ask whether Ruth Ann had come up yet. She did not ask how he was, or what he had eaten. There was no silence in it anywhere for him to put a foot in. She filled every second, lightly. She told him the Cutters had now done a thing four times, and that a townie at the Zeta party had told the room so. She said the rain had done for her shoes. Then she said:" },
    { t: 'p', text: "“It’s late, and I am quite tired. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "The line closed. He looked at the screen. One minute fifty." },
    { t: 'p', text: "He stood on the corner of Third with the phone in his hand. There had been no Item. There had been no box score. She had not said his first name. The “Kincaid” was the one from the bench. In eighty-three calls the desk had telephoned to correct him, to be read to, to be told what he had eaten, and to say nothing at all for an hour. It had never before rung up to say nothing in under two minutes." },
    { t: 'p', text: "He knew what he was hearing. He did not put a word to it." },
    { t: 'p', text: "His mouth still tasted of honey. The screen went dark. He did not call back. He did not tell her. It was a minute old, and it was not his to carry to her door before the person it belonged to had got up the stairs." },
    { t: 'p', text: "He put the phone in his pocket and walked on." }
  ],
  next: 'good'
});
