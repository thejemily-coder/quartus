// S3E05 franklin_owen — "Nobody Typed Me". Group E (Opus). heat 0.
// e5c7_typed: owenSteps ('room'|'back'|'sat'). All roads: case.owen +2 (clamp 20) -> 14; owen.trust +1 (clamp 20) -> 9.
// Shown plainly on every road: Owen has quit GOING to Zeta (not resigned): letters in a drawer, Wright all week,
// Reid's two friendly texts unanswered. owenQuit:true. Wes does not tell him what to do about it.
// No office, title or procedure named beyond "the dean's office". Owen does not cry. Wes does not say "proud".
// Reid's texts are friendly. No Caroline, no birthday. Cole is "Mahler" (canon; the sheet's "Brennan" is a slip).
// Julie's WHO ASKED entry: "Nobody. He went." Julie signs nothing here; she drives.
PART('franklin_owen', {
  title: "Nobody Typed Me",
  location: "Franklin Hall · the front steps, then the curb",
  time: 'Wed Feb 3, 2010 · 2:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "2:00 PM" },
    { t: 'p', text: "He was on the steps of Franklin Hall at two o’clock because he had told Owen he would be on the steps at two o’clock. That was the whole arrangement. Owen had asked for it on Sunday night on the third-floor landing, to the floor, in the voice of a man accepting a ride he would never have asked for: *Don’t come in. Just be outside. I want to come out and see somebody that isn’t her.*" },
    { t: 'p', text: "Her was at the curb. Julie Renner’s LeSabre sat with two wheels against the salted gutter and the engine running and a thin gray rope of exhaust going up from under the bumper. She had driven up from Batesville that morning. She had seen Wes come along the walk and had lifted two fingers off the top of the wheel, and that had been the conversation. She did not get out. She was not going to get out. He could tell from the angle of the seat." },
    { t: 'p', text: "Owen had gone in at two exactly. He had come up the steps past Wes in a collared shirt with the creases still in it from the package and his good coat open over it, and his hair wet-combed in a way it never was on the third floor, and he had not slowed down." },
    { t: 'p', text: "“Don’t say anything,” Owen said, going by." },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“Okay. That was good. Keep doing that.” The laugh got there before he did, the way it always had, short and surprised at itself, and then the heavy door had swung to on its closer and he was inside." },
    { t: 'p', text: "Wes stood. Then he sat, because standing on the steps of an administration building for an hour looks like a protest, and he was not protesting anything. The limestone was cold through his jeans in the immediate, uncomplicated way of stone in February. People went up past him and down past him: a girl with a cello case on her back like a second person; two men in lanyards arguing gently about a parking pass; a tour, eleven high-school kids and their parents behind a boy walking backward, who stopped at the foot of the steps and told them something about the building that Wes did not listen to." },
    { t: 'p', text: "This part was not his. He had been told so in two conditions on a landing on the eighth of January, folded into a palm one finger at a time, and he had agreed to both. *I say it. Me.* He had asked Owen. He had asked Cole Mahler, standing up, in front of a mirror. The asking had been his. Whatever was being said behind the third window from the left, or the fourth, or none of them, belonged to the person saying it, and the only thing Wes had in it was a step." },
    { t: 'p', text: "He kept the step." },
    { t: 'card', kind: 'time', text: "2:50 PM" },
    { t: 'p', text: "Owen came out at ten to three." },
    { t: 'p', text: "He came out slower than he had gone in, and he stopped on the top step and stood there with one hand still flat on the door behind him, as if he were holding it for somebody who had not come. Then he let it go. Wes got up. Owen came down the steps to him and past him by one, and sat down on the cold stone without testing it, the way a runner sits down on a curb at the end of a long thing, with his elbows on his knees and his hands hanging." },
    { t: 'p', text: "He did not say anything. Down at the curb the LeSabre idled. Julie did not honk. Owen looked at the street for a while, at a bus going by with its sign reading the wrong route, and at a squirrel on the hedge, and at nothing." },
    { t: 'p', text: "Then he said it." },
    { t: 'p', text: "“I said it. Nobody typed me.”" },
    { t: 'p', text: "He said it to the street. Then he turned his head and looked up at Wes, and his face did something complicated and freckled and did not settle on anything." },
    { t: 'p', text: "“I thought there’d be a lady with the machine. You know. Like on TV, the little machine with the long paper. Or a tape recorder, the tiny kind, on the table, with the red light.” The laugh, short. “I practiced talking slow. For the tape recorder. I practiced in the shower. Like an idiot. *On the night of October ninth.*” He shook his head. “There wasn’t anything. She just listened. Forty minutes. She had her hands like this the whole time.” He folded his own on his knees, one over the other, still. “And at the end she said thank you.”" },
    { t: 'p', text: "He looked at his folded hands as if they belonged to her." },
    { t: 'p', text: "“I don’t know if that’s good.”" },
    { t: 'choice', id: 'e5c7_typed', style: 'dialogue', prompt: "*He has said it. It is his. The step is yours.*", options: [
      { tag: 'Facts', text: "“Who was in the room?”",
        fx: { flag: { owenSteps: 'room' } },
        blocks: [
          { t: 'p', text: "“Who was in the room?”" },
          { t: 'p', text: "Owen looked at him for a second as though he had been handed something he could actually carry. Then he sat up a little, and told it, and told it in order, the way he must have told the other thing an hour ago. Wes could hear the order in it. It was the order of a boy who had practiced in the shower." },
          { t: 'p', text: "“Her. At a table, not a desk. A round one. I thought it’d be a desk.” A finger. “A man from the dean’s office. He sat by the window. He never said one word, the whole time. He didn’t write anything down either. I kept waiting for him to write something down. He just sat there like a guy waiting for a bus.” Another finger. “A clock that was five minutes fast. I know because I looked at my phone when I went in.” A third. “And a box of tissues. Right on the corner, by my hand. Turned so one was already sticking up out of it. Like, ready.”" },
          { t: 'p', text: "He put the three fingers down." },
          { t: 'p', text: "“I didn’t use them.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“I want that on the record. I didn’t use them.”" },
          { t: 'p', text: "“It’s on.”" },
          { t: 'p', text: "“I told her up to nine. Then I told her I don’t have after nine. I said, I don’t have it, I’m not hiding it, there’s just nothing there, it’s blue.” He breathed out. “She said okay. She didn’t make me say it twice. That was the part I thought would be bad. Saying it twice.”" }
        ] },
      { tag: 'Steady', text: "“You don’t have to go back there.”",
        fx: { flag: { owenSteps: 'back' } },
        blocks: [
          { t: 'p', text: "“You don’t have to go back there.”" },
          { t: 'p', text: "“I haven’t.”" },
          { t: 'p', text: "It came out of him before he had decided to say it. Wes watched it happen: the words out, and then Owen hearing them, and then his face arriving at them late, like the laugh usually did, and finding them already there. He looked at Wes as if Wes had tricked him." },
          { t: 'p', text: "Wes had meant the room. Owen had not heard the room. Owen had heard Jordan Avenue." },
          { t: 'p', text: "“I mean.” He rubbed his palm with his thumb, the left one, where the ink had been. “I mean I haven’t. Been. Back.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Sit down on the step.",
        fx: { flag: { owenSteps: 'sat' } },
        blocks: [
          { t: 'p', text: "Wes sat down on the step beside him." },
          { t: 'p', text: "He did not say anything, and Owen did not say anything, and the LeSabre idled, and the boy walking backward brought his tour back down the walk the other way and said something about the limestone. A woman went up the steps between them and the rail and said “Sorry” and they both moved their feet. A bus went by. Another. It was perhaps three minutes. It was two people on a step." },
          { t: 'p', text: "Then Owen told him the room anyway. Nobody asked him to. He told it to the street, in order: a round table, not a desk; a man from the dean’s office by the window who never said one word and never wrote one down; a clock five minutes fast; a box of tissues on the corner by his hand, turned so one stood up out of it, ready." },
          { t: 'p', text: "“I didn’t use them,” Owen said. “In case you were wondering.”" },
          { t: 'p', text: "“I wasn’t.”" },
          { t: 'p', text: "“Well. I didn’t.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['case.owen'] || 0) <= 18", then: [
      { t: 'set', fx: { stat: { 'case.owen': 2 } } }
    ], else: [
      { t: 'set', fx: { setStat: { 'case.owen': 20 } } }
    ] },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 20", then: [
      { t: 'set', fx: { stat: { 'owen.trust': 1 } } }
    ] },
    { t: 'p', text: "His phone was in his coat. He took it out to turn it back on, because he had turned it off for the room, and it came up and found itself and buzzed twice in his hand, old business arriving late. He looked at the screen and then, without seeming to decide to, tipped it so Wes could see." },
    { t: 'p', text: "Two texts, from Monday and from last night, both from Reid Halloran, both in full sentences with the periods in." },
    { t: 'beat', text: "*Hey pal. You good? Haven’t seen you at the house.*" },
    { t: 'beat', text: "*You good? Holler if you need anything. Door’s open.*" },
    { t: 'p', text: "“He’s being nice,” Owen said. “He’s actually being nice. That’s the thing about him.” He put the phone face down on his knee. “I haven’t answered. I don’t know what I’d say. *I’m good, I just don’t come anymore.*”" },
    { t: 'if', cond: "f.owenSteps === 'back'", then: [
      { t: 'p', text: "So that was what *I haven’t* meant. He said the rest of it plainly, in the order it had happened, the way he seemed to say everything today." }
    ], else: [
      { t: 'p', text: "Then he said the rest of it, plainly, the way he seemed to say everything today, as though the room had loosened the order of things in him and it all came out in a line." }
    ] },
    { t: 'p', text: "He had quit going. Not quit. He had not signed anything or told anybody or turned anything in. He had just stopped going. He had not been to dinner at the house since the week before classes. He had not been to a chapter meeting or a pledge meeting or a study table. His letters, the sweatshirt and the jacket with the stitching, were in the bottom drawer in 3 North, folded, under his winter socks. He had eaten at Wright Quad all week, every meal, which was a fifteen-minute walk each way for eggs." },
    { t: 'p', text: "“That’s the idea,” Owen said. “Nobody from the house eats at Wright. I checked.”" },
    { t: 'p', text: "He did not say anything about his father. He did not have to. Wes knew what the number on his palm had been, and whose number it had been first." },
    { t: 'p', text: "Wes did not tell him what to do about any of it. There were things to say, and every one of them was a hand on the wheel of somebody else’s car. He had a porch across the street from that house, very nearly, and a chair on it he was not allowed to sit in, and he was in no position to offer anybody a porch. He let it be Owen’s. It was Owen’s." },
    { t: 'p', text: "“Okay,” Wes said." },
    { t: 'p', text: "“Okay,” Owen said, and looked as if that had been the right size, and stood up." },
    { t: 'set', fx: { flag: { owenQuit: true } } },
    { t: 'p', text: "Down at the curb the passenger window of the LeSabre came down as he reached it, all the way, in jerks, the way the windows of old cars come down. Julie Renner was leaning across the seat with a spiral notebook open on the dash in front of her, the steering wheel holding it flat. Wes had come down the steps behind Owen and stopped a yard back from the car, on the curb. From there he could see the page, upside down. Three columns, ruled by hand. The third was headed in capitals, WHO ASKED." },
    { t: 'p', text: "“Well?” Julie said." },
    { t: 'p', text: "“Nobody typed me.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "She uncapped a pen with her teeth. Owen got in and pulled the door shut and put his seat belt on and sat there with his hands on his knees. She wrote while he did it, in the third column, on the next line down, in the square hand Wes knew from a waiting room in October." },
    { t: 'beat', text: "*Nobody. He went.*" },
    { t: 'p', text: "She capped the pen. She looked at Wes over the notebook, over the top of her glasses, through the open window, for long enough that it was a look and not a glance." },
    { t: 'p', text: "“Thursday’s the other one,” she said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Are you standing here Thursday.”" },
    { t: 'p', text: "“Across the street.”" },
    { t: 'p', text: "“Good. Not on the steps.” She put the notebook in the console. “He’ll bolt.”" },
    { t: 'p', text: "The window went up in its jerks. She checked her mirror like a woman who had been checking mirrors her whole life and had never once been surprised by one, and pulled out, and drove. Owen did not look back. Then, at the corner, waiting on the light, he did: one hand up flat against the inside of the glass, and down." },
    { t: 'p', text: "Wes stood on the curb until the car turned. Then he went back up the steps and sat down on the one he had kept, for no reason he could have given anybody, and stayed there a minute more in the cold, because it had been somebody’s." },
    { t: 'set', fx: { log: "Wed Feb 3. Owen said it. Nobody typed him. He went." } }
  ],
  next: 'wildermuth_third'
});
