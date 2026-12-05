// S3E01 desk_open — TIER-1. S3 caps: romance 30, others 20, wes.want -12..+12.
// No stat on any road (ruling 3). He does not text first.
PART('desk_open', {
  title: "10:52",
  location: "The Lambda Nu porch rail · North Jordan Avenue",
  time: 'Mon Jan 11, 2010 · 10:52 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By ten of eleven the street was so quiet that he could hear a storm door close four houses down. Every house on Jordan had a hundred people in it and was singing with the windows shut. From the porch it sounded like a row of radios in a row of parked cars." },
    { t: 'p', text: "He had found something to do with the shovel. He had found it three times. There was a ridge of old ice along the bottom step that had been there since Thursday, and he was taking it off a chip at a time, without hurry, like a man restoring a ceiling." },
    { t: 'p', text: "The phone went against the paint of the rail." },
    { t: 'p', text: "It went once, and travelled half an inch, and went again. It had gone four times before he had the shovel in the crook of his arm and the glove off." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is open.", time: 'Mon 10:52 AM' },
      { from: 'CORRECTIONS DESK', text: "Correction. An item filed Friday reported two seconds. It was three. The desk was not looking. The desk is able to count without looking.", time: 'Mon 10:52 AM' },
      { from: 'CORRECTIONS DESK', text: "Re: Batesville. Received. The desk notes whose words they will be, and approves.", time: 'Mon 10:52 AM' },
      { from: 'CORRECTIONS DESK', text: "Re: one word, 11:59 PM, the sixth. The desk rang once. The desk considers the item answered and declines to say how.", time: 'Mon 10:52 AM' }
    ] },
    { t: 'p', text: "He read them standing up, in order, with the cold coming up through his boots." },
    { t: 'p', text: "They were all stamped the same minute. Nobody typed that in a minute, with her thumbs, in a house with a hundred girls in it. They had been written beforehand and held. Somewhere inside five days of black coats and flashlights she had been keeping a backlog, and numbering it." },
    { t: 'p', text: "The third was his from Saturday. He had filed it off the north stairs in one line, with a town in it and no names: a yes, on two conditions, in the boy’s own words. It had gone into the quiet with the birdhouse and the hand. She had taken out of it the one thing that mattered and approved of that, and had left the rest for a telephone." },
    { t: 'p', text: "The fourth was a word he had sent at a minute to midnight, with a period on it. It had been answered by one ring, which he had not got to. He had carried that ring five days without knowing what to enter it as." },
    { t: 'p', text: "He got as far as *declines to say how,* and laughed." },
    { t: 'p', text: "It was out loud. It went down an empty walk and across an empty road, and he was alone on a porch with a shovel under his arm, and he did not get it back in time." },
    { t: 'p', text: "“That the bank?” Tack said, from the far end." },
    { t: 'p', text: "“It’s a correction.”" },
    { t: 'p', text: "“Them too.” A hull went over the rail." },
    { t: 'p', text: "A friend back. That was what it was, and it was a good deal to have on a Monday. For five days there had been nobody to tell him he had a thing wrong by a second. He had filed into the quiet anyway, as the card said to, and had not known how much of it was reaching anybody. All of it had. It had been read, and sorted, and answered by item." },
    { t: 'p', text: "He read the second one again. He did not ask himself why that one." },
    { t: 'p', text: "*The desk was not looking.* She had not been. He had stood here Friday in the snow and watched her not look, with her eyes on the back of somebody’s head. She had counted it anyway. He had counted it too, from the porch, and had it short." },
    { t: 'choice', id: 'e1c2_three', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Mon 10:57 AM', prompt: "*Two seconds. Three. The desk can count without looking.*", options: [
      { tag: 'Desk', text: "“Three.”", sms: "Three.",
        fx: { flag: { handCount: 'three', deskReopen: true }, log: "The desk is open." },
        blocks: [
          { t: 'p', text: "He typed it with one thumb and put a period on it. It was the shortest thing he had ever filed there, and it was a retraction." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Entered. The desk thanks the source for standing corrected. No reply requested.", time: 'Mon 10:58 AM' }
          ] },
          { t: 'p', text: "*Standing.* He was. He looked down at his own boots on the boards, and then up the street at a Tudor with every window shut. She could not have seen him from in there. She had only known where he would be at ten on a Monday, and in what position." },
          { t: 'p', text: "He laughed again. It was shorter, and he kept more of it." }
        ] },
      { tag: 'Desk', text: "“The source did not count.”", sms: "The source did not count. The source estimated.",
        fx: { flag: { handCount: 'source', deskReopen: true }, log: "The desk is open." },
        blocks: [
          { t: 'p', text: "It was true. He had been on a porch with thirty men, and he had not been running a watch. He had taken a look at it and called it two." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "An estimate is a count by a coward. The desk says this with affection and will not say it twice.", time: 'Mon 10:58 AM' }
          ] },
          { t: 'p', text: "He read it on the bottom step, and the laugh came up through his nose before he could get a hand to it." },
          { t: 'p', text: "He looked at the word on the screen. It had *affection* on one side of it and a promise on the other, and it had been held five days for him by someone with a clipboard at her back. He found he did not mind the company it kept." }
        ] },
      { tag: 'Desk', text: "Put the phone back on the rail.", noSend: true,
        fx: { flag: { handCount: 'none', deskReopen: true }, log: "The desk is open." },
        blocks: [
          { t: 'p', text: "A correction did not ask for anything. It ran, and it stood. He put the phone back on the rail, face up, and took the shovel to the ice again. He had half the step done when the paint buzzed." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk notes the silence and enters it as agreement. Three.", time: 'Mon 11:04 AM' }
          ] },
          { t: 'p', text: "He stood over it with the shovel. He had said nothing, and it had been entered, and he had been outvoted on a count by a person who had not been looking. It very nearly got a laugh out of him. He let it have half." }
        ] }
    ] },
    { t: 'p', text: "Nothing else came. Nothing was going to; a girl with a new pin had about that much telephone in a morning. He had put the glove back on when the phone went again, in a different rhythm, twice and stop." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "did she get it", time: 'Mon 11:06 AM' }
    ] },
    { t: 'p', text: "There was no question mark. Nora did not use them. She held that a question mark was begging." },
    { t: 'p', text: "He had never told her there was a house. He had never told her there was a day, or which one. She was sixteen, in a school in Carmel, in what ought to have been third period, and she had the date." },
    { t: 'choice', id: 'e1m2_didshe', style: 'phone', app: 'sms', owner: 'wes', thread: 'nora', time: 'Mon 11:07 AM', prompt: "*She knows which house. Nobody told her.*", options: [
      { tag: 'Plain', text: "“she got it.”", sms: "she got it.",
        fx: { flag: { noraBid: 'yes' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "ok.", time: 'Mon 11:07 AM' },
            { from: 'nora', text: "was it gross", time: 'Mon 11:08 AM' }
          ] },
          { t: 'p', text: "He thought of a hundred girls singing in parts, and a road, and a man with his arms out. He thought of a green shoe. He left that one where it was. Nora could wait a day for it and would respect him more." }
        ] },
      { tag: 'Deflect', text: "“ask her yourself.”", sms: "ask her yourself.",
        fx: { flag: { noraBid: 'ask' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "i don't have a desk.", time: 'Mon 11:07 AM' }
          ] },
          { t: 'p', text: "He had never told her it was called that, either. A minute went by on the rail." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "yet", time: 'Mon 11:08 AM' }
          ] },
          { t: 'p', text: "It had no period. He looked at it. It was one word, and she had come by it honestly. She had been born wanting one of everything he had." }
        ] },
      { tag: 'Joke', text: "“who wants to know, the board?”", sms: "who wants to know, the board?",
        fx: { flag: { noraBid: 'board' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "the board always wants to know.", time: 'Mon 11:07 AM' }
          ] },
          { t: 'p', text: "The board was one person and it met in a bedroom in Carmel with the door shut. It had never once adjourned. He gave it nothing further, which it would enter as a yes." }
        ] }
    ] },
    { t: 'p', text: "He put the phone in the coat, on the side the card was on." },
    { t: 'p', text: "Then he shovelled the walk. He did it for real, from the top step to the curb. There was not a flake on it. He took it in rows anyway, the width of the blade, each row a little into the last, as he had been taught on a driveway by a man who checked. Thirty men had stood on that walk all morning holding shovels at it. Somebody had to have meant it." },
    { t: 'p', text: "At the far end of the porch Tack watched him do it and did not say a word. When Wes got to the curb, a single hull came down off the rail and landed in the last row." },
    { t: 'p', text: "“Missed a spot,” Tack said." }
  ],
  next: 'cut_pin'
});
