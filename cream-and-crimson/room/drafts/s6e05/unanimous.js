// S6E05 unanimous — "Unanimous" — TIER-1 ★ (DECISIONS S6E05-5; PLAN: WES GETS LINCOLN TO RUSH; WES'S TIME). Group C. sc 7, target 2,500.
// Mon Sep 27, 2010, 6:30-11:15 PM. The porch at Lambda Nu: bid night. Six cards on the rail; every voting brother signed the back
// (house custom [M]). "Unanimous. I counted." (Lincoln counts the signatures against the roster he keeps.) c5; the title given up
// ONCE (past tense; the visa line); "retired, not vacated"; the mug stays (the fourth hook); c6 toast with Lincoln's corrections;
// Owen's card ("Still thinking. Card's nice."); Cole Mahler on the Zeta steps lifts one hand, does not cross; *good.* on Owen's phone.
// MNF (Bears-Packers, Soldier Field) in the TV room: Teo counting Green Bay's flags; NO final score here (the winning field goal
// comes near midnight Eastern, after this scene ends). Lincoln's Pledge to America line (owed since Thursday). Julie's text (Owen's
// MOTHER). Margo: ONE silent sighting (gray cardigan, far rail, with Keegan Wendt). The kitchen at 10:40: Lincoln and Owen with the
// mug, never interrupted; Wes says one plain sentence about the door. The Hamilton wound at ten on the porch. Ends 11:15 on
// Caroline's text from the IDS (Kappa Rho Monday dinner, then the paper; NOT present).
// KNOWLEDGE FIXES vs the sheet: Lincoln calls Wes "Counsel" and Caroline "Ambassador" (so the toast reply is "Counsel", and Caroline's
//   text names herself "the Ambassador"); the *told* option is reworded to what is on the page (April: "I would also not bet against
//   it."); Julie is Owen's mother, not Cole's sister; Tanner and Juice are Zeta guests (no house this fall), not Lambdas; Drew, as
//   president, records the office retired.
// NEVER: Margo speaking; Wes leaving the porch before 11:15; anyone taking the title lightly; Cole crossing the street; alcohol in the
//   pledges' hands; Caroline present.
PART('unanimous', {
  title: "Unanimous",
  location: "Phi Lambda Nu · the front porch, North Jordan Avenue",
  time: 'Mon Sep 27, 2010 · 6:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There were six cards on the porch rail under Rhett’s hand. They were cream, with the letters in crimson at the top and a name in Drew’s best ink across the middle, and Rhett had laid them face up in a row along the flat of the rail and had put his palm on them, lightly, as a man keeps a deck from blowing away." },
    { t: 'p', text: "*Jalen Mayfield. Keegan Wendt. Nate Brueggemann. Quentin Dunphy. Owen Renner. Lincoln Zhou.*" },
    { t: 'p', text: "Every voting brother in the house had signed the back of every one of them on Sunday night, after the ballot, one at a time at the long table in the chapter room, passing them down. It was a custom so old that nobody knew who had started it, and it meant that a bid at Lambda Nu came with the whole house on the back of it, in thirty different pens. Wes had signed six cards. He had signed the last one more slowly than the others." },
    { t: 'p', text: "It was half past six and still light. The street was quiet. Across Jordan the Zeta house sat dark behind its notice, with its steps empty and its maple dropping the first of its leaves on them." },
    { t: 'p', text: "The six had been told to come at half past, and they had all come at twenty past, and stood on the walk in a loose clump in their good shirts pretending they had not. Rhett let them pretend. Then he took his hand off the cards." },
    { t: 'p', text: "“Mayfield,” he said." },
    { t: 'p', text: "Jalen came up the steps as if somebody were grading them and took his card and held it in both hands and did not read it. Keegan was next and turned bright red to the ears. Nate read the back of his, every name, moving his lips. Quentin Dunphy said “Thank you, sir,” to Rhett, and “Thank you,” to the porch, and then, on reflection, “Thank you,” to Drew, who said that was enough thanking. The four of them took the cards like oxygen. Somebody inside put on music and somebody else turned it down." },
    { t: 'p', text: "“Zhou,” Rhett said." },
    { t: 'p', text: "Lincoln came up the steps at the same even pace at which he had gone up the basement stairs the night before. He was in the collar again and a different tie. He took the card off the rail and read the front of it, his own name in Drew’s ink, and he gave that the length of time he gave a title page. Then he turned it over." },
    { t: 'p', text: "From the inside pocket of his jacket he took a folded sheet of paper. Wes knew it without seeing it: the house roster, in Lincoln’s small upright hand, every brother by name and class, the one he had kept current for the house since he had been given an office in it. He unfolded it on the rail beside the card. He put a finger on the first name on the back of the card and found it on the sheet, and made a tick in pencil. Then the second." },
    { t: 'p', text: "It took him forty seconds. Nobody on the porch said a word. Nobody inside did either; the music had gone off. Sully, on the swing, stopped the swing with his good foot. Teo stood in the door with a dish towel over his shoulder and did not move it. Owen, still on the walk with his card still on the rail, watched Lincoln’s pencil go down the list as a man watches a scoreboard he cannot read." },
    { t: 'p', text: "Lincoln made the last tick. He looked at the sheet, and at the card, and at the sheet again, once more, as a careful man checks a door he has already locked." },
    { t: 'p', text: "“Unanimous,” he said. “I counted.”" },
    { t: 'choice', id: 's6e05c5_counted', style: 'dialogue', prompt: "“Unanimous. I counted.” He is still holding the pencil.", options: [
      { tag: 'Remind', text: "“In April you said you wouldn’t bet against it.”",
        fx: { flag: { s6Unanimous: 'told' }, log: "Mon Sep 27, bid night. Lincoln counted the names on the back of his card and said it was unanimous. I reminded him that in April he said he wouldn't bet against it." },
        blocks: [
          { t: 'p', text: "“In April,” Wes said, “you said you wouldn’t bet against it.”" },
          { t: 'p', text: "“I said I would not bet against it.” Lincoln folded the roster along its old creases. “I did not bet. I counted. They are different instruments, Counsel. One of them is a vice.”" }
        ] },
      { tag: 'Push', text: "“Count it again.”",
        fx: { flag: { s6Unanimous: 'recount' }, log: "Mon Sep 27, bid night. Lincoln counted the names on the back of his card and said it was unanimous. I told him to count it again. He did." },
        blocks: [
          { t: 'p', text: "“Count it again,” Wes said." },
          { t: 'p', text: "Lincoln did not look up, and did not argue, and did not smile. He put his finger back on the first name and went down the card again from the top, without the pencil this time, his lips not quite moving. The porch waited forty more seconds and nobody minded." },
          { t: 'p', text: "“It holds,” Lincoln said." }
        ] },
      { tag: 'The mug', text: "Say nothing. Go in for the mug.",
        fx: { flag: { s6Unanimous: 'mug' }, log: "Mon Sep 27, bid night. Lincoln counted the names on the back of his card and said it was unanimous. I didn't say anything. I went in and got his mug off the fourth hook." },
        blocks: [
          { t: 'p', text: "Wes did not say anything. He went in past Teo, down the front hall to the row of iron hooks by the door, and took the white mug with LINCOLN on it off the fourth one, where it had hung since a night in March when Tack had put it there for somebody to find. He brought it back out and put it on the rail beside the card." },
          { t: 'p', text: "Lincoln looked at the mug. He looked at it for some time." }
        ] }
    ] },
    { t: 'p', text: "Then Lincoln turned around to the porch and put the card in the breast pocket of his jacket, behind the roster, and spoke to all of them, in the voice he used at Wells to call a session to order." },
    { t: 'p', text: "“House Statistician, Non-Member, For Life,” he said. “By a vote of thirty to nothing. It was the only title I had in this country that was not on a visa.” He let that be the past tense. Wes heard him choose it. “I would like it recorded that I am giving it up, and that I know what it is.”" },
    { t: 'p', text: "Nobody laughed. Nobody on that porch would have dared." },
    { t: 'p', text: "Drew stood up out of the wicker chair. He was the president and he stood as presidents stand, and he said it as formally as anything Wes had ever heard said on that porch, including on the night Colin had moved the title in the first place." },
    { t: 'p', text: "“Recorded,” Drew said. “The office is retired. Not vacated. Nobody else gets it.”" },
    { t: 'p', text: "Lincoln inclined his head to him, a fraction, and to Rhett, a fraction less, and that was the whole ceremony." },
    { t: 'if', cond: "!chose('s6e05c5_counted', 2)", then: [
      { t: 'p', text: "“Mug,” said Sully from the swing, and got up with the bad knee, and went in, and came back with the white mug with LINCOLN on it off the fourth hook by the door." }
    ] },
    { t: 'p', text: "The mug stayed. Nobody said so. Sully poured into it from a two-liter bottle of ginger ale, because the pledges were dry tonight by the binder, and the binder was Wes’s, and Wes had said so at dinner in a voice that had settled it. Then Sully poured the rest into paper cups for the porch, and handed Wes one, and looked at him." },
    { t: 'choice', id: 's6e05c6_toast', style: 'dialogue', prompt: "Ginger ale in a mug with his name on it. The porch is looking at you.", options: [
      { tag: 'Quorum', text: "“To the quorum.”",
        fx: { flag: { s6MugToast: 'quorum' }, log: "Mon Sep 27, bid night. I raised a paper cup of ginger ale to Lincoln: to the quorum." },
        blocks: [
          { t: 'p', text: "“To the quorum,” Wes said, and lifted the paper cup." },
          { t: 'p', text: "The porch lifted theirs. Lincoln lifted the mug and then lowered it again before drinking. “A quorum is a minimum, Counsel,” he said. “That was everyone.” Then he drank." }
        ] },
      { tag: 'The hook', text: "“To the fourth hook.”",
        fx: { flag: { s6MugToast: 'hook' }, log: "Mon Sep 27, bid night. I raised a paper cup of ginger ale to Lincoln: to the fourth hook." },
        blocks: [
          { t: 'p', text: "“To the fourth hook,” Wes said, and lifted the paper cup." },
          { t: 'p', text: "The porch lifted theirs. Lincoln lifted the mug and then lowered it again before drinking. “The hook predates me,” he said. “I merely occupy it.” Then he drank." }
        ] },
      { tag: 'Member', text: "“To a member. Voting.”",
        fx: { flag: { s6MugToast: 'member' }, log: "Mon Sep 27, bid night. I raised a paper cup of ginger ale to Lincoln: to a member, voting." },
        blocks: [
          { t: 'p', text: "“To a member,” Wes said, and lifted the paper cup. “Voting.”" },
          { t: 'p', text: "The porch lifted theirs. Lincoln lifted the mug and then lowered it again before drinking. “Pledge,” he said. “Non-voting. Give it sixteen weeks.” Then he drank." }
        ] }
    ] },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'if', cond: "(s['lambda.standing'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lambda.standing': 1 } } } ] },
    { t: 'p', text: "Owen was the last card on the rail." },
    { t: 'p', text: "Rhett did not call him. Rhett, who could read a porch as well as anyone alive, took his hand away from the rail and stepped back from it and let the card lie there by itself, and after a while Owen came up the steps on his own and took it off the rail himself." },
    { t: 'p', text: "He read the front. Then he turned it over and read the back, slowly, every name, the way he read anything with his own name near it, all the way to the bottom. Wes watched him get to one name and stop on it and go on. Then he put the card in the pocket of his shirt, the one over his heart, and buttoned the pocket." },
    { t: 'p', text: "“I said I’d think about it,” Owen said. He said it to Wes, as if they were the only two people on the porch." },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“Still thinking.” He touched the button. “Card’s nice.”" },
    { t: 'p', text: "He looked across the street then, and Wes looked with him." },
    { t: 'p', text: "Somebody was standing at the bottom of the Zeta steps across Jordan, in a jacket, with his hands in the pockets of it. It was getting dark and the Zeta porch light was off, as it had been off since August, and it took Wes a second. Cole Mahler. He was not coming over. He was standing on his own side of the street in front of his own dark house, with the notice on the door behind him, and he was looking at Owen." },
    { t: 'p', text: "He took one hand out of his pocket and lifted it, once, about to his shoulder. Then he put it back in his pocket and turned and walked up Jordan toward Tenth, and did not look back." },
    { t: 'p', text: "Owen did not lift a hand. He watched him all the way to the corner." },
    { t: 'p', text: "“Huh,” he said." },
    { t: 'if', cond: "(s['cole.thaw'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'cole.thaw': 1 } } } ] },
    { t: 'card', kind: 'time', text: "8:40 PM" },
    { t: 'p', text: "By nine the house was full and loud in the way it was loud only a few nights a year, with the doors open and the porch light on and the six of them moving through it being shaken by the hand. Tanner and Juice came up the walk hauling the bid-night cooler between them by its two handles, full of ginger ale and Cokes and ice, and set it down by the steps." },
    { t: 'p', text: "“We don’t have a porch this fall,” Tanner said to Wes, straightening his back. “We’re renting yours. Payment is we carry stuff.”" },
    { t: 'p', text: "“You’re overpaying.”" },
    { t: 'p', text: "“I know. Juice did the math. Juice is pre-med, he can’t do math.” Tanner looked across Jordan at the dark steps, where nobody was standing now. He did not say anything about who had been. He knew, Wes thought; Cole was a Zeta and so was Tanner, and the three of them had been pledges together in a house that no longer had its lights on. He just picked up a Coke and went inside." },
    { t: 'if', cond: "(s['tanner.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tanner.bond': 1 } } } ] },
    { t: 'p', text: "In the TV room it was Monday Night Football, Green Bay at Chicago, at Soldier Field, and Teo was standing in front of the set with his arms folded like a man supervising a demolition. Teo was from the Region. He had been raised on the Bears in a kitchen in East Chicago, and he regarded the Packers as a weather event. Every time a yellow flag came out against Green Bay he counted it aloud, to the room, with the righteousness of a deacon." },
    { t: 'p', text: "“That’s eleven,” Teo said. “Eleven. Eleven flags. They’re not playing football, they’re doing paperwork.”" },
    { t: 'p', text: "Lincoln was in the doorway with the mug. He had been asked by Quentin Dunphy whether a penalty could be declined, and had explained that it could, and Quentin had said that seemed like an oversight, and Lincoln had agreed that a great many things did. Now he turned the mug in his hand and spoke to Wes, out of the side of his mouth, about the other news." },
    { t: 'p', text: "“On Thursday the House Republicans published a pledge to America,” he said. “It was a booklet. Twenty-one pages. I pledged tonight on one card.” He looked down at his breast pocket. “I believe I have the better document.”" },
    { t: 'p', text: "“Shorter.”" },
    { t: 'p', text: "“Shorter is not an argument, Counsel. It is a symptom. In this case it is a symptom of health.”" },
    { t: 'p', text: "“That’s twelve,” said Teo." },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "At ten he was on the porch again, on the top step, and he wound the Hamilton there with his elbows on his knees and the house going on behind him. Twenty turns. Nobody looked. On a bid night a man could do anything on a porch and nobody would look." },
    { t: 'p', text: "Owen was at the rail with his phone in his hand. It had buzzed, and he had looked at it, and Wes saw him smile at it, at his own thumb, a smile he had not used all night. It was his mother; Julie Renner texted the way she wrote, square and slow. Owen did not show it to anybody. He read it twice and put the phone in his back pocket and left it there, and the smile stayed on him for a while, like a light left on in another room." },
    { t: 'p', text: "Then the phone buzzed again and he took it out and read it and did not smile, and he came over to the step and held the screen down where Wes could see it without saying anything." },
    { t: 'p', text: "It was a text from Cole Mahler, sent at 10:04. It said: *good.*" },
    { t: 'p', text: "One word, lowercase, and a period after it. Owen took the phone back and looked at it as if it were the card." },
    { t: 'p', text: "“He said *call*,” Owen said. “That night. Twice. That’s the only thing I’ve got about him. I’ve got that.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Now I’ve got this.” He put it away. He did not answer it. Wes did not tell him to." },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
    { t: 'p', text: "At the far end of the porch, where the rail met the house and the light from the front windows did not quite reach, a girl Wes did not know was standing beside Keegan Wendt. She had on a gray cardigan over her hands and she was holding a paper cup of pop she had not drunk from, and she was not talking to Keegan, who was talking to her. She was watching the porch. She watched it the way people in the good seats watch a play, without hurry, with an expression of polite and total interest, as if she had been told there would be a quiz. Her eyes went over the four freshmen, and Rhett, and the mug in Lincoln’s hand, and came to Wes on the step, and stayed there for a while, and went on." },
    { t: 'p', text: "He noticed her the way he noticed a car parked on the wrong side of the street. Then he looked back at the door." },
    { t: 'card', kind: 'time', text: "10:40 PM" },
    { t: 'p', text: "He went in for a glass of water at twenty to eleven and stopped in the kitchen doorway, because the kitchen was taken." },
    { t: 'p', text: "Lincoln and Owen were at the counter by the sink with the mug between them. The overhead was off and the light over the stove was on, and the house was loud two rooms away and quiet here. They had their cards out on the counter, side by side, backs up, and they were not looking at them. They had been talking for some time. Wes could tell by the way they were standing, the way two men stand at a counter when they have stopped noticing it is a counter." },
    { t: 'p', text: "“I have a list of reasons,” Lincoln was saying. “It is eleven items. Item one is that they asked.”" },
    { t: 'p', text: "“What’s item two?”" },
    { t: 'p', text: "“Item two is that item one is sufficient. Items three through eleven are for the minutes.”" },
    { t: 'p', text: "Owen turned the mug a quarter turn on the counter, so that LINCOLN faced Lincoln. “I’ve got one,” he said. “Somebody asked me once, in September. Once. And then he left it alone. He didn’t come back around. Nobody came back around for him.” He looked at the card. “I can sign for that.”" },
    { t: 'p', text: "“Tomorrow,” Lincoln said. “In the morning. With a pen I have brought from home. Not tonight. Nothing should be signed at night that can be signed in the morning.”" },
    { t: 'p', text: "“Okay. Morning.”" },
    { t: 'p', text: "They had decided. Neither of them had said so. Wes stood in the doorway with the empty glass and understood that he had arrived at the end of a thing that had been going on, in one form or another, since a Tuesday in April at the fourth-floor windows of a library, and that it was not his. It had stopped being his on the Ballantine steps. They looked around at him at the same time." },
    { t: 'p', text: "“The front door sticks when it’s wet,” Wes said. “You lift it and pull.”" },
    { t: 'p', text: "Then he filled the glass at the sink, reaching between them, and went out again and left them the kitchen." },
    { t: 'card', kind: 'time', text: "11:15 PM" },
    { t: 'p', text: "He was back on the top step. The porch had thinned. The game was still going inside; Teo had stopped counting aloud and started praying aloud, which was worse. The girl in the gray cardigan was still at the far rail, with Keegan, and had still not drunk her pop. Across the street the Zeta house was dark from top to bottom." },
    { t: 'p', text: "The phone went in his shirt pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "I am informed that it was unanimous. Tell the Statistician that the Ambassador will congratulate him properly on Thursday, in person, and that he is to bring the letter.", time: 'Mon 11:15 PM' }
    ] },
    { t: 'p', text: "She was at the paper. He could see it without being there: the long room at the paper, the lights, the desk with a page on it and her pencil going down the page, and the BlackBerry face up beside it, and her thumb on the keys for the length of one sentence that she had certainly written twice." },
    { t: 'p', text: "He read it again. Then he got up off the step and went in to find the Statistician, who was not one anymore, and tell him." },
    { t: 'set', fx: { flag: { s6Bids: 'both' } } }
  ],
  next: 'other_kirkwood'
});
