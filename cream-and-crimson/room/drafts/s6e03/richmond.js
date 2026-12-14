// S6E03 richmond — "Richmond" — TIER-1 · EXPLICIT (S6E03-8: Piper night 10, Mon; the Richmond race on DVR; her booth call of the last lap). Group C. sc 9, target 1,900.
// Mon Sep 13, 2010, 10:50 PM – Tue Sep 14, 1:40 AM. Caroline first (call #142 in one clause); then Sigma Theta Rho, second floor back.
// Adults: Wes 19; Piper a college student (age not stated on the page).
// Call #142: Mon 10:39–10:50 PM, eleven minutes, the school board; she said at the top that Kasia was in the room. calls.count +1.
// REV-13 / S6E03-13: KENDRA'S NAME REACHES PIPER, Monday, from a sister (chapter). "I have the name now. It changes nothing." Light; roof rules
//   honest (rule two: no names; she says it once so it is not sitting in the room). She knows the Thursday thing (Courtney, told Tue Sep 7, no
//   name); she counts that Kendra was a Wednesday: a second thing. Wes confirms the count, adds nothing, tells no lie. She does not ask.
// The race (V): Richmond, Sat Sep 11, 2010, the last race before the Chase; Denny Hamlin won, Kyle Busch second (Gibbs teammates). NO network.
// c4 s6e03c4_booth (with | listen | pit) -> s6BoothCall; piper.closer +1 on 'with' only (<20). piper.spark +1 fixed (<30). Sets s6PiperTen.
// "Checkered." with the joke ("You said that yesterday." / "It's a flag, Lambda. They use it every week."). "Go be terrible at your video game."
// Tanner's photo text sent 12:09 AM (midnight launch, V), read on the stair. NEVER: "love"; a rule broken aloud; Caroline's name; the race wrong.
PART('richmond', {
  title: "Richmond",
  location: "Bloomington · Sigma Theta Rho, the second floor back",
  time: 'Mon Sep 13, 2010 · 10:50 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call · 11 min", time: 'Mon 10:39 PM' }
    ] },
    { t: 'p', text: "He hung up with Caroline at ten to eleven. Eleven minutes: the county school board, about which she had had forty inches in that morning’s paper and a number of opinions it had not had room for. She had said at the top that Kasia was in the room and that she would be brief, and she had been. She had been exact and short, and she had not once used his name, and when she said goodnight it was as much to the room behind her as to him. By a quarter past eleven he was going up the iron behind Sigma Theta Rho with nothing in his hands, as instructed." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Piper was in the window with her knees up. She had the look of a girl with a fact she wants to get rid of before the green flag." },
    { t: 'p', text: "“Okay. One thing, and then it’s the race, and then it’s the roof again.” She held up one finger. “Chapter tonight. There’s a junior who sits behind me, and she leans up in the middle of the treasurer’s report and goes, isn’t your Lambda the one with Kendra Pryor. Out the front door of Sig’s, on Third. In front of God and the Zetas. Her words.”" },
    { t: 'p', text: "He stood on the landing with one hand on the rail." },
    { t: 'p', text: "“So I have the name now,” Piper said. “Kendra Pryor. Junior. Business school, apparently. Everybody on Third is business school.” She looked at him straight, with the chipped tooth showing, not smiling exactly. “And it changes nothing. I want that on the record. Rule two says no names up here, and there’s a name, and I didn’t put it there. So I’m saying it once, out loud, so it’s not sitting in a corner of my room all night like a guy at a party. Done.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Also, for the record.” A second finger. “That was a Wednesday. You told me about a Thursday. I can count. That’s two things.”" },
    { t: 'p', text: "“It’s two things,” he said." },
    { t: 'p', text: "He did not say anything else, and there was a good deal else. There was a true sentence about that Wednesday, about which door and why, and it was not his to say on this landing or any other. He did not dress the rest of it up for her. She would have heard him do it." },
    { t: 'p', text: "Piper nodded once, as at a scoring decision she had expected. “Then she says there was a Sig Theta in the spring, apparently, and looks at me. And I said, we’ve got a hundred and ten girls in this house, pick one.” She swung her legs in. “Get in. I have kept myself pure for two days. Like a nun. A nun with a cable box.”" },
    { t: 'card', kind: 'time', text: "11:20 PM · the second floor back" },
    { t: 'p', text: "The television was Jo’s, a little flat one on the dresser, with a cable box under it that Jo did not know she was paying the recording fee on. Piper’s laptop was shut. Her phone was face down in the PIT tin on the sill, with the lid on, like a thing in quarantine. She had the remote in both hands." },
    { t: 'p', text: "“Richmond. Saturday night, under the lights. Short track, three-quarters of a mile, shaped like a D. Last race before the Chase.” She got onto the bed cross-legged and pulled him down beside her by the belt loop. “Twelve cars get in, and the twelve go for the title over the last ten weeks, and everybody else is just, like, driving around for money. Coming into this some of them are in and some of them are hanging on by their teeth, and Hamlin’s from up the road, it’s his home track, and if a Gibbs car wins at Richmond the whole state of Virginia gets a day off. That’s the Chase. Okay, go.”" },
    { t: 'p', text: "He followed about a third of it. He enjoyed all of it. She skipped to forty laps to go with the sound low, and lay on her stomach with her chin in her fists and her feet up behind her, and watched the cars go round under the lights as other people watch a fire. Now and then she said a number to herself. Eleven. Eighteen. Once she said, “No. No, don’t do that,” to a car that did it." },
    { t: 'p', text: "With ten to go she muted it." },
    { t: 'p', text: "She sat up, and did something with her shoulders, and when she spoke it was the booth voice. He had never heard it except in pieces. It was the voice she used on Wednesdays for eleven people and a man in Ellettsville, and it was better than he had known: lower than her own, quick, and completely sure of itself." },
    { t: 'p', text: "“Ten to go at Richmond, and it is the eleven out front, Denny Hamlin, and he’s at home, folks, he can see his mother’s house from turn two. And here comes the eighteen. Kyle Busch. Teammates. Same shop, same Monday meeting, and I promise you there is nobody in that Monday meeting who wants to watch this. Busch is closing in the corners, he’s faster in three and four, Hamlin’s better off two—”" },
    { t: 'choice', id: 's6e03c4_booth', style: 'dialogue', prompt: "Ten to go. She is calling it. She has left room in the booth.", options: [
      { tag: 'With her', text: "Take color. “He’s using up his tires to catch him. He’s got nothing left when he gets there.”",
        fx: { flag: { s6BoothCall: 'with' }, log: "Mon Sep 13, Sig Theta. Night ten. Richmond on her DVR. She called the last laps and I took color." },
        blocks: [
          { t: 'p', text: "“He’s using up his tires to catch him,” Wes said, in nobody’s voice but his own. “He’s got nothing left when he gets there.”" },
          { t: 'p', text: "Piper turned and looked at him. Then she pointed at him with the whole remote." },
          { t: 'p', text: "“MARK it,” she said. “He’s got one. Color man’s got one, folks, from the accounting department, on his first night, and he is *right,* look at that, the eighteen’s up on the bumper and he can’t go anywhere with it—”" },
          { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] }
        ] },
      { tag: 'Listen', text: "Say nothing. Let her have the booth.",
        fx: { flag: { s6BoothCall: 'listen' }, log: "Mon Sep 13, Sig Theta. Night ten. Richmond on her DVR. She called the last laps and I let her have the booth." },
        blocks: [
          { t: 'p', text: "He said nothing. He watched her instead of the race. She had forgotten he was there, nearly, and she went on without him, five to go, four, her hands moving in the air as if she had the cars on strings. She did not need a color man. She would never need one. He found he liked knowing that more than he had expected to." }
        ] },
      { tag: 'Pit road', text: "Play the pit reporter. Badly.",
        fx: { flag: { s6BoothCall: 'pit' }, log: "Mon Sep 13, Sig Theta. Night ten. Richmond on her DVR. She called the last laps and I did a pit reporter, badly." },
        blocks: [
          { t: 'p', text: "He put a fist to his mouth for a microphone. “I’m down here with the crew of the eighteen, and they’re telling me— they’re telling me nothing. They’ve turned their backs. I think they hate me.”" },
          { t: 'p', text: "“Back to you, never,” Piper said, without breaking stride. “Four to go—”" }
        ] }
    ] },
    { t: 'p', text: "“—two to go, and Busch has had a look, and Busch has had another look, and he does not have the car. White flag. White flag at Richmond, and Hamlin—” She had put her hand flat on his chest without knowing it, as if to hold herself back from the screen. He felt her heart going in her palm. “—Hamlin through three, through four, Denny Hamlin wins it at *home,* and it’s a Gibbs one-two, Busch second, about half a second back, and somebody in that shop is buying lunch Monday and it is not Kyle Busch.”" },
    { t: 'p', text: "She stopped. She was out of breath. The cars went round silently on Jo’s television under the lights, doing their cool-down lap, two days ago, in Virginia." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'p', text: "“Okay,” Piper said, in her own voice. She clicked the television off. “Off the air.”" },
    { t: 'p', text: "It was slow this time. She had decided that, and she told him so by doing it: she took off her T-shirt as if there were no hurry anywhere in the world, and folded it, which he had never seen her do with anything, and lay down on her stomach on the bed in her underwear with her face turned toward him on the pillow, and waited." },
    { t: 'p', text: "He took them off her. He kissed the back of her neck, under the white hair, and her shoulders, and the knobs of her spine one at a time, going down. She was freckled even there. She smelled of her own soap and faintly still of yesterday’s smoke. When his mouth got to the small of her back she made a sound into the pillow, and when it got lower she lifted her hips off the sheet to meet it, without any shyness at all. He used his tongue on her from behind, slowly, until she was wet down the insides of her thighs and her hands had both gone into fists in the sheet." },
    { t: 'p', text: "“Fingers,” she said. “Then you. Slow. Please. Lambda.” She thought about it. “That’s six.”" },
    { t: 'p', text: "He gave her two fingers, slowly, and she pushed back onto them and said “Yeah” into the pillow, and he worked them in her and curled them, and found the place, and kept to it. She rocked on them. She came like that, on her stomach, quietly at first and then not quietly, with her face in the pillow and her whole back shaking." },
    { t: 'p', text: "Then she turned over. She reached up to the sill for the tin, and got a condom, and he put it on, and she pulled him down by the back of the neck and opened her legs round him and guided him into her with her hand. She did not shut her eyes. She watched his face as he went in, all the way, slowly, the way she had asked. He let her watch. On Tuesday he had not quite let her, and he knew that now, because tonight he did." },
    { t: 'p', text: "It was long. He moved in her slow and deep, and she moved with him, her heels on the backs of his legs, and neither of them was in any hurry to get anywhere. She talked to him in a low voice that was neither the booth nor the alley, just Piper, telling him *there* and *yes, like that* and once, very seriously, that his hair was in his eyes and he looked like a Labrador. He laughed with his whole body, inside her, and she felt it and laughed too, and it did not break anything. It made it better. Toward the end she had her hands on his face and her eyes on his, and she said “Now,” and lifted into him, and he went harder, and she came a second time, tight and long, clenching round him, with her mouth open and her eyes still open. He followed her. He came deep, with his forehead against hers and her hands in his hair." },
    { t: 'p', text: "She laughed after, from her whole chest, flat on her back, with him still on her." },
    { t: 'p', text: "“Checkered.”" },
    { t: 'p', text: "“You said that yesterday.”" },
    { t: 'p', text: "“It’s a flag, Lambda. They use it every week.”" },
    { t: 'set', fx: { flag: { s6PiperTen: true } } },
    { t: 'card', kind: 'time', text: "12:40 AM" },
    { t: 'p', text: "She fell asleep on him. Not beside him, as she had on Tuesday, on her face with one arm hanging off the bed, but on him, with her cheek on his chest and one arm across him and a leg over his, gone all at once, the way she did everything." },
    { t: 'p', text: "The rules did not cover it. He lay awake under her for about three minutes working out whether it was a thing he would have to maintain. He decided it was not. It was a girl asleep. He put his hand on her back, where the freckles were, and slept." },
    { t: 'card', kind: 'time', text: "1:30 AM" },
    { t: 'p', text: "He woke because the 5:15 was in four hours and his body knew it before he did. He got out from under her an inch at a time. She did not wake. She rolled into the warm place and said, without opening her eyes:" },
    { t: 'p', text: "“Go be terrible at your video game.”" },
    { t: 'p', text: "He dressed in the dark. He took the Hamilton off the sill and put it on. On the landing he spun the brass wheels for nobody and went down the iron." },
    { t: 'p', text: "On the last flight his phone lit in his pocket. It had come in at nine minutes past midnight, from a line outside a store on the east side of town, and he had not heard it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
      { from: 'tanner', text: "[Picture message]", time: 'Tue 12:09 AM' },
      { from: 'tanner', text: "acquired.", time: 'Tue 12:09 AM' }
    ] },
    { t: 'p', text: "It was a photograph of a green game case held up under a store’s fluorescent lights, still in its plastic, by a hand with a church-camp bracelet on the wrist. Behind it a line of men went back out the door into the dark." }
  ],
  next: 'the_program'
});
