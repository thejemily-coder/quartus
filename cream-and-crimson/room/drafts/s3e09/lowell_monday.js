// S3E09 lowell_monday — "Unfolded". Group C (Opus; tier-1 care). heat 0. No meter moves.
// Mon Feb 22, 2:30 – 3:45 PM, Ballantine: Lowell's Monday seminar (1812 on the board); the hall; the stairs.
// The Morrow (Caulaincourt, *With Napoleon in Russia*, Jefferson County DISCARD copy) due FEB 22 in Immy's pencil. He finished it Sunday
// morning on the Arnetts' couch (DEVIATION: the sheet's "Saturday at Teter" is impossible on canon; he was in Franklin Saturday and slept
// on their couch). e9m2_morrow (morrowDone back|renewed2). Ruling 3: Lowell signed Jan 11; today the form is UNFOLDED and Lowell walks it
// across the hall in both hands (seam: hall_43, "like a man carrying a cake") to an assistant dean's open door: the third line.
// "It is nearly March, Mr. Kincaid." / "Mr. Kincaid has a date line to fill in." e9m3_pen (formFiled; formPen sheaffer|bic).
// THE SHEAFFER is the chapter's pen (s3e08: it lives in the president's desk), so Wes borrowed it from Colin at noon; Colin asked nothing
// (small invention, flagged). The assistant dean has one line at most ("Nice pen."). Lowell's last line to the hall window, verbatim.
// Immy on the stairs, friendly and nothing more; no January, no eleventh. He tells no one today. Lowell asks no new question.
PART('lowell_monday', {
  title: "Unfolded",
  location: "Ballantine Hall · Lowell’s seminar room; then across the hall",
  time: 'Mon Feb 22, 2010 · 2:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At noon he had gone by the house and asked Colin for the Sheaffer." },
    { t: 'p', text: "Colin had been at the dining-room table with the minutes, and he had looked up at Wes over the reading glasses he did not need for a long second. Then he had opened the president’s drawer, and taken out the pen that signed charters and live-in cards and nothing else, and handed it across the table, cap first, without one question. From Colin that was a speech. “By dinner,” he said, and went back to the minutes." },
    { t: 'p', text: "Now it was in his inside pocket, beside the other thing." },
    { t: 'p', text: "On the board behind Lowell it still said *1812*, as it had since January, and they had got the army as far as the Berezina, which was further than most of the army had got. Lowell was walking the length of the table with his blue pencil, saying that a bridge was a sentence with two ends and the engineers had stood in the river to write it." },
    { t: 'p', text: "Between Wes and Immy, on the table, lay the Morrow." },
    { t: 'p', text: "Caulaincourt, *With Napoleon in Russia,* 1935, blue cloth gone gray at the spine, *DISCARD* stamped inside the front board by the Jefferson County Public Library, and under the stamp two due dates in Immy’s pencil, the first struck through and the second *FEB 22.* He had finished it yesterday morning at six on the Arnetts’ couch, with the house asleep and a beagle on his shins. Whether the man should have stayed in Smolensk had been settled for a month. She had taken his side and argued it better than he had, with page numbers." },
    { t: 'p', text: "Immy had on the green sweater with one elbow gone. She tapped the cover twice with her pencil, not looking at him, while Lowell got the engineers into the water." },
    { t: 'choice', id: 'e9m2_morrow', style: 'action', prompt: "*The Morrow. Due today, in her pencil.*", options: [
      { tag: 'Return it', text: "Slide it back across to her.",
        fx: { flag: { morrowDone: 'back' } },
        blocks: [
          { t: 'p', text: "He slid it across. She opened the back cover, took out the bookmark, which was a Madison city bus transfer worn as soft as a dollar bill, and put the transfer in her sweater pocket. Then she slid the book back to him." },
          { t: 'p', text: "“It’s yours,” she said, low. “I wrote a due date in it to see if you’d keep it. You kept it.”" },
          { t: 'p', text: "“It’s a library book.”" },
          { t: 'p', text: "“It’s a *discarded* library book. Jefferson County let it go. I’m only finishing the paperwork.”" }
        ] },
      { tag: 'Renew', text: "“Two more weeks?”",
        fx: { flag: { morrowDone: 'renewed2' } },
        blocks: [
          { t: 'p', text: "“Two more weeks?”" },
          { t: 'p', text: "She took it back, opened the front board, and under *FEB 22* wrote *MAR 8,* small and square, and slid it home to him with the transfer still sticking out of the top." },
          { t: 'p', text: "“The bookmark is load-bearing,” she said." }
        ] }
    ] },
    { t: 'p', text: "At five to three Lowell let the army across the river and let them go. Chairs went back. Immy was first out, with her coat over one shoulder." },
    { t: 'p', text: "Wes stayed in his chair. He reached into the inside pocket, past the pen, and took out the form, and unfolded it on the table." },
    { t: 'p', text: "It had been folded once since the eleventh of January. The crease had gone white and soft, like the fold in a road map, and it did not want to lie flat; it lay there with its back up, a little, the way a dog lies when it is not sure of the room. He put his hand on it. *Declaration of Additional Major. College of Arts and Sciences.* His name, with the J. *Current school: Kelley, pre-business. Additional major: History. Effective: Fall 2010.* Lowell’s signature in black ink, dated in January. Under it, two lines with nothing on them." },
    { t: 'p', text: "Lowell had his coat half on. He stopped with one arm in it and looked at the paper for a long time, longer than he looked at most things." },
    { t: 'p', text: "“It is nearly March, Mr. Kincaid.”" },
    { t: 'p', text: "He took the arm back out of the coat. He picked the form up off the table in both hands, flat, by its two edges, and walked out of the room with it held level in front of him, like a man carrying a cake to a table, and Wes got up and followed it." },
    { t: 'p', text: "Across the hall an assistant dean of the College kept Monday hours in a borrowed office with the door propped open on a rubber wedge, and had for as long as Lowell had been asking questions. She was a woman with half-moon glasses pushed down to the end of her nose and a wire tray marked *IN.* Lowell laid the form on her blotter. She initialed the third line without reading it, the way a toll collector takes a coin." },
    { t: 'p', text: "“Mr. Kincaid,” said Lowell, “has a date line to fill in.”" },
    { t: 'choice', id: 'e9m3_pen', style: 'action', prompt: "*The top line is yours.*", options: [
      { tag: 'The Sheaffer', text: "The Sheaffer.",
        fx: { flag: { formFiled: true, formPen: 'sheaffer' } },
        blocks: [
          { t: 'p', text: "He took the Sheaffer out of his coat and uncapped it. The nib was wide and the ink went on wet and black and too thick, as it had on Friday. *Wesley J. Kincaid.* *2/22/10.* The J wanted blotting. Nobody had a paper plate." },
          { t: 'p', text: "The assistant dean looked at it over her glasses. “Nice pen.”" },
          { t: 'p', text: "“It is his grandfather’s sort of pen,” said Lowell." },
          { t: 'p', text: "It was not. It belonged to a house on Jordan Avenue and was due back by dinner, and nobody in the room corrected him, least of all Wes." }
        ] },
      { tag: 'The Bic', text: "The department Bic on its chain.",
        fx: { flag: { formFiled: true, formPen: 'bic' } },
        blocks: [
          { t: 'p', text: "There was a Bic on the blotter, on a little bead chain screwed into the desk, for people who came without one. He used that. It skipped once on the W and he went back over it. *Wesley J. Kincaid.* *2/22/10.* The Sheaffer stayed in his pocket. It went back to Colin at dinner without having been uncapped, and Colin did not ask about that either." },
          { t: 'p', text: "Lowell picked the form up and blew on it, gravely, as though it were wet." }
        ] }
    ] },
    { t: 'p', text: "Then it went into the wire tray, on top of a drop-add slip and somebody’s parking appeal. That was all. It was a piece of paper in a tray, in a borrowed office, on a Monday." },
    { t: 'p', text: "Out in the hall Lowell stopped at the window at the end, where the light came in flat and white off the snow on the roofs. He put the coat on properly this time, one arm and then the other, and spoke to the glass." },
    { t: 'p', text: "“One question a term, Mr. Kincaid. I have asked mine. You may stop carrying it.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "Lowell went back into his room. The door with the nail in it, with nothing hanging on the nail, closed behind him." },
    { t: 'p', text: "Immy was on the stairs, on the landing between floors, sitting on the radiator with her coat on, doing something to a pencil with a pocketknife. She looked up when he came round the turn." },
    { t: 'p', text: "“You unfolded it.”" },
    { t: 'p', text: "“It was going soft at the crease.”" },
    { t: 'p', text: "“Most things do.” She folded the knife and stood. “Welcome to the poor side of the building.”" },
    { t: 'p', text: "She went down the next flight two steps at a time, in capitals, and was gone round the turn before he had answered. He stood on the landing with his hand flat on his coat over the inside pocket. The coat hung differently. It was lighter on the left by about one sheet of paper, which was nothing, and he could feel exactly where it was not." },
    { t: 'set', fx: { log: "Mon Feb 22. Unfolded the form. Lowell walked it across the hall." } }
  ],
  next: 'teter_hand'
});
