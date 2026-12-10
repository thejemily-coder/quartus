// S4E10 twice — "Twice" — TIER-1 (Kelsey group) — Lindsay. Seventh Street, the meters east of Rose. Mon Apr 19, 10:16–10:22 AM.
// The tan Buick, hazards on, door open, engine running; the beagle in the back. No hug; never within arm's length.
// m2 s4e10m2_sorry (speak first | wait). "I was in the car. Windows up. I heard you through the glass." "I sent her to you. Twice."
// (March: the letter read aloud, the Scoreboard part in his voice; April: "Go in the morning. Hear it from him."; she drove her.)
// "I told her you were a good guy with a sick friend. Then you went through half of Greek Row in a week." "I've left the minority."
// The second of fear: "That one's yours." c5 s4e10c5_lindsay (took | answered | silent). "I'm going to have more to say before then."
// AFTERMATH (ledger): none in words; the second of fear; he carries it.
// NEVER: a hug; a kind word; her guilt stated; "Goodbye, Wes." repeated; the E8 speech re-run; Kelsey in the car; the PT letters.
// Flags: lindsaySent, lindsayVote:'changed', s4e10Lindsay.
PART('twice', {
  title: "Twice",
  location: "Seventh Street · the meters east of Rose",
  time: 'Mon Apr 19, 2010 · 10:16 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was walking. He had not picked a direction. He had gone down the steps and turned the way that had fewer people in it, and now he was on Seventh Street beside a row of parking meters, with his right hand still round his left wrist." },
    { t: 'p', text: "A car came past him from behind, slowly. It was tan and long, and he knew it before he had read the plate. It pulled in at the curb twenty yards ahead with its hazards going. The driver’s door opened, and Lindsay Arnett got out and left it open behind her, with the engine running." },
    { t: 'p', text: "She had put the black wool away for the spring. She was in a gray Alpha Delta Tau quarter-zip with sky-blue paint dried on one cuff, and jeans, and her hair was tied back hard. In the back seat the beagle had his front feet up on the door and his nose at the gap in the window." },
    { t: 'p', text: "She came round the hood and stopped on the sidewalk a good ten feet off. She looked him over once, shoes to face, like someone looking at a patient who had done it to himself." },
    { t: 'choice', id: 's4e10m2_sorry', style: 'dialogue', prompt: "*The engine is running. She has not given herself long.*", options: [
      { tag: 'Own it', text: "“I shouldn’t have yelled.”",
        fx: { log: "Mon Apr 19, Seventh Street. Lindsay found me. I said first that I shouldn't have yelled." },
        blocks: [
          { t: 'p', text: "“I shouldn’t have yelled,” he said." },
          { t: 'p', text: "“No,” Lindsay said. “You shouldn’t have.”" },
          { t: 'p', text: "She let it sit there on the concrete. She did not tell him it was all right." },
          { t: 'p', text: "“I was in the car. Forty yards down Rose. Windows up.” She tipped her head back toward the Buick. “I heard you through the glass.”" }
        ] },
      { tag: 'Wait', text: "Wait for her.",
        fx: { log: "Mon Apr 19, Seventh Street. Lindsay found me. I waited for her to speak." },
        blocks: [
          { t: 'p', text: "He waited. He had nothing to open with that she would want to hear." },
          { t: 'p', text: "“I was in the car,” Lindsay said. “Forty yards down Rose. Windows up.” She tipped her head back toward the Buick. “I heard you through the glass.”" },
          { t: 'p', text: "He said nothing." },
          { t: 'p', text: "“You shouldn’t have yelled at her.”" },
          { t: 'p', text: "“No,” he said. “I shouldn’t have.”" }
        ] }
    ] },
    { t: 'p', text: "So she drove Kelsey to class now. He worked it out standing there. She had sat at the curb with the motor on while her sister walked up to a building alone, and it must have been a week of that already. Lindsay watched him work it out and did not help." },
    { t: 'p', text: "“I’ve got something to say and then I’m going,” she said. “I sent her to you. Twice.”" },
    { t: 'p', text: "He had not known he could still be surprised that morning." },
    { t: 'p', text: "“March. You wrote her a letter. She brought it to my house. I read it to her. Out loud. On my couch.” Her mouth went flat. “I did the Scoreboard part in your *voice,* Wes. I did a voice. And then I told her to go and ask you one thing, and I told her she’d know from the answer.”" },
    { t: 'p', text: "He had not known that. He had written that letter alone at a table for twenty-six and sent it across town in an envelope. He had imagined one girl reading it. He had not imagined her sister on a couch on Smith Avenue, doing him, for a laugh, to get a crying girl through the funny part. She must have liked him, to do the voice." },
    { t: 'p', text: "A bus went by on Seventh. She waited for it." },
    { t: 'p', text: "“And a week ago Saturday she sat at that restaurant with an empty chair next to her and my mother patting her hand. I drove her home. And I said, ‘Go in the morning. Hear it from him.’” She said it in the voice she must have said it in, the reasonable one. “I *drove* her. I sat in your lot with the engine on, like this, and watched her go in the door.”" },
    { t: 'p', text: "He remembered the windshield. Sunday the eleventh, twenty to nine, the Buick at the Briscoe curb and both her hands on the wheel, and one flat look across the glass with the chin in it. He had carried that look for a week and taken it for plain anger. It had been a woman watching what she had sent her sister into." },
    { t: 'set', fx: { flag: { lindsaySent: true } } },
    { t: 'p', text: "“I told her you were a good guy with a sick friend,” Lindsay said. “That was my whole read. Good guy, sick friend, go hear him out. Then you went through half of Greek Row in a week.”" },
    { t: 'p', text: "He did not correct the arithmetic. She had three of them. There were four, and it was no better with the fourth in it." },
    { t: 'p', text: "She was nearly as angry as her sister had been, and it was older. She kept her hands down at her sides to say it. He had only ever seen her talk with them." },
    { t: 'p', text: "“I asked you a question in March. Through her. You know which one.” She looked at him steadily. “I stood on a sidewalk eight days ago and told you I was in the minority about your answer. I’ve left the minority, Wes.”" },
    { t: 'set', fx: { flag: { lindsayVote: 'changed' } } },
    { t: 'p', text: "He knew which one. He had heard the answer to it quoted back to him fifteen minutes ago, word for word, from one step up." },
    { t: 'p', text: "“And she’s not scared of you,” Lindsay said. “In case you’re standing there on that. She was, for about one second. I saw it too. That one’s yours. You can carry it.”" },
    { t: 'choice', id: 's4e10c5_lindsay', style: 'dialogue', prompt: "*She has stopped. It is his, if he wants it.*", options: [
      { tag: 'Take it', text: "Take it.",
        fx: { flag: { s4e10Lindsay: 'took' }, log: "Mon Apr 19, Seventh Street. Lindsay told me she sent Kelsey to me, twice. I took it." },
        blocks: [
          { t: 'p', text: "He nodded. That was all. There was not a word of it he could send back." },
          { t: 'p', text: "Lindsay looked at the nod a moment and seemed to find that it would do." }
        ] },
      { tag: 'Push back', text: "“I didn’t ask you to send her.”",
        fx: { flag: { s4e10Lindsay: 'answered' }, log: "Mon Apr 19, Seventh Street. Lindsay told me she sent Kelsey to me, twice. I said I never asked her to." },
        blocks: [
          { t: 'p', text: "“I didn’t ask you to send her,” he said." },
          { t: 'p', text: "“No. You didn’t.” She had gone back a step, to the open door, and put her hand on the top of the frame. “I did that on my own. On your say-so. That’s the part I get to live with.”" },
          { t: 'p', text: "He heard that she was angry. Her knuckles on the door frame had gone white, and she did not seem to know it." }
        ] },
      { tag: 'Silence', text: "Say nothing.",
        fx: { flag: { s4e10Lindsay: 'silent' }, log: "Mon Apr 19, Seventh Street. Lindsay told me she sent Kelsey to me, twice. I said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing." },
          { t: 'p', text: "She waited one beat for it. Then she nodded, slowly, as if for once he had come up with the right answer." }
        ] }
    ] },
    { t: 'p', text: "She went back to the car. She got as far as one foot in it and stopped, with her arm along the top of the door." },
    { t: 'p', text: "“I said goodbye to you last Sunday. I meant that to be it.” She breathed out through her nose. “I’m aware I’m standing here.”" },
    { t: 'p', text: "The beagle had come across the back seat to her side. He was looking at Wes through the glass with real warmth, and no idea of what had happened." },
    { t: 'p', text: "“I graduate in eighteen days,” Lindsay said. “I’m going to have more to say before then. I can tell. I’d stay out of my way.”" },
    { t: 'p', text: "She got in. The door shut. The hazards went off, and the Buick pulled out past the meters and went up Seventh at the speed limit. The beagle had got to the rear window. He watched Wes out of it, ears up, all the way to the corner." },
    { t: 'p', text: "He was alone on the sidewalk. Two sisters had walked away from him inside of ten minutes, and both had said it was for good, and the second had already taken it back. Neither of them was afraid of him. He had it on good authority. One of them had been, for a second, and he had been told whose that was." },
    { t: 'p', text: "His hand was still on his wrist. He looked at it, and took it off." }
  ],
  next: 'the_number'
});
