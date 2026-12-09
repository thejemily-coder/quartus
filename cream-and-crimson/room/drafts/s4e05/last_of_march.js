// S4E05 last_of_march — "Told You" — Reid (Group D, the good week). Wed Mar 31, 2010. Prelude 5:15 AM (recalled in a line): Sully *47.*
// m4 s4e5m4_sully same (canon) / proud ("47. Still proud." -> *still weird.*, a knowing callback to *dont make it weird.*). 5:12 PM Jordan
// Avenue: Wes walking from Kelley to the Lambda Nu dinner; Reid at a quiet Zeta grill on the side lawn (the house is under the Dean's
// notice: no music, no banner), hunter-green quarter-zip, a Weber; Pauly in a backward visor, no lines. Reid keeps his March word: "Last
// day. I said March." (his own S4E04 line, knowingly). His ONLY I-told-you-so: "Kincaid! Told you she'd come around." m7 s4e5m7_reid
// youdid (canon) / suredid / laugh. Reid is falsely rewarded (radar +0). NONE of: Care feels terrible, more careful, Perception matters,
// remember now, It's still March, Arnett loves a burger. Wes knows what he knows (one line). He eats half and carries the plate across Jordan.
PART('last_of_march', {
  title: "Told You",
  location: "Jordan Avenue · the Zeta Chi side lawn",
  time: 'Wed Mar 31, 2010 · 5:12 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sully’s number had come through the wall at 5:15 that morning, the bedspring and then the buzz, the way it came every morning now." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "47.", time: 'Wed 5:15 AM' }
    ] },
    { t: 'choice', id: 's4e5m4_sully', style: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', time: 'Wed 5:15 AM', prompt: "*47.*", options: [
      { tag: 'The number', text: "“47.”", sms: "47.",
        fx: { flag: { s4e5Sully: 'same' }, log: "Wed Mar 31, 5:15 AM. Sully sent 47. I sent it back." },
        blocks: [
          { t: 'p', text: "He sent it back the way it had come. The bedspring went again on the other side of the cinderblock, a man lying back down, and that was the morning." }
        ] },
      { tag: 'Still proud', text: "“47. Still proud.”", sms: "47. Still proud.",
        fx: { flag: { s4e5Sully: 'proud' }, log: "Wed Mar 31, 5:15 AM. Sully sent 47. I sent it back and said I was still proud of him." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "still weird.", time: 'Wed 5:16 AM' }
          ] },
          { t: 'p', text: "Through the wall, one short laugh in the dark. Sully remembered what he had told him on Sunday, and was telling him again, on purpose, which was a different thing." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Jordan Avenue · 5:12 PM" },
    { t: 'p', text: "Twelve hours later he was walking up Jordan from the Kelley building with his bag on one shoulder and the sun still high enough to be in his eyes, toward the house and the Wednesday dinner and Kelsey at a quarter to six, and he smelled the grill before he saw it." },
    { t: 'p', text: "Zeta Chi was quiet. It had been quiet since the Dean’s office had sent its letter, all of spring, a house on its best behavior the way a big dog is on its best behavior in a vet’s waiting room, every muscle in it. No music on the porch. No banner off the balcony. The Greek letters over the door had been washed. On the side lawn, between the house and the hedge, one Weber kettle was going, alone, a thin blue smoke standing straight up off it into the still air like a pencil line." },
    { t: 'p', text: "Reid was at the grill." },
    { t: 'p', text: "Hunter-green quarter-zip, sleeves pushed to the elbow, a spatula in one hand and a paper plate in the other. Pauly sat on the porch steps behind him in his backward visor, eating something out of a bun and contributing nothing. Reid lifted a lid, looked at what was under it with real concern, put it back. Then he looked up and saw who was coming up the sidewalk, and his whole face went up, all at once, like a man spotting his ride at an airport." },
    { t: 'p', text: "“*Kincaid!*”" },
    { t: 'p', text: "He came to the hedge. He did not come around it; there was a rule now about the hedge, maybe, or it was just how the lawn was. He leaned over it with the spatula, grinning, and pointed it at Wes like a man pointing to a scoreboard." },
    { t: 'p', text: "“Told you she’d come around.”" },
    { t: 'choice', id: 's4e5m7_reid', style: 'dialogue', prompt: "*“Told you she’d come around.”*", options: [
      { tag: 'He did', text: "“You did.”",
        fx: { flag: { s4e5Reid: 'youdid' }, log: "Wed Mar 31, 5:12 PM. Reid said he told me she'd come around. I said he did." },
        blocks: [
          { t: 'p', text: "“You did.”" },
          { t: 'p', text: "“I *did,*” Reid said, delighted, as if Wes had handed him a small trophy, and he took it the way he took all of them, as if there were a shelf somewhere he kept them on." }
        ] },
      { tag: 'Sure did', text: "“Sure did.”",
        fx: { flag: { s4e5Reid: 'suredid' }, log: "Wed Mar 31, 5:12 PM. Reid said he told me she'd come around. I said he sure did." },
        blocks: [
          { t: 'p', text: "“Sure did.”" },
          { t: 'p', text: "“That’s my—” Reid stopped. He heard himself about to say it again, the same thing he had said on Sunday, and he laughed at himself instead, out loud, the spatula against his chest. He looked pleased to have caught himself. It was a kind of being right, too." }
        ] },
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { s4e5Reid: 'laugh' }, log: "Wed Mar 31, 5:12 PM. Reid said he told me she'd come around. I laughed." },
        blocks: [
          { t: 'p', text: "Wes laughed. It was not hard to; Reid made it easy, he always had. And Reid laughed with him, across the hedge, easily, the two of them laughing at the same thing on a warm afternoon, and Pauly on the steps looked up from his bun to see what was funny and did not find out." }
        ] }
    ] },
    { t: 'p', text: "Reid turned back to the Weber and lifted the lid. He took a burger off the grate with the spatula, built it on the plate in three moves, bun and burger and bun, a slice of cheese gone soft at the corners, and held the plate out across the hedge." },
    { t: 'p', text: "“Last day,” he said. “I said March.”" },
    { t: 'p', text: "Wes took the plate. Reid clapped him on the shoulder over the hedge, the same clap as Sunday, a good one, a hand that had never once in its life been worried about anything, and went back to his grill." },
    { t: 'p', text: "To Reid it was simple. There had been a photograph and a sweatshirt and a girl with the wrong idea, and Care had explained, and the girl had come around, and here was the proof of it walking up Jordan on a Wednesday: nothing had been there to see. Reid had been right about all of it, and being right had cost him one burger." },
    { t: 'p', text: "Wes knew what he knew. He knew about a balcony in Florida, and a phone, and a stair at Read, and Monday afternoon on a floor in Teter, and a sentence. He stood on the sidewalk with the plate and knew all of it, and Reid knew none of it, and was turning the burgers a quarter turn each, carefully, whistling." },
    { t: 'p', text: "The burger was good. That was the worst of it, a little. He ate half of it standing at the curb, and then he carried the plate across Jordan with the other half on it, through the traffic, to his own front steps." }
  ],
  next: 'oven_mitts'
});
