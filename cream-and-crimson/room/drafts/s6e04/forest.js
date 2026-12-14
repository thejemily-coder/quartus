// S6E04 forest — "B 714" — TIER-1 (HANNAH AND DANI ON CAMPUS; WES'S TIME; Hannah's two rules). Group B. sc 16, target 2,700 incl. the cutaway.
// Sat Sep 25, 2010, 12:25 to 6:30 AM; cutaway 7:00 AM (Hannah POV). Forest Quad, B 714. HANNAH NIGHT 7. Both adults (19); both single: stated ONCE.
// m11 s6e04m11_north (fine | pulse | quiet) -> s6e4North. He says NOTHING about Caroline in any version; Hannah does not press and does not
//   say what she saw at the card table or the number she took on the bench. She never says the name ("north").
// Reads s6HannahAsked: true -> "By Halloween you won't be single by my rule. I'm not grading that either." (sets s6HannahHalloween) ; false -> only the alarm line.
// c13 s6e04c13_card (counted | eight | blank) -> s6HannahNote. The cutaway shows the card as he left it; she turns it over (me: 6.) and WRITES NOTHING.
// hannah.bond +1 (< 35). Album: Mumford & Sons, Sigh No More, from her laptop ("The Cave" as an album track; never "on the radio").
// EMT standby at the Akron game: "on at the stadium in the morning"; no kickoff time. The roommate is away and is not named.
// NEVER: Caroline's name; a ranking of the two nights; Hannah hurt; a speech; Lambda Nu as the venue; "love".
PART('forest', {
  title: "B 714",
  location: "Forest Quad · Tower B, room 714",
  time: 'Sat Sep 25, 2010 · 12:25 AM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "Forest Quad was two towers on Third Street, a mile from Jordan Avenue and lit all night like a hospital. He walked it in twenty minutes with his hands in his pockets. He sent one word from the bike racks." },
    { t: 'p', text: "The side door of B tower opened from the inside. Hannah held it with her hip, with her ID on a lanyard in her fist. She was still in her jeans and her boots. She looked past him at the empty lot, once, and let him in." },
    { t: 'p', text: "“Anybody see you leave?”" },
    { t: 'p', text: "“Two tubs of water.”" },
    { t: 'p', text: "“Good.” The elevator smelled of microwave popcorn. She pressed seven." },
    { t: 'p', text: "Her room was at the end of a hall of shut doors and whiteboards. It was cinderblock painted cream, with two beds. The far one was stripped to its mattress pad for the weekend. Hers was made like a cot, with the corners squared and the blanket tight enough to bounce a coin on. On the desk a pager sat in one charger and a handheld radio in another, with their small red lights on. A navy polo hung on the wardrobe door on a hanger, pressed, with black trousers folded over the chair under it and the black boots under the chair. That was the morning, laid out." },
    { t: 'p', text: "“Standby,” she said, because he was looking at it. “Akron. I stand at the north end with a jump bag, next to a paramedic who has stopped calling me kid, and I watch a stadium full of people who have been drinking since nine.”" },
    { t: 'p', text: "“What do you get?”" },
    { t: 'p', text: "“At Towson I got a bee sting and a man who fell off a cooler.” She said it with real fondness. “The cooler was the better call. He’d landed on his keys.”" },
    { t: 'p', text: "There was a mirror over the dresser. In the corner of its frame was a white index card, in her small blue hand. *me: 8.* It had come down from Carmel with her." },
    { t: 'p', text: "She opened the laptop on the dresser and started an album, low. It had banjos in it, and a man with a great deal on his conscience." },
    { t: 'p', text: "Then she sat down on the edge of the bed and began to unlace a boot. She said the terms to the boot, in the voice she had for a checklist." },
    { t: 'p', text: "“Still single.”" },
    { t: 'p', text: "“Still single.”" },
    { t: 'p', text: "“Speedway’s casual.”" },
    { t: 'p', text: "“It’s casual.” He heard the half second he had taken over it. So did she. She let it go by, and pulled the boot off." },
    { t: 'p', text: "“And north,” Hannah said." },
    { t: 'choice', id: 's6e04m11_north', style: 'dialogue', prompt: "Hannah, one boot off: “And north.”", options: [
      { tag: 'Deflect', text: "“North’s north.”",
        fx: { flag: { s6e4North: 'fine' }, log: "Sat Sep 25. At Forest, Hannah said “And north.” I said north was north." },
        blocks: [
          { t: 'p', text: "“North’s north.”" },
          { t: 'p', text: "“That’s not an answer.” She started on the other boot. “I didn’t ask a question.”" },
          { t: 'p', text: "She had not. She had said two words and put a full stop after them, and left him a place where a thing could go if he wanted to put one there. He did not put anything there. She did not look up to see whether he would." }
        ] },
      { tag: 'Show her', text: "Hold out your wrist.",
        fx: { flag: { s6e4North: 'pulse' }, log: "Sat Sep 25. At Forest, Hannah said “And north.” I held out my wrist." },
        blocks: [
          { t: 'p', text: "He held out his left wrist, with the Hamilton on it. He did not say anything." },
          { t: 'p', text: "She looked at it. She took it in both hands and turned it over, watch side down, and put two fingers on it. She watched her own watch for fifteen seconds." },
          { t: 'p', text: "“Ninety-two,” Hannah said. “Standing in a dorm room.” She gave him his wrist back. “Okay.”" },
          { t: 'p', text: "That was all she did with it. She had her answer in the only form she trusted, and she had not made him say one word of it." }
        ] },
      { tag: 'Silent', text: "Say nothing.",
        fx: { flag: { s6e4North: 'quiet' }, log: "Sat Sep 25. At Forest, Hannah said “And north.” I said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing. He stood on her rug with his hands at his sides and let the banjos have it." },
          { t: 'p', text: "Hannah nodded, to the boot." },
          { t: 'p', text: "“Okay,” she said." },
          { t: 'p', text: "Her one rule was that he told her the truth. She had left him a place to put some, and he had left it empty, and that was not a lie. She had known the difference since she was fifteen." }
        ] }
    ] },
    { t: 'p', text: "She did not say what she had seen at a card table. She did not say what number she had read off a wrist on a bench. She set the second boot beside the first, with the toes in line, and stood up in her socks." },
    { t: 'p', text: "“Shirt,” Hannah said." },
    { t: 'p', text: "He took it off. She watched him do it, with the same plain interest she had always had for it. Then she pulled her own T-shirt over her head, and reached behind her and unhooked her bra and dropped it on the chair, on top of the morning’s trousers. She had a tan line from a summer of uniform sleeves, and above it she was pale. She let him look. She looked back at him." },
    { t: 'p', text: "“Slower than that,” she said, when he reached for her belt. “I’m up at six. That’s hours.”" },
    { t: 'p', text: "So he was slow. He kissed her standing up, and her throat, and the hollow over her collarbone. He bent and took her nipple in his mouth, and she put a hand on the back of his head and kept it there. When he got her jeans open she stepped out of them herself, and out of her underwear, and folded neither." },
    { t: 'p', text: "The bed was the trouble. It was a dormitory twin, a hand wider than a stretcher, shoved up against the cinderblock, and he was six feet one. Hannah looked from it to him as she would have looked at a patient and a doorway." },
    { t: 'p', text: "“You’re on the wall side,” she said. “I’m not getting pinned to that.”" },
    { t: 'p', text: "He lay down on the wall side. His feet went off the end. He turned to make room for her, and his elbow hit the cinderblock like a mallet. There was a pause. Then from the other side of the wall somebody knocked back, twice, quite politely." },
    { t: 'p', text: "Hannah laughed. She laughed out loud, once, with her whole chest, standing naked on a dormitory rug with her hand over her mouth. He had heard it once in August, at a treadmill. This one was bigger." },
    { t: 'p', text: "“She’s got a practical at eight,” she said, when she could. “Be a good neighbor.”" },
    { t: 'p', text: "She got onto the bed on her back and drew her knees up. “Your mouth,” she said. “Then you.”" },
    { t: 'p', text: "He knelt on the rug and pulled her to the edge of the mattress by the hips, and put his mouth on her. She was wet already. She tasted of salt, and of her. He knew where to go, and he went there slowly, and she told him anyway. She did it in clauses, as she did everything. “There.” And, a while later, “Flat. The flat of your tongue. Stay.” He stayed. Her thighs came in against his ears, so that the banjos went away and came back. She had one heel braced on the bed rail and the back of her own wrist against her mouth, for the wall. She came like that, quietly and hard, with her hips coming up off the blanket and all her breath going out through her nose." },
    { t: 'p', text: "She lay a moment. Then she reached over her head without looking, opened the desk drawer, and handed him a condom." },
    { t: 'p', text: "“Wall side,” she said. “On your back. It’s the only way this bed works.”" },
    { t: 'p', text: "He lay back with the cinderblock cold against his shoulder. She knelt over him and took his cock in her hand. She held it a moment, hard and familiar, with her thumb against the underside of it. Then she fitted him to her and sank down, slowly, the whole way, with her eyes open. She breathed out. She put one palm flat on the wall over his head." },
    { t: 'p', text: "She rode him in no hurry at all. There was not room for anything else, and it turned out that nothing else was wanted. His hands were on her hips, and then on her breasts. Then she took one of them by the wrist and brought it down between them and put his thumb where she wanted it. “Hand,” she said. “Small. Like that. Don’t speed up when I do.”" },
    { t: 'p', text: "He did not speed up when she did. He watched it come up through her: the flush across her chest, and her mouth opening, and the hand on the wall closing into a fist. She came the second time bearing down on him with all her weight. He felt it go through her and close on him. That finished it for him. He came inside her with his head back against the wall and her forehead down hard on his. Neither of them made a sound that would have troubled a girl with a practical at eight." },
    { t: 'p', text: "It was good, and it was friendly. Nothing in it had needed getting past. A little more than a day earlier, in a parked car on a county road, his hands had not been steady. They were steady here. He did not set the two nights side by side. They were not made of the same thing, and he knew that the way a carpenter knows a level from a plumb line. He had never had to ask himself which one he wanted in his hand." },
    { t: 'p', text: "She lay along him afterward, because there was nowhere else on the bed to lie, with her knee across his thighs and the blanket pulled up from the foot. The album had come round to the one about the cave. A man was promising at the top of his voice that he would hold on to hope." },
    { t: 'p', text: "“I had a man on Tuesday,” she said, into his shoulder. “On the floor at the hospital. Eighty-one. I took his pressure, and he told me that I had cold hands and a kind face, and that at my age I ought to pick one.”" },
    { t: 'p', text: "“Which did you pick?”" },
    { t: 'p', text: "“I went and ran my hands under the hot tap. Then I came back and took it again, and it was eight points lower.” He felt her smile against him. “I’m charting that. Nobody’s going to let me, but I’m charting it.”" },
    { t: 'p', text: "He asked her what the man was in for, and she told him, and what they were going to do about it, and she told him that too, in order, with the doses. It took a while. He liked hearing it. He had liked hearing her explain things since before either of them could drive, and none of this had ever touched that." },
    { t: 'p', text: "In Carmel she had always counted at once. Tonight she had let most of an album go by first. Then she put two fingers under his jaw in the dark, and her lips moved." },
    { t: 'p', text: "“Sixty-four,” Hannah said. “You’re paid up.”" },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'if', cond: "f.s6HannahAsked === true", then: [
      { t: 'p', text: "She took her fingers away and turned onto her back, as far as the bed allowed. She spoke to the ceiling tiles. He had asked her on a back porch, and she finished what she had started there." },
      { t: 'p', text: "“By Halloween you won’t be single by my rule. I’m not grading that either.”" },
      { t: 'p', text: "He lay and looked at the same tiles. Her rule had always counted talking. He went through the people he talked to, and he did not get very far before he stopped." },
      { t: 'p', text: "“Okay,” he said." },
      { t: 'p', text: "“It’s fine. It’s how it ought to go.” She yawned, hugely, like a person who has been up since a clinical. “Set an alarm. I’m up at six.”" },
      { t: 'set', fx: { flag: { s6HannahHalloween: true } } }
    ], else: [
      { t: 'p', text: "She took her fingers away. On a back porch she had offered him a thing once, and he had put his phone in his pocket. She did not offer it again here." },
      { t: 'p', text: "“Set an alarm,” Hannah said. “I’m up at six.”" }
    ] },
    { t: 'p', text: "He set it. She was asleep inside a minute, on his arm, as she always was. He lay awake a while longer on eleven inches of mattress, with a wall at his back, and then he was not awake either." },
    { t: 'card', kind: 'time', text: "6:10 AM" },
    { t: 'p', text: "She had beaten the alarm and switched it off. When he woke the window was gray, and she was gone, and so were the towel off the wardrobe door and the bucket with her soap in it. Down the hall a shower was running." },
    { t: 'p', text: "He dressed. On the desk she had put a granola bar on top of his wallet. There was no note with it. The granola bar was the note. He ate it, and stood in front of her dresser to do his collar, and the card was at the level of his eyes." },
    { t: 'p', text: "*me: 8.*" },
    { t: 'p', text: "Her pen was on the dresser under it, the blue ballpoint, lying with its clip up. There was a hand’s width of white card under her line." },
    { t: 'choice', id: 's6e04c13_card', style: 'action', prompt: "The card on her mirror. *me: 8.* Her pen. The shower still running down the hall.", options: [
      { tag: 'Answer it', text: "Under her line, write: *you: counted.*",
        fx: { flag: { s6HannahNote: 'counted' }, log: "Sat Sep 25. Before I left Forest I wrote under the line on Hannah’s card: you: counted." },
        blocks: [
          { t: 'p', text: "He took the card out of the frame and wrote under her line in her pen, small, to match. *you: counted.* He did not know for certain what he meant by it. He knew that she had put two fingers on him every time, for longer than he could date, and had said the number aloud. He knew what it was to be on the far end of that." },
          { t: 'p', text: "He put the card back in the corner of the frame, and the pen back with its clip up." }
        ] },
      { tag: 'Sign it', text: "Under her line, write: *8 holds.*",
        fx: { flag: { s6HannahNote: 'eight' }, log: "Sat Sep 25. Before I left Forest I wrote under the line on Hannah’s card: 8 holds." },
        blocks: [
          { t: 'p', text: "He took the card out of the frame and wrote under her line in her pen, small, to match. *8 holds.* There was a word that he would rather have used. She had let him use it once, in August, and had told him that once was the lot. So he reported it instead, as a man reports on a footing after the first frost." },
          { t: 'p', text: "He put the card back in the corner of the frame, and the pen back with its clip up." }
        ] },
      { tag: 'Leave it', text: "Square the card against the frame. Write nothing.",
        fx: { flag: { s6HannahNote: 'blank' }, log: "Sat Sep 25. Before I left Forest I squared Hannah’s card against the mirror frame and wrote nothing on it." },
        blocks: [
          { t: 'p', text: "He did not pick up the pen. It was her number. She had told him so in August, in a basement, in four words." },
          { t: 'p', text: "The card sat a little crooked in the corner of the frame. He put two fingers on it and squared it, top edge to the wood, as a person squares an envelope on a hall table. He did not know where he had got that from." }
        ] }
    ] },
    { t: 'p', text: "He was gone before the shower stopped. He went down by the fire stairs, seven flights of painted concrete, and out a door that locked behind him. It was a gray, cool morning. To the north, over the stadium lots, somebody already had a grill lit." },
    { t: 'card', kind: 'time', text: "7:00 AM · Forest Quad, B 714" },
    { t: 'p', text: "Hannah Reyes stood in front of her mirror in the navy polo, tucked in, with her hair still wet and tied back. The radio was on her belt. The bed behind her was made." },
    { t: 'p', text: "She took the card out of the corner of the frame." },
    { t: 'if', cond: "f.s6HannahNote === 'counted'", then: [
      { t: 'p', text: "There was a line under hers, in her own pen and not in her hand. *you: counted.* She read it. She read it again. “That’s not a number,” she said, to the room. She did not sound as though she minded." }
    ] },
    { t: 'if', cond: "f.s6HannahNote === 'eight'", then: [
      { t: 'p', text: "There was a line under hers, in her own pen and not in her hand. *8 holds.* She read it. He had kept off the one word that he was not allowed. She noticed that before she noticed anything else about it." }
    ] },
    { t: 'if', cond: "f.s6HannahNote === 'blank'", then: [
      { t: 'p', text: "There was nothing under her line. The pen had not moved. But the card had been square to the frame when she reached for it, and she had not left it square. She knew who squared things. She had met his mother." }
    ] },
    { t: 'p', text: "She turned the card over." },
    { t: 'p', text: "The old side was still there, as she had written it in March. *me: 6.* She looked at it without any trouble. It was a chart note on a patient who had since been discharged." },
    { t: 'p', text: "She picked up the pen. She took the cap off with her teeth, and held the card flat on the dresser with two fingers, and held the point a quarter inch over the white under the six. Last night she had watched a girl feed a boy a pretzel without looking at him. She had put two fingers on that girl’s wrist and read a number off it, and she had told the girl the number, and nobody else." },
    { t: 'p', text: "The pen stayed where it was." },
    { t: 'p', text: "On her belt the pager went, two tones and a rattle against the radio. She capped the pen. She had not written anything." },
    { t: 'p', text: "She put the card back in the corner of the frame with the eight side out, and picked up her jacket, and went to work." }
  ],
  next: 'stinger'
});
