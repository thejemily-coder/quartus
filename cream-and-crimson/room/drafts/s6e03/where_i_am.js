// S6E03 where_i_am — "Where I Am" — TIER-1 ★ (DECISIONS S6E03-4d, -10 / REV-10: the Thursday late call). Group A. sc 18, target 1,200.
// Fri Sep 17, 2010, 1:14 to 1:41 AM. Fee Lane, walking south from McNutt. Call #145 (HIS call-back; #144 was the 12:14 call he ANSWERED
//    in the McNutt hallway, written in mcnutt: he said truthfully that he could not talk freely and that he would call after one).
// c7 s6e03c7_call (missed | where | angry) -> s6ThursdayCall. REV-10 re-plan: the call was answered, not missed, so the first option is
//    "I couldn't talk before." (flag value stays 'missed' for downstream readers); caroline.trust +1 on that option only (guarded < 45).
// calls.count +1 (-> 145). Hamilton wound at the curb, three hours and a quarter late (not a missed night).
// She says "Kincaid" throughout; never "Wes". She does NOT ask where he was. He tells no lie and volunteers nothing.
// NEVER: a lie; her asking; her softening; either-or about whether she suspects; Meera's name or room described.
PART('where_i_am', {
  title: "Where I Am",
  location: "Bloomington · Fee Lane, walking south",
  time: 'Fri Sep 17, 2010 · 1:14 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He wound the Hamilton at the first curb he came to. He stood under a streetlight on Fee Lane and gave it twenty turns, and counted them. It was three hours and a quarter late. The crown felt as it always felt." },
    { t: 'p', text: "Fee Lane was empty. The dormitories stood back from it with a third of their windows lit. Somewhere above him a stereo was going behind glass, too far off to have a tune. The air had not cooled much. It smelled of dust and cut grass." },
    { t: 'p', text: "Then he took out the telephone. Her call was at the top of the list. *12:14 AM.* He had taken it in a dormitory hallway, standing. He had told her the truth: that he could not talk freely, and that he would call after one. She had not asked him anything." },
    { t: 'p', text: "It was fourteen minutes past one." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Fri 1:14 AM' }
    ] },
    { t: 'p', text: "She answered on the second ring. She had not been asleep." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“I am in my room. The door is shut. Kasia is asleep across the hall.”" },
    { t: 'p', text: "“I’m outside. Walking. Nobody’s in earshot.”" },
    { t: 'p', text: "Every word of it was true. He had told her where he was. He had not told her where he had been, and the habit did not ask that of him. Whoever could not speak freely said so first. That was the whole of it. He knew to the inch how much room it left a person, and he knew that he was standing in the room." },
    { t: 'p', text: "She did not ask." },
    { t: 'p', text: "It was past one in the morning. He was out of doors on a Thursday night, and an hour ago he had been somewhere he could not talk. She asked questions for a newspaper. She had asked a man on a mower his name. She did not ask him one thing. He walked south past the dark front of the business school, and listened to her not ask." },
    { t: 'choice', id: 's6e03c7_call', style: 'dialogue', prompt: "1:14 AM. Her voice, awake. She has not asked where he was.", options: [
      { tag: 'Truth', text: "“I couldn’t talk before.”",
        fx: { flag: { s6ThursdayCall: 'missed' }, log: "Fri Sep 17, past one. I called her back from the sidewalk. I said that I hadn’t been able to talk before." },
        blocks: [
          { t: 'p', text: "“I couldn’t talk before,” he said. “At twelve.”" },
          { t: 'p', text: "“You said so.”" },
          { t: 'p', text: "There was a pause. He could hear the lamp in it. He could hear a room with one light on, and a girl sitting up in it." },
          { t: 'p', text: "“I should rather you said so than did not,” she said." },
          { t: 'if', cond: "(s['caroline.trust'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
          { t: 'p', text: "That was all she did with it. Then she told him about the faculty council." }
        ] },
      { tag: 'Hold', text: "Add nothing. He has said where he is.",
        fx: { flag: { s6ThursdayCall: 'where' }, log: "Fri Sep 17, past one. I called her back from the sidewalk. I told her where I was, and nothing else." },
        blocks: [
          { t: 'p', text: "He added nothing. He had said where he was, and he let that be the end of his sentence. The line was quiet for as long as it takes to turn a page." },
          { t: 'p', text: "“Very well,” she said. Then she told him about the faculty council." }
        ] },
      { tag: 'Ask', text: "“Are you going to be angry at me through Friday?”",
        fx: { flag: { s6ThursdayCall: 'angry' }, log: "Fri Sep 17, past one. I called her back from the sidewalk. I asked whether she’d be angry through Friday." },
        blocks: [
          { t: 'p', text: "“Are you going to be angry at me through Friday?”" },
          { t: 'p', text: "“I do not keep it on a calendar, Kincaid.”" },
          { t: 'p', text: "He waited. A car went by him with one headlight." },
          { t: 'p', text: "“Possibly through Friday,” she said. Then she told him about the faculty council." }
        ] }
    ] },
    { t: 'p', text: "The piece had run at eighteen inches. She had been given twenty. Two had gone at ten o’clock to a correction, which was not hers, and to the name of a dean that had been spelled two ways in one paragraph, which was not hers either. The council had met for an hour and forty minutes and had approved its own minutes. She had had soup." },
    { t: 'p', text: "“What kind?”" },
    { t: 'p', text: "“Tomato. From a can, at the desk, with a plastic spoon. It was the best thing that happened to me between six and midnight.”" },
    { t: 'p', text: "She did not say *Thursday*. She did not say that it was a week ago tonight, though it was, give or take two hours, and they both had clocks. She did not mention a field north of the stadium. She did not say what she had begun to say at the top of Jordan twenty-five hours before." },
    { t: 'p', text: "Twice she started a sentence with the word *I*, and stopped, and he heard her turn it." },
    { t: 'p', text: "“I—“ she said. “I have a second-day story on the council, if anybody on it will speak to me.”" },
    { t: 'p', text: "A minute later she did it again." },
    { t: 'p', text: "“I should—“ He waited. “I should have the registrar by Monday. He does not return calls. I intend to stand in his doorway.”" },
    { t: 'p', text: "He did not ask what the two sentences had started out to be. She was talking to him at one in the morning, with her door shut, and she had been angry at him for a week. The anger was in what she kept out. She gave him the soup and the registrar, as if she were filling in every square but one." },
    { t: 'p', text: "“I’ve got a quiz at nine,” he said. “Accounting.”" },
    { t: 'p', text: "“On what?”" },
    { t: 'p', text: "“Accruals.”" },
    { t: 'p', text: "“Explain an accrual to me. I have about a minute of patience.”" },
    { t: 'p', text: "“It’s when you owe something and it isn’t on the books yet. You write it down in the period you owed it. Not the period you paid.”" },
    { t: 'p', text: "“I should have thought that covered most things.”" },
    { t: 'p', text: "He did not say anything. He could not tell what she had put in the sentence. It was possible that she had put in nothing but accounting. He had spent three hours that night with a girl who could recite the rule to a ceiling, and he walked ten steps with the telephone against his ear and his own books open in front of him." },
    { t: 'p', text: "“Then you should be asleep. So should I.”" },
    { t: 'p', text: "Neither of them hung up." },
    { t: 'p', text: "He walked. For forty seconds there was nothing on the line but her room and his shoes. He could hear the small sounds a room makes around one person. A page turned, or a sleeve. He crossed Tenth against the light, with nothing coming either way." },
    { t: 'p', text: "“There is a party at your house tomorrow,” she said. “I am told that I am coming. Kasia has arranged it.”" },
    { t: 'p', text: "“What did she arrange?”" },
    { t: 'p', text: "“She has told Bernie that there will be cookies. She has told me that I have not been anywhere in a week except the newspaper.” Her voice did not change. “She believes it.”" },
    { t: 'p', text: "He thought of a field, and a car’s lights going over the grass. He said nothing about it, and neither did she." },
    { t: 'p', text: "“Is Reid—“" },
    { t: 'p', text: "“Reid drives to Bowling Green at three with five other men and a cooler. So. No.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "She waited. She always waited for his goodnight before she hung up. She had done it on a hundred and forty-four nights, and he had stopped hearing it some time in July. He heard it tonight. She was still doing it." },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "The line closed. He put the telephone in his pocket and walked the rest of the way in the dry dark. There was dust on the parked cars, and somebody had written *WASH ME* on a hatchback with one finger." },
    { t: 'p', text: "He had told her on Wednesday, at the top of the row, that he would pick up. He had picked up. He had done it in a hallway in McNutt. He had the smell of somebody else’s room on his skin now, and her voice in his ear, in that order. She had told him on Wednesday that she would call late. He had known all day when the call would come, and he had gone up those stairs. He did not tell himself that the order had been an accident." }
  ],
  next: 'third_row'
});
