// S4E10 side_gate — "A Yard" — TIER-1 (Wes/Caroline). Lambda Nu, the back yard, Sat Apr 24, 11:40 PM – Sun 12:48 AM. Wes, Caroline, Ruth Ann.
// She left Zeta's biggest night an hour and a half early; she has STOPPED with one hand on the latch; she observes. c12 s4e10c12_gate
// (waved | waited): she stays where she is for the same long moment on both; the composed face. ADDENDUM 9: the deeper reason is
// BEHAVIOR ONLY (Ruth Ann, him, the street; the latch, the lavalier, the coat). She stays; comes over later (Rhett, a water, Teo's
// lights): "Kincaid. Ruth Ann. Who is winning." Friendly, correct, nothing extra: a yard of air; the public "Kincaid"; funny twice,
// not looking at him; keeps the count on a program. "Loud. Well attended." / "You left early." / "I did." Ruth Ann sees all of it
// and changes nothing. 12:45: "I assume we are all going to the same building." (first plural of the night).
// NEVER: a jealous or cutting line; "Wes"; her explaining; Reid named by her; a touch; her leaving alone; Wes naming the difference;
// Ruth Ann apologizing or retreating. No aftermath sentence (behavior only). Her interior is never written.
// Flags: sideGate, carolineCooler, s4e10Gate. Stats: caroline.jealous +1 (cap 25).
// SECOND PASS: the chair (Dobrowski asleep in it; she saw it from the gate); the pencil that was going to sign the half-sheet (in his wallet; stays).
PART('side_gate', {
  title: "A Yard",
  location: "Phi Lambda Nu · the back yard",
  time: 'Sat Apr 24, 2010 · 11:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She was in the side gate." },
    { t: 'p', text: "It was a chain-link gate in the hedge, on the driveway side, and nobody used it but the brothers who took the trash out. She stood in it in a navy dress and her pearls, with the camel coat over her shoulders. The hem of the coat was still dark from the afternoon. She had a red cup in her hand with Zeta’s letters on it in marker. It was full to within an inch of the rim. She had carried it across Jordan and up a driveway without drinking from it." },
    { t: 'p', text: "Across the street her boyfriend’s house was having its biggest night of the year, and would be at it for another hour and a half. She had left it and come here." },
    { t: 'p', text: "She had stopped. Her other hand was on the latch, and the gate was open about a foot. Wes did not know how long she had been standing there. It had been long enough. From the gate she could see the whole yard under Teo’s lights. She could see the bench, and the two cups on it. She could see Ruth Ann turned toward him with her hand flat on the table. She would have heard the laugh, and the one before it." },
    { t: 'set', fx: { flag: { sideGate: true } } },
    { t: 'choice', id: 's4e10c12_gate', style: 'action', prompt: "*She has not come in. She has not gone.*", options: [
      { tag: 'Reach', text: "Lift a hand.",
        fx: { flag: { s4e10Gate: 'waved' }, log: "Sat Apr 24, race night. Caroline left Zeta early and stopped at our side gate. I lifted a hand. She stayed where she was a while before she came in." },
        blocks: [
          { t: 'p', text: "He lifted a hand. It was not much of a wave. It was just his hand off the bench, open, where she could see it." },
          { t: 'p', text: "She saw it. She inclined her head to it, a small exact nod, such as one gives a person across a lobby. She did not come in." }
        ] },
      { tag: 'Wait', text: "Let her decide.",
        fx: { flag: { s4e10Gate: 'waited' }, log: "Sat Apr 24, race night. Caroline left Zeta early and stopped at our side gate. I let her decide. She stayed where she was a while before she came in." },
        blocks: [
          { t: 'p', text: "He did not move. He kept his hands where they were, on his knees, and looked at her across the yard. It was her gate to come through or not." },
          { t: 'p', text: "She knew that he had seen her. She did not signal anything. She did not come in." }
        ] }
    ] },
    { t: 'p', text: "She stayed exactly where she was. It went on for some time. Beside him Ruth Ann was telling Teo that the table was not level, and that he might ask a hen. She had not looked round." },
    { t: 'p', text: "The face in the gate was the composed one. He had been shown it across rooms all year. It had not been pointed at him since February. He had forgotten how complete it was. There was nothing on it to take hold of." },
    { t: 'p', text: "So he watched the rest of her. Her eyes went to Ruth Ann and stayed there a moment. They came to him. Then she turned her head and looked back down the driveway, toward the street she had just crossed, where the bass was coming from. Her hand came off the latch. It went up to her throat, to the little gold chain with the two letters on it, and touched it. It came away from that as well. She reached up with both hands and settled the coat on her shoulders, squarely, as a person does at the door of a room where she means to be polite." },
    { t: 'p', text: "He remembered a dark path and a voice he had never heard, and did not follow the thought anywhere." },
    { t: 'p', text: "She pushed the gate the rest of the way and came in. She latched it behind her." },
    { t: 'p', text: "She did not come to the bench. She went to the porch steps first, where Rhett was holding court in the silk robe. Rhett rose and kissed the air beside her and opened the legal pad. Wes could not hear it. He knew it was the Kappa seat’s tab, which Rhett had been running since March and reciting to her in installments. She gave him four full minutes. She took a bottle of water from the tub on the table and thanked the pledge who was minding it. She set the red cup down beside the tub and did not pick it up again. She stopped under the string lights and said something to Teo with her head tipped back. Teo went the color of his jersey and pointed out which strand he had fixed himself." },
    { t: 'p', text: "Then she came over." },
    { t: 'p', text: "“Kincaid. Ruth Ann. Who is winning.”" },
    { t: 'p', text: "“We are,” Ruth Ann said. “Twice. We have retired.”" },
    { t: 'p', text: "“Undefeated. Then I’ve arrived in time for the memoirs.”" },
    { t: 'p', text: "It was a picnic bench, eight feet long. Ruth Ann sat in the middle of it. Wes was on her left. Caroline sat down at the far end, on Ruth Ann’s right, and arranged the coat. That left a yard of air between herself and anybody. It was the old rule, from the fall. Nobody had kept it since March. Every day this week she had come to him a little more openly than the day before. Tonight she sat as she would have sat in a pew. She had the water bottle in both hands in her lap. The chair he had held for her since Friday was behind her, under the maple, with Dobrowski asleep in it. It was in plain sight of the gate." },
    { t: 'set', fx: { flag: { carolineCooler: true } } },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "The “Kincaid” had been the public one. It had every letter and no weather. He had heard the other all week. He had not known there were two until he heard this one again." },
    { t: 'p', text: "“Explain it to me,” she said to Ruth Ann. “I have seen it done at a distance. I’ve never had it from a champion.”" },
    { t: 'p', text: "“There are ten cups at each end. You throw a ball. If it goes into a cup, the other side must drink the cup, and it is taken away.” Ruth Ann considered. “So the better you are, the less the other people can do about it. It is not a kind game. I am very good at it.”" },
    { t: 'p', text: "“She throws underhand,” Wes said. “Like she’s setting something on a shelf.”" },
    { t: 'p', text: "“I have thrown feed to hens,” Ruth Ann said. “I told them so.”" },
    { t: 'p', text: "“So the reward for accuracy is that someone else is made to drink,” Caroline said. “That is the first argument for a sound education I’ve heard on this street.” She said it to Ruth Ann. Ruth Ann laughed again. Caroline smiled at her, and the smile was real. Then she looked at the table. She did not look at him at any point while she was being funny. She had not once been funny this week without looking to see whether it had landed." },
    { t: 'p', text: "Teo was re-racking. He had filled both ends with water this time, on the risk manager’s standing order, and he wanted a rematch. He held a ball out to Caroline across the yard." },
    { t: 'p', text: "“No. Thank you, Mr. Villarreal. The desk will keep the count.”" },
    { t: 'p', text: "She kept it. She took a race program out of her coat pocket, wrinkled from the afternoon. She turned it to the blank back and produced the pencil. It was the one from the bleachers, the one that had been going to sign a half-sheet. The half-sheet was in his wallet. He left it there. Wes and Ruth Ann played Sully and Teo one more time and won it. Caroline sat on the end of the bench with her ankles crossed and made a mark for every cup, in two columns under two headings. She called the score when asked, and she was never wrong. She said “Well thrown” to Ruth Ann twice. She told Sully that his form was sound and his luck was not. Sully was delighted and repeated it to the yard. It was the politest thing Wes had ever seen. He could not have said what was wrong with it." },
    { t: 'p', text: "He came back and sat down between throws." },
    { t: 'p', text: "“How was the thing?” he said. “At Zeta.”" },
    { t: 'p', text: "“Loud. Well attended.”" },
    { t: 'p', text: "“You left early.”" },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "She made a mark on the program. Sully had hit the rim and gone in. That was all Wes was going to get. She did not say that she had come as she had said she would. She had said it on Friday, and again under a grandstand, and a third time was not her way. Three hours ago he had sat on the front porch and looked at the lit house across the street. He would have given a great deal for exactly this. Now she was here, a yard off, with a pencil. He did not look at the yard between them. It was there anyway." },
    { t: 'p', text: "Ruth Ann saw all of it. She did not miss things; it was how she had been raised. She watched Caroline keep score. She looked at the column of marks, and at the hand that was making them, even and small. Then she looked at her own cup, which had water in it. She did not move over. She did not go quiet, and she did not get louder. She threw when it was her turn, and it went in. When Wes said something that struck her as funny, half a second late, she laughed at it exactly as she had before the gate opened." },
    { t: 'p', text: "At a quarter to one Caroline stood up. She folded the program in half along the score and put it in her pocket with the pencil." },
    { t: 'p', text: "“I am going home,” she said. “I assume we are all going to the same building.”" },
    { t: 'p', text: "It was the first plural she had used all night." }
  ],
  next: 'decided'
});
