// S5E03 remington — "Remington" — ROAD STINGER — TIER-1 (Wes/Caroline). Sun Jun 13, 2010, about 9:20 AM CDT.
// I-65 south, the Remington exit, a gas station under the turbines. Seam 8: byline particulars as montrose gives them
// (E. Reade; files tomorrow; runs Thursday); the red hat on the passenger seat.
// Visual voicemail 0:41 from CORRECTIONS DESK; road in it (the Saab). Gist: she has reread it; there is a paragraph she dislikes
// and she will not say which; he is to say what he thinks and she will not necessarily listen. Ends EXACTLY:
// "You can read it first. Thursday. Nobody else." No "Wes" (a recording). c13 s5e03c13_first (again | save | *thursday.*).
// NEVER: a returned call; the ritual explained; what the piece says. Flags: s5Voicemail, s5e3First. fx: caroline.trust +1.
PART('remington', {
  title: "Remington",
  location: "I-65 south · the Remington exit",
  time: 'Sun Jun 13, 2010 · 9:20 AM CDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had the radio up the whole way down the Ryan and through the Region and he had not looked at the phone. It was in the cup holder, under the brim of a red hat." },
    { t: 'p', text: "At the Remington exit he pulled off for gas because the needle said to. Past the station’s grain elevator, in the fields on every side, the turbines stood in their squares of corn and turned. There was no wind on the ground at all. Up there, somehow, there was." },
    { t: 'p', text: "He put the nozzle in and leaned on the car and took the phone out from under the hat." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Voicemail · 0:41", time: 'Sun 7:12 AM' }
    ] },
    { t: 'p', text: "He did not have to read the name. He pressed it, and the pump clicked over the gallons beside him." },
    { t: 'p', text: "It began with road. Canvas, and wind getting under it, and the engine of a car that was older than either of them, in fourth. She was holding the BlackBerry too close." },
    { t: 'p', text: "*“Kincaid. It is the desk. I am in the car, which you can hear, and which is not an excuse. I have read it again. There is a paragraph in it I do not care for. I am not going to tell you which. I should like to see whether you find it.”*" },
    { t: 'p', text: "The road for a second. A turn signal, ticking, and stopping." },
    { t: 'p', text: "*“You are to tell me what you think, afterward. I shall not necessarily listen. I wish that understood in advance. I file it tomorrow.”*" },
    { t: 'p', text: "Then a longer stretch of road, so long he took the phone from his ear to see whether it had ended, and it had not. When she came back her voice was lower, and slower, and had nothing of the desk left in it." },
    { t: 'p', text: "*“You can read it first. Thursday. Nobody else.”*" },
    { t: 'p', text: "Then the road, and then nothing." },
    { t: 'p', text: "The pump shut off. He stood with the phone in his hand, and above the lot the blades came round." },
    { t: 'choice', id: 's5e03c13_first', style: 'action', prompt: "*Forty-one seconds. Thursday was four days off.*", options: [
      { tag: 'Again', text: "Play it again before he pulls out.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5Voicemail: true, s5e3First: 'again' }, log: "Sun Jun 13, Remington. Her voicemail was waiting: forty-one seconds. I played it twice before I pulled out." },
        blocks: [
          { t: 'p', text: "He got in the car and played it again with the engine off. This time he heard it coming: one long breath, taken before *You can read it first,* the way you take one before you go off a high board." },
          { t: 'p', text: "He had not heard the breath the first time. He did not think she had meant him to. He kept it anyway." }
        ] },
      { tag: 'Save it', text: "Leave it in the phone. Drive.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5Voicemail: true, s5e3First: 'save' }, log: "Sun Jun 13, Remington. Her voicemail was waiting: forty-one seconds. I listened once and kept it." },
        blocks: [
          { t: 'p', text: "He did not play it again; he had it. He left it on the screen, a gray line with her name and a number of seconds, where it would stay until he took it away, which he was not going to do." }
        ] },
      { tag: 'One word', text: "Text her one word back.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5Voicemail: true, s5e3First: 'text' }, log: "Sun Jun 13, Remington. Her voicemail was waiting: forty-one seconds. I sent back one word: thursday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "thursday.", time: 'Sun 9:23 AM' }
          ] },
          { t: 'p', text: "It went. Nothing came back, and nothing was meant to. She was somewhere north of him by now, at a kitchen table or a desk, and the word would be there when she looked." }
        ] }
    ] },
    { t: 'p', text: "He paid inside and came back out and put the hat on the passenger seat, crown up, where she could have seen it if she had been there." },
    { t: 'p', text: "Then he pulled back onto 65, south, into his own hour. The turbines went round." }
  ],
  next: 'tag'
});
