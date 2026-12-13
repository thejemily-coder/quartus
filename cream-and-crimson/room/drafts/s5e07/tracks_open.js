// S5E07 tracks_open — "Track's Open" — TIER-1 ★ (Piper). Group D. sc 22, cap 1,700. Explicit.
// Q11 (supersedes the sheet's Sig Theta roof): Wed Aug 25, 2010, 9:10 PM – midnight EDT, HIS ROOM, the Lambda Nu third floor front. IU
//   freshman move-in day (V); the house is on the FRONT porch scoring minivans; she comes by the alley and the BACK stair; nobody sees.
// User Q4 / Q2: Piper once in move-in week, no later than Wed Aug 25; the first night under campus roof rules (no upkeep, no labels, he
//   tells her if that changes). Explicit. WES AND PIPER (DECISIONS): he likes and respects her and does not want her hurt: felt in the
//   rule-five check (his interior, once) and in walking her home.
// Only Wes knows Whitney was in this room three nights before: the narration lets him know it ONCE (the bolt), without comment. Piper
//   does not know and does not ask (rule one / rule two). No "Kincaid" in her mouth (S6E1): she reads the tape on his door and declines
//   the label. No Hannah's read. No Whitney by name.
// Seams: C sc 5 (rule five is his, from the Midway: "If that changes for me, you hear it from me. First."; "Track opens when I say.";
//   the Sig Theta fire escape, the roof ladder chained to the rail of the second landing; the combination is NOT used tonight).
//   the_crossing: "On Wednesday at midnight he had walked past it and not looked" still holds (he walks her up the alley and comes home
//   by Jordan). the_crossing's END SUMMARY ("a ladder to a roof") no longer matches: flagged to its owner.
// Roof rules one to four as established (S5E02 roof_rules); she restates them ONCE, as a pre-race briefing (CALLBACK PLAN).
// Callback (E6 night five): Wes said "Copy."; she said "Don't copy. Just know it." His *copy.* tonight is answered in the room.
// His blue oxford (kept since Apr 14, Wright) is what she wears. Needle-drop: Katy Perry's *Teenage Dream* album (out Tue Aug 24) from the
//   second floor; no title track quoted, no lyrics.
// m11 s5e07m11_roof (first | doug | quiet) -> s5e7Roof (id, order, flags unchanged; prompt and the 'quiet' option TEXT re-set for the back
//   stair: "Hold the door and say nothing.", was "Climb out and say nothing."). Sets s5PiperNight7, s5CampusRoof. piper.spark +1 (cap 20).
// No E6 dependency. (The Buick ringtone is E6 m2 'again' only, which is the real path, but it is HER phone's tone; the text here
//   arrives on HIS phone, so nothing reads it.)
// NEVER: "Kincaid"; a label; anyone on the back stair; Whitney's name; Hannah's read; Caroline.
PART('tracks_open', {
  title: "Track’s Open",
  location: "Bloomington · Lambda Nu, the back stair and the third floor front",
  time: 'Wed Aug 25, 2010 · 9:10 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "Several thousand freshmen had been delivered to Bloomington since dawn by minivan, and the town had the sound of it all evening, a few blocks off: car horns, a dropped dresser, somebody’s father shouting a room number up at a window. On North Jordan the houses were through their work weeks. Lambda Nu had carried a cooler out to the front porch at eight to watch the minivans go home empty, and Rhett was scoring the fathers aloud, by necktie. Wes had given it half an hour and come up. He was on the floor of his room with his back to the bed and a box of books he had not found a shelf for, when his phone went." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "track’s open, lambda.", time: 'Wed 9:10 PM' },
      { from: 'wes', text: "copy.", time: 'Wed 9:11 PM' },
      { from: 'Doug', text: "not mine. yours. you’ve been on this street since sunday and i have not seen where they keep you", time: 'Wed 9:11 PM' },
      { from: 'wes', text: "it’s a third floor. there’s no roof", time: 'Wed 9:12 PM' },
      { from: 'Doug', text: "top of a building. i’m ruling it roof. where do i come in", time: 'Wed 9:12 PM' },
      { from: 'wes', text: "back stair. door by the trash cans. 2 min", time: 'Wed 9:13 PM' }
    ] },
    { t: 'p', text: "He put the box back on the stack. All summer the road to her had been forty minutes of 465 and a parking place two doors down, and he had driven every mile of it. Tonight it was a block and a half, and she was the one walking it. She had come to a job site once, in July, with four bags of tenderloins. She had never come to a door of his." },
    { t: 'p', text: "He went down the back stair in his socks and turned the bolt at the bottom. He had turned it for somebody on Sunday night. He knew that, and the bolt did not, and it turned the same." },
    { t: 'p', text: "He stood in the dark of the doorway. The porch came to him through the whole length of the house: Rhett giving a father from Fort Wayne a four, and Teo lodging an appeal." },
    { t: 'p', text: "She came round the corner of the house by the trash cans at a walk, with her hands in the pockets of a pair of gym shorts. She had come by the alley behind the houses, because Jordan was full of dads. She was wearing a blue oxford shirt with the sleeves rolled four times. He knew the shirt. He had last seen it wet, on a floor in Wright Quad, in April." },
    { t: 'choice', id: 's5e07m11_roof', style: 'action', prompt: "*The back stair. The first night of rule five.*", options: [
      { tag: 'Rule', text: "Say the rule back before anything.",
        fx: { flag: { s5e7Roof: 'first' }, log: "Wed Aug 25, Lambda Nu. Track's open, and it was my room. I said rule five back to her before I said anything else." },
        blocks: [
          { t: 'p', text: "He said it before hello, in the doorway, low. “Five. I tell you if it changes.”" },
          { t: 'p', text: "Piper stopped on the step. “He *studied,*” she whispered. She was delighted. “Folks, he came to the door with the notes in his hand. You can’t teach that.”" }
        ] },
      { tag: 'Doug', text: "“Tell Doug I made it south.”",
        fx: { flag: { s5e7Roof: 'doug' }, log: "Wed Aug 25, Lambda Nu. Track's open, and it was my room. I told her to tell Doug I made it south." },
        blocks: [
          { t: 'p', text: "“Tell Doug I made it south,” he said, in the doorway, low." },
          { t: 'p', text: "“Doug’s in Speedway. Doug stayed home. He’s on a hanger in my dad’s hall closet having the summer of his life.” She considered. “Doug’s been told.”" }
        ] },
      { tag: 'Quiet', text: "Hold the door and say nothing.",
        fx: { flag: { s5e7Roof: 'quiet' }, log: "Wed Aug 25, Lambda Nu. Track's open, and it was my room. I held the door and didn't say anything." },
        blocks: [
          { t: 'p', text: "He held the door and said nothing at all. He stood to one side of it, with his back against the frame, and let her look at him." },
          { t: 'p', text: "Piper looked. “Okay,” she whispered, after a while. “That’s a new one. I’ll allow it. It’s very *pit lane* of you.”" }
        ] }
    ] },
    { t: 'p', text: "He shot the bolt behind her. They went up one behind the other, on the outsides of the treads, where a stair does not talk. On the second landing she stopped and listened to the porch through the house, with her head on one side, as she listened to a scanner. She nodded and went on. There was nobody on the stair, and nobody in the hall at the top." },
    { t: 'p', text: "At his door she stopped again. There was a strip of masking tape on it at eye level, with his last name in Drew Lindquist’s square capitals. She read it. She tapped it once with one finger." },
    { t: 'p', text: "“They put a label on you,” Piper said. “I’m not using it. I’ve got mine.”" },
    { t: 'p', text: "She went in and turned once in the middle of the room, all the way round, like a girl being shown a garage. The desk, the pen on it, the shelf. The Hamilton on the sill, face up. Then she went straight to the window. She put her forehead against the screen beside the fan and looked down, and then up, as far as the screen would let her, and came away disappointed." },
    { t: 'p', text: "“No access. Lambda. They’ve given you a room with no roof access. That’s a porch roof down there and it’s two stories off. You’d need a rope and a reason.” She sat down on the edge of the bed and bounced once, testing it. “Fine. Top floor, window, fan. It’s roof by elevation. Stewards have ruled.”" },
    { t: 'p', text: "“I’ll take roof by elevation,” he said." },
    { t: 'p', text: "“Huh.” She looked pleased about that and did not say so. Then she sat up straight and put on the low working voice, the one off the scanner, and did the briefing in one breath, like a man in a headset before the green flag. “Drivers. Roof rules. One, nobody has to answer anything on a roof. Two, nothing said up here needs upkeep. Three, the roof stays on the roof. Four, tell her Doug says hi. Five’s yours.” She pointed at him. “Five’s the only one anybody ever made up on purpose. That’s the meeting. Any questions you can ask the stewards.”" },
    { t: 'p', text: "He sat down beside her. It was the first roof night on campus, and they both heard the difference. Nobody had forty minutes of interstate to drive. When it was over she would walk a block and a half and go up a fire escape." },
    { t: 'p', text: "They talked first, because they always did. She had a production class at eight on Monday mornings in the Radio-TV Center, which she described as a war crime. She had been to the WIUX booth that afternoon to sign up for shifts and had found it smaller than she remembered and the chair wrong. “Somebody’s been sitting in it like a *banker.*” Renee had texted the new phone five times since Saturday and Piper had answered three. “Sixty percent. Pace is up. Don’t tell her. She’ll want to talk about it.”" },
    { t: 'p', text: "Under them, on the second floor, somebody put on the Katy Perry record that had come out the day before. Somebody on the porch shouted up what he thought of it. It stayed on." },
    { t: 'card', kind: 'time', text: "10:05 PM" },
    { t: 'p', text: "She kissed him first. It was slow from the very start, which it had never been on her first night anywhere, and when she pulled the oxford off over her head without undoing it and lay back across his bed, she pulled him down by the front of his shirt and said, low, “And it’s Stroud, folks, on the—” and stopped. She stopped herself. She shut her mouth on it and shook her head once, at nobody, and laughed without making any sound." },
    { t: 'p', text: "It had to be quiet. That was the whole of the difference, and it changed everything. Her room in Speedway was over a garage, with a yard between it and anybody; this was a room over a porch with nine men on it, and the window was open, and the fan was all the cover they had. So nobody called anything. He undid the gym shorts and took them down her legs and she lifted her hips for him and lay there in the light from the street with nothing on but her socks, small and freckled and pale where the sun had not been, watching him with her chin tucked." },
    { t: 'p', text: "He knelt on the floorboards at the edge of the bed and went down on her slowly, with her knees over his shoulders, and she put her hand in his hair and did not steer. She was wet and tasted of salt and of the cheap soap in a Sig Theta shower. He took his time. She breathed through her nose, long and then shorter, her heels pressing into his back, and her thighs began to tremble against his ears, and when she came she arched up off the mattress with her fist pressed against her own mouth and made one small sound behind it, and then lay shaking with her other hand flat on the top of his head, as if to keep him from going anywhere." },
    { t: 'p', text: "She reached down into her own sock and came out with a condom, and held it up between two fingers in the light from the street." },
    { t: 'p', text: "“With dignity,” Piper whispered. “Don’t look at me.”" },
    { t: 'p', text: "He looked at her. She put it on him herself, and then she pulled him over her and took him in with one hand and her knees came up along his sides, and he went into her slowly, the long way, and stayed. Her breath went out against his neck. They moved like that, close and slow, and the mattress slid them both an inch toward its middle with every stroke and neither of them did anything about it. Her eyes were open. The streetlight came in through the fan and went round the ceiling in slow bars, over her face and off it." },
    { t: 'p', text: "Somebody came up the front stair." },
    { t: 'p', text: "They both went still. Boots in the hall, and then, right outside, the long dry shriek of masking tape coming off a roll. A marker squeaked on the next door along, one letter at a time. Drew Lindquist was labeling Sully. Piper put her whole palm over his mouth and looked at him over it with her eyes enormous and full of laughter, and he could feel her shaking with it, inside, around him, and that nearly finished him on the spot. The boots went away down the stair. She took her hand off very slowly, as if he might go off." },
    { t: 'p', text: "“Stay,” she breathed. “Stay exactly—”" },
    { t: 'p', text: "He stayed, and then he moved again, slower than before, and she locked her ankles behind him and pulled him down by the back of the neck until his face was in the side of her neck and her mouth was at his ear. She came the second time without a sound at all, only her whole body drawing tight round him and her breath stopping, and stopping, and going out of her in a long shaking rush. He went over right after, deep in her, with her hand flat on the back of his head holding him down there." },
    { t: 'card', kind: 'time', text: "11:15 PM" },
    { t: 'p', text: "After, she lay with her head on his stomach and the oxford over her like a blanket, and counted fathers. They were going home up Jordan one at a time now, with the seats still folded down, and every pair of headlights came through the fan and crossed the ceiling. She called each one in a whisper, as if she were posting them on a board. “Four. That’s an Odyssey. You can tell by how relieved it is.”" },
    { t: 'p', text: "She did not know about Sunday, and she did not ask about anything. Rule one covered it. He had gone over it on the way down the stair all the same, the way he would have gone over a column of figures for somebody who had trusted him with it. Five said she would hear it from him if it changed. Whether Sunday was a change in the sense Five meant, he had asked himself on the stair, and answered. He did not like how well the answer suited him. It was true all the same, and he held to it, and he knew the difference between true and comfortable. If it ever stopped being true she would have it from him that day, to her face. She was not somebody he was going to let find a thing out." },
    { t: 'p', text: "He liked her very much, lying in a room that was a roof by elevation, with her ear on his stomach, scoring minivans she could not possibly see." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'set', fx: { flag: { s5PiperNight7: true, s5CampusRoof: true } } },
    { t: 'p', text: "At twenty to twelve she sat up and found the gym shorts. “War crime Monday,” she said. He was already tying his shoes." },
    { t: 'p', text: "“What are you doing?”" },
    { t: 'p', text: "“Walking you.”" },
    { t: 'p', text: "“It’s a block and a half. I have walked further than that for a corn dog.”" },
    { t: 'p', text: "“I know how far it is.”" },
    { t: 'p', text: "She looked at him with her head on one side. It was the scanner look. “Huh,” she said, and did not argue, and he saw her not argue." },
    { t: 'p', text: "They went down the back stair and out, and up the alley behind the houses, past the dumpsters and a cat on a wall. She walked a step ahead of him with her hands in her back pockets. The porches were all on the other side, with the lights and the dads. At the back fence of Sigma Theta Rho the fire escape came down black against the brick, and she put one foot on the bottom of it." },
    { t: 'p', text: "“Night, Lambda.”" },
    { t: 'p', text: "She went up the iron without a sound, to the second landing, where a window had been left on the latch. The ladder to the roof was chained to the rail there. She stopped with her hand on the chain, and he heard her say something to it, very low. He did not hear what. It was not for him. He did not ask." },
    { t: 'p', text: "He came home by the front, down Jordan, at midnight. The porch had gone in, and the cooler lay on its side on the steps, draining. He passed the far curb across from his own house, the empty stretch of it under the streetlight, and he did not look at it. He went in, and through the house, and shot the bolt on the back door." }
  ],
  next: 'thursday'
});
