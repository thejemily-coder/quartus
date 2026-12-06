// S3E03 dani_tuesday2 — TIER-1. S3 caps: romance 30, others 20. No dani stat on any road (dani.anger was set to 0 at cold_open).
// Flags: toothBox ('box'|'rate'), read on the dock Thursday. He does not tell her. Nothing of Jan 8 is quoted; no "sorry".
// Canon reconciliation: the tooth is SOPHIA's (S3E02 shipped: "It's comin' Wednesday. In a Band-Aid box."), in the mail;
// the Thursday "thing" is Ray Sr.'s interview (S3E02 shipped; bible §13 S3.E2-18). Pike is never seen; the bank is not named.
PART('dani_tuesday2', {
  title: "An Ordinary Tuesday",
  location: "Briscoe Quad · the front desk",
  time: 'Tue Jan 19, 2010 · 6:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came in the front. It was Tuesday, and Tuesday had a desk in it, and the desk was the one thing he had been given. Not the fifth floor. Not the dock. A counter with a flap in it, four to eight, and her on the far side of it. He crossed the lobby like a resident with business there, with a purple marker in his coat pocket that was not his." },
    { t: 'p', text: "The first week of a term had come in by truck. There were boxes on the floor behind the counter, stacked to the height of the stool, every one of them a textbook somebody had ordered at three in the morning for less than the bookstore wanted. Dani was doing the slips two-handed. The right hand wrote a name and a room on the pink pad. The left hand tore it off, slapped it on the box and reached for the next before the right had finished the room number. She did not look up for that. She looked up for him." },
    { t: 'p', text: "“Carmel.”" },
    { t: 'p', text: "“Dani.”" },
    { t: 'p', text: "The terms held. They had held for a week and a half, and he still came across the lobby half braced for them not to, and every Tuesday they held, and he had to find somewhere to put the bracing." },
    { t: 'p', text: "“So how’s your break goin’?” She tore off a slip. “Still. Like a regular person.”" },
    { t: 'p', text: "“It ended.”" },
    { t: 'p', text: "“Must be nice.” She slapped it on a box. “Mine never started.”" },
    { t: 'p', text: "He stood on the lobby side of the flap, where a resident stood. There was a stapler at his end of the counter, the heavy kind that could go through a phone book, and under it a sheet of legal paper. Mr. Pike again. He knew the hand. Across the top, in red, boxed, was a question he had asked a stool on Monday, word for word. Under the box there was more of her, in block capitals, three questions of her own with numbers in front of them. He was reading them upside down before he knew he was doing it." },
    { t: 'p', text: "She reached across without hurry, slid the sheet out from under the stapler, turned it face down, and put the stapler back on top of it." },
    { t: 'p', text: "“That’s work product.”" },
    { t: 'p', text: "“I only got the numbers.”" },
    { t: 'p', text: "“You got the numbers, you got plenty. Opposin’ counsel don’t get my three till he earns ’em.” She went back to the pad. “You was a good jerk Monday. Don’t get a big head. It’s one question.”" },
    { t: 'p', text: "A boy came down for a box and stood at the counter holding his ID up like a boarding pass. She found his box without looking for it, and he signed, and she put *D.C.* at the end of the row and the time off the slow clock. When he had gone she blew her bangs off her forehead and stacked the next four slips in a fan, so they would be ready." },
    { t: 'p', text: "“Sophia’s tooth is in a truck,” she said. “Somewhere between Merrillville and here. My ma mailed it Saturday. Sophia made her pay for the tracking.”" },
    { t: 'p', text: "“For a tooth.”" },
    { t: 'p', text: "“For *her* tooth. You don’t send your own tooth without a number on it. You ain’t an animal.” She tore a slip. “So it’s comin’ tomorrow. I’m gonna sign for it at my own desk. I already wrote the slip.” She held it up. *D. CASTELLANO — small — from S. CASTELLANO — it’s a tooth.* “I like to be ready.”" },
    { t: 'choice', id: 'e3m5_tooth', style: 'dialogue', prompt: "*The slip is written. The tooth is in Indiana somewhere.*", options: [
      { tag: 'Plain', text: "“What’s it go in?”",
        fx: { flag: { toothBox: 'box' } },
        blocks: [
          { t: 'p', text: "“What’s it go in?”" },
          { t: 'p', text: "“Band-Aid box. I told you that.” She pointed the pen at him. “The metal kind. With the hinge. Not the cardboard, the cardboard’s for people with money. My ma’s had the same one since the eighties. Every tooth in our house went in that box, and then it come out and went back in the cabinet with the Band-Aids.”" },
          { t: 'p', text: "“Not under a pillow.”" },
          { t: 'p', text: "“We don’t do pillows. Pillows lose things.” She said it the way her grandmother would have said it, with the whole family history of a lost tooth behind it. “You put it in a box, the box shuts, the box don’t move. That’s chain of custody.”" }
        ] },
      { tag: 'Joke', text: "“How much does a tooth get now?”",
        fx: { flag: { toothBox: 'rate' } },
        blocks: [
          { t: 'p', text: "“How much does a tooth get now?”" },
          { t: 'p', text: "“Fifty cents and a talkin’-to about flossin’. Same as nineteen ninety-eight.”" },
          { t: 'p', text: "“That’s not keeping up with inflation.”" },
          { t: 'p', text: "“Inflation can come to my house and explain itself to my ma.” She was smiling at the pad. “Front tooth, though. Front tooth, she might get a dollar. She’s workin’ that angle. She already told Gina it’s a *front* one, three times, like a lawyer.”" }
        ] }
    ] },
    { t: 'p', text: "He had it ready then. It was not long. It was a few words, and he had carried them from the steps of Read across Tenth Street and in through the front, and they were in order. He put his hands on the counter." },
    { t: 'p', text: "A girl in a hoodie came up beside him and asked for the vacuum." },
    { t: 'p', text: "Dani got off the stool. The vacuum lived in the office behind the desk, an upright older than either of them, with a dent in the hood and *BRISCOE DESK — RETURN ME* on a strip of masking tape down the handle. She took the girl’s ID and wrote the time in the log and hung the ID on the nail, and the vacuum went off across the lobby on its bad wheel." },
    { t: 'p', text: "She sat back down. She tore off a slip. He had the words still. He waited for the slip to land on its box." },
    { t: 'p', text: "The girl in the hoodie came back across the lobby with the vacuum and no cord. The cord came separately. It always had. Somebody had once walked off with a whole vacuum, cord and all, and since then the cord lived in a different drawer, and Dani got it out of the different drawer and held it up and said, “Bring both back or you don’t get your ID back. That’s not me. That’s policy. It’s also me.”" },
    { t: 'p', text: "The inner doors opened while she was saying it. Kristen came through with a laundry basket on her hip and a bottle of detergent balanced in the basket. She was Dani’s neighbor on five; she had told him once, in the gray of a Thursday morning, that the front was open. She looked at him at the counter. Then she looked past him, at the front doors he had come in by, and at the lobby, and back at him." },
    { t: 'p', text: "She said nothing. Kristen had never once in his acquaintance passed up a thing to say. She hitched the basket and went on toward the laundry room." },
    { t: 'p', text: "Dani watched her go. Then she wrote *VAC — 6:41 — 4W* in the log, and capped the pen, and looked at him over it." },
    { t: 'p', text: "“You all right? You got a face on like you swallowed a quarter.”" },
    { t: 'p', text: "“I’m all right.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "It was not agreement. It was her filing it. She had a drawer for things people said that she did not believe yet, and she did not open it in front of them. She let it be Tuesday. She let him have it." },
    { t: 'p', text: "A boy wanted a box. A girl wanted to know if the laundry room took quarters or the card. It took the card, and the card did not work, and Dani knew which machine did not want it and which one would take it if you swiped slow. It was ten to seven. The lobby was full of the first week of a term, people in pajama pants carrying textbooks still in the plastic. He stood at his end of the counter. She worked." },
    { t: 'p', text: "At five to seven she squared the fan of slips to the edge of the counter and looked at the slow clock and then at him." },
    { t: 'p', text: "“I got a hundred and twelve of these and a witness to be. Go do your accountin’.”" },
    { t: 'p', text: "“I’m going.”" },
    { t: 'p', text: "“Thursday I’m openin’. Six-thirty.” She tore a slip. “Don’t let me catch you bein’ early.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“I know you won’t. You ain’t been early since August.”" },
    { t: 'p', text: "He went up the front stairs. On the landing between two and three he stopped, with the marker in his pocket and the words still in order behind his teeth, and let them go back where he kept them." },
    { t: 'p', text: "It was not a thing to set down on a counter between a vacuum and its cord, with a boy behind him holding his ID up and a girl waiting to find out about quarters. She was owed better than to hear it in the gaps of a shift, between slips, at her own desk, where she could not get up and leave it if she wanted to. He would find her a better place than that. That was a good reason, and it was the true one." },
    { t: 'set', fx: { log: "Tuesday at the desk. Not told." } }
  ],
  next: 'tuesday_stair'
});
