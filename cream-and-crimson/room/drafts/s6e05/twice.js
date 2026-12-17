// S6E05 twice — "Twice" — TIER-1 ★ (DECISIONS S6E05-10, S6E05-15 / REV-5: Thursday, the pledges' first dinner, Reid away, the letter on his back). Group A. sc 12, target 2,400.
// Thu Sep 30, 2010, 4:00 PM to Fri Oct 1, 12:35 AM. Lambda Nu: the kitchen; the long table and the front room; Jordan at eleven; call #150 at 12:20 AM.
// m10 s6e05m10_chore (help | ask | leave) -> s6OwenChore, s6e5Chore. owen.trust does NOT move here (the +1 was Monday).
// The house night is the Lolla register for three hours in front of thirty Lambdas; NO KISS; Reid is in Indianapolis at a Zeta's twenty-first.
// KNOWLEDGE FIX vs the sheet: Lincoln's title for Caroline is "Ambassador" (Wes is "Counsel"); Caroline calls him "Mr. Zhou" / "the Statistician".
// She asked on Tuesday for Lincoln's eleventh item; she collects it here (new; his own answer).
// Rhett: "The Desk is being used as a desk." (new variation of his own coinage; he never says "dog"). Kasia: "Heard you barked." / "It was the right tree. Don't make a habit."
// Hamilton at ten, public: "It is ten." Call #150 (hers; calls.count +1; thirteen minutes): the film tomorrow; "About Tuesday. I meant each of the three sentences..."
// NEVER: the three sentences repeated or quoted; Reid present; Kasia's threat or list restated; a kiss at the house; Keegan saying anything about Monday;
//   any other night of this week in Wes's head; a contraction from Caroline; "Wes" from her.
PART('twice', {
  title: "Twice",
  location: "Lambda Nu · the kitchen, the long table, the front room",
  time: 'Thu Sep 30, 2010 · 4:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Owen Renner was on his knees on the kitchen floor with his tie tucked into his shirt between the second and third buttons. He had the lid off the grease trap. He had a putty knife, a bucket, and a roll of the brown paper towels, and he was working along the inside wall of the trap in short strokes, the way a man scrapes a boat." },
    { t: 'p', text: "He had done it at noon. Wes knew that, because the whole house knew it. Drew Lindquist was pledge educator this fall. He had come through the kitchen at ten past twelve, and had looked down into the trap for about one second, and had said, “Again.” Then he had gone to class." },
    { t: 'p', text: "So Owen was doing it again. He had not asked anybody why." },
    { t: 'choice', id: 's6e05m10_chore', style: 'action', prompt: "A pledge of three days, on his knees at a grease trap he cleaned four hours ago. You were on your knees at it yourself, a year back.", options: [
      { tag: 'Help', text: "Get a second brush.",
        fx: { flag: { s6OwenChore: 'help', s6e5Chore: 'help' }, log: "Thu Sep 30, the kitchen. Owen was cleaning the grease trap a second time. I got a brush and got down there with him." },
        blocks: [
          { t: 'p', text: "There was a second brush under the sink, behind the bleach. Wes got it, and rolled his sleeves, and got down on the tile on the other side of the trap." },
          { t: 'p', text: "“You’ll get me in trouble,” Owen said. He did not look up, and he did not stop." },
          { t: 'p', text: "“I outrank the trouble.”" },
          { t: 'p', text: "“Is that true?”" },
          { t: 'p', text: "“I’m risk manager. Grease is a risk.” He took the far wall. It was clean already. It had been clean at noon. “I did this one last fall.”" },
          { t: 'p', text: "“Twice?”" },
          { t: 'p', text: "“Once. But Tack watched.”" },
          { t: 'p', text: "Owen laughed, down into the trap, and it came back up at them off the steel. They did the baffle. When Drew came through at five he looked at the trap, and at the two of them, and at the second brush. He said, “Good,” to Owen only, and he let the rest of it go." }
        ] },
      { tag: 'Ask', text: "“Twice?”",
        fx: { flag: { s6OwenChore: 'ask', s6e5Chore: 'ask' }, log: "Thu Sep 30, the kitchen. Owen was cleaning the grease trap a second time. I asked him about it." },
        blocks: [
          { t: 'p', text: "“Twice?” Wes said, from the doorway." },
          { t: 'p', text: "Owen sat back on his heels. He wiped the putty knife on a paper towel, both sides, before he answered." },
          { t: 'p', text: "“He said again. I figure there’s a reason or there isn’t, and it’s the same trap either way.” He looked down into it. “If there’s a reason, I’ll find it down here. If there isn’t, then I’ll know that about him, and that’s worth an hour.”" },
          { t: 'p', text: "Wes thought it was the best answer to it that he had ever heard. He had been a pledge himself and had never once come up with it. He said so. Owen went a little red and bent to the trap again." }
        ] },
      { tag: 'Leave him to it', text: "Leave him to it.",
        fx: { flag: { s6OwenChore: 'leave', s6e5Chore: 'leave' }, log: "Thu Sep 30, the kitchen. Owen was cleaning the grease trap a second time. I left him to it." },
        blocks: [
          { t: 'p', text: "Wes left him to it. He got a glass of water at the far sink and drank it there and kept out of it. A man was entitled to do a thing over with nobody standing in the door." },
          { t: 'p', text: "He was at the long table with the risk binder at five when Drew came back through. He could see the kitchen from there. Drew stopped over the trap and looked down for one second, as he had at noon." },
          { t: 'p', text: "“Good,” Drew said." },
          { t: 'p', text: "“It was good at noon, sir,” Owen said. He said it mildly, from his knees, and he looked Drew in the face while he said it." },
          { t: 'p', text: "Drew very nearly smiled. Wes saw him decide against it. He nodded once, slowly, the way a man nods when a thing has gone the way he had hoped it would. Then he went upstairs." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "8:00 PM" },
    { t: 'p', text: "Thursday was the house’s own night, and this was the first one with pledges in it. There were six of them at the foot of the long table in neckties. Rhett Strand was at the head of it in the silk robe over a shirt and tie of his own. He was carving a ham that nobody had asked him to carve." },
    { t: 'p', text: "Caroline came down the hill at eight with Kasia and Bernie. No Zeta was with them. Jalen Mayfield asked about that, as he had asked the Monday before last, because he was a freshman and had not learned." },
    { t: 'p', text: "“Reid is in Indianapolis,” she said, taking off her coat. “A young man of his house is twenty-one as of midnight, and is to be toasted. There is a limousine. I counseled against it.”" },
    { t: 'p', text: "She handed the coat to Wes without looking to see whether he was there. He was there. She put her arm through his, and that was how things stood until eleven. He had counted thirty Lambdas in the house. They had seen it on a Monday and on a Friday, and on most of the days between. Not one of them turned his head any longer. Bernie went to see about the ham." },
    { t: 'p', text: "She took him down to the foot of the table first. The pledges stood up, all six, in a clatter of chairs." },
    { t: 'p', text: "“Mr. Zhou,” she said, and held out her hand." },
    { t: 'p', text: "“Ambassador.” Lincoln shook it once, firmly." },
    { t: 'p', text: "“Mr. Renner.” She shook Owen’s too. Owen had scrubbed his hands until they were pink. “I am told that you have each written the chapter a letter. I should like to see the Statistician’s. I have a professional interest.”" },
    { t: 'p', text: "“It is two pages,” Lincoln said. “I was advised to keep it to one. I took the advice under consideration.” He drew it from his inside pocket. It was folded in thirds and it was typed." },
    { t: 'p', text: "She read it standing. She read the first page straight down, with her lips closed, and turned it. A third of the way down the second page her right hand came out from her side, palm up, and waited there. She did not look away from the letter." },
    { t: 'p', text: "Wes put a pen in it. It was the Sheaffer. He had it out of his shirt pocket before he had thought about it at all." },
    { t: 'p', text: "She took him by the shoulder with her other hand and turned him around. She laid the second page flat between his shoulder blades. He felt the nib come down through the paper and his shirt. It made one stroke, short and level, left to right. The pen lifted. She kept her hand flat on the page a moment longer, reading on." },
    { t: 'p', text: "Rhett was going by with a platter in each hand. He did not slow down." },
    { t: 'p', text: "“The Desk,” he said to the room, “is being used as a desk.”" },
    { t: 'p', text: "Thirty men laughed, and then they went back to the ham. She turned Wes around again by the same shoulder and gave him his pen." },
    { t: 'p', text: "“I have struck one adverb,” she told Lincoln. “*Humbly.* You have not done a humble thing since I have known you, and I should be sorry to see you begin in writing.” She folded the letter in thirds along his creases and handed it back. “You may keep the rest. It is good. I had hoped to find more.”" },
    { t: 'p', text: "“I will have it retyped.”" },
    { t: 'p', text: "“You will not. Send it with the line through. Let them see that it was edited.” She looked at him. “I am told that you had eleven reasons for signing, and I have been given only the first. I should like the eleventh.”" },
    { t: 'p', text: "Lincoln considered whether the request was in order. He looked at Owen, who was looking at his shoes." },
    { t: 'p', text: "“Item eleven,” he said, “is that Mr. Renner was going to say yes. I did not care to read about it afterward.”" },
    { t: 'p', text: "“Ah,” said Caroline. “I had thought that he would save the true one for the end.” She pressed Wes’s arm once, above the elbow, where nobody could see her do it." },
    { t: 'set', fx: { flag: { s6HouseThursday: true, s6e5Thursday: true } } },
    { t: 'p', text: "She ate at the long table, at his left, where a chair had been kept. Nobody had been told to keep it. She took the roll off his plate and buttered it and gave him back half. She cut his ham into her own portion and ate it with his fork while she told Sully what was wrong with the Tribune’s front page. Under the table her foot was hooked around his ankle." },
    { t: 'p', text: "One of the freshmen had stopped eating to watch. He was a pledge called Nate, three days in the house, and he looked from her hand to Wes’s fork and back again with his mouth a little open. Teo leaned across and tapped the table in front of him with two fingers." },
    { t: 'p', text: "“Eat your ham,” Teo said, low. “That’s been going on since before you got here. We don’t know what it is either. We just set a place for it.”" },
    { t: 'p', text: "Nate ate his ham." },
    { t: 'p', text: "The pledges were made to sing for their supper, which on a Thursday meant the news. Drew stood behind the far sofa, as presidents stand, and asked Jalen Mayfield to name both candidates for Indiana’s open seat in the United States Senate." },
    { t: 'p', text: "Jalen had one of them. He had “Coats,” and then he had a long look at the ceiling." },
    { t: 'p', text: "“Ellsworth,” said Keegan Wendt, beside him. Keegan had not looked at Wes since he sat down. He looked at him now, across the ham, for about a second. Wes looked back. Nothing happened, and Keegan reached for the rolls." },
    { t: 'p', text: "“Coats by nine,” Lincoln said. He had a card out and was keeping score of his own pledge class on it. “I have said so since August. I have had no reason to revise.”" },
    { t: 'p', text: "“One of them has held the seat before and would like it back,” Caroline said, from the arm of the sofa. “The other is a sheriff. I do not say which I prefer. I say that only one of them has ever had to knock on a door at night.”" },
    { t: 'p', text: "“Nine,” said Lincoln." },
    { t: 'p', text: "“I did not dispute the figure, Mr. Zhou. I disputed the taste.”" },
    { t: 'p', text: "“The Ambassador’s objection is entered under taste,” Lincoln said, and wrote something very small in the corner of the card." },
    { t: 'p', text: "Wes went for drinks. Kasia Kowalczyk was at the table by the stairs, filling two cups from the ginger ale, because it was a dry night by the binder. She had her camera at her wrist with the cap on. She did not look at him. She watched the second cup fill." },
    { t: 'p', text: "“Heard you barked,” she said." },
    { t: 'p', text: "“I heard that too.”" },
    { t: 'p', text: "“It was the right tree.” She screwed the cap back on the bottle. “Don’t make a habit.”" },
    { t: 'p', text: "She took the two cups and went. She gave him no more of a verdict than that, and she did not make him stand and wait for it. A week ago on a side porch she had read him a list. Tonight she had added a line to it in his favor, and it had cost her twelve words. He did not think that she had enjoyed it. He thought that it had been exact." },
    { t: 'p', text: "The front room filled up after the dishes. Somebody had a ball game on with the sound off. Wes had the armchair by the lamp, and Caroline had the arm of it, with her feet on the cushion beside his leg. She was arguing with Teo about whether a ham could be said to have been carved if no two slices were the same thickness. Sully was on the floor in Tack’s blue cap. Bernie had found the cookies." },
    { t: 'p', text: "At ten she stopped in the middle of a sentence to Teo. She reached down and took Wes’s left wrist, and turned it up on her knee, under the lamp." },
    { t: 'p', text: "“It is ten,” she said." },
    { t: 'p', text: "He wound the Hamilton there, in the front room of his own house, with her fingers resting on the strap. He gave it twenty turns. Teo waited for the rest of her sentence. Sully looked at the crown going around and pulled the cap down a quarter inch. Nobody else looked at all. When Wes had finished she let the wrist go and took up the sentence at the word where she had left it." },
    { t: 'p', text: "They walked them home at eleven, the house walking the house. Sully and Rhett and Wes went up the hill with Kasia and Bernie and Caroline, and Rhett recited a menu from memory, course by course, to nobody. Wes had her arm, and her arm was all that he had. At the Kappa Rho steps she took it back and said, “Goodnight, Kincaid,” and went up between the other two. He had expected nothing at that door, and he got nothing." },
    { t: 'card', kind: 'time', text: "Fri Oct 1 · 12:20 AM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Fri 12:20 AM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He was in bed with the lamp off. He had the phone to his ear before it had finished its first ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“I am in bed, and the door is shut. That is where I am.”" },
    { t: 'p', text: "“Where I am,” he said, “the third floor, with the window open.”" },
    { t: 'p', text: "“Then we have both been accounted for.” He could hear a sheet move. “Mr. Zhou’s letter is good. I did not say so strongly enough in front of his friends, because he would have minded it. You may tell him tomorrow that I said it twice.”" },
    { t: 'p', text: "“He’ll minute it.”" },
    { t: 'p', text: "“I am counting upon that.” She was quiet a moment. Jordan was quiet too, outside his window. He could hear a single car on it, a long way down. “Tomorrow I am to see a film with Reid. The early show. I am told that it is about a lawsuit. I expect to enjoy the lawsuit.”" },
    { t: 'p', text: "“Half the row’s going.”" },
    { t: 'p', text: "“Then I shall see you across a lobby, and I shall nod. You will know what the nod is worth.”" },
    { t: 'p', text: "“I know what it’s worth.”" },
    { t: 'p', text: "They talked for ten minutes more. They talked about whether Lincoln’s nine was a forecast or a wish, and about what a sheriff knows that a senator does not. She said that Bernie had come home with six cookies in a napkin and an account of the ham. Then she stopped. The line stayed open, and he could hear her breathing. He knew that she was choosing where to begin a sentence." },
    { t: 'p', text: "“About Tuesday,” she said." },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“I meant each of the three sentences. I should not like you to keep only the first.”" },
    { t: 'p', text: "He lay still in the dark. He had been carrying the three of them for two days, in order, like something that would spill. He had thought that he was carrying them alone." },
    { t: 'p', text: "“I kept all three,” he said." },
    { t: 'p', text: "“Good.” Her breath went out. “Then I shall sleep.”" },
    { t: 'p', text: "She did not hang up. She waited, as she had lately begun to wait, for him to say it first." },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "The call had lasted thirteen minutes. He set the phone on the desk beside the nail with the blue tape on it, and lay back, and left the window open." }
  ],
  next: 'opening_night'
});
