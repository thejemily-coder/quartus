// S3E05 saturday_filed — TIER-1 (W/C). Call #27, Sat 11:50 PM, 11:48 on the card (the longest of the week). calls.count 26 -> 27.
// DECISIONS order, exact: location only -> her remark -> his hesitation -> e5c13_good_night (firstFiled did|corr|yes) -> why he had not said
// -> the surprised laugh -> "the only answer that would be both true and pleasing to the desk" (+ the congratulation, per DECISIONS).
// "Correspondent" is explained here (reclassified Friday afternoon). Franklin dateline asked for. Kelsey's name is not spoken ("the third party").
// Fixed fx: caroline.trust +1 (16 -> 17; only while under the S3 stop of 18), caroline.jealous +1 (10 -> 11; clamp 20), cameBack +1 (hidden
// counter, stat), calls.count +1. wes.belief does not move. No detail of the night; no confession; no interior for her; narration does not wink.
PART('saturday_filed', {
  title: "A Good Night",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Sat Feb 6, 2010 · 11:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step at a quarter to twelve without having decided to be. He had gone down for a Coke, and the machine was on one, and the step was on the way back, and then he was sitting on it with the can unopened by his foot." },
    { t: 'p', text: "The stairwell smelled of wet boots. There was a row of them on the landing below, on newspaper, where the floor had come in from a snowball war and stepped out of its feet. The caged bulb hummed. The penny was heads up. Everything on the stair was as he had left it, and he noticed that he had checked." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:50 PM' }
    ] },
    { t: 'p', text: "Ten to twelve. One ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The desk’s correspondent is back in range.”" },
    { t: 'p', text: "“Since about noon.”" },
    { t: 'p', text: "“The desk did not wish to crowd the wire.”" },
    { t: 'p', text: "He had looked at the phone on the highway that morning, when it found itself, and there had been nothing on it from her. Now he had the reason, filed, eleven hours later. She had known the minute he was back and had let the day have him." },
    { t: 'p', text: "And there was the word again. He had carried it around since one o’clock Friday and had found no place to put it down." },
    { t: 'p', text: "“*Correspondent,*” he said. “I used to be the source.”" },
    { t: 'p', text: "“A reclassification. A source is consulted. A correspondent files from the field.” She said it without hurry, as she would read out a style rule. “The desk reviewed its usage on Friday afternoon and found that it had been imprecise for some time.”" },
    { t: 'p', text: "“For how long?”" },
    { t: 'p', text: "“The desk did not date the error. It only corrected it.”" },
    { t: 'p', text: "Friday afternoon. She had been out of doors on Friday afternoon, in the wind, on an errand she had not named, and somewhere on that walk she had gone through her own vocabulary and found a word in it that was too small. He liked that. He liked it as he would have liked being moved up in a batting order." },
    { t: 'p', text: "A correspondent files. So he filed. It was what the word asked for." },
    { t: 'p', text: "“Then the correspondent has a filing. He was in Brown County. Nashville. With the third party. There was a good deal of snow. We came back behind a plow.”" },
    { t: 'p', text: "He heard himself say *we.* It was not a word that had been on this line before. It sat there in the well with the boots." },
    { t: 'p', text: "There was a pause. It was not a long one. Her radiator knocked once in it." },
    { t: 'p', text: "Then she spoke, and it was light, and exact, and every word had been set down where she wanted it." },
    { t: 'p', text: "“The desk notes that its correspondent sounds as though he had a good night.”" },
    { t: 'p', text: "He did not answer." },
    { t: 'p', text: "The bulb hummed. One of the boots on the landing had fallen over, and a little gray water had run out of it onto the sports page. On two, somebody’s door shut. He had the Hamilton turned to the inside of his wrist and he did not look at it. The can by his foot had beaded over. He had taken most of twenty-six calls on this step and he had always known the next sentence, even when it was a bad one. He did not know this one. The line stayed open, and she did not help him with it, and the second hand went round whatever part of the dial it went round." },
    { t: 'choice', id: 'e5c13_good_night', style: 'dialogue', prompt: "*She has noted it. It is on the record either way. The line is open.*", options: [
      { tag: 'Plain', text: "“He did.”",
        fx: { flag: { firstFiled: 'did' } },
        blocks: [
          { t: 'p', text: "“He did.”" },
          { t: 'p', text: "Two words, and they went out level. He was surprised at how little they weighed once they were said." }
        ] },
      { tag: 'Desk', text: "“The correspondent did.”",
        fx: { flag: { firstFiled: 'corr' } },
        blocks: [
          { t: 'p', text: "“The correspondent did.”" },
          { t: 'p', text: "He gave it to her in her own word, the new one. It seemed the least he could do with a title he had held for a day and a half." }
        ] },
      { tag: 'Truth', text: "Let it run one second longer. Then: “Yes.”",
        fx: { flag: { firstFiled: 'yes' } },
        blocks: [
          { t: 'p', text: "He let it run one second longer. He heard her hear it." },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "It was not in anybody’s register. It was only the answer." }
        ] }
    ] },
    { t: 'p', text: "But it was not all of it, and he was not going to leave half a thing on that line. He found he had the rest. It came out in the form, because the form was what he had, and because it was easier to be exact in the third person." },
    { t: 'p', text: "“And the correspondent would like the omission understood. He did not leave it out to keep it from the desk.”" },
    { t: 'p', text: "“The desk is listening.”" },
    { t: 'p', text: "“He left it out because the correspondent has no desire, at this time or at any other, to hear a report of that kind from the desk. He took it that the desk’s position on his own would be the same. That left the county and the weather. So he filed the county and the weather.”" },
    { t: 'p', text: "And she laughed." },
    { t: 'if', cond: "f.courtToldCaroline === 'told'", then: [
      { t: 'p', text: "It was not the bitten cheek, and it was not the breath through the nose that she let the quorum have. It was a real laugh. It had been surprised out of her before she could get a hand to it, short and unhandsome, in a concrete stairwell, and the stairwell gave it back to her a half-second late. He had heard her laugh. He had heard her surprised perhaps three times in his life, and this made two of them in a week." }
    ], else: [
      { t: 'p', text: "It was not the bitten cheek, and it was not the breath through the nose that she let the quorum have. It was a real laugh. It had been surprised out of her before she could get a hand to it, short and unhandsome, in a concrete stairwell, and the stairwell gave it back to her a half-second late. He had heard her laugh. He had heard her surprised perhaps twice in his life." }
    ] },
    { t: 'p', text: "She got it under her hand almost at once. He heard that too." },
    { t: 'p', text: "“That,” she said, and had to start again. “That is the only answer that would be both true and pleasing to the desk.”" },
    { t: 'p', text: "A breath." },
    { t: 'p', text: "“The correspondent is to be congratulated on finding it. The desk had not thought there was one. It had looked.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1, 'cameBack': 1 }, log: "Sat Feb 6, 11:50 PM. She laughed. An actual laugh." } },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "“Entered,” he said, because somebody had to say something, and he could hear that she was not ready to." },
    { t: 'p', text: "“It is entered. It is entered and the file on that matter is closed, by agreement of the parties, and the desk will thank the correspondent to go on filing counties.”" },
    { t: 'p', text: "“And weather.”" },
    { t: 'p', text: "“The desk is very fond of weather. It has never once had to be told how the weather was.”" },
    { t: 'p', text: "It was a few minutes to midnight on a Saturday, and he was sitting on a concrete step with his back against a wall that said *prove it.* He was glad to be on the step. She had laughed, out loud, at a thing he had said, and he had got a true thing across a wire without breaking it." },
    { t: 'p', text: "“The desk requires some ordinary business,” she said. “It has been startled and would like to be examined. Three. Not Ethels; it is not in a state to tell them apart.”" },
    { t: 'p', text: "“Nineteen fifty-two.”" },
    { t: 'p', text: "“Marjorie Aldous Pike. The first in forty years to be neither an Ethel nor descended from one.”" },
    { t: 'p', text: "“Nineteen sixty-one.”" },
    { t: 'p', text: "“Dorothy Haines Burkett. She moved the convention to August and is thanked for it annually by people who have not been to it in August.”" },
    { t: 'p', text: "“Nineteen seventy.”" },
    { t: 'p', text: "“Anne Whitcomb Sayre. Who is alive, and writes to the pledges, in a hand like a seismograph.” A page turned and was let fall. “Three.”" },
    { t: 'p', text: "“Three. And the desk’s Saturday?”" },
    { t: 'p', text: "“The storm kept this building in all day. Nobody went anywhere. Ruth Ann read the whole newspaper aloud, from the masthead, including the legal notices. There is a man in Ellettsville who will not be responsible for his wife’s debts after the first of the month. The floor took sides. The desk is for the wife.”" },
    { t: 'p', text: "“On what evidence?”" },
    { t: 'if', cond: "f.bday19 !== 'book' && f.bday19 !== 'call'", then: [
      { t: 'p', text: "“He bought an advertisement. One distrusts a man who does that.” It went by so evenly that he was a full second catching up to it, and by then she had gone on. “And tomorrow. The correspondent has a Sunday.”" }
    ], else: [
      { t: 'p', text: "“He bought an advertisement about it. A man with a clean case does not take out space.” She had gone on before he could argue it. “And tomorrow. The correspondent has a Sunday.”" }
    ] },
    { t: 'p', text: "“The source,” he said, and stopped, and fixed it. “The correspondent is going to Franklin. Church at ten-thirty. Then a family. Then the Super Bowl, with two brothers who are going to ask me things about the Colts.”" },
    { t: 'p', text: "“And the correspondent knows things about the Colts.”" },
    { t: 'p', text: "“I’ve been told to say Peyton and nod.”" },
    { t: 'p', text: "“It is how the desk gets through a house dinner. One says the name and nods.” The radiator knocked. “Then file from the field.”" },
    { t: 'p', text: "“Out of Franklin?”" },
    { t: 'p', text: "“The desk has never had a Franklin dateline. It would like one.” A step scraped on her side; she had stood. “A church, a family and a football game. The desk will expect all three in the first paragraph, and the score, and whether the mother can cook. It does not want color. It wants the facts and it will supply its own color.”" },
    { t: 'p', text: "“By when?”" },
    { t: 'p', text: "“The desk will call. It will not be eleven. It never is, any more; one would think it had a life.” And then, as it was always said, and in the same two words, with nothing added to them and nothing taken off: “Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*11:48*" },
    { t: 'p', text: "It was the longest of the week. He looked at the number on the screen until the screen went dark, and then he picked up the Coke, which he had never opened, and held it." },
    { t: 'p', text: "He stayed on the step. It was two minutes into Sunday. He had a shirt to iron for a church in Johnson County, and a town to see, and somebody’s mother to be decent to, and he was looking forward to every part of it. He had also, he found, begun the first paragraph." },
    { t: 'p', text: "Upstairs a door opened on four and Sully’s voice came down the well, flat and pleased, telling somebody the number." },
    { t: 'p', text: "“Forty.”" },
    { t: 'p', text: "He went up." }
  ],
  next: 'tag_columbus'
});
