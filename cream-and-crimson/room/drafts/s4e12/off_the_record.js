// S4E12 off_the_record — "Another Thing" — TIER-1 (Wes/Caroline). CALL #93. Briscoe, the 4N landing (north stair, third step).
// Mon May 3, 11:56 PM – Tue 12:01 AM (five minutes: "shorter hours"; nothing_to_file counts the week's calls at five and the
// held line at two seconds). "Kincaid." He gives her "Declined."; she receives it well ("The desk has held space for that word since
// November."): the warmest ten seconds of the call, and no warmer than Thursday's lunch. m5 s4e12m5_piece (lede | form | citizen):
// she will not be complimented at length; Pohl has said "August" again. K-Rho: her house's interest in Third Street "lapsed at dinner
// without a motion"; she takes no credit; he knows whose it is. The field named for tomorrow; "diversified" once (a knowing callback).
// Q5 the approved summer, dry: Lake Forest from Sunday; an internship downtown "of the kind that is arranged," four days a week;
// Mr. Halloran's family eleven minutes away, "presented to me as a feature." Then "Off the record, Kincaid.": one line, another
// thing she will be writing this summer. He asks nothing (the "Almost" tray recalled). The table Tuesday at half past six, just the
// two of them; "Bring the accounting." He mentions Ruth Ann at ten; "I have been informed. Half past six leaves three hours."
// HIS LENS: a summer drawn up, and he is a call in it; the off-the-record line filed as a source being kept.
// NEVER: "Wes"; what the other writing is; a question from him about it; "Reid" from her; "Noted."; visit talk; Ruth Ann discussed.
// Flags: summerPlanted, otherWriting, krhoDropped, s4e12Piece. Stats: calls.count +1 (-> 93).
PART('off_the_record', {
  title: "Another Thing",
  location: "Briscoe Quad · the 4 North stairs",
  time: 'Mon May 3, 2010 · 11:56 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He took it on the north stair, third step from the landing, where he had taken it since March. Somebody on the floor below had propped the fire door with a trash can to let the air move, and the stairwell smelled of somebody’s burnt popcorn and the cinderblock’s own cold. The *Daily Student* was still in his back pocket, folded in four. He had sat down on it twice today before he thought to take it out, and both times he had left it where it was." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Mon 11:56 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { summerPlanted: true, otherWriting: true, krhoDropped: true } } },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "Correct, pleasant and on time, four minutes before the hour, the way it had been every night for a week. He had decided on the stairs how he would say it, and then he said it the way he had decided." },
    { t: 'p', text: "“Declined.”" },
    { t: 'p', text: "There was a silence. It was not one of the week’s silences. It was a person putting a thing down carefully on a desk." },
    { t: 'p', text: "“The desk has held space for that word since November,” Caroline said." },
    { t: 'p', text: "“Friday at ten to five. The prosecutor’s office. I didn’t open it till one this morning.”" },
    { t: 'p', text: "“Then it has been true since Friday without anybody’s help. That is the best kind of true.” A breath, and it was nearly a laugh, and it was not for him to hear and he heard it anyway. “I am very glad, Kincaid. I wished you to know that I am glad before I say anything else.”" },
    { t: 'p', text: "It lasted about ten seconds, all of it, and it was the warmest thing that had come down the line in a week. He sat on the step with his elbows on his knees and let it be what it was. Six months of it, and she had put *glad* at the top of her list, ahead of everything she had rung to say, and said it plainly, from the far side of campus. He did not try to make it last. He had learned the cost of that." },
    { t: 'p', text: "“You have also,” she said, and the desk came back into her voice like a woman sitting up straight, “been reading the finals issue. I can hear it in your pocket.”" },
    { t: 'choice', id: 's4e12m5_piece', style: 'dialogue', prompt: "*Six hundred words, below the fold. She will allow one sentence about it.*", options: [
      { tag: 'Exact', text: "“I could tell which sentence was Pohl’s.”",
        fx: { flag: { s4e12Piece: 'lede' }, log: "Mon May 3, call #93. I told her I could tell which sentence in her piece was Pohl’s. She said it was the better one." },
        blocks: [
          { t: 'p', text: "“I could tell which sentence was Pohl’s,” he said. “The first one. Everything after it was yours.”" },
          { t: 'p', text: "“The first one is the better sentence. I have told her so to her face and I do not propose to tell anybody twice.” A pause, very slight. “But it was observant of you, Kincaid. Most readers do not notice that a door has been rehung. They simply walk through it.”" }
        ] },
      { tag: 'Truth', text: "“The form. You made me look at the form.”",
        fx: { flag: { s4e12Piece: 'form' }, log: "Mon May 3, call #93. I told her the piece made me look at the form, and the line it doesn’t have. She said that was the piece." },
        blocks: [
          { t: 'p', text: "“The form,” he said. “You made me look at a piece of paper I’ll never see, and find the line that isn’t on it.”" },
          { t: 'p', text: "“That was the piece. Everything else was furniture.” She let a second go by. “Thank you. That is enough. Anything further would be a review, and the desk does not read its reviews.”" }
        ] },
      { tag: 'Joke', text: "“I read it like a citizen. Twice.”",
        fx: { flag: { s4e12Piece: 'citizen' }, log: "Mon May 3, call #93. I told her I read her piece like a citizen, twice. She said citizens were the intended readership." },
        blocks: [
          { t: 'p', text: "“I read it like a citizen,” he said. “Not like a source. Twice.”" },
          { t: 'p', text: "“Citizens are the intended readership. Sources are an occupational hazard.” He heard the corner of her mouth go and come back. “Twice is generous. Once is the custom. Thank you, Kincaid. That will do.”" }
        ] }
    ] },
    { t: 'p', text: "“Gretchen Pohl,” she went on, before he could add anything to it, “stopped me on the stairs of the Ernie Pyle building at four o’clock to say *August* again. She says it as other people say good afternoon. I have decided to take it as a greeting.”" },
    { t: 'p', text: "“August,” he said. “The beat.”" },
    { t: 'p', text: "“The beat. One further item, and then the desk will be brief, as it promised.” The paper sound. She had a list. “My house’s interest in Third Street lapsed at dinner this evening without a motion.”" },
    { t: 'p', text: "“Lapsed.”" },
    { t: 'p', text: "“Nobody moved to continue it. The president looked at the soup. The standards chair found she had a final at eight. It was very well done. It is the correct way for a house to drop a thing: nobody has to be seen holding it when it falls.”" },
    { t: 'p', text: "He knew whose it was. In the middle of April she had gone to the president of that house and to its standards chair and asked them to leave a girl on Third Street alone, and been told no, and told him so on a walk before a Range Rover came for her. A house that has said no to a thing does not let it go three weeks later at the soup course because the weather changed. Somebody had kept at it. She had done it the way she did everything that paper did, so that afterward it could not be found on her." },
    { t: 'p', text: "“Somebody must have—” he said." },
    { t: 'p', text: "“Nobody did anything, Kincaid. That is what *lapsed* means.” And that was all the credit she was going to take, which was none, and the subject was closed. “Tomorrow the state of Indiana goes to the polls. You will recall that you hold the field.”" },
    { t: 'p', text: "“Still diversified.”" },
    { t: 'p', text: "“The field is not a candidate. The desk will be saying so until the polls close, and for some time after, depending.”" },
    { t: 'p', text: "“Then I can’t lose.”" },
    { t: 'p', text: "“A diversified man cannot win either, Kincaid. He can only be present at other people’s results, holding a little of each.” She said it lightly. It was a good line, and she let it go past without waiting to see whether he had caught it, which a week ago she would not have done. A week ago she would have waited, and he would have thrown it back, and they would have been on the stair till one." },
    { t: 'p', text: "Then a pause, and her voice went drier, the way it did when she read out a thing that had been decided somewhere she had not been invited to sit." },
    { t: 'p', text: "“The desk is also in a position to announce its summer. It has been approved. I go home to Lake Forest on Sunday. There is an internship downtown, four days a week, of the kind that is arranged. And Mr. Halloran’s family are eleven minutes away, which has been presented to me as a feature.”" },
    { t: 'p', text: "“Eleven minutes,” he said." },
    { t: 'p', text: "“Measured with the lights in its favor.”" },
    { t: 'p', text: "He did not ask whose internship it was, or who had arranged it, or who had done the presenting. Rule Four. Home was hers to bring to the table or not. She had brought exactly this much, in the voice of somebody reading the minutes of a meeting about herself, and she had put a full stop after each piece." },
    { t: 'p', text: "Then the line was quiet in a way it had not been yet tonight. Not the held breath. Something more deliberate than that." },
    { t: 'p', text: "“Off the record, Kincaid.”" },
    { t: 'p', text: "He sat up on the step. It was the oldest rule they had. It had been the first rule of the whole thing, before Rule Four, before the desk had a name: there were things she said on the record, and things she said off it, and the second kind did not leave the stair they were said on. Ever. He had never once broken it." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“There is another thing I shall be writing this summer.”" },
    { t: 'p', text: "That was all of it. She did not say what, or for whom, or under what name, and she did not say anything after it to make it smaller. She let it sit on the line between them, and he understood without being told that she had said it to nobody else. Not her house, not her parents, not Pohl. Not the family eleven minutes away." },
    { t: 'p', text: "He did not ask. Last Thursday, across a tray, he had got as far as *Are you* and brought it down on a salad. This was not that. There was nothing here he wanted to ask and could not. This one he was not supposed to ask, and he would have known not to with his eyes shut." },
    { t: 'p', text: "“Okay,” he said again. It meant *received,* and she knew it did." },
    { t: 'p', text: "“Back on the record.” Brisk, as if a page had been turned. “Tomorrow. The table. Mr. Zhou has adjourned us without a day, and I decline to be adjourned. Half past six. Bring the accounting.”" },
    { t: 'p', text: "“Just us?”" },
    { t: 'p', text: "“Unless you know of a quorum I have overlooked.”" },
    { t: 'p', text: "He said it because she would already know it. Everybody he knew was told things in their proper order by the people whose place it was to tell them, and she would have had this one before he did." },
    { t: 'p', text: "“Ruth Ann’s coming by at ten.”" },
    { t: 'p', text: "“I have been informed.” Not a hitch in it. “Half past six leaves three hours. Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The line stayed open. Two seconds; he counted them, because he always did. He could hear the room at Read around her, a drawer, a page. Then it closed." },
    { t: 'p', text: "Five minutes. Shorter hours, as advertised." },
    { t: 'p', text: "He sat on the third step with the phone on his knee and the newspaper in his pocket. She had a whole summer drawn up: a house on Sunday, a train downtown four days a week, a family eleven minutes off with the lights in its favor. It had been approved by people who approved things. Somewhere in it, at about this hour, there was a telephone call, and he supposed that was him. He was a call in it. It was a good call to be. He had been worse things in other people’s summers." },
    { t: 'p', text: "And she had given him one line off the record. He turned that over and knew what it was. It was what you did with a good source: you trusted him with one true thing, so that he would stay a source. It was a kindness. It was a gracious woman deciding how the summer would go and making sure he knew he still had a place in it, at the hour she had chosen, five minutes long." },
    { t: 'p', text: "Downstairs somebody kicked the trash can out of the fire door and the door sighed shut. He went in." }
  ],
  next: 'no_quorum'
});
