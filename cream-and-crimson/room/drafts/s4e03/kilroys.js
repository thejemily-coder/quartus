// S4E03 kilroys — "Dreams" — TIER-1 SET PIECE (Group A; Kelsey; Wes/Caroline). Thu Mar 25, 8:50 PM - Fri Mar 26, ~1:28 AM EDT.
// PRELUDE, the Lambda Nu TV room (ruling 11): Butler-Syracuse second half on the HOUSE TV; Butler wins 63-59 (final score only; no play
// detail). Kelsey on the couch arm (new bangs: Lindsay's scissors at four; one beat). s4e3m5_isaiah (LOYALTY AND ARITHMETIC.) told
// [canon] / butler / photo. Caroline at 9:12 with Bernie: "The desk was told there would be basketball. The desk has endured it." The
// exam at four: he thinks he passed it, with dignity. s4e3m7_status butler [canon] / medical (Kelsey: WHAT medical advice) / none;
// Whitney's like 9:41 on posting roads (+0).
// THE DOOR, 10:25 (ruling 10; user staging): 18-and-over night, a bouncer with a Sharpie, an X on each hand for Wes, Kelsey, Caroline;
// Kelsey thanks the bouncer and the door separately; Teo: "Nobody at this table has a fake. I checked. It's on a card."; Sully "Forty-one."
// with a Coke; Lindsay and Tack over 21 pass drinks back (Lindsay: "One. I'm a senior; I'm basically your mother."). NO policy text, no
// cover price. Kilroy's TVs carry "the late game", unnamed. Callie's disposable; "Welsey." / "We're Scoreboard." Reid at a Zeta thing.
// "Telephone" 11:30 (title only): the Kelsey romance of the night; the complaint re-filed. 12:30 Kelsey leaves with Bree and Lindsay:
// s4e3c9_stay stay [canon] ("Go. Be twelve.", both hands flat on his chest) / walk (Teter door 12:50; back 1:10). s4e3m12_goodbye text
// [canon] / captain / kiss -> *in!! thank u door* (12:47 STAY; 12:53 WALK). The booth: "aperitif". Wednesday under the table.
// 1:20 AM: a hand in a camel-coat cuff, a quarter; "Dreams" (title only; no lyrics). s4e3m6_jukebox picked [canon] / random / grin.
// ★ s4e3c10_dance DANCE [canon] / SIT: both written in full. Goofy, sung badly (the first time he has heard her sing); one held look in the
// last chorus (three seconds, Wes's side only, no word on it); "You sing like a radiator, Kincaid."; the flash catches the laughing part.
// Touch #3 on DANCE only. After: the coat goes on the hook by the booth (it stays there: six_fifty, Bernie has it). "The desk is going
// home. It is cold, and the desk dressed for basketball." "I'll walk you." Rhett, Teo and Sully say nothing.
// Stats (fixed, clamped, both roads): caroline.bond +1 (30); wes.want +1 (+-20). Flags: kilroysDance, s4e3Stay, s4e3M5/M6/M7/M12.
PART('kilroys', {
  title: "Dreams",
  location: "Phi Lambda Nu · the TV room; then Kilroy’s on Kirkwood",
  time: 'Thu Mar 25, 2010 · 8:50 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The house had been yelling at the television since the second half tipped, and by ten to nine it had stopped yelling words." },
    { t: 'p', text: "Forty people in a room built for twenty. The big set on its cart, the good couch and the bad couch and the bean bag that Rhett referred to as *the annex*, pledges on the floor, brothers on the arms of things, Herman B under the coffee table with his head on his paws, enduring. Butler and Syracuse, out in Salt Lake City, two time zones away and close enough to touch. Every time Butler did anything at all the floor shook." },
    { t: 'p', text: "Kelsey was on the arm of the good couch beside him with her feet in his lap and her Razr in her fist like a rosary, and she had bangs." },
    { t: 'p', text: "She had not had bangs at lunch. He had noticed them at the door at eight and opened his mouth, and she had pointed at him before he got there. “Linds. Four o’clock. Ten dollars. Say something nice.” “They’re great.” “That’s the right answer.” And she had kissed him and taken his beer and sat on the couch arm, and every few minutes since then she had pushed them out of her eyes with the back of her wrist and looked pleased about it." },
    { t: 'p', text: "The exam had been at four. He thought he had passed it, with dignity." },
    { t: 'p', text: "With a minute to go the whole room was standing. With thirty seconds to go Teo was praying in Spanish, quietly, with his crucifix in his teeth. When it was over, *63–59*, the little school from Indianapolis going on, the house came off the floor all at once, and Kelsey came off the couch arm onto his back, screaming, with her arms round his neck and her bangs in his eye, and Rhett stood on the bad couch with his arms out like a man receiving a sacrament, and somewhere under the coffee table Herman B barked, once, for the record." },
    { t: 'p', text: "His phone was going in his pocket. He dug it out round Kelsey’s forearm." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'Isaiah', text: "LOYALTY AND ARITHMETIC.", time: 'Thu 9:09 PM' }
    ] },
    { t: 'p', text: "Isaiah was on the couch in the 4N lounge, alone, by choice, because he did not watch games with people who talked; he would be sitting forward with his elbows on his knees and his hands steepled at his mouth, the way he had sat all season on the end of a bench, and he would not have moved for two hours." },
    { t: 'choice', id: 's4e3m5_isaiah', style: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', time: 'Thu 9:10 PM', prompt: "*Isaiah, from the 4N couch.*", options: [
      { tag: 'Told you', text: "“Told you. Obviously.”", sms: "Told you. Obviously.",
        fx: { flag: { s4e3M5: 'told' }, log: "Thu Mar 25. Butler beat Syracuse. Told Isaiah, obviously." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
            { from: 'Isaiah', text: "you said obviously. i did the arithmetic. dont take my arithmetic", time: 'Thu 9:11 PM' }
          ] }
        ] },
      { tag: 'Butler', text: "“Butler.”", sms: "Butler.",
        fx: { flag: { s4e3M5: 'butler' }, log: "Thu Mar 25. Butler beat Syracuse. Texted Isaiah one word." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
            { from: 'Isaiah', text: "butler.", time: 'Thu 9:11 PM' }
          ] },
          { t: 'p', text: "It was the most Isaiah had said about anything since the season ended." }
        ] },
      { tag: 'Photo', text: "Send him a picture of the TV.", sms: "[photo: 63–59]",
        fx: { flag: { s4e3M5: 'photo' }, log: "Thu Mar 25. Butler beat Syracuse. Sent Isaiah a picture of the score." },
        blocks: [
          { t: 'p', text: "He held the phone up over forty heads and took the score off the screen, *63–59*, blurred, with the back of Rhett’s head in the bottom corner like a moon rising, and sent it." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
            { from: 'Isaiah', text: "rhett's head is in my arithmetic", time: 'Thu 9:11 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "At twelve minutes past nine the front door opened on a room that was still screaming, and Caroline Whitlock stood in it in the camel coat, with Bernie behind her, and looked at forty people celebrating a thing she had not seen." },
    { t: 'p', text: "“The desk was told there would be basketball,” she said, to the room, in the voice for a room. “The desk has endured it.”" },
    { t: 'p', text: "“You *missed* it!” Kelsey was off his back and across the room before anybody else had turned round. “You missed the *whole* thing, Desk, it was *four* points, Teo was *praying*—” and she had Caroline by the wrist and was pulling her toward the couch, and Caroline let herself be pulled, and sat, when she was put, on the arm Kelsey had come off, and Kelsey sat on the floor at her feet and told her the entire second half with her hands, all of it, wrongly, with sound effects." },
    { t: 'p', text: "He watched it from the other end of the couch. Kelsey had never been unkind to Caroline in her life; it was not in her. But tonight it was something else, warmer than it had been on Monday, warmer than he had seen it, Kelsey with her face turned up and both hands going, Caroline looking down at her and listening as if to a briefing. He looked at the television, where men in suits were talking about Butler, and drank the beer Kelsey had left him." },
    { t: 'p', text: "Somebody behind him said *Kilroy’s*, and somebody else said it louder, and then the whole room was saying it." },
    { t: 'choice', id: 's4e3m7_status', style: 'action', prompt: "*What’s on your mind?*", options: [
      { tag: 'BUTLER', text: "“Wes Kincaid is BUTLER.”",
        fx: { flag: { s4e3M7: 'butler' }, log: "Thu Mar 25. Posted: BUTLER.", fb: { status: 'is BUTLER.', time: 'Thu at 9:16pm' } },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { from: 'Rhett Strand', text: "BUTLER", time: 'Thu at 9:17pm' },
            { from: 'Isaiah Booker', text: "arithmetic", time: 'Thu at 9:20pm' },
            { kind: 'news', from: 'Whitney Blanton', text: "likes this.", time: 'Thu at 9:41pm' }
          ] }
        ] },
      { tag: 'Medical advice', text: "“Wes Kincaid is going to Kilroy’s against medical advice.”",
        fx: { flag: { s4e3M7: 'medical' }, log: "Thu Mar 25. Posted that I was going to Kilroy's against medical advice.", fb: { status: 'is going to Kilroy’s against medical advice.', time: 'Thu at 9:16pm' } },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { from: 'Kelsey Arnett', text: "WHAT medical advice", time: 'Thu at 9:16pm' },
            { from: 'Rhett Strand', text: "the doctor is IN and the doctor says GO", time: 'Thu at 9:18pm' },
            { kind: 'news', from: 'Whitney Blanton', text: "likes this.", time: 'Thu at 9:41pm' }
          ] },
          { t: 'p', text: "Kelsey had commented from the floor, four feet away, without looking up from Caroline’s second half. She held up her phone at him over her shoulder, accusingly, and went on with the story." }
        ] },
      { tag: 'Nothing', text: "Post nothing.", noSend: true,
        fx: { flag: { s4e3M7: 'none' }, log: "Thu Mar 25. Didn't post a status." },
        blocks: [
          { t: 'p', text: "He put the phone away. There was nothing to add. The house was the status." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Kilroy’s on Kirkwood · 10:25 PM" },
    { t: 'p', text: "The line went down the block past the sandwich place, and it was cold now, properly cold, the warm of the afternoon gone off somewhere and the night come in behind it with its sleeves rolled up. Girls in short sleeves holding their own elbows. Boys in fleeces. Bernie in the Forest Park hoodie, unbothered. Caroline in the camel coat, buttoned, with her hands in the pockets." },
    { t: 'p', text: "At the door there was a bouncer the size of a vending machine with a Sharpie behind his ear and a flashlight he looked at IDs with as if they had personally disappointed him. The ones who were twenty-one got a paper band round the wrist. The rest got a hand held out, palm down, and an X on the back of it in black marker, one stroke and another, and then the other hand." },
    { t: 'p', text: "Wes got his X’s. Kelsey got hers, and looked at the backs of her hands like a girl at a nail salon, and said “*Thank* you!” to the bouncer, and then, going through, “Thank you!” to the door, separately, and the bouncer watched her go with the face of a man who has had a long career and has never once been thanked by anyone, let alone on behalf of a door. Caroline held out her hands without being asked and looked at the X’s when they were done the way she would have looked at a correction in somebody else’s hand, and put them back in her pockets." },
    { t: 'p', text: "Teo had claimed a booth. He had a card." },
    { t: 'p', text: "“Nobody at this table has a fake,” he said, as they came up. He held the card up. It was an index card, and it had been laminated. “I checked. It’s on a *card.*”" },
    { t: 'p', text: "It had names on it in Teo’s mother’s careful slanted hand, which Teo had copied, and next to each name a check or a band. He read them out like the van." },
    { t: 'p', text: "“Sullivan.”" },
    { t: 'p', text: "Sully held up a Coke with a lime in it, so nobody would offer. “Forty-one.”" },
    { t: 'p', text: "“Forty-one,” said Wes, and Sully looked at him, and said “Huh,” and drank his Coke." },
    { t: 'p', text: "Lindsay came in at a quarter to eleven, with a band on her wrist, and stood at the end of the booth and looked at the row of X’s along the table like a teacher looking at a row of children who have all drawn the same horse. She went to the bar. She came back with two cups, and handed one to Kelsey, over the top of the booth, down, the way you pass a thing to the back seat." },
    { t: 'p', text: "“One,” she said. “I’m a senior. I’m basically your mother.”" },
    { t: 'p', text: "Tack, who was twenty-four and banded, made two trips and said nothing about either of them, and the second time he set a cup down in front of Caroline and said “Ma’am,” and went away again before she could thank him." },
    { t: 'p', text: "It filled up. Lambda Nu along the booths on the left, Kappa Rho in a knot by the end of the bar, the Taus everywhere at once. The televisions over the bar had the late game on, which nobody watched. Callie Duvall had a disposable camera with a cardboard body and was taking pictures of things that were not happening yet, and crying a little, at nothing, at everything, at the X’s on Kelsey’s hands. She pointed the camera at the two of them. “*Welsey.*”" },
    { t: 'p', text: "“We’re *Scoreboard,*” Kelsey said, and put her X’d hand flat over the lens." },
    { t: 'p', text: "Shayna, a head taller than the bar, stayed an hour and drank one thing and left at midnight because she had the desk at seven. Bernie argued with a Kappa about the designated hitter. Reid was not there." },
    { t: 'p', text: "“Reid sends his regards,” Caroline said, when Rhett asked, “from a Zeta function. He sends them often.”" },
    { t: 'card', kind: 'time', text: "11:30 PM" },
    { t: 'p', text: "The DJ played “Telephone,” and Kelsey and Bree came up off the booth bench as if it had been fired at them." },
    { t: 'p', text: "They owned the floor. It was not a big floor; it was the part of Kilroy’s where the tables had been pushed back, and on a Thursday it was the best real estate in Monroe County, and Kelsey and Bree took the middle of it and did a dance they had obviously done before, in a room, with the door shut, with choreography and a part where they pointed at each other and a part where Bree pretended to answer a phone and Kelsey pretended to be outraged by it. Then Kelsey turned round with her arms out and saw him at the edge of it and came and got him." },
    { t: 'p', text: "“No,” he said." },
    { t: 'p', text: "“*Yes.*”" },
    { t: 'p', text: "He did not dance. He never had. He had been a catcher; he had spent his life squatting while other people moved. She did not care. She had him by both wrists, and then she had his face, both her hands on his cheeks with the X’s on the backs of them, and she was singing the song at him from four inches away, every word, loud, wrong, laughing so hard that she kept losing the words and finding them again further on, and she was sweating, and so was he, and her bangs were stuck to her forehead, and she was as happy as he had ever seen her." },
    { t: 'p', text: "He danced. Badly. With his whole heart, because it was hers." },
    { t: 'p', text: "“The passenger,” she shouted, into his ear, over the bass, “would like to file a *complaint* about the *dancing*—”" },
    { t: 'p', text: "“There’s no car.”" },
    { t: 'p', text: "“The passenger *maintains*—”" },
    { t: 'p', text: "“*There’s no car.*”" },
    { t: 'p', text: "“The passenger maintains *anyway,*” Kelsey said, and kissed him, hard, in the middle of the floor, with the song coming round to the part where everybody in Kilroy’s yelled at the same time, and Bree took a picture of it with her phone and yelled “*ARCHIVE*,” and it was the best five minutes of his week." },
    { t: 'card', kind: 'time', text: "12:30 AM" },
    { t: 'p', text: "At half past twelve Lindsay came and stood at the end of the booth with her coat on and Bree’s coat over her arm, and looked at Kelsey." },
    { t: 'p', text: "“Eight a.m.,” Lindsay said." },
    { t: 'p', text: "“I *know.*”" },
    { t: 'p', text: "“You said, *Linds, make me leave at twelve-thirty, I don’t care what I say.*”" },
    { t: 'p', text: "“I *know* what I said.” Kelsey slid out of the booth, and found her coat, and stood up into it, and looked at him. Her face was pink from the floor and her bangs were dry again and standing up a little at one side, and she was not drunk, quite; she had had Lindsay’s one and most of a second." },
    { t: 'choice', id: 's4e3c9_stay', style: 'action', prompt: "*Twelve-thirty. Her eight o’clock.*", options: [
      { tag: 'Stay', text: "Stay. Let her send you back in.",
        fx: { flag: { s4e3Stay: 'stay' }, log: "Fri Mar 26, 12:30 AM. Kelsey left Kilroy's for her 8 AM. She sent me back in." },
        blocks: [
          { t: 'p', text: "He got up to go with her anyway, and she put both hands flat on his chest and pushed him, backward, gently and absolutely, toward the booth, the way you push a door you mean to stay shut." },
          { t: 'p', text: "“*No.* No. You stay. Look at them.” She tipped her head at the booth, where Rhett was explaining something to Teo with a straw and Sully was laughing into his Coke. “You never get to be twelve. You’re always being, like, forty-five, carrying somebody to a car. Go.” She pushed him one more inch. “*Be twelve.*”" }
        ] },
      { tag: 'Walk her', text: "Walk them home.",
        fx: { flag: { s4e3Stay: 'walk' }, log: "Fri Mar 26, 12:30 AM. Kelsey left Kilroy's. I walked her, Bree and Lindsay to Teter and went back." },
        blocks: [
          { t: 'p', text: "He got his jacket and went with them. Kelsey said *you don’t have to* and held his arm the whole length of Kirkwood and up the hill in the cold, with Bree on her other side and Lindsay a step ahead like a crossing guard, and the three of them sang the chorus of “Telephone” at a parked police car, which did nothing, and Kelsey said “Thank you!” to the police car." },
          { t: 'p', text: "At the Teter doors at ten to one Lindsay said goodnight and went on toward Smith Avenue, and Bree went in, and Kelsey stood on the step above him so that they were the same height, and kissed him, and then put both hands flat on his chest and pushed him, backward, gently and absolutely, down the step." },
          { t: 'p', text: "“Now go back. Go. Look at you, you never get to be twelve. You’re always being, like, forty-five, carrying somebody to a car.” One more inch. “*Be twelve.*”" }
        ] }
    ] },
    { t: 'choice', id: 's4e3m12_goodbye', style: 'dialogue', prompt: "*Goodnight, captain.*", options: [
      { tag: 'Text me', text: "“Text me when you’re in.”",
        fx: { flag: { s4e3M12: 'text' }, log: "Fri Mar 26, 12:30 AM. Told Kelsey to text me when she was in." },
        blocks: [
          { t: 'p', text: "“Text me when you’re in.”" },
          { t: 'p', text: "“*Obviously,*” she said, and went." }
        ] },
      { tag: 'Captain', text: "“Yes, captain.”",
        fx: { flag: { s4e3M12: 'captain' }, log: "Fri Mar 26, 12:30 AM. Yes, captain." },
        blocks: [
          { t: 'p', text: "“Yes, captain.”" },
          { t: 'p', text: "She saluted him with an X’d hand, and went." }
        ] },
      { tag: 'Kiss her', text: "Kiss her.",
        fx: { flag: { s4e3M12: 'kiss' }, log: "Fri Mar 26, 12:30 AM. Kissed Kelsey goodnight." },
        blocks: [
          { t: 'p', text: "He took her face in his hands and kissed her, and she made the small surprised sound she made, as though he were a thing she had been given, and laughed into it, and went." }
        ] }
    ] },
    { t: 'if', cond: "f.s4e3Stay === 'walk'", then: [
      { t: 'p', text: "He walked back down the hill with his hands in his jacket pockets. Halfway down Kirkwood, at 12:53, the phone went." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
        { from: 'kelsey', text: "in!! thank u door", time: 'Fri 12:53 AM' }
      ] },
      { t: 'p', text: "He was back in the booth at ten past one. Nobody had moved. Rhett looked up and said, “The prodigal,” and slid a cup at him." }
    ], else: [
      { t: 'p', text: "He sat back down. At 12:47 the phone went on the table." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
        { from: 'kelsey', text: "in!! thank u door", time: 'Fri 12:47 AM' }
      ] }
    ] },
    { t: 'p', text: "The booth was Rhett and Teo and Sully on one side, and Bernie and Caroline on the other, and him on the end. It was loud and stupid and good. Rhett told the story of the annex. Sully told one about a hot dog vendor at Comiskey, which Bernie had not heard, and Bernie said “Huh” at the end of it in a way that made Sully so happy he had to go to the bathroom. Caroline and Rhett had an argument about the word *aperitif*, which Rhett had used to describe a shot of something blue, and which Caroline said could not be used to describe anything that came in a plastic cup with a Hoosier on it, and Rhett said language was a living thing, and Caroline said so was mold, and Teo laughed so hard he had to put his head on the table, and Rhett conceded, formally, into a straw." },
    { t: 'p', text: "Under the table, Wednesday sat where it had sat all day, and nobody looked at it." },
    { t: 'p', text: "She was across the table from him now, a foot and a half away, with her chin on her hand, telling Rhett he could not have an aperitif at Kilroy’s any more than he could have a sonnet at a Waffle House, and she was funny, and she did not look at him any more than she looked at anybody else, and he did not look at her." },
    { t: 'p', text: "At one the DJ packed up his laptop, and the bar went back to its jukebox." },
    { t: 'card', kind: 'time', text: "1:20 AM" },
    { t: 'p', text: "He did not see her get up. He saw her come back." },
    { t: 'p', text: "Or he saw the end of it: over at the jukebox by the back hall, under the neon, a hand in a camel-coat cuff, and a quarter going into the slot, and a finger on a button, once. Then the hand went back into the coat pocket and she was walking back to the booth, unhurried, down the middle of the floor as if there were a line painted on it." },
    { t: 'p', text: "The first two bars came out of the speakers over the bar." },
    { t: 'p', text: "A bass line, going back and forth between two notes. A high hat, ticking. He had heard it come out of a tape deck in a navy Saab with one yellow headlight in September, and in November, and since the sixth of January with two matched ones, every time the engine turned over, four bars in, because nobody ever rewound it. He knew it in two bars. He would have known it in one." },
    { t: 'p', text: "She sat down across from him and folded her hands on the table." },
    { t: 'choice', id: 's4e3m6_jukebox', style: 'dialogue', prompt: "*Two bars.*", options: [
      { tag: 'You picked this', text: "“You picked this.”",
        fx: { flag: { s4e3M6: 'picked' }, log: "Fri Mar 26, 1:20 AM. Somebody played a song on the jukebox. I said she picked it." },
        blocks: [
          { t: 'p', text: "“You picked this.”" },
          { t: 'p', text: "“Jukeboxes are random, Kincaid,” she said, to her hands." }
        ] },
      { tag: 'Random', text: "“Random, huh.”",
        fx: { flag: { s4e3M6: 'random' }, log: "Fri Mar 26, 1:20 AM. Somebody played a song on the jukebox. I said random, huh." },
        blocks: [
          { t: 'p', text: "“Random, huh.”" },
          { t: 'p', text: "“Entirely,” she said, to her hands." }
        ] },
      { tag: 'Grin', text: "Grin at her. Say nothing.",
        fx: { flag: { s4e3M6: 'grin' }, log: "Fri Mar 26, 1:20 AM. Somebody played a song on the jukebox. I grinned at her." },
        blocks: [
          { t: 'p', text: "He grinned at her across the table and said nothing at all." },
          { t: 'p', text: "“Don’t,” she said, to her hands." }
        ] }
    ] },
    { t: 'p', text: "Rhett, who did not know the song from any other song, was drumming on the table with two straws. Bernie, who did, said “Oh, *this* one,” and started to hum. The woman’s voice came in over the bass, and Caroline looked up from her hands at him, and her mouth was doing a thing at one corner that it did when she had decided not to laugh and was losing." },
    { t: 'choice', id: 's4e3c10_dance', style: 'action', prompt: "*The first verse.*", options: [
      { tag: 'Dance', text: "Stand up. Hold out your hand.",
        fx: { flag: { kilroysDance: true }, log: "Fri Mar 26, 1:21 AM. Danced with the desk at Kilroy's. One song." },
        blocks: [
          { t: 'p', text: "He stood up out of the booth and held out his hand, palm up, X up, like a waiter presenting a bill." },
          { t: 'p', text: "She looked at it. She looked at him. Rhett’s straws stopped." },
          { t: 'p', text: "“The desk does not dance,” she said." },
          { t: 'p', text: "“I know. I don’t either. I just did it for five minutes. It’s fine. Nobody can tell.”" },
          { t: 'p', text: "She put her hand in his and stood up out of the booth as if she were getting out of a car, and he took her out onto the floor, where there were eight or ten people swaying to a song they half knew, and found a place in the middle of it, and turned round, and they were standing there in front of each other, and neither of them had the least idea what to do." },
          { t: 'p', text: "So they did it badly. That was the whole plan, and it was a good one. He put his hands on her waist, on the camel coat, like a boy at an eighth-grade dance, at arm’s length, and she put her hands on his shoulders like a girl at the same dance who has been told about boys, and they went round, slowly, in a circle, completely out of time, and she started to laugh, and so did he." },
          { t: 'p', text: "And then she sang." },
          { t: 'p', text: "He had never heard her sing. Not at the house, not on the porch with the whole basement singing at the ceiling, not in the car with this song coming out of the deck every time the engine turned over. She did not sing; it was one of the facts about her. She sang now. She sang it at him, the verse, every word, in a clear small alto that was exactly on the note and absolutely deadpan, as if she were reading the minutes, and he was so surprised that he laughed out loud and lost the beat entirely and had to come back in, and then he sang too, because what else was there to do." },
          { t: 'p', text: "He sang it terribly. He was flat; he was a half step under everything, the whole way, the way he had been flat in church at Our Lady of Mount Carmel since he was six. She corrected him. She did it mid-line, without stopping, the way she would have run a pencil through a dangling modifier, singing the right note louder at him until he found it, and he found it for a line and lost it again, and she corrected him again, and he was laughing too hard to sing at all, and she was singing and laughing at once, the honk going off in the middle of a word, both hands on his shoulders, the X’s on the backs of them." },
          { t: 'p', text: "Half the row saw. He knew it without looking. The booths along the wall had turned round. Bernie was singing at the table with her eyes shut. Rhett had a straw up to his mouth like a microphone, and said into it, for the room, “*And the Desk takes the floor*—” and then stopped, and did not say anything else, and put the straw down, and watched." },
          { t: 'p', text: "It went round. The chorus, and the second verse, which neither of them knew as well as they thought, and she sang a word that was not the word and dared him with her face to correct it, and he did not; he sang the wrong word with her. The chorus again. They had stopped going in a circle at some point and were just standing in the middle of the floor holding on, rocking, singing at each other, ridiculous, eighth-grade, two people from a study group having the dumbest four minutes of their lives." },
          { t: 'p', text: "Then the last chorus came round, and they both stopped singing." },
          { t: 'p', text: "He did not know which of them stopped first. The song went on without them; the woman’s voice went on over the bass, two notes, back and forth. Her hands were on his shoulders. His were at her waist. Her face was a foot from his, pink from laughing, the windburn still faint across her cheekbones, a piece of hair come down at the side, and her left hand at his shoulder with the black X on the back of it in the bar light, and she was looking at him." },
          { t: 'p', text: "He looked back." },
          { t: 'p', text: "Three seconds. The bar was very loud and none of it was in the three seconds. He did not think anything. There was nothing to think; there was only her face, and the X, and the light, and the song going on round the two of them as if it had somewhere to be." },
          { t: 'p', text: "Then the corner of her mouth went." },
          { t: 'p', text: "“You sing like a radiator, Kincaid.”" },
          { t: 'p', text: "He laughed, all of it, helplessly, and she laughed too, the honk, the real one, with nothing over it, her hands still on his shoulders and his still at her waist, the two of them standing in the middle of Kilroy’s with their mouths wide open on the same laugh while the song ran down to its end without them." },
          { t: 'p', text: "Over at the bar rail somebody’s camera went off, a flash, white, once, and caught them like that: two people laughing, blurred, close, his hands at a waist and hers on his shoulders, one in a camel coat." }
        ] },
      { tag: 'Sit it out', text: "Stay at the rail.",
        fx: { flag: { kilroysDance: false }, log: "Fri Mar 26, 1:21 AM. Stayed at the bar rail with the desk while the song played." },
        blocks: [
          { t: 'p', text: "He did not stand up. He got up only as far as the bar rail, two steps, for the cup Tack had left there, and she got up as well and came to the rail beside him, and they stood at it, then sat, on the two stools at the end that nobody wanted because they were by the hall to the bathrooms." },
          { t: 'p', text: "Twelve inches of bar between them, wet rings on it, a bowl of something nobody had eaten since the Clinton administration." },
          { t: 'p', text: "And then she sang." },
          { t: 'p', text: "He had never heard her sing. Not at the house, not on the porch with the whole basement singing at the ceiling, not in the car with this song coming out of the deck every time the engine turned over. She did not sing; it was one of the facts about her. She sang now, sitting at the rail, to the bottles on the back bar, in a clear small alto that was exactly on the note and absolutely deadpan, as if she were reading the minutes, and he was so surprised that he laughed out loud, and then he sang too, because what else was there to do." },
          { t: 'p', text: "He sang it terribly. He was flat, a half step under everything, the way he had been flat in church at Our Lady of Mount Carmel since he was six. She corrected him. She did it mid-line, without turning her head, the way she would have run a pencil through a dangling modifier, singing the right note louder at the bottles until he found it, and he found it, and lost it, and she corrected him again. He started drumming on the rail with the flats of his hands, on the two and the four, and she started drumming with one finger, on the one, which was wrong, deliberately, and she looked at him sideways to see if he would say so." },
          { t: 'p', text: "On the second verse Bernie came over from the booth and stood behind them and joined in, flat in a different direction, with her eyes shut, and the three of them sang it at the back bar, and the bartender, who had heard every song on that jukebox four thousand times, leaned on his cooler and watched them as if they were the late game." },
          { t: 'p', text: "Half the row saw. He knew it without looking. Rhett had a straw up to his mouth like a microphone and said into it, for the room, “*And the Desk has the rail*—” and then stopped, and did not say anything else, and put it down." },
          { t: 'p', text: "Then the last chorus came round, and they both stopped singing." },
          { t: 'p', text: "Bernie went on without them for a line, eyes shut, and then drifted back to the booth humming. The song went on over the bass, two notes, back and forth. Caroline had turned on her stool. Twelve inches of bar. Her face was pink from laughing, the windburn still faint across her cheekbones, and her left hand was flat on the rail with the black X on the back of it in the bar light, and she was looking at him." },
          { t: 'p', text: "He looked back." },
          { t: 'p', text: "Three seconds. The bar was very loud and none of it was in the three seconds. He did not think anything. There was nothing to think; there was only her face, and the X, and the light, and twelve inches of wet bar, and the song going on round the two of them as if it had somewhere to be." },
          { t: 'p', text: "Then the corner of her mouth went." },
          { t: 'p', text: "“You sing like a radiator, Kincaid.”" },
          { t: 'p', text: "He laughed, all of it, helplessly, with his hand flat on the rail as if to hold the bar down, and she laughed too, the honk, the real one, with one hand flung up in the air as if conceding a point, and they sat at the end of the bar with their mouths wide open on the same laugh while the song ran down to its end without them." },
          { t: 'p', text: "Somebody’s camera went off along the rail, a flash, white, once, and caught them like that: two people at a bar rail, side by side, close, laughing, blurred, one in a camel coat." }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'p', text: "The jukebox went on to something else, something with a lot of guitar that nobody had paid for on purpose. The room turned back round." },
    { t: 'p', text: "She was flushed. She stood by the booth and took the coat off at last, because it was a hundred degrees in there and had been all night, and hung it on the hook at the end of the booth, among everybody’s coats, and stood fanning herself with a coaster, and the front door opened behind her as somebody went out and let the night in, a long cold breath of it, all the way down the room." },
    { t: 'p', text: "At twenty-five past one she put the coaster down." },
    { t: 'p', text: "“The desk is going home,” she said. “It is cold, and the desk dressed for basketball.”" },
    { t: 'p', text: "“I’ll walk you,” he said." },
    { t: 'p', text: "He said it the way he had said it on the porch every night she had been there; it was what you said. He was already getting his sweatshirt off the back of the booth. Across the table Rhett looked at Teo, and Teo looked at Sully, and Sully looked into his Coke. None of them said anything. It was not a rule. Nobody had made it one. It was just the house." },
    { t: 'p', text: "She picked up her bag. She said goodnight to the booth, all of it, by name, and to Bernie last, and Bernie said “Huh,” which was goodnight. Then the two of them went out the front, past the bouncer with the Sharpie, into Kirkwood, into the cold." }
  ],
  next: 'walk_to_read'
});
