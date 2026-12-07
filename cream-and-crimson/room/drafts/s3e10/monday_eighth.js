// S3E10 monday_eighth — "The Eighth" — TIER-1 (Group D, the houses). Mon Mar 8, 7:40 AM – 7:20 PM. Heat 0.
// Card MONDAY THE EIGHTH: the things due, listed as he lists them (the Morrow, Banneker, Hannah's number); he does not know about the
// fourth. 7:40 AM Hannah (sent at the corner of Jordan): e10m9_numMar8 "8" [canon] -> "8. the day before. good." / "19" -> "that's
// tomorrow. send a real one." -> "8." -> "good." / "1" -> "1 again. honest. tomorrow's a good day though. i checked." (No "not yet" in
// any Hannah line.) 9:02 AM Wells: the Morrow returned, read once and renewed twice. DEVIATION (canon over sheet): the Morrow is Immy's
// Jefferson County DISCARD copy with due dates in her pencil (s3e09 lowell_monday), so it cannot be "renewed" by Wells. Her instruction
// was to leave it at Wells circulation under D; the clerk (a stranger; Immy is not on the page) looks at DISCARD and the three pencil
// dates, scans it anyway out of habit, and says "You're clear." Seam: midnight.js ("the clerk had scanned it and said *You're clear*").
// STRICKLAND CUTAWAY, EXTERIOR, ~150 words, no interior, no paragraph content: 10:30 an unnamed office counter (the folder: the chapter's
// account, typed, stapled); 11:15 IUPD, the Nov 14 report signed with his own pen (the officer's card from his wallet); 12:00 Zeta, the
// president's room: the yellow draft has one more paragraph than the folder, crossed through in his own pen; the draft and the clipboard
// go in a drawer; he locks it. grudge +1 (16), exposure +2 (14), reportSigned. Wes learns none of it.
// 3:30 Banneker (west side; Lowell lets them go at five to three; Wes drives Isaiah in the Accord): coordinator† ("He can explain
// fractions without being a dick." "Isaiah." "Ma'am."); three fifth-graders† (Destiny†, Jaylen†, Andre†). e10m10_banneker avg [canon] /
// pizza / money. Every road: at five Destiny gets it right, no thank you: "Come back Monday." He says he will. The wanting to teach is
// shown, not said. 7:10 PM Lambda Nu dining room: Colin reads a letter on heavy paper twice, folds it in thirds, inside pocket; Wes sees
// *Congratulations* upside down; nobody says anything; "Tomorrow's registered. Eight to midnight. The sign is Trevor's fault."
// Flags: morrowReturned, numMar8, reportSigned, banneker1, bannekerHow, colinLetter.
PART('monday_eighth', {
  title: "The Eighth",
  location: "Wells Library; Banneker Community Center; Phi Lambda Nu",
  time: 'Mon Mar 8, 2010 · 7:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'act', text: "MONDAY THE EIGHTH" },
    { t: 'p', text: "Some days have a lot due on them. This one had three things, and he had them in order in his head the way he used to have a batting order, written on the inside of his wrist where nobody could see: the Morrow, back to Wells; Banneker, at three-thirty; a number for Hannah." },
    { t: 'p', text: "There was a fourth. He did not know about the fourth." },
    { t: 'p', text: "He sent Hannah’s at the corner of Jordan at twenty to eight, on his way to an eight o’clock, with the phone in his bare hand and his breath going up in front of it. Every house on Jordan Avenue had the look houses have before anyone in them is awake, which is the look of having got away with something." },
    { t: 'choice', id: 'e10m9_numMar8', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:40 AM', prompt: "*Monday. A number for Hannah. One a week; that’s the rule.*", options: [
      { tag: '8', text: "“8”", sms: "8",
        fx: { flag: { numMar8: '8' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "8. the day before. good.", time: 'Mon 7:41 AM' }
          ] },
          { t: 'p', text: "She was up. She was always up; she ran at six. He could see her reading it on the steps of Forest in her running tights with the Garmin on, and nodding at it once, the way she nodded at a blood pressure that was where it ought to be." }
        ] },
      { tag: '19', text: "“19”", sms: "19",
        fx: { flag: { numMar8: '19' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "that’s tomorrow. send a real one.", time: 'Mon 7:41 AM' },
            { from: 'wes', text: "8.", time: 'Mon 7:42 AM' },
            { from: 'hannah', text: "good.", time: 'Mon 7:42 AM' }
          ] },
          { t: 'p', text: "She did not let him have a date for a number. It was the only rule she had about it, besides the one about once a week, and she kept both the way she kept a chart." }
        ] },
      { tag: '1', text: "“1”", sms: "1",
        fx: { flag: { numMar8: '1' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "1 again. honest. tomorrow’s a good day though. i checked.", time: 'Mon 7:42 AM' }
          ] },
          { t: 'p', text: "She had checked. He did not know what that meant, and he knew exactly what it meant: that somewhere in Forest Quad there was a calendar with a nurse’s handwriting on the ninth, and that she was not coming to anything, and that she knew what tomorrow was anyway." }
        ] }
    ] },

    { t: 'card', kind: 'time', text: "9:02 AM" },
    { t: 'p', text: "The Morrow went back across the circulation desk at Wells at two minutes past nine." },
    { t: 'p', text: "He had read it once and kept it through two due dates, both in Immy’s pencil inside the front board, under the county’s *DISCARD*: *FEB 22,* and under that, small and square, *MAR 8.* He had finished it on the Arnetts’ couch at six in the morning with a beagle across his shins. It had argued with him for two months and lost, and then won, and he had liked it better than most people. Immy’s instructions, given in the hall after seminar a week ago with her coat over her shoulder, had been to leave it at circulation under D. *They know me there. I owe them a lot of nickels.*" },
    { t: 'p', text: "The clerk was a graduate student with a beard and a cardigan and the air of a man who had seen every possible book come back across that desk. He picked the Morrow up and opened the front board. He looked at *DISCARD*. He looked at the pencil dates. He looked at Wes, for a long moment, over the top of it." },
    { t: 'p', text: "Then he turned it over and ran the scanner across the back of it anyway, out of habit, the way you would wave at a car that had already gone. The scanner found nothing to say about it. He wrote *D.* on a slip, put the slip in the book, put the book on the shelf behind him with the holds, and turned back." },
    { t: 'p', text: "“You’re clear,” he said." },
    { t: 'p', text: "Wes said thank you as if he had been worried. In a way he had. It was the first thing all term he had been carrying that he had got to put down on time." },
    { t: 'set', fx: { flag: { morrowReturned: true } } },

    { t: 'card', kind: 'location', text: "10:30 AM · ELSEWHERE" },
    { t: 'p', text: "An office counter on the second floor of an administration building. Garrett Strickland, in a tie, handed a folder across it to a woman who did not look up. *The chapter’s account.* Typed. Stapled once, in the corner, at an angle of forty-five degrees. She stamped it received." },
    { t: 'card', kind: 'time', text: "11:15 AM" },
    { t: 'p', text: "IUPD, the front counter. He took a card out of his wallet and laid it down. The officer brought a form back from somewhere: the report from the fourteenth of November, filled in, unsigned. The officer held out a pen. Strickland took out his own, and signed with that." },
    { t: 'card', kind: 'time', text: "12:00 PM" },
    { t: 'p', text: "Zeta Chi, the president’s room. On the desk lay a draft on yellow legal paper. It had one paragraph more than the folder. That paragraph had been crossed through, line by line, in his own pen." },
    { t: 'p', text: "He put the draft in the desk drawer, and the clipboard on top of it. He locked the drawer, and put the key on his ring." },
    { t: 'set', fx: { flag: { reportSigned: true } } },
    { t: 'if', cond: "(s['strickland.grudge'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'strickland.grudge': 1 } } } ] },
    { t: 'if', cond: "(s['wes.exposure'] || 0) <= 18", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 2 } } } ],
      else: [ { t: 'if', cond: "(s['wes.exposure'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] } ] },

    { t: 'card', kind: 'time', text: "3:30 PM" },
    { t: 'p', text: "Lowell let the seminar go at five to three, and Wes was in the Accord with Isaiah by ten past, driving west with the heater on high and Isaiah in the passenger seat with his knees against the glove box and a bag of oranges in his lap, which was what he brought on Mondays, he said, because a kid who has had an orange will sit still for a fraction and a kid who has had a bag of Flamin’ Hot Cheetos will not." },
    { t: 'p', text: "Banneker was a low brick building on the west side with a gym that smelled like a gym and a homework room off the end of it with folding tables, a whiteboard that had been written on and wiped so many times it had gone the gray of a sky, and a poster of the food pyramid that nobody had believed in for years. Through the wall a ball went up and down on the gym floor in a slow rhythm, somebody alone, shooting." },
    { t: 'p', text: "The coordinator was a woman in a cardigan with reading glasses on a chain and a clipboard held to her chest like a shield. She looked at Wes the way Mrs. Pemberton at Kappa Rho was said to look at boys on a mat." },
    { t: 'p', text: "“This is him,” Isaiah said. “He can explain fractions without being a dick.”" },
    { t: 'p', text: "“*Isaiah.*”" },
    { t: 'p', text: "“Ma’am.”" },
    { t: 'p', text: "She looked at Wes a little longer. Then she wrote something on the clipboard and said, “Table three,” and that was his interview." },
    { t: 'p', text: "Table three was three fifth-graders and a worksheet. Jaylen, who had a pencil behind each ear and could not be made to explain why. Andre, who was small and said nothing and drew a very good shark in the margin. And Destiny, who had her braids up in a yellow band and her arms folded and had decided before he sat down that he did not know anything." },
    { t: 'p', text: "The worksheet said *EQUIVALENT FRACTIONS* across the top in a font that was trying to be cheerful. Three-tenths. Thirty-hundredths. Six-twentieths. Circle the ones that are the same." },
    { t: 'p', text: "“They’re not the same,” Destiny said. “They got different numbers.”" },
    { t: 'p', text: "He looked at the worksheet. He looked at the three of them. Across the room Isaiah was at table one with two boys and an orange, peeling it in one long piece, not looking over, which meant he was looking." },
    { t: 'choice', id: 'e10m10_banneker', style: 'action', prompt: "*Three-tenths. Three kids who don’t believe you. Find them a way in.*", options: [
      { tag: 'Batting averages', text: "Batting averages.",
        fx: { flag: { bannekerHow: 'avg' }, log: "Mon Mar 8. Banneker. Explained fractions with batting averages." },
        blocks: [
          { t: 'p', text: "“Okay. You know what a batting average is?”" },
          { t: 'p', text: "Jaylen did, roughly. Andre drew a bat. Destiny looked at the ceiling." },
          { t: 'p', text: "He wrote it on the back of the worksheet. *.300.* “That’s what they print in the paper. Three hundred. What it means is three out of ten. You go up ten times, you get three hits. Three-tenths. Same number. Thirty out of a hundred, same number. Six out of twenty, same number. It’s just how many times you went up.”" },
          { t: 'p', text: "Destiny unfolded her arms long enough to point at the *.300* with her pencil." },
          { t: 'p', text: "“Three out of *ten?* That’s not very good.”" },
          { t: 'p', text: "“It’s great.”" },
          { t: 'p', text: "“Three out of *ten?*”" },
          { t: 'p', text: "“It’s the best job in the world where you fail seven times,” he said. “You fail seven times out of ten and they put you in the Hall of Fame.”" },
          { t: 'p', text: "She looked at him as if he had told her something about the adult world that confirmed her worst suspicions of it. Then she looked at the worksheet, and at six-twentieths, and he watched her do it in her head, six times up and twelve no, and he watched her decide not to say so." }
        ] },
      { tag: 'Pizza', text: "Pizza.",
        fx: { flag: { bannekerHow: 'pizza' }, log: "Mon Mar 8. Banneker. Explained fractions with pizza." },
        blocks: [
          { t: 'p', text: "He drew a circle on the back of the worksheet and cut it into eighths with four lines. “Pizza. Eight slices. You eat four. How much did you eat.”" },
          { t: 'p', text: "“Half,” said Jaylen, at once, with the confidence of a boy who had eaten half a pizza." },
          { t: 'p', text: "“Four-eighths. Same thing. Same pizza, you just cut it more.”" },
          { t: 'p', text: "Andre put up his hand, which nobody at table three had done before, and the whole table turned to look at it." },
          { t: 'p', text: "“Who gets the crust?”" },
          { t: 'p', text: "It took eleven minutes to settle who got the crust. It was not on the worksheet. It was, he thought later, the best eleven minutes of the afternoon, because by the end of it all three of them could tell you that four-eighths and two-fourths and one-half were the same pizza, and Destiny had stopped folding her arms in order to argue." }
        ] },
      { tag: 'Money', text: "Money.",
        fx: { flag: { bannekerHow: 'money' }, log: "Mon Mar 8. Banneker. Explained fractions with money." },
        blocks: [
          { t: 'p', text: "He took four quarters out of his pocket and put them on the table in a row. “A dollar. Four quarters. One quarter is what?”" },
          { t: 'p', text: "“A quarter,” said Destiny, with contempt." },
          { t: 'p', text: "“A quarter of what.”" },
          { t: 'p', text: "There was a pause in which a fifth-grader saw a trap and walked into it with her eyes open. “...Of a dollar.”" },
          { t: 'p', text: "“One-fourth. Twenty-five cents. Twenty-five hundredths. Same money.” He pushed two quarters toward her. “What’s that.”" },
          { t: 'p', text: "It worked. It worked all the way down the worksheet, quarters and dimes, without a single joke in it, and nobody laughed, and at the end of it Jaylen asked if he could keep the quarters and was told no." }
        ] }
    ] },
    { t: 'set', fx: { flag: { banneker1: true } } },
    { t: 'p', text: "They did the worksheet. Then they did the back of the worksheet, which he made up as he went, and then Jaylen made one up for him, which was wrong, and he did it anyway and got it wrong on purpose, and Jaylen caught it, and was so pleased with himself that he took one of the pencils out from behind his ear and gave it to Wes to keep." },
    { t: 'p', text: "He did not notice the time go. He noticed, once, round half past four, that he had been sitting forward on a folding chair built for a ten-year-old with his elbows on his knees for an hour, and that his back did not hurt, and that he had not thought about anything else, not the house, not tomorrow, not the phone in his coat on the back of the chair, for an hour, the way a noise you have stopped hearing is a noise that has stopped. Then Andre showed him the shark, which now had a fraction for a fin, and he forgot he had noticed." },
    { t: 'p', text: "At five o’clock the coordinator rang an actual bell, a brass one with a wooden handle." },
    { t: 'p', text: "Destiny had the last problem done before it stopped ringing. She turned the sheet round on the table and pushed it across to him with one finger, the way you would push a bill across to a man who owed it, and sat back and folded her arms again. He checked it. It was right. All of it was right, the front and the back and the one Jaylen had made up." },
    { t: 'p', text: "“That’s right,” he said. “Every one.”" },
    { t: 'p', text: "She did not say thank you. She stood up and put her coat on, and her backpack on over her coat, and looked at him from the end of the table with her chin up." },
    { t: 'p', text: "“Come back Monday,” she said." },
    { t: 'p', text: "“I will.”" },
    { t: 'p', text: "She nodded, once, as if it had been entered somewhere, and went." },
    { t: 'p', text: "In the car, at the first light, Isaiah peeled the last orange and handed him half without looking at him." },
    { t: 'p', text: "“She said come back?”" },
    { t: 'p', text: "“Monday.”" },
    { t: 'p', text: "Isaiah ate a section of orange. The light changed. “She don’t say that,” he said, and looked out his window at the west side going by, and did not say anything else all the way to Briscoe, which was the most he had said about anything since Saturday." },

    { t: 'card', kind: 'time', text: "7:10 PM" },
    { t: 'p', text: "Monday night was chapter dinner at Lambda Nu, and he went, because he went now; there was a chair at the long table in the dining room that had come to be his without anyone saying so, halfway down on the window side, between Teo and a sophomore who ate like a man being timed." },
    { t: 'p', text: "Colin sat at the head of the table with the minutes in front of him, as he did every Monday, a pencil behind his ear and his reading glasses on, the ones he did not need. Dinner was meatloaf. Teo had views on the meatloaf and was keeping them to himself as a steward, visibly." },
    { t: 'p', text: "Somewhere between the meatloaf and the announcements somebody came in from the front hall and put the day’s mail down by Colin’s elbow, and Colin went through it without looking, the way he did everything that was not the minutes, until he came to one envelope that was larger than the others, cream, heavy, with a crest in the corner, and stopped." },
    { t: 'p', text: "He opened it with a butter knife. He took out a letter, one sheet, folded, and read it. Then he read it again, from the top, with no change in his face at all." },
    { t: 'p', text: "Wes was four chairs down. From where he sat the letter was upside down, and he could see one word of it, at the top, in a type larger than the rest." },
    { t: 'p', text: "*Congratulations.*" },
    { t: 'p', text: "Colin folded the letter in thirds, along its creases, the way it had come. He put it back in its envelope and put the envelope in the inside pocket of his jacket, on the left side, and buttoned the jacket over it. He picked up his pencil." },
    { t: 'p', text: "He said nothing. Wes said nothing. Nobody else at the table had seen, or if they had, they were brothers, and said nothing either. Teo, beside him, ate a piece of meatloaf with the air of a man who had noticed everything and logged it under a heading of its own." },
    { t: 'p', text: "Colin made a mark in the minutes. Then, without looking up from them, he said down the table, generally, in the voice he used for things the house was to take as read:" },
    { t: 'p', text: "“Tomorrow’s registered. Eight to midnight. The sign is Trevor’s fault.”" },
    { t: 'p', text: "Down the table somebody cheered, and somebody else threw a roll, and Brick stood up to say something about a pickle and was told to sit down, and sat. Wes looked at the Hamilton under the table. Ten past seven, on the eighth. Everything due had gone in." },
    { t: 'set', fx: { flag: { colinLetter: true }, log: "Mon Mar 8. A day with a lot due on it. Got it all in on time." } }
  ],
  next: 'midnight'
});
