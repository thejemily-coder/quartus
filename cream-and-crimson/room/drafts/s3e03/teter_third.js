// S3E03 teter_third — TIER-1 (Kelsey), heat 4. Written for the canon path (kPace 'good', kAskedBe 'form').
// kelsey.trust +1 fixed (the rules, heard). kelsey.bond +1 on kRules 'liked'|'asked', then +2 fixed; every award clamps at 8.
// wes.asks +1 on 'asked' only. Flags: kAskedTwice ('dontknow'|'room'|'historian'), kRules ('okay'|'liked'|'asked').
// Both are 18 (she was born June 14, 1991; he turns nineteen in March). HANDS ONLY, both directions: nothing oral,
// no intercourse, nothing tried or steered past her sheet. Her rules are in her words; "I’m waiting till I’m sure.
// You’ll know because I’ll tell you." is verbatim. Faith is two sentences. No comparison to anyone, in dialogue or interior.
// "Telephone": an album track on Bree's speakers, title once, no lyric. The lit phone is Sully. pastIt is NOT touched.
// "Teach." is displayed and locked with its hint; no tell flag moves. The explicit passage is under 900 words.
PART('teter_third', {
  title: "You’ll Know Because I’ll Tell You",
  location: "Teter Quad · her room",
  time: 'Wed Jan 20, 2010 · 11:20 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "He signed the binder. The boy in the headset turned it round, read the name, and turned it back, and went on with his problem set. It was the third time, and the boy had begun to nod." },
    { t: 'p', text: "Bree’s treaty was gone from the outside of the door. When Kelsey shut it behind them there was another on the inside, at the height of her eyes. It was yellow, and written in purple. *FUN. NOT FAST.* It was dated in the corner, 1/17. She had written herself a receipt." },
    { t: 'p', text: "Under it there was a new one, stuck on a little crooked. *(BRING SNACKS)*" },
    { t: 'p', text: "“I put that up before the gym. For you. Then I remembered you can’t see through a door.” She looked at his hands. “You didn’t bring snacks.”" },
    { t: 'p', text: "“I didn’t know.”" },
    { t: 'p', text: "“That’s what the *note* was for.” She went into the laundry bag up to the shoulder and came out with two Gatorades, both orange, and a sleeve of saltines. She stood them on the desk in a row. “I brought snacks. That’s a point. I’m putting it on the board.”" },
    { t: 'p', text: "He had been in the room once, by one lamp. With the overhead on there was more of it. There was a line of tape on the floor from the door to the window, dividing the place in halves. Bree had put it down. It was plain white under the patterned kind that Kelsey had laid over it, sunflowers on her side and small foxes where it ran under the rug." },
    { t: 'p', text: "Tucked into the frame of her mirror there was a photograph of five grown people on a front step in matching Colts jerseys, squinting into the sun. They all had the same face. It had the same chin every time, and the same ears, and the same look of having just been told to stop. Four of them were large and stood in a row. The fifth was in front, and was laughing at the photographer." },
    { t: 'p', text: "“Travis, Cody, Linds, Tyler, whoops,” she said. “Mom made us do it at Thanksgiving. Same shirts. She’s got it on the fridge and the wall and the Christmas card.”" },
    { t: 'p', text: "By the light switch there was a small wooden cross on a nail, about the length of a finger. She put her hand past it to turn off the overhead, and did not point at it. The lamp on the rail stayed on." },
    { t: 'p', text: "She went up the ladder with an ice pack in her teeth. He went up after her. She sat on the quilt with her legs crossed, facing him, and put the ice pack on his forehead herself, and held it there with the flat of her hand." },
    { t: 'p', text: "“Hold still. You’ve got a seam. I can see the *panels.*”" },
    { t: 'p', text: "“You said the floor needed it.”" },
    { t: 'p', text: "“The floor did need it. The floor says thanks.” She shifted the ice a half inch. Her face changed, though not much. “So. I’m asking again. I said I would. What do you want to be, bud? Not the form. You.”" },
    { t: 'p', text: "The form was in his coat. The coat was on the back of her desk chair, six feet below them, with the form folded once in the inside pocket. She did not look down at it. She was looking at him, from under her own arm." },
    { t: 'choice', id: 'e3c4_twice', style: 'dialogue', prompt: "*She asks things twice. This is the second time, with an ice pack.*", options: [
      { tag: 'Honest', text: "“I don’t know yet.”",
        fx: { flag: { kAskedTwice: 'dontknow' }, log: "She asked the second time." },
        blocks: [
          { t: 'p', text: "“I don’t know yet.”" },
          { t: 'p', text: "“That’s allowed.” She said it at once. “That’s allowed till, like, junior year. After that they send a guy.”" }
        ] },
      { tag: 'Want', text: "“Something with a room in it.”",
        fx: { flag: { kAskedTwice: 'room' }, log: "She asked the second time." },
        blocks: [
          { t: 'p', text: "“Something with a room in it.”" },
          { t: 'p', text: "She tilted her head. The ice pack tilted with it. “A room with what in it?”" },
          { t: 'p', text: "“I don’t know. People.”" },
          { t: 'p', text: "“Huh.” She did not make anything of it. He watched her put it away somewhere, whole. She had a room of her own picked out, with a number on it, and she did not bring that up." }
        ] },
      { tag: 'Want', text: "“A historian. Or I’m kidding myself.”",
        fx: { flag: { kAskedTwice: 'historian' }, log: "She asked the second time." },
        blocks: [
          { t: 'p', text: "“A historian. Or I’m kidding myself.”" },
          { t: 'p', text: "“Those aren’t the only two.”" },
          { t: 'p', text: "“What’s the third?”" },
          { t: 'p', text: "“I don’t know, bud, it’s your list. I’m just saying I count more than two things on it, and I can’t even see it.”" }
        ] },
      { text: "“Teach.”", cond: "false",
        lockedHint: "The form is still folded once." }
    ] },
    { t: 'p', text: "“Okay.” She took the ice pack off, looked at what was under it, and put it back. “I’m not asking a third time. Third time you just tell me.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She was quiet for a little. With her it was a thing you could hear. Then she took her hand off the ice pack and let him hold it himself, and pulled her knees up under her chin, and wrapped her arms round them. She had decided something. She did it the way she had gone up for the ball." },
    { t: 'p', text: "“You said ‘Good.’ Sunday. I’ve been carrying that around like a mint.”" },
    { t: 'p', text: "“It was true.”" },
    { t: 'p', text: "“I know it was. That’s why I kept it. So here’s the map, and it changed, so listen.” She said it pleasantly and all at once, like the rule sheet off the clipboard. “Hands are a yes. Mine and yours. Tonight, if you want. Everything under clothes that’s hands is a yes.”" },
    { t: 'p', text: "She held up a second finger." },
    { t: 'p', text: "“Mouths below the neck are a not yet. Sex is a not yet. Not a no. I’m not waiting for a ring. I’m not that girl, and I’m not judging that girl. **I’m waiting till I’m sure. You’ll know because I’ll tell you.** You won’t have to guess and you won’t have to ask every time. I’ll say.”" },
    { t: 'p', text: "A third." },
    { t: 'p', text: "“And if I say stop it’s stop and I’m not mad, and if you say stop it’s stop and I’m not hurt. That’s it. That’s the whole sheet.” She took a breath. Her eyes went past his shoulder for a second, to the wall by the door, and came back. “I go to church. It’s part of it and it’s not all of it and I don’t need you to have an opinion tonight.”" },
    { t: 'p', text: "She put the three fingers down. She was eighteen years old and sitting on a quilt made of her family’s shirts. She had just read him the terms of her own body like the rotation, and now she waited to see whether he had got it." },
    { t: 'if', cond: "(s['kelsey.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } } ] },
    { t: 'choice', id: 'e3c5_rules', style: 'dialogue', prompt: "*That was the whole sheet. She is watching his face, over her knees.*", options: [
      { tag: 'Plain', text: "“Okay.”",
        fx: { flag: { kRules: 'okay' }, log: "She told him the whole sheet." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“*Okay.* He says okay.” She told it to the ceiling tile. “Like I asked him to pass the salt.”" },
          { t: 'p', text: "“You want a different word?”" },
          { t: 'p', text: "“No. I got your good one Sunday. I’m not greedy.” She was smiling at the ceiling. “Okay’s fine. Okay’s *great.* Pass the salt.”" }
        ] },
      { tag: 'Honest', text: "“I like that you said it.”",
        fx: { flag: { kRules: 'liked' }, log: "She told him the whole sheet." },
        blocks: [
          { t: 'p', text: "“I like that you said it.”" },
          { t: 'p', text: "She went pink. It started at the neck of the sky-blue shirt and went up, and she sat there and let it, since there was nowhere on a loft to go." },
          { t: 'p', text: "“I practised in the shower,” she said. “Don’t tell Bree.”" },
          { t: 'p', text: "“How many times?”" },
          { t: 'p', text: "“*Don’t tell Bree.*”" },
          { t: 'if', cond: "(s['kelsey.bond'] || 0) < 8", then: [
            { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
          ] }
        ] },
      { tag: 'Ask', text: "“What’s ‘sure’ look like?”",
        fx: { flag: { kRules: 'asked' }, stat: { 'wes.asks': 1 }, log: "She told him the whole sheet." },
        blocks: [
          { t: 'p', text: "“What’s ‘sure’ look like?”" },
          { t: 'p', text: "She thought about it. She did it honestly, with her chin on her knee, and did not hurry for him." },
          { t: 'p', text: "“Like I’m not checking. Right now I’m checking.” She looked at him. “I check on you like an oven. I open the door every ten minutes and go, is he done, is he still in there. Sure is when I quit opening the door.”" },
          { t: 'p', text: "“And then?”" },
          { t: 'p', text: "“And then I tell you. That part was on the sheet, bud.”" },
          { t: 'if', cond: "(s['kelsey.bond'] || 0) < 8", then: [
            { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
          ] }
        ] }
    ] },
    { t: 'p', text: "She let go of her knees. “Okay. I’m done talking. Mark the time.”" },
    { t: 'p', text: "She was not done talking. She came across the quilt on her knees and kissed him, and took the ice pack out of his hand and set it down behind her without looking. Then she had hold of the hem of his shirt. She had ironed the number on it herself, the night before." },
    { t: 'p', text: "“Arms. I want my jersey back.”" },
    { t: 'p', text: "It went over the rail. Hers went after it, and what was under hers. She was done with that sooner than she had been on Sunday, and with less ceremony. The lamp stayed on. He put a hand up toward the clip, and she caught the wrist, the one with the watch on it." },
    { t: 'p', text: "“Leave it. I want to see.”" },
    { t: 'p', text: "So he saw her, too. He saw the freckles, and the red place inside each forearm where the ball had been landing all night, and her mouth, which was open a little and for once had nothing coming out of it. He kissed her throat. He put his hand over her breast and shut it, harder than he would have dared a week ago, as she had shown him, and her breath went in through her teeth." },
    { t: 'p', text: "“Okay, that’s—yes. Write that down.”" },
    { t: 'p', text: "“Where?”" },
    { t: 'p', text: "“Anywhere. On your *arm.*” She laughed. Then she lay back to pull him down with her, and shrieked, and came up off the quilt all in one piece. The ice pack was under her. She threw it over the side. It hit Bree’s half of the floor like a fish, and she lay there laughing with both hands over her face and her ribs going. He lay on her stomach and laughed with her, and could not have stopped it for money." },
    { t: 'p', text: "When it had gone out of her she moved her hands. She looked at him for a second, with her hair all over the pillow. Then she pushed him over on his back by the shoulder, and sat up beside him on one hip, and put her hand flat on his stomach." },
    { t: 'p', text: "“Me first,” she said. “I called it. In my head.”" },
    { t: 'p', text: "She did not make a production of it. She took hold of the drawstring of his shorts and pulled the bow out. Her hand went down under the waistband, under everything, and closed round his cock. It was warm, and it had the ridge of callus across it. She held him for a moment and did nothing else. She was looking at his face." },
    { t: 'p', text: "“*Hi,*” she said." },
    { t: 'p', text: "Then she pushed the shorts down off his hips with her other hand, to see what she was doing, and began to stroke him. She went slowly, the whole length, with a small turn of the wrist at the top. She watched her hand for a while, and then his face, and then her hand again, frankly interested, like someone learning a serve. When his hips came up off the quilt she said “Oh, *okay,*” mostly to herself, and did that again. She ran her thumb across the head of him, where he was wet, and his breath caught, and she grinned like somebody who had found the back corner." },
    { t: 'p', text: "“Tighter?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“See, I ask. I’m a great teammate.”" },
    { t: 'p', text: "She was. She found out what he liked in about a minute and then did it without mercy, faster, with her other hand flat on his chest so that she could feel what it did to his breathing. He had hold of the quilt. He said her name. He had not said it out loud all night, and he saw it go into her. She bent and kissed him with her hand still working, and he came like that, against her mouth, across his own stomach and her wrist." },
    { t: 'p', text: "She did not let go until he was finished. Then she held her hand up to the lamp and looked at it, with honest interest. There was the score in purple on the inside of the wrist." },
    { t: 'p', text: "“Got some on the scoreboard, bud.”" },
    { t: 'p', text: "She wiped her hand and his stomach with a Grizzly Cubs T-shirt from under the pillow, briskly, as she might have wiped down a bench. Then she lay down on her back beside him and put her arms over her head, and looked at the ceiling tile, and waited. She was very bad at it. She lasted about four seconds." },
    { t: 'p', text: "“Your turn. I’ll coach.”" },
    { t: 'p', text: "She had on the black shorts she had played in. He put his hand flat on her stomach, where it had lain on Sunday for twenty minutes. This time he took it down under the waistband. She lifted her hips to let it go. She was soft there, and hot. When his fingers went lower she was wet, a great deal wetter than he had expected, and he heard himself make a sound." },
    { t: 'p', text: "“Yeah,” she said. “I know. That’s been since the *gym.*”" },
    { t: 'p', text: "Her hand came down and settled over his. She had said she would coach, and she did. She was patient and exact, and no more embarrassed than she had been at the service line. She took two of his fingers and moved them up a little, onto her clit, and pressed. “There. Not hard. Little circles.” He made little circles. “Slower than that. You’re not late for anything.” He went slower. Her eyes shut. Her knee fell open against his hip, and for some time she did not coach at all. Her hand rode on his and let him work." },
    { t: 'p', text: "He watched her. He could not have looked at anything else. Her stomach had drawn tight, and her mouth was open, and her color had come up across her chest and throat." },
    { t: 'p', text: "Across the room, on the other side of the tape, Bree’s speakers were still on. They had been on since before the gym, turned low, working down a playlist to an empty bed, and they had got as far as “Telephone.” Down on the desk his phone lit. It was face up, beside the Gatorades, and it lit the underside of the loft blue, and buzzed once against the wood." },
    { t: 'p', text: "He did not look at it. She did. Her eyes opened and went to the edge of the rail and came back to him." },
    { t: 'p', text: "“Your phone’s doing a thing.”" },
    { t: 'p', text: "“It can wait.”" },
    { t: 'p', text: "He did not look at it. For half a second neither of them said anything, and the blue light went out by itself." },
    { t: 'p', text: "“Good answer,” she said. She shut her eyes again, and pressed his hand down harder. “Don’t stop. Don’t change *anything.* Whatever you’re doing right now, you live there.”" },
    { t: 'p', text: "He lived there. He kept the same circle at the same pace. She began to move against it, a little at first and then not a little, with her heel dug into the quilt. Her other hand came up and took hold of the back of his neck, hard. The commentary gave out a word at a time. “That’s… the rookie’s… oh my *gosh*—” She did not finish it. Her whole body pulled tight under his hand and held there, shaking, with her face turned into his arm and her teeth in it. The sound she made was small and astonished. Her thighs shut on his wrist and kept it." },
    { t: 'p', text: "He stayed where he was. After a while she let his neck go, and then his wrist. She lay with her arm across her eyes and breathed." },
    { t: 'p', text: "“Okay,” she said, from under the arm. “Okay. Wow. Thank you.”" },
    { t: 'p', text: "“You thank everything.”" },
    { t: 'p', text: "“I thanked a *ball* tonight. You’re way above the ball.”" },
    { t: 'p', text: "She took the arm off her eyes and was quiet for a second, which she was bad at. “That was a lot of me,” she said. “Is that okay? That was, like, all of me at once.”" },
    { t: 'p', text: "“It was the right amount.”" },
    { t: 'p', text: "She looked at him a moment longer, as if she were checking the call, and then she let it stand." },
    { t: 'p', text: "She found the Gatorades with her foot, over the rail, on the second try, and they drank one between them. She ate nine saltines. Then she put her head on his arm and lay looking up at the ceiling tile, and her finger moved against his ribs. She was counting something." },
    { t: 'p', text: "“That’s, like, fourteen-one.”" },
    { t: 'p', text: "“It isn’t a series.”" },
    { t: 'p', text: "“Everything’s a series, rookie.”" },
    { t: 'p', text: "“How’d you get fourteen?”" },
    { t: 'p', text: "“I had eight. Then snacks, then two games, then I served first up here, and I’m giving myself two for the speech.” She yawned. “You got the one for ‘mine.’ You did finally say ‘mine.’ I heard it.”" },
    { t: 'p', text: "He lay under the lamp with her hair in his mouth and did not want to be anywhere else." },
    { t: 'p', text: "He stayed. Nobody knocked. Sometime after one she turned over and put her back against his chest, and pulled his arm round her and held it there by the watch. She slept like that, in a clean T-shirt, with one foot outside the blanket. He reached over her and got the lamp this time." },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 7", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 2 } } }
    ], else: [
      { t: 'if', cond: "(s['kelsey.bond'] || 0) < 8", then: [
        { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
      ] }
    ] }
  ],
  next: 'dawn_decision'
});
