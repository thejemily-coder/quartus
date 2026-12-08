// S4E03 vol_one — "One Date All Year" — TIER-1 (Group B, Kelsey). Wed Mar 24, 2:30 - 4:15 PM. Briscoe 4N-12 (Isaiah at class).
// Opens on the book wells left open (D's coda: *Vol. 1.* open to page one, the pen capped by Isaiah at 1:30). Wes is studying for
// Thursday's 4:00 Ballantine exam. POV Wes, close third; Kelsey exterior.
// At the door (bible verbatim): "...Nobody can be stressed out at midnight every single night, that's psychotic." / Wes, sincere:
// "She doesn't sleep much. She never has." / re-read #3 "Twelve-forty is not a study question, bud." / "I'm lying on your bed now."
// (Wes has the top bunk, canon.) Re-read #5: the IDS correction on the corkboard in Caroline's hand, since October:
// s4e3m3_cork (s4e3M3 funny|yeah|down; s4e3Corkboard true). The book: page one carries, at the top in Caroline's blue ink, *Vol. 1. For
// the record.* (S3E10 canon; Kelsey saw it at the cake table: "Aw! For *class!*") and, in the top corner, small and pressed hard, in his
// hand, *3/18.* (S4E02 corrections). Her coffee ring on the cover (condo). DEVIATION NOTED: the sheet says "that is all that is on it";
// canon puts the inscription on the same page, so it is on the page; she borrows "For the record" for her announcement and draws
// nothing from the ink. She reads *3/18.* as Thursday Mar 18, HER day (pier, cart, hat, Butler on the bar TV, the sunset); she does not
// think of St. Patrick's (Wed Mar 17). The call was 12:40 AM CDT Thursday; he wrote the date Thursday morning. Pleased; teasing; NO
// suspicion. "One date. All year. And it's mine." The "rookie" line is a KNOWING self-quote of Sun Mar 14 (not new).
// ★ s4e3c6_vol1 (s4e3Vol1 silent|grab|start): every road keeps her reading; no lie on any road. s4e3Vol1Read 'hers'.
// kelsey.ledger +1 ◆ (fixed, hidden; guarded at 25). Wes's interior: one paragraph; "the kind of nothing that counts", once; uncorrected.
// End 4:15: "House dinner. Six. Save me the good chair." "There's no good chair." "There is *now.*" -> house_dinner.
PART('vol_one', {
  title: "One Date All Year",
  location: "Briscoe · 4N-12",
  time: 'Wed Mar 24, 2010 · 2:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah was at class and the room was his. He had the window open two inches, because it was the first mild day since the beach and the radiator had not been told, and he had a practice exam for Thursday spread across his desk in three layers, and a calculator, and a highlighter with the cap chewed flat. At the back of the desk, against the wall, *Vol. 1.* lay open where he had left it last night, with the pen beside it. Somebody had put the cap back on the pen. Isaiah, at some hour of the night, in silence." },
    { t: 'p', text: "Kelsey knocked once and came in on the knock, the way she did, already talking." },
    { t: 'p', text: "“Okay.” Her bag was still on her shoulder. She had her coat over her arm and her hair up in the lab knot, and she stood in the doorway of 4N-12 with one hand up, flat, like a crossing guard. “I said this to Linds and Bree, at lunch, and Bree doesn’t agree with *anybody,* and she agreed. Nobody can be stressed out at midnight every single night. That’s psychotic.”" },
    { t: 'p', text: "He turned round in his chair. She was not angry. She was pink across the nose still and she said it brightly, as a finding, the way she would have said that a ref had blown a call, with her whole face invested in being fair about it." },
    { t: 'p', text: "“She doesn’t sleep much,” Wes said. It was true; he said it because it was true, and because it was the first thing he knew about Caroline, before almost anything else, a fire stair at eleven at night in August. “She never has.”" },
    { t: 'p', text: "Kelsey looked at him a second." },
    { t: 'p', text: "“Twelve-forty is not a study question, bud.”" },
    { t: 'p', text: "Then she shut her eyes, and breathed out through her nose, and let the bag slide off her shoulder onto Isaiah’s chair. “Okay. I’m done. I’m *done.* I said it. That was the whole speech, it had one point, I made it.” She hung her coat on his closet doorknob. “I’m lying on your bed now.”" },
    { t: 'p', text: "His bed was the top bunk, twenty-eight inches from the ceiling, which she called *the shelf.* She went up the end of it in two steps, the way she went up her own ladder, and lay down on his blanket on her stomach with her chin on her fists and her shoes still on, crossed at the ankles, hanging off the end. She sighed, hugely, at the ceiling. Then she rolled over onto her back and lay with her hands folded on her stomach like someone in a museum." },
    { t: 'p', text: "From up there she could see the whole wall over his desk, and the corkboard on it. The Colts schedule from the fall, with the first fourteen checked off in marker. The pledge list. A Kroger receipt nobody had taken down. And at the corner, pinned with a red tack, a strip torn from the *Indiana Daily Student,* yellowing now, with a line in it circled and a correction written down the margin beside it in small slanted ink, all the way to the bottom, where there were initials." },
    { t: 'p', text: "Kelsey turned her head on the pillow and looked at it." },
    { t: 'p', text: "“Is that *her* handwriting on your wall?”" },
    { t: 'choice', id: 's4e3m3_cork', style: 'dialogue', prompt: "*The corkboard. The red tack.*", options: [
      { tag: 'True', text: "“She corrected the IDS. In October. It was funny.”",
        fx: { flag: { s4e3M3: 'funny', s4e3Corkboard: true }, log: "Wed Mar 24. Kelsey asked about the handwriting on my corkboard. I told her what it was." },
        blocks: [
          { t: 'p', text: "“She corrected the IDS,” he said. “In October. It was funny.”" },
          { t: 'p', text: "Kelsey squinted at it across the room. “It’s *tiny.* How do you read that? Do you need, like, a *loupe?*” She read it anyway, or tried, with her lips moving. Then she gave up and lay back. “Okay. It’s funny. I can tell it’s funny from here. It’s got a *funny shape.*”" }
        ] },
      { tag: 'Yeah', text: "“Yeah.”",
        fx: { flag: { s4e3M3: 'yeah', s4e3Corkboard: true }, log: "Wed Mar 24. Kelsey asked about the handwriting on my corkboard. I said yeah." },
        blocks: [
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "She waited, a little, for the rest of the sentence. There wasn’t any. “Okay,” she said, and squinted at it. “It’s *tiny.* How do you read that? Do you need, like, a *loupe?*”" }
        ] },
      { tag: 'Offer', text: "“Want me to take it down?”",
        fx: { flag: { s4e3M3: 'down', s4e3Corkboard: true }, log: "Wed Mar 24. Kelsey asked about the handwriting on my corkboard. I offered to take it down." },
        blocks: [
          { t: 'p', text: "“Want me to take it down?”" },
          { t: 'p', text: "“*No.*” She came up on one elbow, scandalized. “Don’t you *dare.* It’s *funny.* I can tell it’s funny from here, it’s got a funny *shape.*” She lay back down. She looked at the ceiling. “...Leave it.”" }
        ] }
    ] },
    { t: 'p', text: "She lay up there with her ankles crossed for a while and told him about lunch. Lindsay had eaten Bree’s pickle. Bree had said, very calmly, that she would remember that at Lindsay’s wedding. Practicum had been this morning, room nine, quarter to eight, and Biscuit had a cough, or something like a cough, and the children were very concerned and had made him a card. He studied, more or less. He moved a debit from one side of a page to the other and back. She talked to the ceiling and he listened with half of himself and was happy with all of it, and outside the window somebody on the quad was throwing a Frisbee to a dog that did not believe in Frisbees." },
    { t: 'p', text: "“Bud. Throw me your highlighter. I have to do Erikson.”" },
    { t: 'p', text: "“I’m using it.”" },
    { t: 'p', text: "“You have *three.* I can see them from the shelf. I can see *everything* from the shelf.” She was already climbing down. She came round behind his chair and reached past his shoulder across the desk for the yellow one, at the back, against the wall, and her hand stopped." },
    { t: 'p', text: "The book was open where he had left it. First page. At the top, in blue ink, in a hand he would have known anywhere, the line that had been there since the cake table: *Vol. 1. For the record.* And in the top corner, small, in his own hand, in the ballpoint from the condo drawer, pressed so hard it had come through onto the next page, the only other thing in the whole book." },
    { t: 'p', text: "***3/18.***" },
    { t: 'p', text: "Kelsey picked it up. The cover flopped shut over her fingers and there on the stiff brown cardboard was the ring her coffee cup had left on it in Florida, a pale brown circle like a stamp, a little open at one side where the cup had sat on the spiral. She opened it again to the page. She looked at it for a long second, close, with her head on one side." },
    { t: 'p', text: "Then her whole face opened." },
    { t: 'p', text: "He saw it happen from eighteen inches away. He saw her count back, on no fingers, in a quarter of a second: Florida; the week; which one was Thursday. He saw her land on it. The pier, and the farthest-out people in Florida. The cart, and the passenger driving. The hat with the yellow ribbon that she had looked at twice. Butler on the TV over a bar, and her cheering for the Indiana one. The sunset, and her back against his chest, and *the best week of my life.* He watched all of it go across her face like weather, and arrive, and stay." },
    { t: 'p', text: "She turned round with the book held up in both hands, open, at the height of her face, like a trophy at a banquet." },
    { t: 'p', text: "“*March eighteenth,*” Kelsey said. “*Thursday.* *My* day.” She shook the book at him, gently, as if it might have more to say. “One date. *All year.* And it’s *mine.*”" },
    { t: 'p', text: "“Kels—”" },
    { t: 'p', text: "“No. No, no.” She was grinning so widely it looked like it hurt. “I *told* you to write something in this one first, rookie. I said it in *Florida.* In *bed.* I said, write something in *this* one first. And you *did.*” She looked at the page again, and at him, smug past bearing, and touched the date with one fingertip as if checking that the ink was dry. “You wrote *me* down.”" },
    { t: 'choice', id: 's4e3c6_vol1', style: 'action', prompt: "*She is holding it up like a trophy.*", options: [
      { tag: 'Let her', text: "Say nothing. Let her have it.",
        fx: { flag: { s4e3Vol1: 'silent', s4e3Vol1Read: 'hers' }, log: "Wed Mar 24. Kelsey found the date in Vol. 1. I let her have it." },
        blocks: [
          { t: 'p', text: "He didn’t say anything. He let her have it." },
          { t: 'p', text: "She read it again. She did it properly this time, the whole production: she stepped back into the middle of the room between the beds and lowered the book to her chest and put her other hand up to an invisible headset at her ear, and dropped her voice into the booth, low and grave and thrilled, a man in a blazer at the end of a long tournament." },
          { t: 'p', text: "“And the final,” Kelsey said, “from Panama City. *For the record.*” A pause, for the crowd. “*Three. Eighteen.*”" },
          { t: 'p', text: "He smiled. He could not have done anything else. She was lovely, she was standing in the middle of his room on a Wednesday doing the voice with her eyes shining, and the smile came up out of him on its own and it was real, every bit of it." },
          { t: 'p', text: "She saw it, and took it as applause, and bowed." }
        ] },
      { tag: 'Grab', text: "“Give me that.”",
        fx: { flag: { s4e3Vol1: 'grab', s4e3Vol1Read: 'hers' }, log: "Wed Mar 24. Kelsey found the date in Vol. 1. I tried to take it back. I did not get it back." },
        blocks: [
          { t: 'p', text: "“Give me that.”" },
          { t: 'p', text: "He reached for it and she was gone, up the end of the bunk in two steps with the book held over her head, and then flat on her back on the shelf with it held up at arm’s length against the ceiling, twenty-eight inches up, entirely out of reach, laughing." },
          { t: 'p', text: "“*No.* No. It’s evidence.” She turned it to the light and read it in the voice, the booth voice, low and grave. “Arnett has the book. Arnett has *possession.* Arnett is, let the record show, *in* the book. The only thing in the book. *For the record.*” She brought it down to her chest and folded her arms over it. “Three-eighteen. *Mine.*”" },
          { t: 'p', text: "He stood at the side of the bunk with his hand still out. She looked at the hand and then at him, eyes shining, daring him to come up and get it, and he took the hand back, because it was hers now and there was no getting it back, and she knew it, and lay there hugging the book on his bed like a girl with a diary." }
        ] },
      { tag: 'Explain', text: "Start to explain. “It’s not—”",
        fx: { flag: { s4e3Vol1: 'start', s4e3Vol1Read: 'hers' }, log: "Wed Mar 24. Kelsey found the date in Vol. 1. I started to explain. She didn't let me." },
        blocks: [
          { t: 'p', text: "“It’s not—”" },
          { t: 'p', text: "She kissed him. She leaned down over the back of his chair with the book in one hand and took his face in the other and kissed him quiet, hard, on the mouth, and stayed there till he had forgotten the end of the sentence, and then pulled back an inch." },
          { t: 'p', text: "“Don’t you *dare* ruin it, rookie,” she said against his mouth. “Don’t you dare tell me it was for *class.*”" },
          { t: 'p', text: "She kissed him again, shorter, to seal it, and straightened up with the book against her chest, both arms round it, and looked at him over the top of it with her chin up. It was hers. She had decided, and she had kissed it into the record, and that was that." }
        ] }
    ] },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
    { t: 'p', text: "The date was the call." },
    { t: 'p', text: "It was the balcony at the condo, twelve-forty in the morning, Central time, which made it Thursday; it was two feet of snow somewhere in Colorado and a voice in it that had called twice because the first time lost its nerve; it was *We should stop.* He had written the date on Thursday morning after the desk had told him it had no corrections, sitting on the edge of the worst bed in Florida with a pen from a realty company, and pressed so hard it came through. And Thursday had also been hers, the whole of it, the pier and the cart and the hat and the sunset; that was true too, every hour of it, and he had meant every hour. *Where’d you go?* she had asked him, that night, half asleep. *Balcony,* he had said. It was the last thing he had said to her about it, and it was true. He did not correct her now. He let her have the day, because the day was also true. He knew, standing there, that what he was not saying was the kind of nothing that counts." },
    { t: 'p', text: "Kelsey put the book back on his desk, open, exactly where it had been, and patted the page once." },
    { t: 'p', text: "“Write more,” she said. “Write *everything.* Write the next time I beat you at something. I’m going to beat you at something *this week.* Put it down in advance.”" },
    { t: 'p', text: "“That’s not how a record works.”" },
    { t: 'p', text: "“It is now.” She took the yellow highlighter, the one she had come for, and climbed back up onto the shelf with her reader, and lay on her stomach and did Erikson, all eight stages of him, humming. Twice he heard her say *three-eighteen* under her breath, to nobody, pleased, the way you would say the score of a game you had won." },
    { t: 'card', kind: 'time', text: "4:15 PM" },
    { t: 'p', text: "At quarter past four she came down the end of the bunk and put her coat on. She had a chapter errand, something with a banner and a glue gun and Tori, and she was late for it, and she said so to the door before she had it open." },
    { t: 'p', text: "She stopped in the doorway with her bag on her shoulder and pointed at him." },
    { t: 'p', text: "“House dinner. Six. Save me the good chair.”" },
    { t: 'p', text: "“There’s no good chair.”" },
    { t: 'p', text: "“There is *now.*” She went, and he heard her on the north stairs going down two at a time, and the stair door bang at the bottom, and then nothing." },
    { t: 'p', text: "The book lay open on his desk where she had left it. He looked at it for a while. Then he closed it, gently, over the date, and her coffee ring came up on the cover, and he put his practice exam on top of it and went back to the debits." }
  ],
  next: 'house_dinner'
});
