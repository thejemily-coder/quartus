PART('stay_five', {
  title: "No Clock",
  location: "Briscoe Quad · the fifth floor, Dani’s room",
  time: "Fri Oct 9, 2009 · 1:28 AM",
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'if', cond: "!has('askedOff')", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': -1 } } } ] },
    { t: 'if', cond: "s['dani.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.bond': 10 } } } ] },
    { t: 'p', text: "He took the boot back off. He set the pair of them down beside the bed, with the toes lined up." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Which one’s that?”" },
    { t: 'p', text: "“The one that takes its boots off.”" },
    { t: 'p', text: "“…Huh,” Dani said." },
    { t: 'p', text: "That was all she made of it. She moved over to give him room, which on a twin bed was a courtesy and not a fact, and she put him on the wall side. He got out of the jeans and left them on the floor where they fell. He kept the watch." },
    { t: 'p', text: "She was telling him about Brantley. Brantley had said *whom* again today, in front of a witness, and on Monday she was going to stand up in that room and—" },
    { t: 'p', text: "That was the end of the sentence. It had been four minutes. She was asleep with her mouth a little open and one fist closed just under his throat, where the collar would have been on a shirt he wasn’t wearing. She had hold of nothing, and she held on to it." },
    { t: 'p', text: "He lay awake a while in a bed the state had built for one person. He learned what her breathing did. It went along evenly, and then it caught, as if she had remembered a point she meant to make, and then it let the point go. Even asleep she seemed to be winning something." },
    { t: 'p', text: "The Razr was face-down on the desk. His own phone was in his jeans on the floor. He did not set an alarm. He did not think about an alarm." },
    { t: 'if', cond: "has('saidStairs')", then: [
      { t: 'set', fx: { stat: { 'isaiah.bond': -1 } } },
      { t: 'p', text: "Five-twelve was a thing he had said out loud that morning, on the stairs. It stayed where he had said it." }
    ] },
    { t: 'p', text: "What he thought, with some surprise, was: *I wanted this and I took it and nothing happened.*" },
    { t: 'p', text: "He had wanted a thing out loud, in a sentence, and then a second thing without one, and the ceiling was where it had been. A girl was asleep on his arm. That was the whole of the consequence, and it weighed about what she did." },
    { t: 'p', text: "The radiator knocked. A door went somewhere, on some floor." },
    { t: 'p', text: "He was asleep by ten of two, on the wall side, where he couldn’t see the door. For once he didn’t mind." }
  ],
  next: 'cut_pit_b'
});
