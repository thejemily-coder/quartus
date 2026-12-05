// S3E02 teter_lamp — TIER-1, heat 3. S3 caps: romance 30, others 20, wes.want -12..+12.
// kelsey.bond +1 on every road of e2c10_pace, behind a clamp at 4 (the E2 stop). wes.asks +1 on 'asked' only.
// Flags: breeTreaty, kPace. pastIt is NOT set. Shirts off; nothing below the waist by hand, mouth or cloth;
// no belt, button or zip is touched. Her pace is said once, verbatim, and is not negotiated or tested.
// The watch stays on. Both are 18 (she was born June 14, 1991). Explicit passage is under 900 words on either road.
PART('teter_lamp', {
  title: "Fun, Not Fast",
  location: "Teter Quad · the front desk, then her room",
  time: 'Sun Jan 17, 2010 · 8:40 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'if', cond: "f.secondDate === 'rink'", then: [
      { t: 'p', text: "Dinner was the Teter dining hall, on her card. “You got the skates,” she said, sliding it through. “This is called taking turns. I’m told it’s popular.”" }
    ], else: [
      { t: 'p', text: "Dinner was the Teter dining hall, on her card. “You got the popcorn,” she said, sliding it through. “This is called taking turns. I’m told it’s popular.”" }
    ] },
    { t: 'p', text: "She ate two plates and part of his, and talked through all three. At twenty to nine they were at the front desk, where there was a binder. It was a blue one, three-ring, with a pen on a string, and a boy in a headset sat behind it doing a problem set. Guests signed in." },
    { t: 'p', text: "Wes signed in. He had opinions about binders. He kept them." },
    { t: 'p', text: "Her door was at the end of the hall, and Bree Novak was standing in it. She had a backpack on both shoulders, and she stood like a setter, weight forward, hands free. In one of the hands she had a yellow Post-it with writing on it, and in the other a pen." },
    { t: 'p', text: "“Terms,” Bree said. She did not say hello. On Friday she had held up seven fingers at him, and that had evidently been hello. “I’m at the library till midnight. At midnight I knock. I count thirty. I come in regardless. Initial here.”" },
    { t: 'choice', id: 'e2m9_bree', style: 'dialogue', prompt: "*A Post-it, a pen, and a roommate who is not moving out of the door.*", options: [
      { tag: 'Easy', text: "Initial it.",
        fx: { flag: { breeTreaty: 'initials' } },
        blocks: [
          { t: 'p', text: "He took the pen and wrote *W.K.* in the corner she was pointing at, with the periods." },
          { t: 'p', text: "Bree looked at it. She held it out to her roommate, at arm’s length. “He has *initials.* Kels.”" },
          { t: 'p', text: "“I saw.”" },
          { t: 'p', text: "“With dots.”" }
        ] },
      { tag: 'Joke', text: "“Forty-five.”",
        fx: { flag: { breeTreaty: 'fortyfive' } },
        blocks: [
          { t: 'p', text: "“Forty-five.”" },
          { t: 'p', text: "“It’s thirty. The treaty’s not a draft.” She turned the Post-it round and tapped it. He initialed it. “You can file a grievance. There’s a process. I’m the process.”" }
        ] },
      { tag: 'Honest', text: "“Yes, ma’am.”",
        fx: { flag: { breeTreaty: 'maam' } },
        blocks: [
          { t: 'p', text: "“Yes, ma’am.”" },
          { t: 'p', text: "Bree’s eyebrows went up. She turned her whole head to look past him. “Oh, I like him. Kelsey. He *ma’ams.*”" },
          { t: 'p', text: "“He held a door for forty-one people,” Kelsey said. “I counted.” He initialed it." }
        ] }
    ] },
    { t: 'p', text: "The Post-it went on the outside of the door, at eye level, and Bree pressed it down with her thumb, all four edges. Then she went off down the hall under the backpack without looking back, like a landlord leaving a unit." },
    { t: 'p', text: "The room had two beds in it, both lofted, with the desks underneath. Hers was the one with the quilt, which somebody’s grandmother had made out of a great many shirts. There was a Franklin Grizzly Cubs banner over the window. On the desk there was a shoebox that said STUBS on the lid in marker, and the lid was off, and today’s was already lying in it on top. He had not seen her put it there." },
    { t: 'p', text: "Beside the door there was a whiteboard. It had a pledge-points tally on it in blue, in two columns, B and K, and K was ahead. Under that, in green, in another hand: *K — CALL MOM.*" },
    { t: 'p', text: "“I called her,” Kelsey said, following his eyes. “This morning. Bree just likes writing it.”" },
    { t: 'p', text: "She turned off the overhead and left the lamp, a clip-on, clamped to the rail of her loft. She went up the ladder in her socks and looked down at him over the edge." },
    { t: 'p', text: "“It holds two. I asked maintenance.”" },
    { t: 'p', text: "It held two. For ten minutes they found out how, with their shoes off and the lamp on. It was going the way it was going, and neither of them was pretending not to know that. Then she got a hand flat on his chest and sat back on her heels, with her hair nearly touching the ceiling tile." },
    { t: 'p', text: "“Okay. So you know.” She said it pleasantly and all at once, like the rules of a game she liked. “**I’m fun. I’m not fast. Those are different things, and you get the first one right now.** Tonight, shirts are fun. Belts are fast. That’s the whole map. When the map changes I’ll tell you. You don’t have to ask and you don’t have to guess.”" },
    { t: 'choice', id: 'e2c10_pace', style: 'dialogue', prompt: "*She has said it once, and she is looking right at him.*", options: [
      { tag: 'Honest', text: "“Okay.”",
        fx: { flag: { kPace: 'okay' }, log: "Teter. Fun, not fast." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Okay like okay, or okay like you’re being polite?”" },
          { t: 'p', text: "“Okay like okay.”" },
          { t: 'p', text: "She looked at him to check. She took her time, as she had on the stairs, and it checked." },
          { t: 'p', text: "“Huh. Most guys make a little speech.”" },
          { t: 'p', text: "“I don’t have one.”" },
          { t: 'p', text: "“I *know.* It’s great.”" }
        ] },
      { tag: 'Honest', text: "“Good.”",
        fx: { flag: { kPace: 'good' }, log: "Teter. Fun, not fast." },
        blocks: [
          { t: 'p', text: "“Good.”" },
          { t: 'p', text: "“*Good?* Bud. You’re supposed to at least look sad.”" },
          { t: 'p', text: "“I’m not sad.”" },
          { t: 'p', text: "“No, you’re not, are you.” She was pleased, and a little surprised. She let him see both, one after the other." }
        ] },
      { tag: 'Honest', text: "“What’s the difference?”",
        fx: { flag: { kPace: 'asked' }, stat: { 'wes.asks': 1 }, log: "Teter. Fun, not fast." },
        blocks: [
          { t: 'p', text: "“What’s the difference?”" },
          { t: 'p', text: "She answered it straight. She might have been asked the way to the bus." },
          { t: 'p', text: "“Fun is I like kissing you and I plan on doing a lot of it. Fast is a thing I do when I’m sure about a person, because it’s a big deal to me and I treat it like one. I’ve known you two days and one of ’em you were losing.”" },
          { t: 'p', text: "“Both of them.”" },
          { t: 'p', text: "“*Both* of them. So. Fun.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 4", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] },
    { t: 'p', text: "That was all there was of it. She did not say it again that night, and she did not have to." },
    { t: 'p', text: "“Arms up,” she said. “I’m not doing this alone.”" },
    { t: 'p', text: "He put his arms up. She took the shirt off him over his head, with two buttons undone and no more, and then the T-shirt under it, and dropped them both over the side of the loft. Then she looked at him. She did it frankly, as she had looked at the car." },
    { t: 'p', text: "“Okay, catcher.”" },
    { t: 'p', text: "She put both hands flat on his chest. They were warm tonight. One of them went out along his shoulder and down his left arm, and stopped at the wrist." },
    { t: 'p', text: "“You keep that on?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“To sleep?”" },
    { t: 'p', text: "“It was my grandfather’s.”" },
    { t: 'p', text: "She was quiet for a second. “Then keep it on.” She turned his wrist over and looked at the buckle, and gave him his arm back." },
    { t: 'p', text: "Then she crossed her own arms, took hold of the sweatshirt and the sky blue together at the hem, and pulled. They went up as far as her chin and stopped there. She had not taken the scarf off. For a moment she was a girl with no face and both arms in the air, kneeling on a quilt, with her elbows against the ceiling." },
    { t: 'p', text: "“Don’t help,” said the sweatshirt. “*Don’t* help.” It heaved. Something inside it said a word her mother ran a school to prevent. “…Help.”" },
    { t: 'p', text: "He helped. He found the end of the scarf and took it twice round, and the whole business came off at once and left her hair standing straight up with static. The bra she did herself. She did it one-handed, behind her back, without ceremony, like taking off a knee pad, and it went over the side after the shirts." },
    { t: 'p', text: "She sat on her heels in her jeans, bare to the waist under a desk lamp, and let him look as he had let her. She had a hitter’s shoulders, and freckles across them that stopped in a line. Her breasts were small and high, a shade paler than the rest of her, and her nipples had gone tight in the cold of the room. She was not shy about any of it. She watched his face, with interest, to see what it would do." },
    { t: 'p', text: "He was careful. He started with his hands, at her shoulders and down her arms and along her ribs, and brought his thumbs up slowly under the weight of her breasts. Then he was careful with his mouth. He kissed her collarbone and the slope below it and the side of one breast, and took the nipple under his tongue, slowly. He watched what she did. Her hand arrived at the back of his head." },
    { t: 'p', text: "She let him be careful for about a minute." },
    { t: 'p', text: "“I’m not a casserole dish, bud.”" },
    { t: 'p', text: "He laughed, against her skin. She took his hand off her ribs and put it over her breast, and shut her own hand on top of it, hard. It was harder than he would have dared. He could feel her heart going under it." },
    { t: 'p', text: "After that he was less careful. He got an arm under her back and put her down on the quilt, and he used his mouth as though he meant it, with a little teeth in it, and his hand did what hers had shown it. She made a sound that was not a word. Her back came up off the bed." },
    { t: 'p', text: "“*There* you are,” she said." },
    { t: 'p', text: "She said it low. It was the first time that night she had not been funny." },
    { t: 'p', text: "He was not thinking about anything but her, and he knew it, and it was a happy thing to know." },
    { t: 'p', text: "Some time later the voice started up, from behind her nose, not very steady. He had moved across to the other breast, and his tongue was going round the nipple in no hurry." },
    { t: 'p', text: "“The rookie is… the rookie has found…” He closed his mouth on it and drew. “…has found the, *oh*—”" },
    { t: 'p', text: "She could not finish. She laughed at herself for not finishing, up at the ceiling tile, with her stomach jumping under his hand. Then she stopped laughing, and pulled him up by the hair, and kissed him with her mouth open and her breasts flat against his chest. She bit his shoulder, to see. “Sorry,” she said, into it. “No, I’m not.”" },
    { t: 'if', cond: "f.secondDate === 'rink'", then: [
      { t: 'p', text: "Her hand came down his side and stopped. She sat up and turned him to the lamp. Above the waistband, on the point of his hip, there was a bruise the size of her hand, purple in the middle and already yellow at the edge." },
      { t: 'p', text: "“Oh, *bud.*” She leaned out over the rail, her bare back long under the lamp, and came up with a ballpoint off the desk. She signed it. She wrote slowly, with her tongue between her teeth: *K. Arnett, 1/17.* “That’s so they know who to bill.”" }
    ] },
    { t: 'p', text: "Twenty minutes in, she was on her back and he was up on an elbow beside her, with his mouth at her throat. His hand lay flat on her stomach, a long way north of her belt, and it had been there for some time. She looked down at it." },
    { t: 'p', text: "“You’re not even trying the belt.”" },
    { t: 'p', text: "“You said.”" },
    { t: 'p', text: "“…Huh.”" },
    { t: 'p', text: "She looked at him from four inches. Then she kissed him, and it was different. It was slower. A thing had been settled, and she had expected to have to argue it." },
    { t: 'card', kind: 'time', text: "MIDNIGHT" },
    { t: 'p', text: "Three knocks. They were even and loud, a setter’s knocks." },
    { t: 'p', text: "“One,” said Bree, through the door, at a fair pace. “Two.”" },
    { t: 'p', text: "Every shirt in the room was on the floor, six feet down. Kelsey went under her pillow and came out with a Grizzly Cubs T-shirt, and was inside it by “Nine.” He went over the rail without the ladder and landed on the ball of one foot and a volleyball. The first thing his hand found was his own undershirt. He got into it by “Twenty.” By “Twenty-five” he had found out that it was inside out, with the tag under his chin." },
    { t: 'p', text: "“Twenty-nine. *Thirty.*”" },
    { t: 'p', text: "The door opened. Bree came in looking at the ceiling, with one hand up beside her face like a blinker." },
    { t: 'p', text: "“I counted slow. I want that on the record.” She lowered her eyes by degrees. They got as far as a boy standing on her rug in his socks with his shirt on wrong side out. Up on the loft her roommate had a mascot on her shoulder blades and was looking at the wall, very composed. “Hi, Wes.”" },
    { t: 'p', text: "“Hi, Bree.”" },
    { t: 'p', text: "“It’s on backward, Kels.”" },
    { t: 'p', text: "“I *know* it’s on backward.”" },
    { t: 'p', text: "Bree put her headphones on. She climbed her own ladder, turned off her own lamp, and lay down with her back to the room. She had kept her side of the treaty, and nobody was going to say otherwise." },
    { t: 'p', text: "He went back up. Kelsey moved over to the wall for him and then moved back, and they lay on top of the quilt with the lamp on, whispering." },
    { t: 'p', text: "It was Franklin again, but smaller this time. Her father had a thing he said when a furnace was past saving. He would stand in front of it with the flashlight off, and he would not say it was dead, in case the people were listening. He said, “She’s tired.”" },
    { t: 'p', text: "“I was homesick,” she said. He could hardly hear her. “In September. For exactly two weeks. I didn’t tell anybody. I’d call home and do the whole call *up here*”—she showed him where, a hand above her own head—“and then I’d go sit in the stairwell. And then I joined four things.”" },
    { t: 'p', text: "“Which four?”" },
    { t: 'p', text: "“Doesn’t matter. I quit two. It was just so there’d be a door to go through every night.” She yawned, enormously, into his shoulder. “You’re the first person I told. Don’t make it weird.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“I know. That’s why.”" },
    { t: 'p', text: "He meant to go at two. At a quarter to, she was asleep against his shoulder in the backward shirt, with one foot on his shin, and the lamp was on. He looked at the lamp. It was eighteen inches away, and he would have had to move the shoulder. Then he was asleep too." },
    { t: 'card', kind: 'time', text: "6:40 AM" },
    { t: 'p', text: "There was gray in the blinds. The lamp was still on, and looked foolish. Across the room Bree had not moved. Kelsey’s foot was still on his shin." },
    { t: 'p', text: "He got out from under it an inch at a time. She woke anyway, about a third of the way, and did not open her eyes." },
    { t: 'p', text: "“Thank you,” she said. It was to him. Then, into the pillow: “Front desk makes you sign out.”" },
    { t: 'p', text: "She was asleep again before he was down the ladder. He found his shoes, and his shirt, and turned the undershirt right side out in the hall, under the Post-it." },
    { t: 'p', text: "The binder was open on the desk, at the same page. He signed out." }
  ],
  next: 'dock_monday'
});
