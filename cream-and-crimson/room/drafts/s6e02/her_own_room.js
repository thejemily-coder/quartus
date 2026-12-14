// S6E02 her_own_room — "Her Own Room" — TIER-1 (Caroline exterior; Reid) ★ (DECISIONS S6E02-6 as moved by S6E02-9: Reid, back from the lake, wants her to
//    stay over at Zeta on SUNDAY night Sep 5; she has the column to think over (she files Monday) and goes home). target 1,200, cap 1,300.
// Sun Sep 5, 2010, 9:40 to 11:40 PM. The Lambda Nu porch; North Jordan; the Zeta walk, seen across the street. PLAYS AFTER a_day_not_a_promise, BEFORE the_tally.
// Seam in (careful): "Reid is at the lake until tomorrow night." -> the Range Rover at the curb Sunday evening. Reid lives in the Zeta house all fall.
// b2 Drew retires Rhett's Places check-ins (s6RhettPlacesOff; drew.bond +1 guarded < 30). Written without citing an E1 line ("I'll talk to Strand" is not on the E1 page).
// b3 Reid back on schedule, in his own words: "Two days. My mother, two aunts and a guy from the firm. Tell me somebody held the street." (pays E1's "Somebody hold the street for me.")
// b4 ★ the Zeta door, exterior, the half Wes hears. Caroline: no contractions. b5 one interior paragraph (the relief). He knows which paper; Reid does not.
// m2 s6e02m2_lamp (send | nothing) -> s6e2Lamp. Desk register only. b7 Reid in the WHITLOCK'S chair: "I'm dating a *deadline,* Brother K." Radar: nothing.
// NEVER: Caroline's interior or motive; Caroline and Reid in a room together; sexual framing of them; Reid sulking past one line; "Another time."; the word "avoid";
//    "married to that paper" (Thursday's); a kiss; Wes telling Reid anything true. No PROVISIONAL E1 dependency in this scene.
// Fixed flags: s6ReidStayOver 'declined', s6RhettPlacesOff. Hamilton wound at nine, twenty turns (standing object). Sully day 205.
PART('her_own_room', {
  title: "Her Own Room",
  location: "Bloomington · the Lambda Nu porch; North Jordan",
  time: 'Sun Sep 5, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Half the row was still at a lake, and the other half was on the road back from one. North Jordan on the Sunday night of a holiday weekend had the look of a stage after the play: the lights were all on and nobody was saying anything. Somebody’s sprinkler ticked." },
    { t: 'p', text: "He was in the chair with the tape on it. Sully was on the rail with a Coke, his back against the post, in Tack’s blue cap. Naveen, an independent, was on the end post with the laptop on his knees and his face lit blue. Wes had wound the Hamilton at nine, an hour and more early. Twenty turns. It was right." },
    { t: 'p', text: "“Two-oh-five,” Sully said, to the street." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I’m just saying it out loud. It sounds bigger out loud.”" },
    { t: 'p', text: "The screen door opened and Rhett came out in the linen jacket, with his phone already up and his thumb going." },
    { t: 'p', text: "Drew was at the top of the steps with a clipboard on his knee and a new copy of the chore chart on it, going over the names in black Sharpie because the old copy had been rained on. He did not look up." },
    { t: 'p', text: "“Strand,” Drew said. “Not the porch.”" },
    { t: 'p', text: "“It’s a public service, darling. People like to know where the porch is.”" },
    { t: 'p', text: "“It’s a porch. It was a joke for a week.” Drew went over a K. “The week’s over.”" },
    { t: 'p', text: "Rhett looked at his phone. He looked at the chair beside Wes, which was empty and had *WHITLOCK’S* across the back of it in brown paint with the apostrophe. He looked at Wes, not for long. Then he put the phone into the inside pocket of the jacket and buttoned the jacket over it." },
    { t: 'p', text: "“Strand retires the feature,” he said. “He would like it noted that he retired it and was not cancelled.”" },
    { t: 'p', text: "“Noted,” said Drew, and went over an L." },
    { t: 'p', text: "Nobody said why tonight. Rhett went off toward Atwater, and did not check in there either." },
    { t: 'set', fx: { flag: { s6RhettPlacesOff: true } } },
    { t: 'if', cond: "(s['drew.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'drew.bond': 1 } } } ] },
    { t: 'p', text: "Across the street and down, the Zeta Chi house had its notice on the door and its second floor lit. The Range Rover had come down Jordan at seven and was at the curb with the lake still on it, a film of road up both sides and a dead dragonfly in the grille. Reid had come over at eight with a beer in his hand and his sunburn on, and stood at the foot of the Lambda steps, and reported in before anyone asked." },
    { t: 'p', text: "“Two days,” he had said. “My mother, two aunts and a guy from the firm. Tell me somebody held the street.”" },
    { t: 'p', text: "“It’s where you left it,” Sully had said." },
    { t: 'p', text: "Then he had gone back across to grill on the Zeta side porch, for her. She had come down Jordan at half past eight with her bag on her shoulder and gone up the Zeta walk without looking right or left." },
    { t: 'card', kind: 'time', text: "10:35 PM" },
    { t: 'p', text: "The Zeta front door opened and let a slab of yellow out onto the walk. She came down into it with her bag on her shoulder. Reid was in the doorway behind her in his socks, one hand on the frame." },
    { t: 'p', text: "Voices carried on a street that quiet. Wes heard about half." },
    { t: 'p', text: "“Care. It’s a *holiday.*”" },
    { t: 'p', text: "“The holiday is tomorrow. I have the paper, and I have—” A car went by and took the middle of it. “—that I should like to decide in my own room.”" },
    { t: 'p', text: "“You can decide it in mine. I’ll be quiet. I’m incredibly quiet.”" },
    { t: 'p', text: "“You are not. Goodnight, Reid.”" },
    { t: 'p', text: "She went back up one step and kissed his cheek. Reid laughed, at himself mostly, and said, “Okay. Okay,” and let the door go. Jimmy Calloway was on the Zeta steps with a paperback held open to the porch light, and he did not look up from it." },
    { t: 'p', text: "“Caro.”" },
    { t: 'p', text: "“Jimmy.”" },
    { t: 'p', text: "That was all of it between them, and it was not nothing. She came down the walk and turned north." },
    { t: 'p', text: "She walked up the far side of Jordan alone, two hundred yards, past the Lambda porch, and did not turn her head. Her bag was on her shoulder and her hand was on the strap. Wes did not lift his. Sully watched her go all the way past, and then looked down into his Coke as if somebody had dropped something in it." },
    { t: 'p', text: "He had braced for it all evening. He had sat in the chair since dark and watched the Zeta second floor, and told himself he was watching the street, and waited for that light to go out with her on the far side of it. It had not happened. She was walking home. And the relief that went through him was the ugliest thing he had felt all week, worse than Thursday, because there was not one ounce of it that was his to feel. He had no claim on which room she slept in. He had a parking lot and a coffee and a sentence. She had said *the paper* to Reid, and Reid had heard the *Daily Student*. Wes knew which paper she meant, and that it was in Chicago." },
    { t: 'set', fx: { flag: { s6ReidStayOver: 'declined' } } },
    { t: 'p', text: "Sully slid off the rail at a quarter to eleven, said, “Going up,” to nobody in particular, and went in. Naveen shut the laptop without being asked anything and followed him, with the cord trailing." },
    { t: 'p', text: "At ten to eleven, on the second floor of the Kappa Rho house, at the front, a lamp came on. It was warm, and it stayed inside its shade." },
    { t: 'p', text: "The phone was in his hand. The thread was open. It said *CORRECTIONS DESK* at the top, and under that it said nothing a boyfriend could not have read over her shoulder, all the way back to August, and that had never once been an accident." },
    { t: 'choice', id: 's6e02m2_lamp', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', prompt: "Her lamp is on. The thread is open.", time: 'Sun 10:50 PM', options: [
      { tag: 'Send', text: "*did the shade survive the evening*", sms: "did the shade survive the evening",
        fx: { flag: { s6e2Lamp: 'send' }, log: "Sun Sep 5, late. Her lamp came on. I asked if the shade survived the evening." },
        blocks: [
          { t: 'p', text: "It went. He watched it go. Four minutes, by the clock on the phone, which he did not look at more than six times." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "It is doing its work. So am I. Goodnight.", time: 'Sun 10:54 PM' }
          ] },
          { t: 'p', text: "Twelve words, with capitals and full stops. A shade, a desk, a time of night. Anyone at all could have read it." }
        ] },
      { tag: 'Nothing', text: "Put the phone face down on the arm of the chair.", noSend: true,
        fx: { flag: { s6e2Lamp: 'nothing' }, log: "Sun Sep 5, late. Her lamp came on. I put the phone face down and sent nothing." },
        blocks: [
          { t: 'p', text: "He put it face down on the arm of the chair, on the tape, and left his hand on top of it. The lamp went on being a lamp. He had nothing to tell her that would go in that thread, and the thread was the only place he had." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:05 PM" },
    { t: 'p', text: "Reid came back across the street with two beers, one held out in front of him like a ticket. He climbed the steps and dropped into the chair beside Wes, the painted one, and stretched his legs out and did not read the back of it. It had never occurred to him to check." },
    { t: 'p', text: "“She’s working,” Reid said. He handed over the second beer. “On Labor Day *weekend.* I said, Care, you’re taking it literally. I drove four hours with the good steaks in a cooler. She ate half of one and went home to work.” He tipped the bottle at the dark up the street. “I’m dating a *deadline,* Brother K.”" },
    { t: 'p', text: "He was not angry. He was a man whose evening had come out shorter than he had planned, and he had already decided it was funny. He asked about Wes’s week, and then, with his eyebrows up, he wanted the Pi Theta again, slower." },
    { t: 'p', text: "Wes gave him one sentence. “It was a party, and she was nice, and that’s the whole thing.”" },
    { t: 'p', text: "“The *whole thing,*” said Reid, delighted, to the street. “Listen to him.”" },
    // In-scene read of m2: on 'nothing', her unprompted goodnight arrives face down under his hand while Reid is in her chair.
    { t: 'if', cond: "f.s6e2Lamp === 'nothing'", then: [
      { t: 'p', text: "At ten past eleven the phone moved under his hand on the arm of the chair, once. He did not turn it over. Reid was telling him about one of the aunts, and the phone lay on its face on the tape and kept whatever it had. When Reid went in for a third beer, Wes turned it over." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Goodnight.", time: 'Sun 11:10 PM' }
      ] },
      { t: 'p', text: "One word, with a capital and a full stop. He had not asked for it. He put the phone back on its face before the screen door opened." }
    ] },
    { t: 'p', text: "Reid stayed till half past. He had never been easier. He talked about Akron and a cooler he had his eye on, and once he knocked Wes’s bottle with his own for no reason at all. There was nothing in his face but the weekend. Then he went back across Jordan in his socks, carrying the empties." },
    { t: 'p', text: "At twenty to twelve the lamp on the second floor of the Kappa Rho house went out." },
    { t: 'p', text: "Reid, on his own porch across the street, did not look up. He did not know which window it was. Wes did." }
  ],
  next: 'the_tally'
});
