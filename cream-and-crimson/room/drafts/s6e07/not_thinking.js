// S6E07 not_thinking — "Not Thinking" — TIER-1 ★ (sc 12; Group B; target ~3,000). DECISIONS S6E07-4. Piper NIGHT 14 [X]: SEX RESUMES, HER CALL.
// Wed Oct 13, 2010, 10:00 PM – Thu Oct 14, 3:10 AM (the calendar calls it Wednesday's night); then Thu 8:20 AM, the habit text to Hannah.
// His room (the Hamilton at ten, WIUX on); Sigma Theta Rho, the fire escape (padlock 4-1-1) and the second-floor back; Jo at her boyfriend's.
// She ends her own caution, plainly, before she touches him. Bible line VERBATIM, about the sex itself: "I'm still thinking. This isn't thinking."
// Full and TENDER; a yes on its way; NOT the answer (Sunday Oct 17, after the game). She says his first name once.
// c12 s6e07c12_thinking (copy | ask | true) -> s6NotThinking. Fixed: s6PiperFourteen true; s6HannahFourteen true; piper.nights SET 14;
//   piper.spark +1 (< 30); piper.closer +1 (< 20).
// Carried (canon): s6e6Watch 'more' (she has "Frank" and twenty turns); s6RoomTrue 'major' ("How's the car you didn't enter."). Reads s6WhyOthers (ugly | else).
// KNOWLEDGE FIXES vs the sheet: (1) her Wednesday show runs ten to one (ledger S6E02), so the radio is on when he winds the watch;
//   (2) the condoms live in the red coffee can on her sill (night 12), not a drawer; (3) REV-4 made Tuesday a real night, so Hannah's reply
//   no longer says "only one of them had anything in it"; her August line is flagged by her as a repeat (third use; spent after this).
// NEVER: her answer, "girlfriend", "yes" as a verdict; a sixth rule; Piper knowing or guessing it is physical with the other one; Caroline's name;
//   Wes telling Piper about Saturday or Tuesday; a promise; Hannah learning Piper's name; the Sig Theta front door; a clock time for the last miner.
PART('not_thinking', {
  title: "Not Thinking",
  location: "Bloomington · Phi Lambda Nu, the third-floor front; Sigma Theta Rho, the second-floor back",
  time: 'Wed Oct 13, 2010 · 10:00 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "At ten o’clock he sat down at his desk and wound the Hamilton, twenty turns, with the radio on low beside the lamp." },
    { t: 'p', text: "The last of the thirty-three had come up that evening. Every television in the house had been on for it, and Sully had stood through the whole of it on his bad knee. Now the house was quiet. The student station was playing the first record of her Wednesday show. She had eleven listeners on a Wednesday. She had told him once that she could feel all eleven." },
    { t: 'p', text: "He did the accounting problem set with her voice coming and going between the songs." },
    { t: 'p', text: "It was down about a third tonight. He knew that voice. She had described it to him from a desk chair, ten days ago: it was the one from the production room on Mondays, the one she said she used when she was not trying to get anybody to stay. He had never heard it on the air. She did not do a bit about the weather. When the man from Ellettsville called for Rush, as he called every week, she said only, “Here’s your Rush,” and played it." },
    { t: 'p', text: "A little before midnight she came on between two songs and did not say what either of them was." },
    { t: 'p', text: "“They sent a guy down first,” Piper said, on the radio. “Before anybody came up. Somebody had to get in that thing and ride it down the hole to find out if it worked. I keep thinking about that guy.”" },
    { t: 'p', text: "There were two seconds of dead air, which she never allowed. Then a record. She did not dedicate it to anybody." },
    { t: 'p', text: "He put his pencil down. He left the radio on until one, when a sophomore with a cold took over the board and read the station ID as if it had been dared to." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "off the air. fire escape. bring nothing.", time: 'Thu 1:08 AM' },
      { from: 'Doug', text: "green flag, lambda.", time: 'Thu 1:09 AM' }
    ] },
    { t: 'p', text: "He read the second one twice. She had thrown a yellow in his front hall eleven nights ago, in a voice for bad news, and had run under it ever since: a Saturday on his bed in her jeans, a grilled cheese on Kirkwood, a shoulder knocked into his arm. He had not asked her when it would come in. He had found, to his own surprise, that he had not been counting." },
    { t: 'p', text: "He put the watch on, and his shoes, and went down the back stair." },
    { t: 'p', text: "The ladder at the back of Sigma Theta Rho had been chained since a girl fell off it in 2004. The padlock opened on four, one, one. He did it by feel, as he had done it since August, and hung the chain on its hook so that it would not ring, and went up." },
    { t: 'p', text: "She was at the top, on the grating, in the red jacket with DOUG across the back. The window was open behind her and the lamp was on in the room. Jo’s bed was made. Jo was at her boyfriend’s, where Jo was about four nights in five." },
    { t: 'p', text: "He opened his mouth to say hello." },
    { t: 'p', text: "“Don’t,” Piper said. “I’ve got a thing and I rehearsed it between records. If you say hi I’ll lose my place.”" },
    { t: 'p', text: "He shut his mouth. She stood with her hands in the jacket pockets and her chin up. The scar through her eyebrow was white in the light from the window." },
    { t: 'p', text: "“The caution’s over. I ran it. I ran it a week and a half: a Saturday, a diner, a week of not asking myself on Monday. I know what we are at pace-car speed. We’re good at it.” She said that as if it had been a surprise to her. “I didn’t expect that.”" },
    { t: 'p', text: "She took a breath. He could see her take it." },
    { t: 'p', text: "“And I want this too. I’m not going to pretend I was testing whether I did. I was testing whether there was anything else. There is.”" },
    { t: 'p', text: "Then she took her right hand out of her pocket. She undid the second button of his shirt and put the hand inside, flat, against his chest. Her palm was cold from the rail." },
    { t: 'p', text: "“I’m still thinking,” Piper said. “This isn’t thinking.”" },
    { t: 'choice', id: 's6e07c12_thinking', style: 'dialogue', prompt: "*“I’m still thinking. This isn’t thinking.”* Her hand is inside your shirt.", options: [
      { tag: 'Match her', text: "“Copy.”",
        fx: { flag: { s6NotThinking: 'copy' }, log: "Wed Oct 13, late. On her fire escape Piper called off her own caution and said this wasn't thinking. I said copy." },
        blocks: [
          { t: 'p', text: "“Copy,” Wes said." },
          { t: 'p', text: "“Don’t use my word on me.” She was laughing. It was the first time all night that her voice had come up to where it usually lived. She closed her fingers a little against his chest. “Use it again.”" },
          { t: 'p', text: "“Copy.”" },
          { t: 'p', text: "“Okay. That’s enough. You’ll wear it out.”" }
        ] },
      { tag: 'Ask', text: "“What is it, then?”",
        fx: { flag: { s6NotThinking: 'ask' }, log: "Wed Oct 13, late. On her fire escape Piper called off her own caution and said this wasn't thinking. I asked what it was." },
        blocks: [
          { t: 'p', text: "“What is it, then?” Wes said." },
          { t: 'p', text: "“It’s the other half of the data.” She did not have to hunt for it. She had rehearsed that one too. “I ran half the test. I’m not turning in half a test.”" },
          { t: 'p', text: "“That’s what this is. Homework.”" },
          { t: 'p', text: "“It’s the half I was looking forward to,” Piper said. “Shut up.”" }
        ] },
      { tag: 'Truth', text: "“I know. I’m not counting it.”",
        fx: { flag: { s6NotThinking: 'true' }, log: "Wed Oct 13, late. On her fire escape Piper called off her own caution and said this wasn't thinking. I told her I knew, and that I wasn't counting it as her answer." },
        blocks: [
          { t: 'p', text: "“I know,” Wes said. “I’m not counting it.”" },
          { t: 'p', text: "Her hand stayed where it was. She looked at him for a second with her head a little on one side." },
          { t: 'p', text: "“Count it a little,” Piper said, quietly. “Just don’t file it as the answer. Sunday’s the answer.”" }
        ] }
    ] },
    { t: 'p', text: "She went in over the sill and he went in after her, and she pulled the window down to within an inch of shut." },
    { t: 'p', text: "The room was as it had been two weeks ago: the flag over the bed, the headphones on the neck of the lamp, the red coffee can on the sill. He took the Hamilton off and set it face up beside the can. She watched him do it." },
    { t: 'p', text: "He reached for the lamp." },
    { t: 'p', text: "“Leave it,” Piper said. “I want the lamp on. I’ve been doing this in the dark since April like I was going to get a ticket.”" },
    { t: 'p', text: "She hung the red jacket on the closet door. Then she came and stood in front of him and took hold of his shirt by the placket, in both hands." },
    { t: 'p', text: "“Stand there,” she said. “Hands where they are. The green’s out, but I’m still setting the pace.”" },
    { t: 'p', text: "She undressed him herself, and she took her time about it. She undid the buttons from the top, one at a time. She did not call them. She pushed the shirt off his shoulders and laid it over the back of her desk chair, squared, which he had never seen her do with any garment of her own. She pulled his T-shirt up, and he lifted his arms for her like a kid. She put her mouth on his chest, and on his ribs, and at the place under them where his stomach jumped. She felt it jump, and did it again." },
    { t: 'p', text: "“Piper.”" },
    { t: 'p', text: "“I said stand there.”" },
    { t: 'p', text: "She got down on her knees on the floor and undid his belt. She drew his jeans down, and the rest with them, and had him step out of all of it. She stayed down there. She looked up the length of him once, with the lamp in her eyes, and then she took his cock in her hand and into her mouth." },
    { t: 'p', text: "She had done that before. She had always done it as she did everything else, fast and funny, with one eye on how it was going over. Tonight she went slowly. She took him deep and drew back and held him against her tongue, and her free hand lay open on his thigh, not holding on. She kept her eyes shut. He stood there with his hands where she had told him to keep them, and his breath going short. It came to him that she was not showing him anything. She was doing it because she wanted to." },
    { t: 'p', text: "When his knees began to give, she let him go and sat back on her heels." },
    { t: 'p', text: "“Okay,” she said, a little hoarse. “Now you can move.”" },
    { t: 'p', text: "He got her up off the floor. He took the WIUX shirt off over her head, and the bra under it, and she shoved her own jeans down and kicked them toward the closet. She was small and pale, and freckled across the shoulders. Under the lamp she had gooseflesh down both arms from the grating. He ran his hands down them to warm them, and she let him, and stood closer." },
    { t: 'p', text: "She reached past him to the sill and got the lid off the can. She tore the packet and rolled the condom onto him with both hands, looking at what she was doing. Then she pushed him down on his back on the narrow bed under the window and got over him." },
    { t: 'p', text: "She sank onto him slowly, all the way, and stopped. She was wet and very warm. She let out a breath, and it turned into half a laugh." },
    { t: 'p', text: "“Hi,” Piper said. “I was going to say hi. On the fire escape. After.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“A week and a half. That was my own flag and I’m still mad about it.”" },
    { t: 'p', text: "She began to move. She did not race. She rose and came down on him in long slow strokes, with her hands spread on his chest and her eyes on his face, and he held her hips and let her set it. He could feel every inch of the way in and the way back. Now and then she said something. It was nothing like the running call she had kept up through the summer. She said *there*, once, and once his house’s name, low, and once she said, “You’re looking at me,” and he said that he was, and she said, “Okay. Good. Keep doing that.”" },
    { t: 'p', text: "He slid his thumb down to her clit. Her mouth came open. She went faster for a while, grinding down against his hand, and then she stopped herself, breathing hard, and shook her head." },
    { t: 'p', text: "“Not like this. Come here. Turn me.”" },
    { t: 'p', text: "He rolled them over, and they nearly lost the wall side of the bed doing it. She got her legs around him. He held himself up on his arms above her, and she looked up at him and frowned." },
    { t: 'p', text: "“No,” she said. “All of it. I’m not going to break. I grew up in a garage.”" },
    { t: 'p', text: "She took hold of his shoulders and pulled his whole weight down onto her. He let it come. He was a good deal bigger than she was, and she grunted when it landed and tightened her arms around his back, and said, “Yeah. That.”" },
    { t: 'p', text: "He pushed back into her. He moved in her slowly and as deep as he could go, with her knees high on his ribs and her heels locked behind him. Her face was in his neck. He could feel her breath there. With each stroke he felt her tighten around him and ease. She was not saying anything now. One of her hands had gone up into his hair, and it was not pulling. It was only holding the back of his head, as a person holds something to keep it from getting knocked over." },
    { t: 'p', text: "It built in her slowly. He felt it start: her thighs began to shake against his sides, and her breathing came in pieces. He kept the same pace. He did not change one thing. She turned her face up until her forehead was pressed hard against his jaw." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "She did not say Lambda. She had called him Lambda since a fountain in April, across a table and down a telephone and under him too. He could not remember her using the other name in a bed. It was not loud. It came out as if she had not picked it." },
    { t: 'p', text: "She came with her forehead against his jaw and her whole body pulled tight under his, clenching around his cock in long hard waves, and she held on to the back of his head through all of it. He followed her a few strokes later, pushed deep in her and held there, with his mouth against her hair." },
    { t: 'p', text: "Afterward she did not get up. She did not give the lap times, and she did not send him looking for his socks. She unhooked her heels and let her legs down and kept her arms where they were. When he made to take his weight off her she said, “Not yet,” and he stayed." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'set', fx: { setStat: { 'piper.nights': 14 }, flag: { s6PiperFourteen: true } } },
    { t: 'card', kind: 'time', text: "2:20 AM" },
    { t: 'p', text: "She had her head on his shoulder and one leg over his. The inch of open window let the cold in across both of them, and neither of them got up to shut it." },
    { t: 'if', cond: "f.s6WhyOthers === 'ugly'", then: [
      { t: 'p', text: "On Saturday, in a car, he had said a true thing about what this had stopped doing. He could still hear the sentence. *I lie there and it’s you.* Tonight he had lain here and it had been Piper, from the fire escape on. He had been in the room the whole time. He did not see how that was better news for anybody. He did not know what to do with it, and he did not try to make a case out of it. He lay there and let it be so." }
    ], else: [
      { t: 'p', text: "On Saturday, in a car, he had said a true thing about what this had stopped doing. Tonight had not gone as the others had gone. He had been in the room the whole time, from the fire escape on. He did not know what to do with that, and he did not try to make a case out of it. He lay there and let it be so." }
    ] },
    { t: 'p', text: "“Did you have it on?” Piper said. “The show.”" },
    { t: 'p', text: "“All three hours.”" },
    { t: 'p', text: "“I did the low voice.”" },
    { t: 'p', text: "“I heard.”" },
    { t: 'p', text: "“I didn’t decide to. It came out that way at ten, and I left it. I figured the eleven could take it.” She moved her head a little on his shoulder. “Twelve, I guess. If you were on.”" },
    { t: 'p', text: "“Twelve.”" },
    { t: 'p', text: "“I felt it,” she said. “I told you I can feel them. I had an extra one all night, and I knew whose it was.”" },
    { t: 'p', text: "He thought about the man who had ridden the thing down first, and about her saying so into a microphone to eleven people and him. He did not ask her about it. She had already said what she had to say about that guy. He tightened his arm around her instead, and she let herself be pulled in. She did not make a remark about it, and from Piper that was nearly a speech." },
    { t: 'p', text: "The Hamilton was going on the sill, a foot from her ear. She lay still and listened to it. Her lips were moving, and he saw that she was counting the ticks. She got to twenty and stopped." },
    { t: 'p', text: "“Frank,” she said, to the watch." },
    { t: 'p', text: "He did not say anything. She had kept the name since the second of the month and brought it out to see if it still fit. It did. She seemed satisfied." },
    { t: 'p', text: "After a while she said, “How’s the car you didn’t enter.”" },
    { t: 'p', text: "“Still in the garage.”" },
    { t: 'p', text: "“Hm.” She did not push on it. “The clipboard guy’s still coming. I’m just saying.”" },
    { t: 'p', text: "He did not tell her that he had said it to one other person now, on a dark road, four nights ago. It was not hers to carry. She had asked how the car was and he had told her the truth about the car." },
    { t: 'p', text: "She was quiet for a time. Then she turned her head on his shoulder so that she was speaking to the ceiling." },
    { t: 'p', text: "“I’m not asking who she is. Rule two. I’m telling you I’ve stopped needing to know for the thinking. That’s new. I thought you should have it.”" },
    { t: 'p', text: "“Okay,” he said. He made sure that it sounded like more than the word." },
    { t: 'p', text: "“Yeah,” Piper said. “I heard that.”" },
    { t: 'card', kind: 'time', text: "3:00 AM" },
    { t: 'p', text: "She got up at three and put on his shirt to see him out, because it was nearest. Then she looked down at it, and took it off again and handed it to him, and put on her own. She did that without a joke. He noticed that too." },
    { t: 'p', text: "She pushed the window up and sat sideways on the sill with her bare feet on the grating, as she had sat in September." },
    { t: 'p', text: "“Sunday,” she said. “I said Sunday in my head, and I’m saying it out loud so I can’t move it. After the game. Don’t dress up.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“*Okay.*” She did him, fondly, in the voice she used for a driver she liked who had finished ninth. “Go home, Lambda. Take the stairs like a person. Jo’s not here to scandalize.”" },
    { t: 'p', text: "He picked his watch up off the sill and put it on. He stepped over her knees onto the grating and went down the ladder, as he had always gone." },
    { t: 'p', text: "“Or that,” Piper said, above him." },
    { t: 'p', text: "He put the chain back and closed the padlock and spun it off four, one, one. When he looked up from the alley, she was still in the window with the lamp behind her. She lifted two fingers off the sill. She did not wave." },
    { t: 'card', kind: 'time', text: "Thursday · 8:20 AM" },
    { t: 'p', text: "Hannah got a sentence the morning after. That had been the habit since August, and he did not skip it, whoever it had been." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "speedway. last night. her call.", time: 'Thu 8:20 AM' },
      { from: 'hannah', text: "noted. ur having a week carmel.", time: 'Thu 8:26 AM' },
      { from: 'hannah', text: "told u in august. more than sundays by october. its the 14th.", time: 'Thu 8:27 AM' },
      { from: 'hannah', text: "yes i know i said this already. im allowed. i was right twice.", time: 'Thu 8:27 AM' }
    ] },
    { t: 'set', fx: { flag: { s6HannahFourteen: true } } },
    { t: 'p', text: "He read the three of them standing in the kitchen with the LINCOLN mug. She had said it in August and again in September, and now a third time. She had never been wrong about it yet. He did not answer. There was nothing in it to correct, and she would have counted an answer as a fourth." }
  ],
  next: 'the_row'
});
