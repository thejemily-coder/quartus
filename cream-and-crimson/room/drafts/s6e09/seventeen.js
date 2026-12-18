// S6E09 seventeen — "Room" — TIER-1 (sc 16; Group B; target ~3,000). DECISIONS S6E09-8, -9. [X, quiet]. PIPER NIGHT 17.
// Sat Oct 23, 3:30 PM – Sun Oct 24, 12:15 AM. Nana Lou's house, 16th Street (the white house, green awnings, the checkered mailbox).
// The glider ("Both links."); CUTAWAY Dani's invitational (exterior; "The witness was too good."; the empty chair; no text to Wes); the ONE
// garage photo (both hands on the fender; "Veto?"); Reid's like and text (m13; radar -1); supper at 5:30 and the seven ("He's got room.");
// the spare room; NIGHT 17, silent, slow, full, adults; "It's not supposed to be this nice." / "Less."; "I'm glad I'm here."; CUTAWAY the porch
// at midnight ("I'm happy, Nana." / "Mm-hm." / "Means I heard you.").
// m13 s6e09m13_reid (fender | thanks) -> s6e9Reid. Fixed: s6DaniTooGood; s6GaragePhoto; s6PiperSeventeen; piper.nights SET 17;
// piper.closer +1 (< 20); reid.radar -1 (> 0).
// KNOWLEDGE / CLOCK FIXES vs the sheet: (1) opens 3:30 (the game ended 3:10; see the_garage); the invitational cutaway is stamped 3:40;
//   (2) the chenille spread and the die-cast cars are in PIPER'S room (Jun 19); the spare room gets a quilt and an iron frame; (3) she HAS gone
//   silent in this house before (Jun 19: announced, lamp on, the house empty): tonight is told against that, not as a first; (4) Nana Lou scored
//   "lunch to a boy on a job site" a seven in July, so Piper says he is tied with a sandwich; (5) Dani is the nurse who saw nothing (her own text).
// NEVER: Nana Lou catching them, or farce; what "Mm-hm" means; Piper asking about Thursday; Caroline seeing the photo today; "I love you" or its
// shape; Dani's cutaway inside the sex scene; a real tournament, judge or score.
PART('seventeen', {
  title: "Room",
  location: "Speedway · Nana Lou’s house, 16th Street",
  time: 'Sat Oct 23, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "It was the white house with the green awnings and the checkered mailbox. He had sat on its porch once, in June, when there was nobody in it to see him." },
    { t: 'p', text: "Piper went in ahead with the bags. He stopped on the porch and looked at the glider. Then he sat down in it, on purpose, and set it going with one foot against the rail. It swung out and back. The chain did not make a sound." },
    { t: 'p', text: "“Both links,” Nana Lou said, through the screen door. He had not known that she was there. When he turned his head there was only the screen, and behind it a kitchen the color of butter." },
    { t: 'card', kind: 'time', text: "CUTAWAY · 3:40 PM · Bloomington, a classroom got up as a courtroom" },
    { t: 'p', text: "The desks had been pushed against the windows. A table at the front had a state flag behind it on a stand that did not belong to the room. A chair beside it faced the other chairs, and Dani Castellano sat in that one with her knees together and her hands in her lap." },
    { t: 'p', text: "She wore a cardigan that was not hers. A girl on the fourth floor had lent it, because the nurse would own a cardigan. She wore a hospital badge that she had made at the front desk on Thursday, with the laminator. She had been on the stand for eleven minutes, and for eleven minutes she had not been from Merrillville. The voice was softer than her own, and slower, and came from somewhere south of Kokomo. It said *I couldn’t tell you* where Dani would have said *I got no idea.*" },
    { t: 'p', text: "The boy cross-examining her was a junior from a school with a better tie. He had been at it for six minutes. He asked her whether it was her testimony that in a twelve-hour shift she had not once looked down the hall." },
    { t: 'p', text: "The nurse looked at him. She paused, and it was a liar’s pause, exactly. It was a half second too long. In it a person decides what to say, and decides to be sorry about it. She looked at him as if she wished very much that she could help." },
    { t: 'p', text: "“I was charting,” the nurse said. “I’m real sorry. I wish I’d looked.”" },
    { t: 'p', text: "He tried the hall again from the other end. He tried the clock. He tried her sister in Hobart, which was in her affidavit, and she told him about her sister’s hip until the timekeeper held up a card. He sat down." },
    { t: 'p', text: "The presiding judge was a local attorney with a legal pad and a Saturday face. He gave his comments at the end, to both tables, and he came to the defense’s second witness last. He said it as a complaint." },
    { t: 'p', text: "“The witness was too good,” he said. “I’d have believed her, and I had the case file.”" },
    { t: 'p', text: "Her captain wrote that down and underlined it, as a win. There was some laughing. Dani did not laugh. She had her own face back, and she looked past the judge at the second row. There was an empty chair in it, on the aisle. She had not saved it, and she had not expected anybody to be in it. She looked at it for about as long as it takes to read a line of a log. Then she looked down at her own notes and squared them with the edge of the table." },
    { t: 'set', fx: { flag: { s6DaniTooGood: true } } },
    { t: 'card', kind: 'time', text: "4:40 PM · the porch" },
    { t: 'p', text: "Piper came out with two Cokes in bottles and sat down against him on the glider with her feet up. She had showered. She smelled of her grandmother’s soap, and there was still grease in the creases of her knuckles." },
    { t: 'p', text: "“Count’s been taken,” she said, of the Cokes. “She watched me open the icebox. I held up two fingers like I was buying them.” She had her phone out in the other hand. “I’ve got something. You get a look first.”" },
    { t: 'p', text: "She turned the screen to him. It was the shop, from the back of the bay. She had taken it when he was not looking. He stood half turned away beside the stock car with both hands on the fender, holding it. His head was down, and he was watching Ricky’s bolt. The boombox on the shelf behind him was out of focus. His sleeves were shoved up. He could see the calluses. He could see the knuckle." },
    { t: 'p', text: "He had not known that he looked like that. He looked like a man doing what he had been told, and glad of it." },
    { t: 'p', text: "“Veto?” Piper said." },
    { t: 'p', text: "It was a courtesy, and he understood that it was also a test, and that she knew he understood. A photograph on her page went to forty girls and a radio station and everybody either of them knew." },
    { t: 'p', text: "“No veto.”" },
    { t: 'p', text: "“*No veto,*” she told the street, and typed with her thumbs. She showed him the caption before she sent it. It said *rookie orientation.* It was up at 4:44." },
    { t: 'set', fx: { flag: { s6GaragePhoto: true } } },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
      { from: 'Facebook', text: "Piper Stroud tagged you in a photo.", time: 'Sat 4:44 PM' },
      { from: 'Facebook', text: "Reid Halloran likes Piper Stroud's photo.", time: 'Sat 4:51 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'Reid', text: "GARAGE KINCAID. who let you near a car", time: 'Sat 4:53 PM' }
    ] },
    { t: 'choice', id: 's6e09m13_reid', style: 'phone', app: 'sms', thread: 'Reid', time: 'Sat 4:55 PM', prompt: "Reid: *GARAGE KINCAID. who let you near a car*", options: [
      { tag: 'Joke', text: "*i held a fender. it's a start.*", sms: "i held a fender. it's a start.",
        fx: { flag: { s6e9Reid: 'fender' }, log: "Sat Oct 23, Speedway. Reid liked Piper's garage photo and texted. I told him I held a fender." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'Reid', text: "FENDER KINCAID!! dinner. care's picking a date. i'm serious", time: 'Sat 4:56 PM' }
          ] }
        ] },
      { tag: 'Plain', text: "*her dad did. once.*", sms: "her dad did. once.",
        fx: { flag: { s6e9Reid: 'thanks' }, log: "Sat Oct 23, Speedway. Reid liked Piper's garage photo and texted. I told him her dad let me near the car, once." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'Reid', text: "you met the DAD. brother k!! dinner. care's picking a date. i'm serious", time: 'Sat 4:56 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['reid.radar'] || 0) > 0", then: [ { t: 'set', fx: { stat: { 'reid.radar': -1 } } } ] },
    { t: 'p', text: "“Halloran,” Piper said, reading her own screen. “Seven minutes. He’s my fastest like. He beat Jo.” She drank some Coke. “He’s a happy guy, huh.”" },
    { t: 'p', text: "“He’s the happiest guy I know.”" },
    { t: 'p', text: "He put the phone in his pocket. Reid’s like was how a photograph of his hands would get to a BlackBerry on Jordan Avenue, and Wes, who was not her friend on Facebook, did not think of it." },
    { t: 'card', kind: 'time', text: "5:30 PM" },
    { t: 'p', text: "Nana Lou ate at five-thirty. The table was set at twenty past, and Mick’s truck was in the drive at twenty-eight past. He came in the back door washed, in a clean shirt. It was the same shirt in a later edition, gray, with the sleeves buttoned." },
    { t: 'p', text: "She said grace herself, and it was short, and it mentioned the pot roast by name. Then she passed things to the left. There was the roast, and carrots cooked with it, and green beans with bacon, and rolls under a dish towel. Mick ate as he worked. He did not hurry and he did not look up. Wes ate everything that came by him, and said it was good, once, and meant it. She watched him say it." },
    { t: 'p', text: "The talk at that table was hers. She scored as she went, and nobody took any notice of it." },
    { t: 'p', text: "“That roast’s an eight,” she said. “I let it go ten minutes. I knew it when I did it.” The new preacher was a five. He was a nice young man and he read his sermons off a telephone. A restaurant in Brownsburg where her sister had taken her for her birthday was a two, and the two was for the parking. She buttered a roll. She did not look at Wes when she said the next thing. “Seven.”" },
    { t: 'p', text: "Piper’s fork stopped. “*Seven!*”" },
    { t: 'p', text: "“He’s got room. I don’t leave room on people I’m done looking at.”" },
    { t: 'p', text: "“Lunch got a seven. In July. You gave a *sandwich* a seven, he’s tied with a sandwich.”" },
    { t: 'p', text: "“The sandwich is done. It’s got no room at all.” Nana Lou ate some of the roll. “Pass your father the beans.”" },
    { t: 'p', text: "“Mm-hm,” Mick said to his plate. Wes could not tell whether it was about the beans." },
    { t: 'p', text: "Afterward he washed. He had not asked. He got up when she did and took the dish towel off the rolls, and she looked at the towel and at him and gave him the sink. He washed the glasses first and the roasting pan last, as his mother did, and he rinsed in hot water. She dried, and held each glass up to the window before she put it away. Piper sat on the counter where she was plainly not allowed to sit, and said nothing for once, and watched them." },
    { t: 'p', text: "“Nine,” Nana Lou said, hanging up the towel. “The washing. Not you.”" },
    { t: 'p', text: "Mick went home at seven. At the back door he put two fingers on top of his daughter’s head, briefly, as a man does to check that a thing is seated. He nodded at Wes, once. Then the truck started." },
    { t: 'p', text: "At a quarter to nine Nana Lou stood in the back hall with a hand on each doorframe and stated the arrangements. He was in the spare room, on the left. Piper was in her own room, on the right, where she had been since she was six. The bathroom was at the end. The board outside the bathroom talked, and had talked since Eisenhower, and she had never had it fixed because she liked to know. She went to bed at nine. She said good night to each of them by name and shut her door." },
    { t: 'card', kind: 'time', text: "10:40 PM · the spare room" },
    { t: 'p', text: "The spare room had a twin bed with an iron frame, painted white, and a quilt in a pattern of rings. There was a sewing machine under a cover, and a window that looked out under the awning at the street. He lay on top of the quilt in his jeans with the lamp on and did not pretend to himself that he was going to sleep." },
    { t: 'p', text: "The door opened without the latch making any sound. She had held it." },
    { t: 'p', text: "Piper came in on the outside edges of her bare feet. She had crossed the hall next to the wall, where the boards were nailed. She wore a T-shirt to her thighs, from a Five Hundred that had been run before she was born, gone thin as a handkerchief. She shut the door as she had opened it. She came to the bed and reached past him and turned off the lamp." },
    { t: 'p', text: "The streetlight came in under the awning and lay across the quilt. He could see her face in it. She put one finger on her own lips, and then on his. Then she opened her other hand and showed him the condom in it." },
    { t: 'p', text: "She had gone quiet in this house once before, in June, across the hall. That had been a program. She had announced it in a doorway with her hand on the switch, and she had kept it up all night for a dare, with the lamp on, in an empty house. Tonight she announced nothing. There was a wall, and her grandmother’s bed was on the other side of it. She could not call any of this. She had no voice to stand behind, and no bit. All that was left in the room was her face, and she let him have it." },
    { t: 'p', text: "They undressed without standing up. She lifted the shirt over her head slowly, so that it would not rustle. He got out of his jeans an inch at a time, and at the buckle she put her hand flat over it to keep it from ringing. She was laughing, with no sound at all, with her eyes. She lay down against him on the narrow bed, skin to skin. The iron frame gave one small tick and was still. They both waited. Nothing came through the wall." },
    { t: 'p', text: "He kissed her. It went on for a long time, because nothing else could be hurried. He had his hand in her hair and then down the length of her back. She was warm all along him. She breathed through her nose, carefully, and he could feel her heart going fast against his ribs. Her face was calm, but that was not. She took his hand and drew it down between her legs. She was wet already. He stroked her slowly with two fingers, and slid them into her. Her mouth came open against his jaw and nothing came out of it." },
    { t: 'p', text: "She put the condom on him by feel, under the quilt. She did it without a joke, and it took her a while, because her hands were not quite steady. Then she lay back and drew him over her. She guided him with her hand, and he went into her as slowly as he had ever done anything. He went an inch, and then another. He held his weight on his arms so that the springs took it by degrees. When he was all the way in her she shut her eyes. Then she opened them and kept them open." },
    { t: 'p', text: "They hardly moved. If he drew back more than a little the frame spoke, so he did not draw back. He stayed deep in her and rocked, with his hips only. It was a slow press and release that the bed did not hear. She was tight and slick around his cock, and so hot that he felt it in his teeth. She met every press with a tilt of her own. It was small and exact, and it found the place she wanted and stayed on it. Her knees came up along his sides. She watched him the whole time from four inches away, in the gray light. She was not doing a face. He had never seen her without one for so long. Her face was very young and serious, and a little astonished." },
    { t: 'p', text: "Her breath began to catch. She took his hand off the pillow and laid it over her own mouth, and pressed it down, and nodded. He kept it there. He felt her breathe against his palm, hot and fast, and felt the sounds she was not making. When that was not enough she pushed his hand away and put her own there. She bit the heel of it. He got his freed hand under her and held her up into him and kept the same slow, deep rock. He did not speed up. On Sunday she had told him that she lied about that." },
    { t: 'p', text: "She came without a sound. Her whole body locked and shook under him, and she pushed her face into the side of his neck and held it there with her eyes wide open. He felt her come around him in long hard pulls, over and over, and none of it got out of her but breath. Her knees closed on his ribs and held him still, all the way in her. He came like that, held, with his mouth on her hair and his jaw shut. He kept the sound in his chest. It was the hardest thing he had done all day, and the best." },
    { t: 'set', fx: { setStat: { 'piper.nights': 17 }, flag: { s6PiperSeventeen: true } } },
    { t: 'p', text: "They lay with their foreheads together. The frame ticked once as it let them down. In the next room nothing moved." },
    { t: 'p', text: "After a while her lips moved against his cheek. It was the least voice he had ever heard her use. It was hardly more than the shape of the words." },
    { t: 'p', text: "“It’s not supposed to be this nice,” Piper whispered. “I had a plan for how nice it’d be.”" },
    { t: 'p', text: "“What was the plan?”" },
    { t: 'p', text: "“Less.”" },
    { t: 'p', text: "He put his arms around her and held her. She was small, and damp at the temples, and her heart had not come down yet. He liked her. He lay in her grandmother’s spare room and let that be all the way true. He liked her quickness and her nerve. He liked it that she had held a belt buckle quiet with the flat of her hand. At this hour on Thursday he had been in a parked car at a quarry gate with his hand inside another girl’s clothes, and he had chosen it, with his eyes open." },
    { t: 'p', text: "There were words that he could not say to her, and he did not go near them. He said the one that was so." },
    { t: 'p', text: "“I’m glad I’m here.”" },
    { t: 'p', text: "She drew her head back an inch to look at him. She looked for a while. Then she nodded, twice, and put her face back against his neck, and he felt her smile there." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "At half past eleven she got up. She put on the old shirt and stood a second at the door, listening to the house. Then she went back across the hall along the wall, where the boards were nailed. He heard nothing at all, and then, very faintly, her own door." },
    { t: 'card', kind: 'time', text: "CUTAWAY · 12:02 AM · the porch" },
    { t: 'p', text: "Nana Lou was not asleep. She sat in the glider in a quilted housecoat, with a Coke in a bottle, and kept the glider going with one slippered foot. The street was empty. South across Sixteenth, the Speedway lay dark behind its fences, and there was one red light on a pole." },
    { t: 'p', text: "The screen door opened. Piper came out in the T-shirt, with a blanket around her shoulders, and sat down beside her grandmother and pulled her feet up. Nana Lou held out the Coke without looking. Piper took a drink of it and gave it back." },
    { t: 'p', text: "Neither of them mentioned the board outside the bathroom. It had not talked, and both of them knew why. The glider swung out and back." },
    { t: 'p', text: "“I’m happy, Nana,” Piper said." },
    { t: 'p', text: "“Mm-hm,” Nana Lou said." },
    { t: 'p', text: "It had two syllables, and the second went up. It was her son’s, exactly, or his was hers. Piper had heard it over engines all her life, and she turned her head." },
    { t: 'p', text: "“What’s that mean?”" },
    { t: 'p', text: "“Means I heard you.”" },
    { t: 'p', text: "Nana Lou drank some of her Coke and looked at the red light. Piper waited for the rest. It did not come. After a while she put her head down on the shoulder of the housecoat. The old woman kept the glider going with one foot, and the chain did not make a sound." }
  ],
  next: 'sunday_calls'
});
