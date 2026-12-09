// S4E07 ten_am — "Leave With a Date" — the houses (Group C). Sat Apr 10, 2010, 8:20 – 10:25 AM. Fourwinds, the room; the lobby and
// the curb; the 10 AM bus; Third Street. Waking: full sun on the lake; "*Hi.*" (hers, the morning one, s4e02, knowingly); she is
// hungry; NO "I love you" here (it is this afternoon's). No toothbrush, no clothes (fourwinds: the key was a surprise): the marina
// store. Sully's 5:15 *57.* returned. Lincoln's 9:02 memorandum-text; m7 s4e7m7_lincoln (received | words). The post, read slowly on
// Mobile Safari: headline RECEIVED. + a thirteen-word body (filed 4:52; she had said four fifty-eight). He notices the six minutes;
// does not text her; the desk has not said it is open. HOLD untouched. fifthReceived:true. The 10 AM bus: Tori, "If you came with a
// date, leave with *a* date!" Kelsey asleep on his shoulder; the yellow dress across his knees. Plain image; no comment.
// DEVIATION (continuity with the fourwinds draft, where Bree goes home on Friday's coach): Bree's "Morning, Wes." is on the A-D-Tau
// porch at 10:25, sunglasses and to-go cup, not on the bus. Then "Wear a *shirt.*" / "I own shirts." / "Wear the *ironed* one."
// Lincoln does not know the editor or the breakfast. Kelsey's interior is never written.
PART('ten_am', {
  title: "Leave With a Date",
  location: "Fourwinds · the room, the lobby, the curb",
  time: 'Sat Apr 10, 2010 · 8:20 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The sun had come up over the far hills a little after seven and found the gap in the curtain by eight, and by twenty past it was lying full across the bed in a bar as wide as a door, with the lake behind it so bright it had no color at all." },
    { t: 'p', text: "She was awake before he was. He knew because when he opened his eyes she was already looking at him, from four inches off, on her side, with her cheek on the back of her own hand and last night’s hair standing up on one side like a wave that had decided against it." },
    { t: 'p', text: "“*Hi,*” Kelsey said." },
    { t: 'p', text: "It was the morning one. She had said it once before like that, in a condo in Florida with the blinds striping the both of them, and she said it now knowing it, and watched him know it, and was pleased." },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“I’m *starving,*” she told him. “I’m always starving after a win. You know this about me. Also I have nothing. I have a dress and a lipstick and a condom wrapper and one shoe, I don’t know where the other shoe *went,* bud, I had two shoes at midnight.”" },
    { t: 'p', text: "The other shoe was in the bathroom sink. Neither of them could account for it. She held it up to the light from the window and scored it a three for effort and a nine for location." },
    { t: 'p', text: "At ten to nine she went down to the marina store off the lobby in his suit jacket over the yellow dress, barefoot, with a twenty of his in the pocket, and he lay in the bar of sun and took his phone out of the jacket first, so she would not carry it off." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "57.", time: 'Sat 5:15 AM' },
      { from: 'wes', text: "57.", time: 'Sat 8:52 AM' }
    ] },
    { t: 'p', text: "Three and a half hours late. Sully would see the timestamp and say nothing about it, which was its own kind of saying something." },
    { t: 'card', kind: 'time', text: "9:02 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'lincoln', text: "Counsel. For the record: the Fifth Paper posted at 5:14 PM yesterday. Thirteen words. It has resumed a schedule. I have updated the publications list.", time: 'Sat 9:02 AM' }
    ] },
    { t: 'p', text: "Lincoln texted the way other people filed. There was a salutation and a finding and, somewhere in the green ledger next door to Wes’s room, a line that had been drawn with a ruler." },
    { t: 'choice', id: 's4e7m7_lincoln', style: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', time: 'Sat 9:03 AM', prompt: "*Thirteen words.*", options: [
      { tag: 'Acknowledge', text: "“Received.”", sms: "Received.",
        fx: { flag: { s4e7Lincoln: 'received' }, log: "Sat Apr 10. Lincoln reported the Fifth Paper had posted. I wrote back: received." },
        blocks: [
          { t: 'p', text: "Nothing came back. Lincoln did not answer an acknowledgment. In his system it closed the item." }
        ] },
      { tag: 'Ask', text: "“How many words.”", sms: "How many words.",
        fx: { flag: { s4e7Lincoln: 'words' }, log: "Sat Apr 10. Lincoln reported the Fifth Paper had posted. I asked how many words. He had already said." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'lincoln', text: "Thirteen. I have said so. Read the whole message, Counsel.", time: 'Sat 9:03 AM' }
          ] },
          { t: 'p', text: "He had. He had read it the way you read a text at nine in the morning in a bar of sun, which is to say the first line and the shape of the rest. He went back and read the whole message." }
        ] }
    ] },
    { t: 'p', text: "He opened the browser. On a hotel’s one bar the page came down a stripe at a time, the gray masthead, the date, and then a white space that thought about it for a while." },
    { t: 'p', text: "***RECEIVED.***" },
    { t: 'p', text: "*The Dean’s office confirmed receipt of the response at 4:52 p.m. Nothing else.*" },
    { t: 'if', cond: "f.s4e7Lincoln === 'received'", then: [
      { t: 'p', text: "He had sent Lincoln the same word a minute ago without knowing it was the headline. He looked at the two of them, his and hers, one on each screen." }
    ] },
    { t: 'p', text: "That was the whole post. He counted it anyway, with his thumb, under the headline. Thirteen. Lincoln was never wrong about a count." },
    { t: 'p', text: "*Four fifty-two.* Yesterday morning, across a diner table, salting an egg, she had said four fifty-eight. It is that sort of house. They had beaten her by six minutes; somebody in a tie had walked a folder across campus faster than she had allowed for, and she had put the true time up on the page anyway, to the minute, under a word that meant only that it had arrived." },
    { t: 'p', text: "He thought of texting her the six minutes. It would have been a good text. It would have made her say *The desk stands corrected* in that voice, and he could hear the voice." },
    { t: 'p', text: "He did not send it. The desk had closed itself for this, on purpose, and it had not said it was open. He put the phone face down on the nightstand." },
    { t: 'set', fx: { flag: { fifthReceived: true } } },
    { t: 'p', text: "The door banged. Kelsey came back in a gray T-shirt with a largemouth bass on it, leaping, and the words LAKE MONROE under the fish in an arch, and a pair of gray sweatpants with the cuffs rolled three times, and a toothbrush in a box held up over her head like a trophy. She had his jacket over her arm. She had a muffin in her mouth." },
    { t: 'p', text: "She took the muffin out. “The bass,” she said, “is a *ten.* I’m not even kidding. Look at his *face.* He’s so committed.”" },
    { t: 'card', kind: 'location', text: "Fourwinds · the front drive · 10:00 AM" },
    { t: 'p', text: "Tori was at the door of the bus with the clipboard over her head. She had slept, or had done something that left her face clean and her eyes small, and her voice had come back about halfway. She counted them on by touching the air over each one with her pencil." },
    { t: 'p', text: "“Taus! If you came with a date,” Tori said, “leave with *a* date!” Then, to the clipboard, lower, pleased with herself: “I’ve been waiting since *January* to do that one.”" },
    { t: 'p', text: "She touched the air over Kelsey’s head, and over his, and wrote nothing, because she had already written them down." },
    { t: 'p', text: "The front desk had found a long dry cleaner’s bag for the dress. Kelsey had put it in herself, strap by strap, and knotted the bottom, and given it to him to carry. On the bus she sat by the window and was asleep before they were out of the trees, with her head on his shoulder and her hair in his collar. He held the yellow dress in its bag across his knees all the way to town so that it would not crease." },
    { t: 'card', kind: 'location', text: "Third Street · 10:25 AM" },
    { t: 'p', text: "Bree was on the porch steps of the house in sunglasses with a to-go cup in both hands, the way she held a cup when she had been up since five for a bakery shift and was not going to talk about it. She watched the bus empty. She watched Kelsey come down the steps in a fish, and lifted the cup an inch." },
    { t: 'p', text: "“Morning, Wes,” Bree said." },
    { t: 'p', text: "“Morning, Bree.”" },
    { t: 'p', text: "Kelsey took the dress off his arm and stood on the walk in her sweatpants, with the bag hooked over one finger and her shoulder, and poked him in the chest with the other hand." },
    { t: 'p', text: "“Mom and Mamaw are here at one. Wear a *shirt.*”" },
    { t: 'p', text: "“I own shirts.”" },
    { t: 'p', text: "“Wear the *ironed* one.”" }
  ],
  next: 'moms_weekend'
});
