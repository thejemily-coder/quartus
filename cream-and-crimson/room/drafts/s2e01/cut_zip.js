PART('cut_zip', {
  title: "The Zipper",
  location: "Read Center · the room at the end",
  time: 'Fri Dec 4, 2009 · 5:05 PM',
  pov: 'ruthann',
  heat: 0,
  blocks: [
    { t: 'p', text: "Ruth Ann Yoder’s side of the room had the quilt, the list on the wall, and the box of envelopes with the stamps already on. Her roommate’s side had a garment bag, unzipped the length of the bed like a thing that had been dissected and found to contain a dress." },
    { t: 'p', text: "The dress was the color of a wine that nobody in Shipshewana drank. The tin on the desk was shut. By the door stood a canvas tote with a pair of flat shoes in it, heels together. Those were for tomorrow." },
    { t: 'p', text: "Ruth Ann had ironed the collar of her own blouse twice that afternoon. She was going nowhere. She had noticed at the second pass, with the iron in her hand, and had looked for the reason and not found one. She entered it as unexplained." },
    { t: 'p', text: "Down the hall somebody’s radio had “Love Story” on. She hummed four bars of it before she noticed that too, and stopped." },
    { t: 'p', text: "“Would you.”" },
    { t: 'p', text: "Caroline had her back turned and her hair held up off her neck in one fist. The dress was open to the waist. Ruth Ann did the zipper as she did everything, without hurry, with a finger behind it to keep the lining out of the teeth. Then came the hook and eye at the top. It took her two tries. The eye was the size of a comma." },
    { t: 'p', text: "“They make these for people with a second person.”" },
    { t: 'p', text: "“They make them for people with a mother, Yoder. I am improvising.”" },
    { t: 'p', text: "Ruth Ann spoke to the back of the dress. She had had the thing since Wednesday, and it had not gone off the list by itself." },
    { t: 'p', text: "“A man was short with me at the clinic. Twice. Wesley Kincaid was next in the line.”" },
    { t: 'p', text: "The fist tightened in the hair. It was by a degree. A roommate would see it, and this one did." },
    { t: 'if', cond: "f.clinicLine === 'quiet'", then: [
      { t: 'p', text: "“He said, ‘She told you twice. It’s the same list both times.’”" }
    ], else: [
      { t: 'if', cond: "f.clinicLine === 'sir'", then: [
        { t: 'p', text: "“He said, ‘Sir. Friday morning. She said when. I’d write it down.’”" }
      ], else: [
        { t: 'p', text: "“He said, ‘The line’s behind me. It’s shorter than this conversation.’”" }
      ] }
    ] },
    { t: 'p', text: "She gave it as he had given it, at the same speed. She did not do his voice. She had no other voices." },
    { t: 'p', text: "“He did not raise his voice. He did not look at me. Then the man was polite.”" },
    { t: 'p', text: "“And what did you say.”" },
    { t: 'p', text: "“I said I had it.” A half-second went by. “I did have it. I also said I noticed.”" },
    { t: 'p', text: "Caroline let her hair down. It fell where it was supposed to. In the mirror on the closet door her face was doing nothing." },
    { t: 'p', text: "“That sounds like him.”" },
    { t: 'p', text: "It was four words. She had said them as you say a thing about weather. Ruth Ann considered the four words, and then the mirror." },
    { t: 'p', text: "“You say that as if you had a list.”" },
    { t: 'p', text: "“I have a study group, Ruth Ann.”" },
    { t: 'p', text: "“Yes. That is what I said.”" },
    { t: 'p', text: "Caroline put in the second earring. It took her no tries at all." },
    { t: 'p', text: "Four floors down, in the last of the light, Reid Halloran stood at the curb in a tuxedo with his hands in his pockets. He was looking up at the wrong window, two to the left, and waving at it." },
    { t: 'p', text: "Caroline picked up the camel coat. She did not put it on over the dress. She carried it." },
    { t: 'p', text: "“Don’t wait up.”" },
    { t: 'p', text: "“I am never up. I will hear you anyway.”" },
    { t: 'p', text: "At the door Caroline stopped. She said it to the door." },
    { t: 'p', text: "“Thank you for the eye.”" },
    { t: 'p', text: "It was the hook and eye. Ruth Ann knew that." },
    { t: 'p', text: "Ruth Ann stood the board behind the door and wound the cord around the iron, which was cold. She ironed nothing else that night." }
  ],
  next: 'porch_fri'
});
