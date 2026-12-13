// S5E06 yearbook — [S] exterior — cap 200. Group C. Sun Aug 1, 2010, 6:00 AM CDT. A kitchen in Lake Forest.
// [S] PLANT 1 (sealed budget 2): a woman in a robe with a 1984 college yearbook open flat under her two hands. An IMAGE ONLY: she is not named
//   (not even "her mother": no daughter is in frame); no page of the book is described; no school named on the page (the cloth is crimson gone
//   pink, which is all); nothing reaches Wes or Caroline. Upstairs a shower starts; she closes the book, puts the newspaper on top, squares it.
// Placement: between twenty_minutes (Sat 9:05 PM, Carmel) and the_first (Sun, Carmel). Flags: s5MeredithYearbook.
PART('yearbook', {
  title: "Nineteen Eighty-Four",
  location: "Lake Forest · a kitchen",
  time: 'Sun Aug 1, 2010 · 6:00 AM CDT',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "SUNDAY · 6:00 AM · LAKE FOREST" },
    { t: 'p', text: "A long kitchen table, the kind that seats twelve and has not seated twelve in years. Early light through the French doors, gray going gold. A sprinkler somewhere outside, patient as a clock." },
    { t: 'p', text: "A woman sat at the end of the table in a pale robe with her hair still down. The coffee at her elbow had gone cold long enough ago that it had stopped smelling of anything." },
    { t: 'p', text: "In front of her, open flat, a college yearbook. Crimson cloth gone pink at the corners. *1984* on the spine in gold that had mostly worn away under a thumb." },
    { t: 'p', text: "She had both hands on it, palms down, one on each page, the way you hold a map in wind. She was not turning pages. She was not reading. She had not moved in some time." },
    { t: 'p', text: "Upstairs, a shower started." },
    { t: 'p', text: "She closed the book. She took the Sunday *Tribune* from the chair beside her and laid it on top, and squared its edges to the book’s with the flat of her hand, twice, until nothing showed." },
    { t: 'set', fx: { flag: { s5MeredithYearbook: true } } }
  ],
  next: 'the_first'
});
