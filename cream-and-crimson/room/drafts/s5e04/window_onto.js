// S5E04 window_onto — "A Window" — TIER-1 (Wes/Caroline). CALL #113. Thu Jun 24, 2010, 11:50 PM EDT (10:50 CDT). The Kincaids' back step.
// Caroline EXTERIOR ONLY. She tells Reid's FaceTime evening as a story, in the desk's manner: launch day (V: iPhone 4 on sale Jun 24;
//   FaceTime iPhone 4 to iPhone 4, Wi-Fi only); he spent dinner calling Mr. Calloway across a restaurant at four tables' distance, then
//   rang her on the ordinary telephone: "Get one, Care, so I can see your face." She was not at the dinner.
// HER REASON (user; DECISIONS S5 PLANNING Q2; the beat sheet's three parts, verbatim): "He would like my face on his telephone whenever he
//   likes. And then there would be the asking for pictures. And you haven't one, so it would only ever be a window onto one person."
//   Wes half-reads it (one sentence of his, no more). c4 s5e04c4_window: a joke, never a jab (phone | peephole | greyed "He just wants to
//   look at you." cond false, lockedHint "Rule four."). She laughs the real one and stops it.
// Her Jun 12 line ("It has buttons, and it does not look back at one.") is SPENT: referred to, not requoted. ◆ the Torch: she will keep
//   a telephone with keys. One clause on Teddy: twelve today, lost on precedent; "Tell him the desk dissents." (seam: twelve, hamilton_county).
// NEVER: Wes criticizing Reid; a question about Reid; "jealous"; her interior; Skype; Jimmy's sealed material (exterior only, one clause).
// Flags: s5FaceTimeStory, s5CaroReason, s5e4Window. fx: calls.count +1 (-> 113). Her "Wes": 1 (close). Touches: none.
PART('window_onto', {
  title: "A Window",
  location: "Carmel · the Kincaids’ back step",
  time: 'Thu Jun 24, 2010 · 11:50 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The kitchen behind him still smelled of the birthday: hamburgers, by order, and a cake from a box with twelve candles and one to grow on, which Teddy had blown out in two breaths and called a technicality. On the refrigerator, in orange marker, underlined with a ruler, there was a new line that had gone up at bedtime: ***13 = 365 DAYS.*** It was not a complaint. It was a schedule. The house was asleep under it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 11:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s5FaceTimeStory: true } } },
    { t: 'p', text: "“Kincaid. I have a story. It is told in the manner of the desk, which means you are to sit still and not improve it.”" },
    { t: 'p', text: "“I’m sitting.”" },
    { t: 'p', text: "“Then I shall begin.” She settled; he heard a pillow being put behind something. “There is a new telephone. You will have heard. It went on sale this morning, and it can show you the face of the person you are speaking to, provided that person has one of the same telephones, and provided you are both standing in somebody’s wireless at the time. Those are the conditions. They are not printed on the box in any size I could find. And while you look at the other person, you appear yourself, in a small square in the corner, which I gather is the part everybody actually watches.”" },
    { t: 'p', text: "“I heard.”" },
    { t: 'p', text: "“Reid has one. He has had it since this morning. Mr. Calloway has one also, because Reid has one. They were at dinner tonight with some people from the office, at a steak house on Rush Street, which has wireless, because it is that kind of steak house.” She let a beat go by, very nicely judged. “So he spent the evening telephoning Mr. Calloway across the restaurant. Face to face. At a distance of four tables.”" },
    { t: 'p', text: "Wes put his hand over his mouth." },
    { t: 'p', text: "“I am told that it worked beautifully. I am told Mr. Calloway held his up in front of him like a menu, and was very patient, and that at one point the waiter came into the picture and was introduced. Then at nine o’clock Reid stepped outside and rang me, on the ordinary telephone, the way people did yesterday, to tell me all of it. And to say—” the desk lowered its voice an octave and widened it, and it was Reid, exactly, the warmth and the volume and the pleasure, “—*Get one, Care, so I can see your face.*”" },
    { t: 'p', text: "He laughed then, because it was funny, and because she had done him so well, and kindly. There was nothing in her voice against him. There never was. That was one of the things Wes had learned to hear." },
    { t: 'p', text: "“How’d the waiter take it?”" },
    { t: 'p', text: "“The waiter has been at that steak house since before the present Mayor Daley. He leaned in and said *Good evening* to it, as though it were a microphone at a wedding. Then he asked Mr. Calloway, on the telephone, whether he would be having the creamed spinach.”" },
    { t: 'p', text: "“And I said that I should keep the thing I have. I said it to him at dinner on the twelfth, with you at the table, and he took it for a joke then. He took it for one again tonight. It is a good thing to be taken for, a joke. It saves a great deal of time.”" },
    { t: 'p', text: "She did not go on at once. He heard the BlackBerry shift against her face, the little clack of it, keys against an earring." },
    { t: 'p', text: "“You will want to know why,” said Caroline. “You will not ask. So I shall tell you, once, and then it is filed.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“He would like my face on his telephone whenever he likes. And then there would be the asking for pictures.” A short space. “And you haven’t one, so it would only ever be a window onto one person.”" },
    { t: 'p', text: "The Hendersons’ sprinkler came round and ticked along the fence and went away again. He sat on the step with the phone against his ear, the old phone, the one that had got slower on Monday, and heard the third part a second time without her saying it. He did not say anything about it. He thought she had not meant him to, and he thought she had meant him to hear it, and he thought both of those were true." },
    { t: 'set', fx: { flag: { s5CaroReason: true } } },
    { t: 'choice', id: 's5e04c4_window', style: 'dialogue', prompt: "*“...it would only ever be a window onto one person.”*", options: [
      { tag: 'Self', text: "“Mine learned folders on Monday. It’s not ready for faces.”",
        fx: { flag: { s5e4Window: 'phone' }, log: "Thu Jun 24, the back step. She told me why she won't get the new phone. I made a joke about mine." },
        blocks: [
          { t: 'p', text: "“Mine learned folders on Monday,” he said. “It’s not ready for faces. It’s still getting used to the level.”" },
          { t: 'p', text: "She laughed. It was the real one, the one that came up out of her chest with a honk at the top of it, and it got about halfway out before she caught it and put a hand over it; he could hear the hand." },
          { t: 'p', text: "“You are not to do that. My mother is on the other side of this wall.” She breathed, carefully, twice. “Your telephone is the only one in this conversation I approve of. It keeps to itself. It has a *level.*”" }
        ] },
      { tag: 'Windows', text: "“That’s not a window. That’s a peephole with a data plan.”",
        fx: { flag: { s5e4Window: 'peephole' }, log: "Thu Jun 24, the back step. She told me why she won't get the new phone. I said it wasn't a window, it was a peephole with a data plan." },
        blocks: [
          { t: 'p', text: "“That’s not a window,” he said. “That’s a peephole with a data plan.”" },
          { t: 'p', text: "She laughed. It was the real one, the one that came up out of her chest with a honk at the top of it, and it got about halfway out before she caught it and put a hand over it; he could hear the hand." },
          { t: 'p', text: "“You are not to do that. My mother is on the other side of this wall.” She breathed, carefully, twice. “A peephole with a data plan. I shall never be able to look at one again. You have ruined a very expensive object for a great many people, and none of them will know whom to blame.”" }
        ] },
      { tag: 'Plain', text: "“He just wants to look at you.”", cond: "false", lockedHint: "Rule four." }
    ] },
    { t: 'p', text: "“So I shall keep this one,” she said, when she had herself back, “until it dies. And when it dies I shall get another with keys on it. They will go on making them. There are a great many people in the world who like to know where their thumbs are.”" },
    { t: 'p', text: "“Mine’s got till Christmas.”" },
    { t: 'p', text: "“Then we are two people with old telephones, which in Lake Forest this summer is very nearly a political party. I shall draft the platform. It will be short. It will have keys.”" },
    { t: 'p', text: "“Ted turned twelve today,” he said." },
    { t: 'p', text: "“Twelve. Then he is old enough to lose a case properly.”" },
    { t: 'p', text: "“He lost one today. On precedent.”" },
    { t: 'p', text: "“Whose precedent?”" },
    { t: 'p', text: "Wes looked at the kitchen window, where the refrigerator was, in the dark." },
    { t: 'p', text: "“A grown man in Winnetka.”" },
    { t: 'p', text: "There was a silence on the line of a very particular length. He could not see her face, and did not need a telephone that could." },
    { t: 'p', text: "“Tell him,” said Caroline, “that the desk dissents. In writing. He may quote it to the bench next June, and I shall stand behind every word.”" },
    { t: 'p', text: "“He’ll want it signed.”" },
    { t: 'p', text: "“Then he shall have it signed. Tell him the audit is ongoing.” She was smiling; he could hear that, at least, without a camera. “Go to bed. You have a birthday to clear up in the morning, and a floor in Noblesville, and both of them will be there at seven.”" },
    { t: 'p', text: "“Wes,” she said, and the line went quiet." }
  ],
  next: 'river_house'
});
