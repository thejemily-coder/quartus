// S6E09 stats_guy — "Stats Guy" (sc 9; Group B; target ~1,850 after REV-6's −150). DECISIONS S6E09-9.
// Wed Oct 20, 9:35 PM – Thu Oct 21, 1:05 AM. The WIUX booth (no street address, no slogan). His first time in it.
// "You're my stats guy. Every booth has one. He's never right and he's always happy."; the Hamilton at ten, below the desk, on time;
// "Eleven listeners... Twelve."; Bruno Mars, "Grenade" (out Sep 28; no lyric); c8 his stat; m8 the Ellettsville caller; the girlfriend the game
// sees; he tells her Thursday plainly ("Okay." ONE beat: NOT the mid step, no read); sign-off; "Yours."
// c8 s6e09c8_stat (listeners | songs | her) -> s6BoothStat. m8 s6e09m8_caller (answer | hand) -> s6e9Caller. Fixed: s6BoothNight; piper.spark +1 (< 30).
// KNOWLEDGE FIXES vs the sheet: (1) Piper already knows the watch is wound at ten ("a watch thing at ten", Oct 17), so she does not ask it as new:
//   she has only never seen it done; (2) she PLAYED the Ellettsville man his Rush last Wednesday (Oct 13, "Here's your Rush."), so tonight's no
//   is a return to form and says so; (3) "a column out" would hand Piper the Reade byline: he says "a piece".
// NEVER: Wes on air longer than a number; anything on air about Caroline; the full Doug call (Sunday's); Piper suspicious, wounded, or reading him.
PART('stats_guy', {
  title: "Stats Guy",
  location: "Bloomington · WIUX, the booth",
  time: 'Wed Oct 20, 2010 · 9:35 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had listened to her show from his desk since the start of the term and had never seen the room it came out of." },
    { t: 'p', text: "It was smaller than his closet. There was a board older than either of them, with a strip of masking tape under the faders and somebody’s handwriting on the tape. There were two turntables nobody used, and a wall of CDs with a sign that said PUT IT BACK WHERE YOU FOUND IT, YOU ANIMAL. A window looked onto a lounge with an empty couch in it. On the desk was a telephone with a row of buttons, and one of the buttons was lit and blinking slowly." },
    { t: 'p', text: "“That’s nobody,” Piper said. “That’s the line telling me it’s alive. Sit.”" },
    { t: 'p', text: "She put him on a stool behind her left shoulder and gave him a legal pad and a pen with the station’s name worn off it. She was in the gray station hoodie and her black Chucks, with the headphones around her neck." },
    { t: 'p', text: "“You’re my stats guy,” she said. “Every booth has one. He’s never right and he’s always happy.”" },
    { t: 'p', text: "“What do I keep stats on?”" },
    { t: 'p', text: "“Nobody’s ever known. What’s in the napkin?”" },
    { t: 'p', text: "“Sully’s two hundred and fifty. It’s a corner piece. He said it was for the radio.”" },
    { t: 'p', text: "She opened the napkin and looked at the frosting with respect. “Tell him the radio’s honored. Tell him the radio’s going to eat it at the bottom of the hour with its hands.” She pulled the headphones up over her ears. The clock over the window said a minute to ten. “Don’t breathe through your mouth. I can hear it and so can Ellettsville.”" },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "A recorded voice gave the station’s name. Piper brought a fader up with two fingers, leaned to the microphone, and went on." },
    { t: 'p', text: "As she did, he turned his wrist over under the edge of the desk and wound the Hamilton. He gave it twenty turns, on the hour, where the microphone could not hear it. She saw it from the side of her eye, in the middle of a sentence about the weather on Kirkwood. She did not stop the sentence, and she did not use it." },
    { t: 'p', text: "He had heard the voice a hundred times through a clock radio. From two feet away he could see how it was made. It was the race call with nearly all the air let out of it, low and close, and she kept it level with one hand flat on the desk, as if the desk might move. She did not look at the microphone. She looked through the window at the empty couch and talked to that." },
    { t: 'p', text: "“Wednesday,” Piper told the couch. “Ten o’clock. I’m here till one, and so are you, because where else were you going to go. By my count that’s eleven listeners.” She waited. “Twelve. Somebody’s mother. Ma’am, he’s fine. He’s eating.”" },
    { t: 'p', text: "She played two records he did not know and one he did. Between them, with the microphone shut, she swung around on the chair and put both feet on the rung of his stool." },
    { t: 'p', text: "“You did the thing,” she said. “Under my desk.”" },
    { t: 'p', text: "“Ten o’clock.”" },
    { t: 'p', text: "“I know when it is. I’d never had the angle.” She filed it and asked him nothing. She took the cake off the napkin and ate half of it in two bites. “Okay. Sig Theta. You want the report?”" },
    { t: 'p', text: "“I want the report.”" },
    { t: 'p', text: "“Forty girls acted surprised. Jo did a gasp. It was community theater. Somebody’s big said *I had no idea,* and she’s seen you on my fire escape with her own eyes, she waved at you once.” She licked her thumb. “And you. Monday. I put it up at eight-oh-two and you’d said yes to it by eight-oh-three. Under a minute. I had a whole plan for if you took an hour.”" },
    { t: 'p', text: "“What was the plan?”" },
    { t: 'p', text: "“Production class, and then a ditch.” She turned back to the board and brought up the next record with her eyes on the clock. He could see the side of her smile from where he sat." },
    { t: 'card', kind: 'time', text: "10:50 PM" },
    { t: 'p', text: "“This next one’s a request,” Piper said, on the air. “I want that understood. Somebody wrote it on the board in the hall in purple marker, with a heart, and didn’t sign it. I know it’s on every other station in America. I know what building I’m in. I’m not above it. Bruno Mars. ‘Grenade.’ You people are a disgrace and I’m one of you.”" },
    { t: 'p', text: "She shut the microphone and sang along to the first verse with her eyes closed. She could not sing. It was a song about what a man would do for a girl who would not do the same. He listened to the chorus from two feet behind the girl he had asked twice, on a Wednesday, with a Thursday coming. Then it was over, and she was reading the station ID as a hostage reads a statement." },
    { t: 'p', text: "“And we have numbers,” she said, and her hand came back without looking and closed on his sleeve and pulled him in toward the microphone. “I’ve got a stats guy tonight. First time in the history of the program. He’s been writing on a legal pad for an hour. Stats guy. What’s the number?”" },
    { t: 'choice', id: 's6e09c8_stat', style: 'dialogue', prompt: "The microphone is open. Twelve people and somebody’s mother. One number.", options: [
      { tag: 'Joke', text: "“Twelve. Up nine percent.”",
        fx: { flag: { s6BoothStat: 'listeners' }, log: "Wed Oct 20, the WIUX booth. Piper put me on air for one number. I gave her the audience: twelve, up nine percent." },
        blocks: [
          { t: 'p', text: "“Twelve,” Wes said, into the microphone. “Up nine percent.”" },
          { t: 'p', text: "“Up nine percent,” Piper told the couch gravely, and let go of his sleeve. “You heard the man. That’s growth. That’s a station on the move. Sponsors, call the lit line.”" }
        ] },
      { tag: 'Joke', text: "“Six songs. No requests for Rush honored.”",
        fx: { flag: { s6BoothStat: 'songs' }, log: "Wed Oct 20, the WIUX booth. Piper put me on air for one number. I gave her six songs and no Rush." },
        blocks: [
          { t: 'p', text: "“Six songs,” Wes said, into the microphone. “No requests for Rush honored.”" },
          { t: 'p', text: "“Six and oh,” Piper told the couch gravely, and let go of his sleeve. “That’s a clean sheet. Ellettsville, I know you’re out there. I know you’ve got the phone in your hand. The book says zero.”" }
        ] },
      { tag: 'Flirt', text: "“One host. Zero dead air. Career high.”",
        fx: { flag: { s6BoothStat: 'her' }, log: "Wed Oct 20, the WIUX booth. Piper put me on air for one number. I gave her hers: one host, zero dead air." },
        blocks: [
          { t: 'p', text: "“One host,” Wes said, into the microphone. “Zero dead air. Career high.”" },
          { t: 'p', text: "There was half a second of dead air. He watched the color come up the back of her neck. “Zero dead air,” Piper told the couch, a little late, and let go of his sleeve. “The book’s been corrected. It was zero till he said it.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'p', text: "She brought up a record. Before it was ten seconds old, the lit button stopped blinking slowly and began to blink fast." },
    { t: 'p', text: "“That’s him,” Piper said, without turning her head. “Eleven-oh-five. You could set a watch by him. You could set yours.”" },
    { t: 'choice', id: 's6e09m8_caller', style: 'action', prompt: "The line is lit. It is the man from Ellettsville.", options: [
      { tag: 'Play along', text: "Pick it up. Be the station.",
        fx: { flag: { s6e9Caller: 'answer' }, log: "Wed Oct 20, the WIUX booth. The Ellettsville caller rang for Rush. I answered as the station and took it down on the pad." },
        blocks: [
          { t: 'p', text: "He picked up the receiver. “Station.”" },
          { t: 'p', text: "There was a pause on the line, and a television going in a room behind it. “Who’s this?” a man said. He was not young. “Where’s she at?”" },
          { t: 'p', text: "“She’s on the board, sir. I’m taking requests.”" },
          { t: 'p', text: "“Rush,” the man said. “She knows which.”" },
          { t: 'p', text: "Wes wrote *RUSH* on the legal pad in capitals, and under it *SHE KNOWS WHICH,* and under that the time. He read it back to the man. The man said that was correct. Piper held out her hand for the receiver without looking, and he put it in it." },
          { t: 'p', text: "“Ellettsville,” she said. “I see you’ve met my stats guy. He wrote it down. That’s as far as it’s ever gotten.”" }
        ] },
      { tag: 'Hand off', text: "Hand her the receiver.",
        fx: { flag: { s6e9Caller: 'hand' }, log: "Wed Oct 20, the WIUX booth. The Ellettsville caller rang for Rush. I handed Piper the phone." },
        blocks: [
          { t: 'p', text: "He picked up the receiver and put it in the hand she was already holding out." },
          { t: 'p', text: "“Ellettsville,” she said. She had not asked who it was." }
        ] }
    ] },
    { t: 'p', text: "She listened. He could hear the man’s voice from the stool, small and patient." },
    { t: 'p', text: "“No,” Piper said. “No. I know I did. Last week I did. Last week wasn’t a policy, last week was weather, and it’s cleared up.” She listened. “Because it’s eleven minutes long and I’d have to go stand in the hall. No. You have a record player. I’ve heard it behind you.” She listened again, and her face went soft. She would have denied that. “Next week, Ellettsville. Hope is a format.”" },
    { t: 'p', text: "She hung up. She did not play Rush." },
    { t: 'p', text: "“He’s going to outlive me,” she said. “He’s going to call the kid who gets this slot after I graduate, and the kid’s going to play it.” She put her feet back on his rung. “Saturday. Nine o’clock at the shop. My dad thinks nine is the afternoon, so we leave at seven. I drive. And Nana Lou’s making up the spare room, which means she’s made up her mind to look at you.”" },
    { t: 'p', text: "“Is that good?”" },
    { t: 'p', text: "“It’s not anything yet. She makes up the room first and her mind second. She likes to have the sheets on.”" },
    { t: 'p', text: "The record had two minutes left on it. He had promised her one thing on Sunday night, in the dark, and she had told him she would hold him to the letter of it. He had worked out what the letter cost while he sat on a stool with a legal pad. It cost this." },
    { t: 'p', text: "“Thursday night I’m with Caroline,” Wes said. “Tomorrow. She’s got a piece coming out, and we read them.”" },
    { t: 'p', text: "Piper did not turn around. Her eyes stayed on the board, on the two needles moving in their windows." },
    { t: 'p', text: "“Okay,” she said." },
    { t: 'p', text: "The needles went on moving. Then she said, in the same level voice, “Thank you for saying it like a schedule.”" },
    { t: 'p', text: "She brought the next song up under the last one, clean, with no gap between them. She reached back and took the other half of Sully’s cake off the napkin. He had given her a time and a name and nothing else, and all of it was true. She had asked for no more than that. He sat behind her shoulder with the pad on his knee and found that he had written the number twelve on it, and under the twelve, at some point in the last hour, the word *Thursday.* He turned the page." },
    { t: 'set', fx: { flag: { s6BoothNight: true } } },
    { t: 'card', kind: 'time', text: "12:58 AM" },
    { t: 'p', text: "At two minutes to one a boy came into the lounge in a parka and pajama pants and lay down on the couch to wait for his shift. Piper lifted two fingers at him through the glass. She leaned in to the microphone for the last time." },
    { t: 'p', text: "“That’s the night,” she said. “Twelve of you started and by my book twelve finished, which never happens. Somebody’s mother, go to bed. Ellettsville, turn your record over. Everybody else, bring it around slow and put it in the garage. Lights off. I’ll see you Wednesday.”" },
    { t: 'p', text: "She brought the fader down and sat for a second with her hand on it. Then she took off the headphones and hung them on the microphone arm, and she was a girl in a hoodie with frosting on her thumb." },
    { t: 'p', text: "“Well?” she said." },
    { t: 'p', text: "“You look at the couch.”" },
    { t: 'p', text: "“I look at the *couch.*” She was delighted. “Three hours on a stool and that’s the stat. I told you. Never right. Always happy.” She tore the top sheet off the legal pad, folded it in four, and put it in the pocket of her hoodie without reading it." },
    { t: 'p', text: "Outside it was cold enough to see their breath. The street was empty to the corner. She got the hood up over the white hair and put her hand in his coat pocket with his, which she had not done on a street before. She stood there and bounced on her heels." },
    { t: 'p', text: "“Yours,” Piper said. “Mine has forty girls and a gasp.”" }
  ],
  next: 'sixteen'
});
