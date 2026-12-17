// S6E07 stinger — "Northbound" — Group D. sc 15, target ~250. Heat 0. Not tier-1.
// Thu Oct 14, 2010, 11:00 PM (Central). I-24 eastbound east of Clarksville, Tennessee, to the I-65 North split at Nashville (Louisville).
// Tack's truck from outside the windshield: UK cap on the dash, sunflower hulls, the flip phone face down; the duffel; the quart jar belted in, gingham
//   under the ring, masking tape MRS. KINCAID. The truck has been washed (his S5 line: "the one in the truck that's been washed").
// Cards exact: END OF EPISODE SEVEN. / Next: “Homecoming.” (bible §7.8; public shape row 8).
// Effects: s6TackRolling true.
// NEVER: dialogue; Tack's face in close-up; what is in the jar; Kaylee; a phone call; the truck's color or make (unverified on the page).
PART('stinger', {
  title: "Northbound",
  location: "Interstate 24, east of Clarksville, Tennessee",
  time: 'Thu Oct 14, 2010 · 11:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Thursday, 11:00 PM. Interstate 24, eastbound." },
    { t: 'p', text: "A pickup in the right lane, doing the limit exactly, its paint still beaded from a car wash where somebody had fed the machine a dollar of quarters at a time." },
    { t: 'p', text: "From outside the windshield, in the green of the dash lights: a blue Kentucky cap on the dash, brim forward. A paper cup wedged by the gearshift, half full of sunflower hulls. A flip phone face down on the seat, not ringing and not expected to." },
    { t: 'p', text: "A duffel on the bench seat, zipped, with a pair of boots stood upright on the floor in front of it like a passenger’s feet." },
    { t: 'p', text: "And beside the duffel, belted in, the lap belt cinched and the shoulder strap run carefully across, as a man belts in somebody small: a quart jar. There was a square of red gingham under its ring and a strip of masking tape across the lid, lettered in carpenter’s pencil." },
    { t: 'p', text: "***MRS. KINCAID.***" },
    { t: 'p', text: "The signs came up white out of the dark. ***NASHVILLE.*** Then the city, and the lanes multiplying, and then the split. ***65 NORTH. LOUISVILLE.***" },
    { t: 'p', text: "He took it without signaling early. He was not in a hurry. He had all night, and the better part of Friday, and a jar that was not going to spill. Past the split the road went dark again and the trucks thinned out. The radio was down low on an AM station from somewhere, a man reading the weather for counties the truck would be out of by morning." },
    { t: 'set', fx: { flag: { s6TackRolling: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE SEVEN." },
    { t: 'card', kind: 'act', text: "Next: “Homecoming.”" },
    { t: 'end', summary: "A game on in a room where nobody was watching it, and a text that paid a debt from July. A dome sixty miles south, a piano, a wedding that belonged to strangers, and a floor. A road north in the dark, a closed overlook, and four true things, said and kept. A banner in Chicago. A test aced and one answer argued. A studio on a holiday, and a second conversation. Wells, a seventh time. An argument lost in front of witnesses, and men brought up out of the ground. A side door and three sentences. A whiteboard and a nine. A late show and a fire escape. Not thinking. A bedsheet, a G, and a name that cost something. Tell me about the soup. Thank you. A jar on the bench seat, belted in. Season Six is seven weeks old." }
  ]
});
