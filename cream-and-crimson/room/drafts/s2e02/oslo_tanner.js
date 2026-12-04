PART('oslo_tanner', {
  title: "Half",
  location: "Briscoe Quad · the third-floor lounge; the door of 4N-12",
  time: 'Thu Dec 10, 2009 · 1:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The third-floor lounge had the same couch as the fourth and the same burn in the carpet. It had a better television, which four North considered an injustice. In the early afternoon of dead week it had one person in it." },
    { t: 'p', text: "A cable channel was replaying the morning from Oslo. There was a gold hall with a lectern in it and rows of people in dark clothes sitting very straight. A tall man was telling them, carefully, that he stood there as the commander-in-chief of a nation in the middle of two wars. The words at the bottom of the screen said JUST WAR. Nine days ago the same man had stood in a gray auditorium and sent thirty thousand. The floor had noticed. Naveen had said the obvious thing about it at lunch, and Teo had told him to shut up and eat." },
    { t: 'p', text: "Owen Renner was on the couch with his backpack on his knees and both arms over it. He was watching the speech the way you watch a lab, waiting for it to change color. He had a two-thirty. Wes knew, because Owen always had the backpack on his knees for a half hour before anything." },
    { t: 'p', text: "He did not look round. He knew who was in the door." },
    { t: 'p', text: "“He says you can believe in peace and still do the other thing. He’s been saying it for twenty minutes.” Owen tipped his head an inch at the screen. “I can’t tell if it’s true or if he’s just good.”" },
    { t: 'choice', id: 'e2c5_oslo', style: 'action', prompt: "*You said no for him once without asking. He told you when to ask. It isn’t then.*", options: [
      { tag: 'Sit', text: "Sit down at the other end of the couch. Watch it with him. Ask nothing.",
        fx: { stat: { 'owen.trust': 1 }, flag: { oslo: 'sat' } },
        blocks: [
          { t: 'p', text: "Wes came in and sat down at the other end of the couch. He left a cushion between them. He put his own bag on the floor and his elbows on his knees." },
          { t: 'p', text: "They watched twelve minutes of a speech. The man at the lectern said that sometimes a country was going to have to fight, and that having to did not make it clean. He said it like a man who had not enjoyed finding it out. The room in Oslo did not clap." },
          { t: 'p', text: "“Huh,” Owen said, at one point." },
          { t: 'p', text: "“Yeah,” Wes said." },
          { t: 'p', text: "That was the conversation. Wes had four questions lined up behind his teeth, and every one of them was the same question. He kept them there. It took about what holding a door takes, when the door is heavy." }
        ] },
      { tag: 'Answer him', text: "“I think it’s true and he’s also good. Both.”",
        fx: { flag: { oslo: 'answered' } },
        blocks: [
          { t: 'p', text: "“I think it’s true and he’s also good,” Wes said, from the door. “Both.”" },
          { t: 'p', text: "Owen thought about it. He gave it the whole of a camera cut, from the lectern to the king and back." },
          { t: 'p', text: "“That’s what I was afraid of.” The corner of his mouth went, almost. “That’s the worst one.”" },
          { t: 'p', text: "“It usually is.”" },
          { t: 'p', text: "“Is that a history thing?”" },
          { t: 'p', text: "“It’s most of it. A guy does the right thing and he’s a good talker. You’ve got to grade those separately, and nobody wants to.”" },
          { t: 'p', text: "“Huh,” Owen said. He put it away somewhere, under *history majors,* and went on watching." }
        ] },
      { tag: 'Leave it', text: "Stand in the door a minute, then go. Leave him the room.",
        fx: { flag: { oslo: 'left' } },
        blocks: [
          { t: 'p', text: "Wes stayed where he was, with a shoulder on the frame. He did not answer. It had not altogether been a question. Owen had only needed to say it to somebody." },
          { t: 'p', text: "He gave it a minute. On the screen the man said something about how things actually were, and the hall in Oslo sat still for it. Owen sat still for it too, with his arms round the backpack. It was his room and his television, and he had come down here in the middle of the day to be alone with a hard thing. Wes knew that errand from his own side." }
        ] }
    ] },
    { t: 'p', text: "The channel went to a commercial. A truck drove up a mountain for no reason." },
    { t: 'p', text: "“It’s not January,” Owen said. He still had not turned his head." },
    { t: 'p', text: "“It’s not January.”" },
    { t: 'p', text: "“I know. I’m just keeping track of when it isn’t.”" },
    { t: 'if', cond: "f.oslo === 'sat'", then: [
      { t: 'p', text: "He got up at ten past two and worked his arms into the straps. At the door he stopped, with his back to the room." },
      { t: 'p', text: "“You’re good at not asking. It’s kind of loud, but you’re good at it.”" },
      { t: 'p', text: "Then he went to his two-thirty, and Wes sat a while longer with a president and an empty cushion." }
    ], else: [
      { t: 'if', cond: "f.oslo === 'answered'", then: [
        { t: 'p', text: "He got up when the truck was done and worked his arms into the straps. He went by Wes in the door without touching him. He had a two-thirty. He was a person at school." }
      ], else: [
        { t: 'p', text: "Wes pushed off the frame. As he went, Owen raised two fingers off the top of the backpack and put them down again. It meant *seen,* and *thanks,* and *not today.* Wes took all three up the stairs with him." }
      ] }
    ] },
    { t: 'card', kind: 'time', text: "4:12 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'isaiah', text: "CLEARED TO DRESS. sat. kentucky. candy stripes. tell teddy. tell him DNP now means DRESSED NOT PLAYING and its a PROMOTION", time: 'Thu 4:12 PM' },
      { from: 'wes', text: "telling him right now. sit down when you feel it. stripes.", time: 'Thu 4:13 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "tell teddy booker dresses saturday. candy stripes. dnp = dressed not playing. he says its a promotion", time: 'Thu 4:14 PM' },
      { from: 'mom', text: "THEODORE SAYS HE KNOWS, HE HAS A NEW SIGN. MOM", time: 'Thu 4:31 PM' }
    ] },
    { t: 'set', fx: { flag: { isaiahCleared: true } } },
    { t: 'p', text: "He did not ask how Theodore knew. An eleven-year-old in Carmel had sources at Assembly Hall. He always had." },
    { t: 'card', kind: 'time', text: "9:50 PM" },
    { t: 'p', text: "Four North was quiet in the way of a floor getting ready to be loud. It was Thursday, and in ten minutes the lounge would have the show on. Sully was at the house, on a dog-duty swap. Isaiah was at Assembly Hall being taped by a trainer who had been told that morning that he could tape him again. Wes was at his desk with Caulaincourt open and a legal pad beside it. The pad had one line at the top, *Find a man who was still standing in the snow,* and under it eleven pages of notes he had not yet turned into anything. He had not found him." },
    { t: 'p', text: "Somebody knocked. It was two knuckles, and then, after a second, a third." },
    { t: 'p', text: "Tanner Hollis was on the far side of the threshold with his toes on the metal strip. He had the Southern Tide quarter-zip on, and the pocket Constitution made its rectangle in the front of it. There was no pledge pin on the collar. There were two small holes where it went." },
    { t: 'p', text: "He did not come in." },
    { t: 'p', text: "“Can I say a thing standing up? If I sit down I’ll make it nice.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "He put his hands behind him, one wrist in the other. He said it in order. He had been raised in a church where people stood up on Wednesday nights and said what they had done, and he had the form by heart." },
    { t: 'p', text: "“I signed the binder on October ninth. I wrote a name in your girlfriend’s book that I had no business writing. November first I tore the page out. I was told to, and I want it understood that nobody held my hand. I had a hand. After that I was asked to keep my eyes open on four. That’s how it was put. Like it was neighborhood watch.”" },
    { t: 'p', text: "“I told myself it was a guest book. It’s not. Somebody rules it off every night with an actual ruler. I tore a page out of a thing somebody did that careful.”" },
    { t: 'p', text: "He swallowed. Down the hall the lounge television came on, and somebody cheered it." },
    { t: 'p', text: "“The envelope. I saw her sweep the rings into a desk envelope on the second, the little paper collars, and I said so across the street. And your accounting book. Blue tape. Your door was propped and I looked. Those two are mine. I stopped on November fourth. I didn’t make a speech about it, I just quit answering.”" },
    { t: 'p', text: "Three weeks ago Wes had stood in a trophy room and heard that envelope described by a man with a fire going. He had gone down the list of who could have seen it. It was a short list, and he had hated every name on it. The boy across the hall had been on it. Wes had taken him off, for no better reason than that he prayed." },
    { t: 'p', text: "Tanner’s voice went on the next part. He let it go, and kept talking through it." },
    { t: 'p', text: "“It isn’t me now. Somebody’s still writing things down. The notebook thing, the page in the nice handwriting, that was never me. I never been on Wells four in my life. I don’t know who. I’d tell you. I swear to God I would tell you, and I don’t swear.”" },
    { t: 'p', text: "“How do you know about the page?”" },
    { t: 'p', text: "“It got said in a room. I was in the room. It came in already known.” He shook his head. “I’ve gone back over it. I can’t give you a face.”" },
    { t: 'p', text: "“Did anything go to Columbus?”" },
    { t: 'p', text: "Tanner looked at him. He was honestly trying. “Columbus? Like, over by Seymour?”" },
    { t: 'p', text: "“Never mind.”" },
    { t: 'p', text: "It was not an act. Wes had lived across a hall from that face since August, and it could not do one. The boy had brought everything he had up the stairs, and it was half. He had an envelope and a textbook. For the rest he had a floor number, and no name to go with it." },
    { t: 'p', text: "“I’m not asking you to say it’s okay,” Tanner said. “I just can’t keep walking past your door like a guy who doesn’t know what he did.”" },
    { t: 'choice', id: 'e2c6_tanner', style: 'dialogue', prompt: "*He came on his own feet. He brought half.*", options: [
      { tag: 'Heard', text: "“I heard it. All of it. Now stop carrying things for people, Tanner. Me included.”",
        fx: { stat: { 'tanner.bond': 2 }, flag: { tanner: 'heard', leakKnown: 'half' }, log: "Thursday. He said half. You let him put it down." },
        blocks: [
          { t: 'p', text: "“I heard it,” Wes said. “All of it. Now stop carrying things for people, Tanner. Me included.”" },
          { t: 'p', text: "Tanner breathed out. It took a while. It was the breath of a man who has been set down." },
          { t: 'p', text: "“Yes sir. I mean. Yeah.”" },
          { t: 'p', text: "His hands came round from behind him and did not know where to go. One of them went to the collar and found the two holes, and came away again. He looked down the hall, at the lounge door and the blue light coming out of it, and the end of the couch." },
          { t: 'p', text: "“They still do the show on Thursdays?”" },
          { t: 'p', text: "“Ten o’clock.”" },
          { t: 'p', text: "“I might could sit in the back.”" },
          { t: 'p', text: "“It’s a lounge, Tanner. There isn’t a back.”" },
          { t: 'p', text: "“I’ll find one.”" },
          { t: 'p', text: "He found one. Wes went down at ten, and for the first half hour of *Jersey Shore* Tanner stood in the lounge doorway with a shoulder on the frame, neither in the room nor out of it, laughing a second after everybody else. Juice did not look at him. Teo moved his feet off the end of the couch and said nothing about why." },
          { t: 'p', text: "Sully came up the stairs at half past with the dog’s leash still round his wrist. He stopped on the top step when he saw who was holding up the door frame." },
          { t: 'p', text: "“In or out, Evansville.”" },
          { t: 'p', text: "Tanner’s shoulder came off the frame. He had been asked that before, in that doorway, and every time he had said good night." },
          { t: 'p', text: "Sully went past him to the couch arm and did not turn round." },
          { t: 'p', text: "“…*In,* then. Shut the door, you’re letting the heat out.”" },
          { t: 'p', text: "Tanner came in. He shut the door behind him with both hands, quietly, like a man closing a hymnal." }
        ] },
      { tag: 'Used', text: "“Then find out who. You’re still over there. Keep your eyes open one more time. For Owen.”",
        fx: { stat: { 'wes.want': -1, 'case.owen': 1, 'tanner.bond': 1 }, flag: { tanner: 'used', leakKnown: 'half' }, log: "Thursday. He said half. You sent him back for the rest." },
        blocks: [
          { t: 'p', text: "“Then find out who,” Wes said. “You’re still over there. Keep your eyes open one more time. For Owen.”" },
          { t: 'p', text: "Tanner’s face did two things. First it fell. He had climbed a flight of stairs to put something down, and he was being handed it back. Then it steadied, and that was worse to see. The boy had found a reason he could stand inside." },
          { t: 'p', text: "“…For Owen.”" },
          { t: 'p', text: "“For Owen.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "He put two fingers in the pocket of the quarter-zip, behind the Constitution, and brought out the pledge pin. He looked at it in his palm. It was a boar the size of a dime. He put it back on there in the hall, feeling for the two holes, and pressed the clasp home with his thumb." },
          { t: 'p', text: "“I thought I was done.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“Who’s on Wells four. That’s what you want.”" },
          { t: 'p', text: "“That’s all I want.”" },
          { t: 'p', text: "“Okay,” Tanner said again. He nodded several times, the way he did before a quiz." },
          { t: 'p', text: "He had asked a boy who wanted out to go back in." },
          { t: 'p', text: "Tanner did not go into his own room. He stood in the hall with his back against his door and his eyes shut, moving his lips. He was still there when Sully came up the stairs with the dog’s leash round his wrist. Sully stopped on the top step. He looked at the pin, which had not been there at dinner. Then he looked at Wes in the open door across from it. He looked from one to the other twice." },
          { t: 'p', text: "He did not say anything. He went by them both into the lounge, and for Sully that was a paragraph." }
        ] },
      { tag: 'Cut', text: "“Get out.”",
        fx: { setStat: { 'wes.temper': 3 }, flag: { tanner: 'cut', leakKnown: 'half' }, log: "Thursday. He said half. Two words." },
        blocks: [
          { t: 'p', text: "“Get out.”" },
          { t: 'p', text: "He had not raised his voice. It had come out low and level, and his back teeth had come together behind it. *The desk girl swept up and dated, bless her.* A man had said that by a fire with his hands in his pockets, and here was where he had got it. It had come from across a hall, from a boy who borrowed Wes’s stapler." },
          { t: 'p', text: "Wes heard his own two words. He put his hand up to his collar and did up the second button. It took longer than it should have." },
          { t: 'p', text: "Tanner nodded, as if he had been told the time." },
          { t: 'p', text: "“That’s fair. I’d have said it too.”" },
          { t: 'p', text: "He stepped back off the metal strip. He did not go to his own door, six feet behind him. He went to the stairs and down them, with one hand on the rail, in no hurry, and the fire door shut on its slow arm." },
          { t: 'p', text: "Wes stood in his own doorway with his hand still at his collar. The hall was empty, and the lounge was laughing at something. He looked at his wrist, because a man from Pikeville had taught him to. *On.* It was on. It had been two words. He had said them to a boy who had come up a flight of stairs to tell the truth, and they had been the wrong size for him." },
          { t: 'p', text: "Sully came up the same stairs a while later with the dog’s leash round his wrist." },
          { t: 'p', text: "“Passed my roommate on two. What’d Evansville want?”" },
          { t: 'p', text: "“Nothing.”" },
          { t: 'p', text: "“He looked like nothing.” Sully thought it over on the top step and then went on to the lounge. He had enough of his own to carry up a flight of stairs." }
        ] }
    ] },
    { t: 'p', text: "Wes shut his door." },
    { t: 'p', text: "*The page in the nice handwriting.* He knew the handwriting. He knew the notebook too. It was black, and on Tuesdays it lay on a table in a fourth-floor room in Wells, under a hand. The room had three chairs and a sign-up sheet, and the door was wedged open. She wedged it herself. It was her rule. It was there so that anyone passing could look in and see three people doing accounting." },
    { t: 'p', text: "Somebody had looked in." },
    { t: 'if', cond: "f.counsel === 'first'", then: [
      { t: 'p', text: "He pulled the accounting book across the desk and opened it at the back cover. The pink slip was there under the blue tape, where she had filed it on Wednesday. He turned up its loose end. Her three questions were on the underside in her print, numbered." }
    ], else: [
      { t: 'if', cond: "f.counsel === 'mom'", then: [
        { t: 'p', text: "The pink slip was in the accounting book. He had moved it there on Wednesday night from his shirt pocket. He unfolded it on the desk. Her three questions were on the back in her print, numbered." }
      ], else: [
        { t: 'p', text: "The pink slip was upstairs, in the pocket of a fleece. He did not need it. He turned his legal pad to a clean page and wrote her three questions out from memory, numbered, the way she had read them to him. *Who told you. What exactly did they tell you. What are you asking me, in a sentence, with a question mark on it.*" }
      ] }
    ] },
    { t: 'p', text: "He had half an answer to the first one now. He took the pen and wrote a line underneath the three, in his own left-handed scrawl, which looked like a different species beside hers." },
    { t: 'beat', text: "4. Who is on Wells 4." },
    { t: 'p', text: "He left the question mark off. She would have made him put it on." }
  ],
  next: 'cut_quiet'
});
