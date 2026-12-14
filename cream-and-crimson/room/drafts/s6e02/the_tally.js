// S6E02 the_tally — "The Tally" — COURTNEY CUTAWAY. Group C. sc 5, target 750, cap 800.
// Sun Sep 5, 2010, about 11 PM. A house party on East Tenth [M]; the walk back to the Pi Theta annex. Courtney's side; close on her; Wes absent.
// The row's wording (identical in pass_the_bread): "backup boyfriend" and "the Lambda who goes through girls" (strangers' mouths only; no author).
// PROVISIONAL E1 P20: s6CourtneyMorning (porch | library): what she remembers of the morning. One if-block, both options written.
// "No, totally." is Courtney's own (her habit; used once here). "the right size" is SPENT: not used. The Runcible Spoon told on the walk as a joke on herself:
//    the part she kept back from Rachel on Friday (annex). Rachel: "Stop saying sorry." Courtney says sorry four times on the walk (stinger pays the count).
// NEVER: Courtney's surname in the table's mouth; Caroline connected to Courtney; Courtney angry; Wes's name said (he is "the Lambda"); Kendra (it is Sunday).
// Flags: s6CourtneyHeard, s6RachelHasIt.
PART('the_tally', {
  title: "The Tally",
  location: "Bloomington · a house party on East Tenth",
  time: 'Sun Sep 5, 2010 · 11:02 PM',
  pov: 'courtney',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was the kind of party that happened on the Sunday of a long weekend, when people came back from lakes a day early with sunburns and nothing to do with them. A porch, a kitchen, a keg somebody had been talked into, a laptop on top of the refrigerator playing whatever the last person had clicked. Everybody had a story about a boat." },
    { t: 'p', text: "Courtney had on jeans and a gray top and the lavaliere, and she was turning the purple phone over in her hand, over and back, because her hands liked something to do at parties. Rachel Abrams was beside her at the end of the kitchen table with one drink she was not drinking." },
    { t: 'p', text: "The table was girls from three houses doing the week. Who had broken up in a canoe. Then a girl with a high blond ponytail and a Beta O little-sis shirt leaned in, pleased to have one nobody else had yet." },
    { t: 'p', text: "“Okay, but did you hear about the Lambda? The one who went off at the pong table, at their thing Thursday. Whitlock’s backup boyfriend.” She said it as a title. “He’s, like, the Lambda who goes through girls now. There was a Sig Theta in the spring, and somebody at a formal, and then Thursday he took some Pi Theta upstairs. Like, *after.* Same night.”" },
    { t: 'p', text: "She did not know which Pi Theta. She said it to Courtney’s face, across a bowl of chips, without the least idea whose face it was." },
    { t: 'p', text: "Courtney understood it in the time it took the phone to turn over once in her hand. She was the Thursday. She was the *some*." },
    // PROVISIONAL E1 P20 — s6CourtneyMorning (porch | library): what she remembers of the morning. One block; both written.
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "She thought, for no reason she could have given, of his shoes. They had been in the room, side by side under the desk, and he had not. She had stood on the walk afterward in the yellow dress and looked up at his window for a while, as if it might tell her something. It had been a window." }
    ], else: [
      { t: 'p', text: "She thought, for no reason she could have given, of the front steps. He had been sitting on the top one in the early light, in yesterday’s shirt, with wet feet, and she had touched his shoulder with two fingers on her way past, lightly, the way you touch a thing to say you were there. She had thought it was a nice way to leave." }
    ] },
    { t: 'p', text: "She had thought she asked for a night, out loud, and got one. She had not known it would come back to her with a tally on it." },
    { t: 'p', text: "The table was laughing. Courtney laughed too. It was not hard; it was the easiest thing in the room." },
    { t: 'p', text: "“No, totally,” she said. “That’s so bad.”" },
    { t: 'p', text: "It fit the table. It went in among the other laughs and nobody looked at it twice. It did not fit her, and she heard that it did not, the way you hear your own voice on an answering machine." },
    { t: 'p', text: "Rachel watched her laugh. Rachel did not laugh." },
    { t: 'p', text: "They left a little after half past eleven. It was two blocks to the annex, and the air had a first cool thread in it, the first since June. Courtney walked with her arms folded and her phone in one fist, and after a block she started talking, because she was a person who talked." },
    { t: 'p', text: "“Okay, so this is so dumb. I didn’t tell you this part.” She laughed already. “After. I told him about the Runcible Spoon. I *told* him about it. Like a brochure. The pancakes, and how they’re the size of the plate, and there’s a bathtub in the bathroom with goldfish in it. And I go, ‘Nobody ever takes me to breakfast. I’m not hinting.’” She put her free hand over her eyes and walked blind for three steps. “Rach. I was *so* hinting.”" },
    { t: 'p', text: "She laughed, and it went on a little too long, and she stopped it." },
    { t: 'p', text: "“Sorry. Sorry, that’s not even— I don’t know why that’s funny.”" },
    { t: 'p', text: "“Stop saying sorry,” Rachel said." },
    { t: 'p', text: "“Sorry. No. Okay.” She shook her head at herself. “He said, ‘In a bathtub,’ like that was the part that mattered. Which, it kind of is. It’s a really good bathtub.”" },
    { t: 'p', text: "Rachel did not say anything. She walked beside her with the cup she had carried out of the party and still had not drunk from, listening with her face turned a little to one side, as if she were taking it down." },
    { t: 'p', text: "“It’s fine,” Courtney said, at the annex steps, brightly. “It’s a funny story. Sorry. It is.”" },
    { t: 'p', text: "She took her sandals off at the bottom of the stairs, because the stairs told on you, and carried them up. She carried the story the same way, the rest of the way home: like a thing somebody had handed her on the street, that she had not agreed to hold, and did not know where to put down." },
    { t: 'set', fx: { flag: { s6CourtneyHeard: true, s6RachelHasIt: true } } }
  ],
  next: 'okay_so'
});
