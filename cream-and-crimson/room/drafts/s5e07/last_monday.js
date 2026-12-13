// S5E07 last_monday — "The After" — TIER-1 · explicit (Hannah NIGHT 6, the last in Carmel). Mon Aug 16, 2010, 9:30 PM. sc 8 of 26. Group C. Cap 2,200.
// The Reyes basement, Morse Reservoir, Noblesville; the side door propped with one of the two boxes, now built; the tape gun on the stairs;
//   the oatmeal sectional; the mirror over the treadmill with the card in it: *me: 6.*
// USER BEAT (DECISIONS S5E07 Q3): he tells her about the State Fair first thing (she already knew there would be one: Speedway, by rule).
// E6 read (§1.5 #1; real save: s5e6Road 'call'): s5e6Road (call | text | monday). call: nothing retold; one line. text: the gate kiss first thing ("A girl from
//   DePaul kissed me at a gate. That was all of it."), then the hill as one fact. monday: the gate kiss first thing, then the hill whole, in
//   order, fact only (never the promise, never her words). She files all of it without grading. Non-call paths set s5HannahKnowsGateKiss
//   and s5HannahHillTold; the call path sets s5HannahHillTold too (she was given the hill fact on the I-65 call; E6 set only the kiss flag).
// m5 s5e07m5_fairtold (first | asked) -> s5e7FairTold. E6 read (§1.5 #9; real save: s5e6Quiet 'order'): how he opens the Fair, per s5e6Quiet (order | word | watch;
//   the *watch* opening starts from the ring-toss object per s5PiperFair). Content after the opening is identical and matches sc 5 as written:
//   the question, the answer, rule five, "She watched the wheel go round first."
// Pulse: before 68 (it was 70 on Aug 2); the after is counted on his neck and withheld ("Tomorrow. With the other one."); sc 9 pays 94.
// Deviation: her pulse line is "That's a summer of steel." (not "You've had a summer."), so as not to pre-echo Whitney's sc 20 "Somebody's had a summer."
// NEVER: "I love you"; tears; Piper's name; grading; the word "goodbye"; the column fight; "last" said aloud; Caroline's name.
// Flags: s5HannahNight6, s5e7FairTold, s5HannahHillTold (all paths); non-call paths: s5HannahKnowsGateKiss.
PART('last_monday', {
  title: "The After",
  location: "Noblesville · the Reyes basement, Morse Reservoir",
  time: 'Mon Aug 16, 2010 · 9:30 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The side door was propped open with a moving box. It was one of the two flat ones from the start of the month, built now and taped along every seam, with *BOOKS — HEAVY* on the side in her small blue capitals and a second line under it, smaller: *(lift w/ legs)*. The tape gun sat on the third stair down, where the next person to use it would trip over it, which was where she always left things she meant to use again." },
    { t: 'p', text: "The basement was the same. The brown carpet, the oatmeal sectional with its far end still on a gallon can of paint, every tube on. The treadmill, and over it the mirror, and in the corner of the frame the white card with the soft corners and the four characters on it that had been there since May. The other flat box was still flat, against the wall. Hannah was sitting on the sound end of the sectional in running shorts and his old blue flannel with the sleeves rolled, and her feet up, and a mug of something on her knee." },
    { t: 'p', text: "“Shoes,” she said." },
    // E6 read (§1.5 #1): s5e6Road. call: nothing retold. text: the gate kiss first thing, then the hill as one fact.
    //   monday: the gate kiss first thing, then the hill whole, in order, fact only. She files it without grading in every version.
    { t: 'if', cond: "f.s5e6Road === 'text'", then: [
      { t: 'p', text: "He did not take them off. He stood on the bottom stair with the door open behind him and gave her the small one first, because it was the oldest thing he owed her and he had carried it a week." },
      { t: 'p', text: "“Before anything. A week ago Friday, in Chicago, a girl from DePaul kissed me at a gate. That was all of it.”" },
      { t: 'p', text: "Hannah took it the way she took a temperature that was normal. “Okay. Logged.” She did not ask what the girl was like." },
      { t: 'p', text: "“And Saturday she asked me not to. I didn’t.”" },
      { t: 'p', text: "There was a short silence, with the dryer going upstairs in it. She did not ask what. She had been able to do that arithmetic since the start of August. “Okay,” Hannah said. “That’s two people doing a hard thing. Shoes.”" },
      { t: 'set', fx: { flag: { s5HannahKnowsGateKiss: true, s5HannahHillTold: true } } }
    ], else: [
      { t: 'if', cond: "f.s5e6Road === 'monday'", then: [
        { t: 'p', text: "He did not take them off. He stood on the bottom stair with the door open behind him and gave it to her in order, because he had kept it a week to give it to her this way, to her face, on a step." },
        { t: 'p', text: "“Friday, in Chicago, a girl from DePaul kissed me at a gate. That was all of it.” Hannah nodded once. “Saturday night there was a hill behind a stage, and we went up it to talk, the two of us. She asked me not to. I didn’t. We came down. That’s the whole of it that’s mine.”" },
        { t: 'p', text: "Hannah held out her hand without getting up, and he came across the carpet in his boots and put his wrist in it. Two fingers. Her eyes went to the Garmin and stayed there. She did not ask what he had been asked not to do. She did not ask what the girl at the gate was like. “Okay,” she said. “Logged. Both.” She let go. “That’s two people doing a hard thing. Shoes.”" },
        { t: 'set', fx: { flag: { s5HannahKnowsGateKiss: true, s5HannahHillTold: true } } }
      ], else: [
        { t: 'p', text: "He stood on the bottom stair with the door open behind him and started on the boots, and she watched him do it with great interest, as she always had. Neither of them went back to Chicago. It had been filed at a gas pump a week ago at one in the morning, and she was not a person who pulled a chart to read it twice." },
        { t: 'p', text: "“You told me from a highway,” she said, when he had the first one off. That was all she said about it. “I’d rather that than a Monday.”" },
        { t: 'p', text: "He had given her two sentences about a Saturday, with a nozzle running, and she had counted two people in them. That was still the whole entry. She did not open it tonight to see whether it had grown." },
        { t: 'set', fx: { flag: { s5HannahHillTold: true } } }
      ] }
    ] },
    { t: 'choice', id: 's5e07m5_fairtold', style: 'action', prompt: "*Saturday. Speedway. The rule says say it.*", options: [
      { tag: 'First', text: "Tell it before his shoes are off.",
        fx: { flag: { s5e7FairTold: 'first' }, log: "Mon Aug 16. I told Hannah about the State Fair before I had my boots off." },
        blocks: [
          { t: 'p', text: "He did not wait to get the boots off. He sat down on the stair where he was and went on." }
        ] },
      { tag: 'Wait', text: "Wait for “How was Speedway.”",
        fx: { flag: { s5e7FairTold: 'asked' }, log: "Mon Aug 16. I waited for Hannah to ask how Speedway was, and then I told her about the Fair." },
        blocks: [
          { t: 'p', text: "He got both boots off and set them side by side under the stairs, toes out, and came and sat at the far end of the sectional. She let him get all the way down." },
          { t: 'p', text: "“How was Speedway,” Hannah said. It was not a question. It was the place on the form." }
        ] }
    ] },
    // E6 read (§1.5 #9): how he opens the Fair, per s5e6Quiet. order: in order. word: one word first, "Loud."
    //   watch: from the object (the ring-toss object per s5PiperFair). Same content after the opening.
    { t: 'if', cond: "f.s5e6Quiet === 'word'", then: [
      { t: 'p', text: "“Loud,” he said. She waited; two weeks ago she had been given *quiet,* and she knew the word was only the top of the report. “Saturday. Speedway, and the State Fair. That’s the sixth time.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6Quiet === 'watch'", then: [
        { t: 'if', cond: "f.s5PiperFair === 'fish'", then: [
          { t: 'p', text: "“I won a goldfish,” he said. She waited; she knew that he started from the object now, and that there was a report behind it. “Saturday. Speedway, and the State Fair. That’s the sixth time.”" }
        ], else: [
          { t: 'if', cond: "f.s5PiperFair === 'flag'", then: [
            { t: 'p', text: "“I won a flag,” he said. She waited; she knew that he started from the object now, and that there was a report behind it. “Saturday. Speedway, and the State Fair. That’s the sixth time.”" }
          ], else: [
            { t: 'p', text: "“She won me a pig,” he said. She waited; she knew that he started from the object now, and that there was a report behind it. “Saturday. Speedway, and the State Fair. That’s the sixth time.”" }
          ] }
        ] }
      ], else: [
        { t: 'p', text: "He gave it to her in order, the way he had given her the quiet one two weeks ago, because that was the method she had countersigned. “Saturday. The State Fair first, from half past two. Then Speedway after, till about half past one. That’s the sixth time.”" }
      ] }
    ] },
    { t: 'p', text: "Then he told her the part that was new, because it was the part that was hers to have by the rule: not what Speedway was like, but what had been said. Behind the Grandstand, with a concert going on over a fence, Speedway had asked him what this was going to be in Bloomington. He told Hannah what he had answered, close to word for word. The same thing it was here. Nobody keeping anything up, nobody putting a name on it. And that if it changed for him, Speedway would hear it from him first, before it was anything. Not a promise. Just the telling." },
    { t: 'p', text: "“She called it rule five,” he said. “She’s got rules.”" },
    { t: 'p', text: "Hannah listened to all of it the way she took a history, with her eyes on his face and her weight even, and her mug on her knee going cold. She did not write anything down. He could see it being written." },
    { t: 'p', text: "She asked one question. “Did she say okay,” Hannah said, “or did she say *okay*?”" },
    { t: 'p', text: "He thought about it. He went back to the fence and the gravel and the cup of ice, and he gave her the true thing, which was the only thing he had for her." },
    { t: 'p', text: "“She watched the wheel go round first,” he said." },
    { t: 'p', text: "Hannah nodded, once, slowly. She looked at him a second longer than the form required, and then she put the mug down on the carpet and did not say anything else about Speedway, and he knew she had got what she wanted out of it and that it was not his business what that was." },
    { t: 'p', text: "He asked about her week, because it was his turn, and she gave it to him in the voice she used for a shift report, flat and quick, her feet in his lap." },
    { t: 'p', text: "“Last shift was Saturday night. Eleven to seven. They’ve had me since May and on the last one they finally let me drive. Back from Westfield, empty, nobody in the box, thirty-five the whole way, the medic with his hand on the dash like his grandma.” She flexed her toes against his leg. “And at four in the morning a man in Cicero called because his wife was sleepwalking in the yard and he couldn’t get her in without waking her, and he’d read you shouldn’t wake them. So we stood in a yard in Cicero at four in the morning, three grown people in uniforms, and walked a woman in a nightgown back to her own door by talking about tomatoes. She went right in. She said goodnight to us.” Hannah looked at the ceiling tile with the stain on it. “That’s the one I’m taking down with me. Not the hip, not the chest. Tomatoes.”" },
    { t: 'p', text: "“Did they make you a card? At the station.”" },
    { t: 'p', text: "“They made me a cake. It said *KID* on it in blue. Eleven times in May they called me kid, and on Saturday they put it on a cake.” She was quiet a second. “I ate the K.”" },
    { t: 'p', text: "Upstairs the dryer buzzed and stopped. Nobody went up for it. She had a list of what was left to pack on the back of an envelope on the arm of the sectional, and he could see from where he sat that most of it was crossed off, and that the last item, at the bottom, in the same blue capitals as the box, said only *MIRROR?* with the question mark gone over twice." },
    { t: 'set', fx: { flag: { s5HannahNight6: true } } },
    { t: 'if', cond: "f.s5e6Road === 'call'", then: [
      { t: 'p', text: "“You owe me an after,” she said. “From the ninth. ‘Pulse is up’ off a gas pump isn’t a number, and I was on a rig. The ninth’s stale. I need a new before first.”" }
    ], else: [
      { t: 'p', text: "“You owe me an after,” she said. “From the ninth. The ninth’s stale. I need a new before first.”" }
    ] },
    { t: 'p', text: "She held out her hand, palm up, without looking, and he put his wrist in it. Two fingers. Her eyes on the Garmin. Fifteen seconds; she did not go to thirty." },
    { t: 'p', text: "“Sixty-eight.”" },
    { t: 'p', text: "“It was seventy.”" },
    { t: 'p', text: "“That’s a summer of steel. Your heart got the memo.” She kept his wrist a moment longer than the count needed. Then she put it back on his own knee, as if returning something she had borrowed, and stood up, and took the flannel off over her head without unbuttoning it." },
    { t: 'p', text: "She had nothing on under it. She stood in front of him on the brown carpet in her running shorts and nothing else and let him look, and she looked back, plainly, the way she had looked at him across a lot of rooms since she was fifteen. Then she got the shorts down and stepped out of them and came and stood between his knees, and put her hands in his hair." },
    { t: 'p', text: "It was slow. Neither of them had decided that; it was just what the room was tonight. She got his shirt off him and his belt open and took her time with both, and he kissed her stomach, the soft place below her navel, and lower, and she said “Mm,” and then, “There. Slower,” and he knew the rest of the sentence without her finishing it. He put his mouth on her and she held his head the way she held a head, with both hands, and let her own go back, and she was not loud, tonight, for the first time in that room. She breathed. She came with her fingers tight in his hair and her thigh trembling against his cheek and one long low sound let out through her teeth." },
    { t: 'p', text: "Her bag was on the arm of the sectional. She reached into it without looking and came out with a condom and handed it to him without a word, and watched him put it on, and then she pushed him back against the cushions and climbed onto him." },
    { t: 'p', text: "She sank down on him with her eyes open and on his and did not close them. She moved the way she did everything, unhurried, exact, as if she knew where every part of both of them was without having to look, and she did. Her hands were flat on his chest. His were on her hips and then on her back and then in her hair, which had come down. He knew her. He knew the angle and the pressure, and she knew his, and there was no finding out left to do. It was not that kind. It was the kind where you already knew, and did it anyway, slowly, because you could." },
    { t: 'p', text: "After a while she put her hand on his shoulder and turned them both, so that she was on her back on the sectional and he was over her. The far end shifted on its paint can and the treadmill, catching the light, threw a long bar of it across the ceiling, and Hannah looked up at it and laughed, once, out loud, at the treadmill, or at the paint can, or at the whole of it. Then she pulled him down by the back of the neck and wrapped her legs round him and did not laugh again. She said “Yes,” once, and “Like that,” and his name, low. She came the second time holding onto him with everything, and he came inside her a moment after with his face in her neck and her hand on the back of his head." },
    { t: 'p', text: "She did not let him move right away. When he did, she turned on her side toward him on the cushions and put two fingers under his jaw, on the side of his neck, and held them there. Her lips moved. She was counting. He watched her count. She got to the end of it and took her fingers away." },
    { t: 'p', text: "“Well?”" },
    { t: 'p', text: "“Tomorrow,” Hannah said. “With the other one.”" },
    { t: 'p', text: "She got up and turned the tubes off at the switch by the stairs, one bank at a time, until only the light over the laundry room door was left, and came back and lay down along him under the afghan off the back of the sectional." },
    { t: 'p', text: "“My parents took the boys up to Kokomo. They’re back Wednesday,” she said. She said it as a fact for the chart, the way she would have given the time of a call. It was not an invitation. It did not need to be." },
    { t: 'p', text: "He stayed. He lay on his back on the sound end with her asleep on his arm within about a minute. From there, in the light from the laundry room door, he could see the mirror over the treadmill, and in the corner of the frame the white card, and the four characters on it in her small blue hand. He had been told in May when he could ask. It was the sixteenth of August. He lay and looked at it until the light went soft on it and he could not read it any more, and he did not ask, and he did not need to. She had said tomorrow." }
  ],
  next: 'me_eight'
});
