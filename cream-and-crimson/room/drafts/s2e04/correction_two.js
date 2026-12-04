PART('correction_two', {
  title: "The Error",
  location: "Briscoe Quad · 4N-12, the last night",
  time: 'Fri Dec 18, 2009 · 11:47 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The room had been taken apart. The sheets were in a laundry bag in the trunk of the Accord, and he lay on the bare mattress under his coat. The desks were clear. On his there was one box, taped, with the catcher packed last and on top, and beside the box a plastic horse that was not his. The Ace hook was still in the wall. It had a lanyard on it." },
    { t: 'p', text: "Isaiah was asleep on the bottom bunk, on his side, with a game tomorrow. The watch was on." },
    { t: 'p', text: "The hall was quiet. Half the floor had gone." },
    { t: 'p', text: "Wes was on his back in the top one. He was not asleep. He was going over a parking lot the way he went over a box score, from the first pitch, and he kept getting as far as the middle of it and stopping. He was stuck on four words. He did not mind being stuck. He would get to a hatch coming down under two hands, and go back, and have her say them again." },
    { t: 'p', text: "The phone was on his chest. It lit the ceiling." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: The desk previously stated that smug was not a good look on a source. Smug was in fact a very good look on the source. The desk finds it does not care for that either. We do not regret the error.", time: 'Fri 11:47 PM' }
    ] },
    { t: 'p', text: "He laughed. It was once, out loud, in the dark, and it was out before he could do anything about it." },
    { t: 'p', text: "The bunk moved under him." },
    { t: 'p', text: "“LAUGH?”" },
    { t: 'p', text: "It came from below, with the eyes shut. It was Lincoln’s voice. The whole floor could do it by now." },
    { t: 'p', text: "“…Yeah.”" },
    { t: 'p', text: "“Mark it.”" },
    { t: 'p', text: "Isaiah was asleep again before the second word." },
    { t: 'p', text: "Wes read it. He did not read it eleven times. He read it four, and it was shorter each time. It had come from Illinois, where it was a quarter to eleven. She had driven four and a half hours, and gone into a house, and then she had sat down and filed this." },
    { t: 'p', text: "It was in the form. It gave what had been stated, and then what was in fact the case, as the desk had done last week with a word in Old French. He ran the thread up once with his thumb. Tuesday’s item was above it, one sentence long, and under that his own one word, and then three days of nothing. Now there was this. It had four sentences in it. He had never been sent four." },
    { t: 'p', text: "The fourth time he read only the third sentence. Then he read one word in it. *Either.* He lay and looked at that for a while, with the phone held up over his face in both hands." },
    { t: 'set', fx: { stat: { 'wes.belief': 1, 'caroline.tension': 1 }, flag: { correction12_18: true } } },
    { t: 'choice', id: 'e4c8_reply', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', prompt: "*The desk has corrected itself. From Illinois. It is an hour earlier there.*", options: [
      { tag: 'Received', text: "“Received.”", sms: "Received.",
        fx: { flag: { corrReply2: 'received' }, log: "Friday. Thirteen minutes to midnight. The desk does not regret the error." },
        blocks: [
          { t: 'p', text: "It was eight letters and a period. On Tuesday it would have taken him four minutes. Tonight it took as long as typing takes." },
          { t: 'p', text: "It went. Nothing came back. He found that he had not needed anything to." }
        ] },
      { tag: 'Smug', text: "“The source has no comment. The source is aware of what his face is doing.”", sms: "The source has no comment. The source is aware of what his face is doing.",
        fx: { flag: { corrReply2: 'smug' }, log: "Friday. Thirteen minutes to midnight. The desk does not regret the error." },
        blocks: [
          { t: 'p', text: "It was doing it. He could feel it, alone, in the dark, with nobody to see. He sent that, and held the phone." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk is closed.", time: 'Fri 11:51 PM' }
          ] },
          { t: 'p', text: "It had taken her a minute. It was the old sign-off. Tuesday’s item had not had it. He could nearly hear a shoulder shake." }
        ] },
      { tag: 'Either', text: "“Noted. The source does not regret it either.”", sms: "Noted. The source does not regret it either.",
        fx: { flag: { corrReply2: 'either' }, log: "Friday. Thirteen minutes to midnight. The desk does not regret the error." },
        blocks: [
          { t: 'p', text: "He took her word and put it at the end of his own sentence, where she had put it at the end of hers. He sent it. Then he lay with the phone on his chest and counted the building’s noises." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Noted.", time: 'Fri 11:54 PM' }
          ] },
          { t: 'p', text: "It had taken her three minutes. It was one word, and it was his. She had handed it back with a period on it." }
        ] },
      { tag: 'Hers', text: "Don’t reply. Let Illinois have the last word.",
        fx: { flag: { corrReply2: 'none' }, log: "Friday. Thirteen minutes to midnight. The desk does not regret the error." },
        blocks: [
          { t: 'p', text: "He left it. It was the best thing anybody had ever said about his face. It was in writing. It would be there in the morning." }
        ] },
      { text: "“Which of those don’t you care for? …Yet?”", cond: "false",
        lockedHint: "She said two words on Tuesday. He has both. Asking for a third would be a way of not believing the first two." }
    ] },
    { t: 'p', text: "He did not call her. He put the phone under the pillow, as he had done at eleven years old with a flashlight and a paperback. He lay on a bare mattress in a room with nothing on its walls, and he was grinning at a ceiling he could not see." },
    { t: 'p', text: "In the morning the building closed. There was a box to carry down, and a girl on a curb who wished to be driven toward something, and a table at the end of the day with nine chairs. He had all of that. He had this as well." },
    { t: 'p', text: "Down in the wall, on one or two, the pipes began." }
  ],
  next: 'load_out'
});
