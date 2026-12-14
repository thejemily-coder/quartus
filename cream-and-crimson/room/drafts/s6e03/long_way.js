// S6E03 long_way — "The Long Way" — TIER-1 ★ (DECISIONS S6E03-4c, -14: Wednesday's late walk after the L.; rail-bed level, angrier). Group A. sc 15, target 1,700.
// Wed Sep 15, 2010, 11:20 PM to Thu Sep 16, 12:35 AM. Late walk #8. North from the top of Jordan to the grass lots by the stadium, empty.
// Reads s6LLooked (twice | once): separate text; the L. is NOT explained and he does not guess. [SEALED]
// c6 s6e03c6_walk (first | wait | word) -> s6WalkEight; caroline.bond +1 on any (guarded < 45). Sets s6LateWalk8.
// K11: two long kisses, standing in the open; hands OVER clothes (hers inside his jacket on his shirt; his over the sweater). Her "Wes" x1, into his collar.
// FIXED: "I am angry when I wake. I am angry at the desk. And then you come into a room and I should like to be touched, and I am angry about that."
//        "We are grown people in a parking lot." / "I am not less—" (unfinished; narration does not finish it) / *Eight.*
// NEVER: the L. explained; hands under clothes; a rule; Reid; the cookout's guest list (she does not ask who came).
PART('long_way', {
  title: "The Long Way",
  location: "Bloomington · north of Seventeenth, the grass lots by the stadium",
  time: 'Wed Sep 15, 2010 · 11:20 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "She was at the top of Jordan at twenty past eleven, where the row ran out. She stood under no lamp in particular. When she saw him she began to walk, north, and he caught up with her at the crossing. There was a yard between them." },
    { t: 'p', text: "There was a moon. It was half of one, low in the southwest and going down, the color of a peach pit. On the rail bed a week ago there had been none at all, and he had known her by a white shirt. Tonight he could see her face. Their shadows went ahead of them on the pavement, long and faint, a yard apart. She had the gray sweater on, and her hands in the pockets of her skirt, and she was walking fast." },
    { t: 'p', text: "He walked fast with her. On the student station a girl he knew was on the air until one. Neither of them had a radio, and he did not think of it until afterward." },
    { t: 'p', text: "They went by the last house on the row. Two boys were carrying a couch up its front steps at half past eleven at night, and arguing about the angle. Neither boy looked round." },
    { t: 'p', text: "“I have the faculty council tomorrow,” she said. “Twenty inches, on an agenda.”" },
    { t: 'p', text: "“What’s on it?”" },
    { t: 'p', text: "“Item four is a motion to consider whether item three was properly before them in April.”" },
    { t: 'p', text: "“That’s not a real item.”" },
    { t: 'p', text: "“I have improved it very slightly.”" },
    { t: 'p', text: "They crossed Seventeenth. The stadium stood up on the left with its lights off, as big as a hill." },
    { t: 'p', text: "“Seventeen minutes,” he said. “She’s got it in her watch.”" },
    { t: 'p', text: "“She will have it in her watch at his funeral. She will mention it to the widow, very kindly, over the ham.”" },
    { t: 'p', text: "“Lincoln’s not going to have a widow. He’s going to have an executor.”" },
    { t: 'p', text: "“With a seconder.” She did not smile. He heard her not smile, which was nearly as good. “Was the cake eaten?”" },
    { t: 'p', text: "“All of it. It was a smug cake.”" },
    { t: 'p', text: "“A cake cannot be smug.”" },
    { t: 'p', text: "“It sat on the counter and it didn’t lean. Everything else in that kitchen leaned.”" },
    { t: 'p', text: "“That is not smugness. That is four eggs and a level oven.”" },
    { t: 'p', text: "“Whose oven?”" },
    { t: 'p', text: "“Mrs. Pemberton’s. I was supervised. She stood at my elbow with a spatula and told me about 1964.”" },
    { t: 'p', text: "She asked nothing else about the cookout. For ten minutes it was the best talk they had had since Thursday. It was about nothing, and that was on purpose. Each of them knew that the other was doing it on purpose. He did not find that it spoiled it." },
    { t: 'p', text: "North of the stadium the pavement gave out into the grass lots. On six Saturdays a year they were full of cars. Tonight they were forty acres of mown field with gravel lanes ruled across them and a light pole here and there. Half the poles were dark. The grass had had no rain since August. It gave under their shoes like paper." },
    { t: 'p', text: "She stopped in the middle of one. The nearest lit pole was forty yards off. He went on a step, and stopped too, and turned round." },
    { t: 'if', cond: "f.s6LLooked === 'twice'", then: [
      { t: 'p', text: "“You read my book this afternoon,” she said." },
      { t: 'p', text: "“I saw a letter.”" },
      { t: 'p', text: "“You did. You did not ask. I noticed that you did not.”" },
      { t: 'p', text: "She did not tell him. He waited, in case there should be more. There was no more. She had set the fact down between them on the grass, and she left it there, and he did not pick it up." }
    ], else: [
      { t: 'p', text: "“You were very careful with my book this afternoon,” she said." },
      { t: 'p', text: "“It’s your book.”" },
      { t: 'p', text: "“It is.”" },
      { t: 'p', text: "She did not tell him. He had looked at a ribbon that afternoon instead of at a page, and she had seen him choose the ribbon. That was all either of them said about it." }
    ] },
    { t: 'p', text: "She took her hands out of her pockets." },
    { t: 'p', text: "“I am angry when I wake,” she said. “I am angry at the desk. And then you come into a room and I should like to be touched, and I am angry about that.”" },
    { t: 'p', text: "She said it standing still, at her ordinary pitch, with the half moon on one side of her face. She might have been giving three facts to a city editor. Her hands were open at her sides. There was a yard of dead grass between them." },
    { t: 'choice', id: 's6e03c6_walk', style: 'action', prompt: "An empty lot, a yard of grass. She has said it, and she has stopped walking.", options: [
      { tag: 'First', text: "Close the yard.",
        fx: { flag: { s6WalkEight: 'first', s6LateWalk8: true }, log: "Wed Sep 15. In the grass lots by the stadium she told me what she was angry about. I went to her." },
        blocks: [
          { t: 'p', text: "He closed the yard. It took two steps, and the grass was loud under both of them. She watched him come. She did not help, and she did not step back." }
        ] },
      { tag: 'Wait', text: "Hold still. Make her come the last foot.",
        fx: { flag: { s6WalkEight: 'wait', s6LateWalk8: true }, log: "Wed Sep 15. In the grass lots by the stadium she told me what she was angry about. I made her come the last foot." },
        blocks: [
          { t: 'p', text: "He stayed where he was. It cost him something, and he let it cost. She looked at him across the yard for as long as she could stand to." },
          { t: 'p', text: "“You are impossible,” she said, and came the last foot herself." }
        ] },
      { tag: 'Push', text: "“Say it, then.”",
        fx: { flag: { s6WalkEight: 'word', s6LateWalk8: true }, log: "Wed Sep 15. In the grass lots by the stadium she told me what she was angry about. I asked her to say it." },
        blocks: [
          { t: 'p', text: "“Say it, then.”" },
          { t: 'p', text: "“I have just said it.”" },
          { t: 'p', text: "She had. He had wanted to be given it twice, and she had seen that he did, and she was not going to give it. She looked at him as at a man who has asked for a receipt. He went to her." }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "There was nothing to put her back against. On the rail bed there had been a steel box, and in the newsroom a desk. Here there was a quarter mile of grass in every direction, and the two of them stood up in the middle of it like a pair of posts." },
    { t: 'p', text: "She kissed him. Her hands went inside his jacket and took hold of his shirt at the ribs, both fists. She pulled him in by it until there was nothing left to pull. It was long. He had her by the waist, and then his hands went up her back, over the sweater. He could feel the wool move on her shoulder blades, and the heat of her under it. He put one hand into her hair. He had her jaw in the other. She kissed him as she had on Saturday, as if she had a point to make, and then she seemed to lose the point, and she went on without one." },
    { t: 'p', text: "She broke it to breathe. She did not let go of the shirt." },
    { t: 'p', text: "The second was the harder. She came up into it on her toes. He felt her teeth, and the whole length of her against him, and her knuckles turning in his shirt. He went down to her throat. There was a place under her ear, at the side, where he had put his mouth a week ago in the dark. He put it there now. Her pulse was going hard against his lips. Her head went back to let him, and he stayed, and she made the low sound, and her fists pulled." },
    { t: 'p', text: "“Wes,” she said, into his collar. It was half a complaint. It did not seem to be a complaint about anything he was doing." },
    { t: 'p', text: "He said nothing back. He had his mouth on her throat, and he kept it there. Her hands opened on his ribs, flat, and closed again." },
    { t: 'p', text: "It did not go under anything. Her sweater stayed down, and his hands stayed on the outside of it. Her hands were inside his jacket and outside his shirt. It had been the same on the rail bed. It was harder to keep it there tonight than it had been a week ago. He kept it there. So did she." },
    { t: 'p', text: "Then a car turned onto the road at the far end of the lots." },
    { t: 'p', text: "Its lights came across the grass, low and white, and every dry blade stood up in them with a shadow. She had let go of him before the beam got halfway. They stood a yard apart. They were two people in a field, looking at nothing. The lights went over their legs and on along the gravel. The car went down toward Seventeenth and was gone." },
    { t: 'p', text: "She laughed once. There was no pleasure in it." },
    { t: 'p', text: "“We are grown people in a parking lot,” she said." },
    { t: 'p', text: "“It’s a field.”" },
    { t: 'p', text: "“It is a parking lot six days a year, and I am counting those.”" },
    { t: 'p', text: "She put her hair right with both hands and began to walk. He walked with her. The yard was back between them. His shirt was pulled out of shape at the ribs, in two places, and he left it so." },
    { t: 'p', text: "They went back down past the stadium and across Seventeenth without saying much. It was not a bad quiet. It was not Thursday’s either, in the car. She was still angry. He could have pointed to it. It was walking down the street on her other side, and she had walked out with him at eleven at night all the same, the long way, and it had come too." },
    { t: 'p', text: "“You are going to ask whether that helped,” she said, at the corner of Seventeenth." },
    { t: 'p', text: "“I wasn’t.”" },
    { t: 'p', text: "“It did not. I should like that on the record. It did not help in the least, and I should do it again within the hour.”" },
    { t: 'p', text: "“That’s on the record.”" },
    { t: 'p', text: "“Do not sound pleased. You have nothing to be pleased about.”" },
    { t: 'p', text: "He was not pleased. He did not know a word for what he was. He had a girl beside him who had been angry with him for six days and had put her hands inside his coat anyway, and had told him so both times." },
    { t: 'p', text: "At the top of Jordan she stopped. This was where they parted. Their houses were both down the row from there, on opposite sides of it. The moon had gone behind the roofs." },
    { t: 'p', text: "“I am not less—“ she said." },
    { t: 'p', text: "She stopped. He watched her decide against the rest of it. Her mouth closed, and she looked down the row at the porch lights, and began again with another sentence." },
    { t: 'p', text: "“I shall call tomorrow. After the desk. It will be late.”" },
    { t: 'p', text: "“I’ll pick up.”" },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'p', text: "She went down her side of the street. He gave her the length of the block and went down his. He had four words of hers, and they had no end on them. He did not put one on." },
    { t: 'card', kind: 'time', text: "12:35 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Eight.", time: 'Thu 12:35 AM' },
      { from: 'wes', text: "eight.", time: 'Thu 12:36 AM' }
    ] },
    { t: 'p', text: "He read it on his own porch steps. Up the row and across, the lamp behind the linen shade was on. He sat and looked at it until it went out." }
  ],
  next: 'debits'
});
