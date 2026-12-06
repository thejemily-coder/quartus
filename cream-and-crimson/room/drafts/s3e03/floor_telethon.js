// S3E03 floor_telethon — "Thirty-one strokes". Floor/house group (Opus). No meter moves. Flag: haitiBoard ('own'|'trevor').
// The telethon is never titled; no performer, host or network named; the late-night goodbye is paraphrased, nothing quoted.
// The board is strokes, never a dollar total (31 at the start, per S3E02's floor_holiday). Sully: twenty-five. Hannah: 11.
// Trevor is the overnight desk clerk (grad student); he watches upstairs before his shift because the desk set is a little black-and-white.
// No weather. Lincoln's look is about last night (Wells and the call); nothing is said.
PART('floor_telethon', {
  title: "Thirty-One Strokes",
  location: "Briscoe Quad · 4 North, the lounge",
  time: 'Fri Jan 22, 2010 · 8:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-five.", time: 'Fri 5:15 AM' },
      { from: 'wes', text: "twenty-five.", time: 'Fri 5:15 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "11", time: 'Fri 5:16 AM' },
      { from: 'hannah', text: "11. tomorrow, lobby, 10. bring the thing.", time: 'Fri 7:02 AM' }
    ] },
    { t: 'p', text: "At eight o’clock Trevor tried every channel the lounge set had, and nearly every channel had the same thing on it, and after the sixth he stopped trying and put the remote down on the arm of the couch as though he had been beaten at something fair." },
    { t: 'p', text: "Trevor was not 4 North. Trevor was the overnight desk, a graduate student with a thermos and a crossword, and his shift began at midnight. But the television under the front desk was black-and-white and the size of a sandwich, and he had come up at a quarter to eight with the thermos under his arm and stood in the lounge door until somebody told him to sit, and Sully had told him." },
    { t: 'p', text: "So the floor watched it, all of it, the way a floor watches anything. It talked through the songs. Somebody had an opinion about every singer and the opinion was usually that they had been better in 2004. But when the camera went to the long tables of telephones, to the famous people sitting in rows with headsets on, writing things down for strangers, the lounge went quiet without anybody asking it to. Then a song started and it was a lounge again." },
    { t: 'p', text: "The whiteboard was still Lincoln’s. The number across the top in his capitals, the column under it headed **4 NORTH**, and beside the column, since the week before, a coffee can on the ledge with a slot cut in the lid and a rule in Lincoln’s hand taped to it: **$2 IN THE CAN = 1 STROKE. SHOW ME THE BILL.** For people whose parents read the phone bill, Lincoln had explained, and for people who had already given once by text and wanted to again without telling anybody in Carmel." },
    { t: 'p', text: "Thirty-one strokes. Gates of five, every one vertical, in Lincoln’s hand. Teo’s green bracket underneath had one more line filled in since Monday. It said INDIANAPOLIS twice now, in the same handwriting, with no question mark on either." },
    { t: 'p', text: "Wes had two dollars in his wallet and Trevor, he knew, had none. Trevor had said so at the door, of his own accord, as a man reports the weather where he lives. *I’m short till the first.* He had said it to the can, not to anybody." },
    { t: 'choice', id: 'e3m10_board', style: 'action', prompt: "*Two dollars. One stroke. The marker is on the ledge.*", options: [
      { tag: 'Give', text: "Put two in the can and add your own stroke.",
        fx: { flag: { haitiBoard: 'own' }, log: "A can, a board, a goodbye on television." },
        blocks: [
          { t: 'p', text: "He folded the two ones lengthwise, the way Juice had folded his in the shoebox the week before, and fed them through the slot. Lincoln looked up from the arm of the couch and said, “Show me,” and Wes showed him the empty wallet, which Lincoln accepted as a receipt." },
          { t: 'p', text: "He took the marker and made the thirty-second stroke, short and upright, under the thirty-first. It went in the right place and it was straight. Lincoln watched it all the way down and nodded once, at the stroke and not at him." }
        ] },
      { tag: 'Cover', text: "Put two in for Trevor and add his stroke.",
        fx: { flag: { haitiBoard: 'trevor' }, log: "A can, a board, a goodbye on television." },
        blocks: [
          { t: 'p', text: "He fed the two ones through the slot and held the marker out across the couch, cap first." },
          { t: 'p', text: "Trevor looked at the marker for a while. He was a man who had been called CLERCK on this same board in his own handwriting and had not lived it down. Then he got up and took it and made the stroke himself, in capitals somehow, a stroke that leaned like a sign in a wind, and stood back." },
          { t: 'p', text: "“I’ll get you,” Trevor said." },
          { t: 'p', text: "“You won’t.”" },
          { t: 'p', text: "“I’ll *mean* to.” He gave the marker back. “That’s worth something. That’s worth at least a dollar.”" }
        ] }
    ] },
    { t: 'p', text: "Around nine Isaiah came through from the hall in a warm-up jacket with his bag on his shoulder, back from wherever the team had put him that day. He stopped in front of the board and read it the way he read a box score, from the bottom. He took a ten out of his pocket, folded it once, and fed it through the slot. Then he uncapped the marker and made one stroke, and capped it." },
    { t: 'p', text: "“That’s five strokes,” Teo said, from the vending machine, with the clipboard." },
    { t: 'p', text: "“It’s one.” Isaiah put the marker back on the ledge, square to the edge. “I only did it once.”" },
    { t: 'p', text: "He went on down the hall. Teo stood a moment with his pen above the sheet, looking at the column, at a stroke worth five sitting in a row of strokes worth one, and then, because there was no column for it, he wrote it in the margin." },
    { t: 'p', text: "Lincoln was on the arm of the couch with his feet on the cushion, which he permitted himself on Fridays. At some point in the second hour he looked across the lounge at Wes. It was one look. It asked about last night: about a table, and a coffee that had taken him fifteen minutes to buy, and a stair afterward where he had asked two questions and been answered twice. Wes gave him one back. It answered. Lincoln returned to the screen. That was the conversation, and as far as Lincoln was concerned it was in the minutes." },
    { t: 'p', text: "The telethon ended at ten with everybody on the stage at once. Tanner put Halo on. Sully fell asleep on the ottoman sitting up, as he did now, as though sleep were a thing that was done to him from behind. Teo took the can of Vernors out of his hand without waking him." },
    { t: 'card', kind: 'time', text: "11:35 PM" },
    { t: 'p', text: "Somebody wanted the score of something and changed the channel, and missed, and found the other thing instead." },
    { t: 'p', text: "A tall man with red hair was at a desk, saying goodbye to it. He had had it seven months. He was thanking people. He was funny about it, and then for a minute he was not trying to be funny at all, and he asked the people watching, as a sort of last instruction, not to be cynical; to keep at things and be decent to people, and see what came of it. Then he was funny again, quickly, as if he had been caught at something." },
    { t: 'p', text: "Nobody changed it back." },
    { t: 'p', text: "“That’s sad,” Tanner said, with the controller in his lap." },
    { t: 'p', text: "“He’s getting forty million dollars,” Sully said, who had woken up for it." },
    { t: 'p', text: "“Both,” Teo said." },
    { t: 'p', text: "They watched the last minute anyway. All of them, without comment. Trevor stood up with his thermos at the end of it, because it was twenty to twelve and the desk was his at midnight, and said “Fellas,” to the room, and went down to it." },
    { t: 'card', kind: 'time', text: "11:45 PM" },
    { t: 'p', text: "Wes took his phone out to the stairs. Nobody had told him she would call. He went anyway." }
  ],
  next: 'name_call'
});
