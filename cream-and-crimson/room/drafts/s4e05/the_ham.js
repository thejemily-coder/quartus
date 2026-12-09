// S4E05 the_ham — "Whatever It Was" — TIER-1 (Group C; Kelsey present). Easter Sun Apr 4, 1:00 – 3:10 PM.
// The Arnett dining room (every leaf in; Brody under the table), then the kitchen sink. Mamaw Jean's grace: eleven words (count only).
// c12 s4e5c12_mamaw: "What are your intentions, honey?" (ANSWER canon "To be good to her, ma'am." -> "Good. Eat." / JOKE "To finish this
// ham." -> "Then finish it."). On both roads he cannot finish the plate; Pam notices: "Wes. You didn't finish." "I'm full, ma'am. It's
// really good." "Mm." Later the foil plate: WES — EASTER — EAT THIS. c11 s4e5c11_towel at Pam's sink, 2:40: Pam washes, hands him the
// towel; "Whatever it was, I'm glad." on every road (THANKS canon "Thank you, ma'am." -> "Don't thank me. Dry." / MOSTLY "It was mostly my
// fault." -> "*Mostly.*" / QUIET: dries and nods -> her elbow). Kf +1 (fixed). The weight of her gladness on the lie is in his hands on
// the plate, not in a paragraph. Pam knows only "a big fight they got through" (Kelsey: "it's mine"). Not used: "You dry like a deputy",
// "thirty years", "Well, that's not nice", "Pam. Eat." Rick's optional watch line cut.
PART('the_ham', {
  title: "Whatever It Was",
  location: "Franklin · the Arnetts’ dining room, then the kitchen sink",
  time: 'Sun Apr 4, 2010 · 1:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The table had every leaf in it. It ran from the dining room through the doorway and a foot into the front room, where a card table had been butted up against the end of it and covered with the same cloth so you could not see the join unless you were four and under it, which Brody was, for most of the meal, among the shoes." },
    { t: 'p', text: "Twelve, counting Kenzie in the high chair and Brody under the table. Wes counted them because he counted things. The ham sat in the middle on a platter that had been Mamaw Jean’s mother’s, scored in diamonds with a clove in every one, glazed to the color of a good saddle; around it there was everything else in the county. The deviled eggs from last night, the ones that had survived. Green beans with bacon. A sweet potato thing with marshmallows that Pam said was Amber’s and Amber said was Pam’s. Rolls. Two kinds of pie waiting on the sideboard under dish towels, as if they might get away. Ellen’s lily had come home from church and was on the sideboard too, beside the pies, presiding." },
    { t: 'p', text: "Mamaw Jean said grace. It was eleven words. He counted them, and it was eleven again, the same eleven, and he found he had been waiting to see if it would be." },
    { t: 'p', text: "Then twelve people talked at once. Butler, still, all of it: the free throws, the rebound, the one field goal, what Brad Stevens’s face had done, which was nothing, and how that was the scariest thing about him. Duke tomorrow night. Cody had a theory about Duke that involved the word *soft* and was howled down by the whole card-table end. Tyler said “Duke,” once, darkly, and nothing else. Kelsey told the sandwich story to the people who had been in the room for the sandwich, doing Mamaw’s voice, and Mamaw Jean ate her ham and let her." },
    { t: 'p', text: "It was loud and warm and the windows were open a crack for the first time that year, and the air coming in smelled like cut grass from somebody’s first mow. Kelsey had her foot on his under the table. Every so often she pressed down on it, for no reason, just to check it was there." },
    { t: 'p', text: "He ate. He made himself. He got through the ham and some of the beans, and then he was cutting the ham smaller instead of eating it, and moving the sweet potatoes from one side of the plate to the other, and he did not know why, because it was very good and he had been looking forward to it since March, and his body had simply decided, somewhere in the last week, without consulting him, that it would rather not." },
    { t: 'p', text: "There was a lull. There is always one, at a big table, a moment when everybody happens to be chewing at once, and in it Mamaw Jean put her fork down on the rim of her plate and turned in her chair and looked up at him beside her." },
    { t: 'p', text: "“What are your intentions, honey?”" },
    { t: 'p', text: "The table heard it. All of it. The card-table end heard it a second late, the way the kitchen television heard things, and went quiet too. Kelsey said “*Mamaw,*” in a voice that went straight up through the ceiling, and put her face in her napkin." },
    { t: 'choice', id: 's4e5c12_mamaw', style: 'dialogue', prompt: "*“What are your intentions, honey?”*", options: [
      { tag: 'Answer', text: "“To be good to her, ma’am.”",
        fx: { flag: { s4e5Mamaw: 'answer' }, log: "Easter dinner. Mamaw Jean asked my intentions. I said to be good to Kelsey." },
        blocks: [
          { t: 'p', text: "He did not look at the table. He looked at Mamaw Jean, because she had asked." },
          { t: 'p', text: "“To be good to her, ma’am.”" },
          { t: 'p', text: "It came out plain. He had not prepared it. It was his mother’s word, *good*, the one she said at car windows; he heard it go by in his own voice and did not know where else he would have got it." },
          { t: 'p', text: "Mamaw Jean looked at him a while, the way she had looked at the cuff." },
          { t: 'p', text: "“Good,” she said. She picked her fork back up and pointed it, very slightly, at his plate. “Eat.”" },
          { t: 'p', text: "Kelsey came up out of the napkin pink to the hairline. Down the table Lindsay was looking at her own plate with great concentration, and Pam had her hand flat on her chest." }
        ] },
      { tag: 'Joke', text: "“To finish this ham.”",
        fx: { flag: { s4e5Mamaw: 'joke' }, log: "Easter dinner. Mamaw Jean asked my intentions. I said to finish the ham." },
        blocks: [
          { t: 'p', text: "“To finish this ham,” Wes said." },
          { t: 'p', text: "The card-table end lost it. Cody put his head down on the cloth. Even Rick’s mustache moved. Kelsey came up out of the napkin laughing so hard no sound came out." },
          { t: 'p', text: "Mamaw Jean did not laugh. She looked at him a while, the way she had looked at the cuff, and then she picked her fork back up and pointed it, very slightly, at his plate." },
          { t: 'p', text: "“Then finish it,” she said." }
        ] }
    ] },
    { t: 'p', text: "He did not finish it." },
    { t: 'p', text: "He tried. He ate two more bites with Mamaw Jean beside him not watching, and then a third, and the third did not want to go down, and he put the fork across the plate the way you do in a restaurant to say *done*, with a third of the ham still on it and most of the sweet potatoes." },
    { t: 'p', text: "Nobody at the table noticed. There was pie coming." },
    { t: 'p', text: "Pam noticed. She noticed from the far end, past ten people and a lily, and came down the table with the pie server in her hand as if she were only passing, and stopped behind his chair, and looked at his plate." },
    { t: 'p', text: "“Wes. You didn’t finish.”" },
    { t: 'p', text: "“I’m full, ma’am,” he said. “It’s really good.”" },
    { t: 'p', text: "Pam looked at the plate, and at him, and at the plate." },
    { t: 'p', text: "“Mm,” she said." },
    { t: 'p', text: "That was all. It was not *mm* the way people say it about pie. It was the one a woman who had run a school office for nineteen years says to a third-grader who has told her his stomach hurts on the morning of a spelling test. She did not believe *full*. She did not say so. She put a hand on his shoulder for one second and went on down the table with the server, and the pie came, and he ate a little of that, because it was sugar cream, and because she was watching." },
    { t: 'card', kind: 'time', text: "2:40 PM" },
    { t: 'p', text: "The dishes were not optional. Nobody was excused from the dishes in that house, not guests, not the man who had given the lily, not the girl who had told the sandwich story, and certainly not the boy who had not finished his ham. The kitchen filled up with people carrying things and then emptied of them, the way it did, until it was just Pam at the sink with her sleeves pushed up and the water running hot, and Wes, holding a stack of plates, and the radio on the windowsill turned off." },
    { t: 'p', text: "Pam took the plates. She put them in the water. Then, without looking round, she held out a dish towel behind her, flat, folded once, the way you hold out a baton." },
    { t: 'p', text: "He took it." },
    { t: 'p', text: "She washed. He dried. She did the plates in order, top to bottom, the way she did the attendance, and handed each one to him wet and squeaking, and he dried them and stacked them on the counter beside the bread box, under the little television, which was off, and which would still have been a second behind." },
    { t: 'p', text: "Through the window over the sink the yard went off green to the barn. Cody was out there throwing a foam ball to Brody, who could not catch it yet and did not mind." },
    { t: 'p', text: "Pam washed a gravy boat. She took her time about it." },
    { t: 'p', text: "“I’m not going to ask,” she said, to the window. “She told me it was hers. She said it on the phone, like that, ‘It’s *mine,* Mom.’” Pam shook her head at the yard, at her daughter, at the years it had taken to raise somebody who would say that to her. “So I’m not going to ask.”" },
    { t: 'p', text: "She handed him the gravy boat. He took it in the towel." },
    { t: 'p', text: "“Whatever it was,” said Pam, “I’m glad.”" },
    { t: 'p', text: "The gravy boat was dry. He went on drying it." },
    { t: 'choice', id: 's4e5c11_towel', style: 'dialogue', prompt: "*“Whatever it was, I’m glad.”*", options: [
      { tag: 'Thanks', text: "“Thank you, ma’am.”",
        fx: { flag: { s4e5Towel: 'thanks' }, log: "Easter, Pam's sink. She said whatever it was, she was glad. I thanked her." },
        blocks: [
          { t: 'p', text: "“Thank you, ma’am.”" },
          { t: 'p', text: "“Don’t thank me,” said Pam. She handed him a plate. “Dry.”" }
        ] },
      { tag: 'Mostly', text: "“It was mostly my fault.”",
        fx: { flag: { s4e5Towel: 'mostly' }, log: "Easter, Pam's sink. She said whatever it was, she was glad. I told her it was mostly my fault." },
        blocks: [
          { t: 'p', text: "“It was mostly my fault,” he said." },
          { t: 'if', cond: "f.s4e5Ellen==='true'", then: [
            { t: 'p', text: "Pam stopped washing. She turned and looked at him, all of her, with her whole face, soap to the elbows; and he heard that it was the second time in two days he had put her word in his own mouth, and that this time the one it belonged to was standing at the sink." }
          ], else: [
            { t: 'p', text: "Pam stopped washing. She turned and looked at him, all of her, with her whole face, soap to the elbows; and he understood that he had used her word in her kitchen, and that she had heard him use it." }
          ] },
          { t: 'p', text: "“*Mostly,*” said Pam Arnett." },
          { t: 'p', text: "She let him have it, that once. Then she turned back to the sink and handed him a plate." }
        ] },
      { tag: 'Quiet', text: "Dry the plate. Nod.",
        fx: { flag: { s4e5Towel: 'quiet' }, log: "Easter, Pam's sink. She said whatever it was, she was glad. I nodded and dried." },
        blocks: [
          { t: 'p', text: "He did not say anything. He put the gravy boat down and took the next plate out of her hand, and dried it, and nodded, once, at the plate." },
          { t: 'p', text: "Pam bumped his arm with her elbow, the wet one, and left a dark spot on his sleeve, and handed him the next." }
        ] }
    ] },
    { t: 'if', cond: "(s['kelsey.family'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.family': 1 } } } ] },
    { t: 'p', text: "They did the rest of it like that, a plate at a time. She handed them over warm and wet and squeaking, and he dried each one, front and back and the rim, and stacked it, and took the next. She was glad. She had said so, at her own sink, with her sleeves up, about a thing she would never ask about, and she had meant it all the way down." },
    { t: 'p', text: "He dried a white plate with a blue rim until there was nothing left on it to dry, and kept drying it, the towel going round and round under his thumbs, and could not, for a moment, make his hands put it down." },
    { t: 'p', text: "Pam took it out of them, gently, and put it on the stack herself." },
    { t: 'p', text: "At ten past three, when the last pan was in the rack, she got out the roll of foil and a paper plate and built him one: ham, a lot of it, and the sweet potatoes, and two rolls, and a slice of the sugar cream in a corner of its own, and folded the foil over it all and crimped the edges round with her thumbs. Then she took the marker out of the drawer by the telephone, the black one that did the chore chart, and wrote on the top of the foil in capitals, pressing hard." },
    { t: 'p', text: "*WES — EASTER — EAT THIS.*" },
    { t: 'p', text: "She put it in his hands and closed his hands round it with hers." },
    { t: 'p', text: "“That’s not a suggestion,” she said." },
    { t: 'p', text: "Kelsey came in from the porch with her shoes in her hand, looking for him, and stopped in the doorway and read the foil upside down." },
    { t: 'p', text: "“*Eat this,*” she read. She looked at her mother. She looked at him. “Bud. She used the *chore-chart* marker.”" },
    { t: 'p', text: "“I saw.”" },
    { t: 'p', text: "“That marker is *law.* Travis tried to un-laminate that chart with a *lighter,* and it’s still up.” She took the plate out of his hands and held it against her chest with both arms, like something she had won. “I’m carrying this. I don’t trust you with it.”" },
    { t: 'p', text: "Pam turned the water off and dried her hands, and watched the two of them go out of her kitchen with the plate between them, and did not say anything else, because she had said it." }
  ],
  next: 'i_65'
});
