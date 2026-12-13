// S5E06 before — "Before" — cap 1,000. GROUP F. Sat Aug 7, 2010, ~7:05 – 7:19 PM CDT. A beer tent's back fence, eighty yards from the fountain.
// SEAM (A's untagged): opens on the ringing phone (untagged ends on the rise: she has just sat down, shoes in her lap, "his telephone began to ring."). Hands back to the_hill after FOURTEEN minutes (the_hill: "Fourteen minutes"; "He's all right. Kasia's got him.").
// REAL FLAG: sullyPlan (S4E12 m12; canon 'before': "Call me before. Not after."). One if-block, every S4E12 option written.
// E5 READ (P14; REAL = unbearable, "unbearable confirmed" at his 150): s5e5Sully: Sully's first sentence. One if-block, all three options written.
// c7 s5e06c7_before (where | count | talk) -> s5e6Sully. In ALL: "Ten minutes." / "Go. I shall hold the hill."; sully.bond +1 (any; guarded 30).
//   'count': Sully declines to say it yet, so that "A hundred seventy-six." can come unprompted (b4) in every branch.
// Sully's day 176. Opioids are his history; any drink is the risk: he has a lemonade and no cup; NO slip; NO speech.
// Kasia appears with two lemonades (Wes texted her on the walk) and takes him south for Green Day ("a man in eyeliner"); she knows only
//   that he needed walking (§4.6). Wes is back on the hill in fourteen minutes.
// Flags: s5e6Sully; s5SullyCall true.
PART('before', {
  title: "Before",
  location: "Chicago · Grant Park, behind a beer tent",
  time: 'Sat Aug 7, 2010 · 7:05 PM CDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'SULLY', items: [
      { from: 'SULLY', text: "SULLY · incoming call", time: 'Sat 7:05 PM' }
    ] },
    { t: 'p', text: "Sully did not ring. Sully texted a number at a quarter past five in the morning and that was the arrangement, and in ninety days of it he had rung exactly when he said he would, which was never. Wes had the phone at his ear before the second ring." },
    // E5 READ (P14): s5e5Sully. Sully's first sentence. Canon = unbearable. number | unbearable | call.
    { t: 'if', cond: "f.s5e5Sully === 'unbearable'", then: [
      { t: 'p', text: "“I’m not being unbearable,” said Sully. There was a crowd behind him, and a generator. He had been confirmed as unbearable once, in writing, at five in the morning, on his hundred and fiftieth day, and he had worn it since like a medal. He was not wearing it now. “I’m being a hundred and seventy-six at a rock show.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Sully === 'call'", then: [
        { t: 'p', text: "“You called me on a text day,” said Sully. There was a crowd behind him, and a generator. “I’m calling you on a bad one. That’s the trade.”" }
      ], else: [
        { t: 'p', text: "“It’s not a number call, Carmel,” said Sully. There was a crowd behind him, and a generator." }
      ] }
    ] },
    // REAL (S4E12 m12): sullyPlan. before (canon) | every | five.
    { t: 'if', cond: "f.sullyPlan === 'before'", then: [
      { t: 'p', text: "“This is the before one. You said before. I’m calling before.”" }
    ], else: [
      { t: 'if', cond: "f.sullyPlan === 'every'", then: [
        { t: 'p', text: "“I said I’d call when it’s a bad one. I said you’d know by the sound. This is the sound. Nothing’s happened. I’m calling before it does.”" }
      ], else: [
        { t: 'p', text: "“You said you’d answer. You always answer. Nothing’s happened. I’m calling before it does.”" }
      ] }
    ] },
    { t: 'p', text: "Wes was already on his feet. Caroline looked up at him from the grass with her shoes in her lap, and at the phone, and at his face, and did not say anything at all." },
    { t: 'choice', id: 's5e06c7_before', style: 'dialogue', prompt: "Sully, eighty yards away. The before-call.", options: [
      { tag: 'Where', text: "“Where are you standing. I’m walking.”",
        fx: { flag: { s5e6Sully: 'where' }, log: "Sat Aug 7, 7 PM. Sully rang before. I asked where he was standing and walked." },
        blocks: [
          { t: 'p', text: "“Where are you standing. I’m walking.”" },
          { t: 'p', text: "“Beer tent. The one by the fountain, the big one. Back of it, where the line bends.” A breath. “I’ve been standing here nine minutes. I didn’t get in it. I want that on the record. I just didn’t leave.”" }
        ] },
      { tag: 'Count', text: "“Say the number.”",
        fx: { flag: { s5e6Sully: 'count' }, log: "Sat Aug 7, 7 PM. Sully rang before. I asked him to say the number." },
        blocks: [
          { t: 'p', text: "“Say the number.”" },
          { t: 'p', text: "“Not yet.” It came straight back. “I’ll say it when you’re standing here. I’m at the beer tent. The big one by the fountain, round the back, where the line bends. Nine minutes. I didn’t get in it. I just didn’t leave.”" }
        ] },
      { tag: 'Talk', text: "“Don’t hang up. Talk till you can see me.”",
        fx: { flag: { s5e6Sully: 'talk' }, log: "Sat Aug 7, 7 PM. Sully rang before. I told him to keep talking till he could see me." },
        blocks: [
          { t: 'p', text: "“Don’t hang up. Talk till you can see me.”" },
          { t: 'p', text: "“Okay. Okay, I can do that.” And he did, the whole way: the beer tent by the fountain, the back of it where the line bent, nine minutes, a guy in a Cubs jersey who had been in the line the whole nine and was still not at the front, which Sully took personally. He did not stop talking once. He talked like a man walking a plank with his arms out." }
        ] }
    ] },
    { t: 'p', text: "“Ten minutes,” Wes said to her, with the phone against his chest." },
    { t: 'p', text: "“Go,” said Caroline. “I shall hold the hill.”" },
    { t: 'p', text: "He went at a walk that was nearly not a walk. On the way, with one thumb, he sent four words to Kasia, who had been at the Wednesday table for a year and would not ask why." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Kasia', items: [
      { from: 'wes', text: "beer tent by fountain. sully. 2 lemonades", time: 'Sat 7:07 PM' }
    ] },
    { t: 'p', text: "Sully was where he said, at the back fence of the big tent where the line folded over on itself, in the blue cap, with his hands in his pockets. Every third person going by had a cup. The ground round the tent was soft and sweet with what had been spilled on it since noon." },
    { t: 'p', text: "“I’m fine,” said Sully. “I’m not fine. A guy spilled one on my shoe. Right on it. And the smell did what it does.” He looked at his shoe. “It’s not that I want it. That’s the thing nobody tells you. It’s that I can *see* how I’d do it. The whole thing. Which line, what I’d say, where I’d stand to drink it so nobody from the blanket sees. It’s got a floor plan, Carmel.”" },
    { t: 'p', text: "Wes stood next to him with his back to the tent, so that to look at Wes, Sully had to look away from it. They did not move for a while. The south stage was getting ready for something enormous. A woman went by with three cups held in a triangle, and Sully watched her go all the way past, and then he looked at Wes, and kept looking." },
    { t: 'p', text: "“You had somewhere to be,” Sully said. “I saw where you were sitting. I almost didn’t call.”" },
    { t: 'p', text: "“This is what it’s for.”" },
    { t: 'p', text: "“Yeah.” Sully took his hands out of his pockets and put them back. On the other side of the fence a man was changing a keg, and the hiss of it went through both of them, and neither said so. Wes did not look at his phone for the time. He had the whole evening in his chest like a held breath, and he kept it there, and stood where he was." },
    { t: 'p', text: "“A hundred seventy-six,” Sully said. Nobody had asked him." },
    { t: 'p', text: "Wes said it back. “A hundred seventy-six.”" },
    { t: 'p', text: "“I’m not going home on the train by myself tonight. I thought about it on the way in. Forty minutes on the Rock Island with everybody coming home from this. I’m not doing that.”" },
    { t: 'p', text: "“You’re on Strand’s floor.”" },
    { t: 'p', text: "“Strand’s floor is disgusting.”" },
    { t: 'p', text: "“It’s been bleached.”" },
    { t: 'p', text: "Sully thought about that for a while, as though it were a serious offer from a serious institution. “…Okay.”" },
    { t: 'p', text: "Kasia came round the corner of the tent with two lemonades as if somebody had rubbed a lamp. She handed one to Sully and kept the other, and did not look at the tent, or at Wes, or at anything but Sully. “Come on,” she said. “We’re going south. I want to be shouted at by a man in eyeliner, and I’m not doing it alone.”" },
    { t: 'p', text: "Sully went. He got four steps and turned round, walking backwards, with the lemonade up." },
    { t: 'p', text: "“She’s on a hill, Carmel. Go be on the hill.”" },
    { t: 'if', cond: "s['sully.bond'] < 30", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s5SullyCall: true } } },
    { t: 'p', text: "Wes went back the way he had come. The light was going gold along the tops of the buildings, and the fountain was coming on, and he was not late. He had said ten minutes. It was fourteen." }
  ],
  next: 'the_hill'
});
