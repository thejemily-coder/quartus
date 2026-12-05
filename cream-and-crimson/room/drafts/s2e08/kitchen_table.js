PART('kitchen_table', {
  title: "By the Fifteenth",
  location: "The Kincaid kitchen · Carmel",
  time: 'Sun Jan 3, 2010 · 8:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At ten past eight he took the envelope out of the hall table drawer and carried it into the kitchen." },
    { t: 'p', text: "It had been in that drawer since the twentieth of December, and on top of the table for nine days before that. It was a long envelope with a green sticker on it and a slit along the top, where he had opened it with a butter knife in front of five people and a pancake. He put it down on the kitchen table, by the napkin holder, with the sticker up." },
    { t: 'p', text: "His mother’s yellow legal pad was there already. So was a pen, laid across it. The top sheet was clean. The sheet with the numbered column had been folded back under the rest, where nobody had to look at item four." },
    { t: 'p', text: "His mother was standing." },
    { t: 'p', text: "She was at the counter with her back to the stove and a dish towel in both hands. She had been standing over this letter since the twentieth, in one room or another. For the last hour she had been wiping a counter that was clean." },
    { t: 'p', text: "His father was at the sink, washing a pan. The pan was clean too. It had been clean since supper. He was going round the inside of it with a sponge, and he had not turned the water up loud enough to cover anything." },
    { t: 'p', text: "On the refrigerator, under the Indiana magnet, was a business card. *William R. Feeney, Attorney at Law.* Under the number, in his mother’s green, *back the 4th.* It had been there two weeks. Beside it, under the same magnet, was a small sheet in blue ballpoint, in an upright hand. *Your son drives at the limit and asks before he turns the wrong way.*" },
    { t: 'p', text: "The magnet was holding both of them. He did not think his mother had noticed that it was an argument." },
    { t: 'p', text: "He sat down. He slid the letter out and unfolded it flat, and did not read it. He knew what it said. It said *held in abeyance,* and it said *Question 9,* and near the bottom, above a signature in blue, it said how a person might reply." },
    { t: 'p', text: "“Tomorrow’s the fourth,” his mother said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I’m only saying it’s tomorrow.”" },
    { t: 'p', text: "“Ellen,” said his father, to the pan." },
    { t: 'p', text: "“I’ve said one thing, Jim. I have been in this kitchen since six and I have said the date.”" },
    { t: 'p', text: "If he leaned back in the chair he could see through the hall door to the foot of the stairs. He leaned. On the third stair, at the edge of the doorframe, there was one sock. There was a foot in it. It did not move." },
    { t: 'p', text: "He brought the chair down on all four legs. The pen was a blue Bic with the cap chewed. The card on the refrigerator had a number on it that would be answered at nine in the morning. And in a house on Jordan Avenue there was a president who had asked him one question in December, and had taken the answer he got." },
    { t: 'choice', id: 'e8c2_nine', style: 'action', prompt: "*“…personally or through counsel.” His sister has said which.*", options: [
      { tag: 'His own hand', text: "Write it. Four sentences. Your handwriting.",
        fx: { flag: { nine2: 'own', admitted: true }, log: "Sunday night, the kitchen table. Four sentences on a legal pad." },
        blocks: [
          { t: 'if', cond: "s['wes.want'] >= 6", then: [
            { t: 'set', fx: { setStat: { 'wes.want': 8 } } }
          ], else: [
            { t: 'set', fx: { stat: { 'wes.want': 2 } } }
          ] }
        ],
        then: 'reply_own' },
      { tag: 'Counsel', text: "Call Mr. Feeney in the morning. Two lines on his letterhead.",
        fx: { stat: { 'wes.want': -1, 'nora.trust': -1 }, flag: { nine2: 'counsel' }, log: "Sunday night. He left it to a man with letterhead." },
        goto: 'reply_counsel' },
      { tag: 'Withdraw', text: "Write to Colin instead. Give the pin back before anyone asks for it.",
        fx: { stat: { 'wes.want': -2 }, flag: { nine2: 'withdraw' }, log: "Sunday night. He wrote to his president instead." },
        goto: 'reply_withdraw' }
    ] }
  ]
});
