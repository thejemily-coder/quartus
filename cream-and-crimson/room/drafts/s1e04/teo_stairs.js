PART('teo_stairs', {
  title: "What It Sounds Like",
  location: "Briscoe Quad · the north stairwell, the landing above four",
  time: "Sun Oct 4, 2009 · 5:05 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The north stairwell at five on a Sunday smelled of cinderblock and somebody’s popcorn, and it was cold, because it was October and nobody had told the radiators. Wes came up from the lobby two at a time and stopped at the turn above four." },
    { t: 'p', text: "Teo Villarreal was on the landing with his back to the wall and his legs out across it, so that anybody going up to five would have to step over him or ask. He had picked the spot the way he picked every spot: two doors, one above, one below, and a window with the lot in it. He had Drew’s sheet on his knee." },
    { t: 'p', text: "It was unfolded, and he was looking at it. Wes had seen it open in front of people exactly once, on a porch, with Teo not looking at it. The creases had gone soft as a dollar bill. Down the margin, in pencil, were four columns, and each column ended in a circle." },
    { t: 'p', text: "“Sit down,” Teo said. “You’re making the stairs nervous.”" },
    { t: 'p', text: "Wes sat two steps down, sideways, where he could see both doors. Teo watched him do it and said nothing. He never had." },
    { t: 'p', text: "“Six-fifty and a hundred-ten and a pin. Drew’s plan’s two hundred down and ninety a month.” He put a thumb on the first column. “I got the dining job at twelve hours. Seven and a quarter. That’s eighty-seven, and they take theirs, so it’s seventy-nine and change. I send forty home. Fridays, Western Union by the Kroger, and the fee’s a crime nobody arrests anybody for. Phone’s fifty a month. That’s before I eat on a Sunday, when the dining hall don’t.”" },
    { t: 'p', text: "He moved the thumb to the next column, and the one after." },
    { t: 'p', text: "“I did it four ways. I did it the way where I don’t send the forty, and I crossed that one out, ’cause I’m not doing that one. I did it the way where I don’t eat Saturdays.” He tapped the circle at the bottom of the last column. “It doesn’t go. Sixty-one. That’s what I got. That’s tonight.”" },
    { t: 'p', text: "It was an invoice, read aloud, and nothing in his voice asked to be told it was unfair." },
    { t: 'p', text: "“I liked it,” Teo said. “The basement. I liked that they argue and nobody leaves. Everybody’s yelling, and then they all go upstairs and eat.” He folded one corner of the sheet down and then flattened it again. “My house, somebody argues, somebody leaves for a year.”" },
    { t: 'p', text: "The year sat on the landing between them. Wes did not pick it up." },
    { t: 'p', text: "“And they want a form. House corp. Emergency contact, home address, a parent’s signature on the bottom.” Teo didn’t change his voice for it. He changed nothing at all, which was how Wes knew. “I don’t put my mother’s name on things, Kincaid. That’s not a money thing. Don’t ask.”" },
    { t: 'p', text: "Wes didn’t ask. He knew what a subject with a door on it sounded like. He had one of his own, and he knew the courtesy, which was to look at something else. He looked at the window." },
    { t: 'p', text: "“So I’m gonna tell Colin thank you, no.” Teo began to fold the sheet back along its creases, one, two. “I wanted to say it to you first. So you don’t do a thing.”" },
    { t: 'p', text: "He looked at Wes’s hands." },
    { t: 'p', text: "Wes looked at them too. They hung between his knees, laced, the bad knuckle white on top. He had his own wallet and its own arithmetic, a father in Carmel who fixed things in four minutes without a word, a treasurer on Jordan with a plan nobody used, and a sentence ready that he could feel was the wrong one, coming anyway." },
    { t: 'p', text: "“You look like you’re about to do a thing,” Teo said." },
    { t: 'choice', id: 'e4c7_teo', style: 'action', prompt: "“So you don’t do a thing.”", options: [
      { tag: 'Jim pays', text: "Call his father tonight. Teo never has to know.",
        fx: { stat: { 'fatherSon': 1, 'wes.want': -1 }, flag: { teo: 'jim', jimPaysTeo: true, teoPledged: true }, log: "Sunday, the stairs. Sixty-one dollars." },
        goto: 'teo_jim' },
      { tag: 'A plan', text: "“Give me one hour and Drew’s ledger. Not money. Arithmetic.”",
        fx: { stat: { 'teo.bond': 2, 'wes.asks': 0 }, flag: { teo: 'plan', teoPledged: true }, log: "Sunday, the stairs. Sixty-one dollars." },
        hint: "Teo will remember that.",
        goto: 'teo_drew' },
      { tag: 'His no', text: "“Okay. Then it’s no. I heard you.”",
        fx: { stat: { 'teo.bond': 1 }, flag: { teo: 'no' }, log: "Sunday, the stairs. Sixty-one dollars." },
        goto: 'teo_no' }
    ] }
  ]
});
