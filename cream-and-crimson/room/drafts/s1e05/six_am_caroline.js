PART('six_am_caroline', {
  title: "The First Call",
  location: "Briscoe Quad · the north dock",
  time: "Fri Oct 9, 2009 · 5:52 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'p', text: "He had never heard it ring." },
    { t: 'p', text: "The number lived between his brother and his father, under a name she had not chosen. Things came out of it at two minutes to midnight. Nothing had ever gone the other way by voice. He stood on the dock in the dark, with a navy sweatshirt under one arm, and listened to it ring in a building most of two miles south." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · calling", time: '5:52 AM' }
    ] },
    { t: 'p', text: "Twice." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "There was no sleep in her voice. It was not the voice of someone who had cleared her throat to hide it. There was none to hide. He noticed that." },
    { t: 'p', text: "A breath. “You don’t call this number. It’s ten to six.”" },
    { t: 'p', text: "“I know what time it is.”" },
    { t: 'p', text: "She waited. She did not ask him anything. He understood that he had been given the floor, and that it was his for as long as he needed it." },
    { t: 'p', text: "He told it in order. It was how you gave a count back to an umpire: what, and then what, and nothing you only thought." },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "His name, coming up a stairwell at a quarter past five, in his roommate’s voice. The north stairs, barefoot." }
    ], else: [
      { t: 'p', text: "The north stairs at 5:12, behind his roommate. A basketball going down six steps by itself." }
    ] },
    { t: 'p', text: "The third-floor landing. A kid on his side on the linoleum, eighteen, gray, with old blood in his hair. Breathing: six to the minute by the watch, and one gap that ran eleven seconds. The call. The medics at 5:31, and a chair, because the elevator had a sign on it. A number on his right palm in black Sharpie. Fourteen, in Roman." },
    { t: 'p', text: "“His name’s Owen Renner. He’s from Batesville. He lives on three.”" },
    { t: 'p', text: "She had not interrupted once. He could hear a room around her. It was a small one, and nothing in it was moving." },
    { t: 'p', text: "He was finished. Then the rest of it came. It was in him, and it had nowhere else to go." },
    { t: 'p', text: "“He was funny. Tuesday, in the laundry room. He was folding some stranger’s clothes so they couldn’t be mad he took the dryer. He said they were sending him up to the Library on Thursday. He said he’d been in every room of that house and it doesn’t own a book.”" },
    { t: 'p', text: "The line went quiet." },
    { t: 'p', text: "He thought the call had dropped. He took the phone from his ear and looked at the screen. The call was still open. The seconds were still going up, 7:41, 7:42, over a name in capital letters." },
    { t: 'p', text: "When she came back her voice was exact. It was a little too slow, like a person reading a number off a card." },
    { t: 'p', text: "“Say that again. His words. *Up to,* or *in?*”" },
    { t: 'p', text: "“Up to. Up to the Library.”" },
    { t: 'p', text: "“Thursday.”" },
    { t: 'p', text: "“Thursday. Nine.”" },
    { t: 'p', text: "A pencil. He could hear it. It made four or five small dry strokes and stopped." },
    { t: 'p', text: "“Kincaid. I’m going to want this on the record. All of it. Not now. You have people there, and I’d be a reporter in that hallway. Eat something. I’ll find you before noon.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Which—”" },
    { t: 'p', text: "She stopped. He had heard her strangle a laugh, and swallow a headline, and close a desk. He had never heard her leave a sentence without its end." },
    { t: 'p', text: "“Never mind which.”" },
    { t: 'p', text: "She did not say good-bye. She had never had to end a call with him. Neither of them knew how it was done. The line stayed open, and he listened to her not hang up, for about as long as it takes to cross a street." },
    { t: 'p', text: "“I was awake,” she said. “That’s a statement.”" },
    { t: 'p', text: "The line closed." },
    { t: 'p', text: "He stood there with the phone. A statement could not be answered. It could only be received; those were Tuesday’s terms, drawn up over a balance sheet, and there was nobody on the line to break them with anyway. He received it. He did not know what he had been handed. It had weight, and it had come with nothing attached." },
    { t: 'p', text: "It was four minutes past six. On the bottom step of the north stairs his roommate was sitting with a ball in his lap, looking at the place where an ambulance had been. Wes put the phone in the pocket of the jeans, and felt what was on the jeans, and went in." }
  ],
  next: 'floor_morning'
});
