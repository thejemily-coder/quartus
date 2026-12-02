PART('fort_hood_pm', {
  title: "Trucks at Five",
  location: "Lambda Nu · the TV room",
  time: 'Thu Nov 5, 2009 · 5:40 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "By twenty to six the TV room was empty except for Brick." },
    { t: 'p', text: "He was where he had been, forward in the armchair, the sound off now, the crawl going by. The whistle was shut in his fist. Teo had taken Sully back to Briscoe in a borrowed car, wrapped in the Bears blanket like something saved from a fire." },
    { t: 'p', text: "Wes stood in the doorway. Brick saw him and moved his chin at the couch. Wes sat on the end of it, where the cap had been." },
    { t: 'p', text: "“Sent Sullivan home,” Brick said. “Kid’s a furnace. That swine’s no joke.” He turned the whistle over in his hand. “My cousin’s at Hood.”" },
    { t: 'p', text: "Wes looked at him." },
    { t: 'p', text: "“He’s fine. He texted. He was clear across post.” Brick looked at the screen, not at Wes. “I didn’t say. ’Cause then it’s about me. And it ain’t about me.”" },
    { t: 'p', text: "For a while they sat there with the sound off." },
    { t: 'p', text: "“Trucks at five tomorrow, Kincaid,” Brick said finally. He said it gently, as if it were good news, as if he were telling a kid at a camp that the bus to the lake left in the morning. He was a man who loved the pledges. Wes could see it from where he sat, and it was true." },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“Get some sleep. Eat something.” Brick stood, and stopped in the door as if he had more, and didn’t, and went up the stairs." },
    { t: 'if', cond: "f.fortHood === 'space'", then: [
      { t: 'card', kind: 'time', text: "9:00 PM" },
      { t: 'p', text: "Pledge study hours ran till ten in the library room, and he stayed for all of it, with a book open to a page. At nine he went down the back hall to the bathroom. Through the bunker door, low, Dwight Yoakam was singing about a thousand miles from nowhere. The cap was gone from the knob." },
      { t: 'p', text: "He did not knock. He went back to his page." }
    ] },
    { t: 'card', kind: 'time', text: "11:57 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk has nothing to correct tonight. The desk is closed.", time: 'Thu 11:57 PM' }
    ] },
    { t: 'p', text: "He read it in the dark on the top bunk. There was nothing else in it. He held the phone on his chest until the screen went out by itself." },
    { t: 'if', cond: "f.fortHood === 'space'", then: [
      { t: 'card', kind: 'time', text: "Friday, 7:10 AM" },
      { t: 'p', text: "He had the Friday kitchen. He came in the back door on Jordan with his breath showing and the house asleep over his head." },
      { t: 'p', text: "The coffee was already made. Somebody had made a full pot, which on a weekday nobody did, and set two mugs out beside it on the counter, handles out. One of them had been used and rinsed and turned upside down on a towel. The other was waiting." },
      { t: 'p', text: "He poured it, and drank it standing at the window over the sink, looking at the stakes in the side yard with the frost on the ribbons." }
    ] }
  ],
  next: 'dani_day'
});
