// S3E08 julie_call — "Who Asked" (Group D). Wed Feb 17, 3:30-3:48 PM, Briscoe 4 North, the phone nook. Wes; Julie Renner (voice). heat 0.
// OWEN AND LAMBDA NU: the honest pitch, no overselling; they drink; nobody gets carried anywhere. Owen predicted the question
// (owenFall 'call'); Owen is not on the line. Julie's two more questions: who the house calls at two in the morning (Tack, the Army; not
// named to her), and whether Wes was at the other house that night ("No, ma'am. I found Owen after."). Nothing of Franklin Hall's content;
// no Reid. "Then ask him in the fall. And call me in August. Before you ask him." / "You're in the column now. Third one."
// The number: canon (s1e06) is the two inches she tore off the ICU visitor list ("If anything."), saved in his phone since; the beat sheet's
// "Wright Quad napkin" is not used (it would contradict the page). Minor e8m4_julie (julieAns house|both); julieCalled; julie.trust +1 (clamp 20) -> 3.
PART('julie_call', {
  title: "Who Asked",
  location: "Briscoe Quad · the fourth-floor phone nook",
  time: 'Wed Feb 17, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone nook on four was a closet that had once held a pay phone. Its four screw holes were still in the plaster, and somebody had drawn a face around them in pencil. He sat on the stool with the door pulled to." },
    { t: 'p', text: "He had the number twice. Once in his phone, under her whole name, since the night in February she had texted him one word. And once in his wallet, behind his student ID, on two inches of paper torn off the bottom of an ICU visitor list in October, soft now at the folds. *Julie Renner. (812) 555-0163. If anything.* He took that one out and put it on his knee. He did not need it. He wanted it there." },
    { t: 'p', text: "At noon, across a tray, Owen had asked whether he had called her yet. *This afternoon.* Owen had nodded once, the way a man nods at a weather report." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Julie Renner', items: [
      { from: 'wes', text: "Julie Renner · calling", time: '3:30 PM' }
    ] },
    { t: 'p', text: "Second ring. Before she said anything he heard a pen already going." },
    { t: 'p', text: "“This is Julie.”" },
    { t: 'p', text: "“Mrs. Renner, it’s Wes Kincaid.”" },
    { t: 'p', text: "“I know who it is, honey, it says on the phone.” The pen stopped. “Owen said you’d call this week. It’s Wednesday.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“He told me what you asked him. The fall.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "She let the line sit. He could hear her kitchen around it: a radio low on a farm report, a dishwasher in the middle of something, a chair leg on linoleum. He did not fill it. He had learned in a waiting room in October that she let a silence sit to see who would come out of it, and that it was better for everybody if nobody did." },
    { t: 'p', text: "“Do they drink?” Julie Renner said. “Your house.”" },
    { t: 'choice', id: 'e8m4_julie', style: 'dialogue', prompt: "*Owen told you she would ask exactly this. He told you to say what you said to him.*", options: [
      { tag: 'The house', text: "“Yes, ma’am. They do. Nobody gets carried anywhere.”",
        fx: { flag: { julieAns: 'house' }, log: "Told Julie the house drinks. Nobody gets carried." },
        blocks: [
          { t: 'p', text: "“Yes, ma’am. They do.” He looked at the face somebody had drawn round the screw holes. “Nobody gets carried anywhere.”" }
        ] },
      { tag: 'Both', text: "“Yes, ma’am. I do too, some. Nobody gets carried anywhere.”",
        fx: { flag: { julieAns: 'both' }, log: "Told Julie the house drinks, and so does he. Nobody gets carried." },
        blocks: [
          { t: 'p', text: "“Yes, ma’am.” And, because she would find out, and because she ought to hear it from him first: “I do too, some.” He looked at the face somebody had drawn round the screw holes. “Nobody gets carried anywhere.”" }
        ] }
    ] },
    { t: 'p', text: "Then he stopped. There was more he could have said, the dinners, the can ledger, all of it true and none of it what she had asked. The honest thing was short, and if you kept going past it, it started to sound like the other kind." },
    { t: 'p', text: "The pen went. He could hear it go along a line and stop." },
    { t: 'p', text: "“If a boy’s in trouble at that house,” she said, “at two in the morning. Who do they call.”" },
    { t: 'p', text: "“The house manager.”" },
    { t: 'p', text: "“Who’s he.”" },
    { t: 'p', text: "“He’s a senior. He was in the Army. He lives in the basement.” He thought about how to say the rest so that it was the size it was. “He wouldn’t call anybody. He’d come himself.”" },
    { t: 'p', text: "The pen again. Shorter." },
    { t: 'p', text: "“Were you at the other house that night?”" },
    { t: 'p', text: "She knew. She had known since the ICU; he had given it to her in order, in a chair with a spring in it, the whole night as he had it. He understood that she was not asking because she needed the answer. She was asking to hear what he did with it now, in February, with something to sell her." },
    { t: 'p', text: "“No, ma’am. I found Owen after.”" },
    { t: 'p', text: "Nothing on the line but the farm report. Corn, in Chicago, down two cents. The dishwasher changed its mind about something and went on." },
    { t: 'p', text: "“Then ask him in the fall,” Julie Renner said. “And call me in August. Before you ask him.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "He heard her write that down. It took a while. She wrote the way she had in the waiting room, square and slow and pressing hard, so that whatever it was would come through on the page underneath." },
    { t: 'p', text: "“You’re in the column now,” she said. “Third one.”" },
    { t: 'p', text: "She did not tell him what the third column was called. She did not need to. He had known it since January, and on the third of February he had read it upside down on the dash of a LeSabre, in capitals she had ruled by hand." },
    { t: 'p', text: "“Thank you,” he said." },
    { t: 'p', text: "“Don’t thank me, honey. You did it. That’s what the column’s for.” A pause, and a different voice, the one from the ramp in Batesville, the one that fed people. “Tell him his mother says to eat a vegetable. He won’t take it from me.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "“August,” she said, and hung up, the way people do who have a dishwasher to see to." },
    { t: 'p', text: "Eighteen minutes. He put the paper back behind his ID, where it had been since October, because it still said *If anything,* and that had not stopped being true." },
    { t: 'set', fx: { flag: { julieCalled: true } } },
    { t: 'if', cond: "(s['julie.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'julie.trust': 1 } } } ] },
    { t: 'set', fx: { log: "Wed Feb 17. Called Owen’s mom. In the column." } }
  ],
  next: 'examination'
});
