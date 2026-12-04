PART('cut_formal', {
  title: "Boar’s Head",
  location: "Indianapolis · a hotel ballroom, a lobby, an elevator, a room on nine",
  time: 'Fri Dec 4, 2009 · 11:20 PM',
  pov: 'caroline',
  heat: 3,
  blocks: [
    { t: 'p', text: "The band was doing Motown in cummerbunds of its own. There was a ham on a silver board with a boy in a toque to carve it. On the bar sat a plaster boar’s head that somebody’s grandfather had bought, and it had been looking at the door since 1961." },
    { t: 'p', text: "Caroline had danced five. She was good at it, and Reid was better, and that was not nothing. For the whole of “Ain’t Too Proud to Beg” he had turned her out and brought her back without once looking at his feet or at hers, laughing, and for most of the song she had not been thinking about anything." },
    { t: 'p', text: "He danced as he did everything, as though the room had been booked for the two of them and everybody else had been kind enough to come." },
    { t: 'p', text: "Then it ended, and she had feet again. Tomorrow began at eight-thirty. She had drunk one glass of champagne and was carrying the second for cover." },
    { t: 'if', cond: "f.secondNo === 'sent'", then: [
      { t: 'p', text: "“Oh, hey,” Reid said, across a tray of champagne. He was loosened and cheerful. “G. Your thing. Kincaid said to tell you—” He got it right, like a phone number. “‘It was no in November and it’s no in December.’” He laughed. “I don’t know what the bet is, but I think you lost it.”" },
      { t: 'p', text: "She watched Garrett Strickland. He did not look at the message. He looked at the messenger, for one second longer than he had ever looked at Reid Halloran, and it was real attention, the kind he gave a balance sheet. Then the smile arrived." },
      { t: 'p', text: "“Then I owe him a drink.”" },
      { t: 'p', text: "She had been engaged to this fraternity’s manners her whole life, and she knew what that second was. She did not know what it was about." }
    ], else: [
      { t: 'if', cond: "f.secondNo === 'mailman'", then: [
        { t: 'p', text: "At the bar Reid told it as a story against himself, to Garrett Strickland, across a tray of champagne." },
        { t: 'p', text: "“So I’m stretching, and I give him your line, and he goes, ‘Don’t carry things for him, Reid. I mean that as a favor.’ Like a guidance counselor. I said, I’m not your pager.”" },
        { t: 'p', text: "Garrett laughed, exactly the right amount. “No. You’re not.” He patted Reid’s shoulder twice." },
        { t: 'p', text: "She said nothing. She had heard a boy she was not permitted to know be decent to the boy she was with, in the boy’s own delighted retelling, and there was nowhere in a ballroom to put that. She put it nowhere. She finished the second glass, which she had not meant to do." }
      ], else: [
        { t: 'p', text: "“Told him,” Reid said, at the bar, across a tray of champagne. “Your thing. He said thanks. That was it. The man is a wall.”" },
        { t: 'p', text: "Garrett Strickland nodded. He had a strip of tape across the bridge of his nose and a face that did not move under it. His eyes went, once, to the clock over the ballroom doors." },
        { t: 'p', text: "Reid took a glass off the tray and handed it to a pledge’s date who had none. He did not see the clock. He was not a person who needed one." },
        { t: 'p', text: "It was 11:38. She had seen Garrett read it as you read a meter. She did not know what was on the meter." }
      ] }
    ] },
    { t: 'p', text: "At 11:45 the bandleader started introducing his horn section, one name at a time, over the opening bars of “My Girl.” Garrett touched his treasurer’s elbow and said a word. Then he walked out of his own formal, through the ballroom doors toward the lobby, alone and unhurried, with a hand going to his inside pocket as he went." },
    { t: 'p', text: "He was gone a quarter of an hour. She clocked the time because she clocked everything, and entered it under *unexplained.* A girl beside her, in a dress the same wine color as her own, said something about the ham. She answered it." },
    { t: 'card', kind: 'time', text: "12:50 AM" },
    { t: 'p', text: "At ten to one the lobby was coats. A first-year in a rented tuxedo went by under an armful of them. Beside the concierge desk there was a glass door, and through it a small room with two computers and one chair, pushed back and not pushed in." },
    { t: 'p', text: "Garrett was at the valet stand with a mint. He held the elevator for them." },
    { t: 'p', text: "In the elevator he did not stand too close. He took her in as one checks a column, top to bottom, once. Then he spoke, pleasantly, to Reid." },
    { t: 'p', text: "“She’s got a long day tomorrow. Get her to bed, Halloran.”" },
    { t: 'p', text: "Reid laughed. The doors opened on nine. She got out first." },
    { t: 'card', kind: 'location', text: "Nine" },
    { t: 'p', text: "Reid had his tie undone and his shoes off. He was happy, and a little drunk, and kind." },
    { t: 'p', text: "“Zipper?” he said, behind her, like a man asking about a door he had been through before." },
    { t: 'p', text: "“There’s a hook first.”" },
    { t: 'p', text: "He was careful with the hook and eye. It took him one try." },
    { t: 'p', text: "She wanted a warm person tonight, and he was one. She turned around inside the open dress and kissed him first, and meant that much of it." },
    { t: 'p', text: "It was easy. He was generous in it, as he was in everything: his mouth on her throat and then her breasts, his hand between her legs before he asked anything for himself. When he was inside her she had her knees up and her palm flat on his back, and she moved with him, and she was there for most of it." },
    { t: 'p', text: "For part of it she was counting houses. Ten, then nine. She came back. He did not know she had been gone." },
    { t: 'p', text: "“Care,” he said into her shoulder when he came, the way a man says grace." },
    { t: 'p', text: "After, he was asleep in four minutes, with one arm across her as you leave an arm across a seat. She lifted the arm." },
    { t: 'p', text: "She set the hotel alarm and the telephone alarm, both, for 5:50. Then she lay on her side of a large bed and did the nineteen houses in order in the dark, like a rosary in a language she had been raised in and did not believe." },
    { t: 'p', text: "The flats were in the tote. The tote was by the door." }
  ],
  next: 'cut_lines'
});
