// S4E06 cold_open — "Two Inches" — TIER-1 (Group B: Kelsey; Caroline at the window). Mon Apr 5, 2010, 11:18 – 11:36 PM.
// Phi Lambda Nu, the TV room and the porch. Preludes: Sully's 52 (returned); Hannah's Monday (m1). Verified sequence only (§9):
// Duke 60-59; Hayward's baseline fadeaway over Zoubek misses; Zoubek fouled, makes the first (61-59, 3.6 s), misses the second on
// purpose; Hayward up the right side, one screen at midcourt, lets it go from just past half court; backboard, rim, out. No announcer
// named, no tip time. Caroline on the glider outside the front window since the under-eight timeout ("The desk does not attend. It
// observes."); exterior only. Kelsey in at the under-four in Rick's old Butler T-shirt; thanks the storm door. c1 ★ s4e6c1_stand
// INSIDE / PORCH (ledger +1, clamped); the last paragraph written twice under if s4e6Stand. m2 Isaiah 11:33. 11:36 he walks Kelsey to
// Teter (the walk is not staged; no goodbye from Caroline is staged). Not used: Mamaw's "sandwich", "As friends do.", any touch W/C.
PART('cold_open', {
  title: "Two Inches",
  location: "Phi Lambda Nu · the TV room; the porch",
  time: 'Mon Apr 5, 2010 · 11:18 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The day had started the way his days started now, with a number through a cinderblock wall." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "52.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "52.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'p', text: "And at five to eight, with Isaiah’s clock radio going one bar at a time on the other side of the room, the other one. It was Monday. On Mondays there were two." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "monday.", time: 'Mon 7:55 AM' }
    ] },
    { t: 'choice', id: 's4e6m1_hannah', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:56 AM', prompt: "*monday.*", options: [
      { tag: 'Three', text: "“3.”", sms: "3.",
        fx: { flag: { s4e6Hannah: '3' }, log: "Mon Apr 5, 7:56 AM. Hannah's Monday. I sent 3." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "3. up one. holidays do that. monday.", time: 'Mon 7:57 AM' }
          ] },
          { t: 'p', text: "Up one. She had last week’s in her head, the way she had all of them. He put the phone in his pocket and went to find a clean shirt." }
        ] },
      { tag: 'One', text: "“1.”", sms: "1.",
        fx: { flag: { s4e6Hannah: '1' }, log: "Mon Apr 5, 7:56 AM. Hannah's Monday. I sent 1." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "1. writing that one in pencil. monday.", time: 'Mon 7:58 AM' }
          ] },
          { t: 'p', text: "Pencil. She had not called him a liar. She had only declined to use ink. He put the phone in his pocket and went to find a clean shirt." }
        ] },
      { tag: 'Six', text: "“6.”", sms: "6.",
        fx: { flag: { s4e6Hannah: '6' }, log: "Mon Apr 5, 7:56 AM. Hannah's Monday. I sent 6." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "6. big week over there. drink some water. monday.", time: 'Mon 7:57 AM' }
          ] },
          { t: 'p', text: "She took it the way she took a pulse. She wrote it down and told him to drink water. He put the phone in his pocket and went to find a clean shirt." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Phi Lambda Nu · the TV room · 11:18 PM" },
    { t: 'p', text: "Forty men and a dog, and nobody sitting down right." },
    { t: 'p', text: "They were on the backs of the couches and the arms of the couches and the radiator cover. The spring pledges had the floor, knees up, in rows, like a class picture. Tack stood in the corner by the door with his arms folded and his cap pulled down. Colin had the one good chair and was not using the back of it. Brick filled the hall doorway. Herman B lay in the middle of the rug in front of all of them with his chin on a pledge’s shoe, the only one in the house who had seen it coming." },
    { t: 'p', text: "The television had been on since about 2006, because its button had broken in that position, and tonight for once it was on something. CBS. A football stadium in Indianapolis with a basketball court set down in the middle of it like a postage stamp on a tablecloth. Duke 60, Butler 59. Butler’s ball. A timeout." },
    { t: 'p', text: "It was warm for April, and the front window was up a hand’s width at the bottom to let the room breathe. Through it, three feet along the porch, was the glider, and Caroline was in the glider." },
    { t: 'p', text: "She had eaten at the house. It was Monday; the cook had put her plate down without being asked. She had watched the first half from the end of the long couch with her ankles crossed, and at the under-eight timeout she had picked up her bag and gone out through the storm door, and sat down outside the window, and turned the glider a few degrees so that it faced the glass. Nobody had said why. One of the pledges, the tall one with the ears, had put his head out the door and told her there was room on the couch, ma’am, there was plenty of room." },
    { t: 'p', text: "“The desk does not attend,” she had told him. “It observes.”" },
    { t: 'p', text: "So she observed. She sat on the other side of the pane in the camel coat with her bag on the boards beside her, and the television made her face blue and then green and then blue, and she watched a basketball game through a window the way people watch weather." },
    { t: 'p', text: "Kelsey had come at the under-four." },
    { t: 'p', text: "He had seen her first through the glass: up the porch steps at a run, her father’s old Butler T-shirt down to the tops of her thighs over her jeans, the collar gone soft and the bulldog cracked across the chest. She had stopped at the glider. She had said something to Caroline with both hands, bright, quick, and Caroline had answered it with a nod and three or four words, and he had not been able to hear any of it. Then the storm door banged." },
    { t: 'p', text: "“*Thank* you,” she told it, over her shoulder, and then, to the room, out of breath: “Did I miss it? Tell me I didn’t miss it. Chapter went *forty minutes* over. It’s formal week. We voted on *napkins.*”" },
    { t: 'p', text: "“You missed nothing,” Rhett said, without turning around. “It has been four minutes of tall men falling down.”" },
    { t: 'p', text: "The pledges had made a hole for her without being told, and she had come through it and got up on the arm of the couch beside him with one foot on the cushion and her hand on the back of his neck, and that was where she had been for three and a half minutes of basketball, calling every Duke player by a name she had given him herself." },
    { t: 'p', text: "Now it was the timeout. The room breathed out. Somebody went for the kitchen and was told to sit down. On the screen five boys in white stood in a ring with their arms round each other’s shoulders and looked at a clipboard." },
    { t: 'p', text: "Wes looked at the window." },
    { t: 'p', text: "She had not moved. One pane of old glass, a hand’s width of open air under it, and the whole room on this side." },
    { t: 'choice', id: 's4e6c1_stand', style: 'action', prompt: "The last timeout. Duke 60, Butler 59.", options: [
      { tag: 'Inside', text: "Stay where you are, on the couch arm with Kelsey.",
        fx: { flag: { s4e6Stand: 'inside' }, log: "Mon Apr 5, the national final. Watched the last shot inside, with Kelsey." },
        blocks: [
          { t: 'p', text: "He stayed where he was. Kelsey slid down off the arm onto the cushion edge beside him, so that her hip was against his, and took his hand off his knee and put it in her lap, and put both of hers round it." },
          { t: 'p', text: "“I can’t look,” she said, looking." },
          { t: 'p', text: "The ball came in. The room went quiet all at once, forty men, like a held breath with a dog in it. Butler worked it round and it went to Hayward, as everybody in Indiana had known it would, and he drove the right baseline with the seven-footer going with him step for step, and went up, falling away, and let it go over the top of the tallest arm in the building." },
          { t: 'p', text: "It hit iron. Zoubek took it out of the air and was fouled, and the whole room made one low sound, a floor settling." },
          { t: 'p', text: "Three point six seconds." },
          { t: 'p', text: "He made the first. 61–59. Kelsey’s hands closed. She was not squeezing; she was past squeezing. She had his hand between both of hers and she was holding it hard enough that he could feel the bones of it, his and hers, the callus at the heel of her palm, the small hard knuckles laid across his own. She did not know she was doing it. She was looking at the television with her mouth a little open." },
          { t: 'p', text: "The second one he missed on purpose. It came off hard and Hayward had it, and turned, and the room got to its feet." },
          { t: 'p', text: "All of it. The pledges came up off the floor in one piece. Colin was standing. Tack had come off his wall. Kelsey had pulled him up by the hand without letting go of it, and Hayward went up the right side with the ball, three dribbles, four, and just across the half-court line he let it go." },
          { t: 'p', text: "It was in the air a long time. Long enough to see that it was straight. Long enough for forty men to believe a thing together, standing up, in a room in Bloomington, with their hands out from their sides." },
          { t: 'p', text: "Backboard. Rim." },
          { t: 'p', text: "Out." },
          { t: 'p', text: "Then the sound a room makes. Not a groan; a groan has shape. This was forty people putting the same thing down at the same moment, and under it, from the rug, Herman B sighing through his nose." },
          { t: 'p', text: "Sully had a Coke with a lime in it and did not say anything. He was looking at the corner of the screen where the clock had been. The box under the television would have it, every frame, and he would run it back in the morning, and it would not go in then either." },
          { t: 'p', text: "“Gentlemen,” Rhett said, to the ceiling, quietly, for him. “Moment of silence.”" },
          { t: 'p', text: "Kelsey still had his hand. She let her breath go, all of it, and leaned her forehead on his shoulder for exactly one second, and came back up." },
          { t: 'p', text: "“Dad’s going to be so quiet,” she said. “He’s going to be quiet for a *week.*” She laughed, and it shook. “Mom’s going to have to *feed* him.”" },
          { t: 'p', text: "On the screen, boys in blue were running at each other. A boy in white stood at half court with his hands on his head, looking at the basket as if it had said something to him." }
        ] },
      { tag: 'The porch', text: "Step out, just for the timeout.",
        fx: { flag: { s4e6Stand: 'porch' }, log: "Mon Apr 5, the national final. Stepped out at the last timeout and watched the last shot from the porch, beside the glider." },
        blocks: [
          { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
          { t: 'p', text: "“One second,” he said. “I’m going to make her come in.”" },
          { t: 'p', text: "“Tell her there’s *room!*” Kelsey said, already turning to tell the pledge on her other side what a baseline was. “Tell her I’ll *share!*”" },
          { t: 'p', text: "He went out through the storm door. The air on the porch was soft and smelled like somebody’s cut lawn. Caroline did not look up; she moved her bag six inches along the boards with the side of her shoe, which was not an invitation, only housekeeping." },
          { t: 'p', text: "“You can’t watch it through a window.”" },
          { t: 'p', text: "“The desk can.”" },
          { t: 'p', text: "“There’s a couch. Kelsey says she’ll share.”" },
          { t: 'p', text: "“That is very good of her. Do thank her.” Her eyes had not left the glass. “They are coming out of it, Kincaid. You are in the way of a foul line.”" },
          { t: 'p', text: "He stepped out of the way of the foul line, which put him beside the glider, at the window; and the ball came in, and he did not go back inside. There was no time to. That was what he told himself, and it was true: nobody crosses a room during a possession like that one." },
          { t: 'p', text: "Through the glass the room had gone still, forty men, like a photograph of forty men. Butler worked it round and it went to Hayward, as everybody in Indiana had known it would, and he drove the right baseline with the seven-footer going with him step for step, and went up, falling away, and let it go over the top of the tallest arm in the building." },
          { t: 'p', text: "It hit iron. Zoubek took it out of the air and was fouled. Inside, the whole room made one low sound, a floor settling; it came through the gap under the window a half second behind the picture." },
          { t: 'p', text: "Three point six seconds." },
          { t: 'p', text: "Caroline stood up. She did it without hurry and came to the glass, and then they were standing at a window together, shoulder to shoulder with a hand’s width of April between the shoulders, like two people at an aquarium. He made the first. 61–59. Neither of them said anything." },
          { t: 'p', text: "The second one he missed on purpose. It came off hard and Hayward had it, and turned, and inside the room got to its feet." },
          { t: 'p', text: "All of it. The pledges came up off the floor in one piece. Colin was standing. Tack had come off his wall. Their backs filled the bottom of the window, and over the top of them, on the screen, Hayward went up the right side with the ball, three dribbles, four, and just across the half-court line he let it go." },
          { t: 'p', text: "It was in the air a long time. Long enough to see that it was straight. Long enough for forty men to believe a thing together, standing up, and for two people on a porch to say nothing about it at all. He heard her breathe in." },
          { t: 'p', text: "Backboard. Rim." },
          { t: 'p', text: "Out." },
          { t: 'p', text: "Then the sound a room makes, through four inches of open window. Not a groan; a groan has shape. This was forty people putting the same thing down at the same moment." },
          { t: 'p', text: "Inside, Kelsey had turned. He watched her do it through the glass: the whole top half of her going round with one hand already out to grab an arm, and the arm not there. Her hand closed on the air where he had been sitting. She looked at the couch. She looked at the door. Then she looked at the window, and found him, on the other side of it, standing beside the glider." },
          { t: 'p', text: "It took her perhaps a second. Then her face went up, all of it, and she pointed at him through the glass with her whole arm, and he saw her mouth make the words before the storm door banged and he heard them." },
          { t: 'p', text: "“There you *are!*”" },
          { t: 'p', text: "She came down the porch to him in her father’s T-shirt and took his other side, the side away from the glider, and took his hand in both of hers, and held it up against her stomach as if it were something she had been sent out to collect." },
          { t: 'p', text: "“Did you *see?* Two *inches.* It was two inches, I could have *blown* on it. Caroline, did you *see?*”" },
          { t: 'p', text: "“The desk saw,” Caroline said. “It was very nearly something.”" },
          { t: 'p', text: "“Dad’s going to be so quiet,” Kelsey said. She laughed, and it shook. “He’s going to be quiet for a *week.* Mom’s going to have to *feed* him.”" },
          { t: 'p', text: "Through the gap in the window Sully could be seen holding a Coke with a lime in it and saying nothing. The box under the television would have it, every frame, and he would run it back in the morning, and it would not go in then either. And Rhett, somewhere behind the pledges, to the ceiling, quietly, for him: “Gentlemen. Moment of silence.”" }
        ] }
    ] },
    { t: 'if', cond: "f.s4e6Stand==='porch'", then: [
      { t: 'p', text: "Caroline had not stepped back from the glass. The room inside had already let go of the television; men were finding their shoes, a pledge was being sent for a trash bag. She went on looking at the screen two seconds longer than any of them, at a boy in white standing at half court with his hands on his head. Then she looked at Wes, once: at him, not at the hand Kelsey was holding, and not for long. Then she bent, and picked up her bag off the boards, and when Kelsey had finished telling him what her father would be like at breakfast and he looked round, the glider was moving an inch forward and an inch back with nobody in it, and the camel coat was already past the hedge, going down Jordan under the streetlights." }
    ], else: [
      { t: 'p', text: "He looked at the window. Through the glass, Caroline had not moved. The room had already let go of the television; men were finding their shoes, a pledge was being sent for a trash bag. She went on looking at the screen two seconds longer than any of them, at a boy in white standing at half court with his hands on his head, and the light of it went over her face and did nothing there that he could read. Then she looked at him. Once, through the pane, over forty heads: at him, on the couch, with his hand in Kelsey’s two. Then she got up. The glider moved an inch forward and an inch back with nobody in it, and by the time anyone thought to look, the porch was empty." }
    ] },
    { t: 'card', kind: 'time', text: "11:33 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'isaiah', text: "loyalty held. arithmetic didnt.", time: 'Mon 11:33 PM' }
    ] },
    { t: 'choice', id: 's4e6m2_isaiah', style: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', time: 'Mon 11:33 PM', prompt: "*loyalty held. arithmetic didnt.*", options: [
      { tag: 'Two inches', text: "“Two inches.”", sms: "Two inches.",
        fx: { flag: { s4e6Isaiah: 'inches' }, log: "Mon Apr 5, 11:33 PM. Isaiah texted about Butler. I said two inches." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
            { from: 'isaiah', text: "dont measure it.", time: 'Mon 11:34 PM' }
          ] },
          { t: 'p', text: "He did not measure it." }
        ] },
      { tag: 'Loyalty', text: "“Loyalty.”", sms: "Loyalty.",
        fx: { flag: { s4e6Isaiah: 'loyalty' }, log: "Mon Apr 5, 11:33 PM. Isaiah texted about Butler. I said loyalty." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
            { from: 'isaiah', text: "yeah.", time: 'Mon 11:34 PM' }
          ] },
          { t: 'p', text: "From Isaiah, tonight, that was a paragraph." }
        ] },
      { tag: 'Leave it', text: "Don’t answer. Let him have it to himself.", noSend: true,
        fx: { flag: { s4e6Isaiah: 'none' }, log: "Mon Apr 5, 11:33 PM. Isaiah texted about Butler. I let it sit." },
        blocks: [
          { t: 'p', text: "He read it and put the phone away. Isaiah had picked that team in his own bracket and typed the two words in capitals on a Thursday in March. A man was allowed one night alone with it." }
        ] }
    ] },
    { t: 'p', text: "At 11:36 he walked Kelsey up Jordan to Teter with her father’s shirt hanging off one shoulder and her hand in his, swinging it, telling him the whole last possession again from the beginning as though he had not been there." }
  ],
  next: 'seventy'
});
