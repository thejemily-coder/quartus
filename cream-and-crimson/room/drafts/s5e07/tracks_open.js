// S5E07 tracks_open — "Track's Open" — TIER-1 ★ (Piper). Group D. sc 22, cap 1,700. Explicit.
// Wed Aug 25, 2010, 9:10 PM – about midnight EDT. IU freshman move-in day (V); the town loud a few blocks off and not here.
// The Sig Theta roof (canon geography: Sigma Theta Rho is on North Jordan "past Seventh", a block and a half north of Lambda Nu; the fire
//   ladder runs up the brick on the NORTH side to the flat part of the roof behind the parapet, tar paper: S4E11 the_gutter).
// User Q4: Piper once in move-in week, no later than Wed Aug 25; the first night under campus roof rules. Explicit. She does not know about
//   Monday and does not ask (rule one / rule two: no upkeep). No "Kincaid" (S6E1). No label. Hannah's read not spoken. No Whitney.
// Seams: C sc 5 b7 (the ladder chained at the fire escape; the combination given at the Fair; "Track opens when I say."; rule five is his,
//   from the Midway). Rule five is quoted here in the plain form "you tell me if it changes"; C's exact wording should be matched in audit.
// Roof rules one to four as established (S5E02 roof_rules): one "Nobody has to answer anything on a roof"; two "No upkeep"; three "what
//   happens on the roof stays on the roof"; four "Tell her Doug says hi." She restates them ONCE, as a pre-race briefing (CALLBACK PLAN).
// Callback (E6 night five): Wes said "Copy."; she said "Don't copy. Just know it." His *copy.* tonight is answered on the roof.
// His blue oxford (kept since Apr 14, Wright) is what she wears. Needle-drop: Katy Perry's *Teenage Dream* album (out Tue Aug 24) from a
//   window below; no title track quoted, no lyrics.
// m11 s5e07m11_roof (first | doug | quiet) -> s5e7Roof. Sets s5PiperNight7, s5CampusRoof. piper.spark +1 (guarded, cap 20).
// No PROVISIONAL E6 dependency. (The Buick ringtone is E6 m2 'again' only, so it is not used: the text arrives on HIS phone.)
// NEVER: "Kincaid"; a label; anyone on the fire escape; Whitney; Hannah's read; Caroline.
PART('tracks_open', {
  title: "Track’s Open",
  location: "Bloomington · North Jordan Avenue, the Sig Theta roof",
  time: 'Wed Aug 25, 2010 · 9:10 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "Several thousand freshmen had been delivered to Bloomington since dawn by minivan, and the town had the sound of it all evening, a few blocks off: car horns, a dropped dresser, somebody’s father shouting a room number up at a window. On North Jordan it was only a warm Wednesday. The houses were through their work weeks and had gone to bed early, for once. He was on the floor of his room with his back to the bed and a box he had been meaning to open for two days, when his phone went." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "track’s open, lambda.", time: 'Wed 9:10 PM' },
      { from: 'wes', text: "copy.", time: 'Wed 9:11 PM' }
    ] },
    { t: 'p', text: "He put the box back on the stack. All summer the road to her had been forty minutes of 465 and a parking place two doors down. Tonight it was a block and a half, on foot, in the dark, up his own street. He had never once walked to her." },
    { t: 'p', text: "Sigma Theta Rho was past Seventh, where it had always been, on probation, where it always was. Work week had ended at nine. The porch was dark and swept, which was suspicious in itself. One light was on, on the south side, behind a fringed curtain: the house mother, with the television. He went round the north side, where the fire ladder ran up the brick, as he had gone in May. In May he had gone up it fast, because a gutter was coming off. Tonight he went up at a walk." },
    { t: 'p', text: "At the top, where the ladder met the parapet, a chain ran across the gap like a velvet rope at a club with a bad reputation, and a combination lock held it. She had said the numbers once, at the Fair, by the fence, not looking at him, as if she were reading off a lap time. He had kept them. The lock opened on the first try." },
    { t: 'choice', id: 's5e07m11_roof', style: 'action', prompt: "*The Sig Theta roof. The first night of rule five.*", options: [
      { tag: 'Rule', text: "Say the rule back before anything.",
        fx: { flag: { s5e7Roof: 'first' }, log: "Wed Aug 25, the Sig Theta roof. Track's open. I said rule five back before I said anything else." },
        blocks: [
          { t: 'p', text: "He came over the parapet and said it before hello. “Five. I tell you if it changes.”" },
          { t: 'p', text: "Piper looked up from the sleeping bag. “He *studied.*” She was delighted. “Folks, he came up the ladder with the notes in his hand. You can’t teach that.”" }
        ] },
      { tag: 'Doug', text: "“Tell Doug I made it south.”",
        fx: { flag: { s5e7Roof: 'doug' }, log: "Wed Aug 25, the Sig Theta roof. Track's open. I told her to tell Doug I made it south." },
        blocks: [
          { t: 'p', text: "He came over the parapet. “Tell Doug I made it south.”" },
          { t: 'p', text: "“Doug’s in Speedway. Doug stayed home. He’s on a hanger in my dad’s hall closet having the summer of his life.” She considered. “Doug’s been told.”" }
        ] },
      { tag: 'Quiet', text: "Climb out and say nothing.",
        fx: { flag: { s5e7Roof: 'quiet' }, log: "Wed Aug 25, the Sig Theta roof. Track's open. I climbed out and didn't say anything." },
        blocks: [
          { t: 'p', text: "He came over the parapet and said nothing at all. He hooked the chain back across the gap behind him and stood there." },
          { t: 'p', text: "Piper watched him do it. “Okay,” she said, after a while. “That’s a new one. I’ll allow it. It’s very *pit lane* of you.”" }
        ] }
    ] },
    { t: 'p', text: "The roof was flat behind the parapet and the tar paper was still warm from the day; he could feel it through his shoes. Two lawn chairs up here since May, gone pale. A row of work-week paint cans along the wall. A block and a half down Jordan, the Lambda Nu roofline, and south past it the glow from the dorms where the freshmen were. She had a sleeping bag spread out by the chimney, navy, with a flannel lining printed with ducks." },
    { t: 'p', text: "“I brought it up Sunday,” Piper said. “For stargazing, officer.”" },
    { t: 'p', text: "She was sitting on it cross-legged, in a pair of gym shorts and a blue oxford shirt with the sleeves rolled four times. He knew the shirt. He had last seen it wet, on a floor in Wright Quad, in April." },
    { t: 'p', text: "“You copied,” she said. “I told you not to copy.”" },
    { t: 'p', text: "“I know it, too.”" },
    { t: 'p', text: "“Huh.” She looked pleased about that and did not say so. Then she sat up straight and put on the low working voice, the one off the scanner, and did the briefing in one breath, like a man in a headset before the green flag. “Drivers. Roof rules. One, nobody has to answer anything on a roof. Two, nothing said up here needs upkeep. Three, the roof stays on the roof. Four, tell her Doug says hi. Five’s yours.” She pointed at him. “Five’s the only one anybody ever made up on purpose. That’s the meeting. Any questions you can ask the stewards.”" },
    { t: 'p', text: "He sat down beside her on the ducks. It was the first roof night on campus, and they both heard the difference. Nobody had forty minutes of interstate to drive. When it was over he would walk a block and a half, and she would climb in a window." },
    { t: 'p', text: "They talked first, because they always did. She had a production class at eight in the morning in the Radio-TV Center, which she described as a war crime. She had been to the WIUX booth that afternoon to sign up for shifts and had found it smaller than she remembered and the chair wrong. “Somebody’s been sitting in it like a *banker.*” Renee had texted the new phone five times since Saturday and Piper had answered three. “Sixty percent. Pace is up. Don’t tell her. She’ll want to talk about it.”" },
    { t: 'p', text: "Below them, three windows down, somebody put on the Katy Perry record that had come out the day before, and turned it down almost at once, because the house mother had a television and opinions." },
    { t: 'card', kind: 'time', text: "10:05 PM" },
    { t: 'p', text: "She kissed him first. It was slow from the very start, which it had never been on her first night anywhere, and when she pulled the oxford off over her head without undoing it and lay back on the ducks, she pulled him down by the front of his shirt and said, low, “And it’s Stroud, folks, on the—” and stopped. She stopped herself. She shut her mouth on it and shook her head once, at nobody, and laughed without making any sound." },
    { t: 'p', text: "It had to be quiet. That was the whole of the difference, and it changed everything. Her room in Speedway was over a garage, with a yard between it and anybody; this was a roof over forty girls and a house mother with the window up. So nobody called anything. He undid the gym shorts and took them down her legs and she lifted her hips for him and lay there in the warm dark with nothing on, small and freckled and pale where the sun had not been, watching him with her chin tucked." },
    { t: 'p', text: "He went down on her slowly, on his elbows on the sleeping bag, and she put her hand in his hair and did not steer. She was wet and tasted of salt and of the cheap soap in a Sig Theta shower. He took his time. She breathed through her nose, long and then shorter, her heels pressing into the flannel, and her thighs began to tremble against his ears, and when she came she arched up off the bag with her fist pressed against her own mouth and made one small sound behind it, and then lay shaking with her other hand flat on the top of his head, as if to keep him from going anywhere." },
    { t: 'p', text: "She reached down into her own sock, which was still on her foot, and came out with a condom, and held it up between two fingers in the light from the street." },
    { t: 'p', text: "“With dignity,” Piper whispered. “Don’t look at me.”" },
    { t: 'p', text: "He looked at her. She put it on him herself, and then she pulled him over her and took him in with one hand and her knees came up along his sides, and he went into her slowly, the long way, and stayed. Her breath went out against his neck. They moved like that, close and slow on the warm roof, and the sleeping bag slid an inch on the tar paper with every stroke and neither of them did anything about it. Her eyes were open. Over her shoulder there were more stars than you would have guessed a college town had, and a plane going over very high with its lights blinking." },
    { t: 'p', text: "Two floors down, a door opened." },
    { t: 'p', text: "They both went still. Two girls on a landing, about towels. Piper put her whole palm over his mouth and looked at him over it with her eyes enormous and full of laughter, and he could feel her shaking with it, inside, around him, and that nearly finished him on the spot. The door closed. She took her hand away very slowly, as if he might go off." },
    { t: 'p', text: "“Stay,” she breathed. “Stay exactly—”" },
    { t: 'p', text: "He stayed, and then he moved again, slower than before, and she locked her ankles behind him and pulled him down by the back of the neck until his face was in the side of her neck and her mouth was at his ear. She came the second time without a sound at all, only her whole body drawing tight round him and her breath stopping, and stopping, and going out of her in a long shaking rush. He went over right after, deep in her, with her hand flat on the back of his head holding him down there." },
    { t: 'card', kind: 'time', text: "11:30 PM" },
    { t: 'p', text: "After, she lay with her head on his stomach and the oxford over her like a blanket, and counted planes. They came over from the south every few minutes, high, letting down already for Indianapolis, and she called each one in a whisper, by its lights, as if she were posting them on a board. “Four. That’s a Southwest. You can tell by how happy it is.”" },
    { t: 'p', text: "She did not know about Monday and she did not ask about anything. Rule one covered it, and he had not carried it up the ladder with him. Both things were true. He liked her very much, lying on a roof with her ear on his stomach, counting airplanes she could not possibly identify." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'set', fx: { flag: { s5PiperNight7: true, s5CampusRoof: true } } },
    { t: 'p', text: "At ten to twelve he went. She did not get up. She stayed on the sleeping bag with her arms behind her head and watched him find his shoes." },
    { t: 'p', text: "“Night, Lambda.”" },
    { t: 'p', text: "He swung over the parapet onto the ladder and went down three rungs. Above him she had come over on her knees to the gap to put the chain back, and he heard the links run through, and the lock close, and then her voice, very low, saying something to the chain. He did not hear what. It was not for him. He did not ask." },
    { t: 'p', text: "He walked home down Jordan at midnight. He passed the far curb across from his own porch, the empty stretch of it under the streetlight, and he did not look at it, and he went in." }
  ],
  next: 'thursday'
});
