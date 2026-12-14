// S6E03 green_door — "The Green Door" — TIER-1 ★ (DECISIONS S6E03-3, -6: the closet; the new rung; NO caution after). Group A. sc 22, target 1,700.
// Fri Sep 17, 2010, 11:36 to 11:43 PM. The risk manager's closet off the furnace (it was Tack's; the brass key on the bootlace is Wes's).
// Reads s6FightReply (entitled | loud | stand): separate text at the door. K12.
// RUNG (new): against the door; hands under clothes ABOVE THE WAIST ONLY (hers under his shirt first; his under the gray sweater: waist, ribs,
//    over the bra, then under it at her hand); about five minutes; SHE stops it because the party is on the other side of the door.
// c11 s6e03c11_stop (okay | forehead | name) -> s6ClosetStop; s6SecondKiss = 'closet' on every option. Her "Wes" x1, on 'name' only.
// m13 s6e03m13_first (her | him) -> s6ClosetFirst. Fixed: caroline.tension +1 (< 45), caroline.steps +1 (2 -> 3), wes.want +1 (< 35).
// Her E2 cautions ("Not where your brothers live. Not where he does.") are broken by her, knowingly: "I know what I said."
// S6E03-6: SHE LAYS DOWN NO RULE. Nothing about drinking, last times or places. Her last line is "Two minutes apart."
// NEVER: below the waist (no belt, no skirt); any new caution; an apology from either; a declaration; the lamp on; the door opened from outside.
PART('green_door', {
  title: "The Green Door",
  location: "Phi Lambda Nu · the back hall, the room off the furnace",
  time: 'Fri Sep 17, 2010 · 11:36 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The back hall ran from the kitchen to the furnace room. It had one bulb, at the kitchen end. At the other end was an oak door that somebody had painted green in another decade, with a hasp on it and a brass padlock through the hasp." },
    { t: 'p', text: "Behind him the kitchen was loud. Somebody wanted ice. Somebody had found Teo’s second tray and was being told to leave it alone. None of it came down the hall. Nobody had a reason to come down the hall." },
    { t: 'p', text: "She was standing at it. She had her arms crossed. She was not hiding. She was only out of the light. She had come round the house and in by the kitchen, past forty people, and she had found the one door in the building that she had ever heard him describe." },
    { t: 'if', cond: "f.s6FightReply === 'entitled'", then: [
      { t: 'p', text: "“You said that I was entitled,” she said. “You said it twice.”" },
      { t: 'p', text: "“You are.”" },
      { t: 'p', text: "She looked at the padlock." }
    ] },
    { t: 'if', cond: "f.s6FightReply === 'loud'", then: [
      { t: 'p', text: "“I said one thing on your porch quietly,” she said. “I heard it. I should like you to know that I heard it.”" },
      { t: 'p', text: "“It was true.”" },
      { t: 'p', text: "“That is what was wrong with it.” She looked at the padlock." }
    ] },
    { t: 'if', cond: "f.s6FightReply === 'stand'", then: [
      { t: 'p', text: "“You did not leave,” she said." },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "She looked at the padlock." }
    ] },
    { t: 'p', text: "“This is the one with the key.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Then open it.”" },
    { t: 'p', text: "He took the bootlace off over his head. The key was warm from his chest. The padlock was stiff, and then it gave. His hands were not quite steady. He was sober, and there was nothing to blame it on. He opened the door and she went in ahead of him." },
    { t: 'p', text: "It was a room eight feet by ten, with the furnace on the other side of one wall. There was a cot with an Army blanket folded square at the foot. There was a hot plate on a shelf, and a lamp. It had been Tack’s room. Tack had put this key round his neck on a night in February, and he had not done it for this. Wes knew that. He went in." },
    { t: 'p', text: "He did not turn on the lamp. She shut the door with her own back, and stood against it. The bass came through the wall. There was a line of light along the floor from the hall, and nothing else." },
    { t: 'p', text: "She had said a thing to him in a parked car two Saturdays ago. *Not where your brothers live. Not where he does.* This was where his brothers lived. Most of them were on the other side of that wall with cups in their hands." },
    { t: 'p', text: "“I know what I said,” she said." },
    { t: 'p', text: "She came off the door and took his face in both hands." },
    { t: 'p', text: "She kissed him as she had spoken on the porch. It was the same thing, and now there was somewhere for it to go. He answered it. He did not think about whether he ought to. Her teeth were in it, and her whole weight. He took her by the waist and turned the two of them round and put her back against the door. It was harder than he had meant. The door moved a quarter inch in its frame. It went on moving, with the bass, against her shoulder blades." },
    { t: 'p', text: "Her hands went under his shirt first." },
    { t: 'p', text: "She pulled it out of his jeans at the back and put both palms flat on his skin, low, and ran them up his spine to the shoulders. Her hands were cool. Her nails were not long, and she used them. He heard himself make a sound against her mouth. The key had swung round on its lace and hung between them. She found it with the side of her hand and pushed it over his shoulder, out of her way." },
    { t: 'p', text: "He put his hands under the gray sweater." },
    { t: 'p', text: "He found her waist. It was skin. In two weeks he had had her mouth, and her throat, and the shape of her through cotton and through wool. He had never had this. She was hot to the touch, and smooth, and her stomach pulled in under his palms." },
    { t: 'p', text: "“Yes,” she said. She said it before he had time to wonder." },
    { t: 'p', text: "He went up her sides. He felt each rib, and how she breathed between them. He came to the lower edge of her bra, a plain band, and stopped there with his thumbs against it. She did not let him stop. He put his hand over her breast, over the cloth, and she pushed into the hand. Then her own hand came up outside the sweater and pressed his, hard, and moved it. He went under the band." },
    { t: 'p', text: "Her breath went out of her all at once." },
    { t: 'p', text: "Her breast was warm, and it filled his hand. The nipple was hard already. He drew his thumb across it. She said something that had no word in it, and her head went back and knocked against the door. He put his mouth on her throat, and then lower, on her collarbone, where the neck of the sweater had been dragged aside. The sweater was up round her ribs. He could feel her heart going under the heel of his hand. Her leg came up and hooked round the back of his knee, and she pulled him in against her by it, and held him there." },
    { t: 'p', text: "She got his shirt up to his shoulder blades. She bent her head and put her mouth against his chest, at the breastbone, where the key had hung. He felt her tongue, and then her teeth. She was not gentle there either. She came back up to his mouth as if she had gone to settle one account and remembered another." },
    { t: 'p', text: "It stayed above the waist. He did not touch his belt or hers. Her skirt stayed where it was. Neither of them said that it should. There was more than enough of her under that sweater to fill five minutes in the dark, and he did not waste any of it." },
    { t: 'p', text: "She had had two drinks in an hour and a half, and she was not drunk. He had had a Coke. They were both entirely clear. He knew what he was doing with each hand, and so did she, and that was the worst and the best of it." },
    { t: 'p', text: "“I am still angry,” she said. Her mouth was against his ear." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Do not stop.”" },
    { t: 'p', text: "He did not stop. Her nails went down his back. He had her breast in one hand and the other spread on her bare ribs, and he kissed her mouth again, and she bit him in the same place for the third time in a week. He did not know how long it had been. He had a watch on. It was a foot from his eyes, and he could not have read it." },
    { t: 'p', text: "Her other hand had come round to his chest, under the shirt. It lay over his heart with the fingers spread. She had put it there on the rail bed, on the outside, when she told him to stand still. She was not telling him to stand still now." },
    { t: 'p', text: "Somebody laughed in the hall." },
    { t: 'p', text: "It was a foot from the door, at her back. There were two voices, a boy’s and a girl’s. A hand took hold of a doorknob and rattled it. It was not this one. It was the pantry, the next door along. The boy said, “That’s the pantry. It’s locked,” and the girl laughed again, and they went back toward the kitchen." },
    { t: 'p', text: "She had gone still. Her leg came down. Her hand came out from under his shirt and lay flat on his chest." },
    { t: 'p', text: "“No,” she said. “Stop. There are forty people on the other side of this door.”" },
    { t: 'p', text: "He stopped at once. He took his hands out from under her sweater and put them on the door, on either side of her. She was breathing through her mouth. So was he." },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'if', cond: "(s['caroline.steps'] || 0) < 3", then: [ { t: 'set', fx: { stat: { 'caroline.steps': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'choice', id: 's6e03c11_stop', style: 'dialogue', prompt: "She has stopped it. The party is in the door at her back.", options: [
      { tag: 'Accept', text: "“Okay.”",
        fx: { flag: { s6ClosetStop: 'okay', s6SecondKiss: 'closet' }, log: "Fri Sep 17. In the room off the furnace she stopped it, because of the party. I said okay." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "“Thank you.”" },
          { t: 'p', text: "She said it as she would have said it to someone who had held a door. He took his hands off the wood and stood back a foot. It was all the room there was." }
        ] },
      { tag: 'Stay', text: "Stay. Put his forehead to hers.",
        fx: { flag: { s6ClosetStop: 'forehead', s6SecondKiss: 'closet' }, log: "Fri Sep 17. In the room off the furnace she stopped it, because of the party. I stayed ten seconds with my forehead on hers." },
        blocks: [
          { t: 'p', text: "He stayed. He put his forehead against hers, and did nothing else at all." },
          { t: 'p', text: "She allowed it. She counted it. He heard her do it under her breath, at an even rate, with her eyes shut: one, two, three. Her forehead was damp. At “ten” she said the word aloud, quietly, and put her hand on his chest, and he stood back." }
        ] },
      { tag: 'Her name', text: "“Caroline.”",
        fx: { flag: { s6ClosetStop: 'name', s6SecondKiss: 'closet' }, log: "Fri Sep 17. In the room off the furnace she stopped it, because of the party. I said her name." },
        blocks: [
          { t: 'p', text: "“Caroline,” he said." },
          { t: 'p', text: "“Wes.”" },
          { t: 'p', text: "It was not the one from Saturday, or from the field. It was lower, and it had no edge on it. She heard that herself. She opened her eyes." },
          { t: 'p', text: "“Not in this room either, it would appear,” she said." },
          { t: 'p', text: "He stood back a foot." }
        ] }
    ] },
    { t: 'p', text: "She put herself in order in the dark, by touch. She pulled the sweater down and smoothed it over her hips with both palms. She reached up under the back of it and set something straight. She put both hands to her hair. Then she put two fingers to her mouth and held them there a moment, as if to learn what it looked like." },
    { t: 'p', text: "He waited for the next thing. She had laid down a rule in a parking lot two weeks ago, and she had just broken it against a door with his hand under her clothes. He thought that there would be a new one. He stood and waited to be told what it was." },
    { t: 'p', text: "She did not give him one. She said nothing about the door, or the house, or the next time. She tucked his shirt in for him on the left side, where she had pulled it out. She found the key behind his shoulder and brought it round to the front, and laid it flat against his chest." },
    { t: 'p', text: "“Two minutes apart,” she said." },
    { t: 'choice', id: 's6e03m13_first', style: 'action', prompt: "“Two minutes apart.” One of them goes out into the hall first.", options: [
      { tag: 'Her first', text: "Let her go first. Count the two minutes in the dark.",
        fx: { flag: { s6ClosetFirst: 'her' }, log: "Fri Sep 17. She left the room off the furnace first. I counted two minutes and locked it." },
        blocks: [
          { t: 'p', text: "“You first,” he said. “I’ve got to lock it.”" },
          { t: 'p', text: "She put her ear to the door and listened to the hall. Then she opened it the width of herself and went out, and drew it shut behind her. He heard her steps go toward the kitchen at an ordinary pace." },
          { t: 'p', text: "He stood in Tack’s room with the bass in the wall and counted a hundred and twenty. His hands still had the heat of her in them." }
        ] },
      { tag: 'Him first', text: "Go first. He has a front door to be seen at.",
        fx: { flag: { s6ClosetFirst: 'him' }, log: "Fri Sep 17. I left the room off the furnace first. She followed two minutes after." },
        blocks: [
          { t: 'p', text: "“I’ll go,” he said. “I’m supposed to be on the door. Pull this one shut when you leave. I’ll come back and lock it.”" },
          { t: 'p', text: "“I am able to shut a door, Kincaid.”" },
          { t: 'p', text: "She moved aside from it. He listened to the hall, and opened the door the width of himself, and went out. He left her standing in Tack’s room in the dark with her hand at her collar. His own hands still had the heat of her in them." }
        ] }
    ] }
  ],
  next: 'two_minutes'
});
