// S3E05 seminar_feb — "It Is February". Group D (Opus). heat 0. Brief. No meter moves.
// e5m3_february: lowellFeb ('sir'|'echo'). Lowell's line verbatim: "It is February, Mr. Kincaid." He does not ask to see the form; he will not ask twice.
// The Declaration (History) stays folded once in the coat's inside-left pocket (canon location; the sheet says "bag").
// Immy sees FEB 22 in the Morrow (canon `morrowBack:'renewed'`, pencilled in E4) and says nothing about the book: "The eleventh stands." (Thu Feb 11).
// Immy on the stairs: "Is she nice?" "Yes." "Good. I was worried you'd pick someone interesting." No Caroline; nobody says "girlfriend".
// Seminar content: the 29th Bulletin (dated Dec 3, 1812; printed in Paris mid-December; its last line on the Emperor's health) and the sleigh ride
// to Paris with Caulaincourt. Historical only.
PART('seminar_feb', {
  title: "It Is February",
  location: "Ballantine Hall · the seminar room",
  time: 'Mon Feb 1, 2010 · 4:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lowell had spent two hours on a single sheet of paper, which was his idea of a treat." },
    { t: 'p', text: "It was the Twenty-Ninth Bulletin of the Grand Army, dated the third of December, 1812, and it had reached Paris two weeks later and told the city in the plainest French it had ever been told anything that the army had been destroyed: the horses dead of cold by the thousand, the cavalry on foot, the artillery left in the snow. It admitted all of it. Then, in the last line, it said that the health of His Majesty had never been better. By the time Paris had read it twice, His Majesty was in a sleigh with Caulaincourt, going west as fast as horses could be killed, so that he would be home before anybody could decide what the bulletin meant." },
    { t: 'p', text: "“It is the most honest document Napoleon ever signed,” Immy had said, at a quarter to four, with the steel thermos at her elbow, “and it ends by lying about his health. That is not a contradiction. That is a press office.”" },
    { t: 'p', text: "Pruitt, in the Colts hat, six days from a Super Bowl, wrote it down anyway. Lowell let it stand, which from Lowell was applause." },
    { t: 'p', text: "The Morrow was on the table in front of Wes, open at the sleigh, because the sleigh was Caulaincourt’s and he had been in it for the last forty pages, two men under one fur rug for two weeks talking about England. Near the end, when Lowell turned to write the date on the board, Immy reached across without asking and turned the book toward her by one corner, and lifted the front cover with a fingernail, and looked at the slip. *JAN 25,* and under it, in her own square pencil, *FEB 22.*" },
    { t: 'p', text: "She looked at it the way a librarian looks at a renewal, which is without comment. She let the cover fall shut and pushed the book back to him exactly where it had been, and gave nothing at all away about the book." },
    { t: 'p', text: "“The eleventh stands,” was all she said, to her notes, about her own Thursday, ten days off and still not explained." },
    { t: 'p', text: "Lowell returned nothing that week, either. At twenty past four he gathered his own papers and came down the length of the table toward the door, and on the way he stopped behind Wes’s chair, where the coat was hung. He did not look at the coat this time. He had looked at it in January. He had said then that he would ask in February, and he was a man who had met himself." },
    { t: 'p', text: "“It is February, Mr. Kincaid.”" },
    { t: 'choice', id: 'e5m3_february', style: 'dialogue', prompt: "*Lowell, behind his chair. He has asked.*", options: [
      { tag: 'Sir', text: "“Yes, sir.”",
        fx: { flag: { lowellFeb: 'sir' }, log: "Mon Feb 1. Lowell asked. Still folded." },
        blocks: [
          { t: 'p', text: "“Yes, sir.”" },
          { t: 'p', text: "Lowell nodded once, as at a fact correctly cited. “Then I have asked.”" }
        ] },
      { tag: 'Echo', text: "“It is February.”",
        fx: { flag: { lowellFeb: 'echo' }, log: "Mon Feb 1. Lowell asked. Still folded." },
        blocks: [
          { t: 'p', text: "“It is February.”" },
          { t: 'p', text: "Something happened at the corner of Lowell’s mouth, briefly, and was put away. “So we agree on the facts.”" }
        ] }
    ] },
    { t: 'p', text: "That was all. He did not say *the form*. He did not hold out his hand. In the coat behind Wes’s shoulders, in the inside left pocket, on the watch side, a single sheet lay folded once, where it had lain since the fourteenth of January, with a signature on it dated a Monday and a line for an assistant dean that nobody had signed. Lowell knew exactly where it was. He did not ask to see it. He had asked; he would not ask twice. He went out with his papers under his arm, and the door sighed shut behind him on its arm." },
    { t: 'p', text: "Wes sat with the back of his neck warm. It was the second time in two weeks a man had come and stood behind that coat and said a handful of words and left, and it was the second time he had found it harder to sit still after than any question he had been asked all year." },
    { t: 'p', text: "Immy capped her thermos. She swung the bag over her head and across her, like a bandolier, and went out ahead of him, and was on the landing when he got there, waiting, one hand on the rail, a yard and then some from anything." },
    { t: 'p', text: "“I did not look her up,” she said. “I want that understood. Facebook looked her up for me. It was very forward about it.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“Is she nice?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "Immy considered that for a stair or two, going down, as though it were a primary source of uncertain date." },
    { t: 'p', text: "“Good,” she said. “I was worried you’d pick someone interesting.”" },
    { t: 'p', text: "She went down the rest of the flight two at a time, the bag thumping her hip, and was gone through the doors at the bottom into the gray before he could think of anything to say to that, which he suspected was how she had timed it." },
    { t: 'p', text: "He stood on the landing a second longer with the Morrow under his arm. Then he went down after her, at a normal speed, on his own, toward the rest of Monday." }
  ],
  next: 'teter_sure'
});
