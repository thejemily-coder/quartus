// S6E06 the_lot — "The Lot" — TIER-1 ★ (DECISIONS S6E06-5, S6E06-14 / REV-7, S6E06-12 / REV-5). Group A. sc 12, target 2,900 + the Thu Kasia beat (~200).
// Thu Oct 7, 2010, 11:15 PM to Fri Oct 8, 12:40 AM. The Saab, the lot behind Ernie Pyle Hall. Kasia beat: Fri 12:50 AM, Kappa Rho front hall (exterior).
// ITS OWN, MORE CHARGED THING. Hungrier and longer than Griffy (Sep 28). Shirts off: she takes HIS off herself (at Griffy his shirt was unbuttoned and stayed on:
//   the first of tonight is chest to chest, said once). Her sweater and bra by her own hands, no pause to be looked at.
// THE GRIFFY MARK EXACTLY: her fingers under his waistband to the second knuckle; his under the band of her underwear, the width of the elastic. His hand starts
//   lower. She says NOTHING: she pulls back four inches and LOOKS (level, one eyebrow). His hand comes back to her hip. Then she kisses him harder. Steps stay 4.
// Hamilton wound at 11:20 in the seat (the only late wind of the fall). K28, K29.
// m13 s6e06m13_note (verb | last | none) -> s6ThirdLetter. c12 s6e06c12_lot (good | why | mouth) -> s6LotLine. s6SaabLook true.
// Her "Wes" ONCE ("Wes. Saturday."). His "Caroline": zero here. No contractions from her.
// Buttons vs griffy (here path: she did up her own, and later his): tonight HE does up hers; she leaves his to him. (Sheet said she does up his; not repeated.)
// Staging vs the sheet: at Griffy SHE also came across to him (after a minute of the gearshift); tonight's difference is that she does not wait the minute.
// Effects: caroline.tension +1 (< 45); wes.want +1 (< 35); s6KasiaSawLate stays true (set Wed); Kasia's second sighting is exterior, wordless on her side.
// NEVER: "Not yet." or any spoken boundary; "This doesn't fix anything."; "I'm not going anywhere." / "I had counted on it."; consolation; the Union re-argued;
//   the cover; Piper; tears; the dance's location; the back seat; a hand below or outside the mark.
PART('the_lot', {
  title: "The Lot",
  location: "The navy Saab · the lot behind Ernie Pyle Hall",
  time: 'Thu Oct 7, 2010 · 11:15 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The lot was empty. There was the chain-link fence at the back of it with the vine in it, and there were four lamps on poles, and the one in the far corner had been dead since September. The Saab was under that one, nose to the fence, with its top up." },
    { t: 'p', text: "She had the dome light on. He could see her from the sidewalk, in the driver’s seat, with a newspaper folded open on her knee. It was the Chicago paper. She had read it on a screen at noon like everybody else, and she had gone out and found a copy on newsprint anyway." },
    { t: 'p', text: "He got in on the passenger side and shut the door. The car smelled of her coat, and of mint." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "The clock in the dash said twenty past eleven. He looked at it, and then at his wrist. He had sat in Wells until eleven, and walked here by the long way, and at ten o’clock he had been reading the same page of an accounting text for the fourth time. He pushed his sleeve back and wound the Hamilton there in the seat, twenty turns. It was an hour and twenty minutes late. He had not been late with it once all fall." },
    { t: 'p', text: "She watched him do it. She looked at the crown and at his fingers and then at the green clock, and she knew what time he wound it. She said nothing at all about the hour." },
    { t: 'p', text: "“Page eleven,” she said instead, and turned the paper on her knee so that the dome light fell on it. “You have read it. I am told that you have a note.”" },
    { t: 'p', text: "He had read it at noon on the steps of Ballantine, on a screen the size of a playing card. *A Letter from Downstate*, by E. Reade. Twenty-one pages of the Pledge, and the lumber aisle in Virginia where it had been introduced, and a man who owned a hardware store in Lawrence County, whom she had actually telephoned. The man had been asked what he made of it. He had said that he sold lumber, and that nobody had ever unveiled any of it." },
    { t: 'choice', id: 's6e06m13_note', style: 'dialogue', prompt: "You get one note on a column in print. It is too late to change anything. She wants it anyway.", options: [
      { tag: 'The verb', text: "“‘Unveiled.’ Second paragraph. In a lumber aisle.”",
        fx: { flag: { s6ThirdLetter: 'verb' }, log: "Thu Oct 7, the lot. My one note on her third column was a verb in the second paragraph." },
        blocks: [
          { t: 'p', text: "“‘Unveiled,’” he said. “Second paragraph. You’ve got them unveiling it. In a lumber aisle. Then your hardware guy uses the same word and it’s the best line in the piece, and you’ve already spent it.”" },
          { t: 'p', text: "She found the paragraph with her finger." },
          { t: 'p', text: "“What would you have had them do?”" },
          { t: 'p', text: "“Set it down.”" },
          { t: 'p', text: "“‘Set down,’” she said. “Like lumber.” She took the pencil from behind her ear and wrote two words in the margin of a newspaper that had already been printed. “It is too late for this one. It will do for the next. That is your note, Kincaid. Spend the next more carefully.”" },
          { t: 'p', text: "“That was careful.”" },
          { t: 'p', text: "“I know that it was. I am annoyed.”" }
        ] },
      { tag: 'The last line', text: "“The last line. You explain him. He didn’t need it.”",
        fx: { flag: { s6ThirdLetter: 'last' }, log: "Thu Oct 7, the lot. My one note on her third column was the last line." },
        blocks: [
          { t: 'p', text: "“The last line,” he said. “You let the hardware guy say it, and then you add a sentence telling them what he meant. He didn’t need it.”" },
          { t: 'p', text: "She read the last line. She read the one above it." },
          { t: 'p', text: "“Bedford would not have needed it,” she said. “Chicago needs it. I am not paid by Bedford.” She looked at it a moment longer. “You are right, and I should do the same again. Both of those are true. That is your note, Kincaid. Spend the next more carefully.”" },
          { t: 'p', text: "“That was careful.”" },
          { t: 'p', text: "“I know that it was. I am annoyed.”" }
        ] },
      { tag: 'None', text: "“No notes.”",
        fx: { flag: { s6ThirdLetter: 'none' }, log: "Thu Oct 7, the lot. I had no notes on her third column, and said so." },
        blocks: [
          { t: 'p', text: "“No notes,” he said." },
          { t: 'p', text: "She looked at him over the top of the page." },
          { t: 'p', text: "“That is either a compliment or a dereliction.”" },
          { t: 'p', text: "“I read it three times. I went looking. The hardware guy’s the best thing you’ve had in there, and you got out of his way.”" },
          { t: 'p', text: "“Then it is a compliment,” she said, “and I shall have to sit here and bear it.” She folded the paper once, with care. “You are not to make a practice of this. I rely on the note.”" }
        ] }
    ] },
    { t: 'p', text: "She put the paper on the back seat. She had turned the key one notch when she parked, for the clock, and the radio was on at a murmur. It was the student station. Somebody was playing the Kanye West song with the one piano note in it, the long one, the one he had done on television on Saturday." },
    { t: 'p', text: "“Naveen’s got a borrowed phone,” Wes said. “There’s a thing on it, as of yesterday. You take a picture and it makes it look like 1977. He did a mug in our kitchen. It looked like evidence.”" },
    { t: 'p', text: "“Can a BlackBerry do it?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Then I shall not.” She considered the windshield. “I have enough trouble with the present looking like the present.”" },
    { t: 'p', text: "She reached up and turned off the dome light." },
    { t: 'p', text: "The lot came back around them, gray, and the fence, and the dead lamp. She sat with both hands on the bottom of the wheel and looked straight ahead." },
    { t: 'p', text: "“Last night was for last night,” she said. “I want that kept where it is.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I did not come out here to be consoled, Kincaid.”" },
    { t: 'choice', id: 's6e06c12_lot', style: 'dialogue', prompt: "She says it to the windshield, in the dark, in a voice you have not heard since a gravel pull-off above a lake.", options: [
      { tag: 'Level', text: "“Good. I’m not offering.”",
        fx: { flag: { s6LotLine: 'good' }, log: "Thu Oct 7, the lot. She said she had not come out to be consoled. I told her I wasn't offering." },
        blocks: [
          { t: 'p', text: "“Good,” he said. “I’m not offering.”" },
          { t: 'p', text: "She turned her head. He could see about half of her face." },
          { t: 'p', text: "“No,” she said. “I did not think that you were.”" }
        ] },
      { tag: 'Ask', text: "“Then what did you come out here for?”",
        fx: { flag: { s6LotLine: 'why' }, log: "Thu Oct 7, the lot. She said she had not come out to be consoled. I asked her what she had come out for." },
        blocks: [
          { t: 'p', text: "“Then what did you come out here for?”" },
          { t: 'p', text: "She turned in the seat, all the way, with her knee up on the leather." },
          { t: 'p', text: "“Ask me again in a minute,” she said. “I shall be busy.”" }
        ] },
      { tag: 'No answer', text: "Do not answer. Kiss her.",
        fx: { flag: { s6LotLine: 'mouth' }, log: "Thu Oct 7, the lot. She said she had not come out to be consoled. I didn't answer. I kissed her." },
        blocks: [
          { t: 'p', text: "He did not answer. He leaned across the gearshift and took her face in his hand and kissed her, and there was nothing consoling in it." },
          { t: 'p', text: "She made a sound low in her throat. “Yes,” she said, against his mouth. “Like that.”" }
        ] }
    ] },
    { t: 'p', text: "Then she came across the car." },
    { t: 'p', text: "At Griffy she had put up with the gearshift for a minute first. She did not give it a second tonight. She came over it with a knee and a hand and no care for her coat, and her mouth was on his before she had landed. It was open, and it was not careful. On Wednesday she had kissed him as if holding her breath. This was the breath let out. She bit his lower lip and did not kiss the place afterward. She had both hands inside his jacket and was dragging his shirt up out of his jeans, and all the while she was groping with her foot for the lever under the seat." },
    { t: 'p', text: "He found it for her. The seat ran back to its stop with a bang." },
    { t: 'p', text: "She got the jacket off his shoulders and he pulled his arms out of it. She shoved the coat off her own and it went down into the footwell. Then her hands were under his shirt, flat on his stomach, and going up. She pushed the shirt up ahead of them to his armpits and said, “Arms,” against his jaw. He put them up. She pulled it off over his head herself and threw it at the dash." },
    { t: 'p', text: "At the lake she had unbuttoned him and left the shirt hanging open. She had never had it off him. She sat back on his thighs and looked, for about as long as a breath takes. Her eyes went across his shoulders and down. Then she crossed her arms and stripped the sweater off over her head, and reached back with both hands, and the bra was gone as well. She had done it faster than at Griffy. She did not sit and let him look this time. She came down against him." },
    { t: 'p', text: "It was skin the whole way, for the first time. Her breasts were against his chest, soft and heavy and very warm, with the nipples hard already. Her stomach was against his, and her arms were around his neck. He heard the sound that he made. He got both hands on her bare back and pulled her in harder, and she let herself be pulled. Her heart was going against him, quick and hard. Last night he had listened to her count his." },
    { t: 'p', text: "She kissed him deeply and for a long time. He ran his hands down her back to her waist and up again, and felt the muscles on either side of her spine working as she moved. She was moving. She had not waited tonight to find out that she was. She pressed down on him through the denim and dragged herself along the length of him, slowly, on purpose, and did it again. He was so hard that it hurt. He said something into her mouth that was not a word." },
    { t: 'p', text: "He got his mouth away from hers and put it on her throat. She tipped her head back to give it to him. He went down the side of her neck and along her collarbone, and she arched, and he lifted her a little with his hands under her ribs and took her breast in his mouth." },
    { t: 'p', text: "“*Oh*,” she said. It was the plainest thing he had ever heard her say." },
    { t: 'p', text: "Her fingers went into his hair and closed. He drew on her and felt the nipple tighten against his tongue, and he used his teeth, a very little, and she jerked and held his head harder against her. He went to the other. He was not slow about it as he had been above the lake. She did not want him slow. She was holding him by the hair and by one shoulder, and her nails were in the shoulder. She was breathing through her open mouth, and at the end of each breath there was a little voice in it. Her hips had not stopped." },
    { t: 'p', text: "The piano note was still going on the radio. She reached behind her without looking, and found the knob by feel, and turned it off. After that there was only the two of them to hear, and the leather creaking." },
    { t: 'p', text: "The windows had gone white. He noticed it and did not care." },
    { t: 'p', text: "She pulled his head up by the hair and kissed him again, hard, and her hand went down between them. She knew the way now. She undid the button of his jeans with her thumb, as she had the first time, and her four fingers slid in under the waistband, flat on his belly, as far as the second knuckle. She stopped there. Her hand was not cool tonight. He put his own hand on the brass button of her jeans and she said “Yes” before he had asked. He undid it and drew the zipper down a third. He laid his palm on the low, soft part of her stomach and went down, and found the band of elastic, and went under it by its own width. He had the ends of three fingers on that smooth, hot skin, with the first edge of hair just beyond them. It was the same place. He knew it the way he knew a step in the dark." },
    { t: 'p', text: "They kissed like that. It was longer than at the lake, and not gentle. She was rocking against the heel of his hand and against his wrist, small and steady. He could feel what it was doing to her, in her stomach, where the muscle jumped under his palm. He could feel her pulse in his fingertips. She had her forehead jammed against his temple, and she was saying something under her breath that he could not make out. He thought that it might be his surname." },
    { t: 'p', text: "He wanted to give her more than that. He wanted to more than he had wanted anything in that car or out of it. She was moving against his hand as if asking for it. His fingers went down. They went perhaps half an inch." },
    { t: 'p', text: "She did not take his wrist. She did not say anything." },
    { t: 'p', text: "She pulled her head back about four inches and looked at him." },
    { t: 'p', text: "He could see her well enough. Her hair was all over her face and her mouth was swollen. She was breathing hard, and her breasts rose and fell with it. Her eyes were level and entirely awake. One eyebrow had gone up a little. She was not apologizing. She was not asking him anything. She was not saying no, and he knew what her no looked like. It was the look that she gave a sentence which had gone one clause too far, and she fully intended to keep the sentence." },
    { t: 'p', text: "He read it in the time it took to see it. His hand came back up. He brought it out from under the elastic and over her hip, and set it there, on the bare skin above her open jeans, and held on." },
    { t: 'set', fx: { flag: { s6SaabLook: true } } },
    { t: 'p', text: "She kept the look on him for one second more. She was making sure that he had it. He had it." },
    { t: 'p', text: "Then she kissed him harder than she had all night. She had him by the back of the neck with one hand, and the other was still under his waistband. She leaned her whole weight on him. Her teeth were in it. He supposed that this answered whether the look had cost her anything. Nobody had said a word." },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'p', text: "They stayed there a long time. It was a good deal longer than at Griffy. She kept her hand where it was, and he kept his on her hip, and they went on. She kissed him until his mouth was sore. He put his mouth back on her breasts, and she let him do that for as long as he liked, and then pulled him up again by the hair. She rode him slowly through two layers of denim. Twice she went still, with her face in his neck, and only breathed, and then began again. He held her through both. He ached from the knees to the ribs, and it did not occur to him to want it over." },
    { t: 'p', text: "It slowed, finally, because it had to. She was lying on him with her mouth against his shoulder, where her nails had been. He had his arms around her bare back and her jeans were still undone. He could not see the fence or the lamp. The whole car was white." },
    { t: 'p', text: "She lifted her head and put her forehead against his. She looked sideways at the glass." },
    { t: 'p', text: "“We have removed the lot,” she said." },
    { t: 'p', text: "He laughed. She did too, low, and he felt it all the way down her against him. He had not heard her laugh since before Wednesday." },
    { t: 'p', text: "“It’ll be back by morning.”" },
    { t: 'p', text: "“I shall want that in writing.”" },
    { t: 'p', text: "She sat up on his knees. She found the bra on the dash and put it on, and then the sweater, and pulled her hair out of the collar. She did not hurry and she did not turn away to do it. He reached down between them and found the two sides of her waistband. He drew the zipper up and did the brass button, slowly, with his thumb, as she had taught him by example. At Griffy she had done her own. She watched his hand do it and made no remark." },
    { t: 'p', text: "She looked at his button then. She looked at him." },
    { t: 'p', text: "“You may see to that one yourself,” she said. “I do not trust my hands with it tonight.”" },
    { t: 'p', text: "He saw to it. She handed him his shirt off the dash and watched him put it on. Then she climbed back over the gearshift into her own seat. She fished her coat up from the footwell and shook it out. Her fingers were not quite steady." },
    { t: 'p', text: "She had her hand on the key, and she did not turn it." },
    { t: 'p', text: "“Wes,” she said. “Saturday. Reid flies tomorrow evening.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“You said in July that you would ask.”" },
    { t: 'p', text: "She said it to the white windshield. She was not asking him anything, and she was careful not to. She was reminding him whose turn it was. He had said it in July, to her, in so many words, and she had kept it since." },
    { t: 'p', text: "“I remember what I said.”" },
    { t: 'p', text: "“Good.” She started the engine and ran all four windows down, and the cold came in. “Then I have nothing further. Goodnight, Kincaid. You are walking. I am not driving up the row with a man in my car and no windows.”" },
    { t: 'p', text: "He got out with the jacket in his hand. He stood on the sidewalk on Seventh. The Saab backed away from the fence and rolled across the lot to the street, with its lights on and the glass still clouded on the inside. At the stop sign she braked. He saw her pull her sleeve down over the heel of her hand and wipe a place clear on the windshield in front of her, the size of a dinner plate. She leaned forward and looked through it both ways. Then she turned north, the four blocks to the row, by herself." },
    { t: 'card', kind: 'time', text: "Fri Oct 8 · 12:50 AM · Kappa Rho, the front hall" },
    { t: 'p', text: "Kasia Kowalczyk came out of the kitchen with a glass of water and a sleeve of saltines as the front door opened." },
    { t: 'p', text: "Caroline came in. Her coat was buttoned to the neck. Her hair had been pulled back with her hands and nothing else. Her mouth was a darker color than it had been at dinner, and fuller, and on the side of her throat, just above the collar of the coat, the skin was pink, as skin is that has been against a day’s beard. The label of her sweater stood up white against the back of her neck. It was ten to one. The paper went to the plant before midnight, and the whole house knew when. Last night she had come in with pink eyes. Tonight her eyes were very bright." },
    { t: 'p', text: "She saw Kasia. She did not say “Deadline.” She had said it the night before, and it would not go around twice." },
    { t: 'p', text: "“Goodnight, Kasia,” she said." },
    { t: 'p', text: "Kasia opened her mouth. She kept it open for a moment, with the glass in one hand and the crackers in the other. Then she shut it." },
    { t: 'p', text: "“Night,” she said." },
    { t: 'p', text: "Caroline went up. Kasia stood in the hall and listened to her go, the landing, the second flight, the door. She crossed to the front door, which had not been locked, and turned the bolt. She stayed there with her hand on it and her forehead nearly against the wood. The water in the glass was not level. After a while she set the saltines on the hall table, unopened, and left them there, and went up the stairs slowly. She kept her hand on the rail." }
  ],
  next: 'daylight'
});
