PART('cold_open', {
  title: "Sixty to Thirty-Nine",
  location: "The Accord · 116th Street, and the Marsh",
  time: 'Thu Dec 24, 2009 · 7:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 2 } } },
    { t: 'p', text: "It was the kind of dark that had decided to be wet instead of cold. The wipers were on the slow setting, and every few seconds they cleared Carmel off the windshield and let it run back: a garage light on a timer, a wreath on a mailbox, long black lawns with nothing on them, not even frost. He had run five miles at Hannah’s pace before anyone in the house had a light on. His hair was still wet at the back of his neck." },
    { t: 'p', text: "His mother’s envelope rode on the dash, propped against the glass where a parking pass would go. It was the back of the gas bill; she had a system. In green, in the capitals she kept for the board and for permission slips: *ORANGES — 9 — NAVELS, NOT THE BAG KIND. I KNOW WHAT I SAID ABOUT TUESDAY.* On Tuesday she had sent him for the heavy foil and the real vanilla and told him at the door that she had not forgotten a thing for Christmas Eve in twenty-five years. At twenty to seven she had looked at the mantel and said a word he had not known she owned. It had been eight oranges every year of his life. Since a Saturday at a marina, it was nine." },
    { t: 'p', text: "The rest of the errand was in the back seat. Teddy, in his Colts hat, with the season’s schedule folded into the brim, where it had lived since August; he consulted it by taking the hat off, like a man checking a letter in his breast pocket. And Lincoln, behind the passenger seat, with the D90 in his lap and the lens cap on. “It is before coffee,” he had said at the door, when Teddy asked. “Nothing is yet true.”" },
    { t: 'p', text: "The radio was on the news station. It had been since the Accord was Maggie’s; nobody had ever had the nerve to move it. This morning it was not the news. It was a room in Washington, and a clerk in it reading names, one after another, in a voice that did not care what time it was or what day. After each name there was a word. The names went by too fast to be people. They were a kind of weather, coming in from the east." },
    { t: 'p', text: "Teddy leaned forward between the seats. “What is that?”" },
    { t: 'p', text: "“The Senate. They’re voting on the health-care bill.”" },
    { t: 'p', text: "“Now?”" },
    { t: 'p', text: "“Now.”" },
    { t: 'p', text: "“It’s Christmas Eve.”" },
    { t: 'p', text: "“They noticed.”" },
    { t: 'p', text: "The light at the next corner went red and held them there, with a salt truck that had nothing to do. The clerk ran out of names. There was a pause with paper in it, and then a different voice read the tally, and the announcer came back on, sounding like a man who had been up since four and had wanted to be. *Sixty to thirty-nine.* The bill had passed. Along party lines, he said. Both of Indiana’s senators had voted, he said, one on each side." },
    { t: 'p', text: "“Is that a good score?”" },
    { t: 'p', text: "“Sixty is not a high score,” Lincoln said, before anybody else could. “But the other team has thirty-nine.”" },
    { t: 'p', text: "“Who’d we have?”" },
    { t: 'p', text: "“Both,” Wes said. “One on each side.”" },
    { t: 'p', text: "“So Indiana tied.”" },
    { t: 'p', text: "“Indiana usually does.”" },
    { t: 'p', text: "The light stayed red. In the mirror, two faces, waiting. Teddy’s wanted a winner. Lincoln’s wanted the rules." },
    { t: 'choice', id: 'e6c1_vote', style: 'dialogue', prompt: "*An eleven-year-old wants to know who won. A guest wants to know how it works.*", options: [
      { tag: 'Both', text: "“Depends who you ask. Dad says they wrote a bill about who pays and forgot who operates. Mom says there’s a kid in third period whose mother has no card. They’re both right. Nobody asked either of them.”",
        fx: { flag: { senateVote: 'both' }, log: "Christmas Eve, 7:05 AM. A car radio. Sixty to thirty-nine." },
        blocks: [
          { t: 'p', text: "Teddy put the hat back on. “So it’s a tie at our house too.”" },
          { t: 'p', text: "“It’s a tie at most houses, Ted.”" },
          { t: 'p', text: "In the mirror Lincoln had the notebook out on top of the camera. He wrote *nobody asked* and drew a line under the second word, twice, the way he underlined a thing he meant to come back to. Somewhere earlier in that notebook, in the same pen, there was a line from September with the same word in it. Nobody turned back to find it." }
        ] },
      { tag: 'Process', text: "“I don’t love the bill. I really don’t love the hour. Seven in the morning, Christmas Eve.”",
        fx: { flag: { senateVote: 'hour' }, stat: { 'wes.politics': 1 }, log: "Christmas Eve, 7:05 AM. A car radio. Sixty to thirty-nine." },
        blocks: [
          { t: 'p', text: "“You object to the clock,” Lincoln said." },
          { t: 'p', text: "“I object to being told afterward.”" },
          { t: 'p', text: "“Dad says that,” said Teddy. “About the school board.”" },
          { t: 'p', text: "“Dad’s usually right about the school board.”" },
          { t: 'p', text: "He heard it come out of his own mouth in his father’s cadence, the flat, finished one, and he let it stand." }
        ] },
      { tag: 'Whether', text: "“It means people who couldn’t see a doctor can. Dad’ll tell you what it costs, and he’s not wrong. I’d still rather argue about the price than about whether.”",
        fx: { flag: { senateVote: 'whether' }, stat: { 'wes.politics': -1 }, log: "Christmas Eve, 7:05 AM. A car radio. Sixty to thirty-nine." },
        blocks: [
          { t: 'p', text: "“Dad’s a doctor,” said Teddy. “People see him.”" },
          { t: 'p', text: "“People with a card see him.”" },
          { t: 'p', text: "There was a second in which he knew he would not say that at the table tonight, and why, and that the why was not cowardice exactly. It was ham." },
          { t: 'p', text: "“In Wenzhou,” Lincoln said, “you bring the money in an envelope. To the doctor. In his hand.”" },
          { t: 'p', text: "“Does it work?”" },
          { t: 'p', text: "“It works for the envelope.”" }
        ] }
    ] },
    { t: 'p', text: "The light went green. Lincoln collected systems, and he was not finished with this one." },
    { t: 'p', text: "“In my country the score is always unanimous. There is less suspense.” He considered the wet street. “I do not say it is better. I say you would sleep later on the twenty-fourth.”" },
    { t: 'card', kind: 'location', text: "The Marsh, 116th Street" },
    { t: 'p', text: "The lot was nearly empty at ten past. A man in a Santa hat and a Marsh fleece was hosing down the sidewalk in front of the doors. He lifted the hose for them to pass, like a gate." },
    { t: 'p', text: "The navels were in a slanted bin under a sign that said they were from California and were sweet. Teddy chose. He hefted each one like a ball out of a bucket and put back any that felt like nothing. “You want the heavy ones,” he told Lincoln. “Heavy’s juice. They’re like baseballs.” Lincoln wrote that down. Nine went into a bag that Teddy carried against his chest the length of the store." },
    { t: 'p', text: "At the register the conveyor belt was the only thing moving. Lincoln took the cap off the lens. “There,” he said. “Now something is true.” He bent and photographed the belt carrying nine oranges toward a woman in a reindeer sweater who wished them a merry Christmas as if she meant it." },
    { t: 'p', text: "Wes paid with a ten. The change came back into his palm, two bills and a slide of coins, and on top of the coins one cent so new it looked wet. He turned it over. He did it without thinking. He had looked at both sides of everything since he was nine and squatting behind a plate." },
    { t: 'p', text: "On the back, where the Memorial had been every day of his life, there was a boy. He was sitting on a log, in the woods, with a book open across his knees. He had his ax set down beside him, and he was reading." },
    { t: 'p', text: "He had heard about these. He had not seen one yet." },
    { t: 'p', text: "He looked up. Lincoln was at the end of the belt, photographing the bag from the level of the oranges, while Teddy explained the order you bag things in." },
    { t: 'p', text: "Wes put the bills in his wallet and the rest of the coins in his front pocket. The cent he put in the small pocket above it, the one his grandfather would have called a watch pocket, by itself. Then he took the oranges from his brother, who would not give them up, and so they carried the bag out together, between them, into the wet." },
    { t: 'card', kind: 'act', text: "CHRISTMAS" }
  ],
  next: 'desk_am'
});
