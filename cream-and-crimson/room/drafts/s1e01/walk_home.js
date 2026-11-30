PART('walk_home', {
  title: "Twenty Minutes",
  location: "North Jordan Avenue to Fee Lane",
  time: "Thu Aug 27, 2009 · 12:59 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was the last one out. He was carrying one of them." },
    { t: 'p', text: "Sully’s knee had gone on the Den stairs, the bad one, on the third step from the bottom, with a sound like a folding chair. He had not stopped smiling at any point since. He hung between Wes and Teo with an arm around each of their necks and his feet doing a kind of ceremonial work on the sidewalk, touching down for form’s sake." },
    { t: 'p', text: "“This is nothing,” he told North Jordan Avenue. “I’ve been banned from two Applebee’s and I’m proud of one of them.”" },
    { t: 'p', text: "Juice walked ahead with his glasses back on, counting on his fingers. “Six. No. There was the one Dez handed me, that’s seven. Unless the one Dez handed me was the one I already had.” He started over. “Five.”" },
    { t: 'p', text: "“It was nine,” said Naveen, without looking up. He had his phone out, held close to his face in the dark like a candle, and was already uploading, tagging people faster than anyone could have untagged them, which was the point." },
    { t: 'p', text: "Tanner walked with his face turned up a little, a boy coming out of a movie. “He knew my name,” he said, to no one. “Second time. He just *knew* it. Reid Halloran.” He said the whole name, both halves, like a man saying *Mickey Mantle*." },
    { t: 'p', text: "“Tonight,” Lincoln announced, and wrote it in the air with one finger, a headline. “STRONG AUDIENCE.”" },
    { t: 'p', text: "Isaiah, sober as a deacon, walked backward in front of them all and grinned at each of them in turn, as if he had personally arranged the night and was pleased with how it had come out." },
    { t: 'if', cond: "f.sliceVow", then: [
      { t: 'p', text: "In his free hand Wes was carrying a single slice of party pizza on a paper plate, which he had taken from a box in the Den kitchen at 12:59 while a Zeta in a visor watched him do it and decided not to ask. He held it level and a little away from his body, the way you would carry evidence to a car. It was eight-tenths of a mile to Briscoe." }
    ] },
    { t: 'p', text: "Across the street, Lambda Nu had gone dark. The porch light was off now, the paperback and the tweed gone in. But the man in the Kentucky cap was still at the rail, alone except for the dog, which might have been furniture. No cigarette. Nothing in his hands at all. He was watching the street empty out the way he had watched it fill." },
    { t: 'p', text: "He took two fingers off the rail." },
    { t: 'p', text: "Wes, with a Sullivan on one shoulder, lifted two fingers back. Nobody else saw it." },
    { t: 'p', text: "At the corner a Jeep came by with the doors off, slow, a driver in sunglasses at one in the morning and a boy standing up in the back like a figurehead. The radio was all the way up. For six seconds North Jordan Avenue was “1901,” the guitars bright as tin, the whole street one bar of somebody else’s better summer, and then the Jeep turned onto Tenth and took the song with it." },
    { t: 'p', text: "Fee Lane was quieter, all trees and sprinklers, the stadium lights off and the stadium itself only a darker shape against the dark. Halfway up Fee Lane, Wes realized he had not looked at his phone since ten. He shifted Sully, got it out of his back pocket with two fingers, and thumbed the screen awake." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(219) 555-0148', items: [
      { from: '(219) 555-0148', text: "where r u?? i'm off at 12. if ur at a frat party i'll kill u. ok bring me back a slice tho", time: '11:52 PM' }
    ] },
    { t: 'p', text: "No name. Just a 219, which was the Region, which was the top corner of the state, which was a girl on a stool with a cup of ice. She had typed it on number keys, a few presses a letter, rationing." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'dez', text: 'tagged you in a photo.', time: 'Today at 12:09am' }
    ] },
    { t: 'p', text: "The photo was the Zeta main floor: red cups, a sweating crowd, the boar over the mantel lit up like a saint. Dez had his arm around Isaiah in the middle of it, both of them laughing. Wes was at the edge of the frame, half cut off, a cup in his hand, not looking at the camera. He was looking at a door." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "saw on fb you're at a zeta thing?? be careful. text me when you're home. not in a weird way.", time: '12:14 AM' }
    ] },
    { t: 'p', text: "Five minutes after the tag went up, in Forest, a mile and a half south, she had seen it and decided what she was allowed to say. *Not in a weird way.* She had to say that now. A month ago she wouldn’t have had to." },
    { t: 'p', text: "He read them both again. He put the phone back in his pocket." },
    { t: 'p', text: "He walked the others to Briscoe. At the doors Isaiah ducked under Sully’s free arm and took his weight without being asked, and Sully said “*Big man*” with enormous tenderness, and the pack went in through the glass in a slow, loud knot, Juice still counting, Lincoln holding the door like an usher. Isaiah looked back once, over Sully’s red head. Wes lifted the hand without the plate. *Go on.*" },
    { t: 'p', text: "Then he kept walking." },
    { t: 'p', text: "He went the long way around the stadium lot, between the white lines of empty spaces, past the Odyssey’s space and the Buick’s, which were only spaces now, and past his own Accord, asleep under a light. The sprinklers on the stadium lawn ticked around in the dark. He did not take the phone out again. Two people had been kind enough to ask where he was, and he walked a lap of a parking lot instead of telling either one, and did not think about why." },
    { t: 'if', cond: "chose('c08_deserved','Lie') || chose('c08_deserved',3)", then: [
      { t: 'p', text: "He thought instead about a girl on a fire escape looking at him for one full second and saying, *No, it wasn’t*, and then letting it go, as if she had written it down somewhere and could afford to wait." }
    ], else: [
      { t: 'p', text: "He thought instead about a girl on a fire escape who had looked at his hand and said *Good*, and he turned the word over, looking for the angle where it made sense, and kept turning." }
    ] },
    { t: 'beat', text: "Twenty minutes. Neither phone buzzed again." }
  ],
  next: 'cut_saab'
});
