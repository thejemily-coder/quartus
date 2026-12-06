// S3E05 friday_road — TIER-1. Part one is call #26 (1:10 PM), so every line of Caroline here is desk voice. Part two is the drive.
// Plant #11 is SOUND ONLY: a door, warmth, "Next.", a counter, paper, "One, please. Yes, the book of them." The post office is never named.
// e5m10_range (fridayFiled road|plain), spoken inside the call. He names no place and no person; she asks nothing about Kelsey.
// "Drive the way the card says." / "Then see that it is driven that way." First use of "correspondent", unexplained. Card 4:05. calls.count +1 -> 26.
// e5c10_court (daniFightTold told|kept): kelsey.trust +1 on told (clamp 20; E5 stop 13); the f.indict === 'argued' line from Group C.
// The car is BREE'S CIVIC, borrowed: Kelsey has no car on the page, and the car Wes jumped on Jan 28 was Bree's. Kelsey does not
// mention the jump here (that is tonight). The haircut is LINDSAY ARNETT'S (E4, lindsayTrim 'yes'); Kelsey watched it happen.
// Weather: rain with ice in it, sleet, snow by dark. No amounts, no hours. SR 46 and Van Buren Street are real; the inn and innkeeper are not.
PART('friday_road', {
  title: "Out of Range",
  location: "Ballantine to Briscoe, on foot · the Teter front circle · State Road 46, east",
  time: 'Fri Feb 5, 2010 · 1:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was sleeting. The ice ticked on the hood of his coat, and the crosswalk was going gray. He had come down the Ballantine steps at five past one with a duffel to pack and nothing else left in the day but waiting, and he was at the crosswalk on Fee Lane when the phone went in his pocket." },
    { t: 'p', text: "It was ten past one in the afternoon. That was not its hour. He had it out before the second ring, and stood under the bare tree by the bus shelter to answer it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '1:10 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock. The desk is calling at an irregular hour.”" },
    { t: 'p', text: "She was outdoors. He had never heard her outdoors on this line except once, at a fountain. There was wind in the mouthpiece, and tires going by on wet pavement, and she was walking; her breath was a little short, and came between the clauses." },
    { t: 'p', text: "“Where is the desk?”" },
    { t: 'p', text: "“On foot. On an errand. The Saab does not go out in this.”" },
    { t: 'p', text: "He knew why. It was the fifth rule on a card he carried in his coat, in her capitals: *DO NOT SHUT OFF.* A car that was not to be shut off was not started to go six blocks." },
    { t: 'p', text: "“Is it far?”" },
    { t: 'p', text: "“It is far enough that the desk has an opinion of its shoes.” A bus went by her, close; he heard it throw water. “It will not be reporting the opinion. One moment, Kincaid.”" },
    { t: 'p', text: "A door. It was a heavy one, with a bar. The wind stopped as though it had been switched off, and there was warm air on the line, and a floor that echoed. A man’s voice said, “*Next.*”" },
    { t: 'p', text: "Her voice went away from the phone. It was the other one, the one for counters. “One, please. Yes, the book of them.”" },
    { t: 'p', text: "Paper. A drawer. Coins put down on something hard, and counted back. Then the door again, and the weather, and her breath." },
    { t: 'p', text: "“The desk regrets the interval.”" },
    { t: 'p', text: "“Does the desk want a year? While it walks.”" },
    { t: 'p', text: "“The desk wants a hat. It will take a year tomorrow.”" },
    { t: 'p', text: "She did not say what the errand was. He waited a moment to see whether she would. He did not ask; the desk had never had to account to him for a door." },
    { t: 'p', text: "“The desk has called early because its evening is committed,” she said. “There is a chapter study hall from seven until it is permitted to stop. Forty girls and one pencil sharpener.” A crosswalk signal was chirping somewhere near her. “Is the source’s?”" },
    { t: 'choice', id: 'e5m10_range', style: 'dialogue', prompt: "*Is the source’s evening committed. It is a fair question, and it has a true answer.*", options: [
      { tag: 'Desk', text: "“The source will be on a road tonight. Out of range.”",
        fx: { flag: { fridayFiled: 'road' } },
        blocks: [
          { t: 'p', text: "“The source will be on a road tonight. Out of range.”" },
          { t: 'p', text: "“A road.”" },
          { t: 'p', text: "“Forty-six. East.”" },
          { t: 'p', text: "The signal chirped twice more on her side, and stopped." },
          { t: 'p', text: "“Then the desk has called early to good purpose.”" }
        ] },
      { tag: 'Plain', text: "“I won’t be reachable tonight.”",
        fx: { flag: { fridayFiled: 'plain' } },
        blocks: [
          { t: 'p', text: "“I won’t be reachable tonight.”" },
          { t: 'p', text: "He had said *I.* He heard it go out over the wire with nothing round it. It was half a second before she answered." },
          { t: 'p', text: "“The desk will not attempt to reach.”" },
          { t: 'p', text: "Then she put the register back on, for both of them, as a person hands back a hat that has been dropped." },
          { t: 'p', text: "“It has called early to good purpose.”" }
        ] }
    ] },
    { t: 'p', text: "He did not say where the road went, or who would be on it with him. She did not ask. The ice ticked on his hood. A girl went by with a tray from the Union held over her head." },
    { t: 'p', text: "“It is going to snow, Kincaid.” She had stopped walking. He could tell, because her breath had evened out. “**Drive the way the card says.**”" },
    { t: 'p', text: "That was the fourth rule. It was the limit, and not a mile over, and there was a witness to it on file." },
    { t: 'p', text: "“I’m not driving.”" },
    { t: 'p', text: "It was a very small pause. It was hardly a pause at all." },
    { t: 'p', text: "“**Then see that it is driven that way.**”" },
    { t: 'p', text: "“I will.”" },
    { t: 'p', text: "“Entered.”" },
    { t: 'p', text: "“Good night, Whitlock,” he said. It was a quarter past one, with the lights on in the Union and a bus idling at the curb." },
    { t: 'p', text: "“Good afternoon, Kincaid. The desk will hear from its correspondent when he is back in range.”" },
    { t: 'p', text: "The clasp clicked." },
    { t: 'beat', text: "*4:05*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He stood under the tree with the phone in his hand. *Correspondent.* On Tuesday he had been the source, and on Wednesday, and for a month before that. He did not know when it had changed. He turned it over once, as he might have a coin somebody had handed him in the wrong currency, and put it in his pocket with the phone." },
    { t: 'p', text: "Then he crossed Fee Lane, and went up to pack." },

    { t: 'card', kind: 'time', text: "4:00 PM · THE FRONT CIRCLE" },
    { t: 'p', text: "He was in the circle at four. He had been in the lobby since a quarter to, behind a pillar, where she could not see him standing." },
    { t: 'p', text: "The car that came round was Bree Novak’s Civic. He had last seen it with the hood up. It started now; he could hear that it did, and it had a new sticker on the windshield from a battery place on Walnut. Kelsey was behind the wheel in the yellow scarf with the seat run all the way back for her legs. She leaned across and shoved the door open from inside." },
    { t: 'p', text: "“It’s four! He’s on time! Get in, the heat only works on *loud.*”" },
    { t: 'p', text: "He got in. The heater was roaring. There was a duffel on the back seat, sky blue, and a brown grocery sack beside it with the top rolled down, and the sack had its own seat belt on." },
    { t: 'p', text: "“Bree loaned it. There was a negotiation. I have to do her whiteboard for a month and I can’t eat anything in here that has a crumb.” She patted the dashboard." },
    { t: 'p', text: "There was a jewel case in the tray between the seats. It had a strip of masking tape across the front, lettered in purple marker." },
    { t: 'p', text: "*DO NOT READ INTO THIS.*" },
    { t: 'p', text: "“I made a CD,” she said, not looking at it. “It’s just songs. There’s no order. Don’t look at the order.”" },
    { t: 'p', text: "The first one was fast, and she drove out of the circle to it. The second was “Hey, Soul Sister.” It was also what her phone played when it rang, and she had every note of it and about two thirds of the words. There was a man on a radio in the chorus. The first time round she made him a minister. The second time he was a sister, which made no sense, and she sang it without a flicker. By the third he was a blister. Every time she sang it as though she had the sheet music open in front of her." },
    { t: 'p', text: "At the light on Third, by the mall, she finally looked at the side of his head. She had not said a word about it since Monday, which he supposed had been a kind of discipline." },
    { t: 'p', text: "“It’s still surprised.”" },
    { t: 'p', text: "“It’s had a week.”" },
    { t: 'p', text: "“Linds said it’d grow. Linds *lies.* She told Tyler it’d grow, he was in the wedding pictures like that.” She took her right hand off the wheel and reached over and smoothed the hair down flat over his left ear, and held it there a second with two fingers. She let go. It came up again. “Good,” she said. “Don’t let it learn.”" },
    { t: 'p', text: "The light changed. She put both hands on the wheel." },
    { t: 'p', text: "They went east on Forty-six, past the last of the gas stations, and the hills began. The sleet had thickened somewhere behind them. It came at the windshield in flat gray lines and the wipers put it aside, and it had begun to stick on the fence posts, each with a small white cap on the weather side. She drove five under the limit with her hands at ten and two. He had told somebody he would see to it. He found there was nothing to see to." },
    { t: 'p', text: "She narrated. She could not help it. “We are now beginning our climb. The captain has turned on the seat belt sign. That’s a curve. We’re going to take that curve like a *grandmother.*” She took it like a grandmother. “Thank you for flying Novak.”" },
    { t: 'p', text: "Between announcements she talked. She talked about the heater, and about a girl in her house who had been made to learn a song with nine verses, and about whether a person could get sorghum in February. Halfway up a hill she heard herself and stopped." },
    { t: 'p', text: "“I’m talking a lot. I know I’m talking a lot. It’s that or I hum, and nobody wants the hum.” She did not look away from the road. “I said I’d be weird. I’m being so weird. I backed into a *cone* yesterday. On foot.”" },
    { t: 'p', text: "“I packed twice,” he said." },
    { t: 'p', text: "“You did not.”" },
    { t: 'p', text: "“I took everything out and put it back. Isaiah watched me do it. He didn’t say anything. He just moved his chair.”" },
    { t: 'p', text: "She laughed, and her shoulders came down an inch from her ears, and stayed down." },
    { t: 'p', text: "It was twenty miles, and it took most of an hour. There were directions printed off the computer and folded into the visor, with the turns gone over in highlighter. She did not look at them. She knew the road as far as the park; her family had been coming down it every October since before she could see over the seat, five kids in the back of a van to look at leaves." },
    { t: 'p', text: "Somewhere past the first brown sign for the state park she turned the music down. She did it with one finger and put the hand straight back." },
    { t: 'p', text: "“How was your week? Really. You’ve been quiet since Tuesday. Not bad quiet. Just, like, somebody put a lid on you.”" },
    { t: 'choice', id: 'e5c10_court', style: 'dialogue', prompt: "*She reads a face in one look, and she has had four days of his.*", options: [
      { tag: 'Truth', text: "Tell her Dani yelled at him.",
        fx: { flag: { daniFightTold: 'told' } },
        blocks: [
          { t: 'p', text: "“Dani yelled at me Tuesday. At five in the morning. In a racquetball court.”" },
          { t: 'p', text: "The car held its lane. Her eyebrows went up into the scarf." },
          { t: 'p', text: "“Dani *peppermint* Dani? About what?”" },
          { t: 'p', text: "There were several true answers. He took the one he could hand her." },
          { t: 'if', cond: "f.courtToldCaroline === 'told'", then: [
            { t: 'p', text: "On a stair, on Wednesday, he had not had to pick." }
          ] },
          { t: 'p', text: "“About whether I’m being as good to you as I ought to be.”" },
          { t: 'p', text: "Kelsey drove for a while. A truck came the other way with its lights on, and went by, and the sleet closed in again behind it." },
          { t: 'p', text: "“She’s never even really met me.”" },
          { t: 'p', text: "“She’s decided on spec.”" },
          { t: 'p', text: "“Huh.”" },
          { t: 'p', text: "She drove a while longer. He watched her think about it. She did her thinking with her mouth, a little; it moved, and tried things." },
          { t: 'if', cond: "f.indict === 'argued'", then: [
            { t: 'p', text: "“I told her she was wrong about you,” he said." },
            { t: 'p', text: "“About *me?* What’d I do?”" },
            { t: 'p', text: "“Nothing. That was my point.”" },
            { t: 'p', text: "It was true. He heard how near the edge of the road it ran, and kept his eyes on the fence posts. She took it as a compliment, and filed it, and went on." }
          ] },
          { t: 'p', text: "“I like her,” she said. “Is that weird? I like that somebody’s checking.” She glanced at him, and back at the road. “Are you? Being as good as you ought to be?”" },
          { t: 'p', text: "“I’m trying to be.”" },
          { t: 'p', text: "“Okay.” She nodded at the windshield. “That’s all I’ve got too.”" },
          { t: 'p', text: "She turned the music back up, though not as far as before." },
          { t: 'if', cond: "(s['kelsey.trust'] || 0) < 13", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } } ] }
        ] },
      { tag: 'Hold', text: "Keep Tuesday to himself.",
        fx: { flag: { daniFightTold: 'kept' } },
        blocks: [
          { t: 'p', text: "“Long. Tuesday was early. Then Purdue.”" },
          { t: 'p', text: "She accepted it. She had been in the building; she had stood with both hands on top of her head while that last shot was in the air." },
          { t: 'p', text: "“*Gary,*” she said, darkly, and turned the music back up." },
          { t: 'p', text: "He watched the fence posts. He had left out a racquetball court, and a door shut on it, and the better part of an hour, and the road went on the same." }
        ] }
    ] },
    { t: 'p', text: "It was snow by the time they came down into Nashville. It was not sleet any more; it fell straight, and slowly, in the headlights. Van Buren Street had half its lights on and nobody on it. The shop windows were dark, with quilts in them, and fudge, and a wooden bear holding a sign that said *SEE YOU IN APRIL.*" },
    { t: 'p', text: "“It’s a left,” she said. “It’s a left after a bear.” They passed the bear. They passed a church, and a place that sold dulcimers. She slowed down, and looked at the visor at last, and said a word that she had from her brothers." },
    { t: 'p', text: "She found the turn on the second pass." },
    { t: 'p', text: "It was a white frame house at the end of a short lane, with a lamp on a post and a porch across the whole front, as promised. There was a painted board by the steps. *THE PERSIMMON HOUSE.* There was one other car, an old Buick under a carport, and no others." },
    { t: 'p', text: "A woman had the door open before they had the duffels out. She was seventy, perhaps, in a cardigan the color of oatmeal, and there was a key in her hand on a wooden fob the size of a bar of soap. Her name was Mrs. Deckard. She said so, and that she had the reservation, and she looked at the two of them over the top of her glasses. She looked at them as she might have looked at two suitcases. She had no opinion whatever." },
    { t: 'p', text: "“Breakfast is at eight-thirty. The stairs creak on the left.” She gave Kelsey the key. “**And I take my ears out at nine, so if the house is on fire, come and shake me.**”" },
    { t: 'p', text: "“Yes, ma’am,” Kelsey said. “Thank you.”" },
    { t: 'p', text: "They were the only guests. The book on the hall table was open, with a ballpoint on a string, and the last line written in it was dated in November." },
    { t: 'p', text: "They went up. The stairs creaked on the left. Kelsey was on the left, with the grocery sack in both arms, and she stopped on the fourth step and turned her face to his shoulder. She was shaking with it." },
    { t: 'p', text: "“She takes her *ears* out,” she whispered." },
    { t: 'set', fx: { log: "Fri Feb 5. Forty-six east. She made a CD. Do not read into this." } }
  ],
  next: 'persimmon_night'
});
