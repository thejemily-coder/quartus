// S6E10 royalties — "Royalties" — TIER-1 (Group A). sc 7, target ~1,500. No heat.
// WED Oct 27, 2010, 9:50 PM - THU 12:10 AM. Lambda Nu, third floor front. DECISIONS S6E10-6 (#ADTRASH post 1 verbatim), S6E10-B3 (the form is the player's;
//   the sentences are the same and all true), S6E10-B4 (Caroline leaves her tag, writes nothing, one dry remark by phone). REV-4: first wave only.
// Facebook Oct 2010: the poster is friends with both; Wes and Caroline are NOT friends there (she sees a comment under the post; a status of his she is shown by Reid).
// Poster: Hunter (Zeta, a junior this year; S1 "bait" cooler; at Reid's table S6E04). SURNAME "Dawes" is NEW (collision-checked; flag for the ledger).
// m4 s6e10m4_tag (leave | remove) -> s6e10Tag. c6 s6e10c6_pushback (comment | status | voice) -> s6PushBack. CALL #158 (hers), 11:40 PM-12:10 AM.
// Flags: s6AdTrash, s6Call158; calls.count +1 (-> 158). No caroline stat (frozen). NEVER: #LambdaLies/#RhoHo; Caroline commenting; Kasia posting.
PART('royalties', {
  title: "Royalties",
  location: "Lambda Nu · third floor front",
  time: 'Wed Oct 27, 2010 · 9:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The power had come back on the east side of Jordan at four in the afternoon, and every clock in the house had been wrong since. He had set the clock radio by the Hamilton. It was on WIUX, low, with ten minutes still to go of somebody else’s show." },
    { t: 'p', text: "The 3GS buzzed on the blanket. It was an email, from Facebook, which was the only way that Facebook ever got hold of him." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
      { from: 'Facebook', text: "Hunter Dawes tagged you in a post.", time: 'Wed 9:51 PM' },
      { from: 'Hunter Dawes', text: "The Taus must be getting in on the cinematic universe thing to make their own stories. Hope you're getting royalties, @Caroline Whitlock and @Wes Kincaid. #ADTRASH", time: 'Wed 9:51 PM' },
      { from: 'Facebook', text: "Reid Halloran likes this.", time: 'Wed 9:52 PM' },
      { from: 'reid', text: "LOL. ROYALTIES!! care make him split it", time: 'Wed 9:52 PM' }
    ] },
    { t: 'set', fx: { flag: { s6AdTrash: true } } },
    { t: 'p', text: "Hunter Dawes was a Zeta, a junior, the one who mixed the pink drink in a cooler with a canoe paddle. He was friends on that site with everybody that he had ever handed a cup. He had meant it kindly. He had put their two names side by side in blue, and after them a number sign and seven capitals, like something off Twitter that had wandered into the wrong building." },
    { t: 'p', text: "Under it was Reid. He had liked it inside of a minute, and then he had laughed at it in writing. Reid thought that it was funny because he thought that it was impossible. That was all there was to it, and it was there in capitals for the whole row to read." },
    { t: 'p', text: "Wes sat on the edge of the bed with the laptop open on his knees and looked at his own name with hers next to it. They were not friends on that website. They had never been. A stranger with a canoe paddle had put them in one sentence, and it was the nearest that the two names had ever stood in public." },
    { t: 'choice', id: 's6e10m4_tag', style: 'action', prompt: "Your name is in blue in a Zeta’s post, beside hers. A tag can be removed.", options: [
      { tag: 'Leave it', text: "Leave the tag where it is.",
        fx: { flag: { s6e10Tag: 'leave' }, log: "Wed Oct 27. A Zeta tagged Caroline and me in a post about the Taus. I left the tag." },
        blocks: [
          { t: 'p', text: "He left it. Taking his name down would only be something else for people to read." }
        ] },
      { tag: 'Remove it', text: "Remove your tag.",
        fx: { flag: { s6e10Tag: 'remove' }, log: "Wed Oct 27. A Zeta tagged Caroline and me in a post about the Taus. I took my tag off." },
        blocks: [
          { t: 'p', text: "He clicked *Remove tag.* His name in the post went from blue to black. It was still there. It simply no longer led anywhere. Hers stayed blue." }
        ] }
    ] },
    { t: 'p', text: "The tag was not what he owed anybody. Yesterday he had stood on a fire escape in the wind and told Piper that he would push back on this harder than he would for himself, because she had not earned any of it. She had told him what she wanted pushed. *Fight for the facts. I like the facts.*" },
    { t: 'p', text: "He had the facts. He had said them to the eggs that morning, and then to the kitchen. There were four sentences. He knew them by now the way he knew his own address." },
    { t: 'choice', id: 's6e10c6_pushback', style: 'action', prompt: "Four true sentences, for Piper’s sake. Where do they go?", options: [
      { tag: 'Push back', text: "Write them as a comment, under the Zeta’s post.",
        fx: { flag: { s6PushBack: 'comment' }, log: "Wed Oct 27. I answered the rumor in a comment under the post: I was single, I was a jerk, the Union was a coffee with a friend, my girlfriend is Piper Stroud." },
        blocks: [
          { t: 'p', text: "He wrote it under the post, below Reid’s capitals. He wrote it with the shift key, as he had written one other thing this month." },
          { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
            { from: 'wes', text: "I was single that night, and I was a jerk to somebody, and that part is mine. The Union was a coffee with a friend. My girlfriend is Piper Stroud. Leave her out of it.", time: 'Wed 10:04 PM' }
          ] },
          { t: 'p', text: "It sat there under a joke about royalties. Hunter had meant well, and now he had been corrected in front of everyone he knew. Wes was sorry for that, a little. He did not take it down." }
        ] },
      { tag: 'Push back', text: "Post them as your own status. No hashtag.",
        fx: { flag: { s6PushBack: 'status' }, log: "Wed Oct 27. I answered the rumor in my own status: I was single, I was a jerk, the Union was a coffee with a friend, my girlfriend is Piper Stroud." },
        blocks: [
          { t: 'p', text: "He did not answer under anybody’s joke. He opened the box at the top of his own page, the one that he had typed in perhaps four times in his life, and wrote it there with the shift key, as he had written one other thing this month." },
          { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
            { from: 'wes', text: "I was single that night, and I was a jerk to somebody, and that part is mine. The Union was a coffee with a friend. My girlfriend is Piper Stroud. Leave her out of it.", time: 'Wed 10:04 PM' }
          ] },
          { t: 'p', text: "There was no number sign on it. It sat at the top of his wall over a photograph of his own two hands on a fender, and it would be in three hundred feeds by midnight." }
        ] },
      { tag: 'Walk away', text: "Write nothing. “I’ll say it to faces.”",
        fx: { flag: { s6PushBack: 'voice' }, log: "Wed Oct 27. I didn't answer the rumor online. I decided to say it to every face that said it to mine." },
        blocks: [
          { t: 'p', text: "He typed the first of the four sentences and looked at it in the box. Then he held the delete key down until the box was empty, and shut the laptop." },
          { t: 'p', text: "“I’ll say it to faces,” he said, to a room with nobody in it. A comment could be read in any voice a person liked. He wanted them to have to hear it in his." }
        ] }
    ] },
    { t: 'p', text: "Every word of it was true, and it did exactly what a lie would have done." },
    { t: 'p', text: "He knew that as he knew the hour. He was not going to say so to anyone on Jordan Avenue, and his jaw was tight with it for a good while after." },
    { t: 'card', kind: 'time', text: "10:00 PM · WIUX" },
    { t: 'p', text: "The radio had changed hands on the hour. It was her voice now, the race call with the air let out of it, close and level, coming out of a plastic box beside his bed. She did the weather in one line: it had been windy, and now it was less so, and that was the forecast." },
    { t: 'p', text: "“Seventeen listeners tonight,” Piper said. “Hello, new people. Whatever you came for, this is a show about songs.”" },
    { t: 'p', text: "Then she played one. She did not say another word about anything, for three hours, that was not the name of a band." },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "CORRECTIONS DESK · incoming call", time: 'Wed 11:40 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s6Call158: true } } },
    { t: 'p', text: "He turned the radio down to almost nothing and answered. He heard the stair creak under her, and a door shut softly somewhere on her end." },
    { t: 'p', text: "“Kincaid,” Caroline said. “I have been informed that I am owed royalties.”" },
    { t: 'p', text: "He laughed. He had not expected to, and it got out before he could decide about it." },
    { t: 'p', text: "“By a man with a canoe paddle,” he said." },
    { t: 'if', cond: "f.s6SecondHand === 'got'", then: [
      { t: 'p', text: "“By Mr. Dawes, in public, with a number sign. This one I am receiving first-hand, you will notice. It is a novelty.”" }
    ], else: [
      { t: 'p', text: "“By Mr. Dawes, in public, with a number sign.”" }
    ] },
    { t: 'if', cond: "f.s6e10Tag === 'remove'", then: [
      { t: 'p', text: "“You have left the franchise,” she said. “I saw the color change. I shall stay and collect.”" },
      { t: 'p', text: "“You’re leaving yours.”" },
      { t: 'p', text: "“I am leaving mine, and I have written nothing, and I do not intend to. To remove it is to answer it. That is my own case only. You had a different one, and you have someone to be careful of.”" }
    ], else: [
      { t: 'p', text: "“You left yours,” he said." },
      { t: 'p', text: "“I left mine, as you left yours. I have written nothing, and I do not intend to. To remove it is to answer it.”" }
    ] },
    { t: 'p', text: "He could hear her settle on the step. There was the small click of the pearls against something, the banister or her own cup." },
    { t: 'if', cond: "f.s6PushBack === 'voice'", then: [
      { t: 'p', text: "“I am told that you have written nothing either,” she said. “I looked. What do you intend to say, when you say it?”" },
      { t: 'p', text: "He told her. He gave her the four sentences in order, in the voice that he was going to use for them." },
      { t: 'p', text: "She was quiet through all four." }
    ], else: [
      { t: 'if', cond: "f.s6PushBack === 'status'", then: [
        { t: 'p', text: "“I have read what you wrote,” she said. “It was shown to me. He holds the telephone up a good deal lately. He thought it very decent of you.”" }
      ], else: [
        { t: 'p', text: "“I have read what you wrote,” she said. “It is under my name. I could hardly avoid it.”" }
      ] }
    ] },
    { t: 'p', text: "“‘A friend,’” Caroline said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“It is accurate.”" },
    { t: 'p', text: "The line stayed open. He could hear her breathe, and under it, very small, the same song that was playing beside his own bed. She had the show on as well. Neither of them filled the pause. She did not say that the word was a good one, and she did not say that it was not enough of one. She let it stand there as a fact that the two of them had put their names to." },
    { t: 'p', text: "“Has she seen it?” Caroline said. She did not mean the post." },
    { t: 'p', text: "“She’s been on the air since ten.”" },
    { t: 'p', text: "“Then she will see it at one.” A breath. “I hope that it is what she asked you for.”" },
    { t: 'p', text: "“She asked for facts.”" },
    { t: 'p', text: "“Then she has been given them. She strikes me as a person who checks.” It was said plainly, with nothing folded into it. “I have a nine o’clock that I have not read for, and Bernadette would like the stair. Goodnight, Kincaid.”" },
    { t: 'p', text: "“Goodnight, Whitlock.”" },
    { t: 'p', text: "It was ten past twelve. He turned the radio back up. He lay on top of the covers with his watch on and listened to the last hour of a show about songs, and seventeen people did the same, and one of them was in a house up the street." }
  ],
  next: 'thursday_coffee'
});
