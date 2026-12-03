PART('cut_after', {
  title: "Yet",
  location: "Bloomington Hospital · the emergency department",
  time: 'Sat Nov 14, 2009 · 6:05 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'card', kind: 'location', text: "Zeta Chi · a second-floor bathroom · 2:10 AM" },
      { t: 'p', text: "Black and white tile, a claw-foot tub nobody had bathed in since the Johnson administration, a window painted shut. The house had gone quiet below. Somebody was still running the dishwasher in the kitchen, for something to do." },
      { t: 'p', text: "Garrett Strickland sat on the edge of the tub in his gray quarter-zip with the flag pin on it. There was not a mark on him. He had checked, in the mirror, twice, the way you check a car you have just been told you were nearly hit in." },
      { t: 'p', text: "He had his BlackBerry in both thumbs. He typed slowly, which was not how he typed." },
      { t: 'p', text: "*To:* the risk-management office of the national headquarters of Phi Lambda Nu, at an address he had found on the second page of a search." },
      { t: 'if', cond: "f.nine === 'blank'", then: [
        { t: 'p', text: "*Subject: A member’s failure to answer Question 9.*" },
        { t: 'p', text: "*I write as a neighbor of your Indiana chapter. It has come to my attention that a member of your 2009 associate class may have declined to answer Question 9 of your risk form, and that your chapter accepted it that way.*" }
      ], else: [
        { t: 'p', text: "*Subject: A member’s answer to Question 9.*" },
        { t: 'p', text: "*I write as a neighbor of your Indiana chapter. It has come to my attention that a member of your 2009 associate class may have answered Question 9 of your risk form inaccurately.*" }
      ] },
      { t: 'p', text: "He read it over. He read it over again, the way he read a toast before a wedding, for the places where a listener might laugh at the wrong moment. There were none." },
      { t: 'p', text: "Downstairs a pledge was being told, gently, to go to bed. Across the street a porch light was on." },
      { t: 'p', text: "He did not press send. He had come for a police report. What he had got instead was a sentence, and a sentence kept. It could be sent on a Tuesday. It could be sent in December. It could be shown to somebody at breakfast and not sent at all." },
      { t: 'beat', text: "*Draft saved.*" }
    ], else: [
      { t: 'p', text: "A curtained bay with three walls of cloth and one of cinder block. On the gurney, Garrett Strickland, still in his khakis, in a paper gown he had not been able to tie." },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "His face had been cleaned and was no better for it. The nose was packed and taped. The left eye had shut on its own sometime after three. The jaw sat in a temporary wrap that went over the top of his head like a cartoon toothache. It would be wired on Sunday, when somebody who did that came in. Under the gown his ribs were a map of bruises, and on the tray table sat a plastic breathing gadget a nurse had told him to use every hour. Every breath went in short, through his mouth, around the wrap, with a small wet click on the way out." }
      ], else: [
        { t: 'p', text: "His nose was packed with gauze and splinted with tape, and both his eyes had begun, in the last hour, to go the color of plums. He held a paper cup of ice against his upper lip and breathed through his mouth." }
      ] },
      { t: 'p', text: "The gray quarter-zip lay at his feet in a clear plastic bag with a drawstring, like a thing in a lost-and-found. The flag pin was still on it. The blood on it had gone brown." },
      { t: 'p', text: "A police officer sat on a rolling stool beside the gurney with a notebook open on his knee. The hospital had called it in at a quarter to two, because hospitals do." },
      { t: 'p', text: "“Mr. Strickland. One more time. Who did this?”" },
      { t: 'p', text: "Out in the waiting area, under a television showing an infomercial for a knife, there was a bench bolted to the floor. It was the only bench in the room. Jimmy Calloway sat on it alone, with his elbows on his knees." },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "His cardigan was folded in his lap. It had been under a man’s neck on a staircase, and the inside of it was stiff and dark, and he had not let go of it since. He had driven Garrett here with both hands at ten and two, the whole way, at the speed limit." }
      ], else: [
        { t: 'p', text: "There was dried blood down the front of his cardigan, in a long brown streak, where a man had leaned on him getting into a car. He had driven here at the speed limit, the whole way, with both hands at ten and two." }
      ] },
      { t: 'p', text: "Nobody had told him to sit there. Nobody had told him to leave." },
      { t: 'p', text: "Reid Halloran came through the automatic doors at 5:58 with his hair wet and his coat open. He smelled of a soap that was not his. His BlackBerry was in his hand, and he had read all nine in the car, at a red light on Second Street. The last three had been one line apiece." },
      { t: 'p', text: "*I’m going to the house.*" },
      { t: 'p', text: "*Reid.*" },
      { t: 'p', text: "*I’m here.*" },
      { t: 'p', text: "He went past the bench without seeing who was on it. A nurse pointed him at a curtain." },
      { t: 'p', text: "“Garrett. Jesus. Jesus Christ.” It was real. It was all over his face, and it was about the right man. “*Who*—”" },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "Hutch was in the plastic chair in the corner of the bay, still in last night’s shirt. Pruitt was two curtains down with his shoulder being put back, and they could all hear it." }
      ], else: [
        { t: 'p', text: "Hutch was in the plastic chair in the corner of the bay, still in last night’s shirt, with his knee going." }
      ] },
      { t: 'p', text: "“Your girl handled it, man.” He said it low, for Reid, with a kind of awe. “She walked up the stairs and walked him right out. Like a dog.”" },
      { t: 'p', text: "Reid laughed. It came out of him startled, before he could stop it, and under it, plainly, was pride." },
      { t: 'p', text: "“*Care* did?”" },
      { t: 'p', text: "The officer’s pen had stopped. He looked at Strickland." },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "Strickland could not open his mouth. He held out his left hand, palm up, and after a moment the officer understood and gave him the pen. Strickland took the notebook onto his own knee. He wrote slowly, in capitals, because the hand was not his writing hand and the eye was not his good eye." },
        { t: 'p', text: "*I DIDN’T SEE WHO IT WAS.*" },
        { t: 'p', text: "Then he lifted his one open eye to Reid Halloran, laughing in the gap of the curtain, and it stayed there. He bent to the page again." },
        { t: 'p', text: "*YET.*" },
        { t: 'p', text: "He underlined it, twice, and handed back the pen." }
      ], else: [
        { t: 'p', text: "Strickland took the cup away from his lip. He spoke through the packing, carefully, a word at a time, the way a man walks on ice." },
        { t: 'p', text: "“I didn’t see who it was.”" },
        { t: 'p', text: "His eyes went past the officer to Reid Halloran, laughing in the gap of the curtain, and stayed there." },
        { t: 'p', text: "“Yet.”" }
      ] },
      { t: 'p', text: "The officer wrote that down too." }
    ] }
  ],
  next: 'cut_seen'
});
