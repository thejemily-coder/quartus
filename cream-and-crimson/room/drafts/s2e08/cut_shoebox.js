PART('cut_shoebox', {
  title: "One Page",
  location: "Briscoe Quad · 4 North, a room with the door shut",
  time: 'Fri Jan 8, 2010 · 11:50 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The door with *WELCOME BACK* on it had been shut since nine." },
    { t: 'p', text: "Behind it Juice Park sat on his bed with his back to the cinder block and his glasses on. He wore them for reading and for nothing else he wanted remembered. Beside him on the blanket was a shoebox with the lid on, and across his knees a spiral notebook." },
    { t: 'p', text: "Teo came in with his hair wet from the showers and shut the door with his heel. He did not go to his own bed. He sat on Juice’s desk, squarely on the orgo book, which was a provocation and was meant as one. He had been Switzerland since the fifteenth of December. He was tired of it." },
    { t: 'p', text: "“He flushed ninety dollars of you.”" },
    { t: 'p', text: "“I know what he flushed.”" },
    { t: 'p', text: "“You gonna sell him more?”" },
    { t: 'p', text: "Juice looked at the notebook for a while." },
    { t: 'p', text: "It was a page per name: initials at the top, dates down the left, numbers down the right, a line under every total ruled with the edge of a student ID. The hand was as neat as a pharmacist’s. Most pages ended in a total with a line under it. A few did not." },
    { t: 'p', text: "He lifted the shoebox an inch off the blanket by one corner, like a man checking a bag for an airline, and set it down. It was lighter than it had been in December. He had done the arithmetic on why. Finals were over. Nobody on four had a reason to be awake at four in the morning, and wouldn’t for weeks." },
    { t: 'p', text: "“December was a market,” he said. “January is January.”" },
    { t: 'p', text: "“That’s not math.”" },
    { t: 'p', text: "“It’s seasonal adjustment. It’s the most math thing there is.”" },
    { t: 'p', text: "He turned pages until he came to one. Teo did not lean over to see which. He didn’t need to." },
    { t: 'p', text: "Juice tore it out along the spiral, slowly, so that it came away whole and left a fringe of little paper teeth in the wire. He closed the notebook on all the other names. He folded the page in half, and in half again. The wastebasket was a foot from his knee. He did not look at it. He put the page in his shirt pocket, behind the pen, and buttoned the pocket." },
    { t: 'p', text: "“That’s not quitting,” Teo said." },
    { t: 'p', text: "“I didn’t say it was quitting.”" },
    { t: 'p', text: "A beat. Teo nodded, the way you nod at a man telling you the price of something." },
    { t: 'p', text: "“He owes me ninety,” Juice said." },
    { t: 'p', text: "“He knows.”" },
    { t: 'p', text: "“I’m not forgiving it. I’m just not selling to it.”" },
    { t: 'if', cond: "f.horseBack === 'quiet'", then: [
      { t: 'p', text: "Through the wall came a small dry click, plastic on painted wood: something an inch and a half high being stood on a ledge." }
    ], else: [
      { t: 'p', text: "Through the wall, in the hallway, somebody said a number, and somebody laughed." }
    ] },
    { t: 'p', text: "Teo got off the desk and went out and left the door open behind him, which was its own remark. Juice put the notebook in the shoebox and the shoebox under the bed, at the back, against the wall. It was thin for January. It was one customer lighter, and that one was by choice." },
    { t: 'set', fx: { flag: { juicePage: true } } }
  ],
  next: 'landing'
});
