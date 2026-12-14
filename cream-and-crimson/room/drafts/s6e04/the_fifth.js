// S6E04 the_fifth — "The Fifth" — TIER-1 ★ (DECISIONS S6E04-1: the week's high point; S6E04-8 / REV-8: CLOSET LEVEL). Group A. sc 14, target 2,300.
// Thu Sep 23, 2010, 10:05–11:50 PM. The Saab, parked, engine off: a gravel pull-off on a county road east of town (unnamed; NOT Griffy).
// Disclosure rung 1 (Q-3). c11 s6e04c11_fifth (straight | leave | saw) -> s6Postcard; sets s6RungOne; wantQ +1.
// RUNG 1 EXACT: "My sister. On the fifth, every month. She does not write back. I should rather you knew that than wondered." NOTHING more: no name, place, age, year, reason.
//   (He hears her Sep 11 sentence, twelve days old, in the last clause; nobody says so.)
// *saw* is set at the blue box on JORDAN (the page, s6e02 a_day_not_a_promise: she saw him see her and waited for him); the sheet's "Kirkwood" is corrected.
// K18 (slow; hers) and K19 (the long one). REV-8: hands under clothes ABOVE THE WAIST, as in the closet; they stop because it is late and it is a car; NO rule, NO caution.
//   caroline.steps does NOT advance (stays 3). Her one "Wes" of the episode is here. caroline.bond +1, caroline.tension +1 (< 45 each); wes.want +1 (< 35).
// NEVER: the sister's name, age, city, or why; a follow-up question; anything below the waist; a new step; a stated limit; "I love you" or near it; a second "Wes".
PART('the_fifth', {
  title: "The Fifth",
  location: "The navy Saab · a gravel pull-off on a county road east of Bloomington",
  time: 'Thu Sep 23, 2010 · 10:05 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "She turned off the engine, and the lights went with it." },
    { t: 'p', text: "For a moment there was nothing at all. Then the field came up out of the dark, a little at a time. It was beans, cut, in rows that ran away from the fence. There was a line of trees at the far side of it. A long way off, perhaps a mile, somebody’s barn had one light on a pole. The sky was clear and had a great deal in it. The engine ticked." },
    { t: 'p', text: "She had let go of his hand to set the brake, and she did not take it again. She did not turn to him. She sat with both hands in her lap, one laid over the other, and looked through the windscreen at the light on the barn." },
    { t: 'p', text: "He knew her hands by now. When they were on the wheel at ten and two, she was holding something down. When they were in his shirt, she was done with talking. He had seen them in her lap perhaps three times in a year. It meant that there was room. She would not offer anything, and she would not refuse a thing that was asked." },
    { t: 'p', text: "He had carried one question for eighteen days. On a Sunday morning, the fifth, he had come down Jordan and seen a girl in a navy cardigan mail a card at the blue box on the corner. She had pulled the flap twice to be sure of it. Then she had turned and seen him and waited, and put her arm through his for twenty yards, and he had not asked." },
    { t: 'choice', id: 's6e04c11_fifth', style: 'dialogue', prompt: "Her hands are in her lap. There is room for one question, and you have had it since the fifth.", options: [
      { tag: 'Straight', text: "“Who do you write to on the fifth?”",
        fx: { flag: { s6Postcard: 'straight', s6RungOne: true }, stat: { wantQ: 1 }, log: "Thu Sep 23, a field east of town. I asked her who she writes to on the fifth. She told me." },
        blocks: [
          { t: 'p', text: "“Who do you write to on the fifth?”" },
          { t: 'p', text: "He asked it plainly, in the voice he would have used to ask the time. He did not put anything in front of it to make it easier to step over." }
        ] },
      { tag: 'Leave her a door', text: "“You can not answer this.” Then ask it.",
        fx: { flag: { s6Postcard: 'leave', s6RungOne: true }, stat: { wantQ: 1 }, log: "Thu Sep 23, a field east of town. I told her she didn't have to answer, and asked who she writes to on the fifth. She told me." },
        blocks: [
          { t: 'p', text: "“You can not answer this,” he said." },
          { t: 'p', text: "“I am aware of what I can do.”" },
          { t: 'p', text: "It was not sharp. She said it almost gently, to the barn light. It meant that he had held a door for a person who was already through it." },
          { t: 'p', text: "“Who do you write to on the fifth?”" }
        ] },
      { tag: 'What he saw', text: "“I saw you at the box on Jordan. The fifth.” Then ask it.",
        fx: { flag: { s6Postcard: 'saw', s6RungOne: true }, stat: { wantQ: 1 }, log: "Thu Sep 23, a field east of town. I told her I'd seen her at the mailbox on the fifth, and asked who she writes to. She told me." },
        blocks: [
          { t: 'p', text: "“I saw you at the box on Jordan,” he said. “The fifth. I didn’t ask.”" },
          { t: 'p', text: "“No. You did not.” She had waited for him at that corner with the flap still swinging. She had known for eighteen days exactly what he had seen. “I noticed that as well.”" },
          { t: 'p', text: "“Who do you write to?”" }
        ] }
    ] },
    { t: 'p', text: "She did not look away from the windscreen. She did not take long. He had the sense that the answer had been ready a good while, squared, in a drawer, and that nobody had come for it." },
    { t: 'p', text: "“My sister,” she said. “On the fifth, every month. She does not write back. I should rather you knew that than wondered.”" },
    { t: 'p', text: "That was all of it. She did not give a name, or a town. She did not say how many months there had been, or what was on the cards, or why a sister would let them go by without a line. She set down four sentences on the dash in front of him, in order, and took her hand away." },
    { t: 'p', text: "He had the next question. He had three of them, and each was a fair one. He looked at them and left them where they were. She had counted out what she was able to give. If he asked for more, she would learn something about him, and it would be that he was a man to whom a true thing could not be handed without his turning it over to look for the price." },
    { t: 'p', text: "He had heard the last sentence before. She had said it twelve days ago in an empty newsroom, with a television going on the wall, about being angry: *I should rather you knew that than wondered.* She had given him a hard thing in those words then. Tonight she had used the same ones for a thing that cost her more, and he did not think she knew that she had. It was how she told the truth when it was hers. She had one form for it, and she used it for everything." },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "“Okay,” he said. “Then I know.”" },
    { t: 'p', text: "The barn light flickered once, a mile off, and held." },
    { t: 'p', text: "“The fifth,” he said." },
    { t: 'p', text: "“The fifth.”" },
    { t: 'p', text: "She breathed out. It was not a sigh. It was only the breath she had kept back while she waited to see what he would do with it, and now she had seen. Her hands came apart in her lap." },
    { t: 'p', text: "She turned in the seat." },
    { t: 'p', text: "She put her hand to his jaw first, the palm along the bone and her fingers behind his ear. She looked at him. There was enough light from the sky to see that. Then she leaned across the handbrake and kissed him, and it was slow." },
    { t: 'p', text: "It had never been slow. At the gate in the quarry it had been sudden, and in the stacks it had been quick, and for two weeks after that it had been a quarrel carried on by other means. On Sunday, in the alley, it had been hungry. This was a different thing. She kissed him as if she were still saying the sentence, and wished him to have all of it. Her mouth barely moved on his. Her thumb lay on his cheekbone. He kept as still for it as he would have for a bird." },
    { t: 'p', text: "Then her hand closed in his hair, and it stopped being slow." },
    { t: 'p', text: "She found the lever under her seat without looking, and the seat went back a notch with a clack. It gave her room to turn all the way. She got one knee up on the seat. He had her by the waist and then by the back of the neck. She kissed his mouth, and the corner of it, and his jaw, and came back. She pulled his collar aside with two fingers and put her mouth on his throat, and he felt her teeth there for a moment, but she did not bite. She had bitten him three times in the week of the fight. There was none of that in her tonight. She only wanted more of him than the collar allowed." },
    { t: 'p', text: "She opened the top two buttons of his shirt herself. Her hand went in flat over his chest. It was cool at first and then it was not. She had put it there once on the outside, on a rail bed, to tell him to stand still. Now she moved it. She ran it over his collarbone and his shoulder, under the cloth, and down his ribs on the left side, slowly, as if she were learning a road." },
    { t: 'p', text: "He undid the cardigan. It had five small buttons, and she watched him get through them in the dark and did not help. Under it there was a white blouse tucked into her skirt. He drew the blouse out at the side, and put his hand under it, on her waist." },
    { t: 'p', text: "Her skin was warm, and it jumped under his palm and then settled. She said “Yes,” against his mouth, as she had said it in the dark off the furnace, before he had time to wonder. He went up her side. He knew the way now. He knew each rib, and the place under her arm where she drew a breath if he touched it, and the plain band at the lower edge of her bra. He put his hand over her breast, on the cotton, and felt the nipple rise against the middle of his palm. She pressed into the hand. Then she reached behind herself, under the blouse, with one arm. He felt the band go slack." },
    { t: 'p', text: "He had her breast bare in his hand. It was warm and heavy and soft, and the tip of it was hard. He drew his thumb across it slowly and she shook, once, all the way down. Her head went back against the window. He bent and put his mouth to her throat, and to the hollow at the base of it, and to the top of her breast where the blouse had fallen open at the second button. She had her fingers in his hair, holding him there. He could feel her heart with his mouth. It was going very fast, for a girl who signaled on empty roads." },
    { t: 'p', text: "Her elbow found the horn." },
    { t: 'p', text: "It gave one flat note out across a bean field in Monroe County at eleven at night. They both stopped dead, with his hand under her blouse and her knee on the seat. Nothing happened. The barn light did not so much as blink." },
    { t: 'p', text: "She laughed. It came up out of her chest before she could do anything about it, short and low and real. He had heard her laugh perhaps six times in a year, and never with her blouse open. He was laughing too, with his forehead on her collarbone. She put her hand over his mouth, and then took it away and put her own mouth there." },
    { t: 'p', text: "It went on. He did not know how long. The windows clouded from the bottom up until the barn light was a smear and then was gone, and the car was a small warm room with the two of them in it. She got his shirt open to the fourth button and laid her cheek against his bare chest, and then her mouth, and stayed. He held the weight of her breast in his hand and moved his thumb, and listened to what it did to her breathing. His other hand was spread on her bare back, under the blouse, between her shoulder blades. Her skin was damp there. Neither of them went below a belt. Nobody said that they should not. It was only that there was this much of her, and he had not come to the end of it." },
    { t: 'p', text: "She lifted her head. She was an inch from him. Her hair had come down on one side." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "It did not ask him for anything. It was not the start of a sentence. She said it as she might have said the name of a town on arriving in it. Then she kissed him again, and that was the rest of what she had meant." },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'p', text: "It was the gear lever that ended it. She shifted her knee and came down on it, and drew a breath in through her teeth. She held still, and looked at the dash, where the small green clock was the only thing in the car that could be read." },
    { t: 'p', text: "“It is twenty to twelve,” she said. She was out of breath. “And this is a motor car. There is a lever in my knee and a wheel in my back, and I have a nine o’clock.”" },
    { t: 'p', text: "“I noticed the car.”" },
    { t: 'p', text: "“I am not complaining of you. I am complaining of Sweden.”" },
    { t: 'p', text: "That was the whole of the reason, and she gave no other. She did not make a rule out of it. She did not say what they would or would not do another night, or where. It was late, and it was a car. She kissed him once more, briefly, for the lever’s sake." },
    { t: 'p', text: "She did not go back to her side at once. She put herself in order where she was, half across him, by touch. She reached up under the blouse behind her and fastened what she had unfastened. She tucked the blouse in on the one side. She did the five buttons of the cardigan from the bottom up, and when she came to the top one she left it. Then she did his shirt, all four, and laid her hand flat on the last." },
    { t: 'p', text: "She put her forehead down on his shoulder. She spoke into his shirt, and it came out muffled." },
    { t: 'p', text: "“I had a column in the paper today and I have thought about it for perhaps four minutes.”" },
    { t: 'p', text: "“Good column.”" },
    { t: 'p', text: "“It was the roofer.”" },
    { t: 'p', text: "He put his hand on the back of her head. She let it stay. They sat like that in a fogged car beside somebody’s beans, and the engine had long since stopped ticking. He thought of a blue box on a corner, and a card going into it on the fifth of every month, and nothing coming back. He did not say anything about it. He had been told so that he would not have to." },
    { t: 'p', text: "She drove him home with all four windows down to clear the glass. The air was cold at fifty miles an hour and smelled of cut fields. Her hair went everywhere, and she let it. She drove with one hand. The other was on the gear lever with his under it, the way they had come." },
    { t: 'p', text: "Town came back, a light at a time. She went up Jordan past his porch, which was empty, and turned in at the alley, and stopped at the mouth of it, forty yards short of the door. It was where she had stopped on Sunday. He was beginning to think of it as an address." },
    { t: 'p', text: "He had his hand on the door." },
    { t: 'p', text: "“Tomorrow there is a party in your house,” she said." },
    { t: 'p', text: "“There is.”" },
    { t: 'p', text: "“Not an inch.”" },
    { t: 'p', text: "An hour and a half ago she had said it as a ruling. She said it now with her chin up and her hair down on one side and the top button of her cardigan undone, looking straight at him, and it was a dare." },
    { t: 'p', text: "He got out. He stood on the gravel. The Saab went up the alley and out the far end with its windows still down. It was Thursday. On Sunday she had told him that a thing was spent, and he had not had to ask. Tonight he had asked the one question she left room for. She had answered it, and he had stopped there, and it had been enough for both of them." }
  ],
  next: 'friday_house'
});
