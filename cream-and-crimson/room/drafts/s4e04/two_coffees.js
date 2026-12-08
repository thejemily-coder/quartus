// S4E04 two_coffees — "You're My Jackass" — Dani (Group C; no charge). Sun Mar 28 (Palm Sunday, background only), 5:15 – 10:35 AM.
// Briscoe 4N-12 (prelude: Isaiah asleep, then off to church); the Briscoe loading dock; the walk to the Jordan River (page canon: a creek
// in a stone channel) and back. Seam in: after_porch ends 12:41 AM (m6), Wes in the top bunk; Dani wrote a Post-it at 12:31 (the coffee
// order; paid off here: *2 COFFEES. DOCK. 9.*). Sunday weather UNVERIFIED: no sky, no temperature on the page; coffee steam only.
// 5:15 Sully *44.* through the wall: ★ m13 s4e4m13_sully same (canon) / proud (*dont make it weird.*). 44 has weight (Feb's count did not
// last the week). 8:38 ★ m7 s4e4m7_voicemail down (canon) / call (hangs up at the beep; one missed call on her Razr, no message).
// 8:57 Dani *dock.* (Jan 8: "you don't get that dock"; she gives it now). 9:00: USER LINE VERBATIM "You're a jackass, Carmel, and you
// deserve this, but breakups still suck, and you're my jackass." / "Forty phones, Carmel. Mine was forty-one." ★ c9 s4e4c9_coffee take
// ("Look at that. He can be handed things.") / refuse ("I'm good." / "You're not good, you're Carmel. Take the coffee."). dani.anger -1
// (fixed, clamped); daniCoffees2. ★ m8 s4e4m8_river ask (canon: "River walk." / "Bloomington doesn't have a river." (his own old line,
// knowingly) / "IU does. I told you. A very serious creek.") / walk (at the channel: "River walk, Carmel. Very serious creek."); old on
// both roads (s1e07, the copier, page forty-one). He tells her all of it except whose porch chair. "Did you lie to her?" "No." "Good.
// That's the one thing." (not underlined). "Most nights. Since before Christmas." is what he told Dani on Mar 2 (daniHowOften). "I'm not
// saying the thing..." "Tomorrow. Something she can hold in her hand." "...Whose line is that?" No answer; let go. No Caroline name from
// Dani; no "I told you so"; no touch beyond the cup. 10:35 "Desk at eleven. Go write your thing."
PART('two_coffees', {
  title: "You’re My Jackass",
  location: "Briscoe Quad · 4N-12; the loading dock; the Jordan River",
  time: 'Sun Mar 28, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had not slept. He had lain on his back in the top bunk twenty-eight inches under the ceiling with his jeans on and the watch going against his ear, and at some point the window had gone from black to the gray that is not yet a color, and Isaiah had turned over twice and said a word in his sleep that might have been *rebound*, and that was the night." },
    { t: 'p', text: "At 5:15 the phone buzzed on his chest." },
    { t: 'p', text: "Through the wall, a foot from his head, he heard a bedspring go and a man clear his throat, and knew before he looked." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "44.", time: 'Sun 5:15 AM' }
    ] },
    { t: 'p', text: "Forty-four. But the last time Sully had said forty-four out loud it had been February, a Wednesday, *Forty-four, man. Forty-four,* and the count had not lasted the week. Sully was awake at a quarter past five on a Sunday. Sully had not slept either." },
    { t: 'choice', id: 's4e4m13_sully', style: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', time: 'Sun 5:15 AM', prompt: "*44.*", options: [
      { tag: 'The number', text: "“44.”", sms: "44.",
        fx: { flag: { s4e4Sully: 'same' }, log: "Sun Mar 28, 5:15 AM. Sully sent 44. I sent it back." },
        blocks: [
          { t: 'p', text: "He sent it back the way it had come, the number and the period, nothing else. Through the wall the bedspring went again, a man lying back down. That was all either of them needed it to be." }
        ] },
      { tag: 'Proud', text: "“44. Proud of you.”", sms: "44. Proud of you.",
        fx: { flag: { s4e4Sully: 'proud' }, log: "Sun Mar 28, 5:15 AM. Sully sent 44. I sent it back and said I was proud of him." },
        blocks: [
          { t: 'p', text: "The answer came through the wall before it came through the phone. He heard Sully laugh, once, short, in the dark on the other side of the cinderblock, and then the buzz." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "dont make it weird.", time: 'Sun 5:16 AM' }
          ] },
          { t: 'p', text: "He did not make it weird. He lay there and was proud of him anyway, silently, which was allowed." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "8:20 AM" },
    { t: 'p', text: "Isaiah got up at eight and put on his church tie and tied it in the mirror on the closet door without turning on the overhead. On his way out he put his hand flat on the edge of the top bunk, by Wes’s foot, and left it there a second." },
    { t: 'p', text: "“Palm Sunday,” Isaiah said. “Back at noon.”" },
    { t: 'p', text: "The door shut behind him very quietly. In Carmel his mother would be at Mount Carmel this morning with a palm frond in her hand, folding it into a cross during the long Gospel the way she had every year of his life. He was not going to go. He thought about it for one second and knew he was not, and lay there feeling the shape of the not going." },
    { t: 'card', kind: 'time', text: "8:38 AM" },
    { t: 'p', text: "He had the phone in his hand. He had had it in his hand, on and off, for fifteen hours." },
    { t: 'p', text: "*Kelsey (Scoreboard).* Her name at the top of the screen, the one she had typed into his phone herself. His last text under her last one. Nothing since. His thumb was on the green button and he had not pressed it. She had asked him for one thing on Third Street, twice, and the second time had been *please.*" },
    { t: 'choice', id: 's4e4m7_voicemail', style: 'action', prompt: "*His thumb on the green button.*", options: [
      { tag: 'Put it down', text: "Put the phone down.",
        fx: { flag: { s4e4Voicemail: 'down' }, log: "Sun Mar 28, 8:38 AM. Almost called Kelsey. Put the phone down." },
        blocks: [
          { t: 'p', text: "He put it down on the mattress, face down, and took his hand off it, and looked at the hand." },
          { t: 'p', text: "She had said leave me alone. Leaving somebody alone was not a thing you did once. It was a thing you kept doing, every minute, like holding a door." }
        ] },
      { tag: 'Call', text: "Call. Hang up at the beep.",
        fx: { flag: { s4e4Voicemail: 'call' }, log: "Sun Mar 28, 8:38 AM. Called Kelsey. Hung up at the beep. Left nothing." },
        blocks: [
          { t: 'phone', app: 'call', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'wes', text: "Calling KELSEY (SCOREBOARD)…", time: 'Sun 8:38 AM' }
          ] },
          { t: 'p', text: "It rang four times. He counted them. Then it was her voice, bright, recorded on some other day when nothing was wrong, saying her name like an announcement and telling him to leave one." },
          { t: 'p', text: "The beep." },
          { t: 'p', text: "He hung up. He did not leave anything. There was nothing he could put in that box that she had not told him, on Third Street, she did not want. Somewhere on the other side of town a Razr would have one missed call on it, and his name, and nothing else, and that was going to have to be what he said." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "8:57 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "dock.", time: 'Sun 8:57 AM' }
    ] },
    { t: 'p', text: "One word, lowercase, with a period on it. Dani’s phone was prepaid and she rationed it like gasoline; one word was what she could spare. He looked at it for a long time." },
    { t: 'p', text: "In January, at the package room, she had told him what he got and what he did not get. He got the desk. He got *Hi, Carmel.* He did not get her room, and he did not get that dock." },
    { t: 'p', text: "He got down off the bunk and put his shoes on." },
    { t: 'card', kind: 'location', text: "Briscoe · the loading dock · 9:00 AM" },
    { t: 'p', text: "The dock was behind the building, past the dumpsters and the recycling cage, a concrete shelf at the height of a truck bed with a yellow stripe painted along its edge and a steel door into the back of the building that said, in Trevor’s marker, *BACK DOOR IS A FIRE DOR.* It was where she had told him to lift on three, in August, her three, not his. It was where she had ended it, in December, at five past four on a Monday, with seven things on a list and orange soap waiting upstairs to take the ink off her hand." },
    { t: 'p', text: "She was sitting on the edge of it with her legs hanging over the yellow stripe. Bears fleece. One gold hoop. Her hair up in the tight ponytail that meant she had been awake since some hour that was nobody’s business. Beside her on the concrete were two coffees in paper cups with plastic lids, and the steam was coming off the little holes in the lids in two thin lines and going nowhere." },
    { t: 'p', text: "There was a yellow Post-it stuck to the side of one of the cups. He could read it from the bottom of the ramp. Her capitals, square, the same capitals as every slip in her desk drawer." },
    { t: 'p', text: "*2 COFFEES. DOCK. 9.*" },
    { t: 'p', text: "She had written it at the desk last night, at twelve thirty-one, when he came in through the lobby doors with whatever had been on his face. He had seen her write something. He had thought it was a guest log." },
    { t: 'p', text: "He came up the ramp and stood in front of her. She looked at him for a while, up and down, the way she used to check a package for damage before she would sign for it." },
    { t: 'p', text: "“You’re a jackass, Carmel,” Dani said, “and you deserve this, but breakups still suck, and you’re my jackass.”" },
    { t: 'p', text: "He stood there." },
    { t: 'p', text: "Of all the things anybody had said to him in sixteen hours, all the careful things, the kind things, the things the house had not said with such effort, it was the first one that he believed every word of. All four parts. He could feel each of them land, separately, in order, like somebody setting four things down on a counter." },
    { t: 'p', text: "“How do you even know,” he said. “You were on the desk.”" },
    { t: 'p', text: "“Forty phones, Carmel.” She picked up the cup with the Post-it on it. “Mine was forty-one.”" },
    { t: 'p', text: "She held it out to him." },
    { t: 'choice', id: 's4e4c9_coffee', style: 'action', prompt: "*She holds out the coffee.*", options: [
      { tag: 'Take it', text: "Take it.",
        fx: { flag: { s4e4Coffee: 'take' }, log: "Sun Mar 28, 9:00 AM. Dani was on the dock with two coffees. I took mine." },
        blocks: [
          { t: 'p', text: "He took it. It was hot through the paper, and he held it in both hands, and the Post-it was under his thumb." },
          { t: 'p', text: "“Look at that,” Dani said. “He can be handed things.”" }
        ] },
      { tag: 'Refuse first', text: "“I’m good.”",
        fx: { flag: { s4e4Coffee: 'refuse' }, log: "Sun Mar 28, 9:00 AM. Dani was on the dock with two coffees. I said I was good. She made me take it." },
        blocks: [
          { t: 'p', text: "“I’m good.”" },
          { t: 'p', text: "She did not lower the cup. She did not even move it. She held it out at the exact same height, at the end of her arm, steady, the way she held out a pen for a signature." },
          { t: 'p', text: "“You’re not good,” Dani said. “You’re Carmel. Take the coffee.”" },
          { t: 'p', text: "He took the coffee. It was hot through the paper, and the Post-it was under his thumb." }
        ] }
    ] },
    { t: 'set', fx: { flag: { daniCoffees2: true } } },
    { t: 'if', cond: "(s['dani.anger'] || 0) > 0", then: [ { t: 'set', fx: { stat: { 'dani.anger': -1 } } } ] },
    { t: 'p', text: "She picked up her own cup and pushed off the edge and dropped the four feet to the asphalt, landing on both feet like a gymnast who is not going to be scored, and started walking, and did not look back to see if he was coming, because she knew." },
    { t: 'p', text: "He came down the ramp after her." },
    { t: 'choice', id: 's4e4m8_river', style: 'dialogue', prompt: "*She’s walking. South.*", options: [
      { tag: 'Ask', text: "“Where are we going?”",
        fx: { flag: { s4e4River: 'ask' }, log: "Sun Mar 28, 9:02 AM. Asked Dani where we were going. River walk." },
        blocks: [
          { t: 'p', text: "“Where are we going?”" },
          { t: 'p', text: "“River walk.”" },
          { t: 'p', text: "He knew what he was going to say before he said it, and he knew that she knew, and he said it anyway, because it was his line and she had left the space for it." },
          { t: 'p', text: "“Bloomington doesn’t have a river.”" },
          { t: 'p', text: "“IU does,” Dani said. “I told you. A very serious creek.”" },
          { t: 'p', text: "October. The copier behind the desk, the light going across the ceiling, a page she had torn in half and in half again and zipped into the pocket of her fleece. *I’ll put it in the river.* Five months. She said it without turning her head, and the corner of her mouth went up, not much, about the width of a paper cut." }
        ] },
      { tag: 'Just walk', text: "Just walk.",
        fx: { flag: { s4e4River: 'walk' }, log: "Sun Mar 28, 9:02 AM. Walked with Dani without asking where. She took me to the river." },
        blocks: [
          { t: 'p', text: "He did not ask. He fell in beside her, half a step back, and let her steer, the way you let somebody steer who has a reason. She went south, across campus, the long way, past the buildings that were all locked on a Sunday, and did not say anything for ten minutes." },
          { t: 'p', text: "Then the path came down a little slope and there was the water, in its stone channel, the Jordan River, which was a creek, running brown and quick between two walls of cut limestone and going under a footbridge with a noise like a radiator." },
          { t: 'p', text: "Dani stopped at the wall and looked down at it." },
          { t: 'p', text: "“River walk, Carmel,” she said. “Very serious creek.”" },
          { t: 'p', text: "October. The copier behind the desk, a page she had torn in half and in half again. *I’ll put it in the river.* *Bloomington doesn’t have a river.* That had been his. The creek had been hers. Five months, and she had kept it, and so had he." }
        ] }
    ] },
    { t: 'p', text: "They walked along the water. On the far bank a family was coming back from church in their good clothes, a father and two little girls, and both of the girls had palm fronds and were hitting each other with them in a manner that was not liturgical." },
    { t: 'p', text: "“You skipping Mass?” Dani said." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Me too.” She drank her coffee. “Don’t tell my ma. She’ll light a candle at me.”" },
    { t: 'p', text: "Then, after a while, at the second footbridge, with her eyes on the water: “So tell me.”" },
    { t: 'p', text: "He told her." },
    { t: 'p', text: "He told her all of it, in order, the way you give a statement, because she had taught him how to give a statement: the steps and the hoodie and Bree on the step beside her. The red cup. Sixty people on the lawn and Callie not winding her camera. *Her or me.* What Kelsey had said, as close to word for word as he could stand to say it, and what he had said back. Third Street. The corner. *Just leave me alone, Wes.* The four seconds. *Please leave me alone.* Lindsay coming down the block in her black cape and taking her sister and turning her round. The back steps and the text and the nothing after the text." },
    { t: 'p', text: "He did not tell her about the porch. He did not tell her who had sat in the glider at eleven o’clock, or what had been said in it. He left that out, and he heard himself leave it out, the small clean gap in the statement where it went." },
    { t: 'p', text: "Dani did not ask. She walked with her coffee and listened to the whole thing without interrupting once, which was not like her, and when he got to the end she let it sit a while before she touched it." },
    { t: 'p', text: "“What’d you say,” she said. “On the steps. When she said her or me. Exactly.”" },
    { t: 'if', cond: "f.s4e4Refusal === 'plain'", then: [
      { t: 'p', text: "“*No, Kels. I won’t stop being her friend. And I love you.*”" },
      { t: 'p', text: "Dani nodded slowly, at the water. “*No, Kels.* That’s a no with her name on it.” She drank. “That’s the worst kind. You can’t even be mad at the grammar.”" }
    ] },
    { t: 'if', cond: "f.s4e4Refusal === 'sorry'", then: [
      { t: 'p', text: "“*I’m sorry. I can’t do that. I love you.*”" },
      { t: 'p', text: "Dani winced, a little, the way you wince at somebody else’s stubbed toe. “Sorry first.”" },
      { t: 'p', text: "“She told me not to be sorry at her.”" },
      { t: 'p', text: "“Yeah,” Dani said. “She would.”" }
    ] },
    { t: 'if', cond: "f.s4e4Refusal !== 'plain' && f.s4e4Refusal !== 'sorry'", then: [
      { t: 'p', text: "“*I’m not going to stop being her friend. I love you. Both of those are true.*”" },
      { t: 'p', text: "Dani said it back under her breath, testing it with her teeth like a coin. “*Both of those are true.*” She shook her head, slowly, at the water. “Carmel. You said *both* to a girl. On her own steps.”" },
      { t: 'p', text: "“They are both true.”" },
      { t: 'p', text: "“I know they are. That’s what I’m sayin’.”" }
    ] },
    { t: 'p', text: "She did not say anything else about it. She did not tell him it was the wrong answer, or the right one. She let it go by under them with the water." },
    { t: 'p', text: "“She asked you how often,” she said. “Before. In the week.”" },
    { t: 'p', text: "“Monday. At dinner.”" },
    { t: 'p', text: "“And you said.”" },
    { t: 'p', text: "“Most nights. Since before Christmas.”" },
    { t: 'p', text: "She nodded slowly. “That’s what you told me.”" },
    { t: 'p', text: "“It’s what’s true.”" },
    { t: 'p', text: "She stopped. They were at the wall above the channel, and the water was going under them fast and loud. She looked at him, straight on, with her cup held up under her chin." },
    { t: 'p', text: "“Did you lie to her?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good.” She started walking again. “That’s the one thing.”" },
    { t: 'p', text: "They went a little way without talking. A man went by them walking a dachshund in a sweater, and Dani watched it go with professional interest, the way she watched anybody who came through her lobby with an animal." },
    { t: 'p', text: "“I know a little about breakin’ up with you, Carmel,” she said. “I did it on a dock. Steps is worse. Steps got an audience.”" },
    { t: 'p', text: "He laughed. It surprised him. It came up out of him short and sore and she looked pleased about it, the way she used to look when a column in the guest log came out even." },
    { t: 'p', text: "“That girl’s gonna be mad for a while,” Dani said. “And then she’s gonna decide something. And you don’t get a vote on what. That’s how it goes. I know it’s how it goes. I been the one decidin’.”" },
    { t: 'p', text: "Then she was quiet for so long that he thought she was done. They had reached the end of the stone channel, where the creek went into a culvert under the road and you could not follow it any farther, and she stood looking at the dark mouth of the culvert with her coffee." },
    { t: 'p', text: "“I’m not saying the thing,” Dani said. “You know the thing. I’m not saying it on a Sunday.”" },
    { t: 'p', text: "He knew the thing. He had known it since a racquetball court at five in the morning in February. He did not say anything, and neither did she, and the thing stayed where she had put it, unsaid, on the ground between them, and they both stepped around it and turned back the way they had come." },
    { t: 'p', text: "Halfway back she said, “You gonna try?”" },
    { t: 'p', text: "“Today.” He had the coffee in both hands. “Something she can hold in her hand.”" },
    { t: 'p', text: "Dani looked at him sideways." },
    { t: 'p', text: "“...Whose line is that?”" },
    { t: 'p', text: "He did not answer." },
    { t: 'p', text: "She let it go. He watched her do it. She held it for about the length of one footbridge, the question, turned it over once and looked at the underside of it, and then she put it down on the stone wall and left it there, and walked on, and drank her coffee, and did not pick it up again." },
    { t: 'p', text: "On the footbridge one of the little girls had dropped her palm. It lay on the boards, a long pale blade, already a little stepped on. Dani bent and picked it up without breaking stride, and as they walked she split it with her thumbnail and folded it, over and under and over, fast, not looking, her fingers doing it the way fingers do a thing they learned at seven in a pew in Merrillville with a nun breathing on them, and by the end of the bridge it was a cross, tight and square, the size of her palm." },
    { t: 'p', text: "She put it in the pocket of the fleece." },
    { t: 'p', text: "“For my ma,” she said. “She asks.” She looked at him sideways. “You want one, you gotta go to Mass. I ain’t a vending machine.”" },
    { t: 'p', text: "“I didn’t say anything.”" },
    { t: 'p', text: "“You looked at it.”" },
    { t: 'card', kind: 'location', text: "The loading dock · 10:35 AM" },
    { t: 'p', text: "She walked him all the way back. She did not have to. At the bottom of the ramp she stopped, and finished her coffee, and crushed the cup in one hand, and threw it into the recycling cage from eight feet without looking, and it went in." },
    { t: 'p', text: "His was still half full. He had forgotten to drink it. The Post-it was still on it, damp now, curling at the corner." },
    { t: 'p', text: "“I got the desk at eleven,” Dani said. She went up the ramp to the steel door and put her hand on the bar of it, and looked back at him, once, with nothing on her face he could have taken to a judge." },
    { t: 'p', text: "“Go write your thing.”" },
    { t: 'p', text: "The fire door shut behind her with the heavy sound fire doors make, which is the sound of a thing that has been built to stay shut. He stood at the bottom of the ramp with the coffee. Then he peeled the Post-it off the cup, carefully, so it would not tear, and put it in his wallet, behind his ID, where there was already a slip of hers that he had never mentioned to anybody." }
  ],
  next: 'brunch'
});
