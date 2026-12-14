// S6E01 are_you — "Are You?" — ★ standard (S6E01-7: Maggie's "Are you?"; seeds Q17). Group E. sc 19, cap 1,100, target 1,000.
// Fri Sep 3, 2010, 5:00 PM. The Lambda Nu back steps. Maggie by phone from the hospital (third year, IU School of Medicine; on call).
// b1 "I have nine minutes and a granola bar. Talk." b2 Nora: SIXTEEN (seventeen on the nineteenth), a senior at Carmel High; IU's senior visit,
//    host her; no date; "She'll act like it's nothing. It's not nothing." b3 Dad and the gutters; Mom and the dentist (September; he has not).
// b4 ★ "Mom says you sound happy. Are you?" b5 c10 s6e01c10_maggie (yes | today | dodge) -> s6e1Maggie; s6NoraVisitSeed. No name given.
// b6 "Eat a vegetable. Call Mom Sunday..." b7 one interior sentence; Sully at the screen door, "You eating?"; the hours until 8:10 in a line.
// NEVER: Nora/Teddy/Kaylee anywhere near Thursday night's content; Caroline named to Maggie; a visit date; Jim's unsaid sentence.
// Flags: s6e1Maggie, s6NoraVisitSeed.
PART('are_you', {
  title: "Are You?",
  location: "Bloomington · the Lambda Nu back steps",
  time: 'Fri Sep 3, 2010 · 5:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At five o’clock the back steps were in shade and the alley was in sun, and the dumpster behind the house next door was cooking quietly in it. Wes was on the second step with his elbows on his knees, not doing anything, when the phone went in his pocket." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Maggie', items: [
      { from: 'Maggie', text: "Maggie · incoming call", time: 'Fri 5:00 PM' }
    ] },
    { t: 'p', text: "He had not heard her voice since Mother’s Day. In July she had been a text read aloud at a table, *save me pie.* He heard the hospital first: a monitor going somewhere behind her, a page overhead in a woman’s flat voice asking for somebody in respiratory, and the hard round echo of a stairwell, which was where third-year medical students went to make phone calls, because it was the only place in a hospital that nobody was dying in." },
    { t: 'p', text: "“I have nine minutes and a granola bar,” said Maggie. “Talk.”" },
    { t: 'p', text: "“You called me.”" },
    { t: 'p', text: "“Then I’ll talk. Business first.” He heard the wrapper. “Nora.”" },
    { t: 'p', text: "Nora was sixteen, and would be seventeen on the nineteenth, and had started her senior year at Carmel High in August with a camera bag on one shoulder and a face that dared anybody to ask her about it. She had a list of colleges taped inside her closet door that she believed nobody had read. Everybody had read it. IU was the one with the circle round it." },
    { t: 'p', text: "“When IU does the senior visit,” Maggie said, “the big weekend one, I want her with you. Not in a dorm with a stranger and a lanyard. With you. She’ll have the camera. She’ll want to see the basketball building, and she’ll pretend she doesn’t. Can you host her.”" },
    { t: 'p', text: "“I can host her.”" },
    { t: 'p', text: "“Not at your house. Obviously not at your house. You know girls with floors. Responsible ones.”" },
    { t: 'p', text: "“I know responsible girls with floors.”" },
    { t: 'p', text: "“She asked me in July what you’re like down there. Like I would know. I told her you’re the same, with worse food.” Maggie chewed. “She wants to see it. Not the campus. You in it. She won’t say that either.”" },
    { t: 'p', text: "Over his desk upstairs, on two of Drew’s pushpins, there was a fiber print of their own back porch at six in the morning with his work boots on the top step, printed in a darkroom in Carmel by a girl who did not lend people her books. He had hung it where she had told him to, not over the radiator and not where the sun came in. He thought about her standing in his doorway, looking at it on his wall, pretending not to check." },
    { t: 'p', text: "“I’ll show her the basketball building,” he said. “I’ll let her pretend.”" },
    { t: 'p', text: "“Good. Mom has the date. Mom will tell you the date eleven times.” The granola bar again. “She’ll act like it’s nothing. It’s not nothing. She’s been looking at that circle since she was fourteen.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I know you know. I’m saying it so it’s been said.” A door banged somewhere below her and a cart went by. “Dad’s being Dad about the gutters. He’s been up the ladder twice and he won’t say what he found. Mom wants to know if you made the dentist.”" },
    { t: 'p', text: "He had been told September, in August, with his collar being straightened. It was the third of September. “Tell her I’m making it.”" },
    { t: 'p', text: "“I’m going to tell her you haven’t, because I’m not lying to that woman for you on a Friday.” Then, without any change in her voice, with the granola bar audibly in her mouth: “Mom says you sound happy. Are you?”" },
    { t: 'p', text: "The question came in under the wrapper and the chewing, the way she had always asked the real ones, at the kitchen counter with her back to him, so that you were halfway into the answer before you knew you had been asked." },
    { t: 'choice', id: 's6e01c10_maggie', style: 'dialogue', prompt: "“Mom says you sound happy. Are you?”", options: [
      { tag: 'Yes', text: "“Yeah. I think I am.”",
        fx: { flag: { s6e1Maggie: 'yes', s6NoraVisitSeed: true }, log: "Fri Sep 3. Maggie called from the hospital: she wants me to host Nora for IU's senior visit. She asked if I was happy. I said I think I am." },
        blocks: [
          { t: 'p', text: "“Yeah,” he said. “I think I am.”" },
          { t: 'p', text: "Maggie stopped chewing. He could hear her stop. “Okay,” she said. “Who is she.”" },
          { t: 'p', text: "“I didn’t say there was—”" },
          { t: 'p', text: "“Wes. I do this for a living. I look at people all day who say they’re fine. You didn’t say fine. You said *think.*” She waited. He let her. “Okay,” she said, not pushing. “Okay. Keep it, then. I’ll find out at Thanksgiving like everybody else.”" }
        ] },
      { tag: 'Tomorrow', text: "“Ask me tomorrow.”",
        fx: { flag: { s6e1Maggie: 'today', s6NoraVisitSeed: true }, log: "Fri Sep 3. Maggie called from the hospital: she wants me to host Nora for IU's senior visit. She asked if I was happy. I told her to ask me tomorrow." },
        blocks: [
          { t: 'p', text: "“Ask me tomorrow.”" },
          { t: 'p', text: "“That’s not a no.”" },
          { t: 'p', text: "“It’s not a no.”" },
          { t: 'p', text: "“I hate that sentence,” said Maggie. “Everybody in this family says that sentence. Dad says it about the gutters.” She did not ask what tomorrow had in it. She was a Kincaid, and Kincaids could hear a door being shut at forty miles, and mostly they let it shut." }
        ] },
      { tag: 'Dodge', text: "“Mom hears what she wants. How’s the hospital.”",
        fx: { flag: { s6e1Maggie: 'dodge', s6NoraVisitSeed: true }, log: "Fri Sep 3. Maggie called from the hospital: she wants me to host Nora for IU's senior visit. She asked if I was happy. I asked her about the hospital instead." },
        blocks: [
          { t: 'p', text: "“Mom hears what she wants,” he said. “How’s the hospital.”" },
          { t: 'p', text: "“It’s the hospital. Don’t do the thing where you ask me about work, I invented that thing.” A beat, in which he could hear her decide not to. “Fine. I’ll ask Nora. Nora sees everything.”" },
          { t: 'p', text: "“Nora’s in Carmel.”" },
          { t: 'p', text: "“Nora sees everything from Carmel. It’s her whole personality.”" }
        ] }
    ] },
    { t: 'p', text: "Overhead, behind her, the flat voice said her name. Not her name: *Kincaid,* and a floor number. She swore at it, fondly." },
    { t: 'p', text: "“That’s me. Eat a vegetable. Call Mom Sunday. I love you, I have to go stick a needle in a man.”" },
    { t: 'p', text: "She was gone. The stairwell went with her." },
    { t: 'p', text: "He sat on the step with the phone in his hand. He had slept an hour and a half, and lied to nobody, and told the truth to nobody, and his sister had asked him the only question anybody had asked him all week that mattered, and he could not have told her which part of the week she was asking about." },
    { t: 'p', text: "Behind him the kitchen screen door opened on its long complaining spring. Sully stood in it in Tack’s blue cap with a dish towel over his shoulder and a pan in his hand." },
    { t: 'p', text: "“You eating?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“That wasn’t a question, Carmel.”" },
    { t: 'p', text: "He went in. The light went yellow and then orange along the alley, and the house began to fill with the noise of somebody else’s Friday, showers on every floor, a couch being moved, and the hours until ten past eight went by the way hours go by when you are not in them." }
  ],
  next: 'errand'
})
