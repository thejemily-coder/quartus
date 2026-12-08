// S4E03 house_dinner — "Ma'am" — TIER-1 (Group C; Wes/Caroline; Kelsey). Wed Mar 24, 6:00 – 8:20 PM. The Lambda Nu dining room; the
// walk up Jordan to Teter; the Teter front desk. Follows vol_one ("Save me the good chair." / "There's no good chair." / "There is
// *now.*"): Teo has produced the captain's chair from the chapter room. Caroline with Ruth Ann and the whoopie-pie tin on the sideboard:
// "The desk said it would bring something. It has brought Ruth Ann, and Ruth Ann has brought dessert." (girls_night carries "the
// remainder" to Teter.) The pledges stand: "Ma'am." (the S4E01 order, sticking). s4e3m4_maam wave [canon] / bow / atease; on all
// roads Caroline: "The desk is not a ma'am. The desk is nineteen." (her own Feb 3 line, knowingly; only Wes catches it). The mix-up:
// "Ma'am—Desk—sorry—*Girlfriend*—"; Rhett "Capital G." (his own bit, knowingly); Kelsey "I'll take it. I'll take *Girlfriend.*" (she
// has had the title since the cookout; she takes it again); Kelsey hears "the Desk" again and laughs a half-beat after everyone (one
// clause). Rhett: "Kincaid. When's your Ballantine thing?" Caroline: "Tomorrow. Four o'clock. He's going to fail it with dignity." (his
// words on last night's walk, D's wells). Kelsey: "Why does she know that?" s4e3c7_know lunch [canon] ("I told her. At lunch." ->
// "...Okay."; he checks it: the time and the building at Tuesday's lunch, under_the_clock; the phrase on the walk; both true) /
// everybody ("She asks everybody. She's like that." -> Rhett: "She *does.* She knows my *bowl* schedule.") / hand (THU 4 BALLANTINE on
// her palm; "*Now* we both know." / "Received."). 7:45 Kelsey leaves first: "Bye, Desk! *Girls' night!*" / "You're walking them over.
// Gentleman stuff." The walk: Ruth Ann in the middle (nobody arranged it; nobody changed it). Teter desk: Shayna (six feet, folded,
// glasses on a beaded chain). s4e3m13_shayna night [canon] / wave / guests; "Noted." and a look one beat longer; unexplained (she
// remembers the balcony). s4e3ShaynaDesk true. Inner door: "Goodnight, Kincaid. The desk will report." He doesn't look back. She does
// (exterior, one beat; he does not see it). Wes never lies. No "Wes" from Caroline; no "Caroline" from Wes to her. No stats.
PART('house_dinner', {
  title: "Ma’am",
  location: "Phi Lambda Nu · the dining room; Jordan Avenue; Teter Quad",
  time: 'Wed Mar 24, 2010 · 6:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was a good chair." },
    { t: 'p', text: "It had not existed at five o’clock, when Wes said to Teo in the kitchen, in passing, that Kelsey wanted the good chair. Teo had looked at him the way he looked at a line item he had not budgeted for, and put down the cheese grater, and gone upstairs, and come down the front stairs backward with the captain’s chair out of the chapter room: oak, with arms, the seat worn pale by forty years of presidents. He set it at the middle of the long table, dusted it with his dish towel, and went back to the cheese." },
    { t: 'p', text: "Kelsey came in at six and stopped dead in the arch, and put a hand flat on her chest." },
    { t: 'p', text: "“*There* it is,” she said. “I *told* you.”" },
    { t: 'p', text: "“Teo made one.”" },
    { t: 'p', text: "“Teo,” said Kelsey, with feeling, to the kitchen door. She sat in the captain’s chair with her elbows on its arms and her chin up, like a woman about to sentence somebody, and looked down the table at the house, and the house, which loved a bit, cheered her." },
    { t: 'p', text: "The screen door went at five past." },
    { t: 'p', text: "Caroline came in first, in the camel coat, with her bag on her shoulder, and Ruth Ann came in behind her carrying a square tin with a lid in both hands, the way you would carry a tray of something that might go off. Ruth Ann looked at the dining room, all of it, with the face of a person reading a map of a county she had heard of. Caroline lifted the tin out of her hands and set it on the sideboard and took the lid off. Inside, in rows on wax paper, were whoopie pies, each one the size of a hockey puck." },
    { t: 'p', text: "“The desk said it would bring something,” Caroline said to the room. “It has brought Ruth Ann, and Ruth Ann has brought dessert.”" },
    { t: 'p', text: "At the end of the table, the spring pledges stood up." },
    { t: 'p', text: "They did it all at once, without being told; nobody had needed to tell them since the twelfth of March. They stood with their forks in their hands and their napkins sliding off their laps, and said it together, in the low serious voice of boys who had been raised to say it to their grandmothers." },
    { t: 'p', text: "“*Ma’am.*”" },
    { t: 'choice', id: 's4e3m4_maam', style: 'action', prompt: "*The pledges are on their feet.*", options: [
      { tag: 'Wave it off', text: "Wave it off.",
        fx: { flag: { s4e3M4: 'wave' }, log: "Wed Mar 24. The pledges stood for Caroline at dinner. I waved it off." },
        blocks: [
          { t: 'p', text: "He waved them down with his fork, the way you wave off a waiter. They looked at the fork and did not sit. A brother had waved; a brother had not *said.*" }
        ] },
      { tag: 'Bow', text: "Bow.",
        fx: { flag: { s4e3M4: 'bow' }, log: "Wed Mar 24. The pledges stood for Caroline at dinner. I bowed too." },
        blocks: [
          { t: 'p', text: "He half rose out of his chair and bowed to her from the waist over his plate, gravely, with a hand on his chest, and the table howled. Brick pounded the table. Rhett wrote something down." }
        ] },
      { tag: 'At ease', text: "“At ease.”",
        fx: { flag: { s4e3M4: 'atease' }, log: "Wed Mar 24. The pledges stood for Caroline at dinner. I told them at ease." },
        blocks: [
          { t: 'p', text: "“At ease,” he said." },
          { t: 'p', text: "They sat, at once, with enormous relief, because a brother had said a thing that sounded like an order. Tack, at the corner, looked at him over his plate for one second, the way he looked at a pledge’s hospital corner, and went back to eating." }
        ] }
    ] },
    { t: 'p', text: "Caroline looked down the table at the pledges with great kindness." },
    { t: 'p', text: "“The desk is not a ma’am,” she said. “The desk is nineteen.”" },
    { t: 'p', text: "The table laughed. Wes laughed with it, and caught the other thing, the thing nobody else at the table could have: she had said it before, at one minute past midnight on the third of February, into a telephone, from her stair. Nobody else had heard it. She did not look at him. She took off her coat." },
    { t: 'p', text: "The newest of the pledges, a tall soft-faced boy who had not yet learned where to put anything, including himself, was still half standing. He turned in his confusion to the other end of the table, to the captain’s chair, to the next woman in the room, and his mouth went on without him." },
    { t: 'p', text: "“Ma’am—Desk—sorry—*Girlfriend*—”" },
    { t: 'p', text: "The table exploded. Brick put his face in his hands. Sully had to hold his ribs. The pledge sat down and stared at his tacos as if he hoped to be buried in them." },
    { t: 'p', text: "“Capital *G,*” said Rhett, without looking up from his pad." },
    { t: 'p', text: "Kelsey laughed. She threw her head back against the oak of the captain’s chair and laughed with the whole table, a half-beat after the rest of it, and pointed at the pledge with both hands. “I’ll take it,” she said. “I’ll take *Girlfriend.*”" },
    { t: 'p', text: "Caroline sat down beside Ruth Ann, across from her, and smiled at Kelsey, and Kelsey smiled back." },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "Wednesday was tacos; the rota said so. Ruth Ann tried the salsa once and set it down without comment, the way she would have set down a hymnal in the wrong language. Caroline ate a taco with a knife and fork, and Rhett watched her do it with the reverence of a man at a museum." },
    { t: 'p', text: "Halfway through, Rhett looked up from his pad." },
    { t: 'p', text: "“Kincaid. When’s your Ballantine thing? I’m doing the calendar.”" },
    { t: 'p', text: "Wes had a mouthful of taco. Before he could swallow, Caroline answered without looking up from her plate." },
    { t: 'p', text: "“Tomorrow. Four o’clock.” She cut a piece of taco shell neatly in half. “He’s going to fail it with dignity.”" },
    { t: 'p', text: "Rhett wrote it down. *KINCAID. THU 4. DIGNITY.*" },
    { t: 'p', text: "Kelsey had a taco halfway to her mouth. She held it there. She did not put it down and she did not stop smiling, and she said it lightly, across the table, to him, the way you ask somebody how a magic trick was done:" },
    { t: 'p', text: "“Why does she know that?”" },
    { t: 'choice', id: 's4e3c7_know', style: 'dialogue', prompt: "*Why does she know that?*", options: [
      { tag: 'Lunch', text: "“I told her. At lunch.”",
        fx: { flag: { s4e3Know: 'lunch' }, log: "Wed Mar 24. Kelsey asked why Caroline knew my exam time. I said I told her at lunch." },
        blocks: [
          { t: 'p', text: "“I told her. At lunch.”" },
          { t: 'p', text: "He checked it as he said it, the way you check a sum after you have written it down. *Fail it with dignity* had been last night, on the walk back to Read in the rain, her under the umbrella and him in his hood. But Thursday, and four o’clock, and Ballantine had been Tuesday, under the clock, when she had asked for his week and he had given it to her between fries. He had told her at lunch. It came out. It was true." },
          { t: 'p', text: "Kelsey looked at him a moment longer." },
          { t: 'p', text: "“...Okay,” she said, and ate the taco." }
        ] },
      { tag: 'Everybody', text: "“She asks everybody. She’s like that.”",
        fx: { flag: { s4e3Know: 'everybody' }, log: "Wed Mar 24. Kelsey asked why Caroline knew my exam time. I said she asks everybody." },
        blocks: [
          { t: 'p', text: "“She asks everybody. She’s like that.”" },
          { t: 'p', text: "“She *does,*” said Rhett at once, pointing his pen at Caroline as if she were evidence. “She knows my *bowl* schedule. Tuesdays, cosmic, nine o’clock. My own *mother* does not know my bowl schedule.”" },
          { t: 'p', text: "“The desk keeps files,” said Caroline." },
          { t: 'p', text: "The table laughed. Kelsey laughed too, and looked at Caroline, and ate the taco." }
        ] },
      { tag: 'Her hand', text: "“You want my schedule? Give me your hand.”",
        fx: { flag: { s4e3Know: 'hand' }, log: "Wed Mar 24. Kelsey asked why Caroline knew my exam time. I wrote it on her hand." },
        blocks: [
          { t: 'p', text: "“You want my schedule? Give me your hand.”" },
          { t: 'p', text: "She gave it to him across the corner of the table, palm up, suspicious. He took the pen out of Rhett’s hand without asking and wrote on her palm in block capitals, the ballpoint dragging on the skin, while she squirmed and said it *tickled* and that he was *doing* it on *purpose*:" },
          { t: 'p', text: "*THU 4 BALLANTINE*" },
          { t: 'p', text: "She looked at it. Then she turned the hand around and held it up across the table to Caroline, like a badge, like a hall pass." },
          { t: 'p', text: "“*Now* we both know.”" },
          { t: 'p', text: "Caroline read it gravely, all three words, the way she read everything. “Received,” she said." },
          { t: 'p', text: "Rhett held his hand out for his pen and did not get it back until dessert." }
        ] }
    ] },
    { t: 'p', text: "The whoopie pies went round at seven. When Brick said they were the best thing he had ever eaten in this house, Ruth Ann said “Yes,” as a simple fact, and Brick took a second to confirm it." },
    { t: 'card', kind: 'time', text: "7:45 PM" },
    { t: 'p', text: "At quarter to eight Kelsey stood up out of the captain’s chair and bumped it back in to the table with her hip, and kissed the top of Wes’s head." },
    { t: 'p', text: "“I have to go set up the room. Bree’s doing the movie and Bree can’t be trusted with pillows.” She pointed at Caroline, then at Ruth Ann, then at Caroline again. “Bye, *Desk!* Girls’ *night!*” Then down at Wes, close. “You’re walking them over. Gentleman stuff.”" },
    { t: 'p', text: "“Yes, captain.”" },
    { t: 'p', text: "She thanked the screen door on her way out. They heard her do it from the dining room." },
    { t: 'card', kind: 'location', text: "Jordan Avenue · 8:05 PM" },
    { t: 'p', text: "It was the first mild night. The air had something soft in it, wet earth and somebody’s charcoal, and the porches on Jordan had their doors open. They walked north, the three of them, toward Tenth." },
    { t: 'p', text: "Ruth Ann walked in the middle. Nobody had arranged it, and nobody changed it. She carried the tin in front of her in both hands and walked a little faster than either of them, and Caroline walked on her left and Wes on her right, on the street side, and between the two of them, for six blocks, there was always Ruth Ann." },
    { t: 'p', text: "“I have not been to a girls’ night,” Ruth Ann said, at the light on Tenth. “I have been to a quilting.”" },
    { t: 'p', text: "“It is the same thing,” said Caroline, “with a television.”" },
    { t: 'p', text: "Ruth Ann considered this. “Then I will know what to do with my hands.”" },
    { t: 'card', kind: 'location', text: "Teter Quad · the front desk · 8:18 PM" },
    { t: 'p', text: "Behind the Teter front desk, six feet of Shayna Briggs was folded into a desk chair built for somebody a foot shorter, with an organic chemistry textbook open on her knees and her reading glasses on the end of her nose, on their beaded chain. She looked up over them at Ruth Ann, and the tin, and Caroline, and then Wes, and pulled the sign-in binder toward her with one finger." },
    { t: 'choice', id: 's4e3m13_shayna', style: 'action', prompt: "*Shayna, at the desk.*", options: [
      { tag: 'Night', text: "“Night, Shayna.”",
        fx: { flag: { s4e3M13: 'night' }, log: "Wed Mar 24. Walked Caroline and Ruth Ann to Teter. Said goodnight to Shayna at the desk." },
        blocks: [
          { t: 'p', text: "“Night, Shayna.”" }
        ] },
      { tag: 'Wave', text: "A small wave.",
        fx: { flag: { s4e3M13: 'wave' }, log: "Wed Mar 24. Walked Caroline and Ruth Ann to Teter. Waved to Shayna at the desk." },
        blocks: [
          { t: 'p', text: "He lifted a hand to her, a small one, at the height of his chest." }
        ] },
      { tag: 'Guests', text: "“Two guests for Arnett.”",
        fx: { flag: { s4e3M13: 'guests' }, log: "Wed Mar 24. Walked Caroline and Ruth Ann to Teter. Told Shayna, two guests for Arnett." },
        blocks: [
          { t: 'p', text: "“Two guests for Arnett.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s4e3ShaynaDesk: true } } },
    { t: 'p', text: "Shayna wrote their names in the binder in a small square hand, *WHITLOCK* and *YODER*, and under *HOST*, *ARNETT, K.*, and capped the pen." },
    { t: 'p', text: "“Noted,” she said." },
    { t: 'p', text: "Then she looked at him. Over the glasses, from the folded chair, with the textbook on her knees. It was a perfectly friendly look and it went on one beat longer than a sign-in needed, and then it stopped, and she looked back down at the chemistry, and turned a page. She did not say anything else." },
    { t: 'p', text: "He did not know what the beat was for. He decided it was not for anything." },
    { t: 'p', text: "Ruth Ann had already gone through the inner door with the tin, into the hall and the noise of a dorm floor on a Wednesday. Caroline stopped in the doorway with her hand on the frame and turned round to him in the lobby, under the fluorescent light, in front of Shayna and the binder and a girl at the mailboxes in a towel turban." },
    { t: 'p', text: "“Goodnight, Kincaid,” she said. “The desk will report.”" },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'p', text: "He went out through the lobby doors into the soft night with his hands in his pockets, and he did not look back, because there was nothing to look back at: a door, and a girls’ night on the other side of it with his girlfriend at the head of it, which was a good thing, and he was glad of it." },
    { t: 'p', text: "Behind him, in the inner doorway, she had not gone through it yet. She stood with her hand on the frame and watched him go down the steps, for about as long as it takes to read a line, and then she turned and went in. He did not see it." }
  ],
  next: 'girls_night'
});
