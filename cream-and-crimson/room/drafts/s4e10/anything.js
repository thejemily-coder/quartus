// S4E10 anything — [ext] EXTERIOR — "No." — TIER-1 (Caroline; Wes absent). Read Center, their room. Wed Apr 21, 11:57 PM – Thu 12:03 AM.
// Camera only; no interior for either. Call #81 ends as the scene opens ("...then it stands corrected. Good night, Kincaid."); calls.count +1
// HERE. Ruth Ann, waiting, shoes parallel: "He walks me home. Every night this week... Is there anything I should know?" Caroline, at the
// mirror, does not turn: the half smile, then the composed face, one second: "No." Ruth Ann: "Then I will not ask again." Bed; the wall.
// Caroline's hand flat on the dresser; the pearls off; the light. NEVER: an explanation; Reid's name; Dunn Meadow; "nothing has happened"
// aloud; a pause long enough to read as a knowing lie. DEVIATION: the beat's folded Lambda Nu sweatshirt on the chair is omitted (its
// return is unsettled on the page); the dresser and the pearls carry the image. Flags: raAskedCaroline. Stats: calls.count +1 (81).
PART('anything', {
  title: "No.",
  location: "Read Center · their room",
  time: 'Wed Apr 21, 2010 · 11:57 PM',
  pov: 'ensemble',
  heat: 1,
  blocks: [
    { t: 'p', text: "Caroline stood at the mirror over her dresser with the BlackBerry at her ear. The overhead light was off. The lamp on her desk was on, and it lit one side of her and left the other to the window." },
    { t: 'p', text: "“…then it stands corrected,” she said. She was smiling at the glass. “Good night, Kincaid.”" },
    { t: 'p', text: "She took the phone from her ear and looked at it for a second, and put it face down on the dresser. She was still half smiling at the mirror." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Behind her, Ruth Ann sat on her own bed. The bed was made. Her shoes were off and set side by side on the floor, parallel, toes to the wall. Her hands were in her lap, one over the other. She had sat like that since the call began, and had not pretended to read." },
    { t: 'p', text: "“He walks me home,” Ruth Ann said." },
    { t: 'p', text: "Caroline’s hand was on the clasp of her pearls. It stopped there." },
    { t: 'p', text: "“Every night this week he has walked me home,” Ruth Ann said. Her voice was plain and level, the voice she used for blood pressures. “It is two nights. I find that I look for it. I look down the street for it at a quarter to eleven.” She did not unfold her hands. “Is there anything I should know?”" },
    { t: 'p', text: "Caroline did not turn round." },
    { t: 'p', text: "In the mirror the half smile was still on her face. Then it was not. It went without hurry, the way a light goes off in a house across the street, and what came after it was the composed face, the one for porches and photographs and her mother. It took one second." },
    { t: 'p', text: "“No,” Caroline said." },
    { t: 'set', fx: { flag: { raAskedCaroline: true } } },
    { t: 'p', text: "Ruth Ann looked at the back of her head. Then she looked at the face in the glass. She looked for as long as it takes to believe a person, and no longer." },
    { t: 'p', text: "“Then I will not ask again,” she said." },
    { t: 'p', text: "She stood, and turned back her covers, and got into bed in her nightgown with her hair already braided. She lay down on her side with her face to the wall. She did not say good night, because she did not say it until the light was out." },
    { t: 'p', text: "Caroline stood at the mirror with one hand flat on the dresser beside the telephone. She stood there for some time. The radiator ticked." },
    { t: 'p', text: "She undid the clasp. She took the pearls off, and coiled them in the dish where they lived, one turn and then another, until they lay in a circle." },
    { t: 'p', text: "“Good night, Ruth Ann.”" },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "She turned off the lamp." }
  ],
  next: 'bryan_hall'
});
