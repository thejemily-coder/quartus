// S6E04 door_open — "In Print" — TIER-1. Group A. sc 12, target 1,600.
// Thu Sep 23, 2010, 8:30–9:35 PM. Lambda Nu, the porch, the library with the door open (the dictionary in the doorway; the long table).
// The column in print is the second "A Letter from Downstate" by E. Reade (The Lakefront Weekly, page eleven, the page as it ran, printed from a file),
//   carried inside today's IDS. Nobody in the house knows the byline; a sentence read aloud has none. (Sheet's "this morning's IDS, page four" corrected to canon.)
// m12 s6e04m12_line (first | last) -> s6e4Line. Public template only: chairs touching; her hand beside his and then on it. NO kiss. Door never shut.
// Rhett: "The Desk is in session." (to the porch; Jalen learns the term) and, to Wes, "You've stopped auditioning. It suits the building."
// CONTINUITY: Colin is in Wisconsin; the "registered event" question is DREW's (president) to his risk manager. Wes may not use her first name in this room (s6e02 ruling).
// The Pledge to America: this morning, a hardware store and lumber yard in Sterling, Virginia. Lincoln's line on it is saved for E5.
// NEVER: the door shut; a kiss; Kasia mentioned; Bailey mentioned; Friday mentioned; "Wes" from Caroline.
PART('door_open', {
  title: "In Print",
  location: "Phi Lambda Nu · the porch; the library, with the door open",
  time: 'Thu Sep 23, 2010 · 8:30 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She came up the walk at half past eight with a newspaper under her arm. Wes was in the front hall and saw it through the screen." },
    { t: 'p', text: "Rhett was on the porch in the silk robe, with a glass, in the chair that was not anybody’s. Jalen Mayfield sat on the top step with his knees together and his back straight. Bid night was four days off, and he sat as if somebody were grading it." },
    { t: 'p', text: "Rhett watched her as far as the bottom step. Then he spoke to the porch in general, to the rail and the two chairs with names on them and the moths at the light." },
    { t: 'p', text: "“The Desk is in session.”" },
    { t: 'p', text: "“Mr. Strand,” Caroline said, and came up the steps." },
    { t: 'p', text: "Jalen stood for her. He waited until the screen door had shut. “The desk,” he said. “Is that a nickname or an office?”" },
    { t: 'p', text: "“It is a jurisdiction, Mr. Mayfield,” Rhett said." },
    { t: 'p', text: "Jalen nodded slowly. Wes could see him putting it away with the rest: *The Desk. Caroline Whitlock. Kappa Rho.* The boy would have it right by breakfast and would never once ask what it meant." },
    { t: 'p', text: "She had gone down the hall ahead of him. Rhett came in for ice, or said that he had. He stopped by Wes at the foot of the stairs with the empty glass and looked at him. He had looked at him that way since a gate in Chicago, like a man who keeps a drawer. He spoke low." },
    { t: 'p', text: "“You’ve stopped auditioning,” Rhett said. “It suits the building.”" },
    { t: 'p', text: "He went on to the kitchen. It was the one thing he said. He had sat on the side steps on Friday with a cigarette and heard all of it, and he did not say a word about Friday." },
    { t: 'p', text: "The library had its lamp on. The dictionary was in the doorway, where she had put it herself two weeks ago, and where it had stayed. She had not taken the window seat. She had taken a chair at the long table and moved the next chair up against it, arm to arm, and she was sitting in the first one with the newspaper in front of her." },
    { t: 'p', text: "“Whitlock,” he said. It was the one room in the house where he was not permitted the other name." },
    { t: 'p', text: "“Kincaid. Sit down. It is Thursday, and it is in print, and this is your house. The door is open. I have kept to the rule in every particular but the order.”" },
    { t: 'p', text: "He sat. The chairs touched all the way along. The newspaper was today’s *Daily Student*, and she pushed it across to him folded in half. There was a single sheet inside the fold. It was the page as it had run, sent down from Chicago that morning as a file and printed in the basement of her building. *The Lakefront Weekly.* Page eleven. The futon store had its advertisement down the outside again. Across the top, in the typeface with the small feet, it said *A LETTER FROM DOWNSTATE*, and under that, smaller, *by E. Reade.*" },
    { t: 'p', text: "Anybody who went by the door would see two people and the student paper. It was what there was to see." },
    { t: 'p', text: "She did not read along. She turned a little in her chair and watched him read it. He read it through once in type. The second *officially* was gone and nothing had been put where it was. The roofer was in the fourth paragraph with his ladder and his telephone. The end was the end she had read him last night on the telephone, and it sat on the page as if it had been there since Monday." },
    { t: 'choice', id: 's6e04m12_line', style: 'dialogue', prompt: "The second letter, in type. She is watching you read it. One line of it, aloud, low, with the door open.", options: [
      { tag: 'The first line', text: "Read her the first line.",
        fx: { flag: { s6e4Line: 'first' }, log: "Thu Sep 23, the library. Her second column, in print. I read her the first line aloud." },
        blocks: [
          { t: 'p', text: "He read her the first line. He read it low, with his finger under it. A sentence read aloud has no byline on it." },
          { t: 'p', text: "“‘On Monday the recession ended. It had ended fifteen months before, in June of last year, and on Monday a committee of economists in Cambridge, Massachusetts, was able to say so.’”" },
          { t: 'p', text: "She closed her eyes. She kept them closed for the length of it, both sentences, with her face turned a little toward the lamp, like a person hearing a piano tuned. When he stopped she opened them." },
          { t: 'p', text: "“‘Was able to say so,’” she said. “I had ‘announced.’ I changed it on Tuesday, at a red light. It is the best thing in it and nobody will know.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“You are not nobody. You do not count toward the figure.”" }
        ] },
      { tag: 'The last line', text: "Read her the end, the one you fixed.",
        fx: { flag: { s6e4Line: 'last' }, log: "Thu Sep 23, the library. Her second column, in print. I read her the last paragraph aloud." },
        blocks: [
          { t: 'p', text: "He read her the end. He read it low, with his finger under it. A sentence read aloud has no byline on it." },
          { t: 'p', text: "“‘When the recovery reaches Hamilton County it will find the date waiting for it, and somebody will show it where to sign.’”" },
          { t: 'p', text: "She listened to it with her eyes on the page. She had heard it in her own voice last night. She wanted to hear whether it would stand up in somebody else’s." },
          { t: 'p', text: "“It is right,” he said." },
          { t: 'p', text: "“It is right now.” She turned the sheet a quarter turn toward herself, and looked at the last word, and turned it back. “It was not right at five o’clock yesterday. You may take a share of that. A small one.”" }
        ] }
    ] },
    { t: 'p', text: "Teo had stopped in the doorway with a dish towel over his shoulder. He did not come in over the dictionary. He had heard the reading from the hall, and from the doorway he could see the Chicago sheet on the table, turned toward him, with the fourth paragraph uppermost, where a man could read a roofer upside down." },
    { t: 'p', text: "“Is the roofer real?”" },
    { t: 'p', text: "“Sounds real,” Wes said." },
    { t: 'p', text: "“Thought so.” Teo nodded at the newspaper, to whoever had written it. “You can tell when they’re real. The fake ones always got a dog.” He went on down the hall." },
    { t: 'p', text: "People passed the door all that hour, because the door was where it was. Sully went by with a glass of milk and said “Whitlock,” and she said “Mr. Sullivan,” and that was a whole conversation, complete. Drew came down from the second floor with the rush list, and saw two people at a table, and stopped, as a president must." },
    { t: 'p', text: "“Kincaid. Is the library a registered event?”" },
    { t: 'p', text: "“It is two people reading, Mr. Lindquist,” Caroline said." },
    { t: 'p', text: "“Then it’s the best-run thing we’ve had all month,” Drew said, and wrote something on the rush list that had nothing to do with them, and went." },
    { t: 'p', text: "Her hand had been on the table beside his the whole time, flat, an inch off, with the gold watch on the wrist and the twist of black wire through its band. When Drew’s steps had reached the kitchen she moved it the inch. It lay over the back of his hand. She did not look at it. She went on looking at page eleven." },
    { t: 'p', text: "Naveen came next. He had a plate with plastic wrap over it, squares of something yellow that his mother had sent across town. He came one step over the dictionary and set the plate on the end of the long table. He looked at her hand and at the paper, and at nothing in particular, and left without a word. It was the most tactful thing Wes had ever seen him do, and the only one." },
    { t: 'p', text: "She ate one of the squares. She gave him the other half of it across the table in her fingers." },
    { t: 'p', text: "“Cardamom,” she said. “Tell him that his mother is wasted on him.”" },
    { t: 'p', text: "She turned the *Daily Student* over to its front page then, since they were supposed to be reading it, and did not read it. She had been on the desk until six, and the wire had run one thing all afternoon. The Republicans in the House had put out their program that morning. It was called a Pledge to America, and they had put it out at a hardware store in Sterling, Virginia, with the lumber behind them." },
    { t: 'p', text: "“A pledge,” Caroline said. “Twenty-one pages. In a lumber aisle.”" },
    { t: 'p', text: "“Walt would’ve charged them for the aisle.”" },
    { t: 'p', text: "“He would have been right to. They have stood in front of the two-by-fours to tell a roofer what is wrong with his week. I do not say that they are mistaken. I say that not one of them bought a nail.”" },
    { t: 'p', text: "“Lincoln’s going to have a view.”" },
    { t: 'p', text: "“Mr. Zhou has a view on the font.” Lincoln was at an open house tonight with Owen Renner and a tie that Ruth Ann had ruled on, and his view would keep. She took the pencil out of the wire of her notebook. In the margin of the Chicago sheet, above the futons, she wrote two words, small, and turned the page so that he could read them. *Lumber aisle.*" },
    { t: 'p', text: "It meant that she had the next one. It was two weeks off, and she had it already, and she had told him before she told the notebook. Her hand came back and lay where it had been." },
    { t: 'p', text: "They sat. The house went on round them. Somebody ran a tap in the kitchen, and somebody dropped a shoe on the second floor. Nobody shut the door, and nobody had been asked to leave it open. He had sat in this room with her on other nights and counted who went by. Tonight he let them go by." },
    { t: 'p', text: "The Hamilton said half past nine. She saw him read it, and she folded the Chicago sheet in three, like a letter, and put it inside the student paper, and the paper under her arm." },
    { t: 'p', text: "“I have the car,” she said. “I should like to drive.”" },
    { t: 'p', text: "She stood, and said “Kincaid” to the room, as if she were finished with him. She went out over the dictionary and down the hall to the front door. He gave it a minute by the watch, in plain view, with a plate of his friend’s mother’s cooking. Then he took the plate to the kitchen and went out the back way. He was not hiding. The alley was where the car was." }
  ],
  next: 'not_an_inch'
});
