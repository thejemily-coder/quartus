// S3E02 bunker_colts — "Twenty to Three". S3 caps: romance 30, others 20, wes.want -12..+12.
// No meter moves except calls.count +1 (5 -> 6; uncapped count). No Caroline meter (ruling 6).
// Choices: e2m6_teddy (minor, spoken on the Home call: style 'dialogue', since the engine has no call-choice UI and a style:'phone' app:'call' choice renders as a text-message draft screen; option index 1 = "four's a record", read by monday_call), e2c9_second ★ (phone, by text: "loser picks").
// Flags: teddyColts, secondDate. Real world: Colts 20, Ravens 3, a quarter past eight; no player, coach, announcer or network named.
// Sully on Vernors. Tack is not called his Big. Saturday's call: years read backward; the skipped year is one clause, unremarked.
PART('bunker_colts', {
  title: "Twenty to Three",
  location: "The Lambda Nu bunker, by its own door · then Tenth Street",
  time: 'Sat Jan 16, 2010 · 8:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The bunker had a door of its own. It was round the side of the house, three concrete steps down, painted green a long time ago. Wes knocked, because it was a door. From inside Tack said “It’s open, Catcher, it’s a basement,” and he went in." },
    { t: 'p', text: "It was the room it had been in December. The cot was made so tight a coin would have come off it with interest, the Army blanket folded at its foot. The television sat on a milk crate, a set older than the pledges, with rabbit ears. On the hot plate there was a pot of chili that had been going, by the smell of it, since noon." },
    { t: 'p', text: "Tack had his jacket off and his tie off and his sleeves rolled to the elbow, and he was on the one chair with a bowl in his lap. He had done his part upstairs. He had left the eating to Colin." },
    { t: 'p', text: "“Bowls are on the shelf,” he said. “Spoon’s in the drawer. There’s one spoon. Wash it after.”" },
    { t: 'p', text: "Wes got a bowl and the spoon and sat on an upturned bucket by the cot, because the cot was not for sitting on, and they watched the Colts kick off to Baltimore at a quarter past eight." },
    { t: 'p', text: "Overhead, through the floor, thirty men in ties were sitting down to dinner. Now and then the room laughed at something, a long way off, like weather in another county." },
    { t: 'card', kind: 'time', text: "8:31 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "my dad just called a timeout. in our living room. he is not the coach", time: 'Sat 8:31 PM' }
    ] },
    { t: 'p', text: "She was in Bloomington and her living room was in Franklin, and she was reporting on it anyway, as though by satellite. He laughed out loud in the bunker. Tack did not turn round." },
    { t: 'p', text: "The game went the way the room had it. The defense was the story: that every time the other side got the ball it went somewhere and then stopped going, as though it had hit a wall nobody else could see; and that by the end of the first half the other side had not found the end zone and did not look as though it had been told where it was." },
    { t: 'p', text: "Tack ate his chili. Tack was a Kentucky man and held no brief for Indianapolis or anything in it. He watched the way he watched a street." },
    { t: 'card', kind: 'time', text: "Halftime" },
    { t: 'p', text: "The inside stair came down into the bunker by a door at the back that Wes had never seen open. It opened now. Sully came down it sideways in his tie, holding a plate in front of him under a paper napkin like a waiter carrying something hot to a table that had complained." },
    { t: 'p', text: "“They did a dinner,” he said. “It’s a lot of sitting.” He put the plate on Wes’s knees and took off the napkin. “I brought you the sitting’s chicken.”" },
    { t: 'p', text: "Sully did not go back up. He took a can of Vernors out of his jacket pocket, cracked it, turned a second bucket over and sat on it, with his knees up near his ears and the pin on his shirt catching the television. Nobody remarked on it. Tack moved the chili pot a quarter-turn so its handle pointed at Sully." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "my mom says he's standing on the ottoman", time: 'Sat 9:50 PM' }
    ] },
    { t: 'p', text: "“Who’s that?” Sully said." },
    { t: 'p', text: "“A man in Franklin is standing on an ottoman.”" },
    { t: 'p', text: "Sully considered that with the seriousness of a man nineteen days dry and three hours a brother. “Good for him,” he said." },
    { t: 'card', kind: 'time', text: "Third quarter" },
    { t: 'p', text: "Teo came down the inside stair with the clipboard. He looked at the plate on Wes’s knees, which was empty now except for a bone, and he wrote on his sheet, and showed it to Wes so there would be no dispute later: *Plate, 1, w/ chicken (Sullivan) — RETURNED (bone).*" },
    { t: 'p', text: "Then he sat on the end of the cot, and Tack let him. Wes saw that, and so did Sully, and neither of them said anything about it either." },
    { t: 'card', kind: 'time', text: "10:34 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "ok rookie. tomorrow. i have 2 student tix to minnesota OR i know a place that rents skates. loser picks. that's you", time: 'Sat 10:34 PM' }
    ] },
    { t: 'p', text: "He read it twice. She had beaten him seven times and was now going to make him choose where she beat him next, and she had put it as a rule, as though it had been on the back of the bus ticket all along. Isaiah had asked him that morning if he was coming. He had said he did not know yet." },
    { t: 'choice', id: 'e2c9_second', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: '10:37 PM', prompt: "*Loser picks.*", options: [
      { tag: 'Easy', text: "“the hall.”", sms: "the hall.",
        fx: { flag: { secondDate: 'hall' }, log: "Colts 20, Ravens 3. Loser picks." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "good. i yell. you've been warned", time: 'Sat 10:38 PM' }
          ] }
        ] },
      { tag: 'Easy', text: "“skates.”", sms: "skates.",
        fx: { flag: { secondDate: 'rink' }, log: "Colts 20, Ravens 3. Loser picks." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "i've never been on skates in my life. this is gonna be so bad. 3:00, you're driving", time: 'Sat 10:38 PM' }
          ] }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "teter after. bree's negotiating", time: 'Sat 10:39 PM' }
    ] },
    { t: 'p', text: "He did not know who Bree was or what she was negotiating, and he found that he was willing to be told. He put the phone face down on his knee. Then, because that was not how he kept it, he turned it face up." },
    { t: 'p', text: "Tack had not turned round from the set." },
    { t: 'p', text: "“That her?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Hm.”" },
    { t: 'p', text: "It was exactly his father’s syllable, the same height and length, and it had come out of a man from Pikeville with chili on his spoon. Wes did not say so. He ate the last of his roll." },
    { t: 'card', kind: 'time', text: "Fourth quarter" },
    { t: 'p', text: "By the fourth quarter it had stopped being a game and become a fact. The other side still had not found the end zone. It had found three points and nothing after, and the clock was running in the way a clock runs when one team has decided that the other is finished and is simply waiting for the second team to agree." },
    { t: 'p', text: "Tack put the bowl down on the floor by the chair." },
    { t: 'p', text: "“Well,” he said, to the set. “That’s a football team.”" },
    { t: 'p', text: "Sully looked at Wes. Teo wrote something down." },
    { t: 'p', text: "A few minutes later Tack said it again, in exactly the same voice, as if the first time had been a draft." },
    { t: 'p', text: "“Well. That’s a football team.”" },
    { t: 'p', text: "Colts 20, Ravens 3. The clock went to nothing." },
    { t: 'p', text: "Overhead, through the floor, thirty men in ties found out at the same moment. The whole house went at once: a roar that came down through the boards and shook dust off the ductwork, and chairs going back. Herman B, upstairs, barked at all of it. Sully stood up off his bucket with his can in the air and his tie over his shoulder. Teo, seated, logged the score." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Home', items: [
      { from: 'Home', text: "HOME · incoming call", time: '11:22 PM' }
    ] },
    { t: 'p', text: "He took it on the bottom step by the green door." },
    { t: 'p', text: "“Hey, bud.”" },
    { t: 'p', text: "He heard himself say it. The word went out of his mouth and came back with somebody else on it: a girl at the end of a long table with a cup upside down under one finger, tipping her head. *Oh, bud.* It had been his first. It was his brother’s. It was, apparently, also hers now, and he did not mind sharing it, and he noticed that he did not mind." },
    { t: 'p', text: "“TWENTY TO THREE,” Teddy said. He had been allowed up. He was using the voice of a person who had been allowed up and intended to get his money’s worth out of it. “Dad said ‘Hm’ *four times.* That’s the most he’s ever said it. Mom counted. I counted. We got the same number.”" },
    { t: 'choice', id: 'e2m6_teddy', style: 'dialogue', prompt: "*Teddy, allowed up. Twenty to three.*", options: [
      { tag: 'Ask', text: "“Who’ve they got next?”", noSend: true,
        fx: { flag: { teddyColts: 'next' } },
        blocks: [
          { t: 'p', text: "“Who’ve they got next?”" },
          { t: 'p', text: "It was like asking Teddy to recite the Pledge. “Whoever wins tomorrow. At our place either way, ’cause we’re the one seed. Next Sunday. I know the *hour,*” Teddy said darkly. “I’m not allowed to say the hour at people anymore. Mom says it’s a lot.”" },
          { t: 'p', text: "“Say it at me.”" },
          { t: 'p', text: "There was a pause while a boy weighed a ruling of his mother’s against a direct request from a brother at college. “I’ll text it,” he said. “Texting doesn’t count.”" }
        ] },
      { tag: 'Joke', text: "“Tell Dad four’s a record.”", noSend: true,
        fx: { flag: { teddyColts: 'record' } },
        blocks: [
          { t: 'p', text: "“Tell Dad four’s a record.”" },
          { t: 'p', text: "The phone went away from Teddy’s face. Wes heard him cross the den at a run, and a murmur, and the run come back." },
          { t: 'p', text: "“I *told* him,” Teddy said. “He said ‘Hm.’ That’s FIVE.”" }
        ] },
      { tag: 'Brother', text: "“Go to bed, bud.”", noSend: true,
        fx: { flag: { teddyColts: 'bed' } },
        blocks: [
          { t: 'p', text: "“Go to bed, bud.”" },
          { t: 'p', text: "“I’m *going.*” He was not going. There was a pause, and then a smaller voice, the one he did not use in front of Nora. “…Are they gonna win the whole thing?”" },
          { t: 'p', text: "“Ask me in three weeks.”" },
          { t: 'p', text: "“That’s not an answer.”" },
          { t: 'p', text: "“It’s the right one, though.”" },
          { t: 'p', text: "Teddy thought about it. “Okay,” he said, and went, or at least said goodnight." }
        ] }
    ] },
    { t: 'p', text: "When he came back in, Sully was asleep on his bucket with his back against the wall and the can still in his hand, upright, not a drop spilled, and Teo was taking the can out of his hand with great care, like a man defusing a bomb. Tack was washing the spoon." },
    { t: 'p', text: "It was warm in there. It was warm in the whole house, it seemed to him, even through the floor, even with the furnace the way it was. They had initiated a class over his head tonight, and he had eaten their chicken in a basement and watched a football game with a man who said one syllable at a time, and nobody had been sorry for him once all evening. He had not been sorry for himself either. He looked for it, honestly, and there was nothing there to find." },
    { t: 'p', text: "At half past eleven he went out by the bunker door. Tack said, without turning round, “Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'card', kind: 'time', text: "11:38 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:38 PM' }
    ] },
    { t: 'p', text: "Tenth Street, walking. The traffic was all horns, blue-and-white flags out of windows, cars yelling at other cars in agreement." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She was not in the car. He could hear concrete, and a ventilator, and a fire door on its closer. She was on her stair." },
    { t: 'p', text: "“The desk has six minutes and no examiner. Tonight the desk examines itself. Open the page and do not speak except to say yes or no.”" },
    { t: 'p', text: "He put her on the speaker, low, and opened the photograph, and walked with the phone held out flat in front of him like a man following a compass." },
    { t: 'p', text: "“Two thousand nine,” she said, “Halsey. Two thousand eight.” A name. “Two thousand seven.” A name." },
    { t: 'p', text: "She went backward up the column at speed, year and name, year and name, without pausing for the answer, and he said “Yes” to each as it came, under the streetlights and past the cars with flags. Two thousand six. Two thousand four. Two thousand three. Into the nineties. A girl in a Colts jersey went by him on the sidewalk singing something about a horseshoe and he said “Yes” to 1996 over the top of her. He said it to every one of them, all the way down, and “No” not once." },
    { t: 'p', text: "Somewhere in the eighties there were footsteps on her end, somebody going by on the stair, and she dropped the names and went on in years alone, lower and no slower, trusting him to have the page. “Nineteen eighty-six. Nineteen eighty-five. Nineteen eighty-four.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Nineteen eighty-three.”" },
    { t: 'p', text: "By the time she got to Constance R. Pell and her middle initial, he was at the corner of Fee Lane, and he had said yes so many times in six minutes that it had stopped being a word and become a rhythm, like a pitch count." },
    { t: 'p', text: "“That is the page,” she said. She sounded, for her, almost pleased. “The desk is told a football team has won. It can hear the dormitory.”" },
    { t: 'p', text: "“Twenty to three.”" },
    { t: 'p', text: "“The desk will take the source’s word. It has no way of checking and no wish to.”" },
    { t: 'p', text: "A car went by with a man standing up through the sunroof in a blue wig, shouting the number twenty." },
    { t: 'p', text: "“Is that the source’s street?”" },
    { t: 'p', text: "“That’s Tenth Street.”" },
    { t: 'p', text: "“Then the source is walking through a parade and reporting on presidents.” The laugh got out of her, the short one, bitten off. “The desk finds that very like the source.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "The clasp, and the line went." },
    { t: 'beat', text: "*6:07*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He put the phone back in his coat. Wes walked the rest of Tenth Street with his hands in his pockets and the horns going, toward the north stair, the step with the penny, the room, and the alarm he would set for five, and a Sunday somebody else had already picked for him, because he had lost." }
  ],
  next: 'cut_blue'
});
