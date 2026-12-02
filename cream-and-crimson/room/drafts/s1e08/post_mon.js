PART('post_mon', {
  title: "Six Hundred and Twenty",
  location: "Briscoe dining hall · then the accounting lecture hall, Tenth and Fee",
  time: 'Mon Nov 2, 2009 · 8:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Naveen was eating breakfast with his face to the wall. He had sat at that table since August with a laptop open and an opinion ready. On Monday he had the end chair turned to the cinder block, and he was giving a waffle his whole attention. Wes noticed it, and put it with the things to ask about later." },
    { t: 'p', text: "Lincoln turned his own laptop around with two fingers, the way you turn a plate toward a guest." },
    { t: 'p', text: "“Brother. There is another newspaper. This one is not a newspaper.”" },
    { t: 'p', text: "It was the site the floor read in the bathroom. Under Sunday’s date there were three sentences in a box." },
    { t: 'p', text: "*Which Briscoe front-desk girl is dating Carmel for the money? And which Carmel boy put a kid in the hospital in high school? Ask a Zeta pledge.*" },
    { t: 'p', text: "The counter under the box said 1,140." },
    { t: 'p', text: "“Yesterday it was six hundred and twenty,” Lincoln said. “I am a subscriber.”" },
    { t: 'p', text: "Wes read it once. His fork had been on its way somewhere, and it stopped. Then the rest of him stopped too, shoulders and knee and jaw, all at one time, the way a house goes quiet when the furnace cuts out." },
    { t: 'p', text: "The first sentence was about a girl in an interview blouse who was, at that hour, in a supervisor’s office reporting a hole in a binder. He was still on that one when he understood that the second was his." },
    { t: 'p', text: "“In my country,” Lincoln said, “we would now say nothing and bring you soup. I do not have soup.”" },
    { t: 'p', text: "“Was it bad?” That was Juice, from the far end, into a bowl of cereal he was not eating. He did not look up. “The kid.”" },
    { t: 'p', text: "Nobody answered him. Teo moved the syrup six inches for no reason. The fork went the rest of the way, and Juice did not ask again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Pledge class', items: [
      { from: 'dell', text: "WATCH CHECK lol", time: '8:45 AM' },
      { from: 'dell', text: "jordanaveconfidential.com/tips", time: '8:45 AM' },
      { from: 'gabe', text: "is a hyperlink a speech act", time: '8:46 AM' },
      { from: 'teo', text: "Delete it. Both of you.", time: '8:46 AM' },
      { from: 'dell', text: "wait what does it mean", time: '8:47 AM' }
    ] },
    { t: 'p', text: "Dell Fairbanks had never been yelled at in his life. It showed in his punctuation." },
    { t: 'p', text: "There was a third screen, and Wes went to it on purpose, the way you go and stand by a window." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'status', from: 'Hannah Reyes', text: "made a call last night. would make it again.", time: 'Yesterday at 3:12pm',
        comments: [
          { from: 'Brody Keller', text: "cool. kev's off the team.", time: '3:20pm' },
          { from: 'Tori Marsh', text: "narc.", time: '3:41pm' },
          { from: 'Kelsey Vance', text: "she was BREATHING", time: '3:44pm' },
          { from: 'Linda Reyes', text: "That's my girl. Call your mother.", time: '4:02pm' },
          { from: 'Maggie Kincaid', text: "Good.", time: '5:15pm' },
          { from: 'Ruth Ann Yoder', text: "Thank you.", time: '6:30pm' },
          { from: 'Carol Lindner', text: "She's home. Thank you.", time: '9:48pm' }
        ] }
    ] },
    { t: 'p', text: "Forty-one comments. His oldest sister had spent one word, and it was the one he would have picked. Ruth Ann Yoder had never commented on anything before, as far as he knew. A woman named Lindner had waited until her daughter was asleep in her own bed. Marcus Hale had not commented at all." },
    { t: 'p', text: "Wes pressed *Like.* A witness cannot do much else." },
    { t: 'card', kind: 'location', text: "The accounting lecture hall · 9:20 AM" },
    { t: 'p', text: "It was the second Monday of being read. Row nine turned around and turned back. Two weeks ago they had looked at his face and then at his hand. This morning they went to the hand first. In row six a laptop had the box open. He could read the counter from where he sat, and it had gone up by nine since breakfast." },
    { t: 'p', text: "She was four rows down, on the aisle. Newspapers, a pencil, the back of her head. She did not turn around once in fifty minutes. That was the rule. He had agreed to it in October and sat behind it ever since, and he had never been so glad of a rule in his life." },
    { t: 'p', text: "Two seats along from her, Whitney Blanton had her legal pad up." },
    { t: 'p', text: "The professor taught current liabilities as though nobody in the room had any. At 10:02 the phone went against Wes’s leg, three times." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "is this you.", time: '10:02 AM' },
      { from: 'nora', text: "i know it's you. i mean is it NEW.", time: '10:02 AM' },
      { from: 'nora', text: "tell me it's the old thing and not a new thing. not the careful voice.", time: '10:03 AM' }
    ] },
    { t: 'p', text: "She was sixteen, in a hallway in Carmel between two bells, and somebody had put a website from Bloomington in her hand. She typed the way she talked when she was frightened, which was fast, and at him." },
    { t: 'choice', id: 'e8m2_nora', style: 'phone', prompt: "*“is it NEW.”*", options: [
      { tag: 'Truth, and ask', text: "“old thing. nothing new happened. i'm ok. are you?”",
        fx: { stat: { 'wes.asks': 1 }, flag: { nora8: 'asked' }, log: "Monday. You read it. Your sister asked if it was new." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "old thing. nothing new happened. i'm ok. are you?", time: '10:04 AM' },
            { from: 'nora', text: "ok.", time: '10:04 AM' },
            { from: 'nora', text: "(that's MY ok. not yours.)", time: '10:04 AM' },
            { from: 'nora', text: "i'm fine. real one.", time: '10:05 AM' },
            { from: 'nora', text: "who's the front desk girl. is that hot dog girl", time: '10:05 AM' },
            { from: 'nora', text: "tell her i said it's not for the money, you don't have any", time: '10:06 AM' }
          ] },
          { t: 'p', text: "He laughed in row eleven, with no sound, at a slide about accrued wages. The girl beside him moved her elbow." }
        ] },
      { tag: 'Truth, short', text: "“old. not new.”",
        fx: { flag: { nora8: 'short' }, log: "Monday. You read it. Your sister asked if it was new." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "old. not new.", time: '10:04 AM' },
            { from: 'nora', text: "ok.", time: '10:04 AM' },
            { from: 'nora', text: "you could have used more words. i'd have read them", time: '10:05 AM' }
          ] },
          { t: 'p', text: "He had used three. He looked at hers until the slide changed." }
        ] },
      { tag: 'Call', text: "Call her.",
        fx: { flag: { nora8: 'called' }, log: "Monday. You read it. Your sister asked if it was new." },
        blocks: [
          { t: 'p', text: "He went up the aisle and out through the back doors, past three hundred people who did not look at him and knew exactly where he was. In the corridor he called her. It rang until it stopped." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "DON'T CALL ME i'm in spanish", time: '10:06 AM' },
            { from: 'nora', text: "señora took my phone for one minute. she read \"is this you\" out loud. everyone thinks i have a stalker", time: '10:08 AM' },
            { from: 'nora', text: "old or new", time: '10:08 AM' },
            { from: 'wes', text: "old.", time: '10:08 AM' },
            { from: 'nora', text: "ok", time: '10:09 AM' }
          ] },
          { t: 'p', text: "He went back in for the last minute and stood at the top of the aisle with his book under his arm." }
        ] }
    ] },
    { t: 'p', text: "At ten past, the aisle jammed, as it always did, and for four seconds they were a foot apart in a river of backpacks." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“There’s a quiz Thursday. Through nine.”" },
    { t: 'p', text: "It was the voice for the building, bright, and the river took her. Two Thursdays ago there had been a joke folded inside it, where only one person would find it. He looked for one. There was a quiz, and it went through nine." },
    { t: 'p', text: "That was all of it. He heard her not say anything else. It took about as long to not say as it would have taken to say." }
  ],
  next: 'dock_mon'
});
