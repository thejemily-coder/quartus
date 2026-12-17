// S6E07 the_overlook — "The Overlook" — TIER-1 ★ (the user's scene: DECISIONS S6E07-1, -2, -11, -12 / REV-2, REV-3). Group A. sc 4, target ~5,000 incl. the Kasia cutaway.
// Sat Oct 9, 2010, 10:25 PM to Sun Oct 10, 12:35 AM. The Saab, a closed overlook pull-off on State Road 37 [M]. CUTAWAY: KASIA, Sun 12:40 AM, Kappa Rho (exterior).
// RUNG 5 EXACTLY: first time with hands, for both, under clothes, to completion. HER wrist-move sets the line ("You will notice that I am not looking at you.").
//   Nothing past hands; no clothes fully off; no back seat. Both 19. "Not yet." is NEVER spoken: she calls it "the thing I said at the lake".
// TENDER STRETCH (from the handkerchief to the last kiss) is well over a quarter of the scene. HER ADMISSION verbatim in substance (s6SheSaidMore).
// REV-2/REV-3 ORDER: her FEAR comes first (that this is costing him more than he says), c7 is how he receives it, and c6 (why the others: the nights she is
//   with Reid, so he is not alone knowing where she is; it has stopped working) is the bill she asked to see: it ANSWERS the fear directly. The sheet's older
//   fear text ("getting good at it") and its c7 lines are void under REV-2; flag values are kept (s6HerFear hold | seen | both; s6WhyOthers plain | ugly | short).
// c5 s6e07c5_overlook (ask | wait | say) -> s6Overlook. *ask* shown only if s6LotLine === 'why' (it re-asks his Thursday question).
// m2 s6e07m2_corner (night | paid | nothing) -> s6e7Corner.
// Kisses: K34 (long), K35 (slow), K36 (hers, grave). [K30-K33 were on the floor per REV-1.]
// Her "Wes": THREE (under his hand; in the fear; at K36). His "Caroline": TWO (when he comes; at K36). No contractions from her. Exterior only.
// Callbacks: "Do not say one word." (the hill; hers, knowingly) / "It is doing it again." "It does that." (the hill; both know it is a repeat) / "The others." (his word).
// Effects: s6Overlook; s6Hands; s6SheSaidMore; s6HerFear; s6WhyOthers; s6e7Corner; s6KasiaThird; setStat caroline.steps 5; caroline.bond +1, trust +1,
//   tension +1 (each < 45); wes.want +1 (< 35); wes.belief +1 (< 10).
// NEVER: a promise to stop; any woman named; her endorsing or thanking him for the others or the cover; Reid's NAME in her mouth here; a reason for staying;
//   a remedy, advice or plan; a joke in answer to a truth; "I love you"; an arranged sound from her; Kasia's interior; Caroline lying to Kasia.
PART('the_overlook', {
  title: "The Overlook",
  location: "The navy Saab · a closed overlook on State Road 37",
  time: 'Sat Oct 9, 2010 · 10:25 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The quarry road was a gap in the trees with a county sign on a post. A quarter of a mile past it there was a brown state sign with a strip of sheet metal bolted across its face, and a break in the guardrail, and the chain." },
    { t: 'p', text: "She slowed. The chain had been hung between two steel posts. At some time somebody had lifted it off the left one and laid it in the weeds, and it had lain there long enough for the grass to come up through the links." },
    { t: 'p', text: "She drove in over it. There was a gravel apron about the size of a tennis court, with a second guardrail along its far edge, and beyond that the ground went away. She turned the car around in three moves and backed it in. When she had finished, the windshield had the dark and the mirrors had the road. Then she turned the key, and the lights went out, and the engine ticked." },
    { t: 'p', text: "The top stayed up. Below them was a valley with four farm lights in it, a long way apart. There were crickets, late for October, and no wind." },
    { t: 'p', text: "She put both hands behind her neck and undid the clasp of the pearls. She let them down into the little dish by the gearshift where she kept quarters for the meters. It was the first thing that she took off, and she did it as a person clears a desk." },
    { t: 'p', text: "Then she sat with her hands in her lap and looked at the four lights." },
    { t: 'choice', id: 's6e07c5_overlook', style: 'dialogue', prompt: "She has pulled off the road and turned the key, sixty miles from anyone. She has not said why. She is waiting to see what you do with that.", options: [
      { tag: 'Ask again', text: "“Then what did you come out here for?”", cond: "f.s6LotLine === 'why'",
        fx: { flag: { s6Overlook: 'ask' }, log: "Sat Oct 9, the overlook. I asked her again what she had come out for. This time she had an answer." },
        blocks: [
          { t: 'p', text: "“Then what did you come out here for?” he said." },
          { t: 'p', text: "She turned in the seat, all the way, with her knee up on the leather, as she had on Thursday." },
          { t: 'p', text: "“You asked me that on Thursday,” she said, “and I told you to ask me again in a minute. It has been two days. I have an answer.”" },
          { t: 'p', text: "She came across the car to give it to him." }
        ] },
      { tag: 'Wait', text: "Wait. Let her cross it.",
        fx: { flag: { s6Overlook: 'wait' }, log: "Sat Oct 9, the overlook. I waited, and she came across the car herself." },
        blocks: [
          { t: 'p', text: "He waited. He kept his hands on his own knees and looked at her, and did not help." },
          { t: 'p', text: "She let it go on for ten seconds. “You are going to make me cross it,” she said." },
          { t: 'p', text: "“It’s your car.”" },
          { t: 'p', text: "“It is.” She crossed it." }
        ] },
      { tag: 'Say it', text: "“I’m not going to guess tonight. Show me.”",
        fx: { flag: { s6Overlook: 'say' }, log: "Sat Oct 9, the overlook. I told her I wasn't going to guess, and to show me." },
        blocks: [
          { t: 'p', text: "“I’m not going to guess tonight,” he said. “Show me.”" },
          { t: 'p', text: "Her eyes came around to him. They were very dark, and very steady." },
          { t: 'p', text: "“Yes,” she said. “I had rather thought that I would.” She came across the car." }
        ] }
    ] },
    { t: 'p', text: "He ran the seat back to its stop for her before she landed. She came over the gearshift in the dress, with one knee and then the other, and the open coat came with her and covered them both to the door. She settled astride his thighs. She took his face in her two hands and kissed him." },
    { t: 'p', text: "It went on a long time. It was not Thursday’s kiss, which had had teeth in it. It was slow and it was entirely sure of itself. She kissed him as if she had the whole of the night and a clear title to it. Her mouth opened under his and she breathed out into him. He had his hands on her waist over the dress. He could feel her ribs move, and under his thumbs the place where the cloth let go and became skirt." },
    { t: 'p', text: "She took her mouth away an inch. He could feel her lips move when she spoke." },
    { t: 'p', text: "“On Thursday I stopped you with a look,” she said. “You will notice that I am not looking at you.”" },
    { t: 'p', text: "Her eyes were shut. She had shut them on purpose, and she kept them shut. She reached down and took his right wrist in her fingers. She carried his hand off her waist, and down, and under the hem of the dress. She laid it on the bare inside of her thigh, a long way above the knee, and let go of it there." },
    { t: 'p', text: "It was hers to move, and she had moved it. He would not have gone a quarter of an inch past Thursday’s mark by himself, and she knew that." },
    { t: 'set', fx: { flag: { s6Hands: true } } },
    { t: 'p', text: "Her leg was warm, and smoother than anything he owned. He went up slowly, with the backs of his fingers. He felt the muscle jump. He found the edge of cotton, and then the band at her hip, and went under it. He had been under it before, by the width of the elastic. He knew that half inch as he knew his own street. He went past it." },
    { t: 'p', text: "There was soft hair, and heat. Then she tilted her hips up to him, and his fingers slid down into her, and she was wet. She was a great deal wetter than he had let himself think. It was slick and hot and it was all for him. Something went out of his chest at the knowledge, like a held breath." },
    { t: 'p', text: "“*Oh*,” she said, very low, as she had on Thursday. Her forehead came down hard against his shoulder." },
    { t: 'p', text: "He was careful, and for the first minute he was wrong. He had learned what he knew on other people, and none of it was hers. He was too quick, and too direct, and he felt her flinch away from it and come back." },
    { t: 'p', text: "“Slower,” she said into his collar." },
    { t: 'p', text: "He went slower. He stroked the length of her with two fingers, lightly, and brought the wet up with them, and circled. Her breath caught. He did it again, and it caught again in the same place. Then her hand came down on top of his, outside the cotton. She pressed his fingers a little higher and a little to one side, and held them there, and showed him how small the circle was meant to be." },
    { t: 'p', text: "“There,” she said. “That. Do not improve upon it.”" },
    { t: 'p', text: "He did not improve upon it. He did exactly that, and he watched her." },
    { t: 'p', text: "He could see her well enough by what came up from the valley. She had lifted her head off his shoulder, and her face was six inches from his with the eyes still closed. He had seen that face arranged for a dinner table, and for a deadline, and for Reid. It was not arranged for anything now. Her brows had drawn together as though she were working out a sum. Her mouth was open. She was not making any of the sounds that he had heard other girls make, the ones that were partly for his benefit. For long stretches she made none at all. He heard her breathing, and the crickets, and the small wet sound of his own hand." },
    { t: 'p', text: "The breath went ragged at odd moments. It did not build evenly. She would go still, and frown, and then her hips would push down against his fingers twice, hard, without any grace, and she would let out a short voiced breath that plainly surprised her. It came to him that nobody had ever stayed to find out what she wanted. She had been attended to. She had not been asked." },
    { t: 'p', text: "He slid one finger down and into her. She was tight and very hot inside, and she closed on him. He kept the heel of his hand where she had put it, and moved." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "She was not asking him for anything, and it was not an endearment. It was a correction to the record. She was noting who was there." },
    { t: 'p', text: "“I’ve got you,” he said." },
    { t: 'p', text: "Her left hand had been on his shoulder. It let go, and went out to the side, and landed flat on the window with a small slap. The fingers spread on the glass. Her thighs had begun to shake against his. She pushed her forehead back into his shoulder as hard as she could, and he put his free arm around her and held her against him. He kept on with the same slow circle and the same finger. He did not go any faster, though all of him wanted to." },
    { t: 'p', text: "She came without a sound. Her whole body locked. Her back bowed under his arm, and her mouth opened against the side of his neck, wet, and stayed there. He felt her clench around his finger, and again, and again, in long hard pulses, and each one went through her to the knees. Her hand slid six inches down the window and left a track in the fog. She did not breathe at all for a time. Then she breathed all at once, shuddering, and went loose against him. He kept his hand still and felt the last of it flutter and die away." },
    { t: 'p', text: "He did not move. He held her. Her heart was going against his chest like something trying to get out." },
    { t: 'p', text: "Then she laughed." },
    { t: 'p', text: "It happened only once, and it was helpless. It broke out of her into his collar, hot and surprised, and it was not the laugh that she used in rooms. He had heard that one a hundred times, and this one never. She sounded like a girl who had been handed something absurdly large and told that it was hers." },
    { t: 'p', text: "“Do not say one word,” she said." },
    { t: 'p', text: "She had said the same thing to him on a hill in Grant Park in August, and she knew that she had. He did not say one word. He turned his head and put his mouth against her hair, and drew his hand out from under the band, slowly. He laid it wet on her thigh, and she let it stay." },
    { t: 'p', text: "She was a minute getting her breath. Then she sat up on his knees. Her hair was stuck to her cheek and her eyes were open now and very wide. She looked at him with great seriousness." },
    { t: 'p', text: "“It is my turn,” she said. “I do not intend to be hurried, and I do not intend to be thanked.”" },
    { t: 'p', text: "“Whitlock—”" },
    { t: 'p', text: "“No. You have watched me. I mean to watch you. That is only fair dealing.”" },
    { t: 'p', text: "She moved back toward his knees to give herself room. She undid his belt, which she had never done. Then came the button, with her thumb, as she had at the lake and in the lot, and then the zipper, all the way. She pushed his shirt up out of the way with the flat of her other hand and left that hand on his stomach. Her four fingers went in under his waistband, to the second knuckle, to her own mark. They stopped there for about one breath. He thought that she was making sure that he knew she was passing it, and that nobody was passing it for her. Then they went on." },
    { t: 'p', text: "Her hand closed around his cock, inside his shorts, and he made a sound through his teeth." },
    { t: 'p', text: "She drew him out into the air. She looked down at what she had, frankly, with her head a little on one side, and then she looked back up at his face and kept her eyes there. Her hand was warm, and smaller than his own. She held him too lightly at first, as she would have held something that belonged to someone else. She moved her hand up once, and down, and watched what that did to him." },
    { t: 'p', text: "“Like this?” she said. “Tell me. I am not going to guess either.”" },
    { t: 'p', text: "“Tighter.” His voice had no bottom to it. “You won’t hurt me. Tighter than you think.”" },
    { t: 'p', text: "She tightened her hand. “And this?”" },
    { t: 'p', text: "“Yeah. All the way up. Over the top, and back.” He put his own hand around hers for three strokes and showed her the length of it, and the turn at the end. Then he took his hand away, because she had it. She had it at once. She learned it as quickly as she learned anything, and with the same look." },
    { t: 'p', text: "“You are very hard,” she said, as a finding. “I had felt it through two pairs of jeans. It is quite different to hold.” She ran her thumb across the head of him, where he was wet, and he jerked, and her eyes widened. She did it again to see whether it would happen again. It did. “I see,” she said softly. “I see. So that is where you keep it.”" },
    { t: 'p', text: "He could not have answered her. He had his head back against the seat and one hand locked on her hip. He had wanted one person for thirteen months. She was sitting on his knees in a dark red dress, working him in her fist, slow and tight, and watching his face as closely as she would have watched the road. He tried to make it last. He thought about inventory methods. It bought him perhaps a minute." },
    { t: 'p', text: "“Look at me,” she said. “I did without my eyes. I want yours.”" },
    { t: 'p', text: "He looked at her. Her hand quickened, and gripped, and it was exactly right. He felt it coming up from the soles of his feet and knew that he could do nothing about it. “I’m going to—” he said. “Yes,” she said, “I know that you are, I can feel it,” and she did not stop or slow." },
    { t: 'p', text: "“*Caroline*,” he said." },
    { t: 'p', text: "He came hard, in her hand and over her fingers and onto his own stomach, where she had bared it. It took him in long jolts that bent him up off the seat. She kept her hand on him through all of it and gentled it as he went. She did not once look away. She watched his face come apart and she watched what was in her hand, with her lips parted, as if she had been shown how a thing was made. When it was over he lay back and could not see anything. She leaned down, carefully, and kissed him on the mouth." },
    { t: 'set', fx: { setStat: { 'caroline.steps': 5 } } },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'p', text: "Then there was the practical question. She held her right hand up between them, away from the dress, and looked at it, and looked at his stomach, and around at the inside of a Saab 900, which had been built in Sweden with no thought for this at all." },
    { t: 'p', text: "“There is nothing in this motor car,” she said. “There is an ice scraper. There is a road atlas of Illinois.”" },
    { t: 'p', text: "“Glove box?”" },
    { t: 'p', text: "“The registration. I decline.” She felt in the pocket of the coat with her left hand and brought out a square of folded linen, very white, with a small *E* worked into one corner in thread. She looked at it for a moment. “That is my grandmother’s,” she said. “I shall tell her that it met with an accident on a state highway.”" },
    { t: 'p', text: "He began to laugh. He could not help it. She began as well, low at first and then not low, with her clean wrist pressed against her mouth. She cleaned her own hand, and then, with a brisk and housewifely care that undid him further, his stomach. The two of them sat in the white car and shook. It was the easiest that they had ever been in it. She folded the handkerchief in on itself twice and put it into the door pocket like a letter that she meant to answer." },
    { t: 'p', text: "“Do yourself up,” she said. “I am coming over there properly, and I do not wish to be distracted.”" },
    { t: 'p', text: "He did them up. She turned around on him, with a good deal of elbow, and lay down. She put her back against the door and her legs across the gearshift into her own seat, and her shoulder went under his arm and her head down on his chest. She pulled the camel coat up over both of them to the chin." },
    { t: 'p', text: "After a moment she reached behind herself, under the coat, and he heard the zipper of the dress go down a few inches." },
    { t: 'p', text: "“Your hand,” she said. “On my back. I do not want cloth under it.”" },
    { t: 'p', text: "He put his hand in under the coat and laid it flat between her shoulder blades. Her skin was damp there and very warm. She let out a long breath and got heavier. He rested his chin on her hair. Her ear was over his heart and he knew that she was listening to it." },
    { t: 'p', text: "The windows had gone white all the way around. The four farm lights were gone, and the guardrail. The two of them were inside something the size of a closet and the color of milk. He could hear the crickets through the canvas." },
    { t: 'p', text: "Neither of them said anything for a long time. It was not a silence that had to be managed. He moved his thumb on her back, an inch one way and an inch the other. She had one hand inside his shirt, lying still. A truck went by on 37, going south, and its lights came through the fog on the glass and crossed the ceiling from back to front and went out. Neither of them moved." },
    { t: 'p', text: "“The girl with her shoes,” Caroline said, some time after that. She spoke without lifting her head. “The bridesmaid. She smiled at us.”" },
    { t: 'p', text: "“I saw.”" },
    { t: 'p', text: "“She thought nothing of it. She thought, there are two people. I have gone back to it several times.” Her fingers moved on his chest. “I should like to know whether the man at the piano knew what he was doing to me.”" },
    { t: 'p', text: "“He knew he was doing it to somebody. He does it to somebody every Saturday.”" },
    { t: 'p', text: "“That is a very level answer. I had hoped that I was a special case.”" },
    { t: 'p', text: "“You were. He just didn’t know which table.”" },
    { t: 'p', text: "She was quiet. He felt her smile against him; he could not have said how. A few minutes went by, or ten. He was not asleep, and he had never been less likely to be. But he was resting. He did not do that much, and she knew that about him." },
    { t: 'p', text: "Her palm pressed down a little over his heart." },
    { t: 'p', text: "“It is doing it again,” she said." },
    { t: 'p', text: "“It does that.”" },
    { t: 'p', text: "They had said the same two lines to each other on the hill in August, in the same order. Both of them knew it. She had begun it on purpose so that he could finish it. He felt her breathe out through her nose, satisfied, as she did when a quotation had been checked and found exact." },
    { t: 'p', text: "She tipped her face up then, and he bent his, and they kissed. It was slow and it was not going anywhere. It had nothing to prove any more. It tasted of coffee. When it ended she put her head back where it had been, and for a while there was only the weight of her, and his hand on her bare back, and the white glass." },
    { t: 'p', text: "“I am going to say something plainly,” she said, “because I should like it entered correctly.”" },
    { t: 'p', text: "She had not lifted her head. He kept his hand still." },
    { t: 'p', text: "“I wanted more than your hands tonight. I wanted all of it. In a motor car, on a state road, which is not how I had pictured wanting anything.” She took a breath, and he felt it go all the way down her. “And I wanted to give you more than mine.”" },
    { t: 'p', text: "The crickets went on. He did not trust himself to move." },
    { t: 'p', text: "“The thing that I said at the lake has not moved,” she said. “I have not moved it. I wanted you to know what it is holding back. I did not want you to suppose that it was holding back nothing.”" },
    { t: 'set', fx: { flag: { s6SheSaidMore: true } } },
    { t: 'if', cond: "(s['wes.belief'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.belief': 1 } } } ] },
    { t: 'p', text: "He had a joke. He always had one, and tonight it would have been a way of handing her sentence back to her unopened. He did not make it." },
    { t: 'p', text: "“I heard all of that,” he said." },
    { t: 'p', text: "She waited." },
    { t: 'p', text: "“I wanted it too. All of it. I’m not going anywhere near that line until you move it.”" },
    { t: 'p', text: "“I know that you are not.” Her voice was not quite steady, and it was dry all the same. “That is rather the difficulty. I should find you a great deal easier to refuse if you were worse at it.”" },
    { t: 'p', text: "He turned his face into her hair and stayed there. She let him. Another car went by on the road, north this time, and the light crossed the ceiling the other way." },
    { t: 'p', text: "After a while she sat up a little. She did not leave his arm. She propped herself against his shoulder so that she was facing the windshield, which showed her nothing. He understood that she wanted to say the next thing to something that would not look back." },
    { t: 'p', text: "“I shall tell you something that I am afraid of,” she said, “since we are doing this.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“That. That is the thing.” She almost laughed, and did not. “I am afraid that this costs you more than you say. You say ‘okay.’ I have counted them. I asked you this evening not to watch me answer a telephone, and you said ‘okay,’ and you looked at a building. I give you an hour and a corner and you are standing at it four minutes early, behind a hedge. I have asked you for a great many things since August. Every one of them has been a thing that you were to go without, or wait for, or not see. You have not refused me one.”" },
    { t: 'p', text: "He did not say anything. She had not finished." },
    { t: 'p', text: "“Wes. I know what my side of this costs. I am the one who pays it, and I can count. I do not know yours. You do not show it to me. I am afraid that it is a great deal more than you say. I am afraid that you will go on saying ‘okay,’ in that level voice, until some morning you have nothing left to say it with. And I should not know until then. I should be the last to know. That is what frightens me.”" },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'choice', id: 's6e07c7_fear', style: 'dialogue', prompt: "She has said it to the windshield, with your arm around her: that this costs you more than you say. She is right. Do not make it smaller.", options: [
      { tag: 'Hold on', text: "Say nothing. Do not let go. Do not tell her it is nothing.",
        fx: { flag: { s6HerFear: 'hold' }, log: "Sat Oct 9, the overlook. She said she was afraid of what this costs me. I didn't deny it. I held on." },
        blocks: [
          { t: 'p', text: "He did not tell her that it was nothing. It was the first thing that came to him. He had said it to her so often that it came without being called. He shut his mouth on it. He tightened his arm around her and did not let go." },
          { t: 'p', text: "She let herself be held. After a while she said, “Yes. You have not denied it. That was the right answer, and I know what it cost you not to give the other one.”" }
        ] },
      { tag: 'Admit it', text: "“It does. More than I say.”",
        fx: { flag: { s6HerFear: 'seen' }, log: "Sat Oct 9, the overlook. She said she was afraid of what this costs me. I told her she was right: more than I say." },
        blocks: [
          { t: 'p', text: "“It does,” he said. “More than I say.”" },
          { t: 'p', text: "She shut her eyes for a second. “Yes,” she said. “I had seen that it did. I see a good deal of you, Kincaid, whatever you have been told. I wished to know whether you would say it to me.”" }
        ] },
      { tag: 'Both of us', text: "“It costs you too. I don’t say mine because you’re carrying yours.”",
        fx: { flag: { s6HerFear: 'both' }, log: "Sat Oct 9, the overlook. She said she was afraid of what this costs me. I told her why I don't say it: she is carrying her own." },
        blocks: [
          { t: 'p', text: "“It costs you too,” he said. “I don’t say mine because you’re carrying yours.”" },
          { t: 'p', text: "“No. I had not thought that you kept it back for sport.” She found his hand, the one that was not on her back, and took it. “I should rather carry a part of yours than be spared it. I am not asking to be spared.”" }
        ] }
    ] },
    { t: 'p', text: "She did not ask him what the cost was. She had told him what she was afraid of, and she left it there. She did not reach for the next thing. He saw that she would never ask. On Wednesday, in the basement, she had said one sentence about it, and it had not been a request." },
    { t: 'p', text: "He owed her the bill. It was a different thing from an apology, and he knew which one she would rather have." },
    { t: 'choice', id: 's6e07c6_others', style: 'dialogue', prompt: "She is afraid of what you are not telling her. Tell her. What the others are for now, and that it has stopped working.", options: [
      { tag: 'Plain', text: "All of it, in order, in your ordinary voice.",
        fx: { flag: { s6WhyOthers: 'plain' }, log: "Sat Oct 9, the overlook. I told her what the others are for: the nights she is with him. And that it has stopped working." },
        blocks: [
          { t: 'p', text: "“The others,” he said. It was his own word. He had been the one to name them. “You said you wanted me to not need to. So this is what I need them for.”" },
          { t: 'p', text: "She was very still against him." },
          { t: 'p', text: "“It’s not for show. I quit that in September. It’s for the nights you’re with him. Fridays, mostly. I know which house you’re in. I know about what time. I can’t sit in a room by myself knowing that. So I go and find somebody. And for an hour I’m wanted by a person who’s allowed to say so out loud.” He breathed. “That’s what they’re for. That’s all that they’re for.”" },
          { t: 'p', text: "“And,” she said. She had heard that there was more." },
          { t: 'p', text: "“And it’s stopped working. I’m in the room with her, and it’s you I’m in the room with. I come home worse than I left.”" }
        ] },
      { tag: 'The ugly version', text: "The least flattering true version, first.",
        fx: { flag: { s6WhyOthers: 'ugly' }, log: "Sat Oct 9, the overlook. I told her the ugly version: the others are for Friday nights, I used most of them, and it has stopped working." },
        blocks: [
          { t: 'p', text: "“The others,” he said. It was his own word. He had been the one to name them. “They’re for Friday nights. They’re so I’m not the guy sitting upstairs counting the hours you’re across the street with him. It isn’t for show. I quit that in September. It’s so I’m not alone in a room knowing exactly where you are.”" },
          { t: 'p', text: "She was very still against him." },
          { t: 'p', text: "“Some of them I liked. Most of them I used. They were somebody who wanted me and was allowed to say it, for an hour, and I took the hour.” He made himself finish. “It doesn’t work any more. I lie there after, and it’s you. I come home worse than I left.”" }
        ] },
      { tag: 'Short', text: "Two sentences. Then stop, and let her ask or not.",
        fx: { flag: { s6WhyOthers: 'short' }, log: "Sat Oct 9, the overlook. I told her in two sentences: the others are for when she is with him, and it has stopped working." },
        blocks: [
          { t: 'p', text: "“The others,” he said. It was his own word. He had been the one to name them. “They’re for when you’re with him. It’s stopped working.”" },
          { t: 'p', text: "He stopped. He left it to her whether there was to be any more." },
          { t: 'p', text: "She was very still against him. “For when I am with him,” she said, at last." },
          { t: 'p', text: "“So I’m not by myself in a room, knowing where you are. So somebody wants me who’s allowed to say it.”" },
          { t: 'p', text: "“And it has stopped.”" },
          { t: 'p', text: "“I’m with her, and it’s you. I come home worse than I left.”" }
        ] }
    ] },
    { t: 'p', text: "He did not promise her anything. He did not say that he would stop. He did not know that he could, on a Friday, and tonight he was not going to say one thing to her that he did not know." },
    { t: 'p', text: "The silence after it was long. He waited it out. He had expected anger, and there was none. He could feel that, in her back, under his hand. She was thinking, and it was costing her something to do it without moving." },
    { t: 'p', text: "“Thank you,” she said, “for not making it prettier.”" },
    { t: 'p', text: "“It isn’t pretty.”" },
    { t: 'p', text: "“No. It is exact. I can do something with exact.” She turned from the windshield then and looked at him. “I had thought that I knew what they were for. I had it wrong by half. And I had not known that it had stopped.”" },
    { t: 'p', text: "She did not ask him to end it. She did not tell him that it was all right, or that it helped anything, or that she understood. She did not say one word that would have let either of them off. She put her hand flat on his breastbone, over the shirt, with the fingers spread, and left it there." },
    { t: 'p', text: "“That is the bill,” she said." },
    { t: 'p', text: "“That’s most of it.”" },
    { t: 'p', text: "“It is larger than you say. I take no pleasure in having been right.” Her hand pressed, once. “I am glad to have seen it. I am not going to tell you what to do about it, and you are not going to tell me. We shall simply both have looked.”" },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "There was one that he had not put into that sentence. A week ago tonight a girl had slept in his bed, and nothing had happened, and it had not been like the others at all. She was thinking something over. He did not know what *stopped working* meant where she was concerned, and he had left her out so that the sentence would stay simple. Leaving her out made the true thing that he had just said a little less true. He knew by exactly how much. He did not say it. It was eight days off." },
    { t: 'p', text: "Caroline took her hand from his chest. She put both hands on his face, one on either side, as she had when she first came across the car. This time she looked at him first. She looked for some time. She was grave, and she did not hide that she was looking." },
    { t: 'p', text: "She kissed him. It was not long. It was careful, and it was entirely meant, and she kept her hands where they were when it was done." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "“Caroline.”" },
    { t: 'p', text: "Nothing came after either name. Each of them had said the longer thing once, in May. The shorter one was in the car with them tonight. It was plain enough, in the dark, with the windows white. Neither of them went looking for it. She put her forehead against his, and they breathed, and it was enough to be going on with." },
    { t: 'card', kind: 'time', text: "11:50 PM" },
    { t: 'p', text: "He did up the zipper of the dress for her, the six inches, and she held her hair out of its way. She climbed back over the gearshift, less gracefully than she had come, and said so. She started the engine and ran all four windows down. The valley came back, with its four lights, and the cold came in with it." },
    { t: 'p', text: "“We have removed a second landscape,” she said. “I shall be asked to account for them.”" },
    { t: 'p', text: "She drove out over the chain and turned north. The wit came back into the car gradually, and it was gentle. She speculated about the handkerchief, which was to be washed by hand, in a sink, at an hour when Bernie was not in the bathroom, and returned to the coach house at Thanksgiving without remark. He said that her grandmother would look at it and know. “She will look at *me* and know,” Caroline said. “The linen is beside the point.”" },
    { t: 'p', text: "At the stop sign in Bedford she took the pearls out of the dish and put them on, with both hands behind her neck, without the mirror. Then she drove the rest of the way with her right hand in his, on his knee, and took it back only for the gears." },
    { t: 'p', text: "Bloomington came up at twenty past twelve, the bypass and then the stadium, dark. She did not take him to the row. She stopped at the corner of Seventeenth, behind the hedge, where she had found him, and left the engine running." },
    { t: 'choice', id: 's6e07m2_corner', style: 'dialogue', prompt: "The corner, not the curb. Half past midnight.", options: [
      { tag: 'Goodnight', text: "“Goodnight, Whitlock.”",
        fx: { flag: { s6e7Corner: 'night' }, log: "Sun Oct 10, the corner. I said goodnight. She said it was a very good floor." },
        blocks: [
          { t: 'p', text: "“Goodnight, Whitlock.”" },
          { t: 'p', text: "“Goodnight, Kincaid.” She looked at him across the car. “You asked. It was a very good floor.”" }
        ] },
      { tag: 'The napkin', text: "“That’s one off the napkin.”",
        fx: { flag: { s6e7Corner: 'paid' }, log: "Sun Oct 10, the corner. I told her that was one off the napkin. She said she would mark it." },
        blocks: [
          { t: 'p', text: "“That’s one off the napkin,” he said." },
          { t: 'p', text: "“It is. I shall mark it.” She looked at him across the car. “There is not much napkin left, Kincaid. We shall have to find another.”" }
        ] },
      { tag: 'Nothing', text: "Say nothing. Look at her.",
        fx: { flag: { s6e7Corner: 'nothing' }, log: "Sun Oct 10, the corner. I didn't say anything. She said it for both of us." },
        blocks: [
          { t: 'p', text: "He did not say anything. He had his hand on the door and he looked at her, and he could not find the thing to say that was the right size." },
          { t: 'p', text: "“Yes,” she said. “I know. Go in.”" }
        ] }
    ] },
    { t: 'p', text: "He got out. She waited until he was through the gap in the hedge. Then the Saab pulled away from the corner with its windows down, and he stood in the alley and listened to it go down Jordan in second gear until he could not hear it." },
    { t: 'card', kind: 'time', text: "Sun Oct 10 · 12:40 AM · Kappa Rho, the front room" },
    { t: 'p', text: "Kasia Kowalczyk was not on the stairs with a problem set. She was in the front room, in the wing chair that faced the hall, with a laptop open on her knees and the lamp off. She had a blanket. She had plainly been there for some time, and on purpose." },
    { t: 'p', text: "The laptop lit her face from below. On the screen was a photo album. A banner was going up to the rafters of an arena, and under it was one line of caption: *missing Caroline Whitlock, at home in Bloomington, working.*" },
    { t: 'p', text: "The front door opened." },
    { t: 'p', text: "Caroline came in. The camel coat was open, over a dark red dress. She had her flat shoes in one hand, by the straps, and her hair was down. The pearls were on, and the clasp had ridden around to the side of her neck, where it never was. She was humming something slow, under her breath, with her eyes on the floor." },
    { t: 'p', text: "She saw the light from the screen. The humming stopped." },
    { t: 'p', text: "“Goodnight, Kasia,” she said." },
    { t: 'p', text: "Kasia looked at the dress. She looked at the screen. She looked at the dress again." },
    { t: 'p', text: "“You worked late,” she said." },
    { t: 'p', text: "There was a pause. It was long enough for one word, and the word was not said." },
    { t: 'p', text: "“No,” Caroline said. “I did not.”" },
    { t: 'p', text: "She went up the stairs in her bare feet. Kasia listened to the landing, and the second flight, and the door. Then she put out one finger and shut the laptop, and sat on in the dark with it closed on her knees. She did not write anything down." },
    { t: 'set', fx: { flag: { s6KasiaThird: true } } }
  ],
  next: 'banner_night'
});
