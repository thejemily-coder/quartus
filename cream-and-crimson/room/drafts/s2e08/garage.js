PART('garage', {
  title: "Carried Across",
  location: "The Kincaid house · the garage",
  time: 'Sun Jan 3, 2010 · 10:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At half past ten on Sunday night his father was in the garage, putting the tree stand on its nail." },
    { t: 'p', text: "The stand was green and cast iron and had come with the house, and it had its own outline on the pegboard like everything else, high up on the left where a thing went that was used once a year. His father held it up against the line in both hands and found the nail by feel through the hole in the leg. He had done it every January Wes could remember. It took him longer than it needed to, every year, because he would not hang a thing crooked inside its own drawing." },
    { t: 'p', text: "Wes sat on the step stool by the kitchen door, where he had sat on Christmas Eve. Nobody had asked him out. Nobody had sent him in. The Audi ticked, though it had not been anywhere since Mass. It was the cold of a room with cars in it." },
    { t: 'p', text: "At the end of the bottom row, past the grandfather’s level, was the newest line on the wall: a small house with a pitched roof and a perch, drawn in pencil, not yet gone over in black. There was nothing hung in it. The pegboard showed through the holes where a birdhouse would go." },
    { t: 'if', cond: "f.nine2 === 'counsel'", then: [
      { t: 'p', text: "“Bill Feeney’s a careful man,” his father said to the stand, getting the leg square. “That isn’t a criticism.”" },
      { t: 'p', text: "“I know it isn’t.”" },
      { t: 'p', text: "“I wanted it said in here. In the kitchen it would have sounded like one.”" }
    ], else: [
      { t: 'if', cond: "f.nine2 === 'withdraw'", then: [
        { t: 'p', text: "“Colin Ambrose,” his father said to the stand, getting the leg square, “sounds like somebody I’d hire.”" },
        { t: 'p', text: "“He’d tell you he’s going to be a historian.”" },
        { t: 'p', text: "“Then I’d hire him to tell me what happened. People pay for that. They pay more than you’d think.”" }
      ], else: [
        { t: 'p', text: "“Your mother moved one comma,” his father said to the stand, getting the leg square. “In thirty-one years I have never seen her move only one.”" },
        { t: 'p', text: "“She put the pen down after.”" },
        { t: 'p', text: "“I saw.” He let go of the stand, and it stayed. “I’ve seen her mark a Christmas letter from her own sister.”" }
      ] }
    ] },
    { t: 'p', text: "The jumper cables were on the hook by the side door. They had come in out of the Accord’s trunk that afternoon; his father had been through the car the way he went through any car that had been somewhere, dipstick and tires and the spare, and had hung the cables up to look at them properly, coiled, red and black, with the card still wired to the coil in its sandwich bag under clear packing tape. Block capitals. Two ruled lines at the bottom, one a sixteenth of an inch under the other, the way his father ruled the bottom of anything he meant to be final." },
    { t: 'p', text: "Wes looked at the coil for a while." },
    { t: 'p', text: "“You should replace your jumper cables.”" },
    { t: 'p', text: "His father turned his head. “Says who?”" },
    { t: 'p', text: "“Somebody who read the card.”" },
    { t: 'p', text: "A pause, while the man looked at his own cables as if they had said something behind his back." },
    { t: 'p', text: "“…The clamps are fine.”" },
    { t: 'p', text: "“They’re from the Carter administration.”" },
    { t: 'p', text: "“So am I,” said his father, “professionally.”" },
    { t: 'p', text: "He did not ask who. He had not asked on Friday either, at the Accord with the hood up, when not asking had cost him a tank of gas and two folded twenties. He seemed to have some of it left over. He did not spend it. He went to the bench and wiped his hands on the shop rag, which did nothing to them, and folded the rag, and put it on its corner." },
    { t: 'p', text: "Then he leaned on the bench with both hands behind him, facing his son, and looked at him the way he looked at very few things in this house, which was directly and for no reason Wes could see." },
    { t: 'p', text: "“The grade you keep checking.”" },
    { t: 'p', text: "Wes did not move. He had looked at it more times since December than he would have admitted to anyone: from his bedroom, from the den with the laptop turned away, on a page that said the same thing every time. Nobody had been in the room for any of it. He had thought nobody had." },
    { t: 'p', text: "“An A.”" },
    { t: 'p', text: "His father nodded, once. It was not congratulations. It was the nod for a number that had come back where he had expected it." },
    { t: 'p', text: "“And what would you do with it?”" },
    { t: 'p', text: "It was a question about him. Not about the family, not about the route, not about Kelley or Columbus or what would be said at Easter. His father had asked him how the grip was, and whether he was drinking water, and what he’d got in finite math. In eighteen years he had not asked him this." },
    { t: 'p', text: "There was a word for the answer. In this garage, on Christmas Eve, with the Scotch on the bench and Denny on the stool, it had been on the end of his tongue and had not been his to say. It was nearer now. It was in the room." },
    { t: 'choice', id: 'e8c3_teach', style: 'dialogue', prompt: "*“And what would you do with it?”*", options: [
      { tag: 'Out loud', text: "“Teach.”",
        fx: { stat: { fatherSon: 1 }, flag: { jimTeach: 'said' }, log: "The garage. His father asked what he’d do with it. One word." },
        blocks: [
          { t: 'if', cond: "(s['wes.want'] || 0) >= 7", then: [
            { t: 'set', fx: { setStat: { 'wes.want': 8 } } }
          ], else: [
            { t: 'set', fx: { stat: { 'wes.want': 1 } } }
          ] },
          { t: 'p', text: "“Teach.”" },
          { t: 'p', text: "One word, in a garage, to the man who had paid for Kelley. It went out into the cold and did not come back, and nothing fell off the wall." },
          { t: 'p', text: "His father did not say anything. He turned round to the pegboard and took the tree stand down off its nail, which it had been on for four minutes, and looked at it, and put it back. He took a long time over the nail. Wes watched the back of his neck." },
          { t: 'p', text: "“I only carried it across,” his father said." },
          { t: 'p', text: "“Carried what?”" },
          { t: 'p', text: "“The other thing. The route.” He was still facing the wall. “It was handed to me, and I carried it across to you. That’s all I did with it. I never asked what you’d have picked up on your own.”" },
          { t: 'p', text: "The Audi ticked. Somewhere in the house the dishwasher changed its mind about something." },
          { t: 'p', text: "His father turned round. His face was the one he wore coming out of a long case, which was no face at all, and his eyes were not quite doing what the rest of it was." },
          { t: 'p', text: "“History,” he said." },
          { t: 'p', text: "“History.”" },
          { t: 'p', text: "He nodded at that the same way he had nodded at the A. Then he walked past the step stool to the door into the house, and reached past his son, and turned the light off from the switch by the door, not the one by Wes’s shoulder, so that for a second they were both standing in the dark of a room with cars in it." },
          { t: 'p', text: "“Your mother,” his father said, “is going to be unbearable.”" }
        ] },
      { tag: 'Hold it', text: "“I don’t know yet.”",
        fx: { flag: { jimTeach: 'held' } },
        blocks: [
          { t: 'p', text: "“I don’t know yet.”" },
          { t: 'p', text: "It was true in the way a thing is true when you have decided it will be for one more night." },
          { t: 'p', text: "His father considered him. “That’s an honest chart.”" },
          { t: 'p', text: "He waited, though. He waited long enough that it was plain he would have taken more, and long enough that Wes knew he knew there was more, and then he let it go, the way he let a resident get to the end of a wrong sentence without help." },
          { t: 'p', text: "“When you know,” he said, “I’d like to hear it before the registrar does.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "His father went past him to the door and turned the light off, and the garage was a room with cars in it and an outline of a birdhouse on the wall that nobody could see." }
        ] },
      { tag: 'The route', text: "“Finish Kelley. Then see.”",
        fx: { stat: { 'wes.want': -1 }, flag: { jimTeach: 'route' } },
        blocks: [
          { t: 'p', text: "“Finish Kelley. Then see.”" },
          { t: 'p', text: "“That’s the sensible order.”" },
          { t: 'p', text: "His father looked at the pegboard: at the bottom row, and the level at the end of it, and the pencil outline past the level with nothing in it." },
          { t: 'p', text: "“It’s what I’d have said,” he said. “At your age it’s exactly what I said.”" },
          { t: 'p', text: "He did not say to whom. He went past the step stool and turned the light off at the door, and Wes sat a minute longer in the dark with a sensible order and a word he had not used, which was still in the room. He could feel where it was." }
        ] }
    ] }
  ],
  next: 'call_sun'
});
