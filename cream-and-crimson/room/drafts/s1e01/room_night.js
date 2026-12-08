PART('room_night', {
  title: "Which Ain’t His Fault",
  location: "Briscoe Quad, 4th floor · Wes and Isaiah’s room",
  time: "Thu Aug 27, 2009 · 2:20 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "chose('c10_texts',2)", then: [
      { t: 'p', text: "Isaiah got up off his knees with a grunt, like a much older man, and reached over and turned off the desk lamp, and the room went dark the way only a cinderblock room can, all at once and completely." },
      { t: 'p', text: "Wes changed in the dark by feel: jeans over the chair, the shirt that smelled like four hundred people into the laundry bag his mother had labeled with his name in Sharpie, as if somebody might steal it. Isaiah didn’t say anything else. He had asked his one question and gotten his one answer, and he seemed to think that was a fair night’s work." }
    ], else: [
      { t: 'p', text: "The room was dark when he let himself in. He eased the door shut behind him with his palm flat on it so the latch wouldn’t snap, the way he had come home at night in Carmel for three years, and stood a second to let his eyes catch up." },
      { t: 'if', cond: "chose('c10_texts',0)", then: [
        { t: 'p', text: "His heart had mostly come back down on the stairs. Mostly. He could still feel the cinderblock in his shoulder blades." }
      ] },
      { t: 'if', cond: "chose('c10_texts',1)", then: [
        { t: 'p', text: "He got the phone out before he forgot, and turned the brightness down with his thumb so it wouldn’t wake anybody." },
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'wes', text: "in my room. not in a weird way.", time: '2:20 AM' }
        ] }
      ] },
      { t: 'p', text: "“You’re late,” said the bottom bunk. “I was about to call it in.”" },
      { t: 'p', text: "“Sorry.”" },
      { t: 'p', text: "“Don’t be sorry. I waited on you.” Isaiah’s long shape rolled out from under the sheet and onto its knees on the floor beside the bed, in one practiced motion, like a point guard getting back on defense. “Can’t start without the whole congregation.”" }
    ] },
    { t: 'p', text: "There was a line of light under the door from the hall, and it reached across the tile just far enough to catch the bottom of Reggie’s frame on the wall: the glass, a corner of the practice jersey, the young man in it squinting into some gym in 1986 as if he could see all the way to tonight." },
    { t: 'p', text: "Wes stayed where he was, by the desk, in the dark. You didn’t walk across a room while somebody prayed. Nobody had ever told him that. He just knew it, the way he knew to take his hat off indoors." },
    { t: 'if', cond: "chose('c10_texts',2)", then: [
      { t: 'p', text: "The bunk creaked as Isaiah got into it. The sheet settled. Somewhere down the hall a door shut. Then, out of the dark, as if he had just remembered where he’d left his keys:" },
      { t: 'p', text: "“Forgot one.”" },
      { t: 'p', text: "A breath. The voice dropped into the other register, the one from his father’s pulpit, unembarrassed, pitched to carry exactly as far as the ceiling." },
      { t: 'p', text: "“And bless my roommate Wes, who’s from Carmel, which ain’t his fault. Amen.”" },
      { t: 'p', text: "The sheet rustled. “Didn’t feel right,” Isaiah said in his normal voice, “leaving you off the list. He knows who you are. I just like Him to hear it from me.”" }
    ], else: [
      { t: 'p', text: "Isaiah prayed out loud. He didn’t lower his voice for company and he didn’t raise it either; he talked the way you would talk to somebody sitting on the end of your bed who had all night. He prayed for his mother, by name, Yvette, and for her feet, which were on concrete all day. For Imani, that she would stop rolling her eyes before they stuck. For Joy, who was ten and would be fine. For his daddy’s knees. For Coach Crean’s patience, which he said was being sorely tested, and for a spot, any spot, at the end of the bench." },
      { t: 'p', text: "Then a pause, and the voice dropped into a different register, the one from his father’s pulpit, pitched to carry exactly as far as the ceiling." },
      { t: 'p', text: "“And bless my roommate Wes, who’s from Carmel, which ain’t his fault. Amen.”" },
      { t: 'p', text: "The bunk creaked as he got back into it." }
    ] },
    { t: 'p', text: "Wes stood in the dark with that for a second. It went in somewhere and stayed." },
    { t: 'p', text: "“Thank you,” he said." },
    { t: 'p', text: "“Don’t thank me, I didn’t do it.” Isaiah yawned enormously. “I just put in the request.”" },
    { t: 'p', text: "Wes unbuckled the watch. He did it slowly, the way a person does at the end of a day, working the leather strap back through the keeper with his thumb, and held it a moment in his palm, still warm from his wrist. Then he wound it, the small crown between finger and thumb, twenty turns, the faint ratchet of it the loudest thing in the room. He set it face-up on the desk, by the lamp, where he would see it first thing. He put the phone down next to it, screen up." },
    { t: 'p', text: "His wrist felt light without it. It felt like a wrist." },
    { t: 'if', cond: "f.firstCorrection", then: [
      { t: 'p', text: "He took the torn page out of his pocket and unfolded it and read it again by the light of the phone on the desk, bent close over it: the tiny fast slant, his own signature under it, larger, like a kid’s. He folded it back along the same lines." }
    ] },
    { t: 'if', cond: "f.saidHeDid", then: [
      { t: 'p', text: "*He did.* He said the two words again in his head, and waited to feel sorry he had said them out loud, to a stranger, on a fire escape. He waited a while. It didn’t come." }
    ] },
    { t: 'if', cond: "f.toldTeach", then: [
      { t: 'p', text: "*A history teacher. High school.* He tried the sentence once more, silently, standing in the dark, to see if it was still true now that someone else had heard it. It was." }
    ] },
    { t: 'p', text: "He climbed the ladder to the top bunk and lay down on top of his mother’s sheets without getting under them, and the mattress made the sound of a mattress nine hundred freshmen had lain on before him. The ceiling was close enough to touch. He didn’t touch it." },
    { t: 'if', cond: "chose('c02_hand','Lie') || chose('c02_hand',1)", then: [
      { t: 'p', text: "From below, almost asleep, slurred at the edges: “Car door, huh.”" },
      { t: 'p', text: "“Go to sleep.”" },
      { t: 'p', text: "“I’m just saying.” The sheet rustled. “That’s a strong door.”" }
    ] },
    { t: 'if', cond: "f.reboundsEarly", then: [
      { t: 'p', text: "“Five-fifteen,” Isaiah said into his pillow." },
      { t: 'p', text: "“I heard you.”" }
    ] },
    { t: 'p', text: "Isaiah’s breathing went long and even inside a minute, the way it only does for people with nothing on their conscience or a lot of practice. Out the window the stadium lot was a grid of orange lights with one silver Accord in it." },
    { t: 'p', text: "On the desk below, the phone lit up once, a small square of white on the ceiling, and went dark again." },
    { t: 'p', text: "He didn’t climb down to see what it was." }
  ],
  next: 'tag_den'
});
