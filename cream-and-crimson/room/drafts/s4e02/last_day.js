// S4E02 last_day — "Final Report" — TIER-1 (Group E, Opus; Kelsey present). Sat Mar 20, 10:00 AM – 9:15 PM CDT. Heat 0. Call #60.
// The beach -> the condo (packing) -> the main balcony (Rhett's final report) -> the beach access walkway (the call). Lazy; everyone a
// little sad; Shayna's schedule has a PACKING column; Callie cries at breakfast "pre-emptively". Butler 54-52 over Murray State: Sully
// and Teo watch it in the condo with the blinds down; NO play detail, no tip time: "Butler won by two." (m7 BUTLER road: one line).
// s4e2m13_nora: Nora on Bree's album (fb2009), on the photo of Kelsey on his back at the water: *who is THAT and why is she better than
// you* -> "She's great." [canon] / "Stop." / a photo of the Gulf (MMS). Nora is 16: sibling teasing only. Kelsey reads it over his shoulder.
// RHETT'S FINAL REPORT, the main balcony, sunset, the whole house, girls included. NO DESK IN IT (Rule 6): the belly flop, Sully's
// sunburn, "the *Girlfriend* found a *net*", Callie's tears; one pause at "Alabama" that only the van hears, filled with "bananas".
// Kelsey laughs hardest. THE CALL (#60), 9:05 PM, written by E per the sheet's material: Kelsey in the shower before the last night; the
// house on the sand (LAST NIGHT. BEACH. 9 PM. K + W EXCUSED: last_night seam); the beach access walkway, wind. 6 min. Careful-normal,
// the day after Friday's careful call; neither mentions Wednesday. "on the porch of a very large house with a very small drink"; they
// leave at six; "Come back pink" callback (warm; no jealousy); "The desk will see you Tuesday." / "Under the clock." / "Under the clock,
// Kincaid." No "Wes" from her. calls.count +1 (#60). He goes up the dune steps past the house on the sand (last_night opens there).
// Flag s4e2M13.
PART('last_day', {
  title: "Final Report",
  location: "The condo, Front Beach Road · the beach",
  time: 'Sat Mar 20, 2010 · 10:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Callie cried at breakfast. She did it over a bowl of Froot Loops at the long glass table at ten in the morning, quietly, with the spoon still in her hand, and when Shayna looked at her she said, “It’s *pre-emptive.* I’m getting *ahead* of it,” and went on eating, and crying, both, with great efficiency." },
    { t: 'p', text: "Shayna’s schedule, on the girls’ door, had grown a column overnight. It was headed ***PACKING,*** and it gave every person in the condo a time slot on Saturday afternoon, in fifteen-minute blocks, with the bathroom column alongside it for coordination, and a box at the bottom for Sully that just said ***(EARLY).***" },
    { t: 'p', text: "Nobody wanted to look at it. Everybody went to the beach instead." },
    { t: 'p', text: "It was a lazy day, the laziest of the week, warm and bright with the wind off the water and nobody in a hurry to do anything but lie down. The Gulf was still too cold for anyone but Kelsey, who went in to her knees and screamed on principle and came back out. They lay in a row on their towels like a sentence. Rhett slept. Teo read a library book about the Erie Canal that he had been carrying all week and was on page nine of. Bree went up and down the row with the camera, taking the last pictures of everything, and once, without a word, a picture of the sky." },
    { t: 'p', text: "Kelsey lay with her head on his stomach and her sunglasses on and her hat over the sunglasses, and talked at the sky. She was not sad, she said. She was *pre*-sad. It was a different thing. She had been planning this week since eighth grade and it had been *better* than eighth grade and that was very hard to do, because eighth grade had been *ambitious.*" },
    { t: 'p', text: "“What was on the eighth-grade list?”" },
    { t: 'p', text: "“Dolphins. A boyfriend with a car. A tattoo of a dolphin.”" },
    { t: 'p', text: "“One out of three.”" },
    { t: 'p', text: "“Two. You *have* a car.” She lifted the hat off her face and looked up at him along her own body, upside down. “I’m counting the Accord, bud. Don’t fight me on the Accord.”" },
    { t: 'card', kind: 'time', text: "3:55 PM" },
    { t: 'p', text: "The packing happened, eventually, according to the column. The condo filled with the sound of zippers and Bree saying *Whose is this* in a voice that already knew. Kelsey wrapped the lamp back up in its towel with the care of a woman putting a baby to bed. In the living room Sully and Teo had the blinds down and the television on, with the volume low and both of them leaning toward it on the couch with their elbows on their knees, and neither of them packing in any slot." },
    { t: 'p', text: "Butler won by two." },
    { t: 'p', text: "Sully announced it to the whole condo from the couch, flat, the way he announced his own numbers, and Teo wrote it down." },
    { t: 'if', cond: "f.s4e2M7 === 'butler'", then: [
      { t: 'p', text: "Wes had told Isaiah *obviously.* He had been right twice now. He told nobody, which took some effort." }
    ] },
    { t: 'p', text: "Bree uploaded at half past four, on the condo’s thin wifi, sitting cross-legged on the floor with her laptop on a suitcase, sighing at the progress bar like a woman watching a kettle. The album had eighty-three photos in it now. The two of them were in most of them. In the sunglasses ones they were very clearly the two of them in sunglasses." },
    { t: 'p', text: "His phone buzzed a minute later, and it was his sister." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'Bree Novak', text: "added 22 photos to the album PCB 2K10.", time: 'Saturday at 4:32pm' },
      { from: 'Nora Kincaid', text: "why is kelsey better than you at the beach too", time: 'Saturday at 4:39pm' }
    ] },
    { t: 'p', text: "It was on an old one, from Sunday, Kelsey on his back at the water’s edge, her arms round his neck and her chin on his shoulder and her mouth open in a laugh, with the Gulf behind them going white. Kelsey, packing, came over and read it over his shoulder, and gasped as if somebody had given her a car." },
    { t: 'p', text: "“Your *sister?* Your sister thinks I’m better than you? I *knew* it. I *knew* she liked me. She looked at me at your parents’ table like I was a *math* problem. A *good* one.” She put her chin on his shoulder exactly as in the photograph. “Answer her. Answer her *nicely.*”" },
    { t: 'choice', id: 's4e2m13_nora', style: 'action', prompt: "*Nora. On the album.*", options: [
      { tag: 'True', text: "“She’s great.”",
        fx: { flag: { s4e2M13: 'great' }, log: "Sat Mar 20. Nora said Kelsey was better than me on the album. I said she's great." },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { from: 'Wes Kincaid', text: "She’s great.", time: 'Saturday at 4:41pm' },
            { from: 'Nora Kincaid', text: "ok. she can stay.", time: 'Saturday at 4:42pm' }
          ] },
          { t: 'p', text: "Kelsey read that one too, and pressed both hands over her heart, and went back to the lamp, glowing." }
        ] },
      { tag: 'Brother', text: "“Stop.”",
        fx: { flag: { s4e2M13: 'stop' }, log: "Sat Mar 20. Nora said Kelsey was better than me on the album. I told her to stop." },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { from: 'Wes Kincaid', text: "Stop.", time: 'Saturday at 4:41pm' },
            { from: 'Nora Kincaid', text: "no.", time: 'Saturday at 4:41pm' }
          ] },
          { t: 'p', text: "“*Nicely,*” said Kelsey, and took the phone out of his hand and liked Nora’s comment herself, from his account, and gave it back." }
        ] },
      { tag: 'The Gulf', text: "Send her a photo of the Gulf instead.", noSend: true,
        fx: { flag: { s4e2M13: 'gulf' }, log: "Sat Mar 20. Nora said Kelsey was better than me on the album. I sent her a picture of the Gulf." },
        blocks: [
          { t: 'p', text: "He went out to the balcony and took a picture of the Gulf, the whole flat blue width of it, and sent it to her by itself, with no words, the way she sent him things." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "[picture message]", time: 'Sat 4:43 PM' },
            { from: 'nora', text: "ok fine that's pretty. still her though", time: 'Sat 4:44 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "The main balcony · 7:10 PM" },
    { t: 'p', text: "Rhett filed his final report at sunset, from the main balcony, to the whole house, girls included." },
    { t: 'p', text: "He had prepared. He had a straw, the last of a mysterious supply, and he had put the flamingo shirt back on for the occasion, buttoned to the top, which was formal wear. He stood at the rail with the sun going down into the Gulf behind him, orange and enormous, like a set somebody had paid for, and the house sat in a half circle of plastic chairs in front of him with whatever was left in the cooler, and Bree knelt in front with the camera, and Callie was already crying." },
    { t: 'p', text: "“This is Rhett Strand,” he said, into the straw, “with a final report from Panama City Beach.”" },
    { t: 'p', text: "He covered the week. He covered the belly flop, his own, in the third person, “a flop heard in *three counties,*” and the scandal of the judging, and the man from Ohio State, “who we do not *forgive.*” He covered Sully’s sunburn, “a man the color of our *letters,* on the *floor,* in the *dark,* saying *thirty-one* like a *submarine,*” and Sully, who was a normal color again except for a white stripe on his neck, raised his Coke. He covered Tuesday, and the outlet mall, and Shayna’s schedule, “the most powerful document in the state of Florida.” He covered Callie’s tears, “daily, and at *breakfast,* and once at a *pelican,*” and Callie laughed so hard she cried, which proved the point." },
    { t: 'p', text: "“And in sports,” said Rhett, “the *Girlfriend* found a *net.*”" },
    { t: 'p', text: "Kelsey shrieked and stood up and bowed, and sat down, and laughed until she had to hold onto Wes’s arm." },
    { t: 'p', text: "“Earlier in the week,” Rhett went on, gravely, “in Alabama, the van experienced—”" },
    { t: 'p', text: "He stopped. It was less than a second. Teo, in the chair at the end, had gone perfectly still with his Coke halfway to his mouth, and Sully had looked at the sunset, and Wes had felt the grin coming and held it in his mouth like a cough in church." },
    { t: 'p', text: "“—*bananas,*” said Rhett." },
    { t: 'p', text: "Teo let out his breath. Kelsey, who had no idea, laughed hardest of anybody at *bananas,* which was the funniest thing in the report because it made no sense, and Wes laughed with her, and over her head Teo caught his eye and nodded once, very slightly, as though a law had been tested and found sound." },
    { t: 'p', text: "“The van,” said Rhett, “remains a *vehicle* of *integrity.* This has been Rhett Strand. Good night, Panama City.” And he dropped the straw over the rail into the dunes, like a microphone, and the whole balcony stood up and cheered him, and Callie hugged him, and Bree got it." },
    { t: 'card', kind: 'location', text: "The beach access walkway · 9:04 PM" },
    { t: 'p', text: "At nine the house went down to the sand for the last night, with the cooler and the lantern and Callie’s voice going ahead of them in the dark. On the back of the schedule, under SATURDAY, Shayna had written ***K + W EXCUSED,*** and somebody had drawn a heart beside it." },
    { t: 'p', text: "Kelsey was in the shower. “Ten minutes,” she had said, at the bathroom door, with a towel, pointing at him. “Ten. Then you’re *mine.* Last night. I have *plans,* rookie.”" },
    { t: 'p', text: "He went out the back and down the stairs and out along the wooden walkway over the dune, where the wind came straight off the water and took the sound of everything away. The house was down on the beach to his right, the lantern, the white glow of Bree’s camera screen, Rhett’s voice. The walkway was dark. He stood at the rail at the end of it where it went down in steps to the sand, with his back to the condo and the wind in his ears, and the phone in his hand was already lit." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 9:05 PM' }
    ] },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“**Good evening.**” There was a sound behind her of a large quiet, the quiet of a lot of space outdoors at night. “**The desk is on the porch of a very large house with a very small drink.**”" },
    { t: 'p', text: "“How small?”" },
    { t: 'p', text: "“**It is in a glass that was designed for something larger. The desk has been holding it for forty minutes as a form of identification.**” A pause. “**The desk can hear wind.**”" },
    { t: 'p', text: "“It’s the Gulf. I’m on the walkway over the dune. It’s the last night.”" },
    { t: 'p', text: "“**When do you leave?**”" },
    { t: 'p', text: "“Six. The van leaves at six. The Civic leaves at six-thirty.”" },
    { t: 'p', text: "“**Like civilized people.**”" },
    { t: 'p', text: "He laughed. “Like civilized people.”" },
    { t: 'p', text: "It was easy. It was ordinary, the way last night’s had been ordinary, eight states apart, a porch and a walkway, and they were very good at ordinary when they wanted to be." },
    { t: 'p', text: "He told her about Rhett’s final report. He told her that Rhett had dropped the straw into the dunes like a microphone. He told her about *bananas.*" },
    { t: 'p', text: "“**The desk would like it noted that the van is a vehicle of integrity,**” she said. And then, lightly, the voice of somebody asking after a friend’s friend: “**Did Kelsey come back pink?**”" },
    { t: 'p', text: "He looked down the beach toward the lantern, and up at the lit bathroom window three floors above him, steamed white." },
    { t: 'p', text: "“Pinker,” he said." },
    { t: 'p', text: "“**Good,**” she said, and meant it; he could hear that she meant it. “**The desk is glad.**”" },
    { t: 'p', text: "Somebody called her name from inside the very large house, a woman’s voice, pleasant and carrying. She said, away from the phone, “*Coming,*” and came back." },
    { t: 'p', text: "“**The desk is being summoned. The desk has a reputation to protect, and a very small drink.**” A pause, and in the pause the wind came across the phone on his end and filled it. “**The desk will see you Tuesday.**”" },
    { t: 'p', text: "“Under the clock.”" },
    { t: 'p', text: "“**Under the clock, Kincaid.**”" },
    { t: 'p', text: "The line went. The screen said *Call Ended,* and then *6:11,* and then the time, and he put it in his pocket." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He stood a minute longer at the rail with the wind in his face. Below him, down the beach, the lantern swung as somebody picked it up, and somebody down there was laughing, and three floors up behind him the bathroom window was still white with steam, and Kelsey was singing in it, badly, at the top of her lungs, he could hear her from here. He was smiling. He did not know when he had started." },
    { t: 'p', text: "He turned and went back up the walkway toward the stairs, and the light, and her." }
  ],
  next: 'last_night'
});
