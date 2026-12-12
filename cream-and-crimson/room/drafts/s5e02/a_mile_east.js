// S5E02 a_mile_east — [ext] EXTERIOR — "Garage" — [SEALED] plant (1 of 1). pov ensemble; Wes absent. Camera only.
// A rented house in Noblesville, a mile east of the site. Fri May 21, 2010, dusk. Heat 0. ~300 words.
// A two-car garage, door up for the heat. A man's back, never his face, never a name. Moving cartons, the kind a chapter house packs
// when it is told to; one marked GARAGE in marker: onto the workbench, not opened. Under the flap, one aluminum corner of a clipboard.
// A pickup goes by on the county road with a radio on; he does not look up. The door comes down.
// NEVER: the clipboard's writing; any name; any explanation; Wes; Zeta in dialogue (a single house letter on a carton, half turned, is
// the limit). Flag: s5Clipboard [S].
PART('a_mile_east', {
  title: "Garage",
  location: "Noblesville · a rented house, a mile east",
  time: 'Fri May 21, 2010 · 8:50 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "A mile east of the site the county road ran past a row of rented houses on half-acre lots, all alike. The heat had not gone out of the day. At the fourth house the garage door was up for air, and the light inside was one bulb on a pull chain." },
    { t: 'p', text: "The garage held a workbench along the back wall, and cartons. They were moving cartons, a dozen of them, stacked by size: the kind a chapter house packs in a week in May when it is told to. On the side of one, half turned to the wall, a single Greek letter in black marker." },
    { t: 'p', text: "A man stood with his back to the open door. Broad through the shoulders, a gray T-shirt dark down the spine. He did not turn round." },
    { t: 'p', text: "He took one carton off the stack. It was marked on top in the same black marker, in capitals: *GARAGE.* He carried it to the workbench and set it down square to the edge of the bench, the way a man sets down a thing he means to come back to." },
    { t: 'p', text: "He did not open it. One flap had sprung up a little from the tape. Under it, where the bulb caught it, there was one corner of a clipboard: aluminum, the clip end, nothing more." },
    { t: 'p', text: "Out on the county road a pickup went by toward town with its windows down and its radio on, a woman singing about a house." },
    { t: 'p', text: "He did not look up." },
    { t: 'p', text: "He pressed the flap down flat with the heel of his hand. Then he crossed to the wall and pushed the button, and the door came down on its chain, slowly, over the stack and the bench and the backs of his legs, and met the concrete, and the line of light along the bottom of it was the last thing on the street." },
    { t: 'set', fx: { flag: { s5Clipboard: true } } }
  ],
  next: 'promoted_to_wire'
});
