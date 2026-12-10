// S4E09 cabin_porch — "In the Cold" — TIER-1 (Group A). CALL #78 (Sat Apr 17, 1:02–1:49 AM; forty-seven minutes), the cabin porch,
// Brown County; Immy asleep inside. THE CALLS STOP PRETENDING (Q10): she opens undisguised, no Item; nakedly displeased that there is
// a historian, in the desk register; he is cheered and she hears it. c3 s4e9c3_porch (named | defended | again); caroline.jealous +1
// unconditional (cap 25). The drunk call brushed, never quoted ("The desk has made this telephone call. From the other end. In snow.";
// "a sentence you never corrected" / "It stands. It was not issued in error."). POHL (Q9b): yes to the administration beat, with a
// test: a piece on spec from Bryan Hall before the semester ends; m6 s4e9m6_pohl (congrats | piece); he is the first told; trust +1
// (cap 30). FIFTH PAPER: nothing since the ninth; the twenty-seventh; "holding what it holds" (HOLD unnamed, unopened). BANTER
// (verified Fri Apr 16): the SEC sues Goldman Sachs; the May 4 primary (the box score; Tuesday's debate; Coats; "Eighteen days");
// the ash. PARTIES FOLLOW THE AIRED PAGE (S4E07/S4E08): the primary and the envelope are HIS side; hers has "a committee".
// "Entered." (NOT "Noted."). The stair brushed ("one word of a two-word sentence"). She hangs up first. IMMY'S TWO LINES are fixed
// by the sheet (verbatim); m5 s4e9m5_back (yes | sleep). NEVER: "Wes", "Not yet.", the drunk call quoted, the face, Whitney, the cabin
// asked or told, Reid's name, a goodnight with a name, Immy hurt. Her interior is never written.
// Flags: cabinPorchCall, immyKnowsCall, pohlReply 'yes' (renamed from pohlCounter: collision with S4E08's 'sent'), pohlSpec, goldmanBanter, s4e9Porch. Stats: calls.count +1 (-> 78).
PART('cabin_porch', {
  title: "In the Cold",
  location: "Brown County State Park · the last cabin on the lane, the porch",
  time: 'Sat Apr 17, 2010 · 1:02 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He dressed in the dark by feel. Jeans, and the dress shirt without the tie, and his shoes with no socks, because the socks were somewhere under the quilt on the floor. Her cardigan was over the back of the chair and would have been warmer than anything he had brought. He left it where it was and took his own jacket off the hook. Behind him she breathed slowly, with her face in the pillow and one arm flung out across the place where he had been." },
    { t: 'p', text: "The door stuck and then gave. He pulled it shut behind him until he felt the latch." },
    { t: 'p', text: "It was properly cold. The front had gone through while they were at dinner and taken the whole warm week with it, and the sky it had left was scrubbed clean and full of stars. His breath showed. The lane ran downhill between the cabins, a dozen dark roofs and one yellow porch light at the far end. Somebody down there was still laughing. Out here it smelled of woodsmoke and cold dirt." },
    { t: 'p', text: "There was one bar of signal on the east end of the porch rail and none anywhere else on the property; he had walked the whole place before dinner with the phone held out in front of him. He put his elbows on the rail and dialed." },
    { t: 'p', text: "She answered on the first ring." },
    { t: 'p', text: "“It is two minutes past one,” Caroline said. “The desk said *flexibly,* and finds that it meant it less than it thought.”" },
    { t: 'p', text: "There was no *Item.* There was no *Kincaid,* even. She had been sitting with the telephone in her hand." },
    { t: 'p', text: "“I’m on a porch,” he said. “It’s the only place with a signal.”" },
    { t: 'p', text: "“Is the historian asleep.”" },
    { t: 'p', text: "It had no question mark on it. He understood what it was asking and what it was not. She did not want to know anything about the evening. She wanted to know whether he had had to wait for someone’s eyes to close before he could ring her." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Good. I find I prefer her that way.”" },
    { t: 'p', text: "He took the phone an inch off his ear and looked at it, and put it back." },
    { t: 'p', text: "“The desk has never met her,” Caroline went on. Every word was set down in its place, as hers always were, and there was no cover over any of them. “It has formed a complete view all the same. It is not a fair view. There are no grounds for it, and the desk would be the first to rule so. It is filing it anyway. In ink.”" },
    { t: 'p', text: "“You said good. On Wednesday. You said someone ought to be keeping a record.”" },
    { t: 'p', text: "“I did. I was being gracious, and it lasted nearly two days.” A breath. “I mind the pencil, Kincaid. I’ve been minding it since Wednesday. I mind that she is funny; I’m told she’s funny. You may tell me she isn’t.”" },
    { t: 'p', text: "“She’s pretty funny.”" },
    { t: 'p', text: "“Yes. I thought she would be.”" },
    { t: 'p', text: "He was grinning at a dark lane of cabins. There was nobody to see it, and he could not have stopped it if there had been. All week people had told him, kindly, how he must be feeling. Here was the one person on earth who would not, sitting up in Bloomington at one in the morning, furious about a pencil. He put his forehead down on his wrist on the cold rail." },
    { t: 'p', text: "“You’re smiling,” she said. “I can hear it in the consonants. Stop.”" },
    { t: 'choice', id: 's4e9c3_porch', style: 'dialogue', prompt: "*She has no grounds, and has said so.*", options: [
      { tag: 'Name it', text: "“You don’t like her.”",
        fx: { flag: { s4e9Porch: 'named' }, log: "Sat Apr 17, 1 AM, a cabin porch. She was not pleased about my date and did not hide it. I said: you don't like her." },
        blocks: [
          { t: 'p', text: "“You don’t like her,” he said." },
          { t: 'p', text: "“I don’t like her.” It came straight back, and it was flat. “There. The desk has said a plain thing twice this month and it’s becoming a habit.”" },
          { t: 'p', text: "“You’ve never laid eyes on her.”" },
          { t: 'p', text: "“That has not slowed me in the least. I should like that entered as well.”" }
        ] },
      { tag: 'Defend', text: "“She’s good company.”",
        fx: { flag: { s4e9Porch: 'defended' }, log: "Sat Apr 17, 1 AM, a cabin porch. She was not pleased about my date and did not hide it. I said she was good company." },
        blocks: [
          { t: 'p', text: "“She’s good company,” he said." },
          { t: 'p', text: "There was a silence, and it had an edge on it." },
          { t: 'p', text: "“I’m sure. The desk has been good company for two hundred and some nights and was not asked to a lodge.”" },
          { t: 'p', text: "“You have a boyfriend.”" },
          { t: 'p', text: "“That is a fact, Kincaid, and it has never yet made anything easier to hear.”" },
          { t: 'p', text: "Neither of them said the name. He had not expected her to answer at all. He found he had no next line, and that he did not mind having none." }
        ] },
      { tag: 'Push', text: "“Say that again.”",
        fx: { flag: { s4e9Porch: 'again' }, log: "Sat Apr 17, 1 AM, a cabin porch. She was not pleased about my date and did not hide it. I asked her to say it again. She wouldn't." },
        blocks: [
          { t: 'p', text: "“Say that again,” he said." },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“The part about preferring her asleep.”" },
          { t: 'p', text: "“I know which part. No. Once was a lapse. Twice would be a policy.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "He did not tell her the historian mattered. She did not pretend to think so. A week ago she had shut the desk for a whole night out of regard for somebody else’s evening. Neither of them remarked that this was new. He only stood there with his ears going numb, a good deal happier than a man in his position had any right to be." },
    { t: 'p', text: "“Did you tie it yourself,” she said." },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "“And was it passed.”" },
    { t: 'p', text: "“With a note.”" },
    { t: 'p', text: "“Of course with a note. She is a historian; they cannot hand a thing back without one.” She considered. “The desk’s view is unchanged. It is merely better documented.”" },
    { t: 'p', text: "“Where are you standing?” she said. “Describe it. The desk likes to have the room.”" },
    { t: 'p', text: "“Wooden porch. A rail. It’s about thirty-five degrees and I can see my breath. There’s a lane with cabins down it, and they’re all dark but one.”" },
    { t: 'p', text: "“Outdoors, then. In the cold, at one in the morning, with someone indoors.” She let it sit a moment. “The desk has made this telephone call. From the other end. In snow.”" },
    { t: 'p', text: "He straightened up off the rail." },
    { t: 'p', text: "“I remember.”" },
    { t: 'p', text: "“You remember a great deal of it, I expect.”" },
    { t: 'p', text: "“All of it.”" },
    { t: 'p', text: "He heard her breathe in. It was a month ago to the night, near enough. Neither of them had gone near that call in weeks. They had sat on a stair for four hours on Monday without touching it." },
    { t: 'p', text: "“The desk had had four glasses of something a man called serious,” she said. “What has the correspondent had?”" },
    { t: 'p', text: "“Two beers and an argument about Smolensk.”" },
    { t: 'p', text: "“Then you’ve no excuse for anything you say, and I shall hold you to it.”" },
    { t: 'p', text: "He should have left it there. He knew that. He was nineteen, with two beers in him and no other excuse, and he said it anyway." },
    { t: 'p', text: "“There’s a sentence from that call you never corrected.”" },
    { t: 'p', text: "There was a long line of nothing. No snow in it this time. He could hear a clock, very faint, in whatever room she was in, and he counted nine of its ticks." },
    { t: 'p', text: "“No,” Caroline said. “It stands. It was not issued in error.”" },
    { t: 'p', text: "He shut his eyes. He did not say the sentence and neither did she. It stayed where it had been since March, and now each of them knew the other still had it." },
    { t: 'p', text: "“Now,” she said, briskly, like someone putting a lid on a pot. “The desk has news, and it is good news, and it has been sitting on it since twenty to five this afternoon with nobody to give it to. Miss Pohl has answered.”" },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“Yes.” She let him have it by itself first. “The administration. In the fall. With the byline. And there is a test, because she is not a fool. She would like a first piece from Bryan Hall, on spec, before the semester ends. Eight hundred words. No byline promised. She’d like to know whether I can get a door open that isn’t on my own street.”" },
    { t: 'set', fx: { flag: { pohlReply: 'yes', pohlSpec: true } } },
    { t: 'choice', id: 's4e9m6_pohl', style: 'dialogue', prompt: "*Yes. With a test.*", options: [
      { tag: 'Glad', text: "“Congratulations.”",
        fx: { log: "Sat Apr 17, the porch. Pohl said yes to the administration beat, with a piece on spec first. I said congratulations." },
        blocks: [
          { t: 'p', text: "“Congratulations,” he said. He meant it enough that it came out louder than a porch at that hour could take, and he looked back at the cabin door." },
          { t: 'p', text: "“It is early for that. Nothing has been written.” But he could hear her mouth. “You may say it once. I’ll keep it against the day.”" }
        ] },
      { tag: 'Ask', text: "“What’s the piece?”",
        fx: { log: "Sat Apr 17, the porch. Pohl said yes to the administration beat, with a piece on spec first. I asked what the piece was." },
        blocks: [
          { t: 'p', text: "“What’s the piece?”" },
          { t: 'p', text: "“That is the examination. She hasn’t said. I’m to find one.” He could hear her mouth. “There is a building full of people deciding things in rooms, Kincaid, and I’m to walk in and come out with eight hundred words that somebody didn’t want printed. I haven’t the least idea which.”" }
        ] }
    ] },
    { t: 'p', text: "“The desk has been set an examination,” Caroline said. “It has not been so pleased since it was nine years old.”" },
    { t: 'p', text: "“You’ll get the door open.”" },
    { t: 'p', text: "“The correspondent is not a disinterested party.”" },
    { t: 'p', text: "“No. I’m not.”" },
    { t: 'p', text: "“No.” It was quiet on her end for a second. “You’re the first. The second will be Ruth Ann, who will ask what a spec is, and then ask whether they pay one for it, and be shocked.”" },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'p', text: "She gave it to him as a fact, like the time of day. The first. He stood there with it. For seven months she had put two inches at a time into a newspaper and had her name left off every one. In the fall her name would be printed on what she wrote. She had waited eight hours to say so, to a boy on a porch in a state park." },
    { t: 'p', text: "“And the other paper?” he said. “It’s eleven days to the hearing.”" },
    { t: 'p', text: "Her voice did not drop, exactly. It went more careful." },
    { t: 'p', text: "“Nothing since the ninth. It knows a calendar and a number, and it has printed both. The twenty-seventh will come whether it writes or not.” A pause. “It is holding what it holds.”" },
    { t: 'p', text: "He knew there was more under that than was on the site. He knew roughly how long it had been under there, and whose word it was waiting on. He did not ask her to open anything." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Okay.” She breathed out. “Now. The desk wishes to raise your profession. The Securities and Exchange Commission sued Goldman Sachs for fraud this morning.”" },
    { t: 'p', text: "“I saw. It was on in the house before the bus.”" },
    { t: 'p', text: "“Every boy in my finance section walked about this afternoon as though a relative had been arrested. One of them told me, quite seriously, that it was a political prosecution. He is nineteen. He has a Goldman Sachs water bottle.”" },
    { t: 'p', text: "“Your side must be thrilled.”" },
    { t: 'p', text: "“My side is against fraud, Kincaid. It has always been against fraud. It was merely late about it, by some years, and would rather that weren’t dwelt on. I’m told yours is against regulators.”" },
    { t: 'p', text: "“Mine’s against a lot of things. I’m against building something to fail and selling it like it was built to last. I don’t care whose side that puts me on. Somebody put that deal together, and somebody else looked at the workpapers and signed.” He was warming up; he could feel it in his hands, which were the only cold part of him he minded. “That’s the whole job. You look at the thing and you say whether it’s what it says it is. If you sign and it isn’t, that’s not politics. That’s just lying with a license.”" },
    { t: 'p', text: "“You’re going to audit Wall Street from a porch in Brown County.”" },
    { t: 'p', text: "“Somebody should.”" },
    { t: 'p', text: "“Entered.” She said it warmly. “Lying with a license. The desk may steal that. Your primary, meanwhile. The box score has not moved. All five of them are to debate on television on Tuesday, and I shall watch it as other people watch a fire. Mr. Coats is a former senator who has spent the years since as a lobbyist, and he is running in a year when nobody can abide either. He will win, and it will prove nothing.”" },
    { t: 'p', text: "“You said that last week.”" },
    { t: 'p', text: "“I shall say it weekly until the fourth of May, and then I shall say that I said it. Eighteen days, and the desk has still not been shown the correspondent’s ballot.”" },
    { t: 'p', text: "“It’s a secret ballot.”" },
    { t: 'p', text: "“So is everything, with you, until it isn’t.”" },
    { t: 'p', text: "He let that one go by. It had more than one thing in it and he was not going to sort them at this hour." },
    { t: 'p', text: "“How’s the volcano?”" },
    { t: 'p', text: "“The mountain is still winning. Europe is still on the ground. And the desk still declines to pronounce it, so you needn’t try.”" },
    { t: 'p', text: "“I’ve been practicing. Eyja—”" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“I’ve nearly got the middle.”" },
    { t: 'p', text: "“I’m aware that you have been practicing. It is the worst thing I know about you, and this has been a week with some competition.”" },
    { t: 'p', text: "He laughed out loud, once, and it went off down the lane like a dropped pan. He looked round at the cabin door. Nothing moved behind it. On the line she had gone quiet in the way she did when she had got what she was after." },
    { t: 'set', fx: { flag: { goldmanBanter: true } } },
    { t: 'p', text: "They had been on the telephone forty minutes. His feet had stopped reporting in. Down the lane the one porch light went off, and then there was only the sky. She had gone quieter. He could hear the small clock again." },
    { t: 'p', text: "“You looked up,” she said." },
    { t: 'p', text: "It was Monday she meant, at four in the morning. He had not known she would ever say it aloud." },
    { t: 'p', text: "“You said one word.”" },
    { t: 'p', text: "“I said one word of a two-word sentence, Kincaid, and I will thank you not to finish it for me.”" },
    { t: 'p', text: "“I wasn’t going to.”" },
    { t: 'p', text: "“You were. You’ve been finishing it since Monday. I can hear that too.”" },
    { t: 'p', text: "He did not deny it. He had been. He had tried a dozen second words on it, on the bus and in the shower and through a lecture on depreciation, and only one of them fit. He stood on a porch in the dark and did not say it. On her end she did not say it either." },
    { t: 'p', text: "“Go inside,” Caroline said. “You’ll be ill, and tomorrow you’re to stand in a ballroom in a navy blazer and be looked at.”" },
    { t: 'p', text: "“By whom.”" },
    { t: 'p', text: "“By the room, Kincaid.”" },
    { t: 'p', text: "It was a beat too long in coming. They both heard it." },
    { t: 'p', text: "“The desk is closed,” she said. “It was open very late. It expects to be open later tomorrow.”" },
    { t: 'p', text: "She hung up first." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { cabinPorchCall: true } } },
    { t: 'p', text: "*47:20.* He looked at it until the screen dimmed. There had been no good night in it and no name. He noticed that, and noticed that he did not feel the lack. He stayed a minute longer at the rail with his hands up his own sleeves. He ought to have been thinking that there was a girl asleep ten feet behind him who had been nothing but good to him all night. He did think it. It did not make him any less glad that he had made the call." },
    { t: 'p', text: "He let himself in as quietly as the door allowed. The wall heater ticked. The room was warm and smelled of the quilt and of her shampoo. He got his shoes off standing, and the jeans, and got in under the quilt on his own side with feet like two stones." },
    { t: 'p', text: "She did not open her eyes." },
    { t: 'p', text: "“Forty minutes,” Immy said, into the pillow. “Nobody rings their mother for forty minutes at one in the morning.”" },
    { t: 'p', text: "He lay still. She was not finished. Her mouth, what he could see of it, was nearly smiling." },
    { t: 'p', text: "“Tell the lacuna the porch is cold. And keep your feet on your side.”" },
    { t: 'set', fx: { flag: { immyKnowsCall: true } } },
    { t: 'choice', id: 's4e9m5_back', style: 'dialogue', prompt: "*She has guessed who it was. She does not seem to mind.*", options: [
      { tag: 'Truth', text: "“Yes.”",
        fx: { log: "Sat Apr 17, about 2 AM. She woke when I came in and knew who I'd called. I said yes." },
        blocks: [
          { t: 'p', text: "“Yes,” he said." },
          { t: 'p', text: "“I know it’s yes. I’m asleep.”" }
        ] },
      { tag: 'Deflect', text: "“Go back to sleep.”",
        fx: { log: "Sat Apr 17, about 2 AM. She woke when I came in and knew who I'd called. I told her to go back to sleep." },
        blocks: [
          { t: 'p', text: "“Go back to sleep,” he said." },
          { t: 'p', text: "“I never left. I’m a very light scholar.”" }
        ] }
    ] },
    { t: 'p', text: "She turned over, away from him, and took most of the quilt with her. In a minute her breathing had gone long again. She had not asked him anything, and there had been nothing sore in her voice. She had made a guess about a hole in a set of notes, and tonight it had been confirmed, and she had gone back to sleep on it." },
    { t: 'p', text: "He lay awake a short while with one side of him warm. He had come back in happier than he went out, and he had gone out happy." }
  ],
  next: 'kelsey_stop'
});
