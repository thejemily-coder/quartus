// S3E02 teter_door — TIER-1. S3 caps: romance 30, others 20, wes.want -12..+12.
// DECISIONS pace, night one: a little, late, hands over cloth, clothes on; she ends it. Explicit passage under 350 words.
// No kelsey.bond here (E2's awards are the table, the kiss, and Sunday). wes.asks +1 on the two question options. Flag: kAfter.
// The first buzz is not named, checked or explained. deskRangTwice is late_minute's to set.
PART('teter_door', {
  title: "The First One",
  location: "Tenth Street · Teter Quad, a side door",
  time: 'Sat Jan 16, 2010 · 12:05 AM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "“Now approaching Tenth Street,” she said, in a voice with a windshield in front of it. “Tenth Street. Transfer here for the library and regret. Please keep your arms inside the freshman.”" },
    { t: 'p', text: "She walked on the curb, heel to toe, with her arms out. It made her an inch taller than he was. She seemed to feel that this was nearer the facts." },
    { t: 'p', text: "“Does the dog have a last name?”" },
    { t: 'p', text: "“B.”" },
    { t: 'p', text: "“That’s an initial.”" },
    { t: 'p', text: "“That’s all he’s got.”" },
    { t: 'p', text: "“That’s so sad. He’s got a tie and no last name.” Where the curb went to ice she stepped down off it and took his arm, in both of hers. She did not discuss it. “On your right, a bike rack. The bike rack is not in service. Gary would want you to know.”" },
    { t: 'p', text: "“You’re really good at losing, by the way. I’ve beaten a lot of guys. They get a look. You didn’t get the look.”" },
    { t: 'p', text: "“What’s the look?”" },
    { t: 'p', text: "“Like I took something out of their truck.” She thought about it for half a block. “You looked like I’d *brought* you something.”" },
    { t: 'p', text: "The side door at Teter had a light over it in a wire cage. She looked at the light, and then walked the two of them four feet to the left of it, where the wall was only dark brick." },
    { t: 'p', text: "“I’m not asking you up. Bree’s asleep and I’ve known you three hours.”" },
    { t: 'p', text: "“Three and a half.”" },
    { t: 'p', text: "“I round down on boys. Three.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I’m just kissing you some more first. That’s separate.”" },
    { t: 'p', text: "She put her back against the wall and pulled him in by the coat. The brick was freezing. She said “Nope,” into his mouth, and turned them round, and then it was his back that had it. Her mouth tasted of bad beer and wintergreen. She kissed like somebody who had decided to. She was not careful, and she was in no hurry at all, and she did it with her eyes shut and her chin up." },
    { t: 'p', text: "Her hands went inside his coat and up his back, over his shirt. They were cold enough that he said so." },
    { t: 'p', text: "“I know,” she said. “That’s why.” She left them there, flat, one on either side of his spine, and he felt them begin to warm." },
    { t: 'p', text: "His were at her waist, over the sweater. Then they were inside the open jacket and going up her ribs, over wool, and he could feel her breathing under it, quick, like somebody after a long point. His thumb found the bottom of her ribcage, the last rib, and stayed there. She pushed into the hand. She was solid all the way up: the long muscle of her back, a hip bone hard against him through two pairs of jeans. She leaned her whole weight on him, and it had plainly never crossed her mind that he might not hold it." },
    { t: 'p', text: "She got her mouth down along his jaw and under his ear, and kept it there until his breath went. Then she did the voice into the same place, very low." },
    { t: 'p', text: "“The rookie goes to his left. It’s not there. It was never there. The rookie is—”" },
    { t: 'p', text: "She could not finish it. She was laughing too hard, against his neck, with her hands making fists in the back of his shirt. He kissed her while she was. He got mostly teeth. Then she quit laughing and it was her mouth again, open, slower than before." },
    { t: 'p', text: "He was not thinking about anything else, and he noticed it the way you notice that a noise has stopped, and was glad." },
    { t: 'p', text: "She had brought one hand round to his side by then, and his coat buzzed against the flat of it. Once, long." },
    { t: 'p', text: "She leaned back. “You’re ringing.”" },
    { t: 'p', text: "“It’ll stop.”" },
    { t: 'p', text: "It stopped. She looked at him for a second, friendly, curious, and no more than that. Then she got herself off him and stood on her own feet, and pulled her scarf straight." },
    { t: 'p', text: "“Okay. That’s the first one. That’s all of tonight.”" },
    { t: 'choice', id: 'e2c4_after', style: 'dialogue', prompt: "*She has one hand on the door. She has not opened it.*", options: [
      { tag: 'Easy', text: "“Can I call you?”",
        fx: { stat: { 'wes.asks': 1 }, flag: { kAfter: 'call' }, log: "Teter, the side door. The first one." },
        blocks: [
          { t: 'p', text: "“Can I call you?”" },
          { t: 'p', text: "“You can *text* me, it’s not 1985.” Then her face gave her away. She was pleased, and she let him see it. “…You can call me. I’d pick up.”" }
        ] },
      { tag: 'Easy', text: "“Sunday?”",
        fx: { stat: { 'wes.asks': 1 }, flag: { kAfter: 'sunday' }, log: "Teter, the side door. The first one." },
        blocks: [
          { t: 'p', text: "“Sunday?”" },
          { t: 'p', text: "“What’s Sunday?”" },
          { t: 'p', text: "“I don’t know yet.”" },
          { t: 'p', text: "“Then yes. I’ll bring the Sunday. You bring you.”" }
        ] },
      { tag: 'Easy', text: "Let her say it.",
        fx: { flag: { kAfter: 'hers' }, log: "Teter, the side door. The first one." },
        blocks: [
          { t: 'p', text: "He waited. She watched him wait." },
          { t: 'p', text: "“You’re gonna make me do it. Okay.” She squared up to him, like a kid giving a book report. “I’d like to see you again, Wes. This weekend. I’ll tell you where.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“‘Okay.’ *Scoreboard.*”" }
        ] }
    ] },
    { t: 'p', text: "She went in backward, pulling the door after her with both hands." },
    { t: 'p', text: "“Thank you!”" },
    { t: 'p', text: "He did not know for what. For the walk, or the wall. Through the wired glass she was already at the front desk, telling the clerk something, with her hands." },
    { t: 'p', text: "He stood under the light in its cage. His hands were still warm. He looked at them, as though one of them might have the score written on it." },
    { t: 'p', text: "In his pocket it started again." }
  ],
  next: 'late_minute'
});
