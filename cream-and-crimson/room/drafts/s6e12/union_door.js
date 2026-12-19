// S6E12 union_door — "The Door" — TIER-1 (Group A). sc 4, target ~1,500 on the canon path.
// FRI Nov 5, 2010, 1:25-1:50 PM. The Indiana Memorial Union: the door by the coffee counter; the booth.
// DECISIONS Q5 NORA'S LINE (verbatim; to Wes; in Caroline's deliberate earshot; PIPER NEVER HEARS IT), NORA'S STAY (her delight is OBVIOUS), S6E12-6.
// Beat 1 is an EXTERIOR INSET (~220 words): Wes is forty feet off and hears none of it and never learns it. The look is NOT explained.
// Caroline EXTERIOR ONLY, NO CONTRACTIONS (the bible's "You're the one who calls the games" is rendered "You are" for that reason), never a word against Piper.
// Nora is 17: a sister's school visit; nothing else. She does NOT ask the Wes question here (it is tonight's).
// c3 s6e12c3_line (name | laugh | look) -> s6NoraLine. Effects: s6TwoHander, s6NoraDelight; nora.trust +1 (< 35).
// The guest list: E11's stinger showed Caroline's OWN list (NORA: FRIDAY / SATURDAY). The one Nora is handed is the guest's copy, also eleven items.
PART('union_door', {
  title: "The Door",
  location: "Indiana Memorial Union · the food court",
  time: 'Fri Nov 5, 2010 · 1:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Nora wound the Pentax on with her thumb and set it down on the table beside the fries. There had been three kinds. One kind was gone." },
    { t: 'p', text: "Wes watched Piper go. She went the way she went everywhere, as if the floor had lanes, with the lanyard swinging and the black phone already in her hand. The door by the coffee counter was forty feet off, across the whole lunch hour. A hundred people were eating between here and there, and a blender was running." },
    { t: 'p', text: "Caroline reached the door at the same moment from the other side. She had a paper cup in one hand and the proofs under her arm. He saw Piper get to the handle first and pull, and hold it. He saw them stop. He saw that somebody said something, and that somebody answered. Then a man with a tray of tacos walked through his line of sight and stood there, choosing a table." },
    { t: 'card', kind: 'location', text: "The door · 1:25 PM" },
    { t: 'p', text: "Piper Stroud had the door open with her arm straight. The cold came in around both of them. Caroline stepped back to give her the doorway." },
    { t: 'p', text: "“Thanks,” Piper said. She did not go through it. “He talks about that study group like it’s church.”" },
    { t: 'p', text: "“It is, rather.” Caroline shifted the proofs higher under her arm. “You are the one who calls the games.”" },
    { t: 'p', text: "“Somebody has to say what’s happening while it’s happening.”" },
    { t: 'p', text: "Caroline did not answer that. She looked at Piper. The sentence had needed one look, and she gave it that, and then she went on looking for one beat more. The cup in her hand was steaming and she did not drink from it." },
    { t: 'p', text: "Piper did not look away. She moved her hip against the door to free her arm, and stood with her weight on it, and looked back. She was not smiling. She was not doing anything else, either. A boy in a Colts hat came up behind her with a pizza box and waited, and then went around." },
    { t: 'p', text: "Neither of them said another word." },
    { t: 'p', text: "Piper went out. She took the steps down two at a time and turned toward the radio station with her hands in the pockets of the *DOUG* jacket. The door came back slowly on its arm." },
    { t: 'p', text: "Caroline stood in the doorway until it reached her shoulder. She had been on her way out. She turned around and came back inside." },
    { t: 'set', fx: { flag: { s6TwoHander: true } } },
    { t: 'card', kind: 'location', text: "The booth" },
    { t: 'p', text: "The man with the tacos sat down. When Wes could see the door again, Piper was gone through it, and Caroline was walking back the way she had come." },
    { t: 'p', text: "She did not come to the booth. She went to the coffee counter, which was ten feet from it, and stood in the line with her back to them. She already had a coffee. It was in her hand." },
    { t: 'p', text: "He looked at the back of the camel coat for a second. He did not know what he had watched. He knew the two of them well enough to know it had been short, and that neither had lost." },
    { t: 'p', text: "Nora had the last of the waffle fries. She was eating them one at a time and looking at nothing, as she did when she was deciding how a thing had gone." },
    { t: 'p', text: "“So,” Wes said. It was the voice of an older brother, and he heard it and could not help it. “Piper.”" },
    { t: 'p', text: "Nora finished the fry. She wiped two fingers on a napkin. She looked once, without hurry, at the back of a good coat ten feet away, and then she looked at him. She did not lower her voice. If anything she set it down a little more carefully than usual, as she set down a lens." },
    { t: 'p', text: "“I’m not going to bother learning her name because Caroline is the only one who sticks around.”" },
    { t: 'p', text: "The blender stopped. It was only that the drink was finished, but it stopped then." },
    { t: 'p', text: "Caroline did not turn around. Her shoulders did something, though. They came up half an inch under the coat and went back, as if she had been handed a thing and had nearly dropped it. The proofs slipped. She caught them against her hip with her elbow." },
    { t: 'p', text: "She had reached the register. The girl behind it was waiting." },
    { t: 'p', text: "“And a hot chocolate,” Caroline said. Her voice was not quite steady. There was something in it that she was trying to keep out, and it was not distress. “For Nora.”" },
    { t: 'p', text: "She said the name clearly, so that it would be written on the cup. She paid with a five and did not wait for the change. Then she stood with her back to them for the entire time that it took a girl in a visor to steam milk, and Wes watched her use every second of it." },
    { t: 'p', text: "It did not help her. When she turned around with the cup she had her face arranged, and the arrangement lasted about two steps. She was pink to the hairline. Her mouth kept trying to be level, and it kept failing at one corner and then the other. She looked like a person who has won something at a county fair and been told to act as if she had not." },
    { t: 'p', text: "She set the hot chocolate in front of a seventeen-year-old with both hands, as if it were a diploma." },
    { t: 'p', text: "“I am told you take it with whipped cream,” Caroline said. “I did not ask who told me.”" },
    { t: 'p', text: "The cup said ***NORA*** on the side in black marker, with a line under it." },
    { t: 'set', fx: { flag: { s6NoraDelight: true } } },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "Nora looked at the cup, and at Caroline, and then, last, at her brother. She had said it to him. She was waiting to see what he was going to do about it." },
    { t: 'choice', id: 's6e12c3_line', style: 'dialogue', prompt: "Your sister said it to you, on purpose, ten feet from the one person she meant to hear it. Piper is a block away and never will.", options: [
      { tag: 'Push back', text: "“Her name’s Piper. She was nice to you for an hour. Learn it.”",
        fx: { flag: { s6NoraLine: 'name' }, log: "Fri Nov 5, the Union. Nora said she wasn't going to bother learning Piper's name. I told her to learn it." },
        blocks: [
          { t: 'p', text: "“Her name’s Piper,” he said. “She was nice to you for an hour. Learn it.”" },
          { t: 'p', text: "Nora took that. She did not sulk about it. She had been raised by an English teacher and she knew a fair correction when she got one." },
          { t: 'p', text: "“Okay,” she said. “Piper.” Then she lifted the cup and said the rest into the whipped cream. “I said what I said.”" },
          { t: 'p', text: "Caroline had not sat down. She stood at the end of the booth with her own cup and the proofs. The pink had not left her face, but her voice had come level again, and she turned it on Wes." },
          { t: 'p', text: "“She was very kind to me at that door. I should like that noted by someone at this table.”" },
          { t: 'p', text: "“It’s noted,” Wes said." },
          { t: 'p', text: "“Thank you.” She did not say what Piper had been kind about, and he did not ask her in front of his sister." }
        ] },
      { tag: 'Laugh', text: "Laugh before you can stop.",
        fx: { flag: { s6NoraLine: 'laugh' }, log: "Fri Nov 5, the Union. Nora said she wasn't going to bother learning Piper's name. I laughed before I could stop, and was sorry for it." },
        blocks: [
          { t: 'p', text: "He laughed. It came out of him before he had any say in it, one short breath through the nose and then the rest, and he heard it land on the table between the fries and the cup." },
          { t: 'p', text: "He was sorry one second later. Piper had sat in this booth for an hour and bought three kinds of fries for a stranger. The laugh was at her expense, and she had not been here to stop it." },
          { t: 'p', text: "Caroline had not sat down. For exactly as long as he laughed she looked at the table. She did not look at him or at Nora. She studied a ring of water that a cup had left, and when he had stopped she looked up again, and the pink was still in her face." },
          { t: 'p', text: "“That’s not funny,” Wes said, to his sister, too late." },
          { t: 'p', text: "“You laughed,” Nora said." }
        ] },
      { tag: 'Say nothing', text: "Say nothing. Look at Caroline.",
        fx: { flag: { s6NoraLine: 'look' }, log: "Fri Nov 5, the Union. Nora said she wasn't going to bother learning Piper's name. I said nothing, and looked at Caroline." },
        blocks: [
          { t: 'p', text: "He did not say anything. He looked at Caroline." },
          { t: 'p', text: "He had not decided to. It was where his eyes went when a true thing had been said in a room, and they had been going there for fourteen months." },
          { t: 'p', text: "She had not sat down. She stood at the end of the booth with her own cup and the proofs, and she met the look. She held it for about a second. It was the look she had in a parked car with the lights off, and she was wearing it at a quarter to two in the Union, in front of his sister." },
          { t: 'p', text: "Then she looked away first, at the cup with the name on it. She did not often look away first." },
          { t: 'p', text: "“Wow,” Nora said quietly, to nobody. She drank some hot chocolate." }
        ] }
    ] },
    { t: 'p', text: "His girlfriend had spent an hour being the best version of anyone at that table, and she had a shift, and she was the only one of the four of them who did not know what had just been said about her." },
    { t: 'p', text: "Caroline moved the proofs from one arm to the other. It seemed to settle her. When she spoke again it was to Nora, and it was nearly the voice that she used on a copy desk." },
    { t: 'p', text: "“About tonight. There is a list. It is typed, and you will be given your own copy, which has eleven items. I do not issue a guest a shorter document than the one I keep for myself.”" },
    { t: 'p', text: "“Eleven,” Nora said." },
    { t: 'p', text: "“Item one is, ‘Do not let anyone at dinner tell you what your major is.’ Several of them will try. One of them will be in the business school and will mean it kindly.”" },
    { t: 'p', text: "“What’s item two?”" },
    { t: 'p', text: "“Item two is at five o’clock.” She looked at the clock over the counter, and then at Wes, briefly, as a person checks that a door is shut. “I am late for a page. Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She went. She walked to the door by the coffee counter, the same one, and put her hand flat on it. She stood there. Then she took the hand off, and turned around, and came back two steps toward the booth. People had to go around her." },
    { t: 'p', text: "“Five o’clock,” Caroline said, across the two steps. “I shall be on the steps. I am never late, and I am telling you so that you will know it is not an accident.”" },
    { t: 'p', text: "“Okay,” Nora said." },
    { t: 'p', text: "Caroline nodded once. She went out. This time the door shut behind her." },
    { t: 'p', text: "Nora watched the glass until the camel coat had gone down the steps and out of it. She turned the cup around so that her name faced her." },
    { t: 'p', text: "“She came back twice,” she said." },
    { t: 'p', text: "“She does that,” Wes said." },
    { t: 'p', text: "Nora picked up the Pentax and looked at him through it. She did not take the picture. She put the camera down again and ate the whipped cream off the top with a fry." }
  ],
  next: 'floor'
});
