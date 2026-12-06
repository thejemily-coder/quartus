// S3E03 immy_call — DON'T GO road (immyLast:'phoned'); the canon expectation. Not a desk call: calls.count is NOT touched.
// e3c3_immy (DON'T): immySaid 'think' | 'sorry' | 'like'. "Bring the book back when you know." verbatim on every option.
// No name or house given. She is not humiliated and does not plead; she hangs up first. Stinger exterior, under fifty words.
PART('immy_call', {
  title: "Bring the Book Back When You Know",
  location: "Briscoe Quad, the north stairs",
  time: 'Tue Jan 19, 2010 · 9:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He did not text it. A text could be read in capitals, at whatever volume she chose, in front of whoever was in the room, and then kept. He scrolled past her thread to the number under it and pressed it before he could compose anything, because anything he composed would be worse." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'wes', text: "IMMY (FOOTNOTES) · calling", time: '9:30 PM' }
    ] },
    { t: 'p', text: "It rang four times. On the fourth there was a clatter, the sound of a telephone being found under paper, and then her voice, sharp with suspicion." },
    { t: 'p', text: "“You’ve never rung me. Is someone dead?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Then you’re not coming.”" },
    { t: 'p', text: "She had it before he had started. He could hear her room round her: the radiator, a page turning over, the boom box low, something with guitars that he did not know. She did not let the silence go on long enough for him to have to fill it. She was brisk, and she was brisk on purpose, the way a person walks fast past a dog." },
    { t: 'p', text: "“Fine. Say it anyway. You rang. You might as well get the use of it.”" },
    { t: 'p', text: "He said it straight, because she was the last person in Bloomington who would forgive him a curve. He wasn’t coming tonight. He didn’t think he was going to come again, not like that. And it wasn’t about her." },
    { t: 'p', text: "“It never is,” Immy said. “Go on.”" },
    { t: 'p', text: "“There’s somebody.”" },
    { t: 'p', text: "“Of course there is.”" },
    { t: 'p', text: "“It’s new. It’s, like, four days.”" },
    { t: 'p', text: "“Four days.” He heard a pencil go down on a desk. “Kincaid, Napoleon was in Moscow for five weeks waiting on a letter. Four days is nothing. Four days is a *weekend.*” A pause, in which she seemed to look at what she had said and find it not quite what she meant. “Sorry. No. That was the seminar talking. Four days is a real number. Go on.”" },
    { t: 'p', text: "There was nothing else to go on with. He sat on the step with the Morrow on his knee and the penny by his heel and waited for whatever she was going to do with it." },
    { t: 'p', text: "What she did was ask him a question, the plainest one, in the voice she used in the seminar when she had stopped performing and actually wanted the answer." },
    { t: 'p', text: "“Are you happy?”" },
    { t: 'choice', id: 'e3c3_immy', style: 'dialogue', prompt: "*She asked it the way she asks for a date: she will check it.*", options: [
      { tag: 'Honest', text: "“I think so.”",
        fx: { flag: { immySaid: 'think' }, log: "He telephoned Collins instead." },
        blocks: [
          { t: 'p', text: "“I think so,” he said." },
          { t: 'p', text: "There was a sound on the line that was not quite a laugh. It was the sound she made in the seminar when somebody handed her exactly the word she had been waiting for, and she was too fond of them to be pleased about it." },
          { t: 'p', text: "“You *think.* Bring the book back when you know.”" }
        ] },
      { tag: 'Sorry', text: "“I’m sorry.”",
        fx: { flag: { immySaid: 'sorry' }, log: "He telephoned Collins instead." },
        blocks: [
          { t: 'p', text: "“I’m sorry,” he said." },
          { t: 'p', text: "“Don’t. I had a nice autumn.” She said it at once, and lightly, and then not so lightly. “I had a nice autumn and a good Wednesday and you’re ringing me instead of texting me, which is the most Midwestern apology I’ve ever had, and I accept it, and I didn’t want one.” A breath. “Are you, though? Happy. You didn’t say.”" },
          { t: 'p', text: "“I think so.”" },
          { t: 'p', text: "“You *think.* Bring the book back when you know.”" }
        ] },
      { tag: 'Warm', text: "“You’d like her.”",
        fx: { flag: { immySaid: 'like' }, log: "He telephoned Collins instead." },
        blocks: [
          { t: 'p', text: "“You’d like her,” he said." },
          { t: 'p', text: "“I expect I would. That’s rather the trouble with you.” A pause, in which a page turned somewhere in Collins and was smoothed flat. “You didn’t answer. I notice when people answer a different question. It’s most of my method.”" },
          { t: 'p', text: "“I think I am.”" },
          { t: 'p', text: "“You *think.* Bring the book back when you know.”" }
        ] }
    ] },
    { t: 'p', text: "Then, lighter, as if she had put the heavy end of something down and picked up the handle: “And finish it first. It is due the twenty-fifth. I will take it late. I will not take it unread.”" },
    { t: 'p', text: "“I’m nine pages further than I was this afternoon.”" },
    { t: 'p', text: "“Nine pages. He’s burning his papers in a courtyard. I know exactly where you are. You’re at the bit where he finally understands it’s over and decides to have it bound.”" },
    { t: 'p', text: "He laughed. He had not meant to, and she heard it, and he could hear her decide to let him have it." },
    { t: 'p', text: "Then there was a silence, and it was hers. He did not put anything into it. He had learned, in a stairwell much like this one, that some silences belong to the other person and you leave them where they are. It went on for a while. He could hear the guitars in her room, and then not, as if she had reached over and turned them down." },
    { t: 'p', text: "“Monday’s reading is Vilna,” Immy said. “I’ll do it alone and be insufferable about it in the room.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You’ll have to sit across from it. That’s your punishment. It’s a very mild one. I’m told I’m quite good company when I’m insufferable.”" },
    { t: 'p', text: "“You are.”" },
    { t: 'p', text: "“I know. I was fishing. Don’t encourage me.” And then, in a voice with no performance anywhere in it: “Good night, Kincaid. The eleventh stands.”" },
    { t: 'p', text: "She hung up first. He had known she would. He sat with the phone against his knee until the screen went dark by itself, and then he opened the Morrow at the transfer and read the same paragraph three times, about a man burning letters in a courtyard so that nobody would read them later, and did not take in a word of it." },
    { t: 'p', text: "Upstairs somebody was running the vacuum in the lounge at twenty to ten, which was against every rule the floor had. He went up anyway. It was a Tuesday night and he had a court tomorrow, and after the court there was a door." },
    { t: 'card', kind: 'location', text: "Collins" },
    { t: 'p', text: "An index card on a corkboard over a desk, under a string of red lights: **THE 11TH STANDS.** A hand takes it down. Turns it over. The back is blank. The card goes up again the same way round, on the same pin." }
  ],
  next: 'wednesday_early'
});
