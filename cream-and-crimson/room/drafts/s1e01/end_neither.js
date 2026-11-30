PART('end_neither', {
  title: "The Long Way",
  location: "Memorial Stadium lot · the Briscoe lobby · Briscoe 4",
  time: "Thu Aug 27, 2009 · 1:25 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone lay face-down on the step beside him, a small black rectangle on the concrete, and after a while he picked it up without turning it over and put it in his pocket, the way you pocket a stone you have decided not to throw." },
    { t: 'p', text: "Then he got up and went the long way. He had already been around the stadium once tonight. He went around again." },
    { t: 'p', text: "Memorial Stadium at half past one in the morning was a limestone cliff with the lights off. The gates were chained, big loops of chain with padlocks the size of a fist, and somebody had left a single crimson pom-pom wedged in the fence by the ticket windows, from some Welcome Week thing, shedding strands in the breeze. The sprinklers were on. He could hear them before he saw them: the patient *tsk-tsk-tsk* of the heads ratcheting around on the lawn by the north end, throwing silver arcs across the grass under the parking-lot lights, then the long hiss as each one swung back. The whole night smelled like wet grass and hot concrete cooling." },
    { t: 'p', text: "He crossed the empty lot toward Assembly Hall, which sat beside the stadium like a giant overturned bathtub, and sat down on the low wall at the edge of its lot with his feet on the asphalt and his forearms on his knees." },
    { t: 'p', text: "He did nothing with his hands." },
    { t: 'p', text: "It was rare. He noticed how rare it was while he did it. His hands were usually carrying something, a fridge, a futon, a box of sheets, the far end of somebody’s couch, a beer, a slice. Somebody else’s anything. Now they hung between his knees with nothing in them, the right one turned a little so the knuckle caught the sodium light, and he let them hang there and didn’t look at them." },
    { t: 'if', cond: "chose('c08_deserved', 'Lie')", then: [
      { t: 'p', text: "He thought about *No, it wasn’t.* The way she had said it, not unkindly, not even surprised, as if he had told her the sky was green and she had decided to let him live with that. The full second she had looked at him first. Nobody he had ever told that story to had looked at him for a full second." }
    ], else: [
      { t: 'p', text: "He thought about *Good.*" },
      { t: 'p', text: "Just that. One word, on a steel step, from a girl with her shoes off. *Good.* As if it were a reasonable thing to have done. As if she had looked at the hand and been on its side. He turned the word over and over and couldn’t find the bottom of it." }
    ] },
    { t: 'p', text: "He did not think about the phone in his pocket. He did not think about the two people who had been kind enough, tonight, to ask where he was, one of them in short hard capitals and one in a voice he knew better than his own, or about why he had put the phone face-down on the step instead of answering either. That was a thing he could have thought about. He had a lot of practice at not thinking about things, and he was good at it, and he used it." },
    { t: 'p', text: "The sprinklers came around. A car went by on Seventeenth with its windows down and a song he didn’t know. Far off, across campus, somebody whooped, one long Welcome Week whoop, and was answered by somebody else, and then nothing." },
    { t: 'p', text: "He sat until his legs told him to stop. Then he walked back." },
    { t: 'card', kind: 'time', text: "2:02 AM" },
    { t: 'p', text: "The lobby had gone to its night shape. Half the overheads off. The corkboard gone gray. The vending machine by the mailroom humming its one note, a long low B-flat that had probably been humming since 1966." },
    { t: 'p', text: "Behind the desk, a boy he had never seen, in a Halo 3 shirt, with an Xbox controller in both hands and the cord running back into the office, where a staff TV was full of tiny football players. The boy did not look up when the doors opened." },
    { t: 'p', text: "In one of the lobby armchairs, the big square vinyl ones nobody sat in on purpose, Dani Castellano was asleep." },
    { t: 'p', text: "She was folded into it sideways, knees up, still in the staff polo two sizes too big, her name tag crooked on her chest, her curls fallen down over her face so that only her mouth showed, a little open. One hand hung over the arm of the chair. In the fist of the other, against her collarbone, was a crumpled peppermint wrapper, held tight, as if somebody might try to take it." },
    { t: 'p', text: "At her feet, squared neatly against the leg of the chair, was his box. His mother’s handwriting. THIS SIDE UP, underlined twice. She had brought it out from behind the desk and set it there and sat down next to it, apparently, to wait. On the top flap was a yellow Post-it in hard black capitals:" },
    { t: 'beat', text: "U OWE ME A SLICE. — D (5th fl)" },
    { t: 'p', text: "He stood there for a long moment with his hands in his pockets." },
    { t: 'p', text: "It was easy to know what to do. That was the thing about him, if anybody had asked, and nobody had: he didn’t know what he wanted, most days, but he almost always knew what to do." },
    { t: 'if', cond: "has('sliceVow')", then: [
      { t: 'p', text: "He took the paper plate out from under his arm, where it had ridden eight-tenths of a mile and twice around a football stadium, and set it on the wide flat arm of her chair, slice and all, square to the edge. Cold pepperoni. Not sausage. He had checked." },
      { t: 'p', text: "Then he peeled the Post-it off the box, turned it over, borrowed the beaded pen from the counter without the Xbox kid noticing, and wrote on the back in his own careful print:" },
      { t: 'beat', text: "Evidence. — C." },
      { t: 'p', text: "He stuck it to the plate. He put the pen back." }
    ], else: [
      { t: 'p', text: "He knelt by the box and opened the flaps, quietly, one at a time. Sheets, in plastic. And on top, folded in a square the way his mother folded everything, the gray IU fleece she had packed because the weather in Bloomington, she said, was not to be trusted." },
      { t: 'p', text: "He shook it out and laid it over her, over the polo and the knees and the hand with the peppermint wrapper, and tucked one edge in along the arm of the chair so it wouldn’t slide. She didn’t stir. He peeled the Post-it off the box and stuck it to his own shirt, and closed the flaps." }
    ] },
    { t: 'set', fx: { stat: { 'dani.bond': 1 }, log: "Left something for Dani in the lobby without waking her." } },
    { t: 'p', text: "He did not wake her. It did not occur to him to wake her. She had been on that stool since four in the afternoon, and she was asleep, and asleep was a thing a person should get to finish." },
    { t: 'p', text: "He picked up his box and took the stairs." },
    { t: 'p', text: "Four flights. The north stairwell was quiet now, the bass gone, only his own feet on the concrete and the buzz of the caged bulbs. On four, the hallway was asleep, doors shut, a whiteboard on somebody’s door that said SULLY IS NOT HERE in Sully’s handwriting, every room dark." },
    { t: 'p', text: "Every room except the lounge, where Lincoln Zhou was ironing." },
    { t: 'p', text: "He had the board set up in front of the TV, which was off. He was wearing a Yankees cap, boxers, and an expression of total professional calm, and he was ironing an Abercrombie & Fitch shirt with a moose on the chest at two in the morning, steam rising off the moose in little clouds. When he saw Wes in the hallway he lifted the iron off the shirt and raised it to the brim of his cap in a crisp salute." },
    { t: 'p', text: "“Wes. Tomorrow I meet my academic advisor,” Lincoln said. “First impression. In China the first impression is everything. In America also, I think, but here you pretend it is not.” He considered the moose. “I am pretending very hard.”" },
    { t: 'p', text: "“Goodnight, Lincoln.”" },
    { t: 'p', text: "“Goodnight, brother.” A pause. He wrote something on the notebook beside the iron. “Laugh,” he murmured. “Small.”" },
    { t: 'p', text: "The door to his room was open a crack, a stripe of desk-lamp light across the hall carpet. He pushed it a little wider and stopped." },
    { t: 'p', text: "Isaiah was on his knees beside his bed, in a practice shirt and basketball shorts, elbows on the mattress, hands folded, head down. He was praying out loud, but low, the words not quite separate from one another, a murmur with a rhythm to it like water going over rocks. He was finishing. Wes could hear him finishing: the shape of it gathering up, the way his father’s had in the hallway that morning, toward an end." },
    { t: 'p', text: "Wes stood in the doorway with the box in his arms and waited. It was nothing he decided. It was his mother’s hand on the back of his neck in the pew at Our Lady of Mount Carmel, every Sunday for eighteen years. You don’t walk in on somebody talking to God." },
    { t: 'p', text: "“I can hear you standing there,” Isaiah said, eyes still closed, without lifting his head. “You can come in. It’s your room.”" },
    { t: 'p', text: "He came in. He set the box on his desk, under the window, next to the lamp his mother had wrapped in four towels. Isaiah said *amen* to the mattress, firmly, like closing a car door, and pushed himself up and sat back on his heels and looked at him." },
    { t: 'p', text: "He looked for a while. Not the way people looked at the hand. Just at him, the whole of him, standing by his desk at two in the morning with nothing to carry." },
    { t: 'p', text: "“You good?” Isaiah said." },
    { t: 'p', text: "It was Connor’s question. It was exactly Connor’s question, in Connor’s exact place in a sentence, the two words his brother had been asking him in doorways and in the car and across the dinner table for seventeen months, carefully, a beat too carefully, every time. And here it was in a stranger’s mouth, in a room that still smelled like new paint and Yvette Booker’s fabric softener, from a boy who had known him for sixteen hours and had no reason to be careful at all." },
    { t: 'p', text: "It landed somewhere he wasn’t guarding." },
    { t: 'choice', id: 'c11_last', style: 'dialogue', prompt: "“You good?”", options: [
      { tag: 'Deflect', text: "“Yeah.”",
        fx: { log: "Told Isaiah he was good." },
        blocks: [
          { t: 'p', text: "Isaiah looked at him one second longer." },
          { t: 'p', text: "“Mm,” he said. “Okay.”" },
          { t: 'p', text: "He did not believe it. He let Wes see that he did not believe it, the way you let somebody see you put a twenty in their coat pocket, and then he didn’t push, and got up off his knees, and that was somehow worse and better at the same time." }
        ] },
      { tag: 'Truth', text: "“I talked to a girl for two hours and I don’t know her major.”",
        fx: { stat: { 'isaiah.bond': 2 }, log: "Told Isaiah about the girl on the fire stairs." },
        blocks: [
          { t: 'p', text: "Isaiah stared at him. Then his whole face went, slowly, from the mouth outward." },
          { t: 'p', text: "“Two hours,” he said. “*Two hours.* And you don’t know her major.”" },
          { t: 'p', text: "“It didn’t come up.”" },
          { t: 'p', text: "“What came up, then? For two hours? What did y’all—” He held up a hand. “No. Don’t tell me. Don’t ruin it.” He sat down on the edge of his bed and shook his head at the floor, delighted, like a man at a buzzer-beater. “Wes. That’s the best thing I ever heard.”" }
        ] },
      { tag: 'A job', text: "“Can I come shoot with you? I’ll rebound.”",
        fx: { stat: { 'isaiah.bond': 2, 'wes.temperFloor': -1 }, flag: { reboundsEarly: true }, log: "Asked to rebound for Isaiah in the morning." },
        blocks: [
          { t: 'p', text: "Isaiah didn’t answer right away. He looked at Wes like he was checking a free-throw line, the distance, the angle, whether the thing was really there." },
          { t: 'p', text: "Then he reached over and set the alarm clock on his desk without looking at it, the click loud in the room." },
          { t: 'p', text: "“Five-fifteen,” he said. “I don’t wait.”" }
        ] }
    ] },
    { t: 'p', text: "Wes sat down on his own bed, on his mother’s sheets, and took the phone out of his pocket for the first time since the steps and turned it over." },
    { t: 'p', text: "Two threads. The 219 number, short and hard, *bring me back a slice tho.* And under it Hannah’s, *text me when you’re home. not in a weird way.* He was home. He looked at it for a long time with his thumb over the screen, not typing, until the screen gave up on him and dimmed, and then went dark on its own, and he was holding a small black nothing in the lamplight." },
    { t: 'p', text: "He put it on the desk, face-down, next to the box." }
  ],
  next: 'room_night'
});
