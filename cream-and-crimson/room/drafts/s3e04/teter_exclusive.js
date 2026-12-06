// S3E04 teter_exclusive — TIER-1 (Kelsey), romance, heat 4. Canon path only (stopTold 'said', kRules 'liked', immyLast 'phoned').
// e4c3_word: kExclusive ◆, kWord ('girlfriend'|'captain'|'score'); kelsey.bond +1 fixed, clamp 12.
// e4c4_who: kStopWho ('one'|'named'); kelsey.trust +1 on named, clamp 11.
// "You should know about Hannah.": fixed facts, fixed order; kelsey.trust +3, clamp 11 (stepped).
// e4c5_mondays: kKnowsHannah ◆, numbersTold ('now'|'later'); trust +1 on now, clamp 11. The night: kelsey.bond +2, clamp 12 (stepped).
// Both are 18 (she was born June 14, 1991; he turns nineteen in March). Oral both ways, hands, NO intercourse and no attempt at it;
// the line is drawn and held by her, in her words, laughing. No consent formula. Nothing before college. No comparison to anyone.
// "Exclusive" is said once, by her, about coupons. Faith is one clause. One interior sentence. pastIt is NOT touched.
// Dani, the desk, the calls and the word "abeyance" are not on this page. The explicit passage is under 900 words.
PART('teter_exclusive', {
  title: "The Rest of That Sentence",
  location: "Teter Quad · her room",
  time: 'Tue Jan 26, 2010 · 5:45 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "He had read the note this time. There was a paper bag under his arm from the C-store downstairs at Briscoe, and he signed the binder with the other hand. The boy in the headset had it turned round and waiting. It was the fourth time." },
    { t: 'p', text: "She opened the door in the Grizzly Cubs T-shirt and a pair of shorts, and looked at the bag. She looked at it longer than a bag deserved. Then she took it from him and looked inside. There were two Gatorades, both orange, and a box of Cheez-Its, and the receipt." },
    { t: 'p', text: "“**You *got* me snacks.**”" },
    { t: 'p', text: "“There was a note.”" },
    { t: 'p', text: "“I know there was a note. I wrote the note. Nobody reads the *note,* bud, that’s why there’s two of them.” She had the receipt out, and read it top to bottom, as she might have read a box score. “Four dollars and sixty-one cents. He went to a *store.*”" },
    { t: 'p', text: "“It’s in the basement.”" },
    { t: 'p', text: "“It’s a store. Don’t take it back.” She smoothed the receipt flat on the desk with the side of her hand and laid it in the shoebox marked STUBS, on top, and put the lid on. He had never seen her put the lid on." },
    { t: 'p', text: "Her phone was on the desk. She slid it open and read from it in Bree’s voice, which was flat and came from somewhere behind the nose. “‘Tables till ten. Room’s yours. Do not touch my tape.’ That last part’s in capitals.” She shut the phone. “I touched it *one* time.”" },
    { t: 'p', text: "They went up the ladder. She sat cross-legged on the quilt with the Cheez-Its in her lap and got the box open at the wrong end. The lamp was on. It was not yet six, and the window behind the banner was already dark." },
    { t: 'p', text: "“How was your Monday? You had a thing with a shirt.”" },
    { t: 'p', text: "“It’s a pile thing. My house’s national asked me one question about it. I answered.”" },
    { t: 'p', text: "“Did you answer good?”" },
    { t: 'p', text: "“I answered true.”" },
    { t: 'p', text: "“That why Sully’s got a pin and you’ve got a shovel?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "She looked at him the way she read a rotation, the whole floor at once and where everybody’s weight was. It took about as long." },
    { t: 'p', text: "“Okay. Pile. I don’t ask twice on pile stuff. Pile’s different.” She ate a cracker and dusted her hands, and moved the box out of her lap to the shelf by the rooster. Then she sat up straight, like somebody called on in class." },
    { t: 'p', text: "“Okay. It’s Tuesday. I’m awake.”" },
    { t: 'p', text: "She had it ready. She had had it ready since Thursday, he thought, and had gone over it more than once, and it came out all in one piece. “You said you’re not seeing anybody else. I’m not either. I wasn’t. I’d like that to be a rule and not a coincidence. I’m not saying ‘exclusive,’ it sounds like a coupon.”" },
    { t: 'p', text: "“It’s a rule.”" },
    { t: 'p', text: "The grin came up slowly. He watched it get all the way there." },
    { t: 'p', text: "“**And you told me before I asked. In a hallway. With a hair dryer going. *Scoreboard.***” She licked her finger and made one stroke in the air, on his side of the quilt. “That’s yours. Don’t get used to it.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“So what’s the word. I like a word on a thing.”" },
    { t: 'choice', id: 'e4c3_word', style: 'dialogue', prompt: "*It is a rule. She wants to know what the rule is called.*", options: [
      { tag: 'Plain', text: "“Girlfriend.”",
        fx: { flag: { kExclusive: true, kWord: 'girlfriend' }, log: "A rule, and a word for it." },
        blocks: [
          { t: 'p', text: "“Girlfriend.”" },
          { t: 'p', text: "She said it back, to hear what it did. “Girlfriend.” Then she pointed at him. “*Boyfriend.* Okay. That’s so dumb. I love it.”" },
          { t: 'if', cond: "(s['kelsey.bond'] || 0) < 12", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } } ] }
        ] },
      { tag: 'Flirt', text: "“You pick. You’re the captain.”",
        fx: { flag: { kExclusive: true, kWord: 'captain' }, log: "A rule, and a word for it." },
        blocks: [
          { t: 'p', text: "“You pick. You’re the captain.”" },
          { t: 'p', text: "“Captain picks girlfriend.” She did not take a second over it. She looked round the room for objections. “Unanimous. One abstention, and it was the sock.”" },
          { t: 'if', cond: "(s['kelsey.bond'] || 0) < 12", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } } ] }
        ] },
      { tag: 'Joke', text: "“Whatever comes after eight-nothing.”",
        fx: { flag: { kExclusive: true, kWord: 'score' }, log: "A rule, and a word for it." },
        blocks: [
          { t: 'p', text: "“Whatever comes after eight-nothing.”" },
          { t: 'p', text: "“*Nine*-nothing is what comes after, bud.” She was delighted. She was also not going to let it stand as the answer. “But the other thing’s girlfriend.”" },
          { t: 'if', cond: "(s['kelsey.bond'] || 0) < 12", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } } ] }
        ] }
    ] },
    { t: 'set', fx: { cast: { kelsey: { bio: "From Franklin, Indiana, south of Indy: a courthouse, a college and a Dairy Queen, in that order. Fifth of five, “the caboose”; carried round the house like a football till she was twelve. Her sister Linds is a senior in her house. Her father does furnaces, and when one is past saving he will not say it is dead: “She’s tired.” He stood on an ottoman for the Colts and cried when they went to Miami. Elementary ed: “I’m gonna be Miss Arnett, room nine, and I’m gonna be *so* good at it.” Outside hitter, all-conference. Captains a co-rec team called NOTORIOUS D.I.G. and put you in number eight; from the floor: “That’s okay, bud! The floor needed that one!” Thanks doors, and the ball. Beat you at flip cup eight-nothing (“a *close* eight-nothing”). Asked you twice what you want to be and will not ask a third time: “Third time you just tell me.” Told you her whole sheet, plainly: “I’m waiting till I’m sure. You’ll know because I’ll tell you.” In her doorway at dawn you said you weren’t seeing anybody else: “We’ll do the rest of that sentence Tuesday. I want to be awake for it.” Rooms with Bree Novak, who has a Post-it treaty and counts to thirty. “I’m fun. I’m not fast.” Finishes sentences on the day she said she would." } } } },
    { t: 'p', text: "She said the word over once more with no sound in it, only her mouth. Then she looked across the room at the whiteboard, where there was a tally in two columns. “Bree’s going to want it in writing. There’s going to be an amendment. You’ll have to initial.”" },
    { t: 'p', text: "“With the dots?”" },
    { t: 'p', text: "“*Obviously* with the dots.”" },
    { t: 'p', text: "She held up one finger. “One question. I only get one, I decided. Did you have to, like, tell somebody? Or was it just a policy.”" },
    { t: 'choice', id: 'e4c4_who', style: 'dialogue', prompt: "*One question, asked once. It has a true answer.*", options: [
      { tag: 'Truth', text: "“One person. I telephoned her that Tuesday.”",
        fx: { flag: { kStopWho: 'one' } },
        blocks: [
          { t: 'p', text: "“One person. I telephoned her that Tuesday.”" },
          { t: 'p', text: "“The Tuesday before the ball.”" },
          { t: 'p', text: "“The night before. Nothing after I met you.”" },
          { t: 'p', text: "She nodded once. It was the nod she gave a line call that had gone her way and that she had seen correctly herself." }
        ] },
      { tag: 'Truth', text: "“One person. Her name’s Immy. She’s in my Monday seminar. I telephoned her before the first match.”",
        fx: { flag: { kStopWho: 'named' } },
        blocks: [
          { t: 'p', text: "“One person. Her name’s Immy. She’s in my Monday seminar. I telephoned her before the first match. Nothing after I met you.”" },
          { t: 'p', text: "She nodded once. Then she stopped nodding." },
          { t: 'p', text: "“You *called.* On a phone. With your voice.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“Nobody does that.” She said it with a kind of respect, as she might have said it about a man who still churned butter." },
          { t: 'if', cond: "(s['kelsey.trust'] || 0) < 11", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "She put the finger down. That was her question. She had no second one, and reached for the Gatorade." },
    { t: 'p', text: "“You should know about Hannah.”" },
    { t: 'p', text: "The Gatorade stopped. She had not asked, and she had not been going to. She set the bottle against her knee and gave him her whole face." },
    { t: 'p', text: "“She was my girlfriend through most of high school. Three years. She ended it in July.” He had put it in order on the walk over, and he kept to the order. “Over Christmas break, at home, we were seeing each other again. Not together. We both knew it wasn’t that. It had stopped.”" },
    { t: 'p', text: "“When’d it stop?”" },
    { t: 'p', text: "“January eighth.”" },
    { t: 'p', text: "“A week before I beat you.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Her name’s Hannah Reyes. She’s here. She’s in Forest. She’s in nursing, and she’s training to be an EMT.” The cap of the bottle was going round under Kelsey’s thumb, a quarter turn and back. “She had a rule. If either of us was seeing somebody, it was off for good. I told her about you Saturday. She closed it herself. Out loud.”" },
    { t: 'p', text: "“She said it out loud?”" },
    { t: 'p', text: "“‘Forever, no appeal.’ She wrote the rule.”" },
    { t: 'p', text: "“Huh.”" },
    { t: 'p', text: "“It’s nothing you have to worry about. I didn’t want you finding it out sideways.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She gave him a long look. It went on past the place where her looks generally ended. He did not help it along. Down the hall somebody dropped a shower caddy and said one word about it." },
    { t: 'p', text: "“**Most guys would’ve let me find a hair tie,**” she said. “**Thank you.**”" },
    { t: 'p', text: "“She asked if you were nice.”" },
    { t: 'p', text: "“What’d you say?”" },
    { t: 'p', text: "“That you thank doors.”" },
    { t: 'p', text: "“That’s *it?* I’m a great hitter. I’ve got a whole thing.” But she had gone pink at the neck of the T-shirt, where it always started." },
    { t: 'if', cond: "(s['kelsey.trust'] || 0) < 9", then: [
      { t: 'set', fx: { stat: { 'kelsey.trust': 3 } } }
    ], else: [
      { t: 'if', cond: "(s['kelsey.trust'] || 0) < 10", then: [
        { t: 'set', fx: { stat: { 'kelsey.trust': 2 } } }
      ], else: [
        { t: 'if', cond: "(s['kelsey.trust'] || 0) < 11", then: [
          { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } }
        ] }
      ] }
    ] },
    { t: 'choice', id: 'e4c5_mondays', style: 'dialogue', prompt: "*There is one more thing. It is a number, and it goes out on Mondays.*", options: [
      { tag: 'Truth', text: "Tell her about the numbers now.",
        fx: { flag: { kKnowsHannah: true, numbersTold: 'now' }, log: "Exclusive, and a word for it. She knows about Hannah." },
        blocks: [
          { t: 'p', text: "“One more thing. I text her a number on Monday mornings. It means I’m okay. It used to be every day. She made it Mondays when I told her about you.”" },
          { t: 'p', text: "Kelsey thought about that. She did it slowly, for her." },
          { t: 'p', text: "“She did that for *me?* She doesn’t know me.”" },
          { t: 'p', text: "“She said mornings were yours.”" },
          { t: 'p', text: "“…Okay, I like her.” She frowned at the Gatorade. “I’m a little mad about it.”" },
          { t: 'if', cond: "(s['kelsey.trust'] || 0) < 11", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } } ] }
        ] },
      { tag: 'Hold', text: "Leave the numbers for a day that isn’t this one.",
        fx: { flag: { kKnowsHannah: true, numbersTold: 'later' }, log: "Exclusive, and a word for it. She knows about Hannah." },
        blocks: [
          { t: 'p', text: "There was one more thing. It was a small one, and it could have a day of its own. She had said thank you, and he let that be the end of it for tonight." }
        ] }
    ] },
    { t: 'p', text: "She drank a third of the Gatorade without stopping and put it on the shelf. Then she pulled her knees up under her chin and wrapped her arms round them, as she had for the rules." },
    { t: 'p', text: "“So. Map update. I said I’d tell you when it changed. It changed.”" },
    { t: 'p', text: "A finger. “**Mouths are a yes. All the way down. Mine and yours. Tonight, if you want.**”" },
    { t: 'p', text: "A second. “**Sex is still a not yet. Still not a no. I’m closer, and I’m telling you I’m closer so you don’t have to wonder.**”" },
    { t: 'p', text: "A third. “And it’s not a prize for the Hannah thing. I decided Sunday. In church, kind of. The Hannah thing just made me right.”" },
    { t: 'p', text: "“You like being right.”" },
    { t: 'p', text: "“I *love* being right. Leave the lamp. I’m going to want to see this.”" },
    { t: 'p', text: "Everything came off. It was the first time everything had, and a loft is no place to do it with dignity. She got a foot caught in her own shorts and hopped on one knee. Then she sat back on her heels with her hair nearly touching the ceiling tile, and looked at him, and down at herself, and at him again. She had the freckles everywhere. She was not hiding one of them." },
    { t: 'p', text: "“Huh,” she said. “That’s all of us.” Her eyes went to his wrist. “Watch stays on. That’s still the rule.”" },
    { t: 'p', text: "She lay back on the pillow and pointed at him. “You first. I went first last time. There’s a rotation.”" },
    { t: 'p', text: "He went down the quilt. He kissed the scar on her knee, and the inside of her thigh above it, which jumped. She said “Okay, okay, okay,” to the ceiling, very fast. Then he put his mouth on her. She was wet already, and warm, and she tasted of salt." },
    { t: 'p', text: "She coached for about a minute. Her fingers came down into his hair and steered. “Up. No, *my* up. There. Softer. With the flat of it, like—yes. *There,* you live there.”" },
    { t: 'p', text: "He lived there. He kept his tongue on her clit where she had put it, slow and flat, and her hips began to come up to meet it. Her knee came up as well. It caught him on the forehead, square on the bruise, and she laughed out loud." },
    { t: 'p', text: "“Sorry! Not you. I’m talking to the bruise. Sorry, bruise.”" },
    { t: 'p', text: "“It says it’s fine.”" },
    { t: 'p', text: "“Don’t *talk,* you had it, go back—”" },
    { t: 'p', text: "He went back. He had it again inside a few seconds, and he knew, because the commentary began to give out. “That’s… okay. That’s the… oh my *gosh*—” It went a word at a time, and then there were no words in it. Both her hands were in his hair, and her thighs were shut against his ears. She came with her heel dug into the quilt, hard, in a long shaking pull that lifted her back off the bed. The sound she made was astonished, again." },
    { t: 'p', text: "He stayed until her hands let go. She lay with one arm over her eyes and her ribs going." },
    { t: 'p', text: "“Thank you,” she said, from under the arm." },
    { t: 'p', text: "“You thanked a door on the way in.”" },
    { t: 'p', text: "“A door never did *that.*” She took the arm away. Her whole chest was pink. “Okay. Rotate.”" },
    { t: 'p', text: "She pushed him over by the shoulder and went down the bed on her elbows, and took hold of him, and looked. “*Hi,*” she said to it. It was a tradition by now." },
    { t: 'p', text: "Then she licked him once, slowly, the whole length, with her eyes up to see what that did. It did a great deal. “Oh, *okay,*” she said, and took him into her mouth." },
    { t: 'p', text: "She was curious, and she was competitive, and she was not embarrassed by any of it. She tried one thing and then another, in order, as she would have run a drill, and kept what worked. Her hand held the base of his cock and turned at the wrist, the ridge of callus going with it. Once she looked up at him with her mouth full, to check the call." },
    { t: 'p', text: "“Kelsey,” he said. He had nothing else." },
    { t: 'p', text: "She shut her eyes and took him deeper. He had hold of the loft rail. It did not last. “Kels. I’m going to—” He got a hand on her shoulder. She looked up and considered it, for perhaps half a second, and made her own decision. She kept her mouth where it was. He came in it with his head back against the wall, and she stayed with him until he had finished, and swallowed, and sat up." },
    { t: 'p', text: "She wiped her mouth on the back of her wrist. She gave the matter honest thought." },
    { t: 'p', text: "“Huh. Okay. Salty.” She nodded. “I’ve had worse Gatorade.”" },
    { t: 'p', text: "He laughed until the loft shook. She fell across his chest laughing with him, and got the hiccups, which made it worse." },
    { t: 'p', text: "Later she was lying along him with nothing between them and the lamp still on. She moved to get her hair out of his mouth. Her hips came down over his. He was hard again, and he lay against her where she was wet, the whole length of him, and they both stopped." },
    { t: 'p', text: "For about four seconds it was one decision away. She had only to tilt her hips. He felt her know it." },
    { t: 'p', text: "She stopped it herself. She put her forehead down on his, and stayed there, breathing as she breathed after a long rally." },
    { t: 'p', text: "“**Not yet.**” Then she laughed, right against his face. “**Oh my *gosh.* I want to. Put that on the record, I *want* to. Not yet.**”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“*Okay.* He says okay.” She rolled off him onto her back and spoke to the ceiling tile. “It’s a great sheet. I hate her. Who *wrote* this.”" },
    { t: 'p', text: "He did not ask, and he did not test it. It was not in him to. After a moment her hand came across and found him. His found her. They finished each other that way, easily, as they already knew how, with the little circles, and not late for anything. She went first, with her mouth open on his shoulder and still half laughing. He was not long behind her." },
    { t: 'p', text: "Afterward her head was on his arm and her finger was going against his ribs. She was counting." },
    { t: 'p', text: "“That’s, like, twenty-two–three.”" },
    { t: 'p', text: "“Three?”" },
    { t: 'p', text: "“Snacks, the phone call, and before-I-asked. You’re on the board, bud.”" },
    { t: 'p', text: "“What’s the twenty-two?”" },
    { t: 'p', text: "“Twenty-two’s me. I had fourteen. Then four for the map, because that was *hard,* and two for tonight, and one for the Gatorade thing.” She counted them off on his ribs. “And one because I felt like it. That’s the captain’s point. Every team’s got one.”" },
    { t: 'p', text: "*He thought it was the first time in his life he had been asked for a thing he had already done.*" },
    { t: 'p', text: "At some point she went down the ladder with nothing on and came back up with a purple pen and the pad of Post-its. She wrote on one against his chest. It tickled, and she told him to hold still. She leaned out over the rail and stuck it to the door under the other two, a little crooked. It said *MAP UPDATED.* It was dated in the corner, 1/26." },
    { t: 'p', text: "“What’s the first two, to somebody who walks in?” he said." },
    { t: 'p', text: "“Bree walks in. Bree knows what they are. Bree’s going to see that and not speak to me for an hour, and then she’s going to want all of it.” She lay back down, very pleased. “She’s not getting all of it. She’s getting, like, the box score.”" },
    { t: 'p', text: "They ate most of the Cheez-Its. She talked for a while about a song her house had, which she was not permitted to tell him about, and told him most of. He lay and listened to her. The lamp was warm on one side of his face. At twenty to nine she was on the floor pulling on jeans, with one sock on and the other in her teeth." },
    { t: 'p', text: "“I’m walking you to your thing,” she said, round the sock. “I want to see the famous study group.”" },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 11", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 2 } } }
    ], else: [
      { t: 'if', cond: "(s['kelsey.bond'] || 0) < 12", then: [
        { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
      ] }
    ] }
  ],
  next: 'wells_three'
});
