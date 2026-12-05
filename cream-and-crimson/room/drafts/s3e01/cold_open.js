// S3E01 cold_open — "Fourteen". S3 caps: romance 30, others 20, wes.want -12..+12.
// No choice block. wes.temper reset to floor (2). sully.bond +1 once (13 -> 14, clamp 20). Flag bidDay.
// No thermometer number. One line on Saturday's Illinois loss, no player named.
// Seeds backWay at its canon baseline of 1 (Dec 18; season3_bible §5) when the save carries none.
PART('cold_open', {
  title: "Fourteen",
  location: "The SRSC · an auxiliary court, then Fee Lane",
  time: 'Mon Jan 11, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 2 }, flag: { bidDay: true }, log: "Fourteen from Sully. Seventeen to Hannah." } },
    { t: 'if', cond: "!(s['backWay'] > 0)", then: [ { t: 'set', fx: { stat: { backWay: 1 } } } ] },
    { t: 'p', text: "The doors at the SRSC stuck in the cold. They had stuck since December. Wes put his shoulder into the left one and it came away from the frame with a sound like a cooler lid, and the heat inside hit him in the face along with the smell of rubber floor and other people’s mornings." },
    { t: 'p', text: "It was ten after five. The lot behind them was dark, with old snow pushed up at the edges in a gray wall the plows had made on Thursday and nobody had come back for. The sky over Fee Lane had not started anything yet. It was the kind of cold that got into the hinges of things." },
    { t: 'p', text: "Isaiah had the court at the far end, the one with the dead light. He liked it because nobody else did. He dropped his bag on the baseline and unzipped it and took out, in order, a ball, a second ball, a towel, a water bottle with his name on it in white tape, and a sheet of paper in a plastic sleeve. He looked at the paper for one second and put it back, flat, between the towels." },
    { t: 'p', text: "It was the box score. Reggie had laminated it at a store. It went everywhere the bag went." },
    { t: 'p', text: "“Ten,” Isaiah said. He meant ten minutes of form shooting before anything with a pulse. That was the restriction, and the restriction was a doctor’s, and Isaiah kept it the way his father kept a route." },
    { t: 'p', text: "Wes went under the basket." },
    { t: 'p', text: "That was the arrangement. Isaiah shot, and Wes rebounded, and fed it back out to wherever Isaiah was going to be, which was never where he had been. Nobody had ever said it out loud. Wes had caught for nine years. He knew what the job was. The job was to be where the ball came down and give it back better than you got it." },
    { t: 'p', text: "The first one went in. So did the next six. The ball came through the net with that sound it made at five in the morning in an empty gym, like a sheet being shaken out, and Wes took it on the first bounce and turned and put it in Isaiah’s hands at the elbow, and Isaiah was already rising." },
    { t: 'p', text: "“Saturday,” Isaiah said, on the seventh one, “we had ’em at the half.”" },
    { t: 'p', text: "“I saw.”" },
    { t: 'p', text: "“Then you saw the rest.” It went in. He held his follow-through a second longer than he needed to, at nobody. “Sixty-six, sixty. My father called it a learning experience. My father has never once in his life called anything a learning experience. He’s been reading.”" },
    { t: 'p', text: "That was all on Saturday. Isaiah had decided that before he walked in, and Wes could tell, and let him have it." },
    { t: 'p', text: "They went round the arc, corner to corner. Wes’s phone was face up on the baseline beside the bag, where it lived during this, on top of his folded sweatshirt so the floor would not take the battery." },
    { t: 'p', text: "“Big day on your street,” Isaiah said." },
    { t: 'p', text: "Wes put the ball in his hands." },
    { t: 'p', text: "“Not my street.”" },
    { t: 'p', text: "“Then don’t narrate.” Up, and in. “Rebound.”" },
    { t: 'p', text: "He rebounded." },
    { t: 'p', text: "At 5:15 exactly, the phone lit on the sweatshirt. It did not ring. It never rang. It came on, a small white square on the dark floor, and went off again, and Wes did not need to go over and look to know what it said or who it was from. He looked anyway." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "fourteen.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'p', text: "Lower case. A period. No other word, ever. It had come every morning since a garage in Beverly, a little earlier each day as if the number were walking toward something and getting there sooner. Fourteen days ago a man had flushed an envelope down a toilet in his father’s house and then told one person. This was what he told now." },
    { t: 'p', text: "Wes thumbed it back. There was nothing to decide. There never was." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'wes', text: "fourteen.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'set', fx: { stat: { 'sully.bond': 1 } } },
    { t: 'p', text: "Then he went up one thread, to the one with the small name, and typed his own." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "17", time: 'Mon 5:16 AM' }
    ] },
    { t: 'p', text: "The rule was any number but six. Saturday he had sent thirty-one and Sunday he had sent four, and he did not know what either of them meant, and he had begun to suspect that was the point." },
    { t: 'p', text: "He put the phone back on the sweatshirt, face up, and went back under the basket. Isaiah had not stopped shooting. He had been rebounding for himself, badly, on purpose, so that Wes would see how badly." },
    { t: 'p', text: "“You got a lot of mail,” Isaiah said, “for five in the morning.”" },
    { t: 'p', text: "“It’s numbers.”" },
    { t: 'p', text: "Isaiah stopped with the ball on his hip and considered that from the free-throw line, as he considered most things, which was all the way through." },
    { t: 'p', text: "“That’s worse,” he said." },
    { t: 'p', text: "He shot. It rimmed out, long, and came off hard toward the corner, and Wes was already there. That was the job." },
    { t: 'p', text: "They did the rest of the hour without talking about anything. Isaiah called his own count out loud in the voice he would use, someday, at the front of a room full of ninth-graders. At six Isaiah sat on the bottom bleacher and took his own pulse with two fingers and his watch, because that was in the restriction too, and wrote the number on the tape on his water bottle, under yesterday’s." },
    { t: 'p', text: "“My brother says to tell you two minutes is a lot,” Wes said. “Still. He wanted it on the record that it’s still his position.”" },
    { t: 'p', text: "“Your brother,” Isaiah said, capping the pen, “is the only man in the state of Indiana I trust on the subject.”" },
    { t: 'p', text: "They came out by the stuck door into the dark, and it was still dark, and colder for the hour inside." },
    { t: 'p', text: "They walked back up Fee Lane with their hoods up and their hands in the pouches." },
    { t: 'p', text: "There were buses on Fee." },
    { t: 'p', text: "There were six of them, nosed in along the curb past the stadium lot, white charters with frost on the windshields and nobody aboard. Their running lights were on. Their windows were black. Each had a sheet of paper taped inside the windshield, on the passenger side, with something written on it in marker too far off to read." },
    { t: 'p', text: "Wes did not know what they were for. A team, he thought. A church." },
    { t: 'p', text: "They passed the first one. The paper in the windshield said **3** in marker, very large, and under it in smaller capitals a list of Greek letters, a whole row of them, and a time." },
    { t: 'p', text: "Then he knew." },
    { t: 'p', text: "Isaiah did not look at the buses. He looked at Wes, sideways, for about as long as it took to see what he needed to, and then at the sidewalk again." },
    { t: 'p', text: "“Rebound,” he said." },
    { t: 'p', text: "They went on up Fee Lane to Briscoe with the buses waiting behind them in the dark for something. Wes put his hand in the pocket of the sweatshirt, where the phone was, and left it there, and did not take it out." }
  ],
  next: 'jordan_ten'
});
