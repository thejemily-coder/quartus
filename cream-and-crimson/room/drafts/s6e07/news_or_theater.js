// S6E07 news_or_theater — "News or Theater" — TIER-1 ★ (sc 9; Group B; target ~3,300). DECISIONS S6E07-13 (REV-4), which SUPERSEDES S6E07-3
// and the sheet's Fourth Street staging: ALL AT LAMBDA NU. Tue Oct 12, 2010, 8:30 PM – Wed Oct 13, 3:05 AM. The front hall, the TV room, the third-floor front.
// Immy comes by. Brothers who are sophomores and older remember her from their formal (Apr 16: "Professor", Tack's coin; Drew's tabled motion;
// Lincoln's signed seat count). The miners argument (news or theater; she says BOTH and wins). The capsule off her laptop. They DO have sex in his
// room: FULL and FUNNY, on HER terms (she is not consolation, she is fun; she decides, and says so). The house sees her go up and sees her leave at 3:05.
// c9 s6e07c9_immy (argument | lose | owed) -> s6ImmyDoor; c10 s6e07c10_miners (news | theater | neither) -> s6Miners; m11 s6e07m11_footnote (ask | wait) -> s6e7Footnote.
// Fixed: s6ImmyFun true; s6ImmyNight true (NEW; replaces the sheet's void s6ImmyNoSex, which is NOT set); immy.spark +1 (< 30).
// VARIETY: Immy is established. She differs from the recent template on WHY HIM (he is the one she argues with) and WHAT SHE WANTS
//   (the argument first, and a night she has ruled on herself; nothing is being consoled), and on HOW IT ENDS (she leaves by the front stairs, past the house, on her own verdict).
// Hamilton wound at ten (in his room; she watches and does not ask). Bible line verbatim: "Now *that* I'll let in."
// Records off her laptop, both out today (US Oct 12, 2010): Belle and Sebastian, "I Didn't See It Coming"; Sufjan Stevens, "I Walked". No lyrics.
// Rescue: no miners' names, no count, no capsule name, no rocks or sunglasses; the only clock time attached to it is "a little after eleven".
// NEVER: Immy hurt, wistful, auditioning or consoled; Immy asking who; a name for Caroline ("the lacuna" is Immy's word only); Wes explaining
//   Saturday; September's argument revealed; a "friends" joke; a true count; Piper in the house; a call from Caroline (she is on a side porch).
PART('news_or_theater', {
  title: "News or Theater",
  location: "Bloomington · Phi Lambda Nu, the TV room and the third-floor front",
  time: 'Tue Oct 12, 2010 · 8:30 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "KINCAID. STATE YOUR MOOD. ONE WORD. I WILL KNOW IF IT IS A LIE.", time: 'Tue 8:04 PM' },
      { from: 'wes', text: "good.", time: 'Tue 8:05 PM' },
      { from: 'immy', text: "I AM COMING TO VERIFY. THEY ARE BRINGING MEN OUT OF THE GROUND TONIGHT AND MY LANDLORD'S INTERNET IS A RUMOR. YOUR HOUSE HAS, I ASSUME, A CONNECTION PAID FOR BY FORTY PEOPLE.", time: 'Tue 8:06 PM' },
      { from: 'wes', text: "thirty-one.", time: 'Tue 8:06 PM' },
      { from: 'immy', text: "THIRTY-ONE PEOPLE AND A TELEPHONE COMPANY. HALF PAST.", time: 'Tue 8:07 PM' }
    ] },
    { t: 'p', text: "He had typed the one word without stopping to check it. Then he had checked it, standing at his desk with the phone in his hand, and it had held. It had been true since about Saturday night, with a bad stretch on Sunday, and tonight it was simply true." },
    { t: 'p', text: "At half past eight Imogen Daugherty walked in the front door of Phi Lambda Nu. She did not knock. She had a canvas tote on one shoulder with a laptop in it, and a gray cardigan, and a pencil through the knot of her hair, and her glasses pushed up on her head." },
    { t: 'p', text: "He was coming down the front stairs with the morning’s paper folded under his arm, turned to the story from Chile. She stopped on the mat under the composites and looked up at him." },
    { t: 'p', text: "She did what she had done on her own landing a month ago. It took her about three seconds, and it was how she would have dated a letter with no year on it. She looked at his face. She looked at his hands, which a month ago had been empty and tonight had a newspaper in them. She looked at his collar." },
    { t: 'p', text: "“Now *that* I’ll let in,” Immy said." },
    { t: 'p', text: "“It’s my house.”" },
    { t: 'p', text: "“I’m aware whose house it is. I was ruling on the man.”" },
    { t: 'choice', id: 's6e07c9_immy', style: 'dialogue', prompt: "In September she sent you home from her door: *“Come back when you’re in a good mood and want to lose an argument.”* She has come to see about it herself.", options: [
      { tag: 'Flirt', text: "“I’m in a good mood and I’ve got an argument. An actual one.”",
        fx: { flag: { s6ImmyDoor: 'argument' }, log: "Tue Oct 12. Immy came by the house to check my mood. I told her it was good and that I had an actual argument." },
        blocks: [
          { t: 'p', text: "“I’m in a good mood,” Wes said, “and I’ve got an argument. An actual one.”" },
          { t: 'p', text: "“An actual one. Good.” She took the newspaper out from under his arm and looked at the headline. “I had begun to think you only brought attempts.”" }
        ] },
      { tag: 'Joke', text: "“I came downstairs to lose.”",
        fx: { flag: { s6ImmyDoor: 'lose' }, log: "Tue Oct 12. Immy came by the house to check my mood. I told her I had come downstairs to lose." },
        blocks: [
          { t: 'p', text: "“I came downstairs to lose,” Wes said." },
          { t: 'p', text: "“You came to lose.” She took the newspaper out from under his arm and looked at the headline. “That’s the first time a man has said it to me before the fact. Usually I have to explain it after.”" }
        ] },
      { tag: 'Truth', text: "“You told me a good mood and an argument to lose. I wrote it down.”",
        fx: { flag: { s6ImmyDoor: 'owed' }, log: "Tue Oct 12. Immy came by the house to check my mood. I showed her that I had written down what she told me in September." },
        blocks: [
          { t: 'p', text: "“You told me a good mood and an argument to lose,” Wes said. “I wrote it down.”" },
          { t: 'p', text: "“You wrote it down. Show me.”" },
          { t: 'p', text: "He had. It was in the notes on his phone, under the eleventh of September, in her words, with nothing added. He found it and held it out. She pulled her glasses down onto her nose and read it, and handed the phone back." },
          { t: 'p', text: "“Admissible,” Immy said. She took the newspaper out from under his arm and looked at the headline." }
        ] }
    ] },
    { t: 'p', text: "“This is tonight’s,” she said, and gave him back the paper. “I want that clear. September’s is at home, face down on a map. You forfeited September, and I’m not spending it tonight either. Tonight has its own.”" },
    { t: 'p', text: "She went into the TV room ahead of him, as somebody would who had been there before." },
    { t: 'p', text: "The big set had the rescue on it: a white steel frame with a wheel at the top, floodlights, a crowd in hard hats, and a cable going down into a hole in a desert. There were nine or ten of the house in front of it. It was a Tuesday, so the two pledges by the door were in neckties." },
    { t: 'p', text: "“*Professor!*” Dell Fairbanks said, and half the room turned around." },
    { t: 'p', text: "The half that turned were the sophomores and the men older than that. They had ridden a bus to Brown County with her in April. Sully lifted his cereal bowl an inch off his chest. Gabe said, “Oh, it’s *on.*” Teo got up off the floor to give her the end of the couch." },
    { t: 'p', text: "Owen Renner leaned toward Lincoln Zhou. “Who is that?”" },
    { t: 'p', text: "“That’s the Professor,” Sully said, without turning his head. “Our formal. She beat the president on Napoleon over dinner, and then she tabled Drew.”" },
    { t: 'p', text: "“The motion is still tabled,” Drew said, from the card table." },
    { t: 'p', text: "“It is,” Immy said. “I’ve been asked by several parties to leave it there.” She pulled her glasses down and looked at the two neckties." },
    { t: 'p', text: "“Lincoln Zhou,” Wes said. “He did the seat count on the bus door.”" },
    { t: 'p', text: "“The half sheet,” Immy said. “You *signed* it.”" },
    { t: 'p', text: "Lincoln stood up, in his necktie. “I sign everything.”" },
    { t: 'p', text: "“I know. I’ve told people about you.”" },
    { t: 'p', text: "She sat down on the end of the couch with the tote between her feet, and looked at the wheel on the screen, and then at Wes." },
    { t: 'p', text: "“Well?” she said. “You brought a newspaper into this. Is that news, or is it theater? Pick, Kincaid. In front of witnesses.”" },
    { t: 'choice', id: 's6e07c10_miners', style: 'dialogue', prompt: "A wheel, a cable, a president in a hard hat, and every network on earth. *“Is that news, or is it theater?”*", options: [
      { tag: 'Push back', text: "“It’s news. There are men down a hole. That’s all it has to be.”",
        fx: { flag: { s6Miners: 'news' }, log: "Tue Oct 12. In the TV room Immy asked whether the rescue was news or theater. I said news. I lost." },
        blocks: [
          { t: 'p', text: "“It’s news,” Wes said. “There are men down a hole. That’s all it has to be.”" },
          { t: 'p', text: "“Then explain the floodlights. Explain the president. He’s been standing at the mouth of that shaft in a hard hat since before it was dark, and there isn’t a thing for him to do there but be seen there. Somebody chose where the cameras would go. Somebody built a platform for them. You don’t build a platform for a fact.”" }
        ] },
      { tag: 'Joke', text: "“Theater. They built a set. There’s a president in a costume.”",
        fx: { flag: { s6Miners: 'theater' }, log: "Tue Oct 12. In the TV room Immy asked whether the rescue was news or theater. I said theater. I lost." },
        blocks: [
          { t: 'p', text: "“Theater,” Wes said. “They built a set. There’s a president in a costume.”" },
          { t: 'p', text: "“And under the set? Sixty-nine days, Kincaid. They have not seen the sky in sixty-nine days. You can light that however you please and it goes on being so. If the cameras all went home tonight, the cable would still be exactly that long.”" }
        ] },
      { tag: 'Deflect', text: "“Neither. It’s a rescue. The cameras are incidental.”",
        fx: { flag: { s6Miners: 'neither' }, log: "Tue Oct 12. In the TV room Immy asked whether the rescue was news or theater. I said neither, a rescue, with incidental cameras. I lost." },
        blocks: [
          { t: 'p', text: "“Neither,” Wes said. “It’s a rescue. The cameras are incidental.”" },
          { t: 'p', text: "“Incidental.” She said it with real pleasure. “There’s a president at the mouth of that shaft in a hard hat, and a platform that somebody built for the networks. Nothing on that hillside is incidental. You’ve refused the question, which I’d respect more if you’d done it on purpose.”" }
        ] }
    ] },
    { t: 'p', text: "He came back at her with what he had. Gabe took his side for about a minute. She took the two of them apart together, without hurry, and then she turned around and took apart the side she had just been arguing, so that nobody in the room would think she had only been against him." },
    { t: 'p', text: "“It’s both,” Immy said. “Every rescue has been staged for somebody since there were newspapers. The staging doesn’t make the men any less underground. The camera isn’t lying about the hole.” She had her hands in the pockets of the cardigan. “A president in a hard hat is theater. A man who hasn’t seen the sky in sixty-nine days is news. They built a set around a fact. That’s not a contradiction, Kincaid. That’s the nineteenth century. That’s every mine disaster with a telegraph office. They had a man stuck in a cave in Kentucky in nineteen twenty-five and they put it on the radio.”" },
    { t: 'p', text: "Nobody said anything. On the screen the wheel had not moved." },
    { t: 'p', text: "He knew the moment he had lost. It was at *around a fact.*" },
    { t: 'p', text: "“Concede,” Immy said." },
    { t: 'p', text: "“I concede.”" },
    { t: 'p', text: "“Louder. For the pledges.”" },
    { t: 'p', text: "“I concede,” Wes said, to Owen and Lincoln. “It’s both.”" },
    { t: 'p', text: "“Recorded,” said Lincoln." },
    { t: 'p', text: "She accepted it without mercy and with great pleasure, and Dell wrote something on the back of a euchre score. Wes was laughing. He had not had to decide to. He was happy, plainly, on a couch in his own house, and she was looking straight at him and could see that he was. She could also see that it was not on her account. It did not appear to trouble her in the least. She looked like a person who has found a document in better condition than the catalog said." },
    { t: 'p', text: "At a quarter to ten Dell turned the sound up on the announcers, and Immy stood and picked up the tote." },
    { t: 'p', text: "“I’m going to watch a man come out of the ground without commentary,” she told the room. “I have the feed and no anchors. Kincaid, carry this.”" },
    { t: 'p', text: "She gave him the laptop and went up the front stairs ahead of him with the tote, like somebody going to a carrel. The whole TV room watched her go up. Then it watched him go up after her. Nobody said a word, which in that house was a way of saying it." },
    { t: 'p', text: "He set her laptop on his desk chair and turned the chair to face the bed. They sat on the floor with their backs against the bed frame, a foot apart, with the door open on the hall. She had a record playing low under the feed. It was the Belle and Sebastian that had come out that morning. The first song on it was called “I Didn’t See It Coming,” and she had already heard it enough times to hum ahead of it." },
    { t: 'p', text: "At ten he reached up and took the Hamilton off the blotter and wound it, twenty turns, on time. She watched him do all twenty. She did not ask. She never had." },
    { t: 'p', text: "A little after eleven, the first man came up." },
    { t: 'p', text: "The wheel turned for a long time before there was anything to see. Then the top of a steel tube rose out of the ground into the lights, and the crowd in hard hats closed around it. A narrow door in the tube was opened from outside, and a man stepped out of it and stood on the earth." },
    { t: 'p', text: "Downstairs the house roared. Neither of them said anything. Immy took her glasses off, and looked at them, and put them back on." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'lincoln', text: "one man at a time, in a tube, with the whole world watching, and it is STILL moving faster than the senate race.", time: 'Tue 11:20 PM' }
    ] },
    { t: 'p', text: "She read it over his shoulder." },
    { t: 'p', text: "“Is that the seat count? I want him cited.”" },
    { t: 'p', text: "On the screen they were sending the tube back down, empty. The wheel began to turn the other way." },
    { t: 'p', text: "Immy got up off the floor. She went to the door and shut it, and stood with her back against it." },
    { t: 'p', text: "“I’m going to date a document,” she said. “Hold still.” She looked him over again, and took longer about it than she had in the hall. “You’re in a good mood and it isn’t mine. Somebody put it there. I’m not asking who. I don’t ask. You know I don’t.” She pulled the glasses down. “I’d say the lacuna got filled in. Partly. I can see the edges of it.”" },
    { t: 'p', text: "He did not tell her whether she was right. She did not wait to be told." },
    { t: 'p', text: "“Now. In September I said a good mood and an argument to lose. People always assume there was a third item on that list. There was. I don’t put it in writing. It reads badly in an archive.”" },
    { t: 'p', text: "“Immy.”" },
    { t: 'p', text: "“I haven’t finished. I’m not a stop, Kincaid. I’m not a pharmacy. I’ve said both of those to you already, on a porch and on a landing, and I’d like them read tonight with a third: I’m not a consolation either. If you’d come down those stairs wanting to be consoled, I’d have watched the mine with your brothers and walked home.” She took the pencil out of her hair and the knot came down. “I’m the one you argue with. Now and then I’m the one you argue with, and afterward. That’s a separate heading and I keep it carefully. Tonight qualifies. I want it understood that I decided that. Not you.”" },
    { t: 'p', text: "“Understood.”" },
    { t: 'p', text: "“One term. They’re bringing them up one at a time, and it’s a long wait between men. I propose to use the wait. But if that wheel turns, we stop, wherever we are, and we watch. I am not missing a man coming out of the ground for you.”" },
    { t: 'p', text: "“If the wheel turns, we stop.”" },
    { t: 'p', text: "“Wherever we are.”" },
    { t: 'p', text: "“Wherever we are.”" },
    { t: 'p', text: "“Good. You’d be amazed what people agree to and then contest.”" },
    { t: 'p', text: "On Saturday, in a car, he had told somebody what the others had been for, and that it had stopped working. He checked this against that, quickly, as he would have checked a pocket for his keys. He was not lying anywhere tonight keeping himself from thinking. Nothing was behind him that he was trying to get out in front of. A girl who had just beaten him in front of his whole house was standing at his door with her hair down, telling him the terms. It was not the thing he had described on Saturday. The one time he had tried to make her into that, she had sent him home from her own door." },
    { t: 'p', text: "She put the pencil in the mug on his desk. She took off the cardigan and hung it over the back of the chair, clear of the laptop, and then her shirt, and the rest, quickly and in order, like a person clearing a desk to work on it. She was freckled across the shoulders. She left the glasses on." },
    { t: 'p', text: "“I’m on watch,” she said, when he looked at them." },
    { t: 'p', text: "Then she considered his bed." },
    { t: 'p', text: "“In my experience of you there has been a stone wall, a floor, and a brass bed, and the brass bed was mine. This is the first furniture you’ve ever contributed.” She sat down on the edge of it and bounced once. “Adequate. Come here. You’re overdressed, and it’s making me look eager.”" },
    { t: 'p', text: "He came there. She got his shirt off him and his belt open while she kissed him, and she kissed as she argued, with interruptions, pulling back to say something and then not saying it. When he was bare she looked at all of him with frank interest and said, “Yes. As I recalled,” and lay back across the bed with her knees up." },
    { t: 'p', text: "He knelt on the floor and put his mouth on her." },
    { t: 'p', text: "She was wet already. He went slowly, with the flat of his tongue, and she let out a long breath toward the ceiling and put one heel on his shoulder. For a little while the only sounds were the record and her breathing. Then she began to give notes." },
    { t: 'p', text: "“Slower. I said slower. I didn’t say stop. There’s a difference, and it’s the whole difference.” Her hand came down into his hair. “Left. Your left. Oh, that’s—yes. Whoever’s been teaching you since July, I’d like her thanked in the acknowledgments.”" },
    { t: 'p', text: "He slid two fingers into her and kept his tongue where she had put it. Her thighs closed on his head. She stopped giving notes. She said, “Don’t change anything,” twice, and the second time it was hardly words, and then her back came up off the bed and she came hard against his mouth. She had the back of her own wrist pressed over her lips, because there were thirty-one people and a telephone company in the building." },
    { t: 'p', text: "She lay there getting her breath, with her glasses crooked." },
    { t: 'p', text: "“That was not theater,” she said. “I want that in the record. Get the laptop bag. The front pocket, with the charger.”" },
    { t: 'p', text: "The condom was in the front pocket, with the charger and a library card. He held it up." },
    { t: 'p', text: "“I pack for contingencies,” Immy said. “Lie down.”" },
    { t: 'p', text: "He lay down, and she rolled it onto him herself and got astride him. She took him in slowly, with her eyes shut and her lower lip in her teeth, an inch and then the rest, until she was sitting flat on his hips with all of his cock in her. She stayed there a second. Then she opened her eyes and pushed her glasses up her nose with one finger and started to move." },
    { t: 'p', text: "She rode him as she did everything, as if there were a correct way and she meant to find it. She leaned forward with her hands on his chest and worked her hips in short hard strokes, and her hair swung against his face. He held her by the waist and pushed up into her. She was hot and tight around him, and she was saying something about how he was not to finish before she had made her second point. He was close enough that he had stopped following it." },
    { t: 'p', text: "The laptop made a noise." },
    { t: 'p', text: "It was a crowd, far off, getting louder. Immy’s head came around." },
    { t: 'p', text: "“Wheel,” she said. “Kincaid. The *wheel.*”" },
    { t: 'p', text: "“You’re not serious.”" },
    { t: 'p', text: "“You agreed to it. Wherever we are.” She did not get off him. She planted one hand flat on his breastbone to hold him where he was. Then she stretched a bare leg out over the side of the bed, hooked the desk chair with her foot, and turned it until the screen faced them. “Don’t move. I mean that in every sense.”" },
    { t: 'p', text: "They watched the second man come up like that. She sat upright on him with him deep inside her, and neither of them moved, and his heart was going under her palm. The cable ran and ran. The top of the tube came up into the lights. The door opened, and a man stepped out, and somebody put their arms around him." },
    { t: 'p', text: "Immy was crying. It was not much. She was laughing at it at the same time, and her glasses had fogged." },
    { t: 'p', text: "“Don’t say a word,” she said." },
    { t: 'p', text: "“I thought it was both.”" },
    { t: 'p', text: "“It *is* both. I’m entitled to be moved by a staged fact. That’s the entire discipline.” She wiped under one lens with a knuckle and looked down at him. “This is the least dignified thing I have ever done for current events. Move.”" },
    { t: 'p', text: "He moved. He took her hips in both hands and drove up into her, and she gasped and came down to meet it, and nothing more was said about a second point. She braced her arms on either side of his head. He got one hand down between them and put his thumb on her clit. She said his last name into his neck as if it were a correction. She came again with her whole body locked and shaking, and her teeth in his shoulder to keep from being heard on the second floor. He held her down on him and came a few strokes after, hard enough that his vision went white at the edges." },
    { t: 'p', text: "She lay on him and laughed, low, for some time. He could feel it through his ribs." },
    { t: 'p', text: "“We stopped for the wheel,” Immy said at last. “Nobody will ever be able to say we didn’t stop for the wheel.”" },
    { t: 'if', cond: "(s['immy.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'immy.spark': 1 } } } ] },
    { t: 'set', fx: { flag: { s6ImmyFun: true, s6ImmyNight: true } } },
    { t: 'p', text: "They stayed in the bed through the third man. She watched him come up with her chin on Wes’s chest and the quilt around her shoulders, and afterward she changed the record. It was the new Sufjan Stevens, which was out that day too, and she played a song off it called “I Walked,” turned down low." },
    { t: 'p', text: "Between men they talked. She told him about a deed she had found at the historical society in July, which conveyed half an acre to a man who had been dead four years when he signed for it. She told him why anybody would take a seminar that met at nine on Wednesday mornings. It was because of who taught it. She said she would be sitting in it in a few hours and regretted nothing." },
    { t: 'p', text: "He was easy with her. He lay there with her feet on his shins and found that he was only in the one room." },
    { t: 'card', kind: 'time', text: "2:40 AM" },
    { t: 'p', text: "She was sitting up against his headboard in the gray cardigan and nothing else, with the laptop on her knees and the wheel turning on it again. It came to him, from nowhere, that she owed him something. It was from a porch in Madison, in June. She had started to tell him who had dammed the Ohio, and had stopped, twice, and said the footnote could wait." },
    { t: 'choice', id: 's6e07m11_footnote', style: 'dialogue', prompt: "The Corps of Engineers footnote. Owed since June; deferred twice.", options: [
      { tag: 'Ask', text: "“You owe me a footnote. The Corps of Engineers. Since June.”",
        fx: { flag: { s6e7Footnote: 'ask' }, log: "Wed Oct 13, 2:40 AM. I asked Immy for the footnote she had owed me since June. She delivered it." },
        blocks: [
          { t: 'p', text: "“You owe me a footnote,” Wes said. “The Corps of Engineers. Since June.”" },
          { t: 'p', text: "Her head came around slowly. She looked at him as if he had produced a receipt." },
          { t: 'p', text: "“You kept that.” She set the laptop aside. “Fine. Ninety seconds. Kentucky holds the river to the low-water mark of seventeen ninety-two. You have that; I gave you that on the porch. The footnote is that the Corps of Engineers dammed it in the sixties and raised the pool. So the low-water mark of seventeen ninety-two is under water. It has been since before either of us was born. Kentucky’s line is a shore nobody living has ever stood on. They hold the deed to a river up to a place that can only be found on paper.”" },
          { t: 'p', text: "She let him have a second with it." },
          { t: 'p', text: "“That’s the footnote. I told you it was good. I held it four months, and it has lost nothing.”" },
          { t: 'p', text: "“It’s good,” Wes said." },
          { t: 'p', text: "“It’s *very* good. Discharged.”" }
        ] },
      { tag: 'Let it wait', text: "Let the footnote wait.",
        fx: { flag: { s6e7Footnote: 'wait' }, log: "Wed Oct 13, 2:40 AM. Immy still owes me a footnote from June. I let it wait." },
        blocks: [
          { t: 'p', text: "He did not ask for it. She saw him not ask. She had her glasses on and missed very little." },
          { t: 'p', text: "“You’re thinking about the footnote,” Immy said. “The Corps of Engineers. It can wait. It’s been waiting since Coolidge.”" },
          { t: 'p', text: "“It’s been waiting since June.”" },
          { t: 'p', text: "“The *river’s* been waiting since Coolidge. You’ve been waiting since June. Don’t confuse your position with the river’s.”" }
        ] }
    ] },
    { t: 'p', text: "A little before three she shut the laptop and got dressed, in the reverse of the order she had undressed in. She put the pencil back through her hair. She looked at the room once, the desk and the bed and the lamp, like somebody checking a carrel for her belongings." },
    { t: 'p', text: "“I got both things I asked for,” she said. “I got one I don’t put in writing, and I got three men out of the ground. And I have a seminar in six hours.” She came over to where he stood and put two fingers flat on his breastbone, once, as she had on her landing in September. In September she had been sending him home. She was smiling now. “Same time when I have another one.”" },
    { t: 'card', kind: 'time', text: "3:05 AM" },
    { t: 'p', text: "He walked her down the front stairs." },
    { t: 'p', text: "The TV room was still lit. Dell and Gabe and Teo were up with the rescue, and so was Juice, who was a Zeta with a suspended house and no big set of his own, and who had come by at ten and not gone home. The wheel was turning again. All four of them turned from it to watch a junior in a cardigan, with a tote bag and a pencil in her hair, come down from the third floor at five past three in the morning." },
    { t: 'p', text: "“Night, Professor,” Dell said." },
    { t: 'p', text: "“Gentlemen.” She did not break stride. “He lost.”" },
    { t: 'p', text: "She went out the front. Teo looked at Wes. Dell looked at Teo. Nobody said anything yet." },
    { t: 'p', text: "He offered to walk her to Fourth Street, and she reminded him that she had walked across a bridge into Kentucky at fourteen. He walked her as far as the corner of Jordan. He stood there and watched her to the next light, a gray cardigan going south under the streetlamps with the tote pulling her a few degrees off true. At the light she lifted one hand without turning around." }
  ],
  next: 'what_it_is'
});
