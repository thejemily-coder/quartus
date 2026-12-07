// S3E10 oscars — "Best Picture" — TIER-1 (Group B, Kelsey; Pam on speaker). Sun Mar 7, evening; card 11:50 PM. Heat 1.
// The first cut if cuts are needed (bible §10): if cut, Pam's +1 moves to birthday_truck and #52's sentence to midnight's head.
// Teter first-floor lounge; the 82nd Academy Awards on the big television; ~15 girls in sweatpants; a ballot pool on notebook paper;
// Kelsey's ballot with every category guessed. JEAN — 3/9 on Ellen's hand, reported by Kelsey (pamEllen). Pam calls Kelsey's phone
// (back since brunch); speaker. VERBATIM: "Tuesday. Somebody's driving it down. Don't you dare buy a cake, Wesley." / "He wasn't
// gonna." "I'm talking to *him.*" e10m8_pam (pamSpeaker maam|dont). Rick (verbatim): "Tell him he's all right." "Rick says you're all
// right." "Tell him thanks." "He heard." Kf +1 (fixed; clamp 14). Ellen and Mamaw Jean, forty-five minutes on Thursday, "about *you,*
// about *everything.*" Kelsey, asleep: "*Scoreboard.*" Asleep on his thigh, the sticker on its third day. Best Director (the first
// woman) cheered loudest; Best Picture *The Hurt Locker*; she sleeps through both; Tori: "She'll be so *mad.*" No time, no host, no
// other winner. No Caroline interior. #52 (A's sentence, verbatim) placed at the end, card 11:50 PM, the north stair. calls +1 -> 52.
PART('oscars', {
  title: "Best Picture",
  location: "Teter Quad · the first-floor lounge",
  time: 'Sun Mar 7, 2010 · 7:20 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The ballot pool was on a sheet of notebook paper taped to the side of the television, with a column of names down the left in fifteen different pens and a dollar each in a coffee can on top of the set. The can had a sign on it: *DO NOT TOUCH THE CAN — SHAYNA.* Somebody had added, underneath, in another pen, *we see you shayna.*" },
    { t: 'p', text: "The lounge was all sweatpants. There were girls on the couches and girls on the floor in front of the couches and two girls in a single armchair under a single blanket, and a bag of microwave popcorn going round that had been burned on the second floor by somebody who had now been told about the popcorn button by everybody. Tori had come over from the house with a box of tissues, unopened, for what she said were going to be the speeches." },
    { t: 'p', text: "Kelsey had a ballot of her own on her knee. She had guessed every category. Every one. She had guessed the ones nobody guessed, the short films and the sound, in pencil, with reasons in the margins in very small writing. Next to one she had written *sounds like a sound.* Next to Best Picture she had written *UP* and drawn a small house with balloons and underlined it three times." },
    { t: 'p', text: "“Because of the first ten minutes,” she said, when he looked. “If they don’t give it to the first ten minutes, there’s no God.”" },
    { t: 'p', text: "“That’s a lot to put on a cartoon.”" },
    { t: 'p', text: "“It’s a lot to put on *anything.* That’s the *point.*”" },
    { t: 'p', text: "They had the end of the big couch, by the window. He was in the corner of it and she was against him with her feet tucked up and the ballot on her knee and a pencil behind her ear, and she was wearing his sweatshirt, the one from yesterday morning, with the sleeves pushed up. The sticker was still on the inside of her left wrist. It was on its third day. It had been through a shower and a brunch and a basket and a whole house crying at her, and it had a gray edge now and a corner that would not stay down, and every so often she pressed it down with her thumb without noticing she did it." },
    { t: 'p', text: "“Oh,” she said. “Your mom wrote Mamaw on her *hand.*”" },
    { t: 'p', text: "“My mom what?”" },
    { t: 'p', text: "“On her *hand.* J-E-A-N, dash, three-nine. In pen. So she won’t forget to write her on Tuesday. Mom told me. Your mom told *Mom.*” She looked up at him, delighted, scandalized. “They’ve *talked,* bud. Like, *talked* talked. I don’t know what about. Nobody tells me anything, I’m just the *daughter.*”" },
    { t: 'p', text: "He tried to picture his mother writing on her hand. He could picture her on a legal pad, in green, the date underlined. He could not picture the hand." },
    { t: 'p', text: "Her coat, over the arm of the couch, began to play “Hey, Soul Sister.”" },
    { t: 'p', text: "Kelsey dug the Razr out of the pocket and flipped it open without looking at it. She had had it back for a day and a half and was still handling it like a thing returned from the police. “*Hi,* Mom.” She listened. “Yes. He’s right here. He’s *right* here, he’s my *pillow.* Hang on.” She pressed a button and held the phone out flat on her palm between them, over the ballot, like a dish being passed. “You’re on speaker. Say hi to the whole lounge.”" },
    { t: 'p', text: "“Hi, whole lounge,” said Pam Arnett, from Franklin." },
    { t: 'p', text: "Three girls on the floor said “Hi, Mrs. Arnett,” in unison, without looking away from the red carpet. Behind Pam was the whole living room on Franklin’s side: the same channel on a bigger television, running a beat ahead of theirs, so that a woman in a gold dress laughed in Franklin a half-second before she laughed in Teter; a dishwasher going; and Rick, somewhere off to the left, saying something to the screen about a man’s jacket." },
    { t: 'p', text: "“Wesley,” said Pam." },
    { t: 'p', text: "“Hi, Mrs. Arnett.”" },
    { t: 'p', text: "“Tuesday. Somebody’s driving it down. Don’t you dare buy a cake, Wesley.”" },
    { t: 'p', text: "Kelsey, whose eyes had closed sometime during *Hi, whole lounge,* said without opening them, “He wasn’t gonna.”" },
    { t: 'p', text: "“I’m talking to *him.*”" },
    { t: 'choice', id: 'e10m8_pam', style: 'dialogue', prompt: "*Pam Arnett, on speaker, from Franklin.*", options: [
      { tag: 'Yes, ma’am', text: "“Yes, ma’am.”",
        fx: { flag: { pamSpeaker: 'maam' }, log: "Sun Mar 7. Pam said don’t you dare buy a cake. Yes, ma’am." },
        blocks: [
          { t: 'p', text: "“Yes, ma’am.”" },
          { t: 'p', text: "“Good boy,” said Pam." },
          { t: 'p', text: "From off to the left, Rick: “He’s nineteen, Pam.”" },
          { t: 'p', text: "“He’s eighteen till *Tuesday.*”" }
        ] },
      { tag: 'You don’t have to', text: "“You don’t have to do that.”",
        fx: { flag: { pamSpeaker: 'dont' }, log: "Sun Mar 7. Pam said don’t you dare buy a cake. I said they didn’t have to." },
        blocks: [
          { t: 'p', text: "“You don’t have to do that.”" },
          { t: 'p', text: "“*Hush.*” Then, away from the phone, not covering it: “He says we don’t have to.”" },
          { t: 'p', text: "Rick, from off to the left: “Tell him we know.”" }
        ] }
    ] },
    { t: 'p', text: "There was a pause on the Franklin end, the shape of a man getting up out of a recliner because it was easier than shouting. When Rick spoke again he was nearer the phone, though still not on it. He did not say it to the phone. He said it across the living room, to his wife, in the voice he used for the weather." },
    { t: 'p', text: "“Tell him he’s all right.”" },
    { t: 'p', text: "“Rick says you’re all right,” said Pam." },
    { t: 'p', text: "Wes looked at the phone on Kelsey’s palm. He thought of a porch in Franklin at fourteen degrees and a man in shirtsleeves who had not said one word to him out there, and had not needed to." },
    { t: 'p', text: "“Tell him thanks.”" },
    { t: 'p', text: "“He heard,” said Pam." },
    { t: 'if', cond: "(s['kelsey.family'] || 0) < 14", then: [ { t: 'set', fx: { stat: { 'kelsey.family': 1 } } } ] },
    { t: 'p', text: "Kelsey’s hand, holding the phone up, had begun to sag. Wes took the phone off her palm and held it himself, and she let her hand fall into her lap and did not open her eyes. She shifted down the couch, a little and then a lot, until her head was on his thigh and her knees were drawn up and the ballot had slid onto the floor." },
    { t: 'p', text: "“And your mother,” Pam was saying. “Your mother and Mamaw Jean were on the phone Thursday forty-five minutes. *Forty-five.* Jean doesn’t talk to the *pastor* forty-five minutes. About *you,* about *everything.* I asked Jean what about and she said *Oh, things,* like she’s in the CIA.”" },
    { t: 'p', text: "From his lap, without opening her eyes, Kelsey said: “*Scoreboard.*”" },
    { t: 'p', text: "“Is she asleep?” said Pam." },
    { t: 'p', text: "“Almost.”" },
    { t: 'p', text: "“She does that. She did it at her own *graduation.* Put a blanket on her. Tuesday, Wesley. Don’t eat lunch.” And then, in another voice, away, already hanging up: “*Rick,* is that the one from the—” and she was gone, and Franklin went with her." },
    { t: 'p', text: "He folded the phone shut and put it in the pocket of the sweatshirt she had on, because it was his and he knew where the pocket was. Tori had seen. She got up off the floor without a word and took the blanket off the two girls in the armchair, who protested, and came and spread it over Kelsey, from her socks to her shoulder, and tucked the edge in under her chin with two fingers, and went back to her place on the floor and blew her nose." },
    { t: 'p', text: "Kelsey slept." },
    { t: 'p', text: "She slept through the jokes and the songs and the short films she had guessed, through somebody’s mother thanked from a stage and the lounge saying *awww,* through the popcorn coming round again, with her cheek on his jeans and one hand under her face and the other hanging off the couch, palm up, the sticker turned to the ceiling. He sat with one hand on the blanket over her shoulder. Every time the lounge laughed she frowned in her sleep, as if somebody had told a joke without waiting for her, and then let it go." },
    { t: 'p', text: "It got late. Girls went up to bed in ones and twos. Somebody turned the lights off, so that it was just the television on all their faces." },
    { t: 'p', text: "Near the end, a woman went up to the stage for Best Director, and she was the first woman who ever had, and the lounge, what was left of it, knew it before the presenter had finished saying her name. They came up off the floor. They came up off the couches. They yelled. Tori wept openly into the tissues she had brought for exactly this and had been saving. Somebody in the armchair, under no blanket at all now, stood on the arm of it with both fists up and shouted “*YES*” as if a ball had gone in." },
    { t: 'p', text: "Kelsey slept through it. Her head moved a little on his leg with the noise, and settled." },
    { t: 'p', text: "A few minutes after that, Best Picture went to *The Hurt Locker,* and the lounge cheered again, less, a good honest cheer for a war movie most of them had not seen, and the ones with it on their ballots went to look at the sheet taped to the television." },
    { t: 'p', text: "Kelsey slept through that too. Her ballot was on the floor under the couch with *UP* on it, underlined three times, and a small house with balloons." },
    { t: 'p', text: "Tori looked over from the floor at the two of them, at Kelsey asleep under the stolen blanket with her hand turned up on the cushion, and wiped her eyes with the heel of her hand, and shook her head slowly with enormous tenderness." },
    { t: 'p', text: "“She’ll be so *mad,*” Tori said." },
    { t: 'p', text: "He woke her at the credits. It took a while. She sat up with the blanket round her and her hair flat on one side and looked at the television, which was showing a man sweeping up confetti on a stage, and then at him, accusingly." },
    { t: 'p', text: "“Did it win?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Did a *woman*—”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "Kelsey put both hands over her face and screamed into them, silently, the whole length of a breath. Then she took them away. “I *slept* through *history,*” she said. “On *you.* You *let* me.”" },
    { t: 'p', text: "“You were tired, captain.”" },
    { t: 'p', text: "“I was *initiated.*” She stood up with the blanket on like a cape, and looked down at him from inside it with great dignity, and took her ballot up off the floor and folded it in half and put it in the sweatshirt pocket with her phone. She would keep it, he knew. It would go in the shoebox marked STUBS with the Artcraft stubs and, now, he supposed, sooner or later, a two-dollar-and-ninety-nine-cent sticker. “Tuesday,” she said. “Don’t eat lunch. You heard her.”" },

    { t: 'card', kind: 'location', text: "Briscoe Quad · the north stair · 11:50 PM" },
    { t: 'p', text: "Sunday’s call was eleven minutes and mostly the desk’s opinion of a film about a bomb squad, which it had not seen and would not, and which it was nonetheless glad had won; it was gladder about the director, and noted that it had taken eighty-two of them." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } }
  ],
  next: 'monday_eighth'
});
