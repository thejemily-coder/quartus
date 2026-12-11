// S4E12 the_bench — "The Fourth" — TIER-1 (Ruth Ann) — SET PIECE — heat 1.
// The Read Center, the bench by the bike racks. Wed May 5, ~1:54–2:35 PM. Daylight, sober, plain. Wes, Ruth Ann.
// Sully's *82.* on the walk over. Gray dress; every pin right; no book. He sits a hand's width off (his choice of Apr 25).
// HER SPEECH, in order: (1) last night was good, entered first; (2) she is stopping; (3) she thought she could be the one who did not
// mind, and she does not; c5 s4e12c5_bench (finish | interrupt | racks), she finishes on all; (4) not blind; they look at each other;
// good people who will not act; (5) she watched whether SHE would mind and never whether CAROLINE would (a count of the wrong thing
// since January; NO number from her); (6) last night she saw it; eleven days; "It is eight. I did not need eight."
// Wes interior, once: ninety-three calls. c6 s4e12c6_fourth (fingers | flat | laugh): on ALL, the FOURTH girl / Caroline Whitlock /
// with the same guy this entire time; the laugh that is not funny. Her reply, late and dry (four is more than a pattern needs; a
// book for the line). Unhurt: "about the size of a good week." Friends (the Tuesday table if Mr. Zhou reconvenes; the pie plate).
// Q17: she will tell Caroline herself and is late with it; she asks nothing of him. "Good afternoon, Wesley." NO TOUCH.
// Q1 interior: he believes her; it hurts worse; he texts no one.
// NEVER: "broke up"; tears; anger; "not yet"; advice; "in love" from her; him defending himself; "seventy-nine"; a call number
// from her mouth; a hug or handshake.
// Flags: raEnded:'may5', fourthGirlLine, s4e12Bench, s4e12Fourth, believesSheMinds, raWillTell, toldNobody. Stats: ruthann.bond +1 (21).
PART('the_bench', {
  title: "The Fourth",
  location: "The Read Center · the bench by the bike racks",
  time: 'Wed May 5, 2010 · 1:54 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She had sent for him by text, at 8:41 that morning, from the flip phone she held like a thermometer. *Wesley. The bench at two, if you are free. I have an examination first. R. A. Yoder.* She signed her texts. He had read it in bed and grinned at the ceiling." },
    { t: 'p', text: "He walked over a few minutes early. It was the first properly warm day of the week, and the campus had the windows open. A father was carrying a futon frame out of Teter on his back, like a man in a parable. Wes checked the time on his phone crossing Jordan, and the morning’s other message was still sitting above hers." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "82.", time: 'Wed 5:15 AM' },
      { from: 'wes', text: "82.", time: 'Wed 5:16 AM' }
    ] },
    { t: 'p', text: "He felt all right. He noticed it as he would have noticed that a tooth had stopped hurting. He had slept. And a girl who had told him last night whose doing her good sleep was wanted him on a bench at two, probably to report on the kidneys." },
    { t: 'p', text: "She was there already, in the middle of it." },
    { t: 'p', text: "Gray dress, the cream cardigan, her knees together. Her hair was pinned, and every pin was right. He looked for the loop low on the left and it was not there. Her hands were folded in her lap, and they were empty. It took him until he was nearly at the bench to work out what was missing. For the first time since September she had not brought a book." },
    { t: 'p', text: "“Good afternoon, Wesley.”" },
    { t: 'p', text: "He sat down where he had sat on the twenty-fifth of April, with a hand’s width of green slats between his leg and her skirt. She looked at the gap. She did not say that it was what she would have chosen." },
    { t: 'p', text: "“How’d it go?”" },
    { t: 'p', text: "“It was pharmacology. The kidneys were asked for, and I had them.” She was looking out over the bike racks. “I have a thing to say. I chose not to say it before the examination, for my own sake. I am telling you that it was for my own sake, so that you do not think it was for yours.”" },
    { t: 'p', text: "Something in his chest went still, as it used to when a pitcher shook him off twice." },
    { t: 'p', text: "“Last night was good,” Ruth Ann said. “I am not sorry for any part of it. I would like that entered first, ahead of the rest, so that it is not buried under it.”" },
    { t: 'p', text: "“It’s entered.”" },
    { t: 'p', text: "“Thank you.” She turned her head and looked at him directly, as she did when she had decided a thing. “I am stopping.”" },
    { t: 'p', text: "A bicycle went by on the walk, ticking." },
    { t: 'p', text: "“The talking. I am stopping it as of this bench. I looked for a gentler word this morning and there is not one, so I have used the plain one.”" },
    { t: 'p', text: "He heard it. It was perfectly clear. He sat in the sun with his hands on his knees." },
    { t: 'p', text: "“Okay,” he said. It was not an answer. It was a noise, to show he was still on the bench." },
    { t: 'p', text: "“You need not say anything yet. There is more of it, and you may want the whole before you answer. I would.”" },
    { t: 'p', text: "“I told you under that lamp that I had decided anyway,” she said. “I had. I knew whose name it was before you said it. I thought that I could be the one who did not mind. I gather that every girl before me has minded, how it is with you and Caroline, and I looked at it squarely, and I thought: I do not have to.” Her thumbs moved once against each other in her lap. “And I do not. I have checked. I checked again at eleven o’clock this morning, when the examination was out of the way and there was room. I do not mind it.”" },
    { t: 'choice', id: 's4e12c5_bench', style: 'action', prompt: "*“I do not mind it.”*", options: [
      { tag: 'Wait', text: "Let her finish.",
        fx: { flag: { s4e12Bench: 'finish' }, log: "Wed May 5, the bench at Read. Ruth Ann had a thing to say. I let her finish it." },
        blocks: [
          { t: 'p', text: "He did not say anything. She had it in an order. He could see that. She had come out here without a book so that she could keep both hands on it." },
          { t: 'p', text: "She saw him decide to wait, and inclined her head an inch, as to someone who had held a door." }
        ] },
      { tag: 'Interrupt', text: "“Then why—”",
        fx: { flag: { s4e12Bench: 'interrupt' }, log: "Wed May 5, the bench at Read. Ruth Ann had a thing to say. I started to interrupt. She finished it." },
        blocks: [
          { t: 'p', text: "“Then why—”" },
          { t: 'p', text: "“I am coming to it,” said Ruth Ann. She was not sharp about it. “It is two sentences from here. I have them in an order, Wesley, and I would ask you to let me keep it. I did not bring a book. This is all that I am holding.”" },
          { t: 'p', text: "He shut his mouth." }
        ] },
      { tag: 'Look away', text: "Look at the bike racks.",
        fx: { flag: { s4e12Bench: 'racks' }, log: "Wed May 5, the bench at Read. Ruth Ann had a thing to say. I looked at the bike racks. She finished it." },
        blocks: [
          { t: 'p', text: "He looked at the bike racks. A girl in scrub pants was down on one knee at the far one, fighting a U-lock that had rusted shut over the winter. She had been at it since before he sat down, and she was losing." },
          { t: 'p', text: "“You may look at the bicycles,” Ruth Ann said. “I would, in your place. I am going to finish all the same.”" }
        ] }
    ] },
    { t: 'p', text: "“I am not blind,” she said. “I have two eyes. I told you so under that lamp. I have seen how the two of you look at each other. I saw it under a grandstand from eighteen inches, in the rain. I have also seen that you are good people, both of you. She has given her word to someone, and you will not ask her to break it, and so neither of you is going to do anything about it. I would not have kissed a man who I thought would. I would not room with a woman who I thought would. I believed that settled the matter. Two people who will not act are, for my purposes, two people who are not acting.”" },
    { t: 'p', text: "“So I watched one thing. I watched whether I would mind. I was very careful about it. I have kept a count since January of a thing that I could hear across a room, to learn whether the figure would ever trouble me. It never did. It was the wrong thing to count. I will not be keeping it any longer, and I will not give you the figure, because it measures nothing.”" },
    { t: 'p', text: "She stopped. When she went on her voice was the same, but she said it more slowly." },
    { t: 'p', text: "“In all that time I did not once watch whether Caroline would mind. It did not occur to me that she was a party to it. I told her, and she said ‘Good,’ and I take a person at her word. I have told you that also.”" },
    { t: 'p', text: "“Last night I came home, and I saw it.”" },
    { t: 'p', text: "“Saw what?” he said. It got out before he could stop it." },
    { t: 'p', text: "“I am not going to tell you. It was hers. She did not mean it to be seen, and I will not carry it out of that room.” A half second. “I will say that I did not have to look for it.”" },
    { t: 'p', text: "“And once I had seen it, I could not find how I had missed it. It was as plain as the way the two of you look at each other. It had been that plain for eleven days. I lay awake and I went back over them, one at a time, and I counted.”" },
    { t: 'p', text: "The girl at the far rack got the lock open, and said a word, and looked round to see who had heard." },
    { t: 'p', text: "“It is eight,” said Ruth Ann. “I did not need eight. One would have done, if I had been looking in the right direction.”" },
    { t: 'p', text: "“Eight what?”" },
    { t: 'p', text: "“Eight occasions. I have them written down, each with its name. I will not read them to you. Seven of them I watched happen, with these eyes, and took for something else.” A half second. “That is the part for which I have not forgiven myself. I expect to by Friday.”" },
    { t: 'p', text: "“She minds, Wesley. I do not know what she means to do about minding it. I am not certain that she knows. That is hers as well. But I share a room with her, and I will not be the thing she is minding. I find that I do not wish to be that to anyone, even where I had every right.”" },
    { t: 'set', fx: { flag: { raEnded: 'may5' } } },
    { t: 'p', text: "He knew what could be heard across that room. He had been the other end of it. Ninety-three calls, by his own count, a few minutes before midnight. Since January she had sat through her share of them, eight feet from one end of the line, with a book and a pen. And it was never the number of calls." },
    { t: 'p', text: "He ought to have said something decent then. He knew several decent things. What came up instead had been sitting in him since a loading dock in December, and it came up all at once." },
    { t: 'choice', id: 's4e12c6_fourth', style: 'dialogue', options: [
      { tag: 'Count', text: "Count them on your fingers. “You know you’re the *fourth* girl—”",
        fx: { flag: { fourthGirlLine: true, s4e12Fourth: 'fingers' }, log: "Wed May 5, the bench. I counted them on my fingers for Ruth Ann: Dani, Hannah, Kelsey, her. The fourth girl to say it was Caroline." },
        blocks: [
          { t: 'p', text: "He held up his right hand between them, the bad one, and took hold of the first finger." },
          { t: 'p', text: "“Dani,” he said. “December. On a loading dock.” The second finger. “Hannah. In a basement, with the lights on.” The third. “Kelsey. On a set of steps, loud.” He looked at the fourth finger for a moment before he took it. “You.”" },
          { t: 'p', text: "“You know you’re the *fourth* girl to tell me she can’t be with me because of Caroline Whitlock? Who has been with the same guy this entire time?”" },
          { t: 'p', text: "Then he laughed. It was not a funny laugh. It came out of him too high and went on a second too long. He heard it as you hear your own voice on somebody’s answering machine, and he did not think it was his." }
        ] },
      { tag: 'Flat', text: "Say it flat. “You know you’re the fourth girl—”",
        fx: { flag: { fourthGirlLine: true, s4e12Fourth: 'flat' }, log: "Wed May 5, the bench. I told Ruth Ann, flat, that she was the fourth girl to say it was Caroline." },
        blocks: [
          { t: 'p', text: "He said it to the bike racks, in the voice he would have used to read out a box score." },
          { t: 'p', text: "“You know you’re the fourth girl to tell me she can’t be with me because of Caroline Whitlock. Who has been with the same guy this entire time.” He did not count them off. He did not need to, and neither did she. “Dani. Hannah. Kelsey. You.”" },
          { t: 'p', text: "Then, a moment after he had finished, he laughed. It was not a funny laugh. It came out of him too high and went on a second too long. He heard it as you hear your own voice on somebody’s answering machine, and he did not think it was his." }
        ] },
      { tag: 'Laugh', text: "Laugh first. Then say it.",
        fx: { flag: { fourthGirlLine: true, s4e12Fourth: 'laugh' }, log: "Wed May 5, the bench. I laughed, and it wasn't funny, and then I told Ruth Ann she was the fourth girl to say it was Caroline." },
        blocks: [
          { t: 'p', text: "He laughed. It got out ahead of anything else. It was not a funny laugh. It came out of him too high and went on a second too long. He heard it as you hear your own voice on somebody’s answering machine, and he did not think it was his." },
          { t: 'p', text: "Ruth Ann waited for it to be over." },
          { t: 'p', text: "“Sorry,” he said. “It’s just— you know you’re the *fourth* girl to tell me she can’t be with me because of Caroline Whitlock? Who has been with the same guy this entire time? Dani. Hannah. Kelsey. You. That’s four. I could field a relay.”" }
        ] }
    ] },
    { t: 'p', text: "Ruth Ann looked at him. She did not flinch from it. She did not laugh either, to be kind." },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“Four is more than a pattern requires,” she said. “Three would have established it.”" },
    { t: 'p', text: "Another." },
    { t: 'p', text: "“I would have liked to be told that there was a line. I would have brought a book for it.”" },
    { t: 'p', text: "That one got him. It was a real laugh this time, short, and it hurt on the way out. She looked faintly pleased, as she had on this bench ten days ago, when she told him it was a public office. It still was one. She had ended a thing on it at two in the afternoon, sober, in front of a girl with a bicycle lock, and nobody passing would have known it from a conversation about kidneys." },
    { t: 'p', text: "“Are you okay?” he said." },
    { t: 'p', text: "“I am not hurt. I looked for that as well.” She considered. “I am a little sorry. I have measured it. It is about the size of a good week. It was eleven days, in fact. I am rounding down.”" },
    { t: 'p', text: "“It was a good week.”" },
    { t: 'p', text: "“Yes. I learned a great deal, and you were kind the whole way through it, and you asked nothing twice. I do not take any of it back. I would not wish you to think that I had found something wrong with you. I found something in my own room.”" },
    { t: 'p', text: "She unfolded her hands and laid them flat on her knees." },
    { t: 'p', text: "“I would like to keep the rest. The table on Tuesdays, in the fall, if Mr. Zhou reconvenes it. The walk, when it is late. I have read section twelve again, and it makes no exception for this. And the pie plate remains mine. Your mother has ruled on it, and I do not think this reverses her.”" },
    { t: 'p', text: "“It doesn’t.”" },
    { t: 'p', text: "“Good. Then we are friends, as we were in September, and I have kissed you besides. I find that I can hold both.”" },
    { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } },
    { t: 'p', text: "“I will tell Caroline myself,” Ruth Ann said. “I have not done it yet. I have not found the sentence.” For the first time that afternoon she looked something less than certain. It sat oddly on her. “It is a difficult thing to say to a woman who has a boyfriend, that one is stepping aside for her. I do not wish to lie to her, and I do not wish to say that. So I am late with it. I am not often late.”" },
    { t: 'p', text: "“I am not asking you to keep it from her. I am not asking you to tell her. I am asking you nothing at all. You will do as you see fit, and so will I.”" },
    { t: 'set', fx: { flag: { raWillTell: true } } },
    { t: 'p', text: "She stood up. She smoothed the back of the gray dress with one hand. She looked down at the hand’s width of bench he had left, which was now only bench." },
    { t: 'p', text: "She did not put a hand on his shoulder. She did not offer him one to shake. She stood in front of him with her arms at her sides and looked at him, fully, for about as long as she had once looked at a lamp." },
    { t: 'p', text: "“Good afternoon, Wesley.”" },
    { t: 'p', text: "She went up the walk to the side door and put her card to the reader, and went in through the vestibule, the outer door and then the inner. She did not look back through either pane. Whatever she had come out to do was finished, and she was going up to lie down before supper." },
    { t: 'card', kind: 'time', text: "2:35 PM" },
    { t: 'p', text: "He stayed where he was." },
    { t: 'p', text: "He believed her. He never thought of doing anything else. Ruth Ann Yoder had seen a knee go on a girl in green from the bleachers, before the girl had told her own team. She did not get things like this wrong. She had gone home last night and seen something. She had counted to eight, and she had come out here without a book." },
    { t: 'p', text: "The first three had each told him something about himself. Dani had told him what he felt. Hannah had told him what he felt, and that she had got there first. Kelsey had told him at the top of her voice. Ruth Ann was the only one of the four who had told him something about Caroline. It was the one thing he could do nothing with." },
    { t: 'p', text: "So Caroline minded." },
    { t: 'set', fx: { flag: { believesSheMinds: true } } },
    { t: 'p', text: "He sat with that in the sun, and waited for it to feel like good news. It didn’t. He turned it over, and under it was last night at the library. She had stopped reading the returns. She had looked at the clock twice. She had asked him a statistics question that she could have answered in her sleep. And at 9:31 she had shut the laptop and said, kindly, *You will be late, Kincaid.*" },
    { t: 'p', text: "She had minded, then, sitting across from him. And she had sent him anyway, on time. She had told him the hour herself." },
    { t: 'p', text: "That was worse. It was a good deal worse. For eleven days he had read her as a person who had decided to let him go and was being gracious about it, and he had hoped he was reading her wrong. Now a girl who did not get things wrong had confirmed the half of it he could not see. It cost her something. She was paying it, and saying nothing, and putting him out the door at half past nine. He thought that was what a decided person looked like from the outside. Caroline had weighed it, and it weighed a good deal, and she had set it down all the same." },
    { t: 'p', text: "And the other half of it was on this bench. One girl had known the name from the first night and held nothing against him. He had sat here beside her with nothing to manage. She had just got up and gone inside. Tack had said on the dock that they held it, and that it was heavy, and that they set it down one at a time. He had been talking about good women. He had got that right. She had not set it down because of anything Wes had done to her. She had set it down, kindly, because of Caroline, who did not want it either." },
    { t: 'p', text: "He found that his right hand had gone round his left wrist, over the watch, and was holding on. She had wound that watch on a Wednesday. He made the hand let go." },
    { t: 'p', text: "He sat on a public office for a while. People went by with boxes. A mother asked him whether this was the door for the elevator, and he told her it was the next one, and she thanked him. He was surprised his voice worked." },
    { t: 'p', text: "He took his phone out once. *82.* was still the last thing in it. He thought about who he would tell. Hannah, who had asked for a number every Monday and been given this week’s two days ago. Tack. Isaiah, who would be back in the room by now, asleep, with a whistle round his neck. He thought about a voice at four minutes to midnight, and that was as far as he got with that." },
    { t: 'p', text: "He put the phone back in his pocket. He did not text anyone." },
    { t: 'set', fx: { flag: { toldNobody: true } } },
    { t: 'p', text: "The lamp over the bench was off, and looked small. After a while he got up and walked west, toward town, because it was the direction that had the fewest people in it who knew him." }
  ],
  next: 'across_kirkwood'
});
