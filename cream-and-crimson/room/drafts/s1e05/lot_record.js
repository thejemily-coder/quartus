PART('lot_record', {
  title: "On the Record",
  location: "The Briscoe lot · at the Accord",
  time: "Fri Oct 9, 2009 · 11:38 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She was at the car before him." },
    { t: 'p', text: "The Accord was backed in, with its nose to the lane. She stood at the trunk. He stopped two rows off, because something was wrong with the picture, and it took him a moment to find it." },
    { t: 'p', text: "She had nothing in her hands." },
    { t: 'p', text: "He wanted, with a clarity that embarrassed him, to give her something to hold. There was nothing on him that qualified." },
    { t: 'p', text: "He had known her since August. He had not once seen her without a newspaper, and most days she carried five. Today there were two hands, and both were empty, and she had not found anywhere to put them. They hung at the ends of a camel coat." },
    { t: 'p', text: "The coat was buttoned to the collar. Her hair was done. The pearls were on. She had lipstick on at twenty to noon, in a parking lot. She was finished, and then a degree past it, as she had been on a porch on Sunday night. He knew that look for a siren now. He did not know what it was a siren for." },
    { t: 'p', text: "He walked up. She looked at the jeans. Her eyes went to them and stayed for a full second, and then they came up." },
    { t: 'p', text: "“You haven’t changed.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Has anyone told you to?”" },
    { t: 'p', text: "“Three people.”" },
    { t: 'p', text: "“Then I won’t.”" },
    { t: 'p', text: "She was at the left taillight. He stopped at the right. There was the width of a license plate between them, and a little over. It was eighteen inches. He noticed that it was the rail." },
    { t: 'if', cond: "f.sixAM === 'caroline'", then: [
      { t: 'p', text: "“You called me.”" },
      { t: 'p', text: "“I did.”" },
      { t: 'p', text: "“You don’t—”" },
      { t: 'p', text: "“I know what I don’t.”" },
      { t: 'p', text: "She nodded, once. That was all there was of it. He found that it was a good deal." }
    ], else: [
      { t: 'p', text: "“Statement,” she said, to the lot. “At ten to six this morning a telephone on this desk did not ring. The desk has filed that. The desk isn’t asking whose did.”" },
      { t: 'if', cond: "f.sixAM === 'hannah'", then: [
        { t: 'p', text: "He was not required to answer a statement. He told her anyway. “Hannah Reyes. She’s the reason I knew what to do with his head.”" },
        { t: 'p', text: "“Reyes.” She said it slowly, like a word she had seen in print and never heard. “…The flu clinics. *Hm.*”" },
        { t: 'p', text: "She had put two things together somewhere behind her face. He watched it happen." }
      ], else: [
        { t: 'if', cond: "f.sixAM === 'jim'", then: [
          { t: 'p', text: "He received it. He had talked to a surgeon in Carmel for fourteen minutes, and it was his to keep. She gave him three seconds in which to hand it over, and did not seem to hold the three seconds against him." }
        ], else: [
          { t: 'p', text: "“Nobody’s did,” he said." },
          { t: 'p', text: "Her head came around. She looked at him for as long as she had looked at the jeans. Then she looked at the lot again." },
          { t: 'p', text: "“The desk has filed that as well.”" }
        ] }
      ] }
    ] },
    { t: 'p', text: "A car door shut, three rows over. Neither of them turned." },
    { t: 'p', text: "He had it all in him, in order, and it was noon. He did not know how to say a true thing to her in daylight. There had only ever been one door for those. He went to it." },
    { t: 'p', text: "“Off the record—”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "It was not sharp." },
    { t: 'p', text: "“Not today, Kincaid. I’m suspending it. I don’t want one true thing from you that I can’t use. I want this on the record. All of it, with the clock on. You can say no to that. You can’t say it off.”" },
    { t: 'p', text: "She had made that game up on a fire escape in August, in under a minute, and they had played it after dark ever since. He had never thought of it as hers to shut. She had shut it standing up, in a coat, without raising her voice." },
    { t: 'p', text: "Then the notebook came out of the coat. It was not the spiral pad. It was the black one with the elastic, the one he had only ever seen shut: in a bag, under a hand, on a table at Wells with a textbook on top of it. She opened it in front of him. She found a clean page, and uncapped a pencil, and looked at his wrist." },
    { t: 'p', text: "“What do you have?”" },
    { t: 'p', text: "He read it off the watch. “Eleven forty-two.”" },
    { t: 'p', text: "She wrote it at the top. There was a clock on the BlackBerry in her pocket. She had taken the time from his wrist." },
    { t: 'p', text: "“In order,” she said. “What you saw. Then what you were told. I’ll stop you when I need to.”" },
    { t: 'if', cond: "f.sixAM === 'caroline'", then: [
      { t: 'p', text: "He told it again, in order: the stairs, the landing, six breaths to the minute, the call, the palm. She had heard all of it at six. She took it down as if she had not. She stopped him twice for a time, and once for a spelling." },
      { t: 'p', text: "“Tuesday,” she said. “The laundry room. Again, please. As he said it.”" },
      { t: 'p', text: "“He said Thursday they had Library hours. Up to the Library, nine sharp. He said he’d been in every room of that house and there wasn’t one book.”" },
      { t: 'p', text: "He was watching for it this time. The pencil stopped on the same word. Everything else about her that moved stopped with it: the hand, the breath in the coat, a strand of hair the wind had been working on. It was for less long than it had been on the phone. She had had six hours with it." },
      { t: 'p', text: "“*Up to.* You’re still certain of the preposition.”" }
    ], else: [
      { t: 'p', text: "He told it in order, and it came out the way it had come out every time that day; it had stopped changing. The number on the palm. She stopped him twice for a time, and once for a spelling. *R-e-n-n-e-r.*" },
      { t: 'p', text: "Then he was done, and the rest of it came out sideways, because it had nowhere else to go." },
      { t: 'p', text: "“He was funny. I met him Tuesday, in the laundry room. He was folding some stranger’s clothes so they couldn’t be mad he took the dryer. He said Thursday they were sending him up to the Library. In a house that doesn’t own a book.”" },
      { t: 'p', text: "Her pencil stopped." },
      { t: 'p', text: "Everything else about her that moved stopped with it: the hand, the breath in the coat, a strand of hair the wind had been working on. He counted four seconds on his wrist without meaning to." },
      { t: 'p', text: "“*Up to,*” she said. Her voice was exact, and a little too slow. “Not *in.* You’re certain of the preposition.”" }
    ] },
    { t: 'p', text: "“He did air quotes. With a sock.”" },
    { t: 'p', text: "She wrote. It was the smallest he had ever seen her write. He could not have read it from eighteen inches, and he had been reading that hand for six weeks." },
    { t: 'set', fx: { flag: { carolineHeardLibrary: true } } },
    { t: 'p', text: "Then she asked him eleven questions. He counted those too." },
    { t: 'p', text: "“The time you found him. How do you know it?”" },
    { t: 'p', text: "“Twenty past five. I had two fingers under his jaw and I was looking at the second hand.”" },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "“And where were you at five-fourteen, when your roommate found him?”" },
      { t: 'p', text: "“The fifth floor.”" },
      { t: 'p', text: "She wrote *5th fl.* She did not look up from it. It was the only answer of his all morning that she took down without a second question." }
    ] },
    { t: 'p', text: "“Who told you which house he was pledging?”" },
    { t: 'p', text: "“He did.”" },
    { t: 'p', text: "“Who told you he left a study table sober at half past eleven?”" },
    { t: 'p', text: "“A status on a chapter’s page. And a guy on my floor, in the same words.”" },
    { t: 'p', text: "“Then you didn’t see it. Other column.” She had ruled the page in two. He watched *SAW* fill up on the left, in pencil, and *WAS TOLD* on the right. The left was longer. “The sweatshirt under his head. His?”" },
    { t: 'p', text: "“I don’t know. It was inside out. It was folded.”" },
    { t: 'p', text: "“Who folds a sweatshirt under their own head on a stairwell floor, Kincaid?”" },
    { t: 'p', text: "“Nobody.”" },
    { t: 'p', text: "“That’s a guess. I’m not writing it.” She did not write it. She looked at where it would have gone. “Where is it now?”" },
    { t: 'p', text: "“Upstairs. On my desk.”" },
    { t: 'p', text: "“Has anyone asked you for it?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "The pencil made a mark that was not a word." },
    { t: 'p', text: "Every question had Thursday in it, or Friday. What time. Who said so. Whether the blood was wet. She did not once tell him what any of it was for. He answered eleven times and learned nothing, and he understood that this was what it was like to be on the other side of her." },
    { t: 'p', text: "“His pockets,” she said." },
    { t: 'p', text: "“A student ID. And a bid card. The medic read it out, for the name.” He had seen the card on Tuesday, soft from a back pocket, in green ink. He had shaken the hand that wrote it. “It says, *Tell Julie we’ve got him.*”" },
    { t: 'p', text: "Her cheek went in. It stayed in." },
    { t: 'p', text: "“Julie.”" },
    { t: 'p', text: "“His mother. She’s driving over from Batesville.”" },
    { t: 'p', text: "She wrote the sentence down, with its capital letters. She did not ask whose handwriting it was. It was the one obvious question in the lot, and she was the best asker of questions he had ever met, and she left it lying on the asphalt between them. He did not pick it up. He was no longer sure which of the rules were standing." },
    { t: 'if', cond: "f.owen === 'room'", then: [
      { t: 'p', text: "“There was a second thing in the pocket.” He took it out of his own. It was the top of a dryer-sheet box, in his capitals: *KINCAID, 4 North. If anything.* He laid it on the lid of the trunk. She read it where it lay, with her hands in the coat." },
      { t: 'p', text: "“Tuesday,” he said. “I was upstairs the whole night.”" },
      { t: 'p', text: "“That’s not a fact. That’s a verdict.” She did not copy the cardboard into the notebook. “I’m leaving this out. It isn’t the paper’s. Put it away.”" }
    ] },
    { t: 'p', text: "She went back up the page with the point of the pencil, line by line, and came to the bottom." },
    { t: 'p', text: "“That’s what I have. Now choose. On the record, all of it. You can say no.”" },
    { t: 'choice', id: 'e5c9_record', style: 'dialogue', prompt: "“On the record. All of it. You can say no.”", options: [
      { tag: 'On', text: "“On.”",
        fx: { stat: { 'caroline.trust': 1, 'case.owen': 1 }, flag: { fri: 'on' }, log: "Friday, the Briscoe lot. She wanted it on the record." },
        blocks: [
          { t: 'p', text: "“On.”" },
          { t: 'p', text: "“Then it’s mine.”" },
          { t: 'if', cond: "f.numbers === 'told'", then: [
            { t: 'p', text: "She had said those words to him on a porch, five nights ago, about a parking lot and a survey. She had liked them then. He had liked hearing her like them. This time neither of them was pleased." }
          ], else: [
            { t: 'p', text: "They were a reporter’s three words, and on another day she would have enjoyed them. This time neither of them was pleased." }
          ] },
          { t: 'p', text: "“I’ll do with it what a paper does,” she said. “I won’t tell you what. You’ll want me to. Don’t ask.”" },
          { t: 'p', text: "“I won’t.”" },
          { t: 'p', text: "“I know. I’m saying it for the notebook.”" }
        ] },
      { tag: 'Owen’s', text: "“What I did is on. What he said to me in a laundry room is his. When he can talk, ask him.”",
        fx: { stat: { 'caroline.trust': 1, 'wes.asks': 1 }, flag: { fri: 'owens' }, log: "Friday, the Briscoe lot. She wanted it on the record." },
        blocks: [
          { t: 'p', text: "“What I did is on. What he said to me in a laundry room is his. When he can talk, ask him.”" },
          { t: 'p', text: "He had said *when.* She let it stand. She gave him a long look, and it was not the one she used on sources." },
          { t: 'p', text: "“That’s the right rule.” Her jaw worked. “It’s extremely inconvenient that it’s the right rule.”" },
          { t: 'p', text: "She drew a bracket around one line of the page. It was the small line. Beside it she wrote a single letter, *O.,* and a period after it." },
          { t: 'p', text: "“I’ve still heard it, Kincaid. I can’t give it back to you. I won’t print it without him.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "She did not ask which." }
        ] },
      { tag: 'Off', text: "“No. Not this. Not yet.”",
        fx: { stat: { 'caroline.trust': -1 }, flag: { fri: 'no' }, log: "Friday, the Briscoe lot. She wanted it on the record." },
        blocks: [
          { t: 'p', text: "“No. Not this. Not yet.”" },
          { t: 'p', text: "“All right.”" },
          { t: 'p', text: "She capped the pencil. She did not tear the page out, and she did not strike it. It stayed in the notebook as it was, with his eleven answers on it, belonging to nobody." },
          { t: 'p', text: "“I can’t un-know it.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“I wasn’t warning you. I was telling you what it’s like.”" }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'p', text: "She closed the notebook and ran the elastic around it. She held it in both hands, at last, as she would have held five newspapers. She was looking at the lot. She was not looking at him. Those were the terms, and they had been hers." },
    { t: 'p', text: "“Statement. I was awake at five-twenty this morning. I’d like you to know I was awake.”" },
    { t: 'if', cond: "f.sixAM === 'caroline'", then: [
      { t: 'p', text: "“I’m saying it twice. The desk doesn’t repeat itself. Note the exception.”" }
    ] },
    { t: 'p', text: "He was not allowed to answer it. A statement was received. He looked at the back window of his own car, and received it." },
    { t: 'p', text: "He knew what five-twenty was. He had read it off his wrist with a boy’s pulse under two fingers. She had put herself at that minute, two miles south, with her eyes open, and she had attached nothing to it: no reason, no room, no *because.* It was the truest thing she had ever given him." },
    { t: 'p', text: "She put the notebook into the coat." },
    { t: 'p', text: "She did not knock on the car. He watched her hand for it; it stayed where it was. She did not say his name, and he kept his knuckles off the roof. It was the first time in a month that they had parted without it. Neither of them remarked on the omission, and both of them heard it." },
    { t: 'p', text: "She got as far as the first row of cars, and turned." },
    { t: 'p', text: "“Change your clothes.”" },
    { t: 'p', text: "“Is that a correction?”" },
    { t: 'p', text: "“It’s a request. I’m trying them out.”" },
    { t: 'p', text: "Nobody smiled. She went south, toward Read. It was eleven steps from the first row to the curb. He counted them. It was the only thing all day that had come out to the usual number." },
    { t: 'p', text: "He stayed by the car another minute, with one hand flat on the lid of the trunk. Then he went back in by the north stairs. He did not go to change." }
  ],
  next: 'tag_thanks'
});
