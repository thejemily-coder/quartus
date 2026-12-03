PART('vets_wed', {
  title: "What Did It Smell Like",
  location: "A terminal in the Wells lobby · then a limestone wall behind the Geology Building",
  time: 'Wed Nov 11, 2009 · 9:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Anyone with a library card could look. At twenty to ten he sat down at a terminal in the Wells lobby and looked." },
    { t: 'p', text: "It took four minutes. The Secretary of State had a search box. *JRD HOLDINGS LLC. Formed October 2009.* A registered agent on the courthouse square. *Principal office:* a street and a suite number in Winnetka, Illinois." },
    { t: 'p', text: "He put the street and the suite into a second window. The first thing that came back was a contact page with a photograph of a crane on it. He had seen the company name once before, on a surveyor’s clipboard, as partner to the house across Jordan." },
    { t: 'p', text: "“JRD Holdings is a suite at Halloran Development,” he said. He said it aloud and low, as you read a figure back to be sure of it. The girl at the next terminal took out one earbud. He logged off." },
    { t: 'if', cond: "has('jrdAsked')", then: [
      { t: 'p', text: "He had asked whether he could take it across the street, and he took it. Colin was at the Lambda Nu kitchen table with a thesis chapter and the bad coffee. Wes wrote two lines on the back of a call slip and set it down by the cup. The name of a lender. Where the State of Indiana kept it." },
      { t: 'p', text: "“Who told you to look?”" },
      { t: 'p', text: "“I can’t say that part.”" },
      { t: 'p', text: "“Is the part you can say true?”" },
      { t: 'p', text: "“It’s a public filing. Check me.”" },
      { t: 'p', text: "Colin checked him, on the kitchen laptop, between the toaster and the rota. It took him four minutes too. Then he shut the lid and kept his hand flat on it for a long time." },
      { t: 'p', text: "“A related party,” Colin said. Nobody had given him the phrase. It was the only one that fit. “Go to class, Kincaid. I’m going to sit here and be very calm for a while.”" }
    ], else: [
      { t: 'p', text: "He told nobody. He walked out through the turnstiles with it. That made two things he was carrying for a house that had not asked him to." }
    ] },
    { t: 'if', cond: "f.vets === 'go'", then: [
      { t: 'card', kind: 'time', text: "11:00 AM" },
      { t: 'p', text: "He stood through four minutes of it, at the back, in the one blazer. A color guard. A colonel at a lectern, with the wind taking every third word. A wreath from the fraternity council, carried up by a senior in a navy quarter-zip with a flag pin on it. The senior set it on its stand and stepped back two paces and stood well." },
      { t: 'p', text: "Afterward the senior found him. He came across the grass with his hand already out." },
      { t: 'p', text: "“Kincaid. Good of you. Where’s your veteran?”" },
      { t: 'p', text: "“He had a midterm.”" },
      { t: 'p', text: "“Geology. Sure.” Garrett Strickland’s handshake went all the way around, knuckle and all. “Rocks are patient.”" },
      { t: 'p', text: "That was the whole of it. He was sunny. He knew a man’s major and was pleased to know it. He put a hand on Wes’s arm, once, and went off to thank the colonel." },
      { t: 'p', text: "Across the crowd a freshman in a camel coat had a steno pad up and was asking a sergeant something. She had seen Wes from a distance, and she did not know him. She had said that she wouldn’t. The sergeant thought it over. Then he pointed north with his whole arm." },
      { t: 'p', text: "Wes went around two buildings. He reached the wall four minutes after she did." },
      { t: 'p', text: "It ran along the back of Geology, knee-high, cold limestone. She was sitting on it an arm’s length and a half from a man in a Kentucky cap, with the pad shut on her knee." }
    ], else: [
      { t: 'if', cond: "f.vets === 'tell'", then: [
        { t: 'card', kind: 'time', text: "11:20 AM" },
        { t: 'p', text: "He came around the corner of the Geology Building at twenty past eleven with two coffees. She was already on the wall." },
        { t: 'p', text: "It was limestone, knee-high, and cold right through a coat. She sat an arm’s length and a half from Tack, with a steno pad shut on her knee. Neither of them was talking. Tack had the Kentucky cap on, and a fist of sunflower seeds he was not eating." },
        { t: 'p', text: "Tack looked at Wes. He looked at the two coffees. He looked at Wes’s face again and found no surprise in it anywhere." },
        { t: 'p', text: "Tack knew." }
      ], else: [
        { t: 'card', kind: 'time', text: "10:50 AM" },
        { t: 'p', text: "The wall ran along the back of the Geology Building, knee-high, and cold right through denim. Tack had been on it since a quarter to, in the Kentucky cap, with a bag of sunflower seeds. Wes brought two coffees and sat down a yard along." },
        { t: 'p', text: "“Know what you’re sitting on? Salem limestone. Three hundred forty million years. It’s all shells. Whole wall’s made of what died.” Tack spat a hull. “Prettiest rock in the state.”" },
        { t: 'p', text: "South of them, past two buildings, a loudspeaker was coming over in pieces. It was eleven." },
        { t: 'p', text: "“You’re not going,” Wes said." },
        { t: 'p', text: "“That’s for the ones come back.” Tack turned his cup a quarter turn on the stone. “They don’t read nobody’s name. I was there for the other kind.”" },
        { t: 'p', text: "They drank the coffee. A long way off somebody called a formation to attention. Tack’s back answered it before he could tell it not to." },
        { t: 'p', text: "At 11:14 a camel coat came around the corner of the building with a steno pad. It saw two men on a wall, and it did not break stride. She sat down an arm’s length and a half from the cap, without asking, like a woman taking a seat on a train." }
      ] }
    ] },
    { t: 'p', text: "“Kincaid.” It was the building voice, cut for outdoors." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'if', cond: "f.vets === 'go' || f.vets === 'tell'", then: [
      { t: 'p', text: "“She’s been here a few minutes,” Tack said, to Wes. “Said good morning and her name and set down like it was a pew. Ain’t asked me a thing.”" },
      { t: 'p', text: "“I prefer to ask in front of a witness. It keeps me honest.” She turned to him properly then." }
    ] },
    { t: 'p', text: "“Mr. Tackett. Caroline Whitlock, *Daily Student.* I’ve got ninety words to write about a ceremony. I noticed who wasn’t at it.”" },
    { t: 'p', text: "“You noticed, or you were told?”" },
    { t: 'if', cond: "f.vets === 'tell'", then: [
      { t: 'p', text: "“I was told.”" },
      { t: 'p', text: "She did not look at Wes. She did not have to. Tack did it for her." }
    ], else: [
      { t: 'p', text: "“I asked a sergeant which of his student veterans he hadn’t seen this morning. He said the one in the Kentucky hat.”" },
      { t: 'p', text: "Tack touched the brim, once, as if to check which hat he had on." }
    ] },
    { t: 'p', text: "“I got nothing for a newspaper.”" },
    { t: 'p', text: "“I don’t want a quote. I have a colonel for quotes.”" },
    { t: 'p', text: "“Then what.”" },
    { t: 'p', text: "She had not opened the pad. She put both hands on top of it." },
    { t: 'p', text: "“What did it smell like?”" },
    { t: 'p', text: "Wes knew the make of the question. He had been asked one like it on a telephone on Sunday. People asked what happened. She asked what it was like in there, and then she held still for the answer." },
    { t: 'p', text: "South of them a bugle had started. It came over the roofs thin and in no hurry. It was live. One note did not quite arrive. Nobody on the wall moved until all twenty-four were done." },
    { t: 'p', text: "Tack looked at her for a long time. It was the look he had given a television on Thursday. Wes waited for him to tell her to go to hell. He would have been polite about it." },
    { t: 'p', text: "“Diesel,” Tack said." },
    { t: 'p', text: "He turned a seed over in his fingers." },
    { t: 'p', text: "“Burnt trash. They burn everything. Shit, pardon me. They burn that too.” The seed went back in the bag. “And bread. There was a bakery by the gate. Mornings you’d get the bread on top of all of it, and for about a minute you didn’t know where you were.”" },
    { t: 'p', text: "A bus changed gears on Tenth Street." },
    { t: 'p', text: "“Thank you.”" },
    { t: 'p', text: "“You putting that in?”" },
    { t: 'p', text: "“No. It isn’t for the paper.”" },
    { t: 'p', text: "“What’s it for?”" },
    { t: 'p', text: "“I’d like to know one true thing about a place before I write ninety words that could be about anywhere.”" },
    { t: 'p', text: "“That’s a lot of trouble for ninety words.”" },
    { t: 'p', text: "“It’s the only kind of trouble I know how to take, Mr. Tackett.”" },
    { t: 'p', text: "The pad was still shut. She had not written a word of it down. Wes had seen her take a thing that way before, with her hands still. She had written nothing, and she had the bakery." },
    { t: 'p', text: "She stood, and brushed the limestone off the back of her coat. Then she spoke to Tack again. It was the small voice, the one for stairwells. She used it once." },
    { t: 'p', text: "“You’re the hand.”" },
    { t: 'p', text: "“Ma’am?”" },
    { t: 'p', text: "“A friend of yours had something held for him. I said I should like to meet the hand.”" },
    { t: 'p', text: "Tack’s eyes went to Wes’s left wrist, and came back." },
    { t: 'p', text: "“Ma’am, I don’t know what you’re talking about.”" },
    { t: 'p', text: "“No. Of course not.”" },
    { t: 'p', text: "For a second the honk was right there behind her face, wanting out. She kept it." },
    { t: 'p', text: "“Good morning, Mr. Tackett.” The building voice was back on, like a coat. “Kincaid.”" },
    { t: 'p', text: "She went the long way, around the east end of the building and off toward Ernie Pyle, with the pad under her arm. From thirty feet it had been a reporter and two men who had nothing for her. Up close it had been that too. She had seen to it." },
    { t: 'p', text: "Tack waited until the coat was around the corner." },
    { t: 'p', text: "“That girl’s walking point. She’s gonna get you killed, and you’re gonna say thank you.”" },
    { t: 'p', text: "“She asked you one question.”" },
    { t: 'p', text: "“She asked the one. I been home three years. My own mamaw ain’t asked me that one.” He spat a shell. “*Mr. Tackett.* Last one called me that wanted a signature.”" },
    { t: 'p', text: "Wes laughed. Tack did not. He was still looking at the corner." },
    { t: 'p', text: "“And I answered her. You see that? I didn’t decide to.”" },
    { t: 'p', text: "Wes had seen it. He had done it himself on Sunday, on a stair, at three in the morning." },
    { t: 'p', text: "“And she didn’t look at you. Not the once. Yard off, the whole time.” Tack shook seeds into his palm. “Nobody don’t look at a man that careful by accident, Catcher. That’s drill.”" },
    { t: 'p', text: "Wes said nothing. There was not a word of it he could correct." },
    { t: 'p', text: "Then, because it was Tack, and without turning his head: “You gonna tell me about Brickman, or do I keep timing him?”" },
    { t: 'p', text: "“I can’t.”" },
    { t: 'p', text: "“Can’t or won’t.”" },
    { t: 'p', text: "“…Can’t yet.”" },
    { t: 'p', text: "“That’s one you’re carrying by yourself. I know what those weigh. I got a duffel.”" },
    { t: 'p', text: "He let it go. He was not a man who would let it go twice." },
    { t: 'if', cond: "f.vets === 'tell'", then: [
      { t: 'set', fx: { stat: { 'tack.bond': -1 } } },
      { t: 'p', text: "He took one of the coffees at last, and looked into it." },
      { t: 'p', text: "“You sent her.”" },
      { t: 'p', text: "“I told her where you’d be.”" },
      { t: 'p', text: "“Don’t do that again without asking me. I ain’t a landmark.”" },
      { t: 'p', text: "“You’re right.”" },
      { t: 'p', text: "He was. Wes had put a man on a map for somebody else to find, and had not asked the man. He knew whose move that was. He had grown up in a house that made it, kindly, for his own good." },
      { t: 'p', text: "Tack drank the coffee anyway. He drank it facing south." }
    ], else: [
      { t: 'if', cond: "f.vets === 'go'", then: [
        { t: 'p', text: "“How was it?”" },
        { t: 'p', text: "“A colonel. A wreath.”" },
        { t: 'p', text: "“Who carried the wreath?”" },
        { t: 'p', text: "“…Strickland.”" },
        { t: 'p', text: "Tack laughed once. There was nothing in it." },
        { t: 'p', text: "“He stand good?”" },
        { t: 'p', text: "“He stood good.”" },
        { t: 'p', text: "“They do.” He put a seed in his teeth and looked south, where it had been." }
      ], else: [
        { t: 'p', text: "He finished the coffee. He took the lid off the empty cup and handed it to Wes, like a receipt." },
        { t: 'p', text: "“You sat here. Noted.”" },
        { t: 'p', text: "Wes put the lid in his jacket pocket. Tack looked south, where it had been, and then at his seeds." }
      ] }
    ] },
    { t: 'card', kind: 'time', text: "11:57 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: The brief ran at ninety-four words. It contained a colonel and no smells. The desk regrets the four. The desk is closed.", time: 'Wed 11:57 PM' }
    ] },
    { t: 'p', text: "He read it on the top bunk. She had counted her own four and run them. A colonel, and no smells." },
    { t: 'p', text: "She had kept the bread." }
  ],
  next: 'letters'
});
