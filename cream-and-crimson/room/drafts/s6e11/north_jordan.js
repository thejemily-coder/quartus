// S6E11 north_jordan — "North Jordan" — TIER-1 (sc 2; Group B; target ~2,700). DECISIONS S6E11-1, -2, -11, -B2, -B3, -B7; WES AND 'HO';
// GREEK HOUSES: GENDER. Mon Nov 1, 2010, 12:31 – 1:05 PM. Lambda Nu kitchen; North Jordan; an inset at Alpha Delta Tau; the Kappa Rho walk.
// W2-7 (Derek Lundgren, Theta Mu Xi, Friday's referee) VERBATIM; W2-8 (Dell) VERBATIM; W2-9, W2-10 on Kelsey's screen VERBATIM.
// NO LIST this time (the list is what his temper does when it is working). NO PUNCH, NO CONTACT, no foot on Theta Mu's lawn; Derek never
// speaks and never apologizes; the word is never said aloud. Stopped at the curb in front of Alpha Nu Psi by Teo (arms) and Sully (palms).
// Kelsey: wordless, exterior, does not go to the window. Kasia: sixty seconds, never warm; "This is the not-done." / "Now we're done. For today."
// c2 s6e11c2_curb (name | list | quiet) -> s6SnapSaid. m2 s6e11m2_kasia (fair | street) -> s6e11Kasia.
// Fixed: s6RhoHo, s6Snap, s6SnapStopped, s6DellComment, s6KelseyGlimpse, s6KasiaNotDone, s6RestraintPhoto; wes.exposure +1 (<40),
//   wes.rep +1 (<30), wes.temper +1 (<30), teo.bond +1 (<30). Reads s6SigThetaFacts (one sentence), s6KasiaOnce (her last line).
// NEVER: Caroline or Piper on the street; police; Kasia on Piper or on what Caroline feels beyond "she is not going to mind".
PART('north_jordan', {
  title: "North Jordan",
  location: "Lambda Nu · the kitchen",
  time: 'Mon Nov 1, 2010 · 12:31 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had come down for the laptop. It was on the kitchen table where he had left it, open, with his status on the screen, forty minutes old." },
    { t: 'p', text: "Gabe was at the house computer by the bread box. He started one now. He got as far as the name." },
    { t: 'p', text: "“Derek Lundgren,” Gabe said. “Theta Mu Xi.” Then he stopped. He did not read it once, let alone twice. He took his hands off the keyboard and put them in his lap." },
    { t: 'p', text: "Wes went around the table and looked for himself." },
    { t: 'p', text: "The picture beside the name was the size of a stamp. It was a big man in a striped shirt with a whistle on a cord, holding a tap. He had not changed it since Friday." },
    { t: 'p', text: "***Kincaid told me at Sig Theta to say it to a girl’s face or stop. Wrong girl bro. Caroline Whitlock. The other girl last spring, the girlfriend this fall. #RhoHo***" },
    { t: 'set', fx: { flag: { s6RhoHo: true } } },
    { t: 'if', cond: "has('s6SigThetaFacts')", then: [
      { t: 'p', text: "He saw it in pieces, and in this order. The name of a man he had told to stop. His own sentence from a kitchen on Friday, turned around to face the other way. Her whole name, both halves of it, spelled right. The word after it." }
    ], else: [
      { t: 'p', text: "He saw it in pieces, and in this order. The name of a man who had been told on Friday to stop. A sentence from that kitchen, turned around to face the other way. Her whole name, both halves of it, spelled right. The word after it." }
    ] },
    { t: 'p', text: "Two women had typed that word before breakfast, and he had gone cold, and the cold had made a list, and the list had made a status with periods in it. He waited for that now. He knew what it felt like when it came. The room got clear and the things in it lined up." },
    { t: 'p', text: "Nothing lined up. The list was what his temper did when it was working, and it was not working. There was a man’s name on the screen, and a brick house a quarter mile up the street, and nothing at all between the two." },
    { t: 'p', text: "He was out the back door before Gabe had turned around. His jacket was on the hook. The laptop was still open on the table. A chair lay on its side on the linoleum, and he did not remember touching it." },
    { t: 'set', fx: { flag: { s6Snap: true } } },
    { t: 'card', kind: 'time', text: "12:34 PM" },
    { t: 'p', text: "Dell had been at the far end of the table with a legal pad, bringing the house’s cornhole standings up to date. He looked at the door, which was still moving. He looked at the chair. He did not pick it up, because it was evidence. He came around to the computer and read the post over Gabe’s shoulder, moving his lips a little." },
    { t: 'p', text: "“Well, somebody has to tell them,” Dell said." },
    { t: 'p', text: "“Tell who?” said Gabe." },
    { t: 'p', text: "“Them. Up there.” Dell had grown up outside Linton. When a bull got through a fence in Greene County, you did not stand in the yard and hope. You telephoned the neighbors, in order, starting with the one it was walking toward. He moved Gabe out of the chair by the shoulders, kindly, and logged him off, and logged himself on with two fingers. He typed under the post. He read it over once for typos." },
    { t: 'p', text: "***Delete this and apologize. Kincaid just stormed out of here.***" },
    { t: 'p', text: "He considered adding the direction of travel and decided that it was implied. He posted it under his own name, Dell Fairbanks, with the picture of himself and Herman B on the porch swing. He sat back. He had the look of a man who has done the responsible thing and expects to be thanked for it by dinner." },
    { t: 'set', fx: { flag: { s6DellComment: true } } },
    { t: 'p', text: "“Dell,” Gabe said. “What kind of speech act do you think that is?”" },
    { t: 'p', text: "“A courtesy.”" },
    { t: 'p', text: "Teo had read it from the stove. He had read the post, too, a minute before, without turning his whole body. He reached down and shut off the burner. “I have a pan on,” he said, to nobody, in the voice of a man entering a thing in the record. He wiped his hands on the towel at his belt and went out the back door, not running yet." },
    { t: 'p', text: "Sully was already up off the bench. He went after Teo on the bad knee, with one hand on the doorframe to get himself down the two steps. He had not run on that knee in longer than his count. He ran." },
    { t: 'card', kind: 'location', text: "12:36 PM · Alpha Delta Tau, the study room" },
    { t: 'p', text: "Four houses up and across the street, a girl sat at the house computer with a blue Razr beside the keyboard and a canvas tote of second-grade worksheets against her ankle. Kelsey Arnett had one name blocked on that site. She could see Derek Lundgren’s post anyway, because three of her sisters were his friends." },
    { t: 'p', text: "She read a girl’s whole name, and the word beside it." },
    { t: 'p', text: "A comment came up under it while she was looking. ***Delete this and apologize. Kincaid just stormed out of here.*** Then another, from a Theta Mu, Brett Kiefer: ***lol is that a threat*** And a third, from a Kappa Rho, Meghan Doyle: ***It’s a weather report. Delete it.***" },
    { t: 'p', text: "Behind her somebody said, “Oh my God, he’s coming up the street,” and the room emptied toward the front windows. Chairs went back. A highlighter rolled off a table and nobody stopped for it." },
    { t: 'p', text: "Kelsey did not go to the window. She closed the browser. She took the worksheets out of the tote, squared them on her knee, and put them back in order, subtraction on top. She put the Razr in her coat pocket. Then she went out by the side door, the one that opened on the alley, toward a one o’clock placement in a classroom across town. She was the only person on the row who was not watching." },
    { t: 'set', fx: { flag: { s6KelseyGlimpse: true } } },
    { t: 'card', kind: 'location', text: "North Jordan Avenue" },
    { t: 'p', text: "He walked. He did not run. Running would have been a thing he had decided on, and he had not decided on anything." },
    { t: 'p', text: "It was a quarter to one, lunch letting out, and the row was out in it. The maples had let go of most of what they had, so that the leaves lay along the curb in drifts and went over under his shoes. There were backpacks on every walk. A Pi Theta was unlocking a bike from a porch rail. Two Sig Thetas were carrying a futon frame between them and arguing about which end was the front. A lawn crew had stopped a mower in front of the Beta Omicron house and the man on it was eating a sandwich." },
    { t: 'p', text: "He did not see any of it. He saw the sidewalk, in squares, coming at him one at a time. His hands were cold. He noticed that he had no jacket, the way he might have noticed it about another man." },
    { t: 'p', text: "The row saw him, though. It took him as far as the Kappa Rho hedge to understand why. Phones were out on the porches, and the heads came up off them as he passed, one porch and then the next, like a wave going around a ballpark. Something had told every house on the street which way to look, and had told it before he got there. He did not know yet what it was." },
    { t: 'p', text: "“That’s Kincaid,” a girl said, on a porch he did not look at. She did not say it to him." },
    { t: 'p', text: "He passed the Zeta house, dark, with its blinds drawn. He passed Alpha Delta Tau, and there were faces in every front window of it, close together, and he did not turn his head. The brick house was two lawns up. There were men on the porch. He could see the stripes on one of them from there. He was wearing the striped shirt again." },
    { t: 'p', text: "Behind him somebody was running badly. He heard it as a kind of drumming with a hitch in it. He heard his name, and then the name of his town." },
    { t: 'p', text: "They caught him at the curb in front of Alpha Nu Psi, one lawn short." },
    { t: 'p', text: "Teo came from behind. He did not tackle him and he did not grab an arm. He got both of his own arms around Wes’s chest, under the shoulders, and locked his hands at the breastbone, and set his feet. He was six inches shorter and he had been lifting stockpots in that kitchen for a year. Wes went forward a step and a half and took Teo with him, and then he did not go forward any more." },
    { t: 'p', text: "Sully got around in front. He was gray in the face and wet at the hairline, and he was standing mostly on the right leg. He put both palms up, at the height of Wes’s chest, without touching him. It was the first thing that came into his head, and he said it." },
    { t: 'p', text: "“Two hundred sixty-two days, Carmel.” He had to get a breath in the middle. “Don’t make this the one that ends in something.”" },
    { t: 'p', text: "On the Nu Psi porch, six feet away, two girls sat on the top step with their phones in their laps and their mouths a little open." },
    { t: 'choice', id: 's6e11c2_curb', style: 'dialogue', prompt: "Teo has you around the chest. The brick house is one lawn up. What do you say?", options: [
      { tag: 'Push back', text: "“He put her name on it. Let go of me, Teo.”",
        fx: { flag: { s6SnapSaid: 'name' }, log: "Mon Nov 1. A Theta Mu put her name beside that word. I got as far as the Nu Psi curb. Teo had my chest. I told him to let go." },
        blocks: [
          { t: 'p', text: "“He put her name on it,” Wes said. It came out level, and that surprised him. “Let go of me, Teo.”" },
          { t: 'p', text: "“No,” Teo said, into his shoulder blade." },
          { t: 'p', text: "“He put her *name* on it.”" },
          { t: 'p', text: "“I read it. I can read.” Teo’s hands did not move. “I’m not arguing with you about what he is. I’m holding you.”" },
          { t: 'p', text: "Sully kept his palms where they were. “He’s right, though,” he said, to Teo, past Wes’s ear. “About the guy.”" },
          { t: 'p', text: "“Brendan. You’re not helping.”" },
          { t: 'p', text: "“I’m saying he’s right *and* he’s not going. I can hold two things. I’m holding two things right now.” He looked at Wes. “You’re right, Carmel. You’re not going.”" }
        ] },
      { tag: 'Push back', text: "“One. He was told to his face. Two. He signed it. Three. Let go.”",
        fx: { flag: { s6SnapSaid: 'list' }, log: "Mon Nov 1. A Theta Mu put her name beside that word. I got as far as the Nu Psi curb. I tried to count it for Teo, and there was nothing behind the numbers." },
        blocks: [
          { t: 'p', text: "“One,” Wes said. “He was told to his face. Two. He signed it. Three. Let go.”" },
          { t: 'p', text: "He heard it as he said it. It had the numbers in it, and nothing else. On Friday there had been a kitchen behind each one, and a reason, and his hands at his sides. This was three words nailed onto the front of something that had no order in it at all. He pulled, and Teo’s heels slid an inch in the leaves and caught." },
          { t: 'p', text: "“That’s not a list,” Teo said, into his shoulder blade. “I’ve heard the list. That’s a guy counting.”" },
          { t: 'p', text: "Sully kept his palms where they were. “Do four,” he said. He was still getting his wind. “Go on. What’s four, Carmel? Four is you get up on that porch, and then what’s five? You got a five?”" },
          { t: 'p', text: "He did not have a five. He had not had a three." }
        ] },
      { tag: 'Walk away', text: "Say nothing.",
        fx: { flag: { s6SnapSaid: 'quiet' }, log: "Mon Nov 1. A Theta Mu put her name beside that word. I got as far as the Nu Psi curb. I didn't say anything. Sully sat down on the curb, and I stopped pulling." },
        blocks: [
          { t: 'p', text: "He did not say anything. He did not have a sentence. He leaned into Teo’s arms the way a man leans into a door he believes is only stuck, steadily, with his eyes on the porch." },
          { t: 'p', text: "“Okay,” Sully said. “Okay. So we’re not talking.” He kept his palms up for another few seconds. Then his left leg began to shake, visibly, at the knee, through his jeans. He looked down at it with some disgust." },
          { t: 'p', text: "“I gotta sit,” Sully said. “I’m sorry. I ran. I haven’t run in a year.” He turned around and lowered himself onto the curb, in the leaves, in front of the whole street, with the bad leg straight out into North Jordan and both hands around the kneecap. He did not look up. “Go ahead, if you’re going. You gotta step over me, though. I can’t move it.”" },
          { t: 'p', text: "Wes looked down at the red buzzed head. It was the first thing he had actually seen since the kitchen." },
          { t: 'p', text: "He stopped pulling." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6SnapStopped: true } } },
    { t: 'p', text: "Derek Lundgren stood on his own porch, forty yards off, with his phone in his hand. There were three brothers behind him, and none of them had come any farther forward than he had. He did not come down the steps. He did not call anything across the lawn. He was a big man in a striped shirt at half past noon on a Monday, looking at a thing he had typed, arriving." },
    { t: 'p', text: "Nobody said a word across the grass. Wes looked at him. It went on for some time. Between them lay the Nu Psi lawn, and a walk, and a strip of somebody’s pachysandra, and Wes’s shoes were on the public sidewalk and stayed on it." },
    { t: 'p', text: "On the top step of the Nu Psi porch one of the two girls lifted her phone, held it level with both hands, and took the picture. He heard the little manufactured shutter. He knew what was in it without seeing it: Teo’s arms, Sully’s palms, the curb." },
    { t: 'set', fx: { flag: { s6RestraintPhoto: true } } },
    { t: 'card', kind: 'time', text: "12:44 PM" },
    { t: 'p', text: "Teo’s back pocket began to buzz. Teo did not let go to get it." },
    { t: 'p', text: "“Sully. My phone.”" },
    { t: 'p', text: "Sully got it out of the pocket, with a look at the street that asked it not to remember this, and opened it, and held it against the side of Teo’s head. Wes could hear Gabe through Teo’s skull, small and flat, saying each thing twice." },
    { t: 'p', text: "“It’s down,” Teo said. “He took it down. The whole thing’s gone.” He listened. “Dell’s went with it. Gabe says there isn’t an apology. He says he refreshed. He says he refreshed twice.”" },
    { t: 'p', text: "On the brick porch the striped shirt turned around and went into the house. The three brothers went in after it. The door shut. It was not slammed. That was all of it. There was no apology in a door." },
    { t: 'p', text: "Teo put his mouth near Wes’s ear. He did not lower his voice much. He had never had a second voice for emergencies." },
    { t: 'p', text: "“I left a pan on,” Teo said. “It’s off, but it’s on the stove, and it’s got onions in it, and they’re sitting there in their own heat getting ideas. I would like to go home to it. So. You walk back with me or I carry you back. Those are both on the menu.”" },
    { t: 'p', text: "Wes did not answer him. He stood in the arms. The rest of it went out of him slowly, the way water goes out of a tub, from the hands first and then the shoulders and then the back of the neck. It took about a minute. It took it on a public sidewalk, at a quarter to one, in front of two sorority porches, and nobody on either porch looked at anything else." },
    { t: 'p', text: "When Teo felt it he unlocked his hands. He left one of them flat between Wes’s shoulder blades and turned him around with it, like a man turning a hand truck." },
    { t: 'if', cond: "f.s6SnapSaid === 'quiet'", then: [
      { t: 'p', text: "Wes put a hand down to Sully, on the curb. Sully looked at the hand, and took it, and came up off the street in two stages." }
    ], else: [
      { t: 'p', text: "Sully let his palms down. He bent over and held his knee with both hands, and stayed there for a breath, and straightened." }
    ] },
    { t: 'p', text: "They went back down North Jordan, the three of them, with Sully limping on the outside and Teo’s hand still in the middle of Wes’s back. The porches watched them go the other way. It was worse than coming up. Coming up, he had not been able to see anyone." },
    { t: 'p', text: "A Delta Eta Xi on her front steps said it to the girl beside her, and did not trouble to say it quietly. She sounded admiring, and she sounded appalled. “All those girls, and *that’s* the one he goes to jail for.”" },
    { t: 'p', text: "He heard it. He did not turn his head, and his face did not do anything, and his feet kept their time. There was nothing in him to answer it with." },
    { t: 'p', text: "“Keep walking,” Teo said." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'card', kind: 'location', text: "The Kappa Rho front walk" },
    { t: 'p', text: "Kasia was coming down the Kappa Rho walk with a black portfolio under her arm, the big one, the size of a card table. She was in a canvas jacket with ink on one cuff. The ring was in." },
    { t: 'p', text: "She stopped at the end of the walk and looked at the three of them. She looked at Teo’s hand. Then she lifted two fingers off the edge of the portfolio and pointed them at the square of sidewalk in front of her, the way she had pointed down a back hall on Saturday." },
    { t: 'p', text: "Teo took his hand away. He looked at Kasia for about as long as he would have looked at a delivery he had not ordered, and decided to sign for it. “Next tree,” he said to Wes, and he and Sully went on to it, and stood under it, and Sully sat down on a root." },
    { t: 'p', text: "“This is the not-done,” Kasia said. “You picked the time. You came down my street being escorted.”" },
    { t: 'p', text: "He stood where she had pointed. He was still cold, and his hands had started to shake a little, now that there was nothing for them to do." },
    { t: 'p', text: "“I’ve spent two months making sure nobody on this row has one thing to point at,” she said. She did not raise her voice. It was dry, and tired, and it had no heat in it at all. “One thing. A look. A door. I’ve stood in hallways. I’ve held a headband. And you just handed them a street. In daylight. With a narrator.”" },
    { t: 'p', text: "“What narrator?”" },
    { t: 'p', text: "“Ask your house. It typed it under its own name.” She shifted the portfolio up under her arm. “And she is not going to mind. I know her. That’s the part I mind, because somebody in this has to.”" },
    { t: 'p', text: "He had not let himself think that far. It was a quarter mile behind him and five hours ahead. Kasia watched it get to him, and did not help it along, and did not take it back." },
    { t: 'p', text: "“For the record,” she said, “I’d have let you get there. That’s why nobody asks me.”" },
    { t: 'choice', id: 's6e11m2_kasia', style: 'dialogue', prompt: "*“That’s why nobody asks me.”*", options: [
      { tag: 'Truth', text: "“That’s fair. All three.”",
        fx: { flag: { s6e11Kasia: 'fair' }, log: "Mon Nov 1, the Kappa Rho walk. Kasia named three things I handed the row. I said that was fair, all three." },
        blocks: [
          { t: 'p', text: "“That’s fair,” Wes said. “All three.”" },
          { t: 'p', text: "“I know it’s fair. I’ve had since you went by this hedge the other way to make it fair.” She looked at him a second longer. “You counted them, though. That’s something. An hour ago you couldn’t have counted to one.”" }
        ] },
      { tag: 'Truth', text: "“I know what I handed them.”",
        fx: { flag: { s6e11Kasia: 'street' }, log: "Mon Nov 1, the Kappa Rho walk. Kasia named three things I handed the row. I said I know what I handed them." },
        blocks: [
          { t: 'p', text: "“I know what I handed them,” Wes said." },
          { t: 'p', text: "“Do you.” It was not quite a question. She looked up the row, at the porches, without moving her head. “You know it now. You’ll know it better by dinner. There’s a girl up there with a phone who knows it best.”" }
        ] }
    ] },
    { t: 'if', cond: "f.s6KasiaOnce === 'thanks'", then: [
      { t: 'p', text: "He opened his mouth. She saw what was coming, from Saturday night, on a stair." },
      { t: 'p', text: "“Don’t thank me this time,” Kasia said." }
    ], else: [
      { t: 'p', text: "He opened his mouth." },
      { t: 'p', text: "“Don’t say anything nice,” Kasia said. “I couldn’t use it.”" }
    ] },
    { t: 'p', text: "He shut it." },
    { t: 'p', text: "“Now we’re done. For today.”" },
    { t: 'p', text: "She went up the row with the portfolio, toward campus, at her own pace. She passed the Alpha Nu Psi porch, where the two girls were bent over one phone. She did not look at it. She would not have given it that." },
    { t: 'set', fx: { flag: { s6KasiaNotDone: true } } },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'if', cond: "(s['wes.temper'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.temper': 1 } } } ] },
    { t: 'p', text: "Teo and Sully got up from the tree when he came. Nobody said anything the rest of the way. They went in by the Lambda back door, the way he had gone out. The kitchen was empty. The burner was cold and the onions sat in the pan. The chair was still on its side on the linoleum, and all three of them walked around it." }
  ],
  next: 'talked_down'
});
