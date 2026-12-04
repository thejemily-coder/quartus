PART('flight', {
  title: "Detroit",
  location: "The Kincaid house · the kitchen, the den",
  time: 'Fri Dec 25, 2009 · 4:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He went to the kitchen for the milk, and there was nobody in it, which on Christmas in that house happened about once." },
    { t: 'p', text: "The note was on the refrigerator, dead center, under the Indiana magnet, where his mother put the things she meant everybody to read and nobody to mention. Blue ballpoint, every letter standing straight up as if it had been told to." },
    { t: 'p', text: "*Your son drives at the limit and asks before he turns the wrong way.*" },
    { t: 'p', text: "He read it on his way to the milk. He got the milk. He poured it, and put the carton back on the shelf in the door, and on the way back past the refrigerator he read it again." },
    { t: 'p', text: "The second time was not for the milk." },
    { t: 'p', text: "Nobody came in. He stood there with the glass a little longer than a glass takes, and then he took it upstairs." },
    { t: 'p', text: "The Morrow was on his desk with the Madison bus transfer at page 240. His phone was beside it, and it lit while he was looking at the book." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'IMMY (FOOTNOTES)', text: "merry christmas kincaid. on this day in 1812 your man had been home in paris a week pretending he hadn't mislaid an army. what's your excuse", time: 'Fri 4:44 PM' }
    ] },
    { t: 'choice', id: 'e6m5_immy', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: '4:47 PM', prompt: "*She wants an excuse. On Christmas. In lower case.*", options: [
      { tag: 'Shop', text: "“p. 240. he's blaming the weather. merry christmas, footnotes.”", sms: "p. 240. he's blaming the weather. merry christmas, footnotes.",
        fx: { flag: { immyXmas: 'history' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "everyone blames the weather. the weather was on time. read faster.", time: '4:51 PM' },
            { from: 'IMMY (FOOTNOTES)', text: "and merry christmas. don't tell lowell i said it first.", time: '4:52 PM' }
          ] },
          { t: 'p', text: "He did not tell Lowell. He turned a page." }
        ] },
      { tag: 'Light', text: "“my excuse is i'm still checking a source from the 17th. it holds.”", sms: "my excuse is i'm still checking a source from the 17th. it holds.",
        fx: { flag: { immyXmas: 'flirt' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "citation accepted. you still owe me a book and an argument. the 11th.", time: '4:51 PM' },
            { from: 'IMMY (FOOTNOTES)', text: "(it does hold.)", time: '4:52 PM' }
          ] },
          { t: 'p', text: "He laughed at the desk, once, the way he had at a couch cushion on Wednesday. Then he turned a page." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "The den" },
    { t: 'p', text: "The television in the den had been on basketball since noon with the sound off, nobody watching it, which was what it was for. At ten to five Maggie’s phone went, and she stood up to take it, and with her free hand found the remote and turned the sound on, because something in the way her friend said her name made her want the room to know what she was about to know." },
    { t: 'p', text: "A crawl first, along the bottom. Then the game was gone and there was an anchor." },
    { t: 'p', text: "A Northwest flight from Amsterdam, on its way in to Detroit, a little before noon. A passenger had tried to set something off. Other passengers and the crew had stopped him. The plane had landed. Nobody had been killed." },
    { t: 'p', text: "That was all they had. The anchor said it twice, in slightly different words, the way you say a thing twice when it is all you have. There was a picture of a runway in the rain and nothing on it." },
    { t: 'p', text: "Maggie was by the window with the phone to her ear. “No. No, stay where they put you. Because they *said*, Lauren. Do what they say.” A pause. “Then eat something. There’s always someplace— Lauren. Eat something.”" },
    { t: 'p', text: "Their mother had come to the doorway with a dish towel and stopped in it." },
    { t: 'p', text: "Teddy was on the floor with the media guide. He looked up at the screen and then at their father. “Is it like the other time?”" },
    { t: 'p', text: "He had been three the other time. He knew it only as a thing grown-ups had a voice for." },
    { t: 'p', text: "“No,” said their father. “Somebody stopped him. Sit down, Ted.”" },
    { t: 'p', text: "Teddy sat down. He had been sitting down. He sat down further." },
    { t: 'p', text: "Their father was at one end of the couch and Denny was at the other, and they were sitting the same way, right ankle on left knee, one hand on the shin, the other on the armrest, like a pair of bookends somebody had bought separately and put on the same shelf. Neither of them knew it. Lincoln knew it. He was on the hearth with the camera in his lap, and he looked at the two of them, and did not raise it." },
    { t: 'p', text: "“Passengers got him,” Denny said, to the television." },
    { t: 'p', text: "“That’s what they said.”" },
    { t: 'p', text: "“Huh.” Denny took his ankle off his knee and put it back. “Nobody waited to be told.”" },
    { t: 'p', text: "Their father turned his head and looked at his brother for about a second. Nobody added anything. The anchor said it a third time." },
    { t: 'p', text: "Lauren, it turned out, was all right, and sitting on her suitcase, and had been given a pretzel, and was going to be there a while. Maggie told the room so, and sat down on the arm of the couch beside their father, and he moved his elbow off the armrest for her without looking." },
    { t: 'p', text: "At six their mother took the remote off the coffee table and turned the sound back down. She stood a moment with it in her hand, as if she might need it again. Then she put it down where it went, and went into the kitchen, and put the ham back out." }
  ],
  next: 'cut_dessert'
});
