// S5E03 the_porch — "The Top Step" — Sat Jun 5, 10:30 AM – 3 PM EDT. Bloomington: the admissions tour; Jordan Avenue; the Lambda Nu
// porch; Kirkwood. pov wes. Heat 0. Group D. The tour (<300 words, the D40). Jordan Avenue: within four blocks of East Tenth (noted for
// Lincoln). The porch per sunday_desk's report: empty, a couch nobody carried home, a bicycle chained to the rail since May with a flat
// front tire and a parking ticket in the spokes; blinds down; grass wants doing. Owen's text (new line; s5OwenLine); Wes does not
// answer (August; Julie first). c1 s5e03c1_step (show | walk | car); in all three Nora stands on the walk a long time first, then
// ends on the porch with the Pentax. ◆ ONE frame: the top step and the door, empty; not bracketed; not told. c2 ★ s5e03c2_ask
// (plain | why | release); her YES, "I'll tell it myself", someday; nora.trust >= 14: the why. c3 s5e03c3_hers ("It's yours." | greyed
// "Tell me before you do." lockedHint "It's hers." | nod). "ok." aloud with the period. Kirkwood lunch; the sandwich; past Read (one
// sentence). NEVER: frame contents beyond step and door; a date; Caroline's name from Nora (or Wes); a brother in person; the porch
// night at length (two sentences, show version only); the lot's content; any romance register near Nora.
// Flags: s5NoraYes, s5NoraPorchPhoto, s5OwenLine, s5e3Step, s5e3Ask, s5e3Hers. nora.trust +1 (c1).
PART('the_porch', {
  title: "The Top Step",
  location: "Bloomington · Jordan Avenue",
  time: 'Sat Jun 5, 2010 · 10:30 AM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The guide was a junior named Brooke who walked backwards for forty minutes in wedge sandals and never once looked behind her. Wes watched for it the whole way. A curb, a bicycle, a squirrel with ambitions: she felt each of them coming through the back of her head and stepped around it, talking, a little laminated map held up like a hymnal." },
    { t: 'p', text: "“And on your left, the Sample Gates. Tradition says—”" },
    { t: 'p', text: "There were eleven families on the tour. Fathers in golf shirts with the questions, mothers with the water bottles, and the kids themselves, sixteen and seventeen, trailing along at the back pretending not to be on a tour. Nora trailed farthest. She had the D40 out and was shooting everything the tour was not about: Brooke’s wedge sandals going backwards over brick, a limestone corner on Franklin Hall where three different centuries of initials had been scratched and sanded off and scratched again, a boy asleep on a bench outside the library with a calculus book open on his chest like a tent." },
    { t: 'p', text: "Wes walked beside a father who wanted to know about the four-year graduation rate and heard his own campus explained to him as a brochure. Showalter Fountain was a place to meet friends. Dunn Meadow was a place to relax between classes. The limestone was quarried locally. All of it true, and none of it what had happened here." },
    { t: 'p', text: "Nora did not ask a single question. At the end, when Brooke asked if there were any questions, Nora took a picture of the father asking one." },
    { t: 'p', text: "They walked back to the Accord and he drove up Jordan." },
    { t: 'p', text: "Jordan Avenue in June was a street with the sound turned off. No music off the porches. No grills, no cornhole, nobody shouting across the road. The house across from his had its letters up and its lawn mowed by somebody paid to mow it, and its windows shut. At the light at Tenth he thought: four blocks east, Lincoln’s fall. He filed it for Sunday night, to report the building still standing." },
    { t: 'p', text: "He parked at the curb in front of the house." },
    { t: 'p', text: "Phi Lambda Nu, the letters over the door, the porch across the whole front of it. The blinds were down in every window. The grass wanted doing. There was a couch on the porch that somebody had not wanted to carry home in May and nobody had wanted to carry anywhere since, and a bicycle chained to the rail with the front tire gone flat and a parking ticket tucked in its spokes, as if the city had come by and found it wanting." },
    { t: 'p', text: "His phone buzzed in the cup holder." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'OWEN RENNER', items: [
      { from: 'owen', text: "your house sent me a letter. there’s a picture of the porch on it. nobody’s on the porch. i assume that’s on purpose.", time: 'Sat 11:52 AM' }
    ] },
    { t: 'set', fx: { flag: { s5OwenLine: true } } },
    { t: 'p', text: "He looked up at the porch, which had nobody on it, and back at the phone. He did not answer. There was an August for that, and a call to Batesville that had been promised to come before it." },
    { t: 'p', text: "Nora had not moved. She sat with the Pentax in her lap and looked at the house through the windshield the way she looked at a print in the tray, waiting for it to finish coming up. In February, on the third stair, she had asked him whether the girl he had brought home knew. *The lot. Not why.* It was the same answer, now, for the person he wanted to ask about. He had kept it the same on purpose." },
    { t: 'p', text: "“This is it,” Nora said." },
    { t: 'p', text: "It was not a question, but he answered it anyway." },
    { t: 'choice', id: 's5e03c1_step', style: 'action', prompt: "*She wants to see where.*", options: [
      { tag: 'Show her', text: "Walk her up the steps and show her.",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e3Step: 'show' }, log: "Sat Jun 5, Jordan Avenue. Walked Nora up the porch steps and showed her where." },
        blocks: [
          { t: 'p', text: "He got out. She came round the car with the Pentax and stood on the front walk a long time, the way she had stood in front of Dale’s light table, and then she followed him up." },
          { t: 'p', text: "He stopped on the top step and put his hand flat on the rail where the paint had worn through to the wood." },
          { t: 'p', text: "“Here,” he said. He did not know how to say the rest of it, so he said it the short way. “Most of this year happened on this step, Nor. Somebody sat right there at dawn a month ago with a yard of air between us, and I didn’t move, and it was the best hour I had.”" },
          { t: 'p', text: "Nora looked at the step a long time. Then she looked at him, the same length of time exactly, as if to be fair to both of them." }
        ] },
      { tag: 'From the walk', text: "Tell her from the walk. Let her go up alone.",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e3Step: 'walk' }, log: "Sat Jun 5, Jordan Avenue. Told Nora from the front walk and let her go up the porch alone." },
        blocks: [
          { t: 'p', text: "He got out and stopped at the bottom of the front walk, and she came round the car and stopped beside him. They stood there a long time." },
          { t: 'p', text: "“That’s the porch,” he said. “That’s the step. The top one.”" },
          { t: 'p', text: "She waited to see if there was going to be more. There was not. She nodded, once, as if he had given her the reading off a meter, and went up the walk and the steps by herself and did not look back at him to check." },
          { t: 'p', text: "He stayed on the walk with his hands in his pockets. It was strange to watch somebody else go up those steps without him, the way it was strange to hear your own voice on a recording. She took them one at a time, slower than anybody in the house had ever taken them, as if each one might have something to say." }
        ] },
      { tag: '“That’s it.”', text: "“That’s it.” Stay at the car.",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e3Step: 'car' }, log: "Sat Jun 5, Jordan Avenue. Stayed at the car and let Nora cross the lawn to the porch alone." },
        blocks: [
          { t: 'p', text: "“That’s it,” he said, and got out and stayed where he was, leaning on the hot roof of the Accord with his arms folded on it." },
          { t: 'p', text: "Nora got out on her side. She stood on the front walk a long time with the Pentax against her chest. Then she left the walk and crossed the lawn instead, straight through the grass that wanted doing, and went up the steps by herself." },
          { t: 'p', text: "He watched her from the car. From the curb the porch looked like what it was in June, a long gray deck with a bad couch on it, and his sister standing at the top of it alone in an army jacket in eighty degrees, small against the door, looking around like a person reading a room for the exits." }
        ] }
    ] },
    { t: 'p', text: "On the porch she turned around and put her back to the rail at the far end, by the bicycle, and lifted the Pentax." },
    { t: 'p', text: "She did not move her feet. She did not take a second one to be safe, the way she did with everything that mattered, one stop over and one stop under. She pointed the camera at the top step and the door behind it, with nobody on either, and held still long enough that Wes stopped breathing on her behalf, and the shutter went, one dry small sound on a street with the sound turned off." },
    { t: 'p', text: "Wes, watching her from where he was, thought of everything that step had held since September that she would never see in it, and was glad. Some things you wanted kept in somebody else’s frame, at somebody else’s exposure. She wound on with her thumb. She lowered the camera. She did not say what she had got, and he did not ask; he knew better than to ask her what was in a frame before she had seen it come up herself, and he suspected that this was one he would not be told about after, either." },
    { t: 'set', fx: { flag: { s5NoraPorchPhoto: true } } },
    { t: 'p', text: "She came and sat on the top step. After a while he sat too, one step down, so he was looking at the street and she was looking at the back of his head." },
    { t: 'p', text: "Down the block a sprinkler started up in somebody’s side yard, the only thing on Jordan Avenue keeping a schedule. The ticket stirred in the bicycle’s spokes." },
    { t: 'p', text: "He had asked her once before. The third of January, a Sunday, because she had said people were nicer on Sundays. She had heard him out and told him not to say *sister* and to ask again in the summer. In May she had texted him that it was almost summer; then, when he came home, she had told him it was not summer yet, she had finals, she would say when. Nora did not let anybody else decide when a season had started." },
    { t: 'p', text: "“Okay,” Nora said. “I’ve seen it.”" },
    { t: 'choice', id: 's5e03c2_ask', style: 'dialogue', prompt: "*She told him to ask again in the summer. It is June, on the steps of the place.*", options: [
      { tag: 'Plainly', text: "Ask it plainly, once.",
        fx: { flag: { s5e3Ask: 'plain' }, log: "Sat Jun 5, the porch. Asked Nora again, plainly, whether the story could be told to her. Once." },
        blocks: [
          { t: 'p', text: "He did not turn around. It seemed easier for both of them to say it to the street." },
          { t: 'p', text: "“Can I tell her, Nor? Not the lot. The why.”" },
          { t: 'p', text: "He did not have to say who. She had known who since a football game in October." }
        ] },
      { tag: 'Tell her why', text: "Ask by telling her why he wants it told.",
        fx: { flag: { s5e3Ask: 'why' }, log: "Sat Jun 5, the porch. Asked Nora again by telling her why I wanted the story told." },
        blocks: [
          { t: 'p', text: "He said it to the street." },
          { t: 'p', text: "“She’s got the lot. She’s never asked for the rest, not once, and the not asking is the most anybody’s ever done for me about it.” He looked at his hands. “I don’t want to be a person with a door in him she has to walk around. I want to ask if I can tell her the why.”" }
        ] },
      { tag: 'Release her', text: "Tell her she doesn’t have to. Mean it.",
        fx: { flag: { s5e3Ask: 'release' }, log: "Sat Jun 5, the porch. Asked Nora again, and told her she didn't have to say yes. Meant it." },
        blocks: [
          { t: 'p', text: "He said it to the street." },
          { t: 'p', text: "“I’m going to ask you again whether I can tell her. The why. And before you answer, you don’t have to. Not this summer, not ever. If it’s no, it’s no, and I’ll never bring it up again, and nothing changes about anything.” He meant it. He listened to himself to make sure he meant it, and he did." }
        ] }
    ] },
    { t: 'p', text: "Nora was quiet for a while. A car went down Jordan with its windows open and took its song away with it." },
    { t: 'p', text: "“Yes,” she said." },
    { t: 'p', text: "He turned around." },
    { t: 'p', text: "She was sitting with her knees up and the Pentax on them and her face doing nothing at all, which on Nora was a kind of effort. He had braced for a no so long, since January, that the yes went through him like a step that was not there in the dark, and for a second he only sat with it." },
    { t: 'p', text: "“Yes,” Nora said again, to make sure he had it. “But you don’t tell it. I’ll tell it myself.”" },
    { t: 'p', text: "“When?”" },
    { t: 'p', text: "“Someday.” She looked at the street over his head. “Not now. Maybe not this year. I’ll know when. You’ll find out when she does.”" },
    { t: 'p', text: "She turned the Pentax over in her lap, the way she turned a thing she was deciding whether to say. Then she said it." },
    { t: 'p', text: "“It’s the only thing that ever happened to me that everybody else has a version of. Mom has one. Dad has one. Connor has the part he saw. You’ve got the biggest one. And I’ve never said mine. Not once, out loud, start to finish.” She stopped. “I’d like to hear myself say it. To one person who wasn’t there.”" },
    { t: 'p', text: "Wes had never once thought of it that way: that he had been carrying her story around for two years like a thing he was keeping safe for her, and that the whole time it had been in the wrong pocket." },
    { t: 'if', cond: "f.s5e3Ask === 'why'", then: [
      { t: 'p', text: "“Your reason’s a good one,” she added. “It’s still mine.”" }
    ] },
    { t: 'if', cond: "f.s5e3Ask === 'release'", then: [
      { t: 'p', text: "“And I know I don’t have to,” she added. “That’s why.”" }
    ] },
    { t: 'choice', id: 's5e03c3_hers', style: 'dialogue', prompt: "*She will tell it herself.*", options: [
      { tag: '“It’s yours.”', text: "“It’s yours.”",
        fx: { flag: { s5NoraYes: true, s5e3Hers: 'yours' }, log: "Sat Jun 5, the porch. Nora said yes. She'll tell it herself, someday. I told her it was hers." },
        blocks: [
          { t: 'p', text: "“It’s yours,” he said. “It always was.”" },
          { t: 'p', text: "“I know,” said Nora. “I’m just letting you hear me say so.”" }
        ] },
      { tag: 'Ask first', text: "“Tell me before you do.”", cond: "false", lockedHint: "It’s hers." },
      { tag: 'Nod', text: "Say nothing. Nod.",
        fx: { flag: { s5NoraYes: true, s5e3Hers: 'nod' }, log: "Sat Jun 5, the porch. Nora said yes. She'll tell it herself, someday. I nodded and didn't say anything." },
        blocks: [
          { t: 'p', text: "He did not say anything. He nodded, once, the way she had nodded at him on so many stairs, and turned back around to the street, and let it be hers." }
        ] }
    ] },
    { t: 'p', text: "“ok,” Nora said, out loud, the way she wrote it on the board in purple, and he heard the period at the end of it as clearly as if she had set it down with a pen. Not the airy one from the film counter. The old one. Flat and final and filed." },
    { t: 'p', text: "They sat a while longer. Neither of them was in a hurry to be the one who stood up. A boy went by on a skateboard, saw two people on a fraternity porch in June, and decided not to have an opinion about it. Nora took the lens cap of the D40 out of her pocket and put it back in, twice, which was as close as she came to fidgeting." },
    { t: 'p', text: "“The couch is terrible,” she said finally." },
    { t: 'p', text: "“The couch is new. Somebody left it in May.”" },
    { t: 'p', text: "“That’s what I mean. It’s already the worst thing here, and it’s only been a month.” She stood up and brushed off the back of her jeans. “Feed me.”" },
    { t: 'p', text: "They had lunch on Kirkwood at a sandwich place with the doors propped open. She took a picture of his sandwich with the Pentax’s little brother, the D40, from directly overhead, as if it were evidence, purely because he asked her not to. She ate half of hers and wrapped the other half in its paper for later with the care of somebody sleeving a negative. She asked how far it was from the Union to the stadium, on foot, honestly, and he told her honestly, and she wrote it on the back of her hand. He drove her back down Jordan afterward, past Read, its windows shut for the summer, and said nothing about who had lived there, and she said nothing either, which from Nora was a great deal." }
  ],
  next: 'is_she_why'
});
