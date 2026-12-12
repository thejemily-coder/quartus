// S5E02 item_one_hundred — "Item" — TIER-1 (Wes/Caroline). CALL #100. The Kincaids' back step, Carmel.
// Mon May 17, 11:44 PM EDT (10:44 in Lake Forest). Heat 2. USER BEAT (6), Q6: she opens with the Item (mock ceremony; secretly moving).
// First voice since Tapawingo. c2 s5e02c2_hundred (Seconded | renew | "A hundred."). The careful call: she names the carefulness.
// The rule for the telephone (hers). The pile in four sentences; "did your father say anything." Two closing times, once.
// Close: "Good night—" breath "Wes." (her S5 #7). He winds the Hamilton off the sill, twenty turns.
// NEVER: the river re-argued; a name; Reid; "to the face" spoken; the retired two-word deferral; the gig; a second milestone joke; ninety-five explained.
// Flags: s5e2Hundred, s5Call100. fx: calls.count +1 (-> 100), caroline.bond +1, wes.want +1.
PART('item_one_hundred', {
  title: "Item",
  location: "Carmel · the Kincaids’ back step",
  time: 'Mon May 17, 2010 · 11:44 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The house had gone up to bed around him: Teddy under protest, Nora without a sound, his mother last, turning off the lamp over the kitchen table. His father’s step on the fourth stair, which complained." },
    { t: 'p', text: "Wes sat on the back step in a clean T-shirt with his hands on his knees, palms up, like a man waiting to be read. There was moleskin on four fingers of the right one. His mother had cut each piece with the kitchen scissors and had said nothing at all about hands. The boots stood on the mat behind him with a day’s concrete dust in the creases. They were the first thing he had ever owned that looked better used." },
    { t: 'p', text: "He had not heard her voice since a parking lot at Tapawingo, with the top going up over her head and two latches. That was two days. He had counted them anyway." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Mon 11:44 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He took it on the second ring. The first one he spent getting the phone out of his pocket with a hand that would not close." },
    { t: 'p', text: "She did not say *Kincaid.* She did not say hello. He heard her draw a breath, the short squared-off one she took before she read aloud, and then she was reading." },
    { t: 'p', text: "“Item. The Corrections Desk has never cared for a round number. It finds that it has arrived at one regardless. This is its one hundredth telephone call to a single subscriber.”" },
    { t: 'p', text: "He sat very still on the step." },
    { t: 'p', text: "“A resolution of thanks has been moved, seconded by nobody, and carried. There will be no cake. A plaque was considered and found to be evidence.” She was going at the pace of a clerk with a long docket. “The subscriber is reminded that the first ninety-five were entered under a false heading. The desk regrets the heading.”" },
    { t: 'p', text: "A stop. It was not long. It was a comma’s worth, and he heard her get over it." },
    { t: 'p', text: "“It does not regret one of the calls. Item ends.”" },
    { t: 'p', text: "Then there was a second in which neither of them was funny. The Hendersons’ air conditioner came on next door and ran. A hundred. He had known the number since Friday at two minutes to midnight, and had carried it around a job site all day under a hard hat with another man’s name inked out of it, and had not been sure that she would say it. She had written it down. He could hear that she had written it down. Somewhere in a house on Green Bay Road there was an index card with a resolution of thanks on it, in the small slanted hand, and she had read it to him without a mistake." },
    { t: 'choice', id: 's5e02c2_hundred', style: 'dialogue', prompt: "*One hundred. She marked it.*", options: [
      { tag: 'Joke', text: "“Seconded.”",
        fx: { stat: { 'caroline.bond': 1, 'wes.want': 1 }, flag: { s5e2Hundred: 'seconded', s5Call100: true }, log: "Mon May 17, call #100. She opened with an Item to mark the hundredth. I seconded it." },
        blocks: [
          { t: 'p', text: "“Seconded.”" },
          { t: 'p', text: "“You cannot second it. It has been carried. You are out of order, and you are four sentences late.”" },
          { t: 'p', text: "“I’m seconding it anyway.”" },
          { t: 'p', text: "“Then the minutes will show that it was seconded after the fact, by a party with an interest.” Her voice had come down off the docket somewhere in the middle of that. “The minutes will show that the chair allowed it.”" }
        ] },
      { tag: 'Desk', text: "“The subscriber would like to renew.”",
        fx: { stat: { 'caroline.bond': 1, 'wes.want': 1 }, flag: { s5e2Hundred: 'renew', s5Call100: true }, log: "Mon May 17, call #100. She opened with an Item to mark the hundredth. I told her the subscriber would like to renew." },
        blocks: [
          { t: 'p', text: "“The subscriber would like to renew.”" },
          { t: 'p', text: "“The subscriber need not. I have looked into the terms.” He heard paper move; she had actually turned the card over. “It appears not to be the kind of subscription that lapses. The desk does not know who drew it up. It suspects that nobody did.”" },
          { t: 'p', text: "“I’d like it on file anyway. That I asked.”" },
          { t: 'p', text: "“It is on file.” She said it more quietly than she had said any of the Item." }
        ] },
      { tag: 'Plain', text: "A second of nothing. Then: “A hundred.”",
        fx: { stat: { 'caroline.bond': 1, 'wes.want': 1 }, flag: { s5e2Hundred: 'hundred', s5Call100: true }, log: "Mon May 17, call #100. She opened with an Item to mark the hundredth. I couldn't think of a joke. I said the number." },
        blocks: [
          { t: 'p', text: "He had a joke. He had two. He looked at them both, and they were all right, and he let them go by." },
          { t: 'p', text: "“A hundred,” he said." },
          { t: 'p', text: "“A hundred,” said Caroline. She said it the way he had, with nothing on it. “I counted twice. I had rather hoped to be wrong, so as to have an excuse to say nothing. I was not wrong.”" },
          { t: 'p', text: "“You’re not, usually.”" },
          { t: 'p', text: "“No. It is very tiresome.”" }
        ] }
    ] },
    { t: 'p', text: "She was quiet a moment longer than the joke needed. He did not help her with it. He had learned at a picnic table two days ago that she could find the rest by herself if she was let alone to do it." },
    { t: 'p', text: "“Yes,” she said. “Well. It seemed to want marking.”" },
    { t: 'p', text: "“It did.”" },
    { t: 'p', text: "After that they were polite to each other, which had never happened before in a hundred calls." },
    { t: 'p', text: "She asked about his Monday. She had the hour of it right, seven o’clock, and the town. He said that his father had left boots on the mudroom bench before he went in to the hospital, with the laces already done up and a note on the toe. She asked what the note had said. He told her. Two words." },
    { t: 'p', text: "“And how are the boots?” She asked it gravely, as one asks after a relative who has been unwell." },
    { t: 'p', text: "“Stiff. They don’t know me yet.”" },
    { t: 'p', text: "“They will come round. Give them a week. I should send my regards if I knew the form.”" },
    { t: 'p', text: "He asked about Lake Forest. He got the garden committee, which had sat again that morning in the long room, and had found against a border. The border was too blue. It was held to be a blue that did not occur. Her mother had moved that the delphiniums be spoken to. He said he hoped the delphiniums had counsel, and she said that they had been advised to say nothing. It was all perfectly good. They could have done it asleep. He could hear both of them doing it wide awake, each one waiting a beat before every line to be sure it was safe to say, and he could hear the place in the call where a river was, off to one side, with both of them going carefully round it like people carrying a table through a door." },
    { t: 'p', text: "She was the one who put the table down." },
    { t: 'p', text: "“Kincaid. We are being very careful with one another. I should like it entered that I noticed, and that I am doing it too.”" },
    { t: 'p', text: "He let his breath go. It turned out he had been keeping some of it since a quarter to twelve." },
    { t: 'p', text: "“Is it working?”" },
    { t: 'p', text: "“Not in the least.”" },
    { t: 'p', text: "He laughed, once, down at the boots, and heard her not quite laugh at the other end. It was near enough." },
    { t: 'p', text: "“I have been thinking about it since yesterday morning,” she said. The docket was gone out of her voice. This was the quick one, a little too low, that she had used at a picnic table. “I am going to think the rest of it aloud, at your expense, because I have no one else to bill. I told you that I would not pretend with you when it was only the two of us. I said it very handsomely, in a park. And I find tonight, with the thing in my hand, that a telephone is only the two of us. I had not thought that through. I thought I was speaking of benches.”" },
    { t: 'p', text: "“So what does that make this?”" },
    { t: 'p', text: "“I am finding out. That is why I rang.” A small sound, a chair or a bed taking her weight differently. “Some things are for the face. They stay there. June has a name written on a napkin, and I shall keep what belongs to June for June. But the telephone is to have everything else, and it is to have it said straight. If I am pleased that you have answered, you will be told that I am pleased. I was. It rang twice, and I did not care for the first ring at all.”" },
    { t: 'p', text: "“I couldn’t get it out of my pocket.”" },
    { t: 'p', text: "“I do not know yet what the desk is, now that it is not a disguise. I have had it for a hundred calls, and for ninety-five of them it was a thing I stood behind. I thought that I would ring and see what was left when one walked round to the front of it.”" },
    { t: 'p', text: "“What’s left?”" },
    { t: 'p', text: "“The Items, apparently. I find that I am keeping the Items. I *like* the Items.” She sounded faintly indignant about it, and he grinned at the dark yard, at his father’s fence, and did not say that he liked them too. She would have heard it. She heard most things. “Now. Your hand. Why could you not get a telephone out of a pocket?”" },
    { t: 'p', text: "He told her in four sentences. There was a pile of form lumber behind the trailer, every board off every footing since March, with the nails still in it. The superintendent had given him a cat’s paw and a bucket and had told him that when the bucket was full there was another bucket. Nobody else had been sent to it. He had pulled nails for nine hours and his right hand had quit at about six." },
    { t: 'p', text: "He did not make a story of it. She did not ask him to. She asked one thing." },
    { t: 'p', text: "“Did your father say anything?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“No.” She turned it over. “I did not think he would. Mine narrates. He would have described the pile to me while I stood in it, and then the weather. I am not sure which is worse.”" },
    { t: 'p', text: "“He came out at noon. He stood at the rail for a while.”" },
    { t: 'p', text: "“And looked.”" },
    { t: 'p', text: "“And looked.”" },
    { t: 'p', text: "“Then he has said something, Kincaid. You will have to wait to be told what.” She let that stand without decoration. Then, lightly, since one of them had to: “It is ten forty-four where I am, and a quarter to midnight where you are, and you have a bucket at seven. The desk still keeps two closing times. It still intends to be late for both.”" },
    { t: 'p', text: "“It’s got a record to protect.”" },
    { t: 'p', text: "“It has a hundred of them.”" },
    { t: 'p', text: "He heard her move the phone from one hand to the other. Far behind her a clock in a hall struck the three-quarter, four notes, with a good deal of furniture round it." },
    { t: 'p', text: "“Good night—”" },
    { t: 'p', text: "She stopped. She had started the old one. He knew the shape of it better than he knew his own number: two words, a comma, and his father’s name. He had heard it ninety-five times. He heard her stand there in the middle of it with the comma in her hand, and take one breath, and put the other name where it went." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "So the correction held on the telephone too. She waited, as she had waited on a step at a quarter past six in the morning, to be sure that he had it." },
    { t: 'p', text: "“Night,” he said, as he always had." },
    { t: 'p', text: "The line closed. He sat where he was. The air conditioner next door shut itself off. A hundred. It was not a round number at all. It had her handwriting on it." },
    { t: 'p', text: "The Hamilton was on the kitchen sill, inside the screen, where he had left it at twenty to seven that morning, because a watch that old did not go on a job site. He reached in for it. He wound it off his wrist, between a taped thumb and a taped finger, twenty turns, slowly, and felt the spring come up against him at the end as it always did. Then he held it a while before he put it on." }
  ],
  next: 'the_week'
});
