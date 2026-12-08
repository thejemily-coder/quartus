// S4E04 third_street — "Leave Me Alone" — TIER-1 SET PIECE (Group B, Kelsey). Sat Mar 27, 4:31 - 5:14 PM. POV Wes.
// First follow (fixed): the corner of Jordan and Third, "Kels—" / "Just leave me *alone*, Wes." (loud; a car stops, a bike swerves).
// lindsay.vouch set 0 then +1 (hidden; Lindsay sees it from up the block). Four seconds; second follow: c3 (please / name / silent),
// every road ends on the quiet "Please leave me alone." and he stops and stays stopped; vouch +1; followedTwice. Lindsay (black wool
// cape coat, Peyton's red leash round her wrist, no Peyton) meets her on the sidewalk, holds her, looks back at him, says nothing to him.
// 4:49 m4 Teo (*where r u*): answer 6 min / none 11 min ("House. Come on."). 5:14 the Lambda Nu back steps: c4 text (alone / stopped /
// yours), typed three times, deleted twice; no "I'm sorry" (SORRY road: she told him not to be; others: sorry wants an answer). No
// receipts (2010 SMS). Nothing comes back. -> greek_row.
PART('third_street', {
  title: "Leave Me Alone",
  location: "Third Street; the corner of Jordan; then the Lambda Nu back steps",
  time: 'Sat Mar 27, 2010 · 4:31 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He went." },
    { t: 'p', text: "He went down the walk between the cornhole lanes, past Callie and her camera, past the cooler and Sully standing over it, and out through the gap in the low hedge onto the sidewalk, and the lawn let him go the way it had let her go, by stepping back. He put the water bottle down on somebody’s retaining wall without looking where. Then he was on Third Street with the darty behind him and the speaker in the upstairs window going on playing to the street as if nothing had happened, and up ahead, a hundred yards up, a gray hoodie." },
    { t: 'p', text: "She was not running. Kelsey ran for a living, she ran down balls that were already out of bounds, and she was not running now; she was walking fast with her arms wrapped round her and her head down, the way you walk into a wind, though there wasn’t any wind. He could hear her from here. He could hear her over the traffic." },
    { t: 'p', text: "He jogged, and then he made himself walk, because you did not run at somebody crying on a public street like a man chasing a bus, and then he jogged again." },
    { t: 'p', text: "Third Street went by on both sides of him in long slow pieces. Porches. A girl on a porch swing with a beer, who stopped swinging. Two guys in lawn chairs on a roof over a bay window with a radio between them, and the radio had the game on, the first minutes, a man’s voice saying *Butler* and *Kansas State* and *from Salt Lake City*, and both guys on the roof turned their heads all the way round to watch the girl go by below them sobbing, and then the boy behind her. A dog in a yard. A recycling bin on its side. Every house on the street had a window, and every window had a face in it, or the possibility of one, and he felt every one of them on him like heat off a stove." },
    { t: 'p', text: "He caught her at the corner of Jordan." },
    { t: 'p', text: "She had stopped at the curb, because the light was against her and there were cars, and she was standing there with her back to him and her shoulders going, waiting to cross, and he came up behind her, close but not too close, an arm’s length, and said it." },
    { t: 'p', text: "“Kels—”" },
    { t: 'p', text: "She wheeled on him." },
    { t: 'p', text: "“Just leave me *alone*, Wes!”" },
    { t: 'p', text: "She screamed it. Her whole face screamed it, red and wet and wide open, and it went off the corner like a shot. A car coming down Jordan stopped dead in the middle of the intersection with its brake lights on, though nobody was in front of it. A kid on a bike coming along the sidewalk swerved off the curb into the gutter, wobbled, caught himself on one foot, said “*Jesus*,” and went on, looking back. Across the street a man walking a Labrador stopped walking it." },
    { t: 'p', text: "Wes stopped." },
    { t: 'p', text: "He stopped as if she had put a hand flat on his chest, which she had not. He stood on the corner of Jordan and Third with his hands open at his sides and did not move. The light changed. The car that had stopped went on, slowly. Kelsey turned around and crossed against nothing, against the walk sign blinking, with her arms round herself, and went on up the next block." },
    { t: 'if', cond: "s['lindsay.vouch'] == null", then: [ { t: 'set', fx: { setStat: { 'lindsay.vouch': 0 } } } ] },
    { t: 'if', cond: "(s['lindsay.vouch'] || 0) < 5", then: [ { t: 'set', fx: { stat: { 'lindsay.vouch': 1 } } } ] },
    { t: 'p', text: "A block up, on the far sidewalk, a tall figure in something black was coming the other way, toward the corner, toward the darty, at a walk; and when the shot went off the corner the figure did not stop, as the man with the dog had stopped. It walked faster. Wes saw it and did not see it. He was looking at the gray hoodie." },
    { t: 'p', text: "He counted. He did not mean to; it was the thing his mouth did when he had to hold still, it was the watch at night and the catcher’s crouch and the last four seconds of anything. *One. Two. Three. Four.*" },
    { t: 'p', text: "Then he went again." },
    { t: 'p', text: "He crossed on the blinking hand and went up the next block after her, not jogging now, walking, faster than her and gaining slowly, and the faces in the windows came with him, and he could hear a roar from somewhere, a TV through a screen door, a crowd in Salt Lake City reacting to something, and it sounded like the street was laughing." },
    { t: 'choice', id: 's4e4c3_follow', style: 'dialogue', prompt: "*Half a block on. She is right there.*", options: [
      { tag: 'Please', text: "“Kels. Please. Let me just walk with you—”",
        fx: { flag: { s4e4Follow: 'please' }, log: "Sat Mar 27, 4:34 PM. Went after Kelsey again. Asked if I could just walk with her." },
        blocks: [
          { t: 'p', text: "“Kels. Please.” He was a step behind her shoulder. “Let me just walk with you—”" },
          { t: 'p', text: "She stopped on *walk*. She stopped so short he nearly went into her, and she turned around, slowly, all the way round, and looked up at him." },
          { t: 'p', text: "She was not screaming now. Her face had gone past it. She looked at him the way you look at someone across a hospital bed." }
        ] },
      { tag: 'Name', text: "“Kelsey.”",
        fx: { flag: { s4e4Follow: 'name' }, log: "Sat Mar 27, 4:34 PM. Went after Kelsey again. Said her name." },
        blocks: [
          { t: 'p', text: "“Kelsey.”" },
          { t: 'p', text: "She stopped." },
          { t: 'p', text: "He almost never used all of it. She was Kels, she was bud right back at him, she was captain, she was *Arnett steps to the line*. *Kelsey* was what her mother called down a stairwell, and what was printed on a roster, and what was on her scarf. He heard it come out of his own mouth on that sidewalk, all two syllables of it, and so did she, and it stopped her like a hand on her arm." },
          { t: 'p', text: "She turned around, slowly, all the way round, and looked up at him. She was not screaming now. Her face had gone past it. She looked at him the way you look at someone across a hospital bed." }
        ] },
      { tag: 'Silent', text: "Say nothing. Walk a car-length behind her.",
        fx: { flag: { s4e4Follow: 'silent' }, log: "Sat Mar 27, 4:34 PM. Went after Kelsey again. Didn't say anything. Walked a car-length behind her." },
        blocks: [
          { t: 'p', text: "He did not say anything. He dropped back, a car-length, the length of the Accord, and walked there, behind her, matching her, so that she would know he was there and would not have to hear him." },
          { t: 'p', text: "He made it twenty yards." },
          { t: 'p', text: "Then she stopped and turned round, because he was not talking. He saw it in her face as she turned: that it was worse, that silence was worse, a boy walking quiet behind a crying girl a car-length back like a bodyguard, like a dog, like something she would have to keep turning around to check was still there. She looked up at him across the car-length. She was not screaming now. Her face had gone past it. She looked at him the way you look at someone across a hospital bed." }
        ] }
    ] },
    { t: 'p', text: "“Please leave me alone,” Kelsey said." },
    { t: 'p', text: "Quiet. Not even to him, quite; to the space between them on the sidewalk. Her voice had nothing in it. It had been used up on the corner and on the steps and in a loft yesterday afternoon, and this was what was left at the bottom of it, and she had spent the very last of it on *please*." },
    { t: 'p', text: "It was worse than the scream. The scream had been for the street. This was for him." },
    { t: 'p', text: "He stopped." },
    { t: 'p', text: "He stopped where he was, on a square of sidewalk heaved up a little by a maple root, outside a yellow house with a FOR RENT AUG sign in the front window, and he stayed stopped. He did not say *okay*. He did not say anything. He nodded, once, so she would know he had heard her, and he kept his feet where they were." },
    { t: 'p', text: "She turned and went on." },
    { t: 'set', fx: { flag: { followedTwice: true } } },
    { t: 'if', cond: "(s['lindsay.vouch'] || 0) < 5", then: [ { t: 'set', fx: { stat: { 'lindsay.vouch': 1 } } } ] },
    { t: 'p', text: "Then he saw who the tall figure in black was." },
    { t: 'p', text: "Lindsay Arnett was coming down the sidewalk from the far end of the block, fast, almost running now, in a long black wool cape of a coat buttoned to the chin, with a red leash wound three times round her right wrist and nothing on the end of it. No Peyton. She had left the dog at home for a darty and brought his leash anyway, the way you bring your keys." },
    { t: 'p', text: "Kelsey saw her and walked straight into her." },
    { t: 'p', text: "She did not slow down or speak. She walked into her sister the way you walk into a wall in the dark, and Lindsay caught her, both arms, the cape going round both of them like a tent, and held her. Kelsey’s face was in her collar. Kelsey’s shoulders were going. Lindsay held her standing up in the middle of the sidewalk on Third Street with the leash hanging from her wrist down Kelsey’s back, and rocked her, very slightly, side to side, the way you rock something much smaller." },
    { t: 'p', text: "Over Kelsey’s head, Lindsay looked back down the block." },
    { t: 'p', text: "She looked at Wes. He was half a block off, outside the yellow house, on his square of heaved-up sidewalk, standing exactly where he had been told to stand, with his hands open at his sides. Lindsay looked at him for a long time over her sister’s hair. He could not read it. He had sat in her kitchen with a cape round his own neck and answered ten questions and been told *Kelsey, I’m keeping him*, and he could not read one thing in her face now. It was not hate. It was not anything he had a word for. It was a look of somebody taking a measurement." },
    { t: 'p', text: "She did not say anything to him. She did not call out or wave him off or shake her head. She looked, and finished looking, and then she turned Kelsey round inside the cape, one arm still all the way round her, and walked her away, up the block and round the far corner, toward Smith Avenue, the red leash swinging, and they were gone." },
    { t: 'p', text: "He stood there." },
    { t: 'p', text: "The darty was still going on behind him, two blocks back; he could hear the speaker if he listened, faint, a bass line with no song on it. The two guys on the roof with the radio would be watching the game now. A girl he did not know came out of the yellow house with a bag of trash and saw him and went back inside with it." },
    { t: 'p', text: "He did not go after her. He had been told twice, and the second time had been *please*, and he understood that there would not be a third time; there would only be him walking up the block after her and Lindsay with everybody watching, and that would be a thing he was doing *to* her. So he stood. It was the only thing left that he could do for her, and he did it, on a square of sidewalk outside a house for rent, with his hands at his sides, and he did it as hard as he had ever done anything." },
    { t: 'p', text: "After a while he sat down on the low wall in front of the yellow house." },
    { t: 'card', kind: 'time', text: "4:49 PM" },
    { t: 'p', text: "His phone went in his jacket. He had it out before it had finished buzzing, with his heart going, and it was not her." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Teo', items: [
      { from: 'teo', text: "where r u", time: 'Sat 4:49 PM' }
    ] },
    { t: 'choice', id: 's4e4m4_teo', style: 'phone', app: 'sms', owner: 'wes', thread: 'Teo', time: 'Sat 4:49 PM', prompt: "*where r u*", options: [
      { tag: 'Answer', text: "“Third and Jordan.”", sms: "Third and Jordan.",
        fx: { flag: { s4e4Teo: 'answer' }, log: "Sat Mar 27, 4:49 PM. Teo asked where I was. Told him Third and Jordan." },
        blocks: [
          { t: 'p', text: "It was not quite true. He was a block and a half past Third and Jordan. But it was close enough for Teo, who could find anything in Bloomington from a cross street." },
          { t: 'p', text: "Six minutes. He knew it was six because he watched them go, one at a time, at the top of the screen. Then Teo came round the corner at a walk, in his jacket with the sky-blue collar showing, alone, and looked up the block, and saw him, and came on without hurrying." }
        ] },
      { tag: 'No reply', text: "Don’t answer.", noSend: true,
        fx: { flag: { s4e4Teo: 'none' }, log: "Sat Mar 27, 4:49 PM. Teo asked where I was. I didn't answer. He found me anyway." },
        blocks: [
          { t: 'p', text: "He put the phone back in his pocket. He did not want to be anywhere anybody could be told." },
          { t: 'p', text: "Eleven minutes. Then Teo came round the corner at a walk, in his jacket with the sky-blue collar showing, alone, with his own phone in his hand and his face set the way it was on a Sunday morning when the kitchen had been left a mess. He had walked Third Street from the Taus’ lawn, block by block, looking up every side street and into every yard, because he had decided Wes would be on Third Street and Teo was not often wrong about where things would be. He looked up the block and saw him, and put his phone away, and came on without hurrying." }
        ] }
    ] },
    { t: 'p', text: "He stopped in front of the wall and looked down at Wes, and did not ask him anything. Not how it went. Not where she was. Not what she’d said. Teo had been on the lawn; Teo knew what she had said. He did not say *I’m sorry, man* or *she’ll come around* or any of the things people say. He stood there with his hands in his jacket pockets and waited until Wes looked up at him." },
    { t: 'p', text: "“House,” Teo said. “Come on.”" },
    { t: 'p', text: "Wes got up and came on." },
    { t: 'p', text: "They walked back the other way, down Third to Jordan and down Jordan to the house, not talking, Teo half a step in front the whole way, steering, the way you walk a man home from a bar without letting him know he is being walked home. At the corner of Jordan and Third Teo glanced at the curb where she had wheeled on him, as if he could still see it there, and then did not glance at it again." },
    { t: 'card', kind: 'time', text: "5:14 PM" },
    { t: 'p', text: "The back steps of the Lambda Nu house faced the lot and the dumpster and the alley, and nobody sat on them who wanted to be seen. Wes sat on the second one with his elbows on his knees and his phone in both hands. Teo had taken him through the side door and out the back without passing the TV room, and had said “Kitchen’s open,” to the screen door, and gone in, and left him." },
    { t: 'p', text: "Through the wall behind him he could hear the house watching the game. He could hear it being careful. A roar would start and get strangled halfway up, as if somebody in there had remembered something and put a hand over the room’s mouth." },
    { t: 'p', text: "Forty-three minutes since the steps. He was not going to let it be an hour." },
    { t: 'p', text: "He typed it." },
    { t: 'p', text: "He read it. He deleted it, holding the key down and watching the letters go backward out of the box one at a time like people backing out of a room." },
    { t: 'p', text: "He typed it again, the same words, almost; a comma moved. He read it. He deleted it." },
    { t: 'if', cond: "f.s4e4Refusal === 'sorry'", then: [
      { t: 'p', text: "There was a word he kept not putting in, and he noticed himself not putting it in. *Sorry.* It wanted to go at the front of the thing, where it went in every text anybody sent after anything. He did not put it there. She had stood on her own steps an hour ago and told him not to be sorry at her, *don’t you dare*, and whatever else he did today he was going to do the one thing she had asked him for that he could still do." }
    ], else: [
      { t: 'p', text: "There was a word he kept not putting in, and he noticed himself not putting it in. *Sorry.* It wanted to go at the front of the thing, where it went in every text anybody sent after anything. He did not put it there. *Sorry* was a word that wanted something back. It stood at the end of a sentence holding its hand out, waiting for *it’s okay*, and he was not allowed to want anything back. She had told him so twice, and the second time had been *please*." }
    ] },
    { t: 'p', text: "He typed it a third time." },
    { t: 'choice', id: 's4e4c4_text', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Sat 5:14 PM', prompt: "*Within the hour.*", options: [
      { tag: 'Alone', text: "“I’ll leave you alone like you asked. I’m not going anywhere. Whenever you want to hear it, I’ll tell you all of it.”", sms: "I'll leave you alone like you asked. I'm not going anywhere. Whenever you want to hear it, I'll tell you all of it.",
        fx: { flag: { s4e4Text: 'alone' }, log: "Sat Mar 27, 5:14 PM. Texted Kelsey that I'd leave her alone like she asked, that I'm not going anywhere, and that I'll tell her all of it when she wants." },
        blocks: [
          { t: 'p', text: "He sent it before he could read it a fourth time." }
        ] },
      { tag: 'Stopped', text: "“I stopped because you asked. That’s the only reason. I love you. Whenever you want all of it, I’ll tell you.”", sms: "I stopped because you asked. That's the only reason. I love you. Whenever you want all of it, I'll tell you.",
        fx: { flag: { s4e4Text: 'stopped' }, log: "Sat Mar 27, 5:14 PM. Texted Kelsey that I only stopped because she asked, that I love her, and that I'll tell her all of it when she wants." },
        blocks: [
          { t: 'p', text: "He sent it before he could read it a fourth time." }
        ] },
      { tag: 'Yours', text: "“Okay. Leaving you alone. Not going anywhere. When you want all of it, it’s yours.”", sms: "Okay. Leaving you alone. Not going anywhere. When you want all of it, it's yours.",
        fx: { flag: { s4e4Text: 'yours' }, log: "Sat Mar 27, 5:14 PM. Texted Kelsey okay, I'm leaving you alone, not going anywhere, and all of it is hers when she wants it." },
        blocks: [
          { t: 'p', text: "He had not planned to start with *Okay.* It was just what came, the oldest word he had. He sent it before he could read it a fourth time." }
        ] }
    ] },
    { t: 'p', text: "It went. The little green bubble slid up into the thread under *Of course. I’m here when you want me.* and sat there, and that was all the phone would tell him. It would not tell him if it had arrived. It would not tell him if she had looked. There was no way, on a back step, to know that a thing you had sent had been read by anyone; you sent it, and it went out of your hands into the air, and after that it was the air’s." },
    { t: 'p', text: "He held the phone and watched it." },
    { t: 'p', text: "The screen went dark. He lit it. It went dark." },
    { t: 'p', text: "Behind him through the wall the house began to roar at something in Salt Lake City, and got halfway up, and stopped, all at once, as if it had been told." },
    { t: 'p', text: "Nothing came back." }
  ],
  next: 'greek_row'
});
