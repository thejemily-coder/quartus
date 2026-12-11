// S3E07 cold_open — "Four Coffees". Group E (Opus). heat 0. No meter moves.
// Thu Feb 11, 5:15 AM and 7:50 AM. Sully through the wall, bright: "Forty-five." Nothing in it for the player to hear.
// The KELSEY thread: nothing in it since Tuesday noon ("PAPERWORK... all of him", s3e06 ruling_noon); unopened since Wednesday noon. He has the word "plain" and no sentence (no source named; no Caroline interior).
// e7m1_scissors (phone, Lindsay, 7:38): scissorsReply 'mine' | 'both'. Lindsay punctuates. "8. bring the neck." (her neckline, Thursday).
// Tenth Street, 7:50: two coffees he has not worked out how to hand over; he has got as far as "I should have said why."
// Kelsey the other way with two of her own. Six feet. A bus. Four coffees. NO dialogue between them: the bench has her first word.
// No temperature figure.
PART('cold_open', {
  title: "Four Coffees",
  location: "Briscoe Quad · 4N-12, then Tenth Street",
  time: 'Thu Feb 11, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'p', text: "Through the wall, easy, in the voice of a man already halfway into his coat:" },
    { t: 'p', text: "“Forty-five.”" },
    { t: 'p', text: "“Forty-five,” Wes said to the plaster." },
    { t: 'p', text: "A door went, and boots in the hall, and the stair door, and nothing." },
    { t: 'p', text: "Wes had been awake for it. He had been awake for most things since about two." },
    { t: 'p', text: "The phone lay on his chest, face up, the way it always lay. The thread at the top said KELSEY (SCOREBOARD), and the last thing in it was from Tuesday noon, cheerful, in capitals, and it had sat there being cheerful ever since. Nobody had put anything under it." },
    { t: 'p', text: "He had a word. The word was *plain,* and it was a good word, and he lay there holding it like a nail with no board to put it in." },
    { t: 'card', kind: 'time', text: "7:38 AM" },
    { t: 'p', text: "He was on the stairs with his coat half on when the phone went in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0139', items: [
      { from: 'lindsay', text: "did you do something or do i need to come over there. i have scissors.", time: 'Thu 7:38 AM' }
    ] },
    { t: 'p', text: "Lindsay Arnett was the only person he knew who put a period on a lowercase text. She did it the way other people cocked a gun." },
    { t: 'choice', id: 'e7m1_scissors', style: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0139', time: 'Thu 7:39 AM', prompt: "*The older sister. She has scissors.*", options: [
      { tag: 'Own it', text: "“i did. on my way to fix it.”", sms: "i did. on my way to fix it.",
        fx: { flag: { scissorsReply: 'mine' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0139', items: [
            { from: 'lindsay', text: "good. thursday still stands. 8. bring the neck.", time: 'Thu 7:40 AM' }
          ] },
          { t: 'p', text: "*Still stands.* It was not a pardon. It was a calendar, and he was still on it." }
        ] },
      { tag: 'Both', text: "“she did a voice. i did a principal. both.”", sms: "she did a voice. i did a principal. both.",
        fx: { flag: { scissorsReply: 'both' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0139', items: [
            { from: 'lindsay', text: "oh my god she did the caveman. she did that to travis at his own wedding. 8. bring the neck.", time: 'Thu 7:41 AM' }
          ] },
          { t: 'p', text: "He read it twice on the landing. There was a whole wedding in it he had not been told about, and a brother who had survived it, and still a time at the bottom, as if nothing had happened at all." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Tenth Street · 7:50 AM" },
    { t: 'p', text: "The plows had thrown the snow up knee-high on both sides of Tenth, so that the sidewalk was a trench. His breath went out in front of him and he walked into it." },
    { t: 'p', text: "He had two coffees in a cardboard carrier from the C-store under Briscoe, a large for her, because she drank a large and lied about it. He had not worked out how to hand it over. You could not hold out a coffee to a person and say a true thing at the same time. One of your hands was always busy." },
    { t: 'p', text: "He had the first sentence. He had got that far. *I should have said why.* After that the sidewalk went on and the sentence did not." },
    { t: 'p', text: "He was walking fast, toward Teter, and was most of the way past the Arboretum when he saw the scarf." },
    { t: 'p', text: "Yellow. Coming the other way down the trench, toward Briscoe, fast, with her head down and her shoulders up and her hair stuffed into a knit hat any old how. She had a cardboard carrier in front of her in both hands, held out a little from her body." },
    { t: 'p', text: "Two coffees." },
    { t: 'p', text: "She looked up when he was ten yards off. Neither of them stopped at once. They came on a few steps each, the way two people do in a hallway, and then there was nowhere left to go, and they stopped." },
    { t: 'p', text: "Six feet of shoveled concrete between them, and a rind of salt." },
    { t: 'p', text: "The 6 bus went by on Tenth, close, and threw a little gray slush at the bank, and was gone, and the street was quieter than before it came." },
    { t: 'p', text: "Four coffees." },
    { t: 'p', text: "She looked at his carrier. She looked at hers. Then she looked at him, and her face was not doing anything. It was not doing a voice, or a bit, or a play-by-play. It was only her face, red at the nose, the scarf up to the chin. He had not seen it like that often. Every time he had, he had not been able to look anywhere else." },
    { t: 'set', fx: { log: "Thu Feb 11. Four coffees on Tenth Street." } }
  ],
  next: 'arboretum_bench'
});
