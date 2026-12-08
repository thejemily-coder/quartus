// S4E02 pilsen — "Eighteenth Street" — [S] cutaway, EXTERIOR (Group F, Elsewhere). Mon Mar 15, 2:40 PM CDT. West 18th Street, Pilsen.
// Plant #1: Frankie on screen for the first time, UNNAMED (a woman in kitchen whites, back stair, smoking, a wry laugh over her
// shoulder to someone inside; standing easy, well). Caroline in her mother's car (make unnamed), camel coat, engine off, across the
// street; her hand on the door handle for a while, and then not; she does not cross. When the woman goes in, three more minutes; then
// she starts the car. No interior, no dialogue between them, no explanation. Callbacks to S2E07 curb (the block, the two-towered
// church, the steamed taqueria, the painted woman with corn, the third-floor colored lights, time counted by what crosses the
// street, "signaled to an empty street"). Narration without contractions (Caroline exterior convention, as tag_blackberry).
// DEVIATION (minor): the sheet's "thirty-ish" is dropped; Frankie is 24 per SERIES_CANON, so her age is not given.
// The mural is placed on the building's side wall over an empty lot, which is what lets the back stair be seen from the street.
// Flag s4e2FrankieSeen (sealed).
PART('pilsen', {
  title: "Eighteenth Street",
  location: "Chicago · West 18th Street, Pilsen",
  time: 'Mon Mar 15, 2010 · 2:40 PM',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "West 18th Street · 2:40 PM" },
    { t: 'p', text: "Gray, cold for the date, and still. On the south side of West 18th Street a dark sedan sat at the curb with its engine off. It was her mother’s car." },
    { t: 'p', text: "Caroline Whitlock was in the driver’s seat in the camel coat, buttoned to the top, gloves on, both hands on the wheel at ten and two, though the car was not going anywhere. At the corners of the windshield her breath had begun to come back to her as fog." },
    { t: 'p', text: "The block was the block. Brick three-flats shoulder to shoulder; the church at the end on its two towers; the taquería at the corner, steamed to the height of a man’s chest." },
    { t: 'p', text: "Across the street one of them stood at the end of its row over a gravel lot, and on its long side wall a woman forty feet tall held corn in her arms, in colors the winter had done nothing to. Because of the lot the back of the building showed: a steel stair climbing the rear corner in three flights, a landing and a door at every floor, painted the green of park benches a long time ago." },
    { t: 'p', text: "In the third-floor window, around the inside of the frame, a string of big colored lights was still up. In March. They were not on." },
    { t: 'p', text: "At 2:40 the door at the top of the stair opened." },
    { t: 'p', text: "A woman came out onto the landing in kitchen whites, black clogs, a bandanna knotted over dark hair, sleeves pushed to the elbow. She held the door with her hip and said something back into the apartment, and whatever came back made her laugh: one short laugh, low, out of the side of her mouth, the laugh of somebody who has been handed the last word and decided to let the other person keep it." },
    { t: 'p', text: "The door shut behind her. She cupped a lighter, lit a cigarette, and leaned one shoulder on the rail." },
    { t: 'p', text: "Caroline’s right hand left the wheel. It went to the door handle and lay there, four gloved fingers over the top of it." },
    { t: 'p', text: "The woman smoked looking at the sky. There was nothing in it but a white lid of cloud and, now and then, pigeons going over from the church in one loose sheet. She watched them anyway. She stood easy, weight on one leg, free hand in her pocket, the way a person stands on her own stair. There was color in her face." },
    { t: 'p', text: "The 18th Street bus came down the block, lit inside, and for the length of it there was no building across the street. Then it had gone by, and there was. The hand was still on the handle." },
    { t: 'p', text: "Up on the landing the woman pinched the cigarette out on the rail, half gone, and put the other half behind her ear for later. For a moment the warm square of a kitchen showed behind her; then the door shut, and the landing was a landing again." },
    { t: 'p', text: "Nobody came to the window. The lights went on not being on." },
    { t: 'p', text: "The hand stayed where it was for a while. Then it came back from the handle, and went to the wheel, and lay there beside the other one." },
    { t: 'p', text: "She sat. The fog at the corners of the glass grew by a finger’s width. Three minutes went by on the clock in the dashboard, one number at a time." },
    { t: 'p', text: "She started the car." },
    { t: 'p', text: "The heater came up with a rush. She checked the mirror, and her shoulder, and signaled to an empty street, and pulled out." },
    { t: 'p', text: "At the corner, under the two towers, she stopped for the sign. In the mirror the green stair stood up the back of the building with nobody on it. She looked at it once. Then she went." },
    { t: 'set', fx: { flag: { s4e2FrankieSeen: true } } }
  ],
  next: 'monday'
});
