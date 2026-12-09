// S4E07 east — "East" — TIER-1 (Group A). The crisis night, part one. Sat Apr 10, 7:12 – 11:25 PM.
// The Accord: Tenth, the bypass, State Road 46 east into Brown County, Nashville, and back; then the Steak 'n Shake on College Mall Road
// (nobody says "24 hours" or "all night"). "Where." / "East." Eleven silent miles; windows up, no radio, Kelsey's CD in the player,
// untouched. Pearls off at the county line, held in her fist. ~7:40: "What time is it." ... "You had a dinner. With her mother. It was
// in pen." / "Turn around." c10 s4e7c10_turn (no | started | name; road 3 = his "Caroline", s4e7CarolineCount 1): he does NOT turn
// around on any road. "I knew that this morning. Yesterday morning. I knew it at breakfast." (No "I'm sorry": plant #6.) A turnout
// (room's addition, to carry the clock from 7:40 to 8:10). 8:10, the edge of Nashville: Reid's *feel better care*, read aloud; her
// answer read aloud: *Asleep soon. Go back in.* "He is very good at going back in." Wes's read, unsaid; one line on the word *bent*.
// The Persimmon House sign: ONE sentence. 9:05 the booth: "A milkshake. Any." (undrunk; one quarter turn); he cannot finish a
// steakburger; "Talk, please. About anything. Not about me." STEVENS, filed aloud (34 years; Ford; the last who served in the war; a
// second seat in two years; NO successor named); the bow tie. 9:40 m10 s4e7m10_nine (text | call | none); nothing comes back. "Was it
// a good formal?" / "Good." 11:20 m9 s4e7m9_where (read | mine | sit): "Yours." NEVER here: why; "sister"; any Halloran but Reid by
// text; a touch; "Not yet."; the lie's content; what she bent; "Wes" from her (she uses no name at all tonight).
// Flags: crisisNight, s4e7Turn, s4e7CarolineCount 0|1, s4e7Nine, s4e7Where.
PART('east', {
  title: "East",
  location: "The Accord · Tenth Street; the bypass; State Road 46",
  time: 'Sat Apr 10, 2010 · 7:12 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "At the end of Jordan he stopped at the sign and waited." },
    { t: 'p', text: "“Where,” he said." },
    { t: 'p', text: "“East.”" },
    { t: 'set', fx: { flag: { crisisNight: true, s4e7CarolineCount: 0 } } },
    { t: 'p', text: "It was all she said for eleven miles." },
    { t: 'p', text: "He took Tenth to the bypass and the bypass down to 46, because 46 was the road east. There was no other reason. It went out past the mall and the last of the car lots and a church with a sign about Sunday, and then the town let go of it and it was two lanes, climbing. The sun was behind them and low. It came through the back glass and lit the dust on the dashboard, and the hills ahead were gold along the tops and already blue underneath." },
    { t: 'p', text: "The windows were up. The radio was off; the disc was still in the slot with its edge showing, and he did not touch it. There was the engine, and the tires, and the small tick the Accord had always made above forty. He drove with both hands. He kept it at five under. A pickup came up behind him out of nowhere and sat on his bumper through two curves and then went round him on a straight, and he let it." },
    { t: 'p', text: "She sat very straight, with her hands in her lap, one on top of the other. She did not look at him, and she did not look out the side at the redbud coming out along the fence lines. She looked at the road. She watched it the way a person watches a clock in a waiting room." },
    { t: 'p', text: "At the county line there was a green sign, and as they passed it she lifted both hands to the back of her neck and undid the pearls. It took her a moment; her fingers were not quick. She brought the string round in front of her and looked at it, and then she closed her right hand over it and put the hand back in her lap. He could see one pearl between her first two knuckles. She held them like that, in her fist, for the rest of the drive." },
    { t: 'p', text: "He did not turn the heat on, because she had not asked, and then he did, low, because her arms were bare." },
    { t: 'p', text: "They went by the turnoff for the lake. The light was going from gold to a kind of pink. He had the visor down and had forgotten it." },
    { t: 'p', text: "“What time is it,” she said." },
    { t: 'p', text: "It was the first thing in eleven miles and he nearly put the car on the shoulder. He looked at the dash." },
    { t: 'p', text: "“Twenty to eight.”" },
    { t: 'p', text: "She did not say anything. The road went down through a cut and up again. He counted a mailbox, a second mailbox, a barn with a quilt square painted on it. She was so still that he looked over, once, and she had not moved, except that her eyes were no longer on the road. They were on the clock." },
    { t: 'p', text: "“You had a dinner,” she said." },
    { t: 'p', text: "Her voice had something in it now. It was not the desk. It was low and careful, a person reading out the number on a thing she had just found broken." },
    { t: 'p', text: "“With her mother. It was in pen.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Turn around.”" },
    { t: 'choice', id: 's4e7c10_turn', style: 'dialogue', prompt: "*Twenty to eight. The square is eleven miles behind him.*", options: [
      { tag: 'Refuse', text: "“No.”",
        fx: { flag: { s4e7Turn: 'no' }, log: "Sat Apr 10, about 7:40 PM, on 46. She remembered the dinner and told me to turn around. I said no." },
        blocks: [
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Turn the car around. You can be there by—”" },
          { t: 'p', text: "“No,” he said again. He did not raise it. He found that he did not have to. It was the easiest thing he had said all day." },
          { t: 'p', text: "She turned her head and looked at him then, for the first time since the kitchen step. He kept his eyes on the road. He could feel it on the side of his face. Then she faced front again." }
        ] },
      { tag: 'Fact', text: "“It’s already started.”",
        fx: { flag: { s4e7Turn: 'started' }, log: "Sat Apr 10, about 7:40 PM, on 46. She remembered the dinner and told me to turn around. I said it had already started." },
        blocks: [
          { t: 'p', text: "“It’s already started,” he said. “They sat down at seven. I texted her. She knows.”" },
          { t: 'p', text: "“Then you can arrive in the middle of it. People do. Turn around.”" },
          { t: 'p', text: "“I’m not going to walk in there at half past eight and leave you in a parking lot.” He heard that it had an edge on it and left the edge there. “I’m not doing that. So it’s started.”" },
          { t: 'p', text: "She turned her head and looked at him then, for the first time since the kitchen step. He kept his eyes on the road. Then she faced front again." }
        ] },
      { tag: 'Her name', text: "“Where am I driving, Caroline?”",
        fx: { flag: { s4e7Turn: 'name', s4e7CarolineCount: 1 }, log: "Sat Apr 10, about 7:40 PM, on 46. She remembered the dinner and told me to turn around. I asked her where I was driving, and used her name." },
        blocks: [
          { t: 'p', text: "“Where am I driving, Caroline?”" },
          { t: 'p', text: "It stopped her. He did not use it often; he could have counted the times that spring on one hand, and each of them had cost something. He had not planned to spend one here. It had been the only word he had that was heavier than *turn around.*" },
          { t: 'p', text: "“That is not an answer,” she said, after a moment, with nothing behind it." },
          { t: 'p', text: "“It’s the only question I’ve got. You said east. I’m going east. When you tell me a place, I’ll go there. I’m not going back to the square.”" },
          { t: 'p', text: "She turned her head and looked at him then, for the first time since the kitchen step. He kept his eyes on the road. Then she faced front again." }
        ] }
    ] },
    { t: 'p', text: "She closed her eyes." },
    { t: 'p', text: "She did not argue it. She did not tell him he was a fool, which he had half expected and would almost have liked. She sat with her eyes shut and the pearls in her fist and her head not quite touching the headrest. They went on like that through a long S of road with the woods close on both sides. He thought, twice, that she was about to say something, and both times it was only a breath." },
    { t: 'p', text: "When she did speak it was to the windshield, with her eyes still closed." },
    { t: 'p', text: "“I knew that this morning,” she said. “Yesterday morning. I knew it at breakfast.”" },
    { t: 'p', text: "That was all. She did not say what followed from it. She laid the fact down on the dashboard between them, the way she would lay down a clipping, and she left it there. He did not pick it up. He did not know what a person was supposed to say. *It’s fine* was not true, and he would not say it to her. Anything else he could think of started with a question." },
    { t: 'p', text: "A mile on, she said, “Stop the car, please.”" },
    { t: 'p', text: "There was a gravel turnout on the right, at the top of a rise, with a guardrail and a view down over a valley going dark. He pulled in. She had the belt off before he had the brake set. She got out, and shut the door, and walked to the rail in her heels, and stood there with her back to him and her arms crossed over the black dress, holding her own elbows." },
    { t: 'p', text: "He stayed behind the wheel. She had not asked him to get out. He turned the engine off so she would not have it running at her back, and then he sat with the window down an inch and looked at the same valley through the glass. There was a pond down there, catching the last of the sky, and one yard light, and a dog somewhere. The air that came in was cool and smelled of cut cedar. She did not move. Her shoulders did not shake. She only stood, very upright, with the wind moving the hem of the dress a little. He looked at her and then at the yard light, and back, so as not to look at her the whole time." },
    { t: 'p', text: "It was a quarter of an hour. Two cars went by. Then she came back across the gravel, and got in, and put on the belt, and he started the car without either of them having said a word. Her arms were cold; he could see the gooseflesh. He turned the heat up one notch and pulled out." },
    { t: 'card', kind: 'location', text: "The edge of Nashville · 8:10 PM" },
    { t: 'p', text: "The first houses were coming up, and a sign for fudge, when the BlackBerry went in her lap. It lit her face from underneath. She turned it over and read it, and her thumb stayed where it was on the side of the thing." },
    { t: 'p', text: "He would not have asked. She told him anyway. She seemed to have decided that keeping it back would be a second thing, and one was enough." },
    { t: 'p', text: "“It is Reid,” she said. “It says, ‘Feel better, Care.’” She read it without inflection, as you would read a label. “Mr. Calloway has told him I was unwell. That is kind of Mr. Calloway.”" },
    { t: 'p', text: "She typed. It did not take long. She used both thumbs, and she did not stop to think, and when she had it she read that out as well, flat, in the instant that she sent it." },
    { t: 'p', text: "“‘Asleep soon. Go back in.’”" },
    { t: 'p', text: "The little light on the phone blinked and went steady. She put it face down on her knee, on top of the hand with the pearls in it." },
    { t: 'p', text: "“He will go back in,” she said. “He is very good at going back in.”" },
    { t: 'p', text: "He drove past the fudge sign. He had just watched her tell her boyfriend something that was not so, from his passenger seat, seventeen miles from the bed she had told him she was nearly in; and she had read it to him aloud, so that there would be no part of it he had only guessed. He did not think less of her. He looked for that in himself and it was not there. What he thought of was one o’clock on Thursday morning, at the bottom of a hill, and a word of his that she had handed back to him with her own name on it. *Bent.* He left it there. It was not a night to pick anything up." },
    { t: 'p', text: "Nashville on a Saturday evening was shut: the leather shop, the candle shop, the place with the wooden bears. He turned around in the lot of a store that sold wind chimes, under a hundred of them, hanging still. On the way back out to the highway they passed the bottom of a lane with a painted board on a post, PERSIMMON HOUSE, and an arrow, and he saw it, and kept his hands where they were." },
    { t: 'p', text: "West, then. He had the headlights on by Belmont, where there was a gas pump and a porch and nothing else. After that it was full dark, in the hills, and his were the only lights for miles. They picked up the reflectors on the curves and once a deer standing in a ditch, perfectly still, that neither of them mentioned. She had her eyes open again. He did not ask where. There was only one direction left." },
    { t: 'card', kind: 'location', text: "Steak ’n Shake · College Mall Road · 9:05 PM" },
    { t: 'p', text: "It was the first lit thing on the east side of town, and he turned in without asking, because she was cold and he had to put something in front of her. It was black-and-white tile and chrome and red stools, and a boy at the grill in a paper hat. It was bright as an operating room. There was a family in one booth with a baby asleep in a carrier on the table, and two IU kids in pajama pants, and nobody else. He took her to the back, to the booth by the window that looked on the parking lot. She slid in on the far side and sat with her bare arms on the cold tabletop until she noticed, and put them in her lap." },
    { t: 'p', text: "The waitress had the paper hat too, pinned to a great deal of hair. “What can I get you folks.”" },
    { t: 'p', text: "“A milkshake,” Caroline said. “Any.”" },
    { t: 'p', text: "“Any? We’ve got about nine, honey.”" },
    { t: 'p', text: "“Vanilla,” Wes said. “And a steakburger. And two waters. Thanks.”" },
    { t: 'p', text: "The waitress looked at the black dress, and at his tie pulled down, and at the two of them not looking at each other, and wrote it on her pad. She did not say a word. She had worked a Saturday night before." },
    { t: 'p', text: "The milkshake came in a tall glass with the steel cup beside it. Caroline said, “Thank you,” to the waitress, and did not touch it. It stood on the table between them and began to sweat. His steakburger came. He had not eaten since Pam Arnett’s pie, on a lawn, six hours ago, and he took two bites and found that it would not go down. He put it back on the plate and moved the plate an inch away from him. So that was back, too. It had come back for a lake and a lawn, and gone again." },
    { t: 'p', text: "The baby woke in its carrier, looked at the ceiling, and went back to sleep." },
    { t: 'p', text: "At some point she had opened her hand. The pearls lay on the table in a small heap by the napkin holder, and her hand lay beside them, palm down, on the cold laminate, perhaps eight inches from his own. He looked at it. The knuckles were still white from two hours of holding on. He did not take it. It had not been put there for that; it had been put there because a hand has to be somewhere. He kept his round the water glass. After a while she noticed where hers was, and took it back into her lap." },
    { t: 'p', text: "“Talk, please,” she said." },
    { t: 'p', text: "He looked up." },
    { t: 'p', text: "“About anything.” She was looking at the glass. “Not about me.”" },
    { t: 'p', text: "He had one thing. He had been carrying it for a day and a half with nowhere to put it down, and he was nearly ashamed of how fast it came to hand." },
    { t: 'p', text: "“Stevens is retiring,” he said." },
    { t: 'p', text: "She did not look up. But something in her face listened." },
    { t: 'p', text: "“He sent the letter over to the White House yesterday morning. Ten thirty. It’s effective at the end of the term, so they’ve got him till summer.” He turned his water glass by the base. “Thirty-four years. Ford put him on. *Ford.* He’s outlasted the guy who appointed him, and the five presidents after that, and I think most of the building. And he’s the last one. The last one on the Court who was in the war. When he goes there’s nobody up there who was.”" },
    { t: 'p', text: "He went on. He was good at this, and he knew it, and tonight he did it the way you would read to somebody who was running a fever: evenly, not too fast, with all the parts in order, and without stopping to see whether she was following. He gave her the count, how the nine of them had been splitting, and what it meant that it was this seat and not another one. He told her that a president who gets one seat is lucky and this one was getting his second in two years, and how long these things had taken the last few times. He did not say who. He did not have a name, and he would not have guessed at one in front of her, even tonight." },
    { t: 'p', text: "He talked for ten minutes. The ice settled in his water. Out in the lot a car came in and its lights went across her face and off again." },
    { t: 'p', text: "“He wears a bow tie,” she said." },
    { t: 'p', text: "It was thin. It was about a third of her voice. But it was hers, the first thing in her own register since a telephone had rung on Kirkwood." },
    { t: 'p', text: "“Every day. The desk has always thought well of a man who ties his own.”" },
    { t: 'p', text: "There was a little color in her face. It was not much; it was in the lips first. She put out one finger and turned the milkshake glass a quarter of the way round on its wet ring, and took the finger back." },
    { t: 'p', text: "“It would’ve been a great item,” he said." },
    { t: 'p', text: "“It was a great item. It came in at ten thirty on a Friday with the desk shut.” She almost had the cadence. “The desk has no one to blame for that but the desk.”" },
    { t: 'p', text: "He let that go by. He started in on the confirmation calendar, which was duller, and which he suspected she liked better." },
    { t: 'card', kind: 'time', text: "9:40 PM" },
    { t: 'p', text: "The pie would be on the table at Malibu Grill by now, or the check. He could not see it. When he tried to, he got the window from the outside, at a distance, with the sun on it. His phone was on the seat beside his leg, where he had put it so that it would not be on the table. Nothing had come since two letters at a stop sign." },
    { t: 'choice', id: 's4e7m10_nine', style: 'action', prompt: "*Nothing since two letters.*", options: [
      { tag: 'Text her', text: "Text Kelsey: “Still with her. I’m sorry. Tomorrow I’ll tell you all of it.”",
        fx: { flag: { s4e7Nine: 'text' }, log: "Sat Apr 10, 9:40 PM. I texted Kelsey: still with her, I'm sorry, tomorrow I'll tell you all of it. Nothing came back." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'wes', text: "Still with her. I'm sorry. Tomorrow I'll tell you all of it.", time: 'Sat 9:40 PM' }
          ] },
          { t: 'p', text: "He did it under the edge of the table, with one thumb. It went. He watched the screen until it dimmed, and then until it went dark, and then he turned it over. Nothing came back. Across from him Caroline was looking at the parking lot, carefully, so as to have seen none of it." }
        ] },
      { tag: 'Call her', text: "Step outside and call her.",
        fx: { flag: { s4e7Nine: 'call' }, log: "Sat Apr 10, 9:40 PM. I stepped outside and called Kelsey. Voicemail. I left a message. Nothing came back." },
        blocks: [
          { t: 'p', text: "“I’ll be one minute,” he said, and Caroline nodded at the glass." },
          { t: 'p', text: "He stood outside by the newspaper boxes with the moths going at the sign. It rang four times, and then it was her, recorded, at the top of her voice. “*Hi!* It’s Kelsey! I can’t find my phone, *obviously,* so leave it, and I’ll call you back! Thank you! Bye!”" },
          { t: 'p', text: "He stood through the beep. “Hey. It’s me. I’m still with her. I’m—I’m sorry, Kels. I’m going to tell you all of it tomorrow, every bit. I—okay. Bye.” He had not known how to end it, and he had ended it like a man leaving a message for a dentist. He went back in. Nothing came back, then or later. Caroline did not ask who he had called. She had moved his plate to the end of the table, out of his way." }
        ] },
      { tag: 'Leave it', text: "Leave the phone face down.",
        fx: { flag: { s4e7Nine: 'none' }, log: "Sat Apr 10, 9:40 PM. I left the phone face down. Nothing came." },
        blocks: [
          { t: 'p', text: "He left it where it was. There was nothing he could put in a text that was not already in the first one, and nothing he could say to a voicemail at a table with her mother. Tomorrow he would say all of it, in person, in order. He turned the phone face down on the seat so that he would stop looking at it, and it lay there against his leg, and it did not buzz once." }
        ] }
    ] },
    { t: 'p', text: "The family with the baby left. The two in pajama pants left. A table of four came in from a movie and were loud about it and then were not. The waitress took his plate and looked at it and at him, and did not ask, and brought more water. The milkshake had gone flat on top and stood in a clear pool that had spread as far as the napkin holder." },
    { t: 'p', text: "He had run out of Supreme Court some time ago. He was partway into how a double play was scored when she spoke across it. She did not raise her eyes." },
    { t: 'p', text: "“Was it a good formal?”" },
    { t: 'p', text: "He stopped. It was the first question she had asked him since the kitchen step that was not the time." },
    { t: 'p', text: "He could have made it smaller. He thought about that for about as long as it took to see her waiting, with her eyes on the glass, for whatever was true." },
    { t: 'p', text: "“It was the best night I’ve had with her,” he said." },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "She said it at once, and she said it plainly, and he believed it. Her finger went out to the glass again. It turned a quarter of the way round, in the wet, and stopped, and she looked at where it had stopped." },
    { t: 'p', text: "Neither of them said anything for a while after that. It was not like the car. There was one fry on the table by the napkin holder, left from a plate that was no longer there. He ate it, and it was cold." },
    { t: 'card', kind: 'time', text: "11:20 PM" },
    { t: 'p', text: "The boy in the paper hat had started on the grill with a scraper. The waitress had laid the check face down at the edge of the table an hour ago and had been kind enough not to look at it since. Caroline had not asked to go anywhere. He did not think she was going to. She had asked for east, and for the car to stop, and for him to talk, and it seemed to him that she had no more asking left for the night." },
    { t: 'choice', id: 's4e7m9_where', style: 'dialogue', prompt: "*The check is face down. She has not asked to go anywhere.*", options: [
      { tag: 'Her door', text: "“Read?”",
        fx: { flag: { s4e7Where: 'read' }, log: "Sat Apr 10, 11:20 PM. I asked if she wanted Read. She said: yours." },
        blocks: [
          { t: 'p', text: "“Read?” he said." },
          { t: 'p', text: "She shook her head, once. Read had a roommate in it who would look up from a textbook and see everything, and a hall, and a hundred doors." },
          { t: 'p', text: "“Yours,” she said." }
        ] },
      { tag: 'His', text: "“Mine?”",
        fx: { flag: { s4e7Where: 'mine' }, log: "Sat Apr 10, 11:20 PM. I asked if she wanted to come to mine. She said: yours." },
        blocks: [
          { t: 'p', text: "“Mine?” he said. “Isaiah’s home till tomorrow. It’s just a room.”" },
          { t: 'p', text: "She looked at him for the second time that night." },
          { t: 'p', text: "“Yours,” she said." }
        ] },
      { tag: 'Stay', text: "“We can sit here till they throw us out.”",
        fx: { flag: { s4e7Where: 'sit' }, log: "Sat Apr 10, 11:20 PM. I said we could sit there till they threw us out. She said: yours." },
        blocks: [
          { t: 'p', text: "“We can sit here till they throw us out,” he said. “I’ve got nowhere to be.”" },
          { t: 'p', text: "It was true, by then. She looked at the boy with the scraper, and at the lights, which had not got any dimmer in two hours." },
          { t: 'p', text: "“No,” she said. And then, lower: “Yours.”" }
        ] }
    ] },
    { t: 'p', text: "He paid at the register. She stood by the door with her arms crossed, in the black dress, under the lights, and the two girls behind the counter looked at her and then at each other. He held the door. She went through it without the pearls on. She had picked them up off the table and closed her hand on them again." },
    { t: 'p', text: "In the car she put on the belt. He turned the key with his thumb already over the stereo, and it stayed dark. He took them out of the lot and west on Third toward campus, with the heat on." }
  ],
  next: 'eleven_fifty_two'
});
