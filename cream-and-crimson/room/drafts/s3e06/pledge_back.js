// S3E06 pledge_back — "A Class of One". Group D (Opus). heat 0.
// The porch (12:50 PM): Colin's first line differs by rulingRead (WAIT: "You're cleared. I'm not going to read you your own mail..."; NORA: he has read it himself, in four pieces).
// Conditions on the chapter, said plainly: Brick removed as new member educator and stays a brother; a risk plan due in April; the charter review continues "on the financial question only."
// e6m9_nineteenth: pledgeAns ('want'|'tack'), pledgeBack true. Shovel twenty-two.
// WAIT road only: the closed/not-closed interior and the fixed Kelsey text exchange are sent here, from the porch, after Colin says "cleared" (kToldCleared).
// Dinner (6:00 PM): Strand reads the one-name labor list without its K ("...incaid."); the table banged; Herman B objects; Sully and Teo outrank him (KINCAID / OWED, one salt);
// Drew's 1971 hat: e6m10_hat -> dinnerLecture ('tariff'|'canal'|'cicero'), Thursday Feb 11, on a chair. Tack: "Watch check." "On." "Good."
// Audit: no hazing, humiliation or drinking; Sully is day forty-three and drinks water; the K is not read; Tack not revealed or nudged as Big; "June" never said; nothing of the note; Lincoln absent.
PART('pledge_back', {
  title: "A Class of One",
  location: "Phi Lambda Nu · the porch, then the dining room",
  time: 'Tue Feb 9, 2010 · 12:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Colin Ambrose was sitting on the top step of the porch in the snow, in the tweed, with no hat and no gloves and a single sheet of paper on his knee, as though the porch were a library and it was a nice day. The snow had made a small careful drift along the crease of each trouser leg." },
    { t: 'p', text: "The walk had not been shoveled since eight. Wes had done it at eight. Herman B lay in the open doorway behind Colin, half in and half out, which was his position on weather in general." },
    { t: 'p', text: "The page on Colin’s knee had been folded in thirds and unfolded and read, by the look of the folds, at least twice. A torn envelope with a Columbus postmark was tucked under his shoe so it would not blow into Zeta’s yard." },
    { t: 'if', cond: "f.rulingRead === 'wait'", then: [
      { t: 'p', text: "Wes came up the walk and said it before anything else, because it seemed only fair: his own copy was in Carmel, on a refrigerator, under a magnet, and he had asked his mother not to open it, and she had not." },
      { t: 'p', text: "Colin looked at him for a moment over the reading glasses he did not need. Then he folded the page on its folds and put it inside his coat, where Wes could not have read it if he had tried." },
      { t: 'p', text: "“You’re cleared,” Colin said. “I’m not going to read you your own mail. The rest is in your mother’s kitchen.”" },
      { t: 'p', text: "*Cleared.* It went into him sideways, the way a word does when it arrives from the wrong person, second-hand, on a step, with the sentence that was supposed to come before it still in an envelope seventy miles north. He had wanted the sentence. He had arranged, an hour ago, to wait nineteen days for the sentence. He had not arranged to be handed the verdict without it, and that cost what it cost, which was something; and then it was done costing, and he was a man on a walk in the snow who had been cleared." }
    ], else: [
      { t: 'p', text: "He looked up when Wes’s boots hit the bottom step. He did not get up." },
      { t: 'p', text: "“You’ve read yours.”" },
      { t: 'if', cond: "f.rulingRead === 'nora'", then: [
        { t: 'p', text: "“I’ve read it. In four pieces. My sister photographed it.”" },
        { t: 'p', text: "Colin considered that, and seemed to find it entirely sound archival practice. “Then we’ve read the same sentence.”" }
      ], else: [
        { t: 'p', text: "“I’ve heard it. My mother read it to me. She liked the semicolon.”" },
        { t: 'p', text: "“So did I.” Colin touched the page. “Then we’ve read the same sentence.”" }
      ] }
    ] },
    { t: 'p', text: "He held up the page, not to be read, only to be seen: a second copy of a letter, addressed to the chapter at its Jordan Avenue address, with a longer second half." },
    { t: 'p', text: "“Mine has more in it,” he said. “The rest is about us. It’s on the chapter. None of it is on you, and I want you to hear that from me before you hear it from the hall.” He did not read it. He said it, plainly, the way he said the minutes, as though the person who most needed to understand them was a freshman standing in the back. “The national has removed our new member educator from the position. He remains a brother in good standing. We owe Columbus a written risk plan by April, and we will write it, and it will be the best one they have ever received, because I am going to write it. And the review of the charter continues.” He looked at the page as though it might have changed. “‘On the financial question only.’”" },
    { t: 'p', text: "*Only.* There was a whole year in that word, and Colin let it sit there, on his knee, in the snow, and did not decorate it." },
    { t: 'p', text: "Brick was in the doorway. He had been for a while; Herman B had moved his head to let him stand there. A big man in a sweatshirt with his arms folded, trying not to be in a door; he had heard all of it. He took it standing." },
    { t: 'p', text: "“I’d have removed me too,” Brick said." },
    { t: 'p', text: "Colin did not turn round. “You’re still auditing. Unofficially. I can’t stop a man sitting in a room.”" },
    { t: 'p', text: "Brick looked at the back of Colin’s head for a moment with an expression Wes would not have known how to name and did not try to. Then he nodded, once, to nobody, and went back inside, and Herman B put his head down again." },
    { t: 'p', text: "Colin stood up at last. The drifts fell off his trousers. For a second he was not the chapter president or the historian; he was a senior on a step who had been carrying something since August and had just put a corner of it down." },
    { t: 'p', text: "“Friday the nineteenth,” Colin said. “If you still want it.”" },
    { t: 'choice', id: 'e6m9_nineteenth', style: 'dialogue', prompt: "*Ten days. An examination. A lecture. A pin.*", options: [
      { tag: 'Plain', text: "“I want it.”",
        fx: { flag: { pledgeAns: 'want', pledgeBack: true } },
        blocks: [
          { t: 'p', text: "“I want it.”" },
          { t: 'p', text: "He had not known it would come out that fast. It came out before he had finished hearing the question." },
          { t: 'p', text: "Colin nodded as if a vote had been taken and recorded. “Then you’re a pledge again as of dinner. You owe us ten days, an examination and a lecture.”" }
        ] },
      { tag: 'Defer', text: "“Ask Tack if I should.”",
        fx: { flag: { pledgeAns: 'tack', pledgeBack: true } },
        blocks: [
          { t: 'p', text: "“Ask Tack if I should.”" },
          { t: 'p', text: "Tack was at the corner of the porch, where he had been the whole time, chipping ice off the rail with the ash-handled chisel and not looking up, in the UK cap, with snow on the brim. He did not stop chipping." },
          { t: 'p', text: "“You’re askin’ the wrong man the right question.”" },
          { t: 'p', text: "A chip of ice went into the yard. Then another." },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "Colin nodded as if a vote had been taken and recorded. “Then you’re a pledge again as of dinner.”" }
        ] }
    ] },
    { t: 'p', text: "Tack came along the boards and put shovel twenty-two in his hands, handle first, with the number on it in Drew’s marker gone soft and gray from three months of Wes’s gloves." },
    { t: 'p', text: "“Abeyance don’t cover porches,” Tack said. “Pledgin’ don’t either. Top step.”" },
    { t: 'p', text: "He went in. Colin went in after him. Wes stood on the porch of a house he had been not-quite-in since a Tuesday in December, with a shovel, in a snowfall that was going to undo whatever he did to the top step inside of an hour; and he did the top step." },
    { t: 'if', cond: "f.rulingRead === 'wait'", then: [
      { t: 'p', text: "He did it twice. Then he leaned the shovel on the rail and stood there with his breath going up and let it arrive. Since December it had been a word, and the word had been on him like a wet coat, and now the word was gone. What had been under it was exactly where it had always been, under the other seal, the court’s, which no letter from Ohio could lift and which this one, whatever it said, had not tried to. Columbus had closed its file. It had not closed anything else. He had not known until he was standing on a porch feeling it that some part of him had hoped it might." },
      { t: 'p', text: "He let that be true for about a minute. Then he took his gloves off with his teeth and wrote to the thread with the scoreboard in its name, the way he would have told it to Teddy: what happened, small enough to carry." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
        { from: 'wes', text: "the national had my paperwork on hold. they cleared it today. i'm back on the pledge list. initiation's the 19th.", time: '1:09 PM' },
        { from: 'kelsey', text: "PAPERWORK. you're such a kincaid. THE 19TH!! i'm bringing donuts to the pledge class. all of him", time: '1:10 PM' }
      ] },
      { t: 'set', fx: { flag: { kToldCleared: true } } },
      { t: 'p', text: "He laughed out loud on the porch, alone, and across the street somebody on the Zeta steps looked over, and he did not care. *All of him.* He put the phone away and did the top step a third time, for nobody, because it was snowing." }
    ] },
    { t: 'card', kind: 'time', text: "6:00 PM" },
    { t: 'p', text: "Dinner at Lambda Nu was at six. Tonight it was chicken and a hotel pan of mashed potatoes that Teo had made from actual potatoes, which he mentioned, and green beans from a can, which he did not. The long table was full. The chandelier still had a sock on it from the phone bank." },
    { t: 'p', text: "Rhett Strand stood up with a sheet of notebook paper before anybody had sat down, which was how everybody knew it was going to be an occasion." },
    { t: 'p', text: "“The pledge-labor list,” Strand announced, “for the week of February eighth.” He had read every roll in that room since September in the same voice, a Kentucky auctioneer who had been to college, by surname, and he had skipped the K every time but once, in January, when it had got out of him and been entered as tables; the K was not his to read. He did not skip the tradition now. He looked at the sheet, on which there was one name, and drew a long breath, as though it were going to take some time." },
    { t: 'p', text: "“*…incaid.*”" },
    { t: 'p', text: "The table was banged. It was banged with palms and fists and the flat of a serving spoon and, at the far end, with a hardback copy of *Battle Cry of Freedom* that had been brought to dinner for no reason anybody could discover. It went on for a full ten seconds. The plates jumped. Under the table, Herman B, who had been asleep on several feet at once, got up in the dark among all the legs and objected, at length, in a voice like a cello being moved downstairs." },
    { t: 'p', text: "Wes sat in it. He did not know what to do with his face, so he let it do what it wanted, which was mostly grin at the potatoes." },
    { t: 'p', text: "It was over the potatoes that Sully worked it out. Sully had been initiated on the sixteenth of January, by candlelight, through glass, with Wes on the outside of the glass; and so had Teo; and Sully put his fork down slowly and looked at Teo across the table, and Teo looked back at him, and the knowledge passed between them the way weather passes over a field." },
    { t: 'p', text: "“Teo,” Sully said, with enormous dignity. “Villarreal. My brother. I believe we *outrank* this man.”" },
    { t: 'p', text: "“I believe we do.”" },
    { t: 'p', text: "They were unbearable at once and it was clear they meant to stay that way until dessert. Sully had a glass of water in front of him, as he always did now, and he lifted it to Wes like a man in a painting. Then he set it down, extended a hand, palm up, toward the salt, which was eighteen inches from his own elbow, and said, “I’ll have the salt passed. By the pledge.”" },
    { t: 'p', text: "Wes passed the salt." },
    { t: 'p', text: "Teo already had the clipboard out. Teo always had the clipboard out; the clipboard was where Teo kept the world. Wes could see, upside down, the two columns that had been on it since October, HELD and RETURNED, in Teo’s small square capitals, with one fedora between them. Teo ruled a third column beside them with the edge of a butter knife, uncapped a pen, and headed it in the same small capitals: **KINCAID / OWED.** Under it he wrote the date and the first entry." },
    { t: 'p', text: "*1 salt.*" },
    { t: 'p', text: "“That’s a running tab,” Teo said, without looking up. “I don’t forgive debt. I’m from East Chicago.”" },
    { t: 'p', text: "Then Drew got up and went to the sideboard and came back with the hat." },
    { t: 'p', text: "It had been the hat since 1971, and it looked it: a brown felt fedora sat on by three generations and repaired at the crown with electrical tape that had itself needed repairing. It lived on the sideboard, upside down, like a nest. Every pledge in that house for thirty-nine years had put his hand into it once and drawn a slip of paper and stood on a chair on a Thursday and lectured the brothers for five minutes on whatever the slip said, and been heckled, and survived. Drew held it out across the table to Wes with both hands, solemnly, like a man presenting a folded flag." },
    { t: 'p', text: "“Three left,” Drew said. “It’s February. The good ones went in October. You get what the hat gives you.”" },
    { t: 'p', text: "Wes looked into the hat. There were three slips of paper in the bottom of it, folded small: one on the left, against the brim; one lying in the middle; and one that had worked its way into the band and was stuck there, sticking out half an inch, like a ticket in a hatband in an old movie." },
    { t: 'choice', id: 'e6m10_hat', style: 'action', prompt: "*Three slips. Thursday, five minutes, on a chair.*", options: [
      { tag: 'Left', text: "Take the one on the left.",
        fx: { flag: { dinnerLecture: 'tariff' }, log: "Tue Feb 9. A pledge again as of dinner. The hat gave me the Tariff of 1828." },
        blocks: [
          { t: 'p', text: "He unfolded it. The handwriting was a 1970s ballpoint, all slant and confidence." },
          { t: 'p', text: "*THE TARIFF OF 1828, DEFENDED.*" },
          { t: 'p', text: "Somebody at the end of the table groaned on his behalf. The tariff of abominations: the one South Carolina had wanted to nullify, the one nobody in a hundred and eighty years had ever been asked to defend except, apparently, a series of Lambda Nu pledges standing on chairs. Colin, at the head of the table, put down his fork and closed his eyes with what looked like pure joy." },
          { t: 'p', text: "“Calhoun,” Colin said softly, “is going to be so upset.”" }
        ] },
      { tag: 'Middle', text: "Take the one in the middle.",
        fx: { flag: { dinnerLecture: 'canal' }, log: "Tue Feb 9. A pledge again as of dinner. The hat gave me the Erie Canal." },
        blocks: [
          { t: 'p', text: "He unfolded it. Felt-tip, in a hand that had pressed hard, sometime around the Carter administration." },
          { t: 'p', text: "*THE ERIE CANAL, AS A LOVE STORY.*" },
          { t: 'p', text: "The table went *ooooh*, all of it at once, like a studio audience. Sully put both hands over his heart. Strand said it was a story about a man who loved a ditch, and Drew said it was a story about a man who loved a state, and Strand said that was worse." },
          { t: 'p', text: "“Three hundred and sixty-three miles,” Colin said from the head of the table, to his plate. “Forty feet wide. Four feet deep. Dug mostly by hand.” He looked up. “I’ve always thought it was romantic.”" }
        ] },
      { tag: 'Stuck', text: "Work the one out of the band.",
        fx: { flag: { dinnerLecture: 'cicero' }, log: "Tue Feb 9. A pledge again as of dinner. The hat gave me Cicero." },
        blocks: [
          { t: 'p', text: "It did not want to come. It had been in the band long enough to have opinions about it. He worked it out with two fingers while the table watched as though he were defusing it, and it came free with a little tearing sound, and he unfolded it. Typewriter, with the *e* dropped half a line." },
          { t: 'p', text: "*CICERO, AS A PLEDGE.*" },
          { t: 'p', text: "Nobody knew what it meant. That was clear at once, and it was the best thing that could have happened, because everybody at once had a theory and they were all wrong and all loud. Strand said it meant Cicero would have been a terrible pledge. Teo said it meant Wes had to *be* Cicero. Sully said whoever wrote it was probably dead and they should honor his memory by not asking." },
          { t: 'p', text: "“He was a new man,” Colin said from the head of the table, mildly. “*Novus homo.* First in his family to the Senate. Nobody in Rome thought he belonged in the room.” He went back to his chicken. “It’s not a hard one.”" }
        ] }
    ] },
    { t: 'p', text: "“Thursday,” Drew said, taking the hat back and setting it on the sideboard upside down, a nest again, with two slips left in it for whoever came next. “Five minutes. Standing on a chair. Heckling is by footnote only.” He looked down the table. “That means if you want to interrupt him, you cite something.”" },
    { t: 'p', text: "“I’m going to cite *so much,*” said Sully." },
    { t: 'p', text: "At the corner by the window Brick, removed by Columbus as of Friday and auditing anyway, had already found the paper plates and a marker and was writing large numbers on them, a one through a ten, for the scoring. Nobody had asked him to. Nobody told him not to. He did not look up while he did it, and he did the six twice because the first one came out looking like a nine." },
    { t: 'p', text: "Nobody made a speech. Wes had half been afraid somebody would. Nobody stood up and said *welcome back* or *we never doubted* or anything with the word *brotherhood* in it, and he was more grateful for that than for anything else at the table, because he would not have known where to put his hands. They just ate, and argued about whether the sock on the chandelier counted as a brother. Sully required the butter passed, by the pledge. Teo wrote it down." },
    { t: 'p', text: "Tack came along behind his chair with the gravy boat, on his way to the far end, and did not stop." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "That was the house being glad. Wes knew it was, by then. He had been in it long enough to know how it sounded." }
  ],
  next: 'desk_tuesday'
});
