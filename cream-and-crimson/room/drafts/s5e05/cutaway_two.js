// S5E05 cutaway_two — ◆ exterior — cap 450. Group E. Sun Jul 18, 2010, 2:20 PM EDT (1:20 PM CDT in Merrillville; Lake County is Central).
// DECISIONS Q17: Kelsey cutaways only; this is #2, with Dani on a call; the protagonist is NOT a topic. Exterior camera on Kelsey; no interior.
//   Audit: no protagonist name or surname, no town-nickname Dani uses for him, no desk, no fraternity, no co-lead, no lot; every he/him in the prose has Pop as antecedent.
// Facts used (ledger): Kelsey's blue Razr; Peyton the beagle; Lindsay's Greenwood offer (S5E02 franklin); Dani's prepaid Razr; Dani home
//   in Merrillville for the summer; "pop's on second shift"; sisters Gina and Sophia; Dani's dad's layoff (S1). New on the page: Pop at
//   Sunday dinner three weeks running, nobody saying why; Dani yelled about it last time (stated by Dani here, so Kelsey can answer it).
// Callback: Kelsey's "I'm not doing the part where I yell. I did that one already." (S4) turned outward; she knows it is hers.
// Flags: s5KelseyCutaways 2 (per beat sheet; the S5E02 flag was the boolean s5KelseyCut1, so s5KelseyCut2 is also set for the convention).
PART('cutaway_two', {
  title: "Same Day",
  location: "Franklin · the Arnetts' back steps",
  time: 'Sun Jul 18, 2010 · 2:20 PM',
  pov: 'kelsey',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kelsey Arnett sat on her mother’s back steps in the heat with one foot up on the step above and a bottle of polish the color of a fire hydrant, the blue Razr wedged between her ear and her shoulder. Peyton lay in the one stripe of shade by the hose and breathed like a radiator." },
    { t: 'p', text: "On the line, in Merrillville, a television was on. Somebody on it was selling the whole Region a mattress." },
    { t: 'p', text: "“Three Sundays,” Dani said. “Three in a row. Pop’s at the table at Nonna’s in a shirt with buttons, eating the braciole, telling Sophia her hair looks nice. Nobody’s said why. Ma’s not sayin’. Pop’s *definitely* not sayin’.”" },
    { t: 'p', text: "“Second shift’s Sundays?”" },
    { t: 'p', text: "“Second shift *was* Sundays.”" },
    { t: 'p', text: "Kelsey painted a toenail and looked at it. “Okay.”" },
    { t: 'p', text: "“Are you paintin’ your toes while I’m tellin’ you this?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“What color?”" },
    { t: 'p', text: "“Fire hydrant.”" },
    { t: 'p', text: "“Classy. Okay. So.”" },
    { t: 'p', text: "“Last time Pop was home on Sundays, it was ’cause there wasn’t anywhere to go. And I found out from the *mail.* And I yelled at him in the garage for about a week, and Gina heard it through the wall and cried in the bathroom with the fan on.” A breath. “I’m gonna ask Pop tonight. At the table.”" },
    { t: 'p', text: "“You don’t have to yell,” Kelsey said. “You did that one already.”" },
    { t: 'p', text: "It was one of Kelsey’s own lines. She knew it was. It fit Dani fine." },
    { t: 'p', text: "The line was quiet except for the mattress. Then: “Yeah. Okay. Yeah.”" },
    { t: 'p', text: "“Ask your dad in the car after. Dads say stuff in cars.”" },
    { t: 'p', text: "“That’s true. That’s so true it’s stupid.”" },
    { t: 'p', text: "Kelsey did the next toe. “Linds took Greenwood. Starts August. And she’s living here. At home. For a year, to *save.*”" },
    { t: 'p', text: "“Huh.”" },
    { t: 'p', text: "“You think it’s a mistake.”" },
    { t: 'p', text: "“I didn’t say nothin’.”" },
    { t: 'p', text: "“You said *huh.*”" },
    { t: 'p', text: "“Huh’s free. It’s her house, Kels. She’s grown.” Which was not the same as saying no, and both of them heard it not be." },
    { t: 'p', text: "Through the screen door her mother called something about the roast and the oven. “Two minutes!” Kelsey called back, and to the dog, whose head had come up: “Not you. Stay.”" },
    { t: 'p', text: "Peyton got up, turned around once, and lay back down in exactly the same place." },
    { t: 'p', text: "“Same day,” Dani said. “August. We drive down the same day. I’m not walkin’ into that place by myself and neither are you.”" },
    { t: 'p', text: "“Same day,” said Kelsey. “Call me after the car.”" },
    { t: 'p', text: "“After the car.”" },
    { t: 'p', text: "She shut the phone with her chin, and blew on her toes, and held her foot out into the sun to look at it, ten red toes in a row, every one of them done." },
    { t: 'set', fx: { flag: { s5KelseyCutaways: 2, s5KelseyCut2: true } } }
  ],
  next: 'madison'
});
