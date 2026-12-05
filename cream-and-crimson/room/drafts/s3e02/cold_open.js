// S3E02 cold_open — "Tables". S3 caps: romance 30, others 20, wes.want -12..+12.
// wes.temper held at its floor (2); no meter moves. Flags: q9Silence, bowTie (e2m1_bowtie, inline).
// First time inside since December: two sentences, no speech. Nobody says "abeyance" but Tack.
// Strand's line, Colin's "It's usually both." and the 6:10 PM desk texts are verbatim. The photographed names are not transcribed.
// The green card: signed for in Columbus on the seventh; no clerk named. Brick is seen once, with candles, and does not stop.
PART('cold_open', {
  title: "Tables",
  location: "Phi Lambda Nu, North Jordan Avenue · the basement stair, the front room, the porch",
  time: 'Fri Jan 15, 2010 · 4:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 2 }, log: "Tables. First time inside since December." } },
    { t: 'p', text: "The table was eight feet of particleboard on a folding steel frame, and it belonged to God, or at any rate to the Unitarians. Wes had the low end. Teo had the high end, and was going up the basement stair backward with a clipboard pinned under his chin, reading the steps off the backs of his own heels." },
    { t: 'p', text: "“Step,” Teo said, into the clipboard. “Step. Step. That’s the landing. Don’t scuff Tack’s wall.”" },
    { t: 'p', text: "Tack’s wall was the one along the stair. He had painted it himself the spring before last, alone, over a weekend, in a color the can had called Oyster, and no one had touched it since without hearing about it. Wes walked the table leg round it with an inch to spare and the whole of his attention." },
    { t: 'p', text: "Stenciled on the underside of the top, in white, upside down over his knuckles: FELLOWSHIP HALL — PLEASE RETURN. Teo’s sheet had two columns ruled down it in ballpoint, HELD and RETURNED, and under HELD there were ten lines and this was the eleventh. The other column was empty. Teo meant to fill it himself on Tuesday, in the same pen, and he would." },
    { t: 'p', text: "They came up out of the basement into the front hall with the table between them, and he was inside the house." },
    { t: 'p', text: "It was the first time he had been inside it since December. The front room smelled of floor wax and a radiator, and somebody had moved the couch." },
    { t: 'p', text: "“Left,” Teo said. “Your left. Now mine. Now nobody’s. Set.”" },
    { t: 'p', text: "They set it. Rhett Strand was four steps up the main staircase, where a man could see the hall and be seen from it, with the legal pad on his knee and a pencil behind each ear in case one was called away. He was reading the pledge-labor list aloud, by surname, to whoever was in earshot. He had read every list that way since September. On every list since September the alphabet had gone from Ingram straight to Lasky, at the same pace, and nobody had remarked on the gap, which was how a gap like that was kept." },
    { t: 'p', text: "“Fairbanks, cups,” Strand read. “Ingram, ice. Kincaid. Tables.”" },
    { t: 'p', text: "He stopped. It was about as long as it takes a man to hear his own voice come back off a wall." },
    { t: 'p', text: "“The record already shows that the walk was maintained,” Strand said, to the pad. “It will now show tables.” He did not look up. “Lasky, the stereo, under Andrew’s supervision and against my advice.”" },
    { t: 'p', text: "Colin was in the doorway to the dining room in his shirtsleeves, with his glasses pushed up into his hair and a folder under his arm. Nobody had asked him anything." },
    { t: 'p', text: "“A function isn’t a ritual,” he said. “I checked. Twice.”" },
    { t: 'p', text: "Tack went past behind him with an orange extension cord coiled over one shoulder, the way some men carry a rope up a hill. He did not slow down. “Abeyance don’t cover tables, Catcher. Lift with your legs.”" },
    { t: 'p', text: "That was all anybody said about it, then or later. The house had a function at nine and a furnace with opinions, and there were ten more tables in the basement." },
    { t: 'card', kind: 'time', text: "4:30 PM" },
    { t: 'p', text: "The house was trying. That was the thing he kept noticing on the stairs, going down empty and coming up loaded: thirty men who had never in their lives prepared for company were preparing for it, all at once, in different directions. Drew had a list of his own, on the back of an envelope, and was moving down it with a golf pencil like a man defusing something. Gabe Ostrowski was on a chair taking down a poster of the Treaty of Westphalia and putting up, in its place, a poster of the Treaty of Westphalia that had not been in a fire. Somebody had vacuumed the stairs and then stood at the top of them for a while, looking down, moved." },
    { t: 'p', text: "The long table went in the front room, where Reid had said it would. Wes and Teo put it there, end on to the hearth, and Wes got down on a knee to square the back leg, which had a mind of its own, and found himself face to face with the radiator cover." },
    { t: 'p', text: "There was a book behind it. It was Colin’s Hobsbawm. He knew it by the beer ring on the jacket, which was older than some of the brothers; he had once lifted it off a radiator cover upstairs in order to sit down, and been lent it on the spot whether he liked it or not, and since then it had found its way to the mantel, as books in that house did. Somebody had taken it down off the mantel today and put it back here, flat, out of sight, so that forty freshmen would not think the house was the kind of house that had a Hobsbawm on its mantel." },
    { t: 'p', text: "He looked at it. He put it back exactly where it had been hidden, with the spine to the wall, and squared the leg." },
    { t: 'p', text: "Colin, crossing the room, saw him do it, and said nothing, and was very grateful in the shoulders." },
    { t: 'p', text: "At ten to five Dell Fairbanks came in out of the cold from somewhere with a plastic bag from the CVS on Third Street and an air of having been entrusted. He took out of the bag a clip-on bow tie, sky blue, still on its card, and held it out to Wes with both hands, like a ring at a wedding." },
    { t: 'p', text: "“Pledge task,” Dell said." },
    { t: 'p', text: "At the hearth Herman B lifted his head off his paws, as a dog will when he hears his own future discussed." },
    { t: 'choice', id: 'e2m1_bowtie', style: 'action', prompt: "*A clip-on bow tie, sky blue, still on the card. A dog.*", options: [
      { tag: 'Do it', text: "Put it on the dog yourself.",
        fx: { flag: { bowTie: 'wes' } },
        blocks: [
          { t: 'p', text: "He took the card, and the tie off the card, and went down on both knees on the hearth. Herman B looked at the tie, and at him, and then lifted his chin a quarter of an inch, as a man does at a barber’s. Wes found the clip by feel under all that neck and set it, and turned it straight, and sat back on his heels." },
          { t: 'p', text: "The dog sat up into it. He looked like an alderman at a ribbon-cutting." },
          { t: 'p', text: "“He’s never let anybody do that sober,” Drew said, from the door, without looking up from his envelope. He wrote something on it." }
        ] },
      { tag: 'Delegate', text: "Hand it to Teo.",
        fx: { flag: { bowTie: 'teo' } },
        blocks: [
          { t: 'p', text: "He passed it to Teo, who took it without comment, wrote on his sheet, and showed Wes the line: *Bow tie, 1, sky blue (Fairbanks) — HELD.*" },
          { t: 'p', text: "“It’s going on a dog,” Wes said." },
          { t: 'p', text: "“It’s held until it goes on the dog,” Teo said. “Then it’s *worn.* Worn is a different column. I haven’t ruled it yet.” He went down on one knee by the hearth and put it on Herman B as if he were fastening a seat belt on a child, firmly, with a small tug at the end to check it, and logged that too." }
        ] },
      { tag: 'Object', text: "“He’s a dog.”",
        fx: { flag: { bowTie: 'dog' } },
        blocks: [
          { t: 'p', text: "“He’s a dog,” Wes said." },
          { t: 'p', text: "“He is a member of this household,” Strand said from the stair, not looking up, “with a function to attend.”" },
          { t: 'p', text: "Dell put it on him in the end, kneeling, talking to him the whole time in a low and reasonable voice about sky blue. Herman B allowed it, as he allowed most things, and afterward stood in the middle of the rug and let the room look at him." }
        ] }
    ] },
    { t: 'p', text: "Sully came in the side door at twenty to five with a sleeve of red cups as long as his arm, held across his body like a rifle. He had turned eighteen at 5:15 that morning, by his own count and in lower case, and Wes had sent the number back, as he had every morning that week. He did not look eighteen days of anything. He looked like a man carrying cups." },
    { t: 'p', text: "He set the sleeve on the long table. He took one cup off the top and put it aside at the end, by itself, and took a can of Vernors out of his coat pocket and stood it inside the cup, and left them there together like a reserved sign." },
    { t: 'p', text: "Nobody said anything about that either. Teo did not log it. Wes saw him decide not to." },
    { t: 'card', kind: 'time', text: "4:50 PM" },
    { t: 'p', text: "The mailbox was the black one nailed beside the front door, with LAMBDA NU on it in letters from a hardware store and a dent in the lid from a lacrosse stick in 2004. Colin had the afternoon’s mail out of it and was going through it on the top step in his shirtsleeves, which was not a thing a sane person did in January, and which Colin had done every afternoon since the fifth." },
    { t: 'p', text: "Wes was on the walk, coming back from the curb with an empty salt can. Colin did not call him over. He held up one card instead, by its corner, between two fingers, so that Wes could see it was green." },
    { t: 'p', text: "It was the return receipt for the certified letter. Somebody in Columbus had signed for it on the seventh, in a hand like a fence that had been leaned on. It had come back to Jordan Avenue on the ninth. It had been in Colin’s folder for a week." },
    { t: 'p', text: "“Today’s the date on their letter,” Colin said. “The fifteenth.” He went through the rest of the stack with his thumb: a pizza menu, a bill, a postcard for a man who had graduated in 1998. “And that’s the post. Nothing else has come.”" },
    { t: 'p', text: "He looked at the green card again, as if it might have changed its mind while he was not watching." },
    { t: 'p', text: "“You held a thing six weeks and then said so on my porch,” Colin said. “Columbus has held a thing eight days and said nothing. I know which I’d rather read.”" },
    { t: 'p', text: "“Is the quiet good?”" },
    { t: 'p', text: "“Silence is a posture.”" },
    { t: 'p', text: "“Good or bad.”" },
    { t: 'p', text: "“It’s usually both.”" },
    { t: 'set', fx: { flag: { q9Silence: true } } },
    { t: 'p', text: "He opened the folder on his knee and put the card inside it, beside a small gray telephone that was not his and that he had not given back to anybody, and shut it, and held it flat with his hand." },
    { t: 'p', text: "Brick came round the side of the house from the lot with a cardboard box in both arms. It was full of white candles, standing up in it on end like a box of chalk, for the last night of a week that Wes did not know the hours of. He went up the steps between them. He nodded at Wes, one inch, going by. He did not stop, and the storm door banged once behind him." },
    { t: 'p', text: "Colin watched the door for a second. Then he looked at the walk instead, end to end, the way a man looks at a thing he can do something about." },
    { t: 'p', text: "“Walk’s good,” he said." },
    { t: 'p', text: "“It’s the one square.”" },
    { t: 'p', text: "“It’s always the one square.” He stood up. “Come in. There’s a tablecloth situation.”" },
    { t: 'card', kind: 'time', text: "6:10 PM" },
    { t: 'p', text: "He took it on the porch, by himself, with the light off. Through the window behind him the front room was full of brothers having an argument about whether a tablecloth was a tablecloth if it said OKTOBERFEST on it. Herman B sat in the window in his tie and watched the street for guests, though they were three hours off, like a dog who had been told there would be guests and believed it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk has a function until twelve, a curfew at one and an examination on Sunday. It will call at half past twelve.", time: 'Fri 6:10 PM' },
      { from: 'CORRECTIONS DESK', text: "Attached: page nineteen. Forty years of presidents. The source will examine the desk. The source will show no mercy; the examiners will not.", time: 'Fri 6:10 PM' },
      { from: 'CORRECTIONS DESK', text: "[Picture message]", time: 'Fri 6:10 PM' }
    ] },
    { t: 'p', text: "The picture took a while to come down. When it did it was a page out of a handbook, shot from above under a lamp, a little crooked, with the shadow of a thumb at one corner. A column of years ran down it, and a column of names beside the years." },
    { t: 'p', text: "He did not read the names. They were hers to be examined on, and it was six o’clock, and he had been asked to show no mercy at half past twelve and not before." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Received.", time: 'Fri 6:11 PM' }
    ] },
    { t: 'p', text: "He put the phone in his coat. Inside, somebody had won the tablecloth argument by turning it over. Somebody else had found the stereo, and the house shook once, all the way to the porch boards, and then was turned down to something a church could have lent it." },
    { t: 'p', text: "He went back in. The door was right there, and nobody stood in it, and he did not have to think about it." }
  ],
  next: 'exchange_table'
});
