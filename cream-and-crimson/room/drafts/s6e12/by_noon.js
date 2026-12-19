// S6E12 by_noon — "By Noon" (Group C). sc 8, target ~800.
// SAT Nov 6, 2010, 9:15-9:50 AM; an inset on SR 37 (State Road 37, NOT an interstate) at 10:25. The Kappa Rho curb; the visitor lot.
// Caroline's one line EXACT ("She told me there is something. She did not tell me what. I did not ask."); the overnight is not otherwise characterized.
// m7 the film (Tri-X, three rolls; *tax*: Wes says "It's a tax." back); one line reads s6NoraLine (union_door c3); c6 "It's fine. It's a school." /
//   "ok." / "That's MY ok." (aloud on ok; by text at 9:53 on sink/come, plus *also maybe.* on come). Ellen 9:46. Nora is on SR 37 before ten; never at the tailgate.
// INSET exterior ~150 words: Martinsville, a red light, the typed list turned over, the purple marker, ***1.*** and nothing after it.
// c6 s6e12c6_sendoff (ok | sink | come) -> s6SendOff; m7 s6e12m7_film (three | tax) -> s6e12Film. Fixed: s6NoraHome; nora.trust +1 (< 35).
PART('by_noon', {
  title: "By Noon",
  location: "Kappa Rho · the curb",
  time: 'Sat Nov 6, 2010 · 9:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Football Saturday had started without anybody’s permission. Two blocks north somebody already had a speaker on a porch rail, and a truck went by with four boys in the bed, singing. It was cold on Jordan, and the street was already loud." },
    { t: 'p', text: "Caroline brought her to the curb at a quarter past nine, fed. Item eleven: breakfast was not optional. Nora had the typed list folded in quarters in the chest pocket of the army jacket, and she touched the pocket once on the way down the walk, the way their father touched his keys." },
    { t: 'p', text: "“I shot the back stairs,” she reported. “And the cook. And a radiator. And her hands.” A nod at Caroline. “Squaring a list.”" },
    { t: 'p', text: "“I was there,” Caroline said." },
    { t: 'p', text: "Nora crouched on the curb to retie a boot, the left one, which did not need it." },
    { t: 'p', text: "Caroline looked down at the top of her head, and then at Wes. She spoke quietly, plainly, one line, as she would have read a correction into the record." },
    { t: 'p', text: "“She told me there is something. She did not tell me what. I did not ask.”" },
    { t: 'p', text: "He took that in. His sister was tying a double knot eighteen inches from his shoe." },
    { t: 'p', text: "“Thank you,” he said." },
    { t: 'p', text: "“Do not thank me.” She buttoned the top button of the coat. “I liked her before she liked me.”" },
    { t: 'p', text: "She touched Nora’s shoulder once, lightly, on her way past. Then she went up the walk with her hands in her pockets. She had a tent to be under at ten, and she was not going to be late for it." },
    { t: 'p', text: "Nora stood up. She watched the door close. “Okay,” she said, to the door." },
    { t: 'card', kind: 'time', text: "9:40 AM · the visitor lot" },
    { t: 'p', text: "The Odyssey was where she had left it, straight. She opened the driver’s door and put the Nikon bag behind the seat and the Pentax on the passenger seat, and then she stood in the open door with one hand on top of it, because leaving took a minute." },
    { t: 'p', text: "Wes took the three rolls out of his jacket. They were still in the paper bag from the store. Tri-X, the yellow boxes." },
    { t: 'choice', id: 's6e12m7_film', style: 'action', prompt: "The film. You said film.", options: [
      { tag: 'Quiet', text: "Hand her the three rolls. Say nothing.",
        fx: { flag: { s6e12Film: 'three' }, log: "Sat Nov 6, the visitor lot. I gave Nora three rolls of Tri-X and didn't say anything." },
        blocks: [
          { t: 'p', text: "He held them out and said nothing." },
          { t: 'p', text: "She took the bag, looked inside it, and looked at him. Then she put the rolls in the inside pocket of her jacket, one at a time, over the list. She did not say thank you, which in their family meant she had decided it was not a present, so that she could keep it." }
        ] },
      { tag: 'Tax', text: "“It’s a tax.”",
        fx: { flag: { s6e12Film: 'tax' }, log: "Sat Nov 6, the visitor lot. I gave Nora three rolls of Tri-X and told her it was a tax." },
        blocks: [
          { t: 'p', text: "“It’s a tax,” he said, and held them out." },
          { t: 'p', text: "Nora looked at the bag, and at him, for a long second. Something went across her face and was put away. “That’s not how a tax works. You don’t pay it to me.”" },
          { t: 'p', text: "“It is this year.”" },
          { t: 'p', text: "She took them. She put the rolls in the inside pocket of her jacket, one at a time, over the list." }
        ] }
    ] },
    { t: 'if', cond: "f.s6NoraLine === 'name'", then: [
      { t: 'p', text: "“Tell Piper I’ll send her a bad one,” she said." },
      { t: 'p', text: "She had been told to learn the name, and she had learned it, and she was letting him hear that she had. It did not change what she had said in the Union. He knew that too." }
    ], else: [
      { t: 'p', text: "“Tell your girlfriend the fries were a good call,” she said." },
      { t: 'p', text: "She still did not say the name. He heard her not say it. He let it go; there would be other weekends to ask." }
    ] },
    { t: 'p', text: "He asked her, then, because somebody had to, and their mother was sixty miles away. He did not use the careful voice. “So?”" },
    { t: 'p', text: "Nora looked past him at the campus, at the limestone going gray in the cold light. She shrugged with one shoulder." },
    { t: 'p', text: "“It’s fine,” she said. “It’s a school.”" },
    { t: 'choice', id: 's6e12c6_sendoff', style: 'dialogue', prompt: "“It’s fine. It’s a school.” Your sister, in the door of your mother’s van.", options: [
      { tag: 'Hers', text: "“ok.”",
        fx: { flag: { s6SendOff: 'ok' }, log: "Sat Nov 6, the visitor lot. Nora said IU was fine, it was a school. I said ok." },
        blocks: [
          { t: 'p', text: "“ok,” he said. He said it the way she said it, flat, lowercase, with the period audible." },
          { t: 'p', text: "Nora pointed at him over the top of the door." },
          { t: 'p', text: "“That’s *my* ok.”" },
          { t: 'p', text: "She got in, and shut the door, and backed out of the space in one go, and drove." }
        ] },
      { tag: 'The sink', text: "“It’s a school with a sink the size of a car.”",
        fx: { flag: { s6SendOff: 'sink' }, log: "Sat Nov 6, the visitor lot. Nora said IU was fine, it was a school. I reminded her it had a sink the size of a car." },
        blocks: [
          { t: 'p', text: "“It’s a school with a sink the size of a car,” he said." },
          { t: 'p', text: "Nora looked at him with great contempt for some time. Then she got in, and shut the door, and backed out of the space in one go, and drove." }
        ] },
      { tag: 'Push', text: "“Then come to it.”",
        fx: { flag: { s6SendOff: 'come' }, log: "Sat Nov 6, the visitor lot. Nora said IU was fine, it was a school. I told her to come to it, then." },
        blocks: [
          { t: 'p', text: "“Then come to it,” he said." },
          { t: 'p', text: "Nora did not answer. She looked at him for a second as if he had stepped on something of hers, or picked it up. Then she got in, and shut the door, and backed out of the space in one go, and drove." }
        ] }
    ] },
    { t: 'p', text: "He stood in the empty space until the van turned onto Tenth and was gone. Then he took out the phone." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "on the road. 9:45. she parked it straight.", time: 'Sat 9:46 AM' },
      { from: 'mom', text: "Noon was the deadline. Who are you.", time: 'Sat 9:47 AM' },
      { from: 'mom', text: "230. —T.", time: 'Sat 9:48 AM' }
    ] },
    { t: 'if', cond: "f.s6SendOff === 'sink'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "that's MY ok.", time: 'Sat 9:53 AM' }
      ] },
      { t: 'p', text: "From the first red light. *It’s a school* had been the ok, then, and she wanted it on the record as hers." }
    ] },
    { t: 'if', cond: "f.s6SendOff === 'come'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "that's MY ok.", time: 'Sat 9:53 AM' },
        { from: 'nora', text: "also maybe.", time: 'Sat 9:53 AM' }
      ] },
      { t: 'p', text: "From the first red light. *It’s a school* had been the ok, then, and she wanted it on the record as hers. He read the second one four times standing in the lot, and did not answer it, so that it would stay the last thing in the thread." }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'set', fx: { flag: { s6NoraHome: true } } },
    { t: 'card', kind: 'location', text: "State Road 37 · Martinsville · 10:25 AM" },
    { t: 'p', text: "A gray Odyssey sat at a red light on State Road 37, northbound, first in line, with a gas station on one corner and a closed fruit stand on the other." },
    { t: 'p', text: "The radio was off. The Pentax lay on the passenger seat with the seat belt across it, buckled." },
    { t: 'p', text: "The driver took a folded sheet of paper out of the chest pocket of her army jacket. She unfolded it against the steering wheel. It was typed, eleven items, with eleven small checks in ink. She turned it over to the blank side." },
    { t: 'p', text: "She found a purple marker in the cup holder, uncapped it with her teeth, and wrote one thing at the top of the page." },
    { t: 'p', text: "***1.***" },
    { t: 'p', text: "She looked at it. The light changed. She capped the marker and drove north, with the page face up on the seat beside the camera, and on it the 1., in purple, and nothing after it." }
  ],
  next: 'rigged_lot'
});
