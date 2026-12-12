// S5E05 hm — exterior — cap 350. Group C. Sat Jul 24, 2010, 8:15 AM EDT. The Kincaid front hall. Wes is in Chicago and never learns of this. (ASSUMED E5; beat sheet §13 Q3.)
// DECISIONS THE KINCAIDS ASK: Jim sees the bill ON HIS OWN; never from Ellen's hand; they never compare notes. "Hm." Only "847" printed; no name; no connection made aloud.
// RULINGS: (a) Ellen does the bills (DECISIONS), so Jim does not open it as "his to pay": the statement is ADDRESSED to him (account holder) and he opens what has his name on it.
//   (b) The beat's "Ellen, upstairs, hears the envelope and does not come down" contradicts §4.6 ("each does not know the other knows"): Ellen is upstairs in the shower and hears nothing.
//   (c) Gesture: Ellen slit the June bill with the side of her thumb (E4 make_it_up); Jim uses his pocketknife, so the two openings are not the same shot.
// Seam C->F: the envelope is left squared under the hall lamp (state_line's last image). Flags: s5JimBill true.
PART('hm', {
  title: "Hm",
  location: "Carmel · the front hall",
  time: 'Sat Jul 24, 2010 · 8:15 AM EDT',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Jim Kincaid came in from the yard at a quarter past eight with grass on his shoes and wiped them twice on the mat. Upstairs the shower was running. The house was otherwise empty of anybody awake." },
    { t: 'p', text: "Friday’s mail was on the hall table under the lamp. He sorted it standing, as he did on Saturdays: the water; the *Journal of Bone and Joint Surgery* in its plastic sleeve; a catalog he put straight into the basket; and the wireless statement, addressed to him, as it had been since there had been such a thing. It was thicker than it used to be." },
    { t: 'p', text: "He opened it with his pocketknife, because it had his name on it, and he opened what had his name on it. He was not looking for anything. He turned the pages the way he turned a chart." },
    { t: 'p', text: "Page four was his son’s line." },
    { t: 'p', text: "One number, over and over, in an area code that was not Indiana’s. 847. Most nights. Near midnight, or after it. The minutes ran to two figures, and on a good many lines to three. Below them, here and there, another number, local, short, on Mondays." },
    { t: 'p', text: "He read the page once, top to bottom, the way he had read the stack of form lumber in May from the far side of a chain-link fence: like a line of print, which says exactly what it says and no more, and is not to be hurried." },
    { t: 'p', text: "“Hm,” he said." },
    { t: 'set', fx: { flag: { s5JimBill: true } } },
    { t: 'p', text: "He put the pages back in their order and folded them on their old creases and slid them into the envelope. He squared the envelope under the lamp with the flat of his hand, edge to the edge of the table. Then he put the knife back in his pocket and went out through the kitchen to the garage." },
    { t: 'p', text: "Upstairs, the shower ran on. He did not go up. He did not call to anyone. Out in the garage, after a minute, the radio came on, low, and then the sound of a man sweeping a floor that was already clean." }
  ],
  next: 'chatham'
});
