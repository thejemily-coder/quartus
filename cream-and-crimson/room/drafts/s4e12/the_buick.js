// S4E12 the_buick — "The Third Last Word" — Smith Avenue, in front of Lindsay's house (her street per S4E03; the beat's "Seventh, east
// of Rose" was the E10 meters, not her place). Fri May 7, ~2:40 PM. Wes, walking his last paper to Ballantine for Lowell, the long way.
// Lindsay loads the tan Buick for graduation: a lamp, a box of A-D-Tau composites, a cap and gown on a hanger over the rear door; Peyton
// the beagle in the back seat, as glad as ever. She DOES NOT LOOK UP from the trunk. Her third attempt at a last word (E8 the walk, E10 the
// meters); it starts as one; she knows by the second sentence that it is not, and that is in her mouth. No scumbags, no "twice", no
// letter. THE LINE (user): "She's not the one I'm worried about, Wes. Kelsey'll be fine. You're the one who's going to do this again."
// Then, to the trunk: three times now she told herself she was done; what she cannot forgive is that he is still worth being this angry
// at. c9 s4e12c9_lindsay (nothing | congrats | right). No hug. Trunk shut. The beagle at the rear window to the corner (shorter).
// He does not tell her she is right about more than she knows. He delivers the paper.
// NEVER: Kelsey's whereabouts beyond "fine"; the Halloran blotter item; forgiveness; Lindsay crying; Wes defending himself.
// Flags: lindsayThird, s4e12Lindsay.
PART('the_buick', {
  title: "The Third Last Word",
  location: "Smith Avenue · in front of Lindsay’s house",
  time: 'Fri May 7, 2010 · 2:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The paper was eleven pages on the Congress of Vienna and it was due in Lowell’s box by four. He had finished it at three in the morning at the desk in 4N-12, with Isaiah asleep and the walls already bare, and he had read it once over at noon and found nothing in it he wanted to change, which meant either that it was good or that he could no longer tell. He carried it in a manila folder under his arm. He went the long way to Ballantine, because the long way had fewer people in it who knew him." },
    { t: 'p', text: "Smith Avenue was a street of rented houses with porches nobody had painted since the eighties, and every one of them had a car in front of it with the doors open. He was halfway down the block before he saw the tan Buick." },
    { t: 'p', text: "It was nosed in at the curb with the trunk up and both back doors open. A floor lamp lay across the back seat with its cord wrapped round its neck. A cap and gown hung on a wire hanger from the hook over the rear door, the gown in its plastic bag, the cap balanced on top of the hanger like a hat on a coat rack. On the sidewalk stood a cardboard box of framed composites, rows of girls in black drapes and pearls, four years of them." },
    { t: 'p', text: "Lindsay Arnett was bent into the trunk, fitting a laundry basket in beside a box marked *KITCHEN — MINE NOT THEIRS*. She was in a T-shirt with the sleeves cut off and her hair tied up out of the way in a bandanna, and she was moving things with the flat hard efficiency of a woman who has packed a car for four Mays and intends this to be the last." },
    { t: 'p', text: "The beagle saw him first." },
    { t: 'p', text: "Peyton was in the back seat, under the lamp, and he got his front feet up on the window ledge of the open door and his whole back end began to go. He knew Wes. He had no idea of anything that had happened since, and he made a sound of pure welcome that went all the way down the block." },
    { t: 'p', text: "Lindsay heard the dog. She knew what it meant. She did not look up from the trunk." },
    { t: 'p', text: "Wes had stopped on the sidewalk by the box of composites. He could have kept walking. He stood there anyway, because she had not told him to go, and both other times she had been the one who left." },
    { t: 'p', text: "“Don’t,” Lindsay said, into the trunk. She was moving the laundry basket two inches to the left. “I’m not going to look up. If I look up, I’m going to say a whole thing.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“I said goodbye to you on a sidewalk in April. Then I said it again on Seventh with the hazards on, and I told you I’d have more to say before I graduated, and I meant *that* to be the last one too.” The basket went back the two inches. “I graduate tomorrow. I had it all worked out what I was going to say. I’ve been carrying it around for eighteen days. And I’m standing here and I can hear myself starting, and it’s not the thing, it’s just me talking to you again. That’s three. That’s three last words, Wes. I’m aware.”" },
    { t: 'set', fx: { flag: { lindsayThird: true } } },
    { t: 'p', text: "She picked up a shoebox from the curb and fitted it into the corner of the trunk." },
    { t: 'p', text: "“She’s not the one I’m worried about, Wes.”" },
    { t: 'p', text: "Peyton had stopped making the sound. He was standing with his feet on the ledge, looking from one of them to the other." },
    { t: 'p', text: "“Kelsey’ll be fine. She’s got a room full of second graders who think she hung the moon and a summer at home with my mother, and she’s going to come back in August meaner and happier, and that’s fine. That’s how it goes. I’ve watched it go that way for nineteen years.” Her hands stopped. They stayed flat on the lid of the shoebox. “You’re the one who’s going to do this again.”" },
    { t: 'p', text: "She still had not looked at him. She was looking at the inside of a trunk, at a laundry basket and a shoebox and a box of kitchen things that were hers and not her housemates’, and she said the rest to those." },
    { t: 'p', text: "“I told myself I was done talking to you. I told myself in April and I told myself on Seventh and I told myself this morning, in the shower, out loud. Three times now. And here I am.” She breathed out through her nose. “That’s the thing I can’t forgive you for. Not her. She’ll be fine. It’s that you’re still worth being this angry at. I’d like to be done with you, Wes. I’d really like it. And you keep being somebody I can’t be done with.”" },
    { t: 'choice', id: 's4e12c9_lindsay', style: 'dialogue', prompt: "*She hasn’t looked up once.*", options: [
      { tag: 'Take it', text: "Take it and say nothing.",
        fx: { flag: { s4e12Lindsay: 'nothing' }, log: "Fri May 7, Smith Avenue. Lindsay said Kelsey would be fine and I'm the one who's going to do it again. I didn't say anything." },
        blocks: [
          { t: 'p', text: "He did not say anything. He stood on the sidewalk with the folder under his arm and let it be said, all of it, and did not hand any of it back." },
          { t: 'p', text: "After a while Lindsay nodded, once, at the trunk. It was the nod of a woman who has been given the one answer she could stand." }
        ] },
      { tag: 'Congratulations', text: "“Congratulations, Lindsay.”",
        fx: { flag: { s4e12Lindsay: 'congrats' }, log: "Fri May 7, Smith Avenue. Lindsay said Kelsey would be fine and I'm the one who's going to do it again. I told her congratulations." },
        blocks: [
          { t: 'p', text: "“Congratulations, Lindsay,” he said. “On tomorrow.”" },
          { t: 'p', text: "Her hands went still on the shoebox. For a second he thought he had made it worse. Then she laughed, short, through her nose, at the trunk." },
          { t: 'p', text: "“God. You *would.*” She shook her head. “Thank you. You say ma’am to my mother, and you say congratulations to me in the middle of it. That’s the whole problem with you in one sentence. Thank you.”" }
        ] },
      { tag: 'Probably right', text: "“You’re probably right.”",
        fx: { flag: { s4e12Lindsay: 'right' }, log: "Fri May 7, Smith Avenue. Lindsay said Kelsey would be fine and I'm the one who's going to do it again. I told her she was probably right." },
        blocks: [
          { t: 'p', text: "“You’re probably right,” he said." },
          { t: 'p', text: "“I know I am.” She said it without any satisfaction at all. “That’s the worst part. I’d give a lot to be wrong about one thing about you. Just one. It’d make the drive home shorter.”" }
        ] }
    ] },
    { t: 'p', text: "She picked up the box of composites from the sidewalk, which brought her within four feet of him, and she did it without lifting her eyes above his knees. She set it in the trunk on top of the laundry basket and pressed it down until it sat level. Then she put one hand on the lid of the trunk and shut it. It closed with the heavy, final sound of an old American car." },
    { t: 'p', text: "She shut both back doors and got in behind the wheel. She did not hug him. It had never been in question." },
    { t: 'p', text: "The engine turned over. The Buick pulled away from the curb and went up Smith Avenue at the speed limit, with a cap and gown swinging from the hook over the back window." },
    { t: 'p', text: "Peyton had got to the rear window. He watched Wes out of it, ears up, all the way to the corner." },
    { t: 'p', text: "Wes stood on the sidewalk with the folder under his arm. She was right about more than she knew. She thought it was one girl and one spring. It was four girls, and the fourth had sat down on a bench on Wednesday and said so in complete sentences. He did not run after the car to tell her so. There was nobody he was telling." },
    { t: 'p', text: "He walked on to Ballantine and up the stairs and slid eleven pages on the Congress of Vienna into Lowell’s box, where they lay on top of somebody else’s with a faint papery sound, and were handed in." }
  ],
  next: 'brother_k'
});
