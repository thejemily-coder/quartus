PART('cold_open', {
  title: "Five-Fifteen",
  location: "Briscoe Quad, 4th floor · then the SRSC, court 6",
  time: "Thu Aug 27, 2009 · 5:14 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 2 } } },
    { t: 'p', text: "The watch lay face-up on the desk where he had left it, by the lamp, and it said 5:14. He had last looked at it at twenty to three. That came to two hours and thirty-four minutes of sleep, and the watch was not going to round up." },
    { t: 'p', text: "Under a pillow on the bottom bunk a Samsung went off like a marimba in a sock. It got through one bar. By the time Wes had his chin over the rail Isaiah Booker was sitting on the edge of the mattress, dressed, one shoe tied and working on the other, a man who had beaten his own alarm and let it ring out of courtesy." },
    { t: 'p', text: "He did not ask. He had asked yesterday, and been told something that was not a no, and he seemed to feel the paperwork was in order. He finished the knot, reached under the desk, and came up with a basketball in each hand. He held one of them up toward the top bunk at the end of a very long arm and waited, looking at the wall, the way you hold a door for somebody without making them hurry." },
    { t: 'p', text: "Wes climbed down. He found shorts by feel. He buckled the watch on in the dark." },
    { t: 'p', text: "Outside it was still last night. The stadium lot ran north under its orange lights, and one of the forty cars in it was a silver Accord asleep under a pole. Sprinklers ticked around on the practice fields for nobody. Isaiah walked with one earbud in and the other swinging against his chest, and out of the loose one, thin as a wire, came a choir and a man telling the choir what to do. Kirk Franklin. It was the only talking anybody did for eight minutes." },
    { t: 'p', text: "The rec center smelled of chlorine and floor wax and had one bank of lights on, at the far end, over court six. Isaiah walked to the right elbow, turned, and bounced Wes the ball so that he could have it passed back." },
    { t: 'p', text: "That was the job. The shot went up. It went in, and Wes took it out of the net and put it back in Isaiah’s hands, two-handed, chest high, a little right, where the hands already were. Or it didn’t go in, and that was the part he turned out to know. He had spent eleven years sixty feet from a release point, reading what a ball was going to do while it was still in somebody’s fingers. A miss told you where it was headed the way a curveball did: early, and in the wrist. He was under it when it came off the rim. Then it was back in the shooting pocket, and the next one was already going up." },
    { t: 'p', text: "It was catching with the mask off. Nobody called the game. He had only to be where the thing came down, and get it back to the one person in the building who knew what to do with it. The watch stayed on his wrist the whole time. He had never played anything in a watch in his life." },
    { t: 'p', text: "Isaiah worked around the arc like a man reading meters. He did not count shots. He counted makes, with his lips, and a miss cost him neither a number nor an expression. Forty. Ninety. The net had a sound for a good one, a short clean rip like a page coming out of a notebook." },
    { t: 'p', text: "Somewhere around a hundred and seventy Isaiah stopped and put his hands on his knees for what he would have called a three-count, and Wes, who had caught pitchers for eleven years, counted five. Then Isaiah straightened up, grinning, and held his hands out for the ball." },
    { t: 'p', text: "Two hundred. Then free throws, to finish, on dead legs, which was the point of them. Before each one he stood at the line with the ball on his hip and his eyes shut and his lips moving, the length of a name or two. Wes stood under the basket while another man prayed in gym shorts at a quarter to six in the morning, and found that it did not embarrass him in the least. He waited the way you wait in a doorway. Twenty. Eighteen went in." },
    { t: 'p', text: "Nobody spoke until the door. Isaiah had it open with his back, a ball under each arm, sweat gone dark through the practice shirt in the shape of a continent." },
    { t: 'p', text: "“Same time tomorrow.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "It was the short one, the one that meant yes, and it came out warmer than he had sent it. Isaiah stayed in the doorway and looked him over." },
    { t: 'p', text: "“You didn’t say one word in there.”" },
    { t: 'p', text: "“You didn’t either.”" },
    { t: 'p', text: "“I was working. What were you doing?”" },
    { t: 'p', text: "Wes thought about it honestly. For half an hour he had not watched a door, or kept track of his hands. They had been busy, and for that long they had been nobody’s business." },
    { t: 'p', text: "“Nothing,” he said." },
    { t: 'p', text: "“Mm.” Isaiah let the door go. “Looked good on you.”" },
    { t: 'set', fx: { stat: { 'isaiah.bond': 2 }, flag: { rebounds: true } } },
    { t: 'if', cond: "!f.reboundsEarly", then: [ { t: 'set', fx: { stat: { 'wes.temperFloor': -1 } } } ] },
    { t: 'p', text: "Going back, the sky behind the stadium had started to think about it: black still, but thinner along the top of the east stands, like a shirt held up to a lamp. Wes got his phone out for the first time since he had set it down beside the watch. It had lit up once in the night, at twenty past two, and he had let it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "you up", time: '2:19 AM' },
      { from: 'nora', text: "no", time: '2:19 AM' },
      { from: 'nora', text: "ok. who are you down there actually", time: '2:20 AM' },
      { from: 'nora', text: "dont say accounting", time: '2:20 AM' }
    ] },
    { t: 'p', text: "She had answered the first one for him. She was sixteen, awake at 2:19 on a school night, and she had asked him the same thing yesterday with her feet on his dashboard and been given a joke for it. She had waited until he was eighty miles off and tried again." },
    { t: 'choice', id: 'e2m1_nora', style: 'phone', prompt: "Reply to Nora", options: [
      { tag: 'Truth', text: "a rebounder. as of an hour ago.",
        fx: { stat: { 'nora.trust': 1 }, log: "Told Nora he was a rebounder now." },
        blocks: [
          { t: 'p', text: "He sent it before he could improve it. It was a small thing to be. It was also the only answer he had that was entirely true." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "a rebounder. as of an hour ago.", time: '5:52 AM' },
            { from: 'nora', text: "that's not a major either. better tho", time: '6:02 AM' }
          ] },
          { t: 'p', text: "From Nora, *better tho* was a parade." }
        ] },
      { tag: 'Deflect', text: "go to sleep",
        fx: { log: "Told Nora to go to sleep." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "go to sleep", time: '5:52 AM' },
            { from: 'nora', text: "it's 6. i'm at school. you go to sleep", time: '6:02 AM' }
          ] },
          { t: 'p', text: "Which was fair. He had answered a question from 2:20 with advice for 2:20, three and a half hours late, and she had billed him for the difference." }
        ] },
      { tag: 'Sunday', text: "ask me sunday. i'll actually answer.",
        fx: { flag: { noraSunday: true }, log: "Told Nora to ask him again on Sunday." },
        blocks: [
          { t: 'p', text: "He looked at it before he sent it. It did not have the word in it. He did not use that word. But it was built like one, and she would know what it was built like." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "ask me sunday. i'll actually answer.", time: '5:52 AM' },
            { from: 'nora', text: "k.", time: '6:02 AM' },
            { from: 'nora', text: "i'm going to.", time: '6:02 AM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "!chose('c10_texts',1)", then: [
      { t: 'p', text: "Under her name in the list was Hannah’s, from 12:14, with nothing beneath it. It was ten to six. Hannah Reyes ran at six, every morning; she would be on the Forest steps right now, retying a shoe, with her phone face-up on the concrete. He knew that. That was why he didn’t." }
    ] },
    { t: 'p', text: "Ahead of him Isaiah made one more with no ball, and held the follow-through all the way to the curb." },
    { t: 'card', kind: 'act', text: "CREAM & CRIMSON" },
    { t: 'card', kind: 'act', text: "Citation Needed" }
  ],
  next: 'lawn_debt'
});
