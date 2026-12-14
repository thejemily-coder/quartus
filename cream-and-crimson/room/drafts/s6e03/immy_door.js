// S6E03 immy_door — "Not a Pharmacy" — TIER-1. Group B. sc 4, target 1,500. heat 1. cap immy.spark +1 (c2 truth only; guarded < 30).
// Sat Sep 11, 2010, 9:00 – 9:07 PM. Immy's apartment door, Fourth Street [M]. Then inside, without him (her cutaway; ~90 words).
// REAL path: he texted *bringing an argument* Friday; she answered *you are bringing an ATTEMPT. noted.* Written plainly (no provisional read).
// c2 s6e03c2_door (truth | charm | nothing) -> s6ImmyNo. Separate lead-ins per option; her FIXED line (bible) verbatim after all three:
//    "No. You're here because something hurt. I'm not a pharmacy. Go home, Kincaid. Come back when you're in a good mood and want to lose an argument."
// Two fingers flat on his sternum, once; the door shut gently; no lock heard. Her argument is NOT stated ("It'll keep").
// CUTAWAY [S plant 2 of 2]: she finishes the paragraph, turns a photocopied map face down, writes one line in pencil on the back. The line is NOT read.
// NEVER: Immy asking who; the name Caroline; the "Chicago thing" pressed; her line altered; her letting him in. She does not say "noted" again.
PART('immy_door', {
  title: "Not a Pharmacy",
  location: "Bloomington · an apartment door on Fourth Street",
  time: 'Sat Sep 11, 2010 · 9:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He was on time. He knew, coming up Fourth Street, that she would hold it against him. A man who turned up at nine exactly for nine o’clock had either prepared or had nowhere else to be, and Immy could tell the two apart from a second-floor window." },
    { t: 'p', text: "Fourth was the street with the restaurants in the old houses. There was a Thai place and a Tibetan place and a place with a porch, and all of them were full, with the windows open and the plates going by. It was a Saturday with no game in it. People had come downtown to eat because there was nothing to shout at. He walked through the smell of other people’s dinners with his hands in his pockets, and he was not hungry." },
    { t: 'p', text: "Her house was past the last restaurant. It was a frame house that had been cut into four apartments some time ago and never quite forgiven for it. An outside stair went up the east wall to a landing just big enough for one person and a blue recycling bin. There was a light over her door with moths at it, and dust on the stair rail that came off on his hand." },
    { t: 'p', text: "Yesterday he had told her by text that he was bringing an argument. She had told him he was bringing an attempt. As it turned out he had not brought either. She had held this date for him since August and had been five weeks getting her side of it ready, and all he was carrying up her stairs was the afternoon." },
    { t: 'p', text: "It had happened in a newsroom, with a television going on the wall and the sound off. It had lasted fifty minutes. He had showered since, and changed his shirt. It was on him anyway, like a smell, on his mouth and at the side of his neck where a watch had been cold. He had sat on a porch from four until six and looked at a lawn. At seven the person concerned had gone to dinner with the man whose girlfriend she was, as scheduled. That had left two hours with nothing in them, and he had used them up walking." },
    { t: 'p', text: "He knocked." },
    { t: 'p', text: "The door opened at once. She had been ten feet from it. Imogen Daugherty stood in the doorway in a gray cardigan with the sleeves shoved up past her elbows, barefoot, with a pencil through the knot of her hair and her reading glasses pushed up on top of her head. Behind her a desk stood under a lamp. There was a legal pad on it, and he could see from the door where the handwriting ran halfway across a line and stopped. Around the pad were books lying open on their faces, and a map that had been photocopied in four pieces and taped together again. The room smelled of toast." },
    { t: 'p', text: "“Kincaid,” she said. “You’re on time. I’d arranged to be annoyed that you were late. Now I have to do it the other way round.”" },
    { t: 'p', text: "Then she looked at him." },
    { t: 'p', text: "It took her about as long as it had taken Ruth Ann Yoder on Tuesday to see what was the matter with his tie. Immy was a historian, and a historian dated a document before she read a word of it. He stood on her landing under the light and was dated. Her eyes went to his face. They went to his hands, which had no book in them and no paper, and then to his collar, and stayed a moment at the side of his neck, and came back to his face. The annoyance she had arranged went out of her. Nothing came in where it had been. She did not look pleased to be right." },
    { t: 'choice', id: 's6e03c2_door', style: 'dialogue', prompt: "Immy, in her doorway, with a paragraph waiting behind her. She has read him already.", options: [
      { tag: 'Truth', text: "“I had a bad afternoon.”",
        fx: { flag: { s6ImmyNo: 'truth' }, log: "Sat Sep 11. I went to Immy's door at nine with nothing to argue. I told her I'd had a bad afternoon. She sent me home." },
        blocks: [
          { t: 'p', text: "“I had a bad afternoon,” he said." },
          { t: 'p', text: "“I can see that,” Immy said. “Thank you for not lying on my landing.”" },
          { t: 'p', text: "She meant the thanks. He could hear that she did. He could also hear that it was not going to get him through the door." },
          { t: 'if', cond: "(s['immy.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'immy.spark': 1 } } } ] }
        ] },
      { tag: 'Charm', text: "“I brought the argument.”",
        fx: { flag: { s6ImmyNo: 'charm' }, log: "Sat Sep 11. I went to Immy's door at nine and told her I'd brought the argument. I hadn't. She sent me home." },
        blocks: [
          { t: 'p', text: "“I brought the argument,” he said, and found a smile to put with it." },
          { t: 'p', text: "She had smiled at worse lines than that one. In July she had smiled at one of them soaking wet. She did not smile now." },
          { t: 'p', text: "“No, you brought an attempt,” Immy said, “and it isn’t even that.”" },
          { t: 'p', text: "Yesterday she had put the word in capitals. Aloud it was a good deal quieter, and he liked it less." }
        ] },
      { tag: 'Nothing', text: "Say nothing. Stand there.",
        fx: { flag: { s6ImmyNo: 'nothing' }, log: "Sat Sep 11. I went to Immy's door at nine and stood there with nothing to say. She sent me home." },
        blocks: [
          { t: 'p', text: "He stood there. He had come up the stairs with a sentence. It was gone, and he did not go looking for another." },
          { t: 'p', text: "She waited him out. She was good at it. She was a person who would wait six weeks for a book and not ask the desk about it once. A moth went round the light. Down on Fourth somebody laughed at a table. She let all of that go by, and then she nodded, as if he had spoken after all." },
          { t: 'p', text: "“All right,” Immy said. “That’s the first accurate thing you’ve brought me tonight. I’ll answer it.”" }
        ] }
    ] },
    { t: 'p', text: "He shifted his weight to come in. He had not decided to. The door was open, and there was a lamp on behind her, and his foot went forward by itself." },
    { t: 'p', text: "“No. You’re here because something hurt. I’m not a pharmacy. Go home, Kincaid. Come back when you’re in a good mood and want to lose an argument.”" },
    { t: 'p', text: "She was not unkind about it. He noticed that part most. There was no heat in it and no injury. She said it as she would have corrected a date in somebody’s footnote, because it was wrong, and she would not leave it wrong for the sake of manners." },
    { t: 'p', text: "She did not ask what had hurt. She did not ask who. She had never asked him that, on a porch above a river or anywhere else, and she did not begin on her own landing." },
    { t: 'if', cond: "f.s6ImmyNo === 'nothing'", then: [
      { t: 'p', text: "“You had five weeks,” he said, at last. It was the first thing he had said on her landing. “To prepare.”" }
    ], else: [
      { t: 'p', text: "“You had five weeks,” he said. “To prepare.”" }
    ] },
    { t: 'p', text: "“I did. It’s very good. You’d have hated it.” She glanced back at the desk, and at the lamp, and the legal pad under it. “It’ll keep. I’m not spending it on you like this. You wouldn’t even know you’d lost.”" },
    { t: 'p', text: "“Immy.”" },
    { t: 'p', text: "“I know. It’s all right.” She pulled the glasses down off her head onto her nose and looked at him through them once, close to, as if at small print. “You’ll be fine. You won’t be fine tonight, and I’m not what you take for it. Somebody ought to tell you that, and I don’t mind being the one. I mind it less than letting you in.”" },
    { t: 'p', text: "She reached out. She put two fingers flat on his breastbone, just under the second button of his shirt, and pressed once, lightly, the way she might have closed a book she meant to come back to. Then she took the hand away, stepped back, and shut the door." },
    { t: 'p', text: "She shut it gently. He listened, and did not hear a lock." },
    { t: 'p', text: "He stood on the landing under the light. He did not have to stand there long to know that she was right. He had climbed a flight of stairs to have something put on a sore place. A woman lived at the top of them, with a paragraph half done and a map in four pieces, and he had come to her as he would have gone to a cabinet. She had seen it before he was through knocking. He liked her better for it than he had at five minutes to nine, and that was of no use to him at all." },
    { t: 'p', text: "A car stopped for the light on Fourth with its windows down. A radio was on in it, and a man’s voice was reading something aloud, slowly and without any expression, one item and then the next. It was a list. He knew what list it was. It had been on a television all afternoon with the sound off. Then the light changed, and the car took it away up the street." },
    { t: 'p', text: "The door did not open again. He had not thought that it would." },
    { t: 'p', text: "He went down the stairs, and the dust came off the rail onto his hand a second time." },
    { t: 'card', kind: 'location', text: "Inside" },
    { t: 'p', text: "She sat down at the desk. She found her place on the legal pad and finished the sentence that he had interrupted, and wrote the two that came after it. She read the paragraph over with the pencil moving above the lines, and changed one word. Then she drew the map toward her, the photocopy, taped in its four pieces, and turned it face down. She wrote a single line on the back of it in pencil, small, near the top. She looked at what she had written. She left the map where it was, face down, with its edge squared to the corner of the desk. She put the pencil back through her hair, and pulled the next book across." }
  ],
  next: 'south_grant'
})
