PART('lecture_thu', {
  title: "One Case",
  location: "The accounting lecture hall, Tenth and Fee · then the Briscoe center desk",
  time: 'Thu Oct 22, 2009 · 9:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { stat: { 'wes.rep': 2 } } },
    { t: 'p', text: "There were three hundred seats, and by 9:20 on Thursday the post had been read in every row. Naveen had forwarded it to the floor at 11:06 the night before with no comment, which for Naveen was a comment. Wes came down the aisle to row eleven, and the hall did to him what a cafeteria does to the kid whose name was on the morning announcements. Nobody said anything. A girl he had never met looked at his right hand and then at his face, in that order." },
    { t: 'p', text: "Lincoln had printed it. He had underlined *already on his side,* and in the margin he had written a question and answered it." },
    { t: 'p', text: "“You are in the newspaper, brother.”" },
    { t: 'p', text: "“It’s a blog.”" },
    { t: 'p', text: "“In Wenzhou this distinction would not save you.”" },
    { t: 'p', text: "She was four rows down, on the aisle, in the wax jacket and the gray scarf, with four newspapers. The fifth was not the kind you could carry. She did not turn around. That was the rule, and he watched her keep it for nine minutes by the watch. He had agreed to it in one word, on a Tuesday. He had not understood then that he would have to sit behind it. Two seats along from her was a monogrammed legal pad, with Whitney Blanton behind it." },
    { t: 'p', text: "Two rows ahead of him sat Tanner Hollis, in a blazer, with the purity ring on the wrong hand. He was explaining something to a College Republican in a quarter-zip. He was talking to one person, and he could be heard in twelve rows." },
    { t: 'p', text: "“It’s *anonymous.* That’s the whole problem with it. Some anonymous person gets on the internet and convicts sixty guys of something no police officer found. The police looked. They closed it.” The ring went around once. “It’s Duke lacrosse. That’s exactly what it is. The press decided, and then it turned out there wasn’t anything, and nobody gave those guys their year back.”" },
    { t: 'p', text: "He had not looked at Wes once. He was saying it for Wes. The back of his neck was red to the collar. It was the neck of a man whose name was in capitals in a book he had not been asked about yet." },
    { t: 'p', text: "Half the row below turned to the aisle seat. They had reason. She had held opinions in that hall on the Senate, the Federal Reserve and the curve on quiz three, and nobody had ever had to ask her twice." },
    { t: 'p', text: "“That’s one case,” said Caroline Whitlock, to her newspaper." },
    { t: 'p', text: "Then she turned to the girl beside her, bright as a lamp. “Is the quiz through chapter eight, or does it include eight?”" },
    { t: 'p', text: "The girl said it included eight. The row turned back around. That was all of it. He had known her since August, and it was the first time he had ever heard her leave an argument lying on a table. He looked at the back of her head for an explanation, and it had none." },
    { t: 'p', text: "Two seats along, Whitney Blanton’s pen moved, once." },
    { t: 'p', text: "The professor came in wearing his microphone and taught inventory to three hundred people as though it had no jokes in it. Wes knew of four." },
    { t: 'p', text: "At a quarter to eleven the aisle jammed, as it always did, and for four seconds they were a foot apart in a river of backpacks." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“Your name’s in the paper.”" },
    { t: 'p', text: "“I heard.”" },
    { t: 'p', text: "“They spelled it correctly,” she said, in the voice for the building, and the river took her." },
    { t: 'if', cond: "f.byline === 'joke'", then: [
      { t: 'p', text: "He had asked for that on Tuesday. One A. It was the only joke they had had since, and nobody within a foot of it knew it was one." }
    ], else: [
      { t: 'p', text: "It was the only joke they had had since Tuesday, and nobody within a foot of it knew it was one." }
    ] },
    { t: 'card', kind: 'location', text: "Briscoe Quad · the center desk · 12:15 PM" },
    { t: 'p', text: "Dani did not trust a screen. She had run the post off on the back-office printer and read it with a pen, and it lay on the guest binder with her marks all over it, like a brief. Over her head the lobby television had a daytime show on, muted. A man was holding up the box for a new Windows as if it had been born that day. It had." },
    { t: 'p', text: "She had circled *checked a box* and written *whose box* beside it. She had starred the sweatshirt. She knew what town that sweatshirt was from, and she had not written the town down, because paper walks." },
    { t: 'p', text: "“This is real good,” she said. “No, this is *real* good, Carmel. Whoever this is can write. ‘It knows that somebody was.’ I’d put that on a wall.”" },
    { t: 'if', cond: "f['page.road'] === 'PRESS'", then: [
      { t: 'p', text: "She had said *whoever* with some care. On Monday night he had told her there was a girl who did this for a living, or was going to. Dani could add. She was choosing not to do it out loud, and she let him watch her choose." }
    ] },
    { t: 'p', text: "Then the pen came down and tapped the second paragraph, twice." },
    { t: 'choice', id: 'e7m3_where', style: 'dialogue', prompt: "*“They got your whole name in here, Carmel. Where’s theirs?”*", options: [
      { tag: 'Truth, his half', text: "“I said they could use it. That was the deal. Mine, not theirs.”",
        fx: { flag: { where: 'deal' }, log: "Thursday. Your name was in the paper, and a lecture hall read it." },
        blocks: [
          { t: 'p', text: "“I said they could use it. That was the deal. Mine, not theirs.”" },
          { t: 'p', text: "“You made a deal with a person, and you ain’t gonna tell me the person.”" },
          { t: 'p', text: "“It’s not mine to tell.”" },
          { t: 'p', text: "She chewed a piece of ice at him. It took a while." },
          { t: 'p', text: "“…Okay. That’s a real answer. I hate it, but it’s real.”" },
          { t: 'p', text: "She squared the printout on the binder with the flat of her hand. She was good at shapes. He had just left one on her desk, the outline of a person with nothing filled in, and he watched her file it." },
          { t: 'p', text: "“Go eat something,” she said. “You’re famous now. You’re gonna need your strength.”" }
        ] },
      { tag: 'Lie', text: "“I don’t know.”",
        fx: { stat: { 'dani.trust': -3, 'wes.temperFloor': 1 }, flag: { where: 'lie' }, log: "Thursday. Your name was in the paper, and a lecture hall read it." },
        blocks: [
          { t: 'p', text: "“I don’t know.”" },
          { t: 'p', text: "He was bad at it. He had never had the practice. She watched him be bad at it for about as long as it takes to read a name tag." },
          { t: 'p', text: "“Huh,” said Dani." },
          { t: 'p', text: "It was flat. He had never heard her make a flat sound. She went back to the binder and found something in it to initial." },
          { t: 'p', text: "It was the first lie he had told her. It was Thursday the twenty-second, a quarter past twelve, under a muted television. He knew before he was out of the lobby that she had the date." }
        ] },
      { tag: 'Protect', text: "“Somebody with more to lose than me. That’s all I can say.”",
        fx: { stat: { 'dani.trust': -1 }, flag: { where: 'more' }, log: "Thursday. Your name was in the paper, and a lecture hall read it." },
        blocks: [
          { t: 'p', text: "“Somebody with more to lose than me. That’s all I can say.”" },
          { t: 'p', text: "“More to lose than *you.*” She looked at his right hand. She couldn’t help it. “Who’s got more to lose than you and writes like a lawyer’s daughter?”" },
          { t: 'p', text: "He said nothing." },
          { t: 'p', text: "“I’m just asking the room,” said Dani." },
          { t: 'p', text: "The room did not answer. He could see it start a list anyway, somewhere behind her eyes, and she was a girl who finished her lists." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "12:40 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "you're in a blog. with your whole name. mom keeps calling it your 'website'. it's good. whoever wrote it didn't make it nice.", time: '12:40 PM' },
      { from: 'nora', text: "don't answer in the careful voice. i can hear it in type.", time: '12:41 PM' }
    ] },
    { t: 'p', text: "He wrote three answers on the Briscoe steps, and he could hear it in every one of them. In the end he sent her two letters, lowercase, the way she typed." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'wes', text: "ok", time: '12:46 PM' }
    ] },
    { t: 'p', text: "She would know which okay it was. Somebody had taught him there was a catalog." },
    { t: 'if', cond: "f['page.road'] === 'DEAN'", then: [ { t: 'goto', scene: 'page_dean' } ] }
  ],
  next: 'echo_follow'
});
