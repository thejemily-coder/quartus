// S6E04 the_program — "Sixty" — standard. Group D. sc 6, target 1,500.
// Tue Sep 21, 2010, 5:15 AM (Memorial Stadium, the west stands) and 3:30–4:50 PM (Wells, session 4, fourth floor, west windows).
// b1 Isaiah's self-set walk-on test: an index card of times nobody official gave him (NO figures on the page); Wes on the rail with a drugstore stopwatch;
//    Darius ran his first and kept it down: "Kept it down, sir." Isaiah makes his. "That's the program." (his credo; said last Tuesday; marked as his refrain, not new).
// b2 Simone, a rubber-banded brick of chemistry cards; Wes holds the brick for one set; "Mm." once.
// b3 Sully 221, on the back of his hand in pen, at breakfast; Wes says it back. sully +1 (<35).
// b4 Wells 4: Lincoln (wire printout), Ruth Ann (Timex: seventeen on, three off), Owen as a pencilled guest (the tie for Thursday's open house; Ruth Ann rules),
//    Caroline in the chair BESIDE Wes, due at the newsroom at five. Federalist 51 (verified lines). Cloture on the defense bill failed 56-43 (V).
//    m6 s6e04m6_cloture (in | out) -> s6e4Cloture. Lincoln "Quite." only on in; "Counsel" once; "Ambassador" once (at the door).
// b5 bids six days off; nobody says so. b6 her ankle against his for the session; she leaves 4:50.
// caps: isaiah +1 (<30), sully +1 (<35), lincoln +1 (<35), ruthann +1 (<30), owen.trust +1 (<30). Fixed flag s6Wells4.
// Caroline: no contractions; "Kincaid" only; no interior. NEVER: an official-sounding figure; the fight; anything about tonight.
PART('the_program', {
  title: "Sixty",
  location: "Bloomington · Memorial Stadium, the west stands; then the Wells Library",
  time: 'Tue Sep 21, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The stadium at a quarter past five was a dark bowl with one bank of lights on over the far end zone, for the grounds crew, and the rest of it given over to birds. The west stands went up in steps of poured concrete, gritty with peanut shells from a Thursday night against Towson, nearly three weeks back." },
    { t: 'p', text: "Isaiah had an index card with a column of times on it in pencil. Nobody official had given them to him. He had them from a manager, who had them from a senior, who had them from a year with a different coach, and he trusted them exactly that much. There was no tryout posted. There was a card." },
    { t: 'p', text: "“You hold the watch,” he said, and gave Wes a stopwatch from a drugstore on a red lanyard. “You don’t tell me the number. You tell me yes or no.”" },
    { t: 'p', text: "Darius Pryce was on the rail at the bottom already, in the Snider shirt with the sleeves cut off, with his hands on his knees and his color coming back. He had run his first, before Wes got there, in the dark. There was a trash can at the end of the row, and he saw Wes look at it." },
    { t: 'p', text: "“Kept it down, sir,” Darius said." },
    { t: 'p', text: "He said it with enormous dignity, to the field. Wes had told him once not to call him sir. He had weighed that against a man who had brought him the jug, and come down on the side of the jug." },
    { t: 'p', text: "“Good,” Wes said." },
    { t: 'p', text: "Wes pressed the button. Isaiah went up the way he did everything at that hour, as if it were already settled and only needed doing, every step, arms short, and came down the aisle at a jog and went up again. By the fourth trip the birds had moved to the next section." },
    { t: 'p', text: "Simone sat six rows up on the aisle in a hooded sweatshirt, with a brick of chemistry cards held together by two rubber bands. She read a front, shut her eyes, said something to herself, turned it over, and put it either on the bottom of the brick or on a small pile beside her of the ones she had got wrong. The small pile was very small." },
    { t: 'p', text: "On the fifth trip she held the brick out sideways without looking, and Wes took it, and held the cards up one at a time between Isaiah going up and Isaiah coming down." },
    { t: 'p', text: "She got eleven in a row. On the twelfth she said a word with a great many syllables in it, and he turned the card round and it was that word." },
    { t: 'p', text: "“Mm,” said Simone." },
    { t: 'p', text: "She looked at him a moment past the card, as she had looked at him last Tuesday, as though checking whether he had done anything about anything yet. Then she took the brick back. He had not." },
    { t: 'p', text: "On the last trip Isaiah came down the final flight with his face perfectly calm and his chest going like a bellows. Wes stopped the watch and looked at it, and then at the card in Isaiah’s hand, and nodded." },
    { t: 'p', text: "“Yes,” he said." },
    { t: 'p', text: "Isaiah did not ask the figure. He folded the card and put it in his pocket, and looked up at the dark stands, and at Darius on the rail, who had gone gray again just from watching." },
    { t: 'p', text: "“That’s the program,” Isaiah said." },
    { t: 'p', text: "He had said it last Tuesday, on a gym floor, by a trash can. He would say it every Tuesday until they posted the tryout, and never as if it were new. It was not a line. It was what he believed, and he said it the way his father said amen." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "6:40 AM · Phi Lambda Nu, the kitchen" },
    { t: 'p', text: "Sully was at the kitchen table with a bowl of cereal the size of a mixing bowl. He had not texted. Wes had been out of the house before five, and Sully did not send a number to an empty room." },
    { t: 'p', text: "He did not say anything. He put his left hand flat on the table, palm down, beside the bowl. On the back of it in blue ballpoint, between the knuckles and the wrist, was *221*." },
    { t: 'p', text: "Wes looked at it." },
    { t: 'p', text: "“Two twenty-one,” he said." },
    { t: 'p', text: "Sully took his hand back and went on eating. That was the whole of it. It had been the whole of it for two hundred and twenty-one days, and neither of them had ever wanted it to be any longer." },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "3:30 PM · the Wells Library, fourth floor" },
    { t: 'p', text: "Lincoln was early. He was so early that he had been to the reference desk and back, and there was a sheet of printer paper on the oak in front of the thermos, still faintly warm, with a wire story on it that had moved at a quarter to three." },
    { t: 'p', text: "The roster had a new line at the bottom, in pencil: *RENNER, O. (GUEST)*. Owen Renner sat under it, so to speak, at the far corner, in a blue oxford shirt, with a paperback and a tie. The tie was not on him. It was on the table in front of him, rolled, like an exhibit." },
    { t: 'p', text: "Ruth Ann Yoder had the green cushion and the lanyard and the Timex. She had unbuckled it and laid it face up on the oak, and when Wes sat down she explained the new arrangement to him as a nurse explains a dosage." },
    { t: 'p', text: "“Seventeen minutes on,” she said, “and three off. Mr. Zhou has agreed to it.”" },
    { t: 'p', text: "“Mr. Zhou proposed it,” said Lincoln, without looking up. “If a figure is to be kept against him in perpetuity, he would prefer it kept in his favor.”" },
    { t: 'p', text: "Caroline came in at twenty-five to four with her coat over her arm, due at the newsroom at five. She did not take the chair on the window side where she had sat a week ago. She took the one beside his, moving his coat off the back of it to the next chair with two fingers, as if it had been left there for her to move." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She laid open a blue paperback with her pencil in every margin, the copy she had lent him at this table a week ago and taken off his desk last night. Nobody at this table knew the second thing. It was only a book." },
    { t: 'set', fx: { flag: { s6Wells4: true } } },
    { t: 'p', text: "The reading was the Federalist Number Fifty-One. Ruth Ann read the famous part aloud as if somebody might be tested on it. *If men were angels, no government would be necessary.* She said her father would agree, and that he did not have a high opinion of angels either." },
    { t: 'p', text: "At seventeen minutes Ruth Ann said, “That is seventeen,” and they stopped for three. Lincoln used them to turn the printed sheet round." },
    { t: 'p', text: "The Senate had voted that afternoon on whether to take up the defense bill, which carried, among some hundreds of pages about the Army, the repeal of Don’t Ask, Don’t Tell. It needed sixty votes. It had fifty-six, to forty-three. The repeal would not come to a vote, and nobody had been obliged to say yes or no to it on the record." },
    { t: 'p', text: "“Sixty is the number, Counsel,” Lincoln said to Wes. “It has been the number since before either of us was born, and I notice nobody loves it until he is in the minority.”" },
    { t: 'p', text: "“I should like one of them,” Caroline said, “to tell a sergeant that to his face.”" },
    { t: 'p', text: "She said it to the printout, in the voice she used at this table for a point of order. Owen looked at her, and then at his tie, as though the two had something to do with each other." },
    { t: 'choice', id: 's6e04m6_cloture', style: 'dialogue', prompt: "“Sixty is the number.” Fifty-six said yes.", options: [
      { tag: 'Say it', text: "“Fifty-six people said yes and it’s a no. Try that on a jury.”",
        fx: { flag: { s6e4Cloture: 'in' }, log: "Tue Sep 21, Wells. The Senate vote on the defense bill failed 56 to 43. I said fifty-six people said yes and it was a no, and to try that on a jury." },
        blocks: [
          { t: 'p', text: "“Fifty-six people said yes,” Wes said, “and it’s a no. Try that on a jury.”" },
          { t: 'p', text: "Lincoln considered the jury. He considered it seriously, for several seconds, with his pencil against his lip, the way he considered anything that had been put to him as an argument and not as a joke." },
          { t: 'p', text: "“Quite,” he said, and wrote it under the vote, and drew a short line under that, which in Lincoln’s minutes meant that the chair had no answer and was not ashamed to say so." },
          { t: 'p', text: "Beside him Caroline turned a page she had already read. The corner of her mouth went in, briefly, at the word *jury*." }
        ] },
      { tag: 'Write it down', text: "Write the number down.",
        fx: { flag: { s6e4Cloture: 'out' }, log: "Tue Sep 21, Wells. The Senate vote on the defense bill failed 56 to 43. I didn't say anything. I wrote the number down." },
        blocks: [
          { t: 'p', text: "Wes said nothing. He wrote *56–43* in the margin of his own copy, next to the paragraph about ambition, and drew a box round it, and after a moment wrote *60* outside the box, where it could see in." },
          { t: 'p', text: "Caroline glanced at the margin. She did not comment. She took her pencil and, in her own margin, in the same place in the same paragraph, made one small tick, as a teacher marks a thing correct without saying so to the class." }
        ] }
    ] },
    { t: 'p', text: "“Three,” said Ruth Ann, and they went back on." },
    { t: 'p', text: "Somewhere in the second seventeen minutes, under the table, her ankle came to rest against his." },
    { t: 'p', text: "It stayed. It stayed through Madison’s separate departments, through Lincoln’s best remark and Owen’s first, through a break in which Lincoln read the wire story again to see whether it had changed. Above the table she was arguing with Lincoln about whether ambition could really be made to counteract ambition, or whether it only learned to share an office. Below it, the bone of her ankle lay against the bone of his through two socks, warm and still, and nobody in the room knew. He did not move his foot for an hour. His knee went to sleep. He let it." },
    { t: 'p', text: "At ten past four Ruth Ann called a three, and turned in her chair, and looked at the tie on the table in front of Owen." },
    { t: 'p', text: "“Is that for Thursday?”" },
    { t: 'p', text: "“The open house. The second one.” Owen touched his glasses. “It was my dad’s. I don’t know if it’s too much.”" },
    { t: 'p', text: "He unrolled it: navy, with a small figure repeated in faded gold. Ruth Ann looked at it as she would have looked at a wound, thoroughly and with no expression at all." },
    { t: 'p', text: "“It is not too much,” she said. “Wear it with the white shirt and not the blue one. The blue one makes it look as if you are trying to match. The white one makes it look as if you have always had it.”" },
    { t: 'p', text: "Owen rolled it back up, slowly. “Okay,” he said. “White.”" },
    { t: 'p', text: "Lincoln wrote nothing down. He was going to the same open house with his own tie, decided weeks ago. Bids went out on Monday. Six days. Nobody said so, and the fact sat at the table anyway, in the empty chair at the end, like a member who had not been introduced." },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
    { t: 'p', text: "At ten to five the ankle went away. Caroline closed the blue book on her pencil and put it in the bag and stood and took her coat off the chair she had put his on." },
    { t: 'p', text: "“I am at the newsroom,” she said to the table, “and I am late for it in about four minutes. Ruth Ann. Mr. Renner. White.”" },
    { t: 'p', text: "Owen said he would. Lincoln rose, because a person was leaving, and inclined his head to her at the door." },
    { t: 'p', text: "“Ambassador.”" },
    { t: 'p', text: "She went. Wes stayed with his leg asleep to the hip and read the paragraph about ambition three times without taking any of it in, while Owen, at the far corner, sat with his father’s tie in both hands, as if he were keeping it warm." }
  ],
  next: 'glee'
})
