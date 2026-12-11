// S3E07 item_1157 — "The Nineteenth Dozen" — TIER-1 (Group A, the desk). Sun Feb 14, 11:52 PM - Mon 12:02 AM, the Teter hall.
// THE 11:57 ITEM IS FIXED VERBATIM and is the day's ONLY desk item. No second item on any road; he never answers its middle sentence.
// POST-SHEET ADDITION (Wes's Valentine, retrospective, before the phone): at 6:25 he left "a white wind-up kitchen timer with a dial that
// went to sixty" in a sandwich bag under the Saab's wiper, behind Read. No card, nothing that ties it to him; it comes from Thursday's nap
// ("It has been told that it will not wake itself"). Two sentences at his own valuation, never corrected. He does not know if she found
// it; he does not mention it; her item does not mention it. The same words place it on her desk in tag_rose. New flag: saabTimer:true.
// Minor e7m10_video (reidVideo liked|left; no reason narrated). Major e7c11_item (valItem filed|tomorrow|trophy), three written replies.
// Fixed: cameBack +1 (1 -> 2) BY PLACEMENT ONLY: he is glad, no "but", no line back to the bed. wes.belief does not move here.
// The field report interpolates valPlan (kitchen|lounge) and duetHow (commit|mumble|teo) so it is true on every road.
// No "Wes"; no tell; "more to say" not paid or alluded to; the item is not a complaint about Reid and he does not take it for one.
PART('item_1157', {
  title: "The Nineteenth Dozen",
  location: "Teter Quad, the second-floor hall",
  time: 'Sun Feb 14, 2010 · 11:52 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The hall by the fire extinguisher, at eight minutes to twelve. He had a toothbrush in his mouth and a borrowed T-shirt on that said ALPHA DELTA TAU across the chest, in sky blue. It was too small. The floor was asleep, or was pretending to be, behind twenty doors." },
    { t: 'p', text: "Out the window at the end of the hall it had started to snow. It was fine snow, and it came straight down." },
    { t: 'p', text: "He thought about a windshield. At twenty-five past six, on his way to the Accord, he had gone one minute out of his way, to the lot behind Read. The navy Saab was in its row with both lamps dark. He had lifted the driver’s wiper and left a sandwich bag under it. In the bag was a white wind-up kitchen timer with a dial that went to sixty, fifty cents out of the same thrift-store bin as the trophy. There was no note in the bag, and nothing on it. Anybody finding it would have thought it had dropped out of somebody’s groceries and been put where the owner would see it." },
    { t: 'p', text: "It was a practical item. The desk had been told that it would not wake itself, and a friend could not be in every parking lot." },
    { t: 'p', text: "He did not know whether she had found it. It had been under the wiper in the cold since twenty-five past six." },
    { t: 'set', fx: { flag: { saabTimer: true } } },
    { t: 'p', text: "He took the phone out to look at the time and looked at Facebook instead. Somebody in a blazer had posted a link to it. It took a while to load in that hall. Then there was Reid Halloran at an upright piano on a sidewalk, small and a little blue, with white buckets going up a walk behind him hand to hand. He had the sound turned down to almost nothing, for the doors. What came through was a thread of a voice, and it was in tune. Four hundred views, said the page under it." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'Kelsey Arnett', text: "and 10 of your friends like this video.", time: 'Today at 6:40pm' },
      { kind: 'news', from: 'Kelsey Arnett', text: "commented on a video: “OH MY GOSH. good for her!!”", time: 'Today at 6:40pm' }
    ] },
    { t: 'p', text: "Six-forty. She had been standing in the Teter circle in the dress, waiting for a Honda, and she had spent the wait being glad for somebody." },
    { t: 'choice', id: 'e7m10_video', style: 'action', prompt: "*Eleven people he knows have liked it.*", options: [
      { tag: 'Like', text: "Like the video.",
        fx: { flag: { reidVideo: 'liked' } },
        blocks: [
          { t: 'p', text: "He pressed *Like.* It was a good video of a kind thing, and the man in it could sing. That made twelve." }
        ] },
      { tag: 'Leave', text: "Close it.",
        fx: { flag: { reidVideo: 'left' } },
        blocks: [
          { t: 'p', text: "He closed it, and the piano went back to being a gray square with an arrow on it." }
        ] }
    ] },
    { t: 'p', text: "The phone moved in his hand. Three minutes to twelve. It was the old closing hour." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk received nineteen dozen roses and has distributed eighteen to a house of women who needed them. The nineteenth dozen is in a pitcher. An item, for the source only: roses are what a man sends who has asked someone what to send. The desk is told there was macaroni. The desk would like a full report at the source's convenience and is aware it has no standing to request one.", time: '11:57 PM' }
    ] },
    { t: 'p', text: "He read it once. It had come whole, with all of its periods, in one long gray balloon that ran off the bottom of the screen. He had to move it with his thumb to reach the end, where the desk admitted that it had no standing." },
    { t: 'p', text: "*Source.* He was not the correspondent tonight. A correspondent was asked to file. A source was told things. And there was a sentence in the middle of it that he had heard six hours ago, on a porch, in a Kentucky voice, from a man with a seed in his cheek." },
    { t: 'p', text: "He was glad of it. He stood in a hall with a toothbrush in his mouth and was glad, in the plain way he was glad of mail." },
    { t: 'set', fx: { stat: { cameBack: 1 } } },
    { t: 'choice', id: 'e7c11_item', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: '11:59 PM', prompt: "*It has no standing, and says so. It would like a full report.*", options: [
      { tag: 'File', text: "File the report.",
        sms: "FIELD REPORT. Venue: {{f.valPlan === 'lounge' ? 'a lounge on the fourth floor' : 'a kitchen on Jordan Avenue'}}. Covers: two. Menu: macaroni; macaroni with hot dogs; a pickle, listed as salad. A trophy was presented (bowling, 1988, three dollars). A duet was attempted. {{f.duetHow === 'teo' ? 'The correspondent delegated his half to the staff.' : (f.duetHow === 'mumble' ? 'The correspondent mumbled his half.' : 'The correspondent spoke his half.')}} No color.",
        fx: { flag: { valItem: 'filed' }, log: "Sun Feb 14, 11:59 PM. Filed the macaroni. Three dollars and all." },
        blocks: [
          { t: 'p', text: "He typed it standing, with the toothbrush parked in his cheek. He put it in the form, because the form was what she had asked for, and he put the price in because it was a fact." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Received. The desk has questions about the pickle and will hold them. It finds the report complete and the evening well reported. It notes 'three dollars' and approves of a man who files the price. Good night, Kincaid.", time: '12:01 AM' }
          ] },
          { t: 'p', text: "The pickle would keep. It had kept in a jar this long." }
        ] },
      { tag: 'Hold', text: "“Tomorrow.”",
        sms: "Tomorrow.",
        fx: { flag: { valItem: 'tomorrow' }, log: "Sun Feb 14. Owed the desk a report." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Tomorrow, then. The desk can wait for good copy. Good night, Kincaid.", time: '12:00 AM' }
          ] },
          { t: 'p', text: "It was owed, then. He had put a date on it." }
        ] },
      { tag: 'One line', text: "“There was a trophy.”",
        sms: "There was a trophy.",
        fx: { flag: { valItem: 'trophy' }, log: "Sun Feb 14. Told the desk there was a trophy." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "…The desk requires a great deal more than that and will accept it. Good night, Kincaid.", time: '12:00 AM' }
          ] },
          { t: 'p', text: "Four words. It had cost three dollars, and it was the best lead he had." }
        ] }
    ] },
    { t: 'p', text: "Nothing came after it. There was the one item, and it was closed. He had not answered the sentence in the middle, and she had not asked him to." },
    { t: 'p', text: "He finished his teeth in the bathroom at the end of the hall, and stood a second at the window on the way back, with the snow coming down past the glass. Then he went back in. Kelsey had turned over into the warm place and had most of the quilt. Up on the shelf the bowling man was watching." }
  ],
  next: 'snow_morning'
});
