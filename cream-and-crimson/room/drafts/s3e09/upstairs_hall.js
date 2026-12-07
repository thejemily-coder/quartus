// S3E09 upstairs_hall — "Outline" — TIER-1 (Group B, Kelsey). Sun Feb 28, 2:00 - 2:55 PM. Heat 0.
// THE UPSTAIRS HALL (bible, verbatim): "Your dad has a *room* for his *tools,* Wes. They've each got a little outline." / the Pell line,
// in the tone of her shoe size. NO edge, NO apology; she is reporting, not defending; the one scene in S3 where she is unsure of her
// footing and she says so first. e9c9_hall (kClassSeen; hallAns warned|barn|hand; barn = canon, earned by barnSeen). Kt at its stop:
// no award. NORA [U cautious] on the third stair: "Does she know?" (Grant and April; maybe the other thing; undecided). e9c10_nora
// (noraOnK lot|what|enough; lot/enough nora.trust +1 clamp 20). Not named aloud: Grant, April. THE DARKROOM: one real question, the
// whole answer (a stop darker; people remember things lighter). The basement floor: Spit; Kelsey a menace; Teddy's box score. Wes goes
// up to the garage at 2:55 (garage_level, Group D). Nothing about Caroline's family or money; nothing sexual in the house.
PART('upstairs_hall', {
  title: "Outline",
  location: "The Kincaid house · the upstairs hall, the stairs, the basement",
  time: 'Sun Feb 28, 2010 · 2:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The coats were on Maggie’s old bed, carried up by his mother because today there were more coats than hooks, and they lay across the white chenille in a row like people who had fainted at a wedding. Kelsey had come up for her ChapStick. She found it in the good coat, and put it on, and then stood in the doorway of Maggie’s room with it still in her taped hand and did not come out." },
    { t: 'p', text: "Maggie’s room was a museum now: a periodic table with three elements circled for reasons nobody remembered, and a window onto the swing set nobody had used in a decade, which Jim had never taken down because it had been put in properly. Kelsey looked at all of it. Then she turned round and looked at him in the hall, and her face was delighted and a little dazed, the way it had looked coming off the floor after a five-set match." },
    { t: 'p', text: "“Your dad,” she whispered, “has a *room* for his *tools,* Wes. They’ve each got a little *outline.*”" },
    { t: 'p', text: "Teddy had taken her through the garage on the tour to put the basketball back. She had seen the pegboard the length of the wall, every hammer and saw hung in its own black marker shadow. He had grown up with it. It had never once occurred to him that it was a thing a person would whisper about." },
    { t: 'p', text: "She put the ChapStick in her back pocket. Then she said the next thing in a completely ordinary voice, not a whisper, not a voice at all, the voice she would have used to tell somebody her shoe size." },
    { t: 'p', text: "“I’m on a Pell and a house scholarship and my dad’s laid two guys off since October. I’m not embarrassed about that and I’m not mad at your house. I just noticed I was being loud, and that’s why, and I’d rather tell you than keep being loud.”" },
    { t: 'p', text: "There was no edge in it anywhere. He looked for one, out of habit, and there was not one. There was no apology in it either." },
    { t: 'p', text: "She was not sure of her footing. It was the first time in six weeks he had seen that, on any floor." },
    { t: 'choice', id: 'e9c9_hall', style: 'dialogue', prompt: "*She got there first. What does he give her back?*", options: [
      { tag: 'Sorry', text: "“I should’ve warned you.”",
        fx: { flag: { kClassSeen: true, hallAns: 'warned' }, log: "Sun Feb 28. Kelsey told me why she’d been loud. I said I should’ve warned her." },
        blocks: [
          { t: 'p', text: "“I should’ve warned you.”" },
          { t: 'p', text: "“Warned me *what,* that you have a nice house?” She looked at him with real astonishment. “Bud. I’ve seen a house.”" },
          { t: 'p', text: "She laughed, and the laugh was real, and it came out of her a size smaller than all the laughs since the driveway, which was the right size." }
        ] },
      { tag: 'The barn', text: "“He built that pegboard himself. He’d rather be in your dad’s barn.”",
        fx: { flag: { kClassSeen: true, hallAns: 'barn' }, log: "Sun Feb 28. Kelsey told me why she’d been loud. I told her about my dad and her dad’s barn." },
        blocks: [
          { t: 'p', text: "“He built that pegboard himself,” he said. “Every outline. It took him a whole summer. He’d rather be in your dad’s barn.”" },
          { t: 'p', text: "She looked at him a second. “Yeah?”" },
          { t: 'p', text: "He had been in that barn eight days ago, with the heater going orange at one end and the radio on the shelf and a coffee can of screws, and a man who turned the radio off when the game stopped being a game." },
          { t: 'p', text: "“He’d give you the room for an hour in that barn.”" },
          { t: 'p', text: "Kelsey thought about her father’s barn, and his father’s room." },
          { t: 'p', text: "“…Okay,” she said. “That’s a good one. I’m keeping that one.”" }
        ] },
      { tag: 'Her hand', text: "Take her hand and say nothing.",
        fx: { flag: { kClassSeen: true, hallAns: 'hand' }, log: "Sun Feb 28. Kelsey told me why she’d been loud. I took her hand." },
        blocks: [
          { t: 'p', text: "He took her hand, the good one, and said nothing." },
          { t: 'p', text: "She let him. Then she squeezed it, once, and moved her other hand round so the taped fingers came in on top, carefully, and held that way a second." },
          { t: 'p', text: "“Okay,” she said. “Done being loud.”" },
          { t: 'p', text: "She was not, quite. That was fine." }
        ] }
    ] },
    { t: 'p', text: "She went down the hall to the bathroom at the end of it, and pushed the door open, and looked in, and announced it to the whole upstairs: “*Five!*”" },
    { t: 'p', text: "The door shut." },

    { t: 'p', text: "Nora was on the third stair, where she had sat since before she could see over the banister. She had heard all of it or none of it, and her face would not tell him which. She had her purple marker in her hand, capped, and was turning it end over end." },
    { t: 'p', text: "He came down three steps and sat on the fourth, above her." },
    { t: 'p', text: "She did not look round. She said it to the front door, low." },
    { t: 'p', text: "“Does she know?”" },
    { t: 'p', text: "He knew what she meant. She meant a parking lot two years ago, and a spring nobody in this house called by its name, and the part of it that was hers. She might also have meant something else. Her face did not say." },
    { t: 'choice', id: 'e9c10_nora', style: 'dialogue', prompt: "*Nora, to the front door. Does she know?*", options: [
      { tag: 'The lot', text: "“The lot. Not why.”",
        fx: { flag: { noraOnK: 'lot' }, log: "Sun Feb 28. Nora asked if Kelsey knew. The lot. Not why." },
        blocks: [
          { t: 'p', text: "“The lot,” he said. “Not why.”" },
          { t: 'p', text: "Nora turned round on the stair then and looked up at him for a long second. It was the look she gave a print when it came up in the tray, to see if it was what she had shot. *Not why* was her part. He had kept it." },
          { t: 'p', text: "“Okay,” she said." },
          { t: 'if', cond: "(s['nora.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] }
        ] },
      { tag: 'Know what', text: "“Know what.”",
        fx: { flag: { noraOnK: 'what' }, log: "Sun Feb 28. Nora asked if Kelsey knew. I asked her what." },
        blocks: [
          { t: 'p', text: "“Know what.”" },
          { t: 'p', text: "Nora turned round and gave him a look that was sixteen years old and about forty." },
          { t: 'p', text: "“Okay,” she said, and turned back to the door." }
        ] },
      { tag: 'Enough', text: "“She knows enough. She asked the right things.”",
        fx: { flag: { noraOnK: 'enough' }, log: "Sun Feb 28. Nora asked if Kelsey knew. Enough; she asked the right things." },
        blocks: [
          { t: 'p', text: "“She knows enough,” he said. “She asked the right things.”" },
          { t: 'p', text: "Nora considered that, turning the marker over once more." },
          { t: 'p', text: "“That’s a good sign in a person,” she said." },
          { t: 'if', cond: "(s['nora.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "Upstairs, the bathroom door opened, and Kelsey came down the hall humming the wrong song from the car." },

    { t: 'card', kind: 'location', text: "The basement · 2:30 PM" },
    { t: 'p', text: "The darkroom was at the back of the basement, past the furnace and the shelf of birdhouses, behind a door with a red bulb over it, plumbed by their father. The bulb was off and the door was open, which it almost never was, and Kelsey, coming back from the basement bathroom (“That’s *six.* I’m not counting that one, that one’s basically a closet”), stopped in front of it and looked in at the trays and the enlarger and the line of prints hanging from string by clothespins to dry." },
    { t: 'p', text: "Nora was behind her on the basement stairs. Kelsey did not know that, and asked the room." },
    { t: 'p', text: "“Why are they all so *dark?*” She meant it; she leaned in. “Not bad dark. Like, a little darker than it was. That one’s the cul-de-sac. It wasn’t that dark out. It was *noon.*”" },
    { t: 'p', text: "Nora came down the last two stairs. Wes, at the foot of them, saw her decide, and then saw her answer." },
    { t: 'p', text: "She gave the whole answer. It took about a minute, which for Nora was a speech. “A stop darker. On purpose,” Nora said. “People remember things lighter than they were. Always. Everybody. That’s how you get to keep living in the same house as the thing.” She touched the string. “A print is the only time anybody looks again. I’m not going to help with the lightening. If it comes out of the tray darker than you remember, that’s not me being moody. That’s the picture being closer to right than you are.” She looked at the cul-de-sac on its clothespin. “It was noon in February. It’s darker than anybody on it thinks. I have the meter reading.”" },
    { t: 'p', text: "Kelsey listened to all of it. She did not interrupt once, which she did to everybody, including coaches. She stood in the darkroom door and listened with her whole face, and when Nora stopped she let a second go by to make sure she had stopped." },
    { t: 'p', text: "“That’s so *good,*” she said. “That’s a whole *thing.*”" },
    { t: 'p', text: "Nora looked at her. Then she looked at the prints on the string." },
    { t: 'p', text: "“It’s a whole thing,” she said." },
    { t: 'p', text: "Wes stood at the foot of the basement stairs and did not move, so as not to be in it." },

    { t: 'card', kind: 'time', text: "2:50 PM" },
    { t: 'p', text: "By ten to three there was a deck of cards on the basement carpet and the three of them on the floor around it. The game was Spit. Kelsey played it as if the cards had wronged her family, slapping them down one-handed with the taped fingers held up out of the way, saying “*No,*” and “*Mine,*” and once, to a seven, “*Not today,* sir.” She was a menace. Nora, who did not lose at Spit, lost the first hand, and sat back against the couch and looked at Kelsey with an expression Wes had seen on her only for good film stock." },
    { t: 'p', text: "Teddy kept the score on a fresh page, with a column headed SLAPS." },
    { t: 'p', text: "Upstairs, a door closed in the garage. His father was out there. Wes had an envelope from Lincoln in his coat for him, in block capitals, and he got up off the carpet, and nobody noticed him go." }
  ],
  next: 'garage_level'
});
