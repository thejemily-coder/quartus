// S3E04 ruth_walk — "The way that does not keep accounts". Group E (Opus). heat 0. No choice.
// Ruth Ann has NO contractions. Her line about Kelsey is verbatim. ruthShoes 'ride' callback verbatim.
// She does not say Caroline's name, the count or the stair; "the amount" is never a number (three is E8's). No ice, snow or weather.
// Fixed: ruthann.bond +1 (S3 award stop 13); flag ruthAccounts:true. She ends on "Wednesday." and goes in.
PART('ruth_walk', {
  title: "The Way That Does Not Keep Accounts",
  location: "Wildermuth to Read Center",
  time: 'Wed Jan 27, 2010 · 10:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She had changed back into her own shoes on the bench, black lace-ups with a low heel that she wore to church and to class, and she carried Bernie’s court shoes by the laces, one in each hand, so that they swung a little as she walked and did not knock together. She had buttoned her cardigan to the neck and put her coat over it. The 4 was somewhere under both." },
    { t: 'p', text: "They walked at her pace. Her pace was quicker than his. He had not expected that and he lengthened his stride to keep level, and she noticed, and did not slow down." },
    { t: 'p', text: "The walks were empty. Their breath went ahead of them under each lamp and was gone by the next one." },
    { t: 'p', text: "“You asked once whether I needed a ride,” Ruth Ann said. “I did not. I find I do not mind being walked.”" },
    { t: 'p', text: "He said nothing, because there was nothing in it that wanted an answer. Half a second later she added, in exactly the same voice:" },
    { t: 'p', text: "“That is not a contraction. That is a concession.”" },
    { t: 'p', text: "“Noted.”" },
    { t: 'p', text: "“I thought you would.”" },
    { t: 'p', text: "They went on. The shoes swung. He thought about the eighth serve, and the girl in the headband standing in the corner before the ball was struck, and the look Ruth Ann had given her across the net, which had not been a look of defeat. He had seen catchers give that look to a hitter who had finally worked out the slider. It was the look of a person filing something." },
    { t: 'p', text: "“I was read,” she said, as if he had asked. “It took them seven. I will serve differently next week and I will not tell you how.”" },
    { t: 'p', text: "“Not even me?”" },
    { t: 'p', text: "“You least of all. You stand in the back row with your whole face toward the net. Anything I told you, the net would know by the second point.”" },
    { t: 'p', text: "He laughed. She allowed it. A car went by beyond the trees, and she waited for it to be gone before she spoke again, the way she waited her turn at a drinking fountain." },
    { t: 'p', text: "“She announced you,” Ruth Ann said. “Before the first serve.”" },
    { t: 'p', text: "“She did.”" },
    { t: 'p', text: "“I had noted it before she announced it. I said so. I want you to know that I was not being clever. I was only saying what was so.” She shifted the shoes from one hand to the other, so that both pairs of laces were in her left, and looked ahead of them up the walk, where Read was beginning, a long low dark shape with a few windows lit." },
    { t: 'p', text: "Then she said it, at the same pace, without slowing down for it." },
    { t: 'p', text: "“She is kind in the way that does not keep accounts. I would be careful with a person like that. I do not mean careful the way you are with your hands.”" },
    { t: 'p', text: "He looked down at them. He did not mean to. They were in his coat pockets, where he kept them most of the time now, the right one closed over nothing, the sunk knuckle against the lining. He had been careful with his hands since he was seventeen. Everybody who knew him at all knew that about him." },
    { t: 'p', text: "“What do you mean, then?”" },
    { t: 'p', text: "She thought about it. He watched her decide whether there was more, and how much, and whether it was hers. It took about four steps." },
    { t: 'p', text: "“I have said the amount I had,” Ruth Ann said. “If there is more I will find you.”" },
    { t: 'p', text: "That was all. She did not soften it and she did not take it back, and she did not look at him to see how it had landed, because she had not said it to see how it landed." },
    { t: 'p', text: "Read’s door was lit from inside. She went up to it ahead of him and got her card out of her coat pocket with the hand that did not have the shoes. She swiped it, and the lock clicked." },
    { t: 'p', text: "She did not say good night. She looked back at him once over the shoulder with the shoes on it, a yard off, a measured yard." },
    { t: 'p', text: "“Wednesday,” she said, and went in." },
    { t: 'p', text: "The door sighed shut on its arm. He stood there a moment with his hands still in his pockets, and then he turned round and went back the way they had come, toward Teter, at his own pace, which he found was slower than it had been." },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 13", then: [
      { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } }
    ] },
    { t: 'set', fx: { flag: { ruthAccounts: true }, log: "Walked Ruth Ann to Read." } }
  ],
  next: 'teter_lot'
});
