// S4E09 abe_martin — "Professor" — Immy; the house (Group C). Fri Apr 16, 6:30–11:10 PM. Abe Martin Lodge, Brown County State Park:
// the dining room; the room with the stone fireplace (as aired, not elaborated); the bar; the key board. The front has come through.
// THREE ARGUMENTS, SHE WINS TWO: (1) Napoleon with Colin across the rolls (m4 s4e9m4_side: Immy | the chair | abstain "as the date");
// she wins on a date he gets wrong by a day (Moscow: the 14th, the hill and the keys; he slept in the Kremlin on the 15th); Colin
// concedes in Latin and writes it on the back of his hand; one glance between Immy and Wes at "Caulaincourt" (the Morrow, returned
// Mar 8), no speech. (2) The Erie Canal with Drew: she moves to table it; the house roars; "That's my motion. I made that motion."
// "Then you'll recognize it." (3) The Hanseatic League with Anneliese: lost in four exchanges, delighted; friends by dessert.
// "Professor." (Tack; new bit) sticks: Teo; a pledge's "Professor, ma'am." Rhett's bet (is a toast binding); Rhett's toast "to absent
// furniture. To the Desk." in her hearing; Wes looks at his plate; she watches and writes nothing (notebook in the luggage). The
// succession noticed: Rhett's "tour" line at the bar (out of her hearing); Sully "Sixty-three. Drink water."; Tack's look. The dance:
// Immy is twenty, stated ("I'm twenty years old..."). Wes: two beers, stated. Keys by lottery; she takes it off the hook herself.
// NEVER: the row's story told to her; Kelsey or Caroline named; "load-bearing"; a kiss in public; Wes thinking of the call.
// Flags: immyFormal. No stat moves.
PART('abe_martin', {
  title: "Professor",
  location: "Abe Martin Lodge · Brown County State Park",
  time: 'Fri Apr 16, 2010 · 6:30 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The front came through at a quarter past five, while the dates were changing: a wind that turned the leaves over white, ten hard minutes of rain on the lodge roof, and behind it air that was cold and smelled of wet stone. By half past six the dining-room windows were sweating on the inside, and half the girls at the long tables had their dates’ suit jackets round their shoulders, and the dates sat in their shirtsleeves looking pleased with themselves." },
    { t: 'p', text: "Immy had come down in a dark green dress with pockets, which she had demonstrated on the stairs by putting both hands in them up to the wrist. The pencil had moved from her hair to behind her ear, as a concession to formalwear. She had refused his jacket, on the grounds that she ran warm when she was winning, and sat down across from Colin Ambrose and took a roll and tore it in half like a woman opening a letter." },
    { t: 'p', text: "The bus had pulled into the lot at Smolensk, more or less, and the driver had turned the engine off on them with neither side conceding a city." },
    { t: 'p', text: "“You were saying,” said Colin, buttering, “that a man who has just taken a burning city with no grain in it is not thinking about grain.”" },
    { t: 'p', text: "“I was saying he’d already decided. He sat at Vitebsk for two weeks telling everybody he was stopping, and went on, and took Smolensk, and told everybody he was stopping again. Nobody stops twice, Mr. President. A man who says he’s stopping twice wants to be talked out of it.” She pointed the roll at him. “And nobody talked him out of it, because nobody ever did.”" },
    { t: 'p', text: "“Caulaincourt tried.”" },
    { t: 'p', text: "At the name, Immy’s eyes went sideways to Wes, and his went to her. It lasted no time at all. There had been a hardback with a gray-blue cover, a dollar discard with every map the right size, and it had gone back across the circulation desk at Wells under D on the eighth of March, and neither of them said a word about it. She looked back at Colin." },
    { t: 'p', text: "“Caulaincourt tried,” she agreed, “in his own memoirs, which he wrote afterward, when trying was free.”" },
    { t: 'p', text: "The table had stopped eating. Rhett had folded his hands under his chin like a man at the opera." },
    { t: 'p', text: "“Kincaid,” Colin said, without taking his eyes off her. “You were in the seminar. The chair would welcome a third voice.”" },
    { t: 'choice', id: 's4e9m4_side', style: 'dialogue', prompt: "*The chair would welcome a third voice.*", options: [
      { tag: 'Her', text: "Side with Immy.",
        fx: { log: "Fri Apr 16, Abe Martin Lodge. Colin asked for a third voice on Smolensk. I sided with Immy." },
        blocks: [
          { t: 'p', text: "“He should have stayed in Smolensk,” Wes said. “He didn’t, because he didn’t want to. That’s her whole argument and it’s right.”" },
          { t: 'p', text: "“The gentleman,” said Colin, “is quoting a paper in which he is a footnote.”" },
          { t: 'p', text: "“I’m allowed,” said Wes. “I’m in it.”" },
          { t: 'p', text: "Immy did not thank him. She looked at him as if he had passed her the salt correctly, which was better." }
        ] },
      { tag: 'The chair', text: "Side with the chair.",
        fx: { log: "Fri Apr 16, Abe Martin Lodge. Colin asked for a third voice on Smolensk. I sided with the chair." },
        blocks: [
          { t: 'p', text: "“There wasn’t any food in Smolensk,” Wes said. “There wasn’t anything. You can’t winter an army on a fire. I think he went on because there was nothing to stay for.”" },
          { t: 'p', text: "Immy turned her whole head and looked at him over her glasses, slowly, the way you look at a man who has brought a covered dish to the wrong funeral." },
          { t: 'p', text: "“Good,” she said. “Now I get to beat both of you. Thank you. It was getting lonely.”" }
        ] },
      { tag: 'Abstain', text: "Abstain, “as the date.”",
        fx: { log: "Fri Apr 16, Abe Martin Lodge. Colin asked for a third voice on Smolensk. I abstained, as the date." },
        blocks: [
          { t: 'p', text: "“I abstain,” Wes said. “As the date.”" },
          { t: 'p', text: "“The date is a coward,” said Immy, without heat, to Colin. “The date argued the exact opposite in December, in front of witnesses, and lost.”" },
          { t: 'p', text: "“The date is wise,” said Colin. “The date has to ride home on the bus with one of us.”" }
        ] }
    ] },
    { t: 'p', text: "It went on through the salad. Colin was very good; Wes had forgotten how good, because in the house Colin was mostly the chair, and a chair does not argue. He had the marches by heart, and the depots, and the bread ration in ounces, and once, at Borodino, he had her silent for a full minute while the table held its breath." },
    { t: 'p', text: "“And on the fifteenth,” said Colin, pressing, “he walked into Moscow and found it empty, and *that* was a supply problem, Miss Daugherty, a city of two hundred thousand people with nobody in it—”" },
    { t: 'p', text: "“The fourteenth.”" },
    { t: 'p', text: "Colin stopped." },
    { t: 'p', text: "“He came into Moscow on the fourteenth,” Immy said. She said it gently, as a kindness. “He slept in the Kremlin on the fifteenth. You’ve given me the bedroom and called it the gate.” She put down her fork. “And here is what he did on the fourteenth, Mr. President, before he came in, and it’s in your own witness. He stopped on a hill outside the city. He sat on his horse on that hill all afternoon, waiting for a deputation of the city’s great men to come out and hand him the keys. Like a painting he’d already ordered the frame for. And nobody came.” She spread her hands. “That is not a man thinking about grain. That is a man who wants to be *handed* something. That’s vanity. That’s all Smolensk ever was. He went on from Smolensk because he could already see himself on the hill.”" },
    { t: 'p', text: "There was a silence at the table of the specific kind that falls in a dugout when a ball is still in the air." },
    { t: 'p', text: "Colin took off the reading glasses he did not need. He looked at them. Then he took a pen out of his inside pocket, uncapped it, and on the back of his left hand, in small neat figures, he wrote *14 IX.*" },
    { t: 'p', text: "“Concedo,” said Colin Ambrose." },
    { t: 'p', text: "The table came apart. Somebody beat on it with the flat of his hand until the water glasses walked. Immy picked her fork back up and ate a crouton with great dignity, and only Wes, beside her, could see that her ears had gone red." },
    { t: 'card', kind: 'time', text: "7:40 PM" },
    { t: 'p', text: "Drew waited until the main course had been cleared." },
    { t: 'p', text: "He had been waiting, Wes knew, since February. When the plates were gone he cleared his throat in the treasurer’s way, once, as if entering a figure." },
    { t: 'p', text: "“Miss Daugherty. In what year did the Erie Canal open?”" },
    { t: 'p', text: "The table went quiet again, differently. Wes had warned her about this on the bus, in one sentence, with no history attached: *Drew will try the canal on you.* She had written it in the notebook under *THREATS.* She did not know about the Examination. She did not know about eleven minutes on a winter night in the chapter room, or 1819, or what *open* meant, or the book from the basement that had said both years on facing pages." },
    { t: 'p', text: "Immy looked at Drew for a long moment. Then she looked round the table, at all the faces turned toward her, too eager, every one of them with something it was trying not to say." },
    { t: 'p', text: "“I know what this is,” she said. “I don’t know what it is, but I know what it is.” She sat up straight. “Mr. President. I move to table the question.”" },
    { t: 'p', text: "The house roared. It was not a laugh; it was a whole room of men in ties making a noise at once, and somebody at the far table who had not heard the question roared because the near tables had. Rhett put both hands over his face. Sully, at the end of the bench, laughed so hard he had to hold his knee." },
    { t: 'p', text: "Drew had not moved. A faint color had come up into his long face." },
    { t: 'p', text: "“That’s my motion,” Drew said. “I made that motion.”" },
    { t: 'p', text: "“Then you’ll recognize it,” said Immy." },
    { t: 'p', text: "“Seconded,” said four people." },
    { t: 'p', text: "“The motion is in order,” said Colin, who had his chin in his hand with the ink on it, “and the chair, having been sufficiently humiliated for one evening, will put it. All in favor.” It carried. Drew voted for it himself, with great dignity, and wrote something on a napkin, and folded it, and put it in his breast pocket, and Anneliese patted his arm." },
    { t: 'p', text: "Tack came down the room then with a plate in each hand from the dessert table, and he set one down in front of Anneliese and the other in front of Immy, and stood back from it." },
    { t: 'p', text: "“Professor,” Tack said." },
    { t: 'p', text: "That was all. He went back to his own seat. But it was done, the way things Tack said were done, and by the time the coffee came round Teo was saying it, and Rhett was saying it with a flourish, and a pledge whose name Wes did not know came up behind her chair with the coffeepot and said, in real terror, “Professor, ma’am, cream?”" },
    { t: 'p', text: "“Ma’am is a bit much,” said Immy. “Yes. Thank you.”" },
    { t: 'p', text: "She lost the third one, and lost it completely, and it was the one she started." },
    { t: 'p', text: "Anneliese had been quiet all through dinner, in the way of a Kelley senior who has sat through a great many fraternity dinners and has a portable method for them. Immy, flush with Moscow, leaned across to her and said something gracious about the paperback on the bus, the one with the harbor on the cover, and then something about Lübeck being the capital of the Hanseatic League." },
    { t: 'p', text: "“It didn’t have a capital,” Anneliese said pleasantly." },
    { t: 'p', text: "“Well, the seat. The diet sat in Lübeck.”" },
    { t: 'p', text: "“When it sat. Which was when enough of the towns could be bothered to send someone. It had no treasury and no army and no officers. It didn’t really have members. It had towns that showed up.”" },
    { t: 'p', text: "Immy opened her mouth. She shut it. She opened it again. “The fleet—”" },
    { t: 'p', text: "“Borrowed. Town by town, war by war, and they argued about who’d pay for the ships before they’d sailed.” Anneliese ate a square of cake. “It’s the most beautiful thing about it. Three hundred years and nobody ever wrote it down what it was.”" },
    { t: 'p', text: "Immy sat back in her chair. She looked at Anneliese with the expression of a person who has been shown a door in her own house that she did not know was there." },
    { t: 'p', text: "“I have been wrong about Lübeck for two years,” she said, “and not one person told me.”" },
    { t: 'p', text: "“People are polite,” said Anneliese." },
    { t: 'p', text: "“I’m not. Never be polite to me. Tell me about the ships.”" },
    { t: 'p', text: "Anneliese told her about the ships. By the time the last plates went away the two of them had agreed on a book, and Immy had written its title on her own wrist in pencil because she had no paper, and Drew sat beside them with his clipboard, entirely content." },
    { t: 'card', kind: 'time', text: "9:15 PM" },
    { t: 'p', text: "Rhett found her at the edge of the fireplace room and asked her, very seriously, with a hand on his heart, to settle a bet: whether a toast was binding. If a man stood up at a dinner and drank to a thing, was he then obliged to it?" },
    { t: 'p', text: "Immy considered it with her coffee. “It depends,” she said, “on whether anyone wrote it down.”" },
    { t: 'p', text: "“Nobody writes anything down at a toast, darling.”" },
    { t: 'p', text: "“Then it’s oral tradition,” said Immy. “Which is binding forever and can never be proved.”" },
    { t: 'p', text: "Rhett looked at her with love. He went and stood on a chair." },
    { t: 'p', text: "He toasted for some time: the seniors by name, the alumni who had paid for the bus, the front, for making the weather interesting, Drew for the canal, Colin for conceding a city with honor. He toasted the Professor and the room rose to it. Wes had two beers in him over three hours and the room was very warm. And at the end, with the glass up and his voice dropping into the register Rhett kept for funerals and girls, he said:" },
    { t: 'p', text: "“And to absent furniture. To the Desk.”" },
    { t: 'p', text: "Half the room drank to it, laughing. The other half did not know what it meant and drank anyway." },
    { t: 'p', text: "Wes looked at his plate." },
    { t: 'p', text: "He did not decide to. He looked at the cake fork on the rim for as long as it took the room to put its glasses down. Then he looked up." },
    { t: 'p', text: "Immy was watching him from the fireplace with her coffee against her chest. She had not drunk. She was looking at him the way she had looked down both columns on the bus, the pencil not touching the page. Her hand moved toward her pocket, where a notebook would have been, if the notebook had not been in her tote, and the tote in a pile of luggage in the lobby. Her hand stopped. She did not ask anything. She drank her coffee." },
    { t: 'p', text: "At the bar a little after ten, waiting on a ginger ale for Sully, Rhett put an arm round Wes’s shoulders and spoke low and fond into his ear, with Immy well off across the room arguing with Teo about the Bulls." },
    { t: 'p', text: "“A fountain Tuesday,” Rhett said. “A professor Friday. And I’m told there’s a ballroom tomorrow. You’re on a *tour,* Kincaid.” He squeezed once. “Strand isn’t judging. Strand is *in awe.*”" },
    { t: 'p', text: "Sully took his ginger ale off the bar. He did not say anything about it. He looked at Wes over the rim of the glass." },
    { t: 'p', text: "“Sixty-three,” Sully said. “Drink water.”" },
    { t: 'p', text: "Down the bar, Tack was looking at him: the look he gave a man driving too fast on a road Tack did not own. Seen, not his business, filed. Wes asked the bartender for water." },
    { t: 'card', kind: 'location', text: "The fireplace room · 10:20 PM" },
    { t: 'p', text: "She danced the way she argued: early, all of her, and without checking who was watching. She had taken her shoes off and put them on the hearth and danced in the gray wool socks, on the wide old boards, and Rhett, who had a policy about shoes at formals, inspected the socks and allowed them." },
    { t: 'p', text: "“This is the second dance of my life,” she told him over the music, with her hands on his shoulders, not quite in time. “I’m twenty years old, and the first one was in a gymnasium in Madison with a boy who’s a dentist now.”" },
    { t: 'p', text: "“Was he a good dancer?”" },
    { t: 'p', text: "“He was a *terrible* dancer. He’s a very good dentist. People are allotted one thing.” She stepped on his foot on purpose, to see what he would do. “You’re a passable dancer. I haven’t decided about your other thing.”" },
    { t: 'p', text: "He laughed. He laughed more in that hour, by the stone fireplace with thirty men loosening their ties, than he had since the lake. It was a fact, and he noticed it once, the way you notice that the rain has stopped, and did not hold it up against anything." },
    { t: 'p', text: "Colin danced once with Immy, a box step from another century, and told her she was welcome at any dinner of the house, with or without Kincaid. “Without,” said three brothers, from the wall. Immy said she would consider it and wished to see the minutes." },
    { t: 'card', kind: 'time', text: "11:05 PM" },
    { t: 'p', text: "The cabin keys hung on a board by the lodge door, numbered, each on a wooden paddle, and the cabins had been drawn by lottery out of Drew’s hat. Theirs was the last one on the lane." },
    { t: 'p', text: "Immy did not wait for him to get it. She went to the board in her stocking feet with her shoes in one hand, reading the numbers, and found theirs, and took the key off the hook herself, and held it up for him like a find." },
    { t: 'set', fx: { flag: { immyFormal: true } } }
  ],
  next: 'fun_i_do'
});
