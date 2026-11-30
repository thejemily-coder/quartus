PART('cut_odyssey', {
  title: "Northbound",
  location: "The Kincaid Odyssey · State Road 37 northbound",
  time: "Wed Aug 26, 2009 · 3:55 PM",
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "They left Bloomington four hours later than the clipboard said they would. There had been lunch, at a pizza place on Third Street that Teddy ranked against every pizza he had ever eaten, out loud. There had been a Target run for a bath mat nobody had asked for, which was now in a bag behind the driver’s seat, undelivered, because you do not go back up. You say goodbye once. Ellen Kincaid had a rule about that, and she had kept it, and the bath mat was what keeping it cost." },
    { t: 'p', text: "Now the Odyssey ran north through the limestone cuts with the afternoon behind it, and the gray walls went by on both sides in the gold light, and nobody said very much." },
    { t: 'p', text: "Ellen drove with both hands. Beside her Jim had a hex key, a small L of black steel from the kit, the one he had used on a stranger’s futon frame that morning, and he had not put it back. He was turning it over in his fingers, end over end, the way he turned a pen during a consult. He did not seem to know he was doing it." },
    { t: 'p', text: "In the middle row Teddy was asleep against the door with his mouth open and one shoe on. The other shoe was somewhere back on State Road 37, and nobody was going to turn around for it. A rolled-up Welcome Week schedule had slid out of his hand onto the floor." },
    { t: 'p', text: "In the third row, alone, Nora had her earbuds in. The white cord ran down to an iPod in her lap, and the screen of the iPod was dark." },
    { t: 'if', cond: "chose('c00_nora', 2)", then: [
      { t: 'p', text: "She had her phone out too. She had typed a text to her brother that said *you asked me a real question today*, and read it, and deleted it one letter at a time, and was now looking at the empty box where it had been." }
    ] },
    { t: 'p', text: "Martinsville. A stoplight. A Steak ’n Shake. Green." },
    { t: 'p', text: "“He’ll be fine,” Ellen said." },
    { t: 'p', text: "“The grip’s fine,” said Jim." },
    { t: 'p', text: "Ellen let a mile mark go by. “That’s not what I said.”" },
    { t: 'if', cond: "chose('c01b_grip', 1)", then: [
      { t: 'p', text: "“He showed me,” Jim said. “Without my asking. He made a fist.” He looked at the hex key as if it might have an opinion. “He’s never done that.”" },
      { t: 'p', text: "Ellen’s hands moved on the wheel, ten and two, and settled." }
    ] },
    { t: 'if', cond: "chose('c01b_grip', 2)", then: [
      { t: 'p', text: "“He told me to stop checking,” Jim said, mildly, in the voice he used to report a temperature." },
      { t: 'p', text: "“Are you going to?”" },
      { t: 'p', text: "Jim turned the hex key over once and didn’t answer, which was an answer." }
    ] },
    { t: 'p', text: "A mile of nothing. Fields, a water tower, a hawk on a fence post doing the patient thing hawks do. The tires hummed. Jim turned the hex key over." },
    { t: 'p', text: "“That girl with the futon,” Ellen said. “Did you see how he—”" },
    { t: 'p', text: "“I saw.”" },
    { t: 'p', text: "Ellen nodded at the road. She had her reading glasses on the beaded chain around her neck, the one a sophomore had made her in 1997, and she touched them without putting them on." },
    { t: 'p', text: "“He laughed,” she said." },
    { t: 'p', text: "She said it the way you say a thing you want to hear out loud, to make sure it is a real thing and not something you made up in the car. Jim did not answer. He looked out his window at the corn. The hex key had stopped." },
    { t: 'p', text: "From the third row, without taking the earbuds out, without moving at all, Nora said: “You know I can hear you.”" },
    { t: 'beat', text: "Nobody turned around." },
    { t: 'p', text: "The Odyssey went on north. After a while Ellen reached over and turned on the radio, for something to be in the car besides the four of them, and it was the same calm voice from that morning, still talking about the senator: the funeral would be in Boston, and the burial at Arlington, beside his brothers." },
    { t: 'p', text: "She listened to about a sentence of it. Then she turned it off." },
    { t: 'p', text: "Jim put the hex key in the cup holder, carefully, as if it were something that could spill. In the third row Nora looked out the back window, south, at the road unspooling behind them toward a town she could no longer see, and the iPod in her lap stayed dark all the way to Indianapolis." }
  ],
  next: 'floor_crew'
});
