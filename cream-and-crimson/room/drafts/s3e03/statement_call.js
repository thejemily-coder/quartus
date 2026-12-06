// S3E03 statement_call — TIER-1 (W/C). Call #11, eleven minutes exactly. Three variants on stmtKelsey (call | text | wells).
// Fixed fx, every road: caroline.trust +1 (15 -> 16, clamp 18), caroline.tension +1 (16 -> 17, clamp 18), calls.count 10 -> 11.
// Flag: stmtAfter. pastIt is NOT set. The Statement is the DECISIONS form to the letter; "Received." stands alone;
// the reply is the sheet's wording; the "courtesy has recurred" line only on minuteWhy:'said'. No name, no question about the girl.
// Pauses are counted, never described. His closing interior is sincere and is not corrected.
PART('statement_call', {
  title: "Received",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Fri Jan 22, 2010 · 12:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step by a quarter to twelve, twenty minutes early, with no book. He had not brought the Morrow. He did not want to be found reading." },
    { t: 'p', text: "He had the sentence. He had started on it at four o’clock, coming back from Ballantine, and it had taken him as far as the crosswalk on Fee Lane to see that the plain version would not do. *I’m seeing somebody* was true. It was nobody’s grammar, though, and it had a door in it that anyone might walk through and ask things. The desk had a form for a fact that did not want questions. She had drawn it up herself." },
    { t: 'p', text: "*Third party* had come to him at the crosswalk, and he had been pleased with it for a block. *No determination* was the honest part. He had a Friday, a Sunday and a Wednesday, and no word for what they added up to, and he was not going to tell a desk a word he did not have." },
    { t: 'p', text: "He had said it once today already, at ten to seven in the morning, by a steel door, in his own grammar. He had been asked for a minute, and had gone round to the front. He did not think about that now. It was a different desk." },
    { t: 'if', cond: "f.stmtKelsey === 'text'", then: [
      { t: 'p', text: "He sent it at two minutes to twelve. It had been typed since half past eight. He read it through once more, for the commas, and it went as one message, the whole of it, with a small sound like a page being turned somewhere else." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'wes', text: "Statement. The source has been seeing someone. The source has at this time made no determination as to the status of the source and the third party, but can provide corrections as frequently or infrequently as the desk prefers.", time: 'Thu 11:58 PM' }
      ] },
      { t: 'p', text: "Midnight went by on the Hamilton. Her curfew went by with it. Two floors down somebody was running a vacuum, late, and apologizing to a door." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Received.", time: 'Fri 12:01 AM' }
      ] },
      { t: 'p', text: "It was one word, with its period. He had sent her the same word a hundred times. He had not known until now what it weighed at the other end." }
    ], else: [
      { t: 'p', text: "The penny was by his heel, heads up. He had the Hamilton turned to the inside of his wrist, where he could see it without looking as if he were looking, though there was nobody on the stair to care which." }
    ] },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:05 AM' }
    ] },
    { t: 'p', text: "Five past twelve. One ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "It was her stair. He heard the concrete in it, and a radiator knocking, and the fire door that had never quite shut." },
    { t: 'p', text: "“The desk was inside the door at two minutes to midnight and is on a landing in its coat. The light on this stair is on a timer, Kincaid. It goes out if one keeps still. I have been waving at it like a woman hailing a cab.”" },
    { t: 'p', text: "“Ours just hums.”" },
    { t: 'p', text: "“Yours is honest. This one wants to be entertained.”" },
    { t: 'if', cond: "f.stmtKelsey === 'text'", then: [
      { t: 'p', text: "“The desk has read a filing. It observes that the source chose to be read rather than heard, and makes nothing of that.”" },
      { t: 'p', text: "“It seemed like the form.”" },
      { t: 'p', text: "“It is the form. The desk drew it up and can hardly object when it is used.” The radiator knocked. “It was correctly punctuated. I should like that entered, since it will not have been easy on that telephone.”" },
      { t: 'p', text: "“Entered.”" },
      { t: 'p', text: "“Then the desk replies. By voice. It does not put this sort of thing in writing twice.”" }
    ], else: [
      { t: 'if', cond: "f.stmtKelsey === 'wells'", then: [
        { t: 'p', text: "“The desk undertook to reply to a filing made in a reading room.”" },
        { t: 'p', text: "“It did.”" },
        { t: 'p', text: "“It is doing so. The source may sit down, if he is standing.”" },
        { t: 'p', text: "He was standing. He had not known it. He stayed where he was, with one hand on the rail, which was cold and had been painted a great many times." }
      ], else: [
        { t: 'p', text: "“The desk notes that Mr. Zhou has now been a record and a quorum in one week and has asked for nothing. The desk distrusts that in a man and finds it cannot in him.”" },
        { t: 'p', text: "“He carried the coffee tray home. The whole way to Briscoe. He said you don’t leave cardboard in a library.”" },
        { t: 'p', text: "“Then he has been a record, a quorum and a department of sanitation, and it is only Thursday. See that he is thanked. Not in rice. He will count it.”" },
        { t: 'p', text: "“It’s Friday.”" },
        { t: 'p', text: "“By five minutes. The desk does not recognize a Friday until it has slept on it.”" },
        { t: 'p', text: "“He called you ‘Ma’am.’”" },
        { t: 'p', text: "“He did. I have been called a number of things in that library and it is the first I should like to keep. Do not tell him. He will put it on the invoice.”" },
        { t: 'p', text: "“Entered. What did the house want with you today?”" },
        { t: 'p', text: "“A tea. At four, for eleven alumnae, nine of them in hats. The desk poured. It is told it pours well and has been asked to pour again, which is how one is punished in that house: by being good at something in front of them.”" },
        { t: 'p', text: "“And the altos?”" },
        { t: 'p', text: "“The altos were told on Tuesday that they were flat. The desk was not flat. The desk was standing next to the girl who was, and has been convicted along with her. There is a second practice. It is on a Sunday afternoon. I was not aware that a Sunday afternoon could be taken from a person. I had thought there was a statute.”" },
        { t: 'p', text: "“Four notes.”" },
        { t: 'p', text: "“And they want all four. One would have thought three, sincerely meant.” Something scraped on her side, a shoe on a step. “The source’s forehead was noted at the session. It is a yellow the desk has only ever seen on a legal pad. Has it been looked at?”" },
        { t: 'p', text: "“By a nursing student. On the court. She used her thumb.”" },
        { t: 'p', text: "“Then it has been looked at. There is a seam in it.”" },
        { t: 'p', text: "“That’s the ball.”" },
        { t: 'p', text: "“Then the source has been autographed. I’d keep it out of the sun.”" },
        { t: 'p', text: "He laughed, and it went up the well and came back smaller. That was two minutes. She had not mentioned a buff card with two letters in a box. He had not mentioned it either. It was in a handbook, somewhere up that stair of hers, and it could stay there." },
        { t: 'p', text: "Then she stopped. She left him a silence. It was the one she had left at the table, the same size, with the same door in it." },
        { t: 'p', text: "“The source had a filing.”" },
        { t: 'p', text: "He found that he had stood up. He did not remember doing it. He had a hand on the rail, which was cold and had been painted a great many times, and the sentence was where he had left it at four o’clock, entire." },
        { t: 'p', text: "It was her form. She had built it on a porch in October, to get round a rule of her own, and he had read the rule more carefully than she had. A statement asked for nothing. It put a fact on the table and took its hand away. He had not been able to think of a kinder way to tell anybody anything, and he had been thinking since four." },
        { t: 'p', text: "“Statement. The source has been seeing someone. The source has at this time made no determination as to the status of the source and the third party, but can provide corrections as frequently or infrequently as the desk prefers.”" },
        { t: 'p', text: "The line stayed open. He could hear the radiator on her end, and a long way off, in some other part of that building, a door. He counted. He did not mean to; he counted everything. He got to nine." },
        { t: 'p', text: "“Received.”" },
        { t: 'p', text: "Another gap. He got to four." }
      ] }
    ] },
    { t: 'p', text: "Then it was the desk’s voice, at the desk’s pace, with every word set down where she wanted it." },
    { t: 'p', text: "“The desk will take corrections at whatever frequency the source judges newsworthy. The desk observes that it has at present eleven minutes, a paddle to sand, and no standing. It is not asking a name.”" },
    { t: 'if', cond: "f.minuteWhy === 'said'", then: [
      { t: 'p', text: "“The desk had a walk entered on the fifteenth as a courtesy. It notes that the courtesy has recurred.”" },
      { t: 'p', text: "It was dry. It was the nearest thing to a joke anywhere on that stair. She had gone and found it and handed it across, so that he would have something to hold." },
      { t: 'p', text: "“It has,” he said." },
      { t: 'p', text: "“Then it is no longer a courtesy. It is a custom. Entered as one.”" }
    ] },
    { t: 'p', text: "*No standing.* He had read those words in her hand once, in December, on a card. Tonight they came third in a list, after the minutes and the paddle. He took them as a list. It was the desk’s inventory, a friend’s, read out fairly: what she had, and what she did not claim." },
    { t: 'if', cond: "f.stmtKelsey === 'wells'", then: [
      { t: 'p', text: "“The desk would observe,” she said, “that the source filed with a witness due back at any moment. It has not decided what that was.”" },
      { t: 'p', text: "“It was ten to ten. It was when I had it.”" },
      { t: 'p', text: "“That is one account. The desk will keep the question open and will not be reporting its findings.”" }
    ] },
    { t: 'choice', id: 'e3c11_after', style: 'dialogue', prompt: "*Filed, received, replied to. The line is still open.*", options: [
      { tag: 'Desk', text: "“That’s all.”",
        fx: { flag: { stmtAfter: 'all' }, log: "Statement filed. Received." },
        blocks: [
          { t: 'p', text: "“That’s all,” he said." },
          { t: 'p', text: "“It is a good deal for ‘all.’ Entered.”" }
        ] },
      { tag: 'Truth', text: "“The source wanted the desk to hear it from the source.”",
        fx: { flag: { stmtAfter: 'source' }, log: "Statement filed. Received." },
        blocks: [
          { t: 'p', text: "“The source wanted the desk to hear it from the source.”" },
          { t: 'p', text: "A breath. Only the one." },
          { t: 'p', text: "“The desk has heard it from the source. That is noted separately.”" },
          { t: 'p', text: "It was the only warm thing she said all night, and she said it faster than anything else." }
        ] },
      { tag: 'Correction', text: "“Correction. The desk is second. A front desk had it first, this morning.”",
        fx: { flag: { stmtAfter: 'second' }, log: "Statement filed. Received." },
        blocks: [
          { t: 'p', text: "“Correction,” he said. “The desk is second. A front desk had it first, this morning.”" },
          { t: 'p', text: "The radiator knocked, and stopped knocking. He counted again. He got to twelve." },
          { t: 'p', text: "“…Then the source has been thorough. The desk prefers second to never. It will not prefer third.”" },
          { t: 'p', text: "“It won’t have to.”" },
          { t: 'p', text: "“That is a forecast. The desk enters facts. It will enter that one when it is one.”" }
        ] }
    ] },
    { t: 'if', cond: "f.stmtKelsey === 'text'", then: [
      { t: 'p', text: "That was four minutes. She spent the next seven on a hill in Lithuania." },
      { t: 'p', text: "“Now. The desk was abandoned outside Vilna at ten o’clock, with the pay chests at the foot of a hill, so that somebody could fetch coffee. It would like to know what became of the money.”" },
      { t: 'p', text: "“The men took it. Theirs and the other side’s. There were Cossacks in the same wagons at the same time, filling their coats, and nobody fought. There wasn’t time to fight.”" },
      { t: 'p', text: "“How much?”" },
      { t: 'p', text: "“Ten million. About. In coin.”" },
      { t: 'p', text: "“And nobody signed.”" },
      { t: 'p', text: "“Nobody.”" },
      { t: 'p', text: "“Mr. Zhou was right, then; it is a finding. And the Emperor, while his payroll is being shared out on the ice?”" },
      { t: 'p', text: "“Gone five days. In the sleigh, under a false name. He’s down as his own aide’s secretary.”" },
      { t: 'p', text: "“What name?”" },
      { t: 'p', text: "“Rayneval.”" },
      { t: 'p', text: "“So one man in Europe knew where he was and what he was called, and it was the one who later wrote the book. The desk approves of the arrangement. Who came out last?”" },
      { t: 'p', text: "“Ney. On foot, with a musket. He’s supposed to have said he was the rear guard.”" },
      { t: 'p', text: "“Was he?”" },
      { t: 'p', text: "“By then, yeah. All of it.”" },
      { t: 'p', text: "She took him over the bridge at Kovno and wanted to know who had counted the men on the far side, and whether the count was to be trusted. She asked it all in order, as an examiner would. She wrote none of it down. He would have heard the pen." }
    ] },
    { t: 'p', text: "She went back to business then. She went with care, like a person crossing a floor she has just washed." },
    { t: 'p', text: "“The paddle.”" },
    { t: 'p', text: "“You presented your paddle. A week ago.”" },
    { t: 'p', text: "“The desk presented its own. This one is Miss Kowalczyk’s. She sanded it across the grain, on the porch, and wept, and the desk does not care to see a porch in tears. It has taken the thing in. It is told this is a kindness and has asked that it not get about.”" },
    { t: 'p', text: "“It won’t get about.”" },
    { t: 'p', text: "“And the landing. Saturday, by nine, with the duster. Mrs. Pemberton inspected last week with a white glove. I had always taken that for a figure of speech. It is a glove. She keeps it in her apron.”" },
    { t: 'p', text: "“Did you pass?”" },
    { t: 'p', text: "“The glove came away gray, and she said, ‘Well, dear, it’s an old house.’ The desk has decided that was a pass.”" },
    { t: 'p', text: "He laughed. It was a real one, and it surprised him, and she let a beat go by so that he could have it." },
    { t: 'p', text: "“Sunday’s examination is at eight. On the staircase. By candle; the house has electric light and for one evening a year declines to use it. One stands on the lower landing, which the desk has dusted, and is asked for faces by people one cannot see. The desk will report.”" },
    { t: 'p', text: "“Do they tell you which faces?”" },
    { t: 'p', text: "“They do not. There are eleven hundred and some, and they may ask for any forty. A year is called out of the dark, and a row, and a place in the row, and one supplies the girl. The desk has them by the pearls up to the war in Vietnam, and after that by the hair, which got a good deal worse before it got better.”" },
    { t: 'p', text: "“You’ll want examining.”" },
    { t: 'p', text: "“The desk will telephone on Saturday for that purpose. It will not say when. Have the watch.”" },
    { t: 'p', text: "“I’ll have the watch.”" },
    { t: 'p', text: "“And Session Three reverts to Tuesday. The altos have been promised their Tuesdays back, in writing, by a junior. Tell the quorum.”" },
    { t: 'p', text: "“He’ll have drafted the notice.”" },
    { t: 'p', text: "“He will have drafted two, and a form for objections.” It was nearly her ordinary voice. It was past midnight, and she had been a lamb since seven that morning; he put the difference down to the hour. “The score, then, on Sunday.”" },
    { t: 'p', text: "“The source will want the score.”" },
    { t: 'p', text: "“The source will have the score. It will be all of them.”" },
    { t: 'p', text: "“Don’t be kind to them.”" },
    { t: 'p', text: "“The desk had that advice on Sunday last and has not mislaid it.” A coat moved. “Eleven minutes, Kincaid.”" },
    { t: 'p', text: "He turned his wrist over. It was eleven minutes. The desk rounded up; it always had. Tonight there was nothing left over to round. She had made it be eleven minutes." },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "There was no clasp. The line closed on her side, gently, the way a person sets down a receiver in a building where people are asleep." },
    { t: 'beat', text: "*11:00*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'if', cond: "s['caroline.trust'] < 18", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'if', cond: "s['caroline.tension'] < 18", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'p', text: "He sat down on the step. The bulb hummed in its cage. Below him the building had gone quiet a floor at a time, as it did after midnight, and the penny was where it always was. He had carried one sentence about since four in the afternoon, through a lobby and a library and down a west stair behind a man with a cardboard tray. He did not have it any more. His hands felt like hands that had put down a table." },
    { t: 'p', text: "He had told her the truth in her own grammar and she had taken it without a mark. He thought that was what it was to be past something." },
    { t: 'p', text: "He went up to four. The hall was dark, and under Lincoln’s door there was a line of light, and no sound of a pencil. Isaiah was asleep on his back with a playbook open on his chest. Wes got his boots off without waking him." },
    { t: 'p', text: "He set the alarm for five, and put the phone on the desk, face up, as he always did." }
  ],
  next: 'cut_stairlight'
});
