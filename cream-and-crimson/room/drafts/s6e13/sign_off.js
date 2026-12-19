// S6E13 sign_off — "Sign-Off" — TIER-1 (Group A; THE GUILT BEAT, Piper; never excused). sc 13, target ~1,000 on any path.
// WED Nov 10, 2010, 9:40-10:58 PM. Lambda Nu, third floor front. DECISIONS S6E13-10: he listens to Piper's WIUX show ALONE; she is good,
//   herself, nothing aimed at him; he turns it off before the eleven o'clock call. NO CONTACT of any kind.
// REVISION NOTES GOVERN: REV-1 the dip about a dinner is CUT (the dinner is Thursday; Wednesday is a good-mood night going to the honest one);
//   REV-7 Reid's post W8-6 TAGS Wes and lands on his wall: Gabe reads it here, once, with W8-7 and W8-8 (17A, VERBATIM). Wes is OFF FACEBOOK.
// No song title or artist on her show; no dedication; no coded song; she does not mention the breakup; he does not call in; no self-forgiveness.
// m11 s6e13m11_radio (off | song) -> s6e13Radio. Effect: s6PiperShow.
PART('sign_off', {
  title: "Sign-Off",
  location: "Lambda Nu · third floor front",
  time: 'Wed Nov 10, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At twenty to ten Gabe came up both flights with the laptop open on his forearm, and stood in the doorway. He did not come in. He never came in to read. He read from the door, like a man who had come about the gas." },
    { t: 'p', text: "“You’re tagged in one,” Gabe said. “Your name’s blue. That puts it on your wall, so it’s yours, so I’m reading it. Reid Halloran. Twelve forty-eight this afternoon.”" },
    { t: 'p', text: "***Attention ladies of Bloomington: Brother Kincaid is a free agent and it is officially rebound season. Form an orderly line. I’m screening.***" },
    { t: 'p', text: "“I was at the table,” Wes said. “He wrote it out loud.”" },
    { t: 'p', text: "“Then you’ve heard it. It has thirty-eight likes. One of them is his mother’s.” Gabe scrolled. His voice did not change. It never did. “Brett Kiefer. Theta Mu Xi. One-fifteen.”" },
    { t: 'p', text: "***Halloran is taking applications for his own girlfriend’s boyfriend. You can’t make this up. We don’t have to. #LambdaLies***" },
    { t: 'p', text: "Wes’s stomach turned over, once, all the way." },
    { t: 'p', text: "“Colby Ackley. One thirty-two.”" },
    { t: 'p', text: "***Kiefer has now been wrong in three different hashtags. That’s range. #ADTRASH***" },
    { t: 'p', text: "“Halloran liked that one. Nobody picked the Kiefer one up. It lasted seventeen minutes.” Gabe closed the laptop on his arm. “That’s the day. Dell’s board says nine.”" },
    { t: 'p', text: "He went back down. Wes listened to him go. It had been a joke. It had been thrown as a joke, and it had landed as one, and a Zeta had buried it inside twenty minutes. He sat on the edge of the bed until his stomach had come back to where it lived." },
    { t: 'p', text: "Then he shut the door." },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "He wound the Hamilton at ten. He gave it twenty turns. For three weeks somebody had said good night to that watch by name, and he had handed it over to be said good night to. He did not look at it for longer than it took to wind." },
    { t: 'p', text: "The clock radio was on the desk. He had not touched the dial since last Wednesday, and it was still on 99.1, where the student station lived. He turned it on, low, and sat down on the floor with his back against the bed frame." },
    { t: 'p', text: "Somebody else’s show ran out. There were four seconds of nothing. Then it was her." },
    { t: 'p', text: "It was the booth voice, close and level, with the laugh under it, where it had been every Wednesday in October. She gave the name of the show and the hour. She gave the weather in one line. It was mild, and it would be mild tomorrow." },
    { t: 'p', text: "“I count three of you tonight,” Piper said. “Maybe four. Hi.”" },
    { t: 'p', text: "She played a record." },
    { t: 'p', text: "She was good. She was as good as she had been last week. He had half expected her to be a little off. He saw now that he had expected it for his own sake, and that it was a shabby thing to have expected. She talked for thirty seconds about why somebody had left a mistake on a record on purpose, and it was funny, and it was true. He would have texted her about it eight days ago." },
    { t: 'p', text: "He listened for himself in it. He did not want to, and he did it anyway, for twenty minutes, as a man checks a coat for a wallet that he knows is not there. He listened for a song that meant something, or a title with an edge on it, or one dry word about tracks. There was nothing. Nothing in the hour was aimed at him. She did not sound careful. She sounded like a girl doing a radio show for four people." },
    { t: 'p', text: "He understood, at about twenty past, that this was her being kind a second time. The first time she had written the friendly version herself and posted it. This time she had a microphone and a town, and she was saying nothing into it, on purpose, every minute." },
    { t: 'p', text: "He had told her on the first of October, before anything, that there was somebody. He had leaned on that sentence since Sunday, whenever the morning came back. *I warned her. She said so herself.*" },
    { t: 'p', text: "Tonight he put his weight on it and it did not hold. He had told a person that there was a hole in the floor. That did not make it a smaller hole. He was the one who had dug it, and then he had walked her across the room." },
    { t: 'p', text: "She had given him the best month of dating that he had ever had. He could say that plainly, because it was only true. For that she had got a mark on a shoulder on a Sunday morning, after carrying two coffees up two flights. Then she had got the job of writing the kind version, because nobody else in it had the standing to." },
    { t: 'p', text: "He was happy this week. He had been happy since Saturday, and he had been happier since last night in a basement. It was real. He had turned it over enough to know that. And part of it had been paid for out of her pocket, and she had not been asked." },
    { t: 'p', text: "He did not try to make those two things into one thing. He did not tell himself that she would be fine. He did not know that, and it was not his to say. He let them both stand in the room with the radio on, and he sat between them." },
    { t: 'p', text: "At three minutes to eleven she came back on, and said what the last two had been, and that the phones were open. She said that somebody out in Ellettsville was surely warming up. He could hear her smiling at it. Then she started another record." },
    { t: 'choice', id: 's6e13m11_radio', style: 'action', prompt: "10:58. The eleven o’clock caller is two minutes off. Your hand is on the dial.", options: [
      { tag: 'Now', text: "Turn it off. Now.",
        fx: { flag: { s6e13Radio: 'off' }, log: "Wed Nov 10. I listened to Piper's show alone for an hour. She was good, and none of it was about me. I turned it off before eleven." },
        blocks: [
          { t: 'p', text: "He turned it off in the middle of the first verse. The room went quiet all at once. He had not earned the end of the song, and he did not wait for it." }
        ] },
      { tag: 'Wait', text: "Let the song finish. Then off.",
        fx: { flag: { s6e13Radio: 'song' }, log: "Wed Nov 10. I listened to Piper's show alone for an hour. She was good, and none of it was about me. I let the last song finish and turned it off before eleven." },
        blocks: [
          { t: 'p', text: "He let the song finish. She had picked it, and it seemed wrong to cut it off. It was a short one. He turned the dial before she could come back on and say anything, and the room went quiet." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6PiperShow: true } } },
    { t: 'p', text: "He did not text her. He did not write anything down. There was nothing that he could send her that would not be for himself." },
    { t: 'p', text: "He got up off the floor and put his jacket on. He was expected a little after eleven, on the seventh floor of a tower at Forest, by somebody to whom he had promised the real version, in person. He owed it to her. He found that he wanted to tell it." },
    { t: 'p', text: "*Bring nothing,* she had said. He checked his pockets. He had his keys and his phone. He went down the stairs with nothing." }
  ],
  next: 'the_real_version'
});
