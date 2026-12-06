// S3E05 cold_open — "Thirty-Five". Group C (Opus). heat 0. S3 caps: romance 30, others 20. No meter moves.
// e5m1_number (phone, 5:20 AM, to hannah): numFeb1 ('19'|'1'|'0'). Never six; six is not offered. No second text from either.
// Canon numMon was '0' ("zero is a number. i checked. good luck with your monday."), so "0 again" is a real option.
// Sully's number is the daily 5:15 TEXT (canon since Jan 11), not a voice through a wall; Wes lives in 4N-12, not 2 North.
// The haircut is Lindsay's (Kelsey's sister, Fri Jan 29, uneven over the LEFT ear); Isaiah has looked at it since Friday.
// No Dani. No weather beyond cold and gray. Isaiah: Tuesday is chest, he will be here (sets up court_four's 5:15).
PART('cold_open', {
  title: "Thirty-Five",
  location: "Briscoe Quad · 4N-12, then the SRSC",
  time: 'Mon Feb 1, 2010 · 5:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "5:05 AM" },
    { t: 'p', text: "He was awake before the alarm, which was most mornings now. The radiator under the window had started its knocking at five, three knocks and a wait and two more, like somebody who had the wrong room and was not sure of it. Isaiah’s bed was made and empty. Isaiah’s shoes were gone. On Isaiah’s desk an index card stood against the lamp, face out, in capitals: **MONDAY = BACK. DON’T BE LATE. DON’T NARRATE.**" },
    { t: 'p', text: "Wes lay with the phone on his chest and watched the clock on it. At a quarter past it lit the ceiling." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "thirty-five.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "thirty-five.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'p', text: "Nobody had asked Sully what it was a count of since the middle of January. Everybody knew, and nobody had to say it, and that had turned out to be the point. Wes sent it back the way it came. That was all he had ever been asked to do with it." },
    { t: 'p', text: "Then the other thread. It had been quiet for a week, by arrangement. The last thing in it was hers: *zero is a number. i checked. good luck with your monday.* That had been a week ago. It was Monday again." },
    { t: 'choice', id: 'e5m1_number', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 5:20 AM', prompt: "*One number. It does not have to mean anything. It never has to.*", options: [
      { tag: 'Odd', text: "“19”", sms: "19",
        fx: { flag: { numFeb1: '19' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "19. somebody's nineteen. not asking. monday.", time: 'Mon 5:24 AM' }
          ] }
        ] },
      { tag: 'Honest', text: "“1”", sms: "1",
        fx: { flag: { numFeb1: '1' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "one. finally an honest number. monday.", time: 'Mon 5:24 AM' }
          ] }
        ] },
      { tag: 'Stubborn', text: "“0 again”", sms: "0",
        fx: { flag: { numFeb1: '0' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "you can't send the same zero twice. that's a streak. monday.", time: 'Mon 5:24 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "She would be lacing her shoes in the Forest lobby by now, with the phone going into a zipped sleeve and the watch on her wrist already counting. She had answered it at a corner. He could hear the corner in it. He put the phone in his pocket and nothing else came, and nothing else was supposed to." },
    { t: 'card', kind: 'location', text: "The SRSC · 5:30 AM" },
    { t: 'p', text: "The left door stuck. It had stuck since December and it was going to stick until somebody in an office decided it was a door. He put his shoulder into it, and it gave with the sound it made, and the weight room came out to meet him: rubber, iron, the radio in the ceiling on the third of its eleven songs, and the same nine people as every morning, none of whom knew a single other one by name." },
    { t: 'p', text: "Isaiah was at the second rack with his ankle taped and the water bottle on the floor by the upright, the masking tape down its side, today’s pulse written on it in ballpoint. *56.* He was doing rows with a weight the doctor had written down for him on a prescription pad, and he was doing them as if the prescription were the Constitution." },
    { t: 'p', text: "Wes took the first rack. They did not say good morning. They had not said good morning at the SRSC since October." },
    { t: 'p', text: "“You’re late,” Isaiah said, on the way up." },
    { t: 'p', text: "“It’s five-thirty.”" },
    { t: 'p', text: "“Card said don’t be.” On the way down. “Card don’t care what time it is. Card cares about the principle.”" },
    { t: 'p', text: "They went through it. Pull-ups, which Wes did and Isaiah counted aloud in a voice like a man reading lot numbers at an auction. Rows. Isaiah’s allowed sets and Wes’s whole ones." },
    { t: 'p', text: "“Tomorrow’s chest,” Isaiah said. “I’ll be here.”" },
    { t: 'p', text: "“You’re always here.”" },
    { t: 'p', text: "“I’m saying it so it’s said. Five-fifteen. You lie down, I stand over you, I don’t touch the bar unless God wants me to.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "Isaiah stood and came back to his rack. He did not pick anything up. He was looking past Wes into the mirror, at the side of Wes’s head, the left side, over the ear. He had been looking at it since Friday night. He had said nothing about it for two days, with great discipline, the way he left a bad pass alone in a game and saved it for film." },
    { t: 'p', text: "This was film." },
    { t: 'p', text: "“Who did that to you.”" },
    { t: 'p', text: "“Kelsey’s sister.”" },
    { t: 'p', text: "Isaiah considered the ear in the mirror. He tilted his own head to see it from the angle of a reasonable person, and then from the angle of his mother, and neither angle helped." },
    { t: 'p', text: "“She a friend?”" },
    { t: 'p', text: "“I think so. I passed.”" },
    { t: 'p', text: "“Then keep the friend.” He set his hands on the bar. “Lose the scissors.”" },
    { t: 'p', text: "“It looks like one side heard something the other side didn’t.”" },
    { t: 'p', text: "Wes looked at it himself in the mirror for the first time all weekend with somebody else watching. Kelsey had put her finger on the place on Friday, the width of the finger, and said *Don’t fix it.* It did look like that. It looked like one ear had been told a thing in confidence." },
    { t: 'p', text: "“She said not to fix it.”" },
    { t: 'p', text: "“Which she.”" },
    { t: 'p', text: "“The one I’m keeping.”" },
    { t: 'p', text: "Isaiah made the sound he made when a free throw went in clean, a short breath out through the nose. He finished his set. He wrote the number on the tape on his water bottle, under the pulse, and capped the pen." },
    { t: 'p', text: "“Okay,” he said. “That’s a real answer. I’ll allow the ear.”" },
    { t: 'card', kind: 'time', text: "6:10 AM" },
    { t: 'p', text: "They walked back the long way, past the stadium lot and up Fee Lane, Isaiah with his hood up and his bag over the good shoulder and his hands in the front pocket of his sweatshirt. It was cold in the plain way, the way that did not want anything from you." },
    { t: 'p', text: "The sky had come up the color of the sidewalk. Not dark and not light: the gray of poured concrete, the same all the way across, with nothing in it to say which side the sun was on. It was as if somebody had put the whole town in primer and gone to get the paint." },
    { t: 'p', text: "February, then. He had not marked it. It had come in the night, the way months did, without anybody signing for it." },
    { t: 'p', text: "Isaiah, at the door of Briscoe, held it for him with his foot." },
    { t: 'p', text: "“Five-fifteen,” he said. “Tomorrow.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I know you know. I’m saying it so it’s said.”" },
    { t: 'set', fx: { log: "Mon Feb 1. A number sent. Thirty-five." } }
  ],
  next: 'house_box'
});
