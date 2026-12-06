// S3E04 chapter_room — TIER-1 set piece. Group C. S3 caps: romance 30, others 20.
// e4c1_room ★: room25 ('plain' canon expectation | 'counsel' | 'watch'); tack.bond +1 on watch, clamp 16. Three written answers,
//   three written silences from Columbus. WATCH pays a stinger in porch_both (Purvis keeps Colin on the base unit; see the end here).
// e4c2_look: roomLook ('brick'|'table'); brick.interest +1 on brick, clamp 20. Fixed: colin2007Disclosed; lambda.standing +1, clamp 20 (8 -> 9).
// Q9 question and the insurer's one line are verbatim. Colin's 2007 facts are SERIES_CANON §5 #39 and no others; Strickland is not named
// aloud; Reid is not in it. No hearing, no oath, no lawyer, no Indiana law, no "Athletic Board"; nothing decided; nothing sealed
// (no JRD, June or the note). Purvis says "abeyance" once. "Since I was seventeen" names no event. The room is only a room.
// Colin STANDS to disclose and Brick sits (porch_both: "I sat. He stood. I want that right.").
PART('chapter_room', {
  title: "In the Room",
  location: "The Lambda Nu house · the chapter room",
  time: 'Mon Jan 25, 2010 · 10:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Brick was in the front hall when Wes came in, standing by the radiator with the gray cordless on it, in a collared shirt that had been ironed by somebody who did not iron. He had his Carhartt over his arm. He looked like a man waiting for a bus that had been described to him. He nodded once. Wes nodded back. Neither of them said anything, and Wes went past him down the hall to the door at the end of it, which was open." },
    { t: 'p', text: "He had never been in the chapter room with the lights on." },
    { t: 'p', text: "It was a room. That was the first thing, and it surprised him more than it should have. A long oak table, scarred along one edge where forty years of forearms had leaned on it, and chairs down both sides and one at each end. He counted them because he counted things. Thirty-one. Thirty were pushed in square. One at the far end stood out from the table the width of a man, angled, as if somebody had got up from it and not come back. *There’s one they didn’t put away.* Sully had counted it on the sixteenth, from the inside, and told him on the porch. Nobody had put it away since." },
    { t: 'p', text: "By day the windows were only windows. Two tall sashes painted shut, the side lot, a downspout, a strip of white sky. A radiator under them knocked and hissed. There was a coffee urn on a card table by the door with a sleeve of foam cups and a sign in Drew’s hand: *DONATIONS WELCOME. THIS MEANS YOU.*" },
    { t: 'p', text: "Colin was at the side of the table, not the head. He had a legal pad squared in front of him and a pen behind his ear and his reading glasses up in his hair, and he was in the tweed, with a tie, which Wes had not seen before and which made him look like his own faculty photograph." },
    { t: 'p', text: "At the head of the table was Todd Fehr." },
    { t: 'p', text: "He was twenty-four. He was in a navy suit that had been bought for this job, recently, with the creases still standing in the sleeves, and a tie with small shields on it. In front of him was a white binder three inches thick with colored tabs, and beside the binder a car key on an orange rental tag, and beside that a gray conference telephone, three-cornered and flat, like something that had washed up. Three gray legs came off it on cords, each with a little microphone at the end, and he had laid them out across the oak in a careful Y, one pointed at each of them." },
    { t: 'p', text: "He stood up and came round the table and shook hands. He did it like a man who had been taught how last summer, in a hotel ballroom, by somebody with a whistle: web to web, two pumps, eye contact, release." },
    { t: 'p', text: "“Todd’s fine,” he said." },
    { t: 'p', text: "“Mr. Fehr.”" },
    { t: 'p', text: "Fehr took it with a small nod, as if he had been warned about the sir-and-ma’am ones and was relieved to find the warning accurate. He went back to the head of the table. Wes took the chair across from Colin and hung his coat on the back of it. The form was folded once in the inside left pocket, against the laminated card. He felt the coat settle against the chair, and the paper in it." },
    { t: 'if', cond: "f.shirt25 === 'blue'", then: [
      { t: 'p', text: "Under it he had on the blue shirt his mother had sent in August. It still had the creases from the box ironed only mostly out, and the collar was a half size hopeful. It looked like a man who had a mother. That had been the point." }
    ], else: [
      { t: 'p', text: "Under it he had on the white shirt, ironed on a towel on his desk at seven with a borrowed iron. It looked like a man with nothing to hide, which was not the same as a man with nothing, and that would have to do." }
    ] },
    { t: 'p', text: "Fehr pressed a button. The telephone made the sound of a telephone being somewhere else: a dial tone, a ring, a click, a woman’s voice saying a name and *please hold,* and then a hold that went on long enough for the radiator to finish what it was saying." },
    { t: 'p', text: "Then: “Mr. Kincaid.”" },
    { t: 'p', text: "He had not heard the voice before. He had heard it described. Colin had read three sentences of it off the back of his own hand in the snow, and had said that it called him *Mr. Kincaid* the way a doctor says *the patient,* and that it was the only way it knew to be kind. It was a level voice. It was not unkind. It was the voice of a man reading from a file he had already read, more than once, and did not need to look at." },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“This is Dale Purvis, in Columbus. Mr. Fehr is with you. Mr. Ambrose is with you. I have on the line with me a colleague from the chapter’s carrier. She’ll be listening.”" },
    { t: 'p', text: "Nobody said anything to the colleague from the chapter’s carrier. There was nothing in the speaker where she was, not breathing, not a chair." },
    { t: 'p', text: "“I have in front of me the member’s letter of January fifth,” Purvis said. “It was signed for in this office on the seventh. You’ve had no reply, because this office doesn’t reply until it rules, and it hasn’t ruled. The chapter has carried you in abeyance in the meantime, and I’m told it’s done so with some grace.” A page turned, in Ohio. “This isn’t a hearing. Nobody’s under oath. I’m told you have twelve minutes and I intend to use nine.”" },
    { t: 'p', text: "Wes looked at his watch, because the man had given him a number. It was ten thirty-one. The second hand was going round, steady, on its own worn hole." },
    { t: 'p', text: "“State your name for me, please.”" },
    { t: 'p', text: "“Wesley James Kincaid.”" },
    { t: 'p', text: "“You’re a member of the chapter’s fall 2009 new member class.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“The letter of January fifth, signed *Wesley J. Kincaid.* Do you confirm that it’s yours?”" },
    { t: 'p', text: "“Every word.”" },
    { t: 'p', text: "“Including the last clause?”" },
    { t: 'p', text: "“Especially that one.”" },
    { t: 'p', text: "*If your rules require a different answer, tell me, and I will give you my pin back myself.* He had written it at his mother’s kitchen table on a legal pad. He had no pin. Nobody in the room said so. Fehr wrote something in the binder, small. Colin did not write anything." },
    { t: 'p', text: "“Thank you,” Purvis said. “I have one question. It’s the only one I’m here to ask, and I’ll ask it the way it’s written.” The page again. “Is there anything in the matter you’ve described that presents a current risk to your chapter’s members or guests?”" },
    { t: 'p', text: "The radiator had stopped. In the side lot somebody’s car door shut. The three gray legs lay on the oak, each with its small black grille, pointed at him." },
    { t: 'p', text: "He knew the answer. He had known it for a long time. The question was only which way to hand it across a table to a man he could not see." },
    { t: 'choice', id: 'e4c1_room', style: 'dialogue', prompt: "*One question, asked the way it is written.*", options: [
      { tag: 'Plain', text: "“No, sir. And I’m the one who watches for it. I’d know first.”",
        fx: { flag: { room25: 'plain' }, log: "Twelve minutes. One question." },
        blocks: [
          { t: 'p', text: "“No, sir. And I’m the one who watches for it. I’d know first.”" },
          { t: 'p', text: "A pause on the line, not long." },
          { t: 'p', text: "“That’s a confident answer,” Purvis said." },
          { t: 'p', text: "“It’s a job, sir. I’ve had it since I was seventeen.”" },
          { t: 'p', text: "He had not decided to say the last part. It had been in the answer the whole time, the way the second half of a throw is in the first, and it came out with it. Colin’s pen, which had been resting on the pad, lifted a quarter inch and stayed there." },
          { t: 'p', text: "Purvis did not say anything to it. Somewhere in Ohio a pen went across paper: a short stroke, a longer one, a dot. Wes could hear it plainly through the little grille nearest him, the sound of a man writing down exactly what he had been told and not one word more. Then the pen stopped, and Columbus was quiet, and the quiet was the sound of a file being shut on something it meant to keep." }
        ] },
      { tag: 'Guarded', text: "“I’d refer you to my letter of January fifth, sir. It says all I’m able to say.”",
        fx: { flag: { room25: 'counsel' }, log: "Twelve minutes. One question." },
        blocks: [
          { t: 'p', text: "“I’d refer you to my letter of January fifth, sir. It says all I’m able to say.”" },
          { t: 'p', text: "“It does,” Purvis said. “I’ve read it four times. I was hoping for a fifth sentence.”" },
          { t: 'p', text: "“Most people need one.”" },
          { t: 'p', text: "He had written a fifth, once, on a yellow pad at the kitchen table in Carmel. It had begun *Because.* He had drawn one line through it, straight, and then a second, and then written the four again clean on a new sheet, and his mother had moved a comma, and that was the letter. The fifth sentence was in a drawer in a hall table an hour north. It was going to stay there." },
          { t: 'p', text: "Purvis let that sit. He let it sit long enough that Fehr looked at the telephone to see whether it was still on. The red light was on. The line had the faint wash a long-distance line has, like a shell held up to the ear, and nobody in Columbus put a word into it. It was not an angry silence. It was the silence of a man who had asked for more, been told there was no more, and found, on examination, that he believed it." },
          { t: 'p', text: "“All right,” Purvis said at last." }
        ] },
      { tag: 'Trust', text: "Tell them about the watch check, in two sentences.",
        fx: { flag: { room25: 'watch' }, log: "Twelve minutes. One question." },
        blocks: [
          { t: 'p', text: "“There’s a man in this house who asks me ‘Watch check,’ sir, most days. I say ‘On.’ If I ever can’t say it, he’ll know before you do, and so will I.”" },
          { t: 'p', text: "Colin looked up from the pad." },
          { t: 'p', text: "Columbus did not say anything." },
          { t: 'p', text: "Wes counted it, because he counted things, and because it was the only thing in the room there was to do. One. The radiator ticked as it cooled. Two. Fehr’s pen, which had been moving, was not moving. Three. On his own left wrist the second hand went past the twelve, steady, on its own worn hole. Four." },
          { t: 'p', text: "“…Thank you,” Purvis said." },
          { t: 'p', text: "He said it differently from the way he had said it after the name. Wes could not have said how. It was the same two words. It was a man in an office in Ohio saying them to somebody he had not expected to have to say them to." },
          { t: 'if', cond: "(s['tack.bond'] || 0) < 16", then: [
            { t: 'set', fx: { stat: { 'tack.bond': 1 } } }
          ] }
        ] }
    ] },
    { t: 'p', text: "The woman from the carrier did not speak. A keyboard did: a quick run of keys, a pause, two more, the clean tap of a period. Then nothing." },
    { t: 'p', text: "Wes looked at his watch. It was ten forty. Purvis had said nine, and it had been nine." },
    { t: 'p', text: "Fehr turned a tab in the binder and read from the page under it, in a voice he had been given along with the binder. “Mr. Kincaid may step out.”" },
    { t: 'p', text: "Wes put a hand on the back of his chair." },
    { t: 'p', text: "Colin did not look up from the legal pad. “He was on the rail when I heard what comes next,” he said. “He can be in a chair when you do.”" },
    { t: 'p', text: "Fehr looked at the telephone, because it outranked him." },
    { t: 'p', text: "“What comes next?” Purvis said." },
    { t: 'p', text: "Colin took his glasses down out of his hair and put them on, and stood, and went to the door, and opened it." },
    { t: 'p', text: "Brick came in from the hall in his collared shirt. He had been standing out there since ten. He did not look at the telephone or at Fehr or at Wes. He came down the side of the table and pulled out the chair beside Colin’s, and sat in it, and put both his hands flat on the oak in front of him, the way you would put them on the hood of a car if somebody asked you to." },
    { t: 'p', text: "Colin did not sit. He stood behind his own chair with one hand on the back of it." },
    { t: 'p', text: "“Mr. Purvis, this is Colin Ambrose. I’m going to tell you something that happened in this house. It’s the chapter’s to say, so the chapter is saying it. I’ll go in order. I won’t characterize it. I’ll answer what you ask when I’ve finished.”" },
    { t: 'p', text: "“Go ahead.”" },
    { t: 'p', text: "“In the fall of 2007, at about two o’clock in the morning, a pledge of this chapter stopped breathing in the basement of this house.”" },
    { t: 'p', text: "He said it the way he read the minutes, which was the way he read everything aloud, with a full stop where the full stop was. Fehr’s pen stopped. The keyboard in the telephone did not start." },
    { t: 'p', text: "“A brother put him in a truck and drove him to Bloomington Hospital, and told the nurse at the window that the boy had been drinking alone.” A breath. “He had not been drinking alone. He recovered. He lives in Fort Wayne.”" },
    { t: 'p', text: "“The brother is in this room. He is the chapter’s new member educator.”" },
    { t: 'choice', id: 'e4c2_look', style: 'action', prompt: "*Colin is still talking. Somebody has to be looked at.*", options: [
      { tag: 'Loyal', text: "Look at Brick.",
        fx: { flag: { roomLook: 'brick' } },
        blocks: [
          { t: 'p', text: "Wes looked at Brick." },
          { t: 'p', text: "His hands were still flat on the oak. They had not moved, and they had gone pale at the ends from not moving, the nails white where they pressed. He was looking at a place on the table a foot in front of them where there was nothing but grain. He had told this on a porch in the dusk with a dog on his boot. He was hearing it now in daylight, in another man’s voice, in the order Colin had chosen, which was not the order he would have chosen, and he was letting it be Colin’s." },
          { t: 'p', text: "Once, he looked up. He looked across the table at Wes for about as long as it takes to read a jersey number, and Wes did not look away from it. It cost him. Wes watched it cost him, the way you watch a catcher come up out of the crouch in the ninth: everything that had gone into the first eight was in the getting up. Then Brick put his eyes back on the grain." },
          { t: 'if', cond: "(s['brick.interest'] || 0) < 20", then: [
            { t: 'set', fx: { stat: { 'brick.interest': 1 } } }
          ] }
        ] },
      { tag: 'Steady', text: "Look at the speakerphone.",
        fx: { flag: { roomLook: 'table' } },
        blocks: [
          { t: 'p', text: "Wes looked at the telephone." },
          { t: 'p', text: "It lay in the middle of the oak with its three legs out, gray, plastic, the size of a dinner plate, the most expensive-looking thing in a house that owned nothing expensive. The little red light on it was steady. Through the grille nearest him came the faint wash of the open line, and in the wash, if he held still, something that might have been a man breathing in an office in Ohio with a file open in front of him and a pen he had put down." },
          { t: 'p', text: "He kept his eyes on it. It seemed to him the decent place to put them. Brick had had enough people look at him for one life, and the thing on the table was the thing that was listening." }
        ] }
    ] },
    { t: 'p', text: "Colin went on. He did not hurry, and he did not slow down for the hard part, because to him there was no hard part; there was the next sentence." },
    { t: 'p', text: "“From this past August until the eighth of November, a member of another chapter on this campus used what he knew of that night to obtain from our new member educator this chapter’s arrears, its roster, and the letter your office sent us.” He took his hand off the chair back. “I have the name, and I have the telephone it was done on. I’ll give you both in writing when you ask in writing.”" },
    { t: 'p', text: "He did not say the name. He did not look toward Jordan Avenue, where across the street a portico stood with its Christmas lights taken down. He had not said it on the porch two weeks ago either, and he had not needed to then; everybody who had it had it. Wes had it. Brick had had it for two years. The telephone did not, and would get it on paper, when it asked for it on paper, and not one minute before." },
    { t: 'p', text: "Colin sat down." },
    { t: 'p', text: "The line was quiet for a time." },
    { t: 'p', text: "“Another organization,” Purvis said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“…Hm.”" },
    { t: 'p', text: "That was all. Purvis said nothing more about it, and nobody in the room offered him more, and the word sat in the middle of the oak beside the telephone like a coin somebody had set down and not picked up." },
    { t: 'p', text: "Then there was a voice that was not his." },
    { t: 'p', text: "“Thank you. We don’t usually get told.”" },
    { t: 'p', text: "It was the woman from the carrier. It was the first thing she had said, and it was the only thing she said. Her voice was younger than Wes had made it in his head, and plainer, and it had something in it that was not in any binder. She sounded like a person who had sat at a keyboard for some years reading about basements after the fact, from the claim forms, from the people who called because they had to. She did not say anything else. The keyboard did not start again." },
    { t: 'p', text: "Brick took his hands off the table and put them in his lap." },
    { t: 'p', text: "Fehr closed the binder. He did it carefully, both covers at once, so the rings would not catch." },
    { t: 'p', text: "“That’s what I have,” he said. “Nothing’s decided today. Nothing was going to be.” He looked at Colin, and at Brick, and last at Wes, and for a second he was not reading from anything. “You’ll hear from Columbus. I don’t know when. I’d tell you if I knew. I’m twenty-four.”" },
    { t: 'p', text: "Nobody laughed. Colin nodded, as at a fair footnote." },
    { t: 'p', text: "“Mr. Ambrose,” Purvis said, “stay on a moment, if you would. The others are free to go. Thank you, gentlemen.”" },
    { t: 'p', text: "Fehr stood and began to pack. He unplugged the three gray legs from the base one at a time, and wound each cord round its own microphone, and laid them in a black case lined with gray foam that had been cut to their exact shapes, so that each one went down into its own place and nowhere else. The base stayed on the oak with its red light lit, and Colin sat down in front of it and took his pen from behind his ear." },
    { t: 'p', text: "Wes took his coat off the back of the chair and put it on. The paper in the inside pocket settled against his ribs. Brick got up beside him. At the door Wes looked back once: the long table, the thirty chairs pushed in square, the thirty-first still out at the far end where it had been all along, and Colin at the side with his head bent, writing on the back of his own left hand." },
    { t: 'set', fx: { flag: { colin2007Disclosed: true } } },
    { t: 'if', cond: "(s['lambda.standing'] || 0) < 20", then: [
      { t: 'set', fx: { stat: { 'lambda.standing': 1 } } }
    ] }
  ],
  next: 'porch_both'
});
