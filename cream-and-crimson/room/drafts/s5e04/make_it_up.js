// S5E04 make_it_up — "Make It Up" — Sat Jun 19, 2010. The Noblesville site, 6:40 – 11:30 AM; then EARLIER, 9:15 AM, the Kincaid kitchen desk (exterior; Wes absent).
// Group D. Cap 800 (the exterior max 300).
// The half Saturday owed since Mon Jun 7 ("Take it. You'll make it up Saturday." SPENT, not requoted). Four men and a Saturday radio (Chuy's station;
// "California Gurls" named once; No. 1 from Jun 19, V). Walt hands him the nips and says where. Garland on the weather. Walt at 11:30: "That's a half."
// / "Your dad'll ask if you were here. I'll tell him you were early." No fourth "Son." fatherSon +1 (clamped, cap 25). Jim absent; the debt simply paid.
// The clock (seam with june_story): off 11:30; home, shower, road 12:40; Speedway forty minutes; a porch on 16th Street before two.
// EXTERIOR: Ellen opens the thick AT&T envelope (the June bill, seeded Mon Jun 7 on the weekend stack). Hands, pen, page only. No interior, no verdict,
// no dollar figure, no dates, no "girl in pearls". Writes the check; the bill into the desk's shallow drawer, squared; not the paid file. Fills the kettle.
// Jim does not see it. Wes does not know any of it [WDK].
// Q2 ADDENDUM (DECISIONS): going down the bill she ALSO finds Hannah's number, which she knows (on the list inside the cabinet door, her own
// green): five entries in six pages, four of them Mondays, none over six minutes, against the 847 in three figures. Shown, never said. The bill
// stays her own; the Jun 21 dry line (update) is her only remark; bed_corners' Hannah question has this behind it and never mentions it.
// E3 READS: none.
// Flags: s5HalfSaturday, s5EllenBillRead.
PART('make_it_up', {
  title: "Make It Up",
  location: "Noblesville · the clinic site",
  time: 'Sat Jun 19, 2010 · 6:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was at the gate at twenty to seven, which was twenty minutes before anybody had asked him to be anywhere. Walt’s truck was already there. Walt’s truck was always already there." },
    { t: 'p', text: "The Saturday crew was four men. Walt, Garland Tuttle, Chuy, and him. Beto had a christening. Walt came round the back of the truck with a pair of nips in his hand, handed them over handle first, and pointed with his chin. “West wing. The column cages. Start at the corner and work toward me.”" },
    { t: 'p', text: "Nobody said what the Saturday was for. His father had not mentioned it since the seventh. A day had been lent, and here was half of one going back, at a corner of a wing in Noblesville." },
    { t: 'p', text: "On Saturdays the radio belonged to whoever brought one, and Chuy brought his and found a station out of Indianapolis that played the same eleven songs in a different order every hour. Katy Perry’s “California Gurls” came round at twenty past seven. Chuy sang the parts that were not Snoop Dogg’s, and then, for completeness, Snoop Dogg’s." },
    { t: 'p', text: "Garland was on his tailgate with his knee pads on and his thermos between his boots, looking at the sky over the tree line as though it owed him money. “Ninety by noon,” he said. “Dew point’s seventy-two.”" },
    { t: 'p', text: "“So it’s hot,” said Chuy." },
    { t: 'p', text: "“It means the air’s already been used,” Garland said. “Somebody breathed it in Kentucky and sent it up here.”" },
    { t: 'p', text: "Wes tied. The cages went up one bar at a time, four corners and the ties between, and by nine his shirt was a different color. At ten Walt came down the row and looked at every corner without touching any of them and went back up the row. That was a good review. Wes had learned the scale." },
    { t: 'p', text: "At half past eleven Walt looked at his watch, and then at the corner Wes was on, and then at the sky Garland had been complaining about." },
    { t: 'p', text: "“That’s a half,” he said." },
    { t: 'p', text: "Wes clipped the last tie and stood up. Walt was writing something on the clipboard. He did not look up from it." },
    { t: 'p', text: "“Your dad’ll ask if you were here,” Walt said. “I’ll tell him you were early.”" },
    { t: 'p', text: "He said it to the clipboard, the way he said most of what mattered. Wes took it the way you take a tool somebody holds out without looking: by the handle, and without making a thing of it." },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
    { t: 'set', fx: { flag: { s5HalfSaturday: true } } },
    { t: 'p', text: "Home by five to twelve. The shower as hot as it went, and then as cold. He was on the road at twenty to one with his hair still wet, and Speedway was forty minutes if nobody did anything stupid at the Michigan Road exit. Nobody did. He was on a porch on 16th Street before two." },
    { t: 'card', kind: 'time', text: "EARLIER · 9:15 AM · CARMEL" },
    { t: 'p', text: "The house was empty. Jim was on rounds. Nora was at Merriman’s, ten to four, in purple on the board. Teddy was at the batting cages with his team." },
    { t: 'p', text: "Ellen sat at the kitchen desk with the checkbook open and the green felt-tip uncapped. The weekend stack was where it had been for twelve days. She took the thick envelope off the top of it, the AT&T one, and slit it with the side of her thumb." },
    { t: 'p', text: "Pages. Several. She laid them flat and took them in order." },
    { t: 'p', text: "The pen went down the column the way it went down an essay, a quarter inch above the paper. One number beginning 847. The next line, the same number. A night later, the same number. The minutes column ran to two figures, and, more often than not, to three." },
    { t: 'p', text: "On the third page there was a different one. It was a Noblesville number, and it had been on the list inside the cabinet door by the telephone, in her own green, since her son’s sophomore year of high school: *HANNAH R.* A Monday. Four minutes." },
    { t: 'p', text: "The pen went on down. It came to that number five times in six pages. Four of the five were Mondays. None of them ran past six minutes. Above each one and below it there was the 847, in three figures." },
    { t: 'p', text: "She turned back a page, and forward again. The pen stopped at nothing. It marked nothing." },
    { t: 'p', text: "She wrote the check. She did not put the bill in the accordion file with the paid ones. She opened the desk’s shallow drawer, laid the pages in it, squared them with two fingers against the front of the drawer, and closed it." },
    { t: 'p', text: "Then she got up and filled the kettle at the sink. On the painted board over it, face up, where it spent his working days, her son’s watch was keeping time for nobody." },
    { t: 'set', fx: { flag: { s5EllenBillRead: true } } }
  ],
  next: 'june_story'
});
