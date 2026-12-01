PART('tag_queue', {
  title: "Queue",
  location: "Briscoe Quad · 4 North, Lincoln and Naveen’s room",
  time: 'Sun Nov 1, 2009 · 4:58 AM',
  pov: 'naveen',
  heat: 0,
  blocks: [
    { t: 'p', text: "The sandwich board lay face up on the floor where he had stepped out of it: [citation needed]. Lincoln was asleep in the stovepipe hat. Naveen sat on his bed with the MacBook on his knees, because he could not sleep, because at the corner of Dunn Street a girl in a red bandana had grabbed him by the board and said *wave,* and he had waved an ambulance to the right door, and his hands were still doing it." },
    { t: 'p', text: "He had stopped approving tips by hand on the fourteenth, after the one about the Library. Every one he had approved had felt like a thing he did. So he had set the queue to publish on its own at midnight, and told himself that made the site a pipe and not a person. He had not looked at it since Thursday." },
    { t: 'p', text: "He looked now." },
    { t: 'p', text: "One tip had come in at 11:58 PM. It had gone up at midnight. The site’s clock had not understood about the hour. When one o’clock came around the second time it decided it owed the queue a run, and put the tip up again, so it sat on the front page twice. It had been live nearly five hours. It had been read 611 times." },
    { t: 'beat', text: "*Which Briscoe front-desk girl is dating Carmel for the money? And which Carmel boy put a kid in the hospital in high school? Ask a Zeta pledge.*" },
    { t: 'p', text: "The public form did not ask who you were. The admin panel had a column for it anyway, for the tips nobody was meant to see. This sender had typed from a browser still logged in to university mail, and the form had kept the address." },
    { t: 'p', text: "For one frame it was on the screen: **gstrickl@** and the rest." },
    { t: 'p', text: "He had seen that name before, at the top of a card with sixty-one signatures on it." },
    { t: 'p', text: "The cursor was over *Delete.* The counter turned: 614." },
    { t: 'p', text: "He thought about a pipe. He thought about his parents, eight minutes away, and a mediator and a casserole. He thought about how everybody in that house on Jordan had also set things up so that nobody decided." },
    { t: 'p', text: "620." },
    { t: 'p', text: "He did not click." },
    { t: 'p', text: "Across the hall, through Naveen’s half-open door, a boy was asleep on the linoleum with his back against his own door. There was a stranger’s vomit on his sleeve. His phone lay face up on his chest, still lit, with four words on it." },
    { t: 'set', fx: { stat: { 'wes.exposure': 1 }, flag: { jacRumor: true, naveenKnowsSender: true } } },
    { t: 'if', cond: "s['wes.exposure'] > 9", then: [ { t: 'set', fx: { setStat: { 'wes.exposure': 9 } } } ] },
    { t: 'beat', text: "Black." },
    { t: 'card', kind: 'act', text: "“Some temper looks great on a résumé.”" },
    { t: 'end', summary: "Thirteen days. A page with a name on it. A lot under one light, and seven nights. Rosie the Riveter and a hat. A truck on Kirkwood. One-forty, the second time. The desk is open." }
  ]
});
