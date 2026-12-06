// S3E05 midnight_nineteen — TIER-1 (W/C). The 12:00 item; call #23 at 12:01 (entered as Tuesday's), 8:12 on the card. calls.count 22 -> 23.
// Major e5c6_entered (bdayName entered|caroline|whitlock). "Thank you, Wes." ONLY on the caroline option, once; the Reid edge ONLY on whitlock.
// Fixed fx: caroline.bond +1 (16 -> 17, clamp: only while under the S3 stop of 18; cap 30); calls.count +1.
// Reads bday19: call -> he reads her the 1984 inch (text verbatim from house_box), inchHeld:true; book -> she finds it at page nineteen;
// print (fallback) -> nothing is said. No confession, no touch. Narration does not wink.
// POST-AIR PATCH: major e5c14_told (courtToldCaroline told|kept) at "the source’s day". kept = the shipped text (no Kelsey, no court four,
// one clause of omission). told = he reports court four plainly (Kelsey named once; one line by daniCrux, one by indict); "Received.";
// the call goes on; she comes back to it before the good night (the honk, her own voice, "Not yet." chosen as the Dec 15 / Jan 6 echo).
// told fx: caroline.bond +1 (same clamp: under the stop of 18). No wes.belief / wes.want / jealous. No "Wes" aloud in the told stretch.
// The word 'correspondent' is NOT used here (first use is Friday, friday_road): the patch lines say 'source'.
PART('midnight_nineteen', {
  title: "Entered",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Wed Feb 3, 2010 · 12:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Two minutes to twelve. He was on the step with the penny by his heel and the phone face up on his knee, and the text had been typed since he sat down. He had typed it once. He had not let himself fix it." },
    { t: 'p', text: "It was twelve words. He had thought about *Happy* and thrown it out on the walk back from Wells; it was a word for a card, and she would get a card. The desk did not deal in wishes. It dealt in what could be stood behind. So he had gone and found the one thing about the day that he could stand behind entirely, which was that it was the day." },
    { t: 'p', text: "The caged bulb hummed. Somebody on three was microwaving something at midnight and would regret it. On the lock screen the clock said 11:59 in white, and under it Tuesday, February 2, and he watched it the way he had watched a pitcher’s front shoulder for nine years, because the thing you were waiting for started there." },
    { t: 'p', text: "It turned. Four noughts and a Wednesday. He had the screen open and the thumb down before the bulb had finished its hum." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Item. A birthday reported as February 3 is accurate. No reply requested.", time: '12:00 AM' }
    ] },
    { t: 'p', text: "It went with the small sound of a page being turned somewhere else. First in. Forty people were going to sign a card at dinner. A grandmother was going to telephone at a civilized hour. He had beaten all of them by a working day, and he sat there pleased about it, as a man is pleased who has got to a door before the rest of the party." },
    { t: 'p', text: "No reply requested. He had meant it. He had the phone halfway to his pocket." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:01 AM' }
    ] },
    { t: 'p', text: "One past. One ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "A breath on her end. Somewhere below her a fire door came shut on its arm, slowly, the way that one did. She was on her stair. He could hear the concrete in it." },
    { t: 'p', text: "“The desk is nineteen. I’d like that entered.”" },
    { t: 'choice', id: 'e5c6_entered', style: 'dialogue', prompt: "*She has asked for one word. He has three ways to give it.*", options: [
      { tag: 'Desk', text: "“Entered.”",
        fx: { flag: { bdayName: 'entered' } },
        blocks: [
          { t: 'p', text: "“Entered. At twelve-oh-one.”" },
          { t: 'p', text: "“The desk had it at twelve even. The desk was reading an item.”" },
          { t: 'p', text: "“The item was timely.”" },
          { t: 'p', text: "“The item was early by the desk’s watch. The desk is having its watch looked at.”" },
          { t: 'p', text: "She had not thanked him for it, and would not. She had told him where she was standing when it came, which was the same thing with the handle on the other side." }
        ] },
      { tag: 'Warm', text: "“Happy birthday, Caroline.”",
        fx: { flag: { bdayName: 'caroline' } },
        blocks: [
          { t: 'p', text: "“Happy birthday, Caroline.”" },
          { t: 'p', text: "He had said the name to her twice before in his life. Once on a porch in November and once at the top of a new year. This made three." },
          { t: 'p', text: "There was a pause. It was a real one, the kind with nothing arranged in it. The radiator on her stair knocked twice into it and she let it." },
          { t: 'p', text: "“…Thank you, Wes.”" },
          { t: 'p', text: "It was not in the register. It was a girl on some stairs, at a minute past midnight, saying three words in her own voice. Then the register came back down over it at once, like a typewriter cover." },
          { t: 'p', text: "“The desk will note the informality and take no action.”" },
          { t: 'p', text: "“Noted.”" }
        ] },
      { tag: 'Dry', text: "“Happy birthday, Whitlock.”",
        fx: { flag: { bdayName: 'whitlock' } },
        blocks: [
          { t: 'p', text: "“Happy birthday, Whitlock.”" },
          { t: 'p', text: "“The desk accepts. The desk notes that its source was sound as to the date, which is more than can be said for certain parties who had it as the fourth.”" },
          { t: 'p', text: "She said it lightly. It went by like a car with its windows up. He had been asked on Jordan Avenue not to tell her that, and he had not told her, and it seemed there had been a roommate." },
          { t: 'p', text: "“The source checked it against a record,” he said, and left the certain parties where she had set them down." },
          { t: 'p', text: "“The desk is the record. It is glad to have been consulted.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Wed Feb 3, 12:01 AM. The desk is nineteen. Entered." } },
    { t: 'p', text: "“The item said no reply requested.”" },
    { t: 'p', text: "“The desk read that. The desk is not replying. It is placing a call on a separate matter, which happens to have arisen in the same minute.”" },
    { t: 'p', text: "“What’s the matter?”" },
    { t: 'p', text: "“It has just been entered. Do keep up.”" },
    { t: 'p', text: "“How’s nineteen?”" },
    { t: 'p', text: "“It has lasted one minute and the desk has spent it on a landing. It is early to say.” The radiator knocked. “The desk looked into what it may do today that it could not do yesterday. In the state of Indiana the answer is nothing. In Illinois it is also nothing. Twenty-one has something in it, and the desk has never been observed to wait for that. After which it is only arithmetic until one may hire a car.”" },
    { t: 'p', text: "“Twenty-five.”" },
    { t: 'p', text: "“You see. Years of no occasion at all.”" },
    { t: 'p', text: "“Anybody get there ahead of me?”" },
    { t: 'p', text: "“The roommate got there before nine, which the desk has ruled does not count, since it was not yet the date. She left a thing on the desk’s pillow before she carried a chair to a library. It is wrapped in the Sunday comics. It is a jar of honey from LaGrange County. The card reads, in full: ‘For your throat. You use it a great deal.’”" },
    { t: 'p', text: "He laughed. “She’s not wrong.”" },
    { t: 'p', text: "“She is never wrong. It is very tiring in a small room.” He could hear that she had the card in her hand. “Otherwise the source is first. The desk says so because he will have wondered, and it does not care to have him wondering on a stair.”" },
    { t: 'p', text: "He had wondered. He did not say so. He put his heel back against the riser, next to the penny, and found that he was grinning at a cinderblock wall with *prove it* written on it." },
    { t: 'p', text: "“This is Tuesday’s call,” she said. “It has run over. The desk will not have it booked to Wednesday; Wednesday has its own.”" },
    { t: 'p', text: "“Tuesday’s. Agreed.”" },
    { t: 'p', text: "“Then the desk will be examined. It is nineteen and it does not propose to be worse at this than it was at eighteen. National presidents. Five. Do not be kind.”" },
    { t: 'p', text: "He had the list folded in his coat. He did not need it. He had been asking her the dead for a week and the dead had started to stay with him." },
    { t: 'p', text: "“Nineteen-eleven.”" },
    { t: 'p', text: "“Ethel Marsh Winship.”" },
    { t: 'p', text: "“Nineteen-nineteen.”" },
    { t: 'p', text: "“Ethel Marsh Winship. She was returned. One gathers nobody else would take the minutes.”" },
    { t: 'p', text: "“Nineteen twenty-six.”" },
    { t: 'p', text: "“Ethel Corrigan Day. No relation. The desk has checked; it would have been owed an explanation.”" },
    { t: 'p', text: "“Nineteen thirty-three.”" },
    { t: 'p', text: "“Lucile Abbott Frye. Who ended the Ethels.”" },
    { t: 'p', text: "“Nineteen forty-seven.”" },
    { t: 'p', text: "“Ethel Frye Tolliver. Her daughter. The desk regrets to report that they came back.”" },
    { t: 'p', text: "He laughed, and put the back of his hand against it, because the well carried and it was past midnight on a floor with an RA. She waited. He heard her wait, and heard that she did not mind waiting." },
    { t: 'p', text: "“Five,” he said." },
    { t: 'p', text: "“Five. Enter that nineteen has made no difference. And the source’s day? The desk asks because it was looked at across a table tonight and the source appeared to have been up since the previous century.”" },
    { t: 'choice', id: 'e5c14_told', style: 'dialogue', prompt: "*She has asked about his day. Most of it was a room with a door shut.*", options: [
      { tag: 'Truth', text: "Tell her about court four.",
        fx: { flag: { courtToldCaroline: 'told' } },
        blocks: [
          { t: 'p', text: "“I lifted. I went to class.”" },
          { t: 'p', text: "Both were true. He had been at the SRSC at a quarter past five and in Ballantine by ten, and what had come between them was a room with a door shut. He had meant to leave it there. He found he could not sit on this step, on this line, and say two true things around a third." },
          { t: 'p', text: "“And in between, Dani Castellano came into the weight room and took me down the hall to a racquetball court. A quarter past five. Forty minutes. She said going in that she was going to be loud.”" },
          { t: 'p', text: "Her radiator knocked once." },
          { t: 'p', text: "“And was she.”" },
          { t: 'p', text: "“Some. That room repeats things, so I got most of it twice.”" },
          { t: 'p', text: "He looked at the cinderblock. There was no desk word for the next part, and he did not go looking for one." },
          { t: 'p', text: "“It was about Kelsey. That she deserves better than what she’s getting from me. And it was the thing Dani said in December. The same thing. She hasn’t changed her mind.”" },
          { t: 'p', text: "She knew which thing. He had reported it to her himself, the day after it was said, and had not gone on to tell her it was wrong." },
          { t: 'if', cond: "f.daniCrux === 'stands'", then: [
            { t: 'p', text: "“She said I couldn’t deny it, because I already hadn’t. I said that was so.”" }
          ], else: [
            { t: 'if', cond: "f.daniCrux === 'nothing'", then: [
              { t: 'p', text: "“She said I couldn’t deny it, because I already hadn’t. I argued about whether it mattered. I didn’t argue about whether it was so.”" }
            ], else: [
              { t: 'p', text: "“She said I couldn’t deny it, because I already hadn’t. I asked her what I was supposed to have done instead. She had an answer ready.”" }
            ] }
          ] },
          { t: 'p', text: "“I didn’t tell her she was wrong.” He heard the well take it down a floor. “Again.”" },
          { t: 'if', cond: "f.indict === 'argued'", then: [
            { t: 'p', text: "“I told her she was wrong about Kelsey. Only that part. She said she hoped so.”" }
          ], else: [
            { t: 'if', cond: "f.indict === 'asked'", then: [
              { t: 'p', text: "“At the end I asked her what better would look like. She didn’t know either.”" }
            ], else: [
              { t: 'p', text: "“She had the last word. I let her keep it.”" }
            ] }
          ] },
          { t: 'p', text: "“She says we’re still friends. That’s the day.”" },
          { t: 'p', text: "He had not said *Statement* in front of it. He noticed that only now, with all of it out and the line open. He counted, because he counted things. He got to three." },
          { t: 'p', text: "“Received.”" },
          { t: 'p', text: "It was the level voice, and it came with nothing attached. She had said the same word in January, to a Statement about a third party, and had let a day go by before she said another about it. It did not mean a thing was finished with. It meant the desk had it." },
          { t: 'p', text: "“She keeps a very good book,” she said. “The desk has thought so before.”" },
          { t: 'p', text: "“She does.”" },
          { t: 'p', text: "“The matter is taken under advisement. The desk does not rule in the same minute.” Paper moved on her end; it might have been the card that came with the honey. “And then the source went to class.”" },
          { t: 'p', text: "“Ballantine at ten.”" },
          { t: 'p', text: "“An austere program, after its first hour.”" },
          { t: 'if', cond: "(s['caroline.bond'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] }
        ] },
      { tag: 'Keep', text: "“I lifted. I went to class.”",
        fx: { flag: { courtToldCaroline: 'kept' } },
        blocks: [
          { t: 'p', text: "“I lifted. I went to class.”" },
          { t: 'p', text: "Both were true. He had been at the SRSC at a quarter past five and in Ballantine by ten, and what had come between them was a room with a door shut, and it was not the desk’s to carry on its birthday or on any other day." },
          { t: 'p', text: "“An austere program.”" }
        ] }
    ] },
    { t: 'p', text: "“There was also a muffin.”" },
    { t: 'p', text: "“There was a quarter of a muffin. The desk will not have the record inflated.”" },
    { t: 'p', text: "“And the desk’s? What’s a Wednesday got in it?”" },
    { t: 'p', text: "“A nine o’clock in a lecture hall where nobody knows it is nineteen, which the desk expects to enjoy. A house dinner and the card. A telephone call from Lake Forest at an hour chosen so as not to seem eager. And the evening is committed.”" },
    { t: 'p', text: "He knew where the evening was committed. He had been told on a sidewalk, by a man with his coat open who had got the date wrong and laughed about it. He hoped it was a good dinner. He found that he did, mostly." },
    { t: 'p', text: "“Sounds like a full paper.”" },
    { t: 'p', text: "“It is all inside pages, Kincaid. The front was at twelve.”" },
    { t: 'if', cond: "f.bday19 === 'call'", then: [
      { t: 'p', text: "He had the Morrow on the step beside him. He opened it at the back, to the thing lying flat there, and held the page up toward the bulb." },
      { t: 'p', text: "“The source has one further item, and it is not his.”" },
      { t: 'p', text: "“Whose is it.”" },
      { t: 'p', text: "“I’ll read it. *Indiana Daily Student.* Friday, February 3, 1984. Page two, bottom of the left column. It’s in a box.” He read it as it stood, in its own flat voice. “‘Correction. Because of an editing error, a date in Wednesday’s campus calendar was incorrect. The correct date is Feb. 3. The IDS regrets the error.’”" },
      { t: 'p', text: "Nothing came back. The radiator on her stair went through its whole knock, start to finish, and he heard every pipe of it." },
      { t: 'p', text: "“Where did the source obtain that.”" },
      { t: 'p', text: "“A box under a pipe.”" },
      { t: 'p', text: "“And where is it now.”" },
      { t: 'p', text: "“With the source. Until the desk may be seen collecting things.”" },
      { t: 'p', text: "He counted. He got to four." },
      { t: 'p', text: "“Then the desk has a thing on deposit.”" },
      { t: 'p', text: "“It does.”" },
      { t: 'p', text: "“An inch.”" },
      { t: 'p', text: "“One column. I measured.”" },
      { t: 'p', text: "“Of course you did.” It was the level voice, with every word put down where she wanted it; only they came a little slower than usual, as if she were setting them on something that might tip. “The desk would like it kept flat.”" },
      { t: 'p', text: "“It’s in a book.”" },
      { t: 'p', text: "“Then it is where it ought to be. The desk has nothing further on the item.”" },
      { t: 'p', text: "He shut the Morrow on it. He had not given her anything. Nothing had changed hands, and nobody on either stair could have been seen doing it. He had read a date out of an old newspaper, down a telephone. He thought it was probably the best thing he had read aloud all year." },
      { t: 'set', fx: { flag: { inchHeld: true } } }
    ], else: [
      { t: 'if', cond: "f.bday19 === 'book'", then: [
        { t: 'p', text: "“The desk will close on its own forty, as it does. It can be heard without a prompter.”" },
        { t: 'p', text: "There was paper on her end. It was the handbook; he knew its covers by ear now. It opened where it always opened. He heard the page go flat under her hand." },
        { t: 'p', text: "He heard her stop." },
        { t: 'p', text: "It was not a pause. A pause had a shape, and she chose it. This was only a line with nobody on it. He did not count, and it was six seconds anyway, which on that line was a very long time. Her radiator knocked. On three, the microwave finished and said so." },
        { t: 'p', text: "“The desk has found an insertion in its handbook.”" },
        { t: 'p', text: "“Has it.”" },
        { t: 'p', text: "“The desk did not make it.”" },
        { t: 'p', text: "“No.”" },
        { t: 'p', text: "The paper moved once. He thought, from the sound, that a card had been lifted and set back down." },
        { t: 'p', text: "“It is cut straight.”" },
        { t: 'p', text: "She said nothing else about it. She did not ask where a thing like that was got, or by whom. She gave him 1970 through 1976 from the page, in order, in the voice she used for lists, and he did not correct her because there was nothing to correct." }
      ], else: [
        { t: 'p', text: "He said nothing else. Before it was light there would be some thousands of newspapers on a loading dock at Ernie Pyle Hall, tied in bundles, with twelve words and a page number on an inside page of every one, and she did not know it. He had the sentence in his mouth twice. *Read the classifieds.* He kept it there. A thing told ahead was a thing handed over, and he had gone to some trouble to hand her nothing. She would find it or she would not. Ruth Ann read everything." },
        { t: 'p', text: "“The source sounds pleased with himself.”" },
        { t: 'p', text: "“The source is tired.”" },
        { t: 'p', text: "“Both may be entered.”" }
      ] }
    ] },
    { t: 'if', cond: "f.courtToldCaroline === 'told'", then: [
      { t: 'p', text: "He thought that was the call. He had his heel off the riser." },
      { t: 'p', text: "“Kincaid. The desk took a matter under advisement.”" },
      { t: 'p', text: "“It did.”" },
      { t: 'p', text: "“It has finished. It finds as follows.” She read it out level, each word set down square. “That the source was told a thing in a racquetball court, at an hour when nobody is at his best, and did not say it was wrong. That this makes twice. And that he is plainly finding it heavy going, and has not tried to make it lighter by saying what was not so.”" },
      { t: 'p', text: "It was a finding, in the voice for findings. But he had been listening to that voice since the twentieth of December, and under the level of it something had got loose and was enjoying itself." },
      { t: 'p', text: "“I got yelled at for forty minutes in a room with an echo,” he said. “The desk is reading it back like a box score it liked.”" },
      { t: 'p', text: "What came down the line was not a word. It was the goose, one note of it, loud and with no manners at all, and it was off down a flight of her stair before she had a hand over it. He kept still and let her get it back." },
      { t: 'p', text: "She got it back. It took her longer than it usually did. When she spoke again the desk was not on the line, and nothing in the sentence had been arranged before it was sent. It was her own voice. He had heard it a handful of times. It was not quite steady." },
      { t: 'p', text: "“I’m sorry it’s harder for you because of me. I am.” She stopped. “I’m not sorry about any of the reasons it’s harder. I can’t make myself be.”" },
      { t: 'p', text: "She had never made him an apology, and he did not think she was making one now. She was sorry about what it cost him. She was keeping what had run it up." },
      { t: 'p', text: "He did not answer. She had not finished. He heard her start the next thing and leave off, and breathe, and take hold of it again from the other end." },
      { t: 'p', text: "“I’d like to say it’s mutual, but it’s not.”" },
      { t: 'p', text: "He had a concrete step under him and a wall at his back, and it went through him anyway." },
      { t: 'p', text: "“You haven’t made mine more difficult, you’ve made it better.”" },
      { t: 'p', text: "It came fast and all on one breath, like a thing that would not get said if she slowed down. Then the register came back over it. He heard it come." },
      { t: 'p', text: "“Don’t let it go to your head. It’s unbecoming of a source.”" },
      { t: 'p', text: "He said nothing at first. It was going to his head. It was going there by way of everywhere else, and he let it, for the length of one knock of her radiator, before he trusted himself with a sentence." },
      { t: 'p', text: "“The source has found that difficult and better aren’t mutually exclusive in his experience.”" },
      { t: 'p', text: "Nothing came back. She had not gone; he could hear her breathing, which she did not as a rule let a telephone have. Across a table he could have seen what the sentence had done. On a stair in Briscoe he had only how long it took." },
      { t: 'p', text: "“The desk…” She stopped, and he let her. “…will have more to say.”" },
      { t: 'p', text: "Then, lower, with a space on either side of it, so that he could not take it for an accident:" },
      { t: 'p', text: "“Not yet.”" },
      { t: 'p', text: "He knew where he had those two words from: this building, in December, from two inches away, and one of them given back to her in January. She knew it too. She had not come by them by chance." },
      { t: 'p', text: "“Received,” he said." }
    ] },
    { t: 'p', text: "The fire door below her went again. Somebody else in that building was out late; he heard her wait until the steps had gone the other way." },
    { t: 'p', text: "“The house wants its pledges in their rooms at midnight,” she said. “The desk is on a stair in its socks, and it is out of bounds by eight minutes on its own birthday. It has checked how that feels. It is not going to tell the house.”" },
    { t: 'p', text: "“The source won’t either.”" },
    { t: 'p', text: "“The source has never told a house anything. It is rather the point of him.” A step scraped; she had stood up. “Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*8:12*" },
    { t: 'p', text: "He sat a minute. It was the third of February and had been for nine minutes, and he had been on the telephone for eight of them. Down the well the bulb on two flickered and held." },
    { t: 'if', cond: "f.courtToldCaroline === 'told'", then: [
      { t: 'p', text: "Dani had stood in a white room and told him what he was, and not twenty hours later the person it was about had gone and borne her out down a telephone. He knew whose case that made, and that he would have to look at it in daylight. But she had said *Not yet,* on purpose, in the two words she knew he had kept; and a thing that is not yet is a thing that is coming. He sat on the step and was happy, plainly and all the way through." }
    ] },
    { t: 'p', text: "He looked at the penny. Heads up, since September. He did not touch it. A friend had turned nineteen and had wanted it written down, and of everybody she knew she had wanted it written down here. He thought that was a good thing to be for a person. He thought it without any trouble at all." },
    { t: 'p', text: "He went up." }
  ],
  next: 'cut_nineteen'
});
