// S6E05 an_hour — "An Hour" — TIER-1 ★ (Piper; S6E05-8, S6E05-18: the hour is a TRADE). Group B. sc 16, target 2,000.
// Fri Oct 1, 2010, 11:25 PM – Sat Oct 2, 12:31 AM. Her car (NO make), parked on Eighth Street. Engine off, dome light off.
// She asks about the last two relationships, NOT who; no names from either of them (Dani, Kelsey and Caroline are never named in dialogue).
// Knowledge: Piper WATCHED the Third Street scene (Sun Apr 11; her own S4E08 line: far curb, a gas-station slushie, "you didn't say one word"),
//   so she places the second one herself. She met Dani at the cooler an hour ago (sc 14). Dani's job is NOT stated here (the sheet's "she edits
//   sports" is not on any page; Dani runs the Briscoe desk): Wes says only "You met her tonight. At the cooler."
// c13 s6e05c13_second (nothing | right | both) -> s6CarTalk. piper.closer +1 (guarded < 20).
// ONE interior line about what he left out (the only one). She never suspects anything is happening: she takes "can't be with" to mean never has been.
// The trade (REV-8): her one true new thing: she has never been left, because she has never stayed in anything long enough for it to have an end;
//   this is the longest thing she has had. (Not the June story again; she alludes to the month and no more.)
// Plant (PIPER'S ENDING REWORKED), as observation: he has never walked her in his front door; "It's the right amount."
// Verbatim: "I'm thinking. I can think with you in the room." Text 12:31 AM: where i am: out. back by morning. / Noted.
// NEVER: a name; Piper suspecting the physical; her answer; Wes promising anything; the second ex characterized as at fault.
PART('an_hour', {
  title: "An Hour",
  location: "Bloomington · Eighth Street, her car",
  time: 'Fri Oct 1, 2010 · 11:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She did not start it. She put the key in and turned it one click, enough to light the dash, and then she turned the dome light off with her knuckle and they sat in what came through the windshield from the streetlight. The clock on the dash said 11:27 in green." },
    { t: 'p', text: "She got herself around in the seat with her back against her door and her knees up, and the Chucks on the upholstery, facing him. It was how she sat in a window. She had a headset posture even with nothing on her head." },
    { t: 'p', text: "“Rule one’s off in this car,” Piper said. “Just the car. A car’s not a roof. Roof keeps it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'if', cond: "f.s6HuhOkay === 'what'", then: [
      { t: 'p', text: "“And I’m not asking about her. I told you on the porch, I’ve got eyes.” She said it without any weight, as she might have given a car number. “I’m asking about the two. No names. Rule two’s fine where it is. I don’t want names, I want the tape.”" }
    ], else: [
      { t: 'p', text: "“And I’m not asking about her. I’ve got eyes.” She said it without any weight, as she might have given a car number. “I’m asking about the two. No names. Rule two’s fine where it is. I don’t want names, I want the tape.”" }
    ] },
    { t: 'p', text: "She interviewed him. It was what she did. She had a production class at eight on Monday mornings where somebody was teaching her to do it properly, and she did not need the class." },
    { t: 'p', text: "“The first one. How long.”" },
    { t: 'p', text: "“Two months. October to the middle of December.”" },
    { t: 'p', text: "“Who called it.”" },
    { t: 'p', text: "“She did. On a loading dock behind a dorm, in a coat, at four in the afternoon. She was kind about it.” He looked at the green clock. “I hadn’t done anything. She said so. She said one name, one time, and I didn’t argue.”" },
    { t: 'p', text: "“Did you know she was right?”" },
    { t: 'p', text: "“Not until she said it. Then I did.”" },
    { t: 'p', text: "“What’d she see?”" },
    { t: 'p', text: "“That I was somewhere else in the same chair. She put it nicer than that.”" },
    { t: 'p', text: "Piper took that in. “And you’re still friends.”" },
    { t: 'p', text: "“You met her tonight. At the cooler.”" },
    { t: 'p', text: "Piper turned her whole head. She did not do that much; as a rule she gave a person her eyes and kept the rest pointed at the track. She looked at him for a full second with all of her face." },
    { t: 'p', text: "“The one who knew my voice,” she said." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Huh.” She faced front again and thought about it. He could see her running it back, the cooler and the thirty seconds. “She was nice to me at that cooler. She didn’t have to be.” It was not an injury. She was filing it. “Okay. So that one ended right. I didn’t know they could.”" },
    { t: 'p', text: "“That one did.”" },
    { t: 'p', text: "“The second one’s Third Street.”" },
    { t: 'p', text: "It was not a question. He had forgotten, for a moment, that she had been there. She had told him so the night they met, on a glider, as a recommendation: a morning in April, the far curb, a gas-station slushie, a girl saying true things to him in front of a street." },
    { t: 'p', text: "“Yeah,” he said. “You saw the end of it.”" },
    { t: 'p', text: "“I saw you stand there and take it. I thought it was the best thing I’d ever seen. I didn’t know what you were taking it *for*.” She picked at the rubber of her shoe. “The second one. What’d you lie about?”" },
    { t: 'choice', id: 's6e05c13_second', style: 'dialogue', prompt: "*“The second one. What’d you lie about?”*", options: [
      { tag: 'Short', text: "“That it was nothing.”",
        fx: { flag: { s6CarTalk: 'nothing' }, log: "Fri Oct 1, Piper's car. She asked what I lied about with the second one. I said: that it was nothing." },
        blocks: [
          { t: 'p', text: "“That it was nothing,” Wes said." },
          { t: 'p', text: "“And she bought it?”" },
          { t: 'p', text: "“No. That’s what made it bad. She never bought it once. I just kept selling.”" },
          { t: 'p', text: "Piper nodded slowly, like a person hearing an engine she had been told was fine." }
        ] },
      { tag: 'The worst of it', text: "“I told her she was wrong when she was right. Loud.”",
        fx: { flag: { s6CarTalk: 'right' }, log: "Fri Oct 1, Piper's car. She asked what I lied about with the second one. I said I told her she was wrong when she was right, and loud." },
        blocks: [
          { t: 'p', text: "“I told her she was wrong when she was right,” Wes said. “Loud.”" },
          { t: 'p', text: "“You didn’t say a word on Third Street.”" },
          { t: 'p', text: "“Not that day. A week later, on some steps, in front of people.”" },
          { t: 'p', text: "“How loud.”" },
          { t: 'p', text: "“Loud enough that I’ve got a rule about it now.”" },
          { t: 'p', text: "She looked at his hands, which were on his knees, open. “Okay,” she said. “I’m not going to ask the rule. I can see you keeping it.”" }
        ] },
      { tag: 'Honest', text: "“To her, and to me. I don’t know which was first.”",
        fx: { flag: { s6CarTalk: 'both' }, log: "Fri Oct 1, Piper's car. She asked what I lied about with the second one. I said to her and to me, and I don't know which was first." },
        blocks: [
          { t: 'p', text: "“To her, and to me,” Wes said. “I don’t know which was first.”" },
          { t: 'p', text: "Piper breathed out through her nose." },
          { t: 'p', text: "“That’s the honest one,” she said. “I hate that it’s the honest one. I wanted you to have a better lie than that. Something with a car in it.”" }
        ] }
    ] },
    { t: 'p', text: "“It got ugly,” he said. “Most of the ugly was mine. She said what she saw, and she was right, and I made that cost her. That’s all of it I get to tell. The rest is hers.”" },
    { t: 'p', text: "“You’re not going to tell me she was crazy.”" },
    { t: 'p', text: "“She wasn’t. She was the only one on that street who had it right.”" },
    { t: 'p', text: "“Good. I’d have gotten out of the car.”" },
    { t: 'p', text: "“It’s your car.”" },
    { t: 'p', text: "“I’d have gotten *you* out of the car.” She did not push on it any further. “Okay. That’s the two.”" },
    { t: 'p', text: "After that her questions were about him, and they came faster." },
    { t: 'p', text: "“Do you lie to me.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“How do you know.”" },
    { t: 'p', text: "“You gave me four rules. I’ve kept four. I made the fifth one so I’d have to keep it, and I kept it half an hour ago, at your bumper.”" },
    { t: 'p', text: "“Did they get this? The two. What I got on the sidewalk.”" },
    { t: 'p', text: "“No. Nobody got it first. You’re the only one who’s had it before.”" },
    { t: 'p', text: "“Why me.”" },
    { t: 'p', text: "“Because it cost both of them something, and I’m the one who ran the bill up. And because you asked me a question on a Ferris wheel and I made a rule. I’ve been carrying it around since like a second wallet.”" },
    { t: 'p', text: "Her mouth moved at one corner and stopped. “Are you waiting for something.”" },
    { t: 'p', text: "“I don’t know what I’m doing. I know what’s true. That’s as far as I’ve got.”" },
    { t: 'p', text: "“Does it get better?”" },
    { t: 'p', text: "“It hasn’t.”" },
    { t: 'p', text: "“How long’s it been not getting better.”" },
    { t: 'p', text: "He counted. “A year. A little over.”" },
    { t: 'p', text: "“A year.” She let her head go back against the window. “On a thing with no date on it. Lambda. That’s not a crush. That’s a lease.”" },
    { t: 'p', text: "He laughed, once, because it was true and because she had meant him to. It was the first time either of them had laughed since the porch." },
    { t: 'p', text: "She nodded at each one as it came, the same small nod, like somebody taking lap times off a board. He had said *can’t*, and she had taken the word at its full size." },
    { t: 'p', text: "Every word he had said in that car was so, and he knew exactly what he had left out of it, and that she would have asked if she had known there was anything to ask." },
    { t: 'p', text: "The clock said 11:58. Up the block, the porch where four people had been arguing about a movie had gone dark. Eighth Street had the sound a street gets late on a Friday in a college town, which is every sound from two blocks off and none of its own. Somebody came down it on a bicycle with no light and did not look in." },
    { t: 'p', text: "“Okay,” Piper said. “You gave me two and change. Booth pays.” She put her chin on her knees. “I’ve never been dumped. Don’t say anything, it’s not a record. It’s a tell. I’ve never been in anything long enough for it to have an end. I get to about the halfway flag and I pit, and I don’t come back out, and I call that driving.” She was not looking at him. “You’re the longest thing I’ve had. April. I counted it on your porch tonight with a chip in my hand, and then I asked a guy a question twice on a public street. I don’t do that. So that’s mine. Put it on the table next to yours.”" },
    { t: 'p', text: "“Where’s halfway,” he said." },
    { t: 'p', text: "“Six weeks. It’s always six weeks. There was a guy junior year with a truck he’d rebuilt himself. I got out at six weeks to the day, and he thought it was about the truck.” She shook her head. “It was a great truck.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“And I know why. Everybody knows why, it’s got a month on it. I’m not paying anybody to tell me.”" },
    { t: 'p', text: "He did not tell her it was all right. She had not asked whether it was. He put it on the table next to his, and they both looked through the windshield at it for a while." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "“I heard what they’re calling you,” she said, later. “Monday. The booth hears everything; it’s a building full of people with headphones half on. For the record, I thought it was a dumb name before tonight.” She scratched the scar in her eyebrow with her thumbnail. “Now I think it’s a dumb name that’s about something.”" },
    { t: 'p', text: "He did not say the name. He had never said it aloud, and he was not going to begin in her car." },
    { t: 'p', text: "“Here’s a thing I noticed,” Piper said. “You’ve never once walked me in your front door. Back stair, alley, by the trash cans. I always figured that was manners.” She looked over. “It’s the right amount, by the way. Don’t fix it.”" },
    { t: 'p', text: "“I wasn’t going to fix it.”" },
    { t: 'p', text: "“Good. I’d know.”" },
    { t: 'p', text: "Then there was nothing for a while. She put her feet down. She looked at the wheel, and at her own hands on it, at ten and two with the car not running. He looked at the Hamilton, which he had wound at ten on the porch steps, and which said twenty past twelve. The glass had begun to fog at the corners. Piper put one finger on her side window and drew an oval in the fog, long on the straights and tight at the ends, and set a dot on it just past the fourth turn, and did not say what the dot was. Neither of them was uncomfortable. He noticed that and did not know what to do with it." },
    { t: 'p', text: "She turned the key the rest of the way. The engine caught, and the radio came up on the student station, low, some boy’s overnight shift, and she reached over without looking and turned it down to nothing." },
    { t: 'p', text: "“I’m not answering tonight,” Piper said." },
    { t: 'p', text: "“I didn’t ask you to.”" },
    { t: 'p', text: "“I know. That’s why you’re coming home with me.” She checked the mirror and put it in gear. “I’m thinking. I can think with you in the room.”" },
    { t: 'p', text: "She pulled out from under the streetlight. The old ticket went on riding under the wiper. At the stop sign on Eighth, from the passenger seat, he opened the phone and sent what he had got into the habit of sending." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "where i am: out. back by morning.", time: 'Sat 12:31 AM' },
      { from: 'CORRECTIONS DESK', text: "Noted.", time: 'Sat 12:33 AM' }
    ] },
    { t: 'p', text: "Piper did not look at the phone. She drove with both hands, well under the limit, like a girl with a passenger she had decided to deliver." }
  ],
  next: 'night_twelve'
});
