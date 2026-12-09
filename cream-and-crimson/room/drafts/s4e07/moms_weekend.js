// S4E07 moms_weekend — "Good With Them" — TIER-1 (Group B: Kelsey). Sat Apr 10, 2010, 12:20 – 4:40 PM.
// Briscoe 4N-12 (Isaiah leaves until Sunday afternoon; Colin's binder on the desk, unmarked); m8 s4e7m8_wear GRAY / BLUE (he
// dresses himself). A-D-Tau's own Moms' Weekend (generic house event): lawn, card tables, banner, lemonade, a slideshow on a sheet.
// He is GOOD with them, in specifics: Mamaw Jean (the elbow as a rail; the collar; the long way round; the chair with arms; two
// straws; "Somebody raised him."); Pam (foil plate WES — SATURDAY — YOU'RE THIN; he FINISHES it; her hand on the back of his
// neck, one second; never explained); the yellow dress on its hanger; Lindsay (the chairs; the PT envelopes, still unopened (editor: results left open for the user's E8 Lindsay material); "Don't tell her.").
// Kelsey goes quiet for four seconds. c6 s4e7c6_love (USER BEAT: he says "I love you" Saturday on EVERY road and means it):
// ALOUD at the table / EAR at the Sample Gates while Pam aims the camera / CURB at 4:35. Her answer on every road is new:
// "I *know.* I was there Friday." / "I love you too. Okay. Don't make me cry in front of my mother, she'll think it's a
// *proposal.*" Mamaw Jean gets it on every road and says nothing; two pats on the cheek. Kf +1 (clamped at 25). The plan at the
// curb: seven, the square, "Be *exactly.*" / "Exactly."; "You're by me, Wesley. I did the cards." NEVER here: Caroline's name;
// the lie; any Arnett doubting him; a line that winks at seven o'clock. Kelsey's interior is never written.
PART('moms_weekend', {
  title: "Good With Them",
  location: "Briscoe 4N-12 · Alpha Delta Tau, Third Street · the Sample Gates",
  time: 'Sat Apr 10, 2010 · 12:20 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Isaiah had his bag on his shoulder and his hand on the door when Wes came in, and he stopped there and looked at the shirt on the hanger on the closet door. It was the white one. It had been ironed on Friday, both sides, before the bus." },
    { t: 'p', text: "“You ironed Friday,” Isaiah said." },
    { t: 'p', text: "“I ironed Friday.”" },
    { t: 'p', text: "“Then you’re on time for the first time in your life.” He hitched the bag. He was going home to Warren Township for the night, and church in the morning with his father watching him from the deacons’ row. “Back tomorrow. Afternoon. Don’t let the grandmother find anything.”" },
    { t: 'p', text: "“She does collars now.”" },
    { t: 'p', text: "“Then God help your collar.” And he was gone down the hall, six foot five of him, ducking the exit sign out of habit." },
    { t: 'p', text: "The room was very quiet without him. Isaiah’s bed was made square, as it was always made. On the desk Colin’s binder sat where it had sat since Thursday, *RISK MANAGEMENT PLAN — DRAFT* on the spine, without a mark in it. Wes showered off the lake and the bus. He put on the white shirt and the gray trousers and stood in front of the mirror on the back of the door with his collar up." },
    { t: 'p', text: "*saturday u can dress urself,* she had written. He had two ties to do it with." },
    { t: 'choice', id: 's4e7m8_wear', style: 'action', prompt: "Two ties on the closet door.", options: [
      { tag: 'His father’s', text: "The gray one. His father’s Easter tie.",
        fx: { flag: { s4e7Wear: 'gray' }, log: "Sat Apr 10. Wore my father's gray tie to the Tau house." },
        blocks: [
          { t: 'p', text: "He took the gray one. It was his father’s, silk gone a little soft, and it had been to Franklin in a pew six days ago and to Tallent on Wednesday. He tied it himself, a four-in-hand, in about eleven seconds, and it was fine. It was a knot. Nobody would have said anything about it." }
        ] },
      { tag: 'Hers', text: "The sky-blue one, from last night. His own knot this time.",
        fx: { flag: { s4e7Wear: 'blue' }, log: "Sat Apr 10. Wore the sky-blue tie again, tied it myself." },
        blocks: [
          { t: 'p', text: "He took the blue one. He had brought it home from the lake rolled up in his jacket pocket so that it would not crease, and it had creased anyway, twice, in the two places where her knot had been. He tied it himself, a four-in-hand, in about eleven seconds. It was fine. It was a knot. It sat a little to the right of where hers had sat, and he knew it, and left it." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "ALPHA DELTA TAU · THIRD STREET · 1:00 PM" },
    { t: 'p', text: "The house had been at it since nine. There was a banner across the porch rail in sky blue and yellow, *WELCOME TAU MOMS!!*, with a sunflower painted at each end that somebody had cried on. There were card tables all over the front lawn with paper cloths clipped to them, and two glass dispensers of lemonade, and through the open front door he could see the dining room dark, where forty mothers were being shown their daughters on a bedsheet. It was warm and dry and bright. The dogwood by the walk had come out overnight." },
    { t: 'p', text: "Kelsey was on the porch steps in a white sundress and her hair still wet from the shower, bouncing on her toes. She saw him across the lawn and pointed, the whole arm." },
    { t: 'if', cond: "f.s4e7Wear==='blue'", then: [
      { t: 'p', text: "Then she saw the tie. She came down the steps and across the grass and stopped a foot away from it with her hands behind her back, as if it might be wet paint." },
      { t: 'p', text: "“That’s *my* tie,” she said. “That is *not* my knot.”" },
      { t: 'p', text: "“You said I could dress myself.”" },
      { t: 'p', text: "“I did say that.” She studied it. “It’s a six. It’s a very *sincere* six. Mine was a nine.” She did not fix it. She kissed him beside it, quick, on the jaw. “You wore it *twice.* Bud. I’m going to tell Tori and she’s going to have to lie down.”" }
    ], else: [
      { t: 'p', text: "Then she was down the steps and across the grass, and she took the gray tie between two fingers, below the knot, and looked at it." },
      { t: 'p', text: "“The church one,” she said. “Good. Mamaw *knows* that one. That one’s got a *record.*” She let it go and kissed him beside it, quick, on the jaw. “You dressed yourself. Look at you. Nothing’s even on backward.”" }
    ] },
    { t: 'p', text: "A car was pulling in at the curb behind him, and she went up on her toes to see over his shoulder, and her whole face opened." },
    { t: 'p', text: "“*Mom!*”" },
    { t: 'p', text: "It was Pam’s car, with Pam at the wheel in the Colts-blue cardigan, sitting very upright, parking it the way she ran a school office: one try, no discussion. Lindsay unfolded from the back seat with a quilted carrier in her arms. And on the passenger side the door opened a few inches and stayed there, and a small hand in a thin gold ring took hold of the top of it." },
    { t: 'p', text: "He was there before the door was all the way open. He did not think about it. He put his arm where it would be wanted, bent, a little out from his side." },
    { t: 'p', text: "Mamaw Jean looked up at him from the seat. She was about eighty and about ninety pounds, in a lavender suit with a pin on it, and she took hold of his elbow the way she would have taken a stair rail, without comment, and came up out of the car on it." },
    { t: 'p', text: "She did not say hello. Her other hand came up, and one dry finger went inside his collar at the back of his neck and ran the whole way round it to the front, slowly, like a woman checking the seal on a jar." },
    { t: 'p', text: "He held still." },
    { t: 'p', text: "“Mm,” Mamaw Jean said. The finger came out. It had passed." },
    { t: 'if', cond: "f.s4e7Wear==='blue'", then: [
      { t: 'p', text: "She looked at the tie. She looked at the banner on the porch, and back. “That’s the house’s blue,” she said. “Somebody picked that out for you.” It was not a question, and she did not seem to think it was a bad thing for a boy to have had done." }
    ], else: [
      { t: 'p', text: "She looked at the tie. “That’s the Easter one,” she said. “It’s been to church. It knows how to act.”" }
    ] },
    { t: 'p', text: "There was a step up from the curb to the walk, and a second one, of old limestone, where the walk met the lawn. He had seen her look at steps in Franklin. He took her the long way instead, along the sidewalk to where the driveway came down level, and up the drive, and across the grass at her pace, which was the pace of somebody carrying a full cup; and nobody said why they were going that way. Kelsey walked on the other side of her, telling her about the napkins." },
    { t: 'p', text: "The card tables had folding chairs. He looked at them, and at Mamaw Jean, and went up onto the porch and came back down with one of the wicker ones, the kind with arms, and set it at the end of the Arnetts’ table in the shade with its back to the sun. She lowered herself into it by both arms. She did not say thank you. She patted the arm of the chair once, which was more." },
    { t: 'p', text: "He got her a lemonade. He put two straws in it." },
    { t: 'p', text: "She looked at the two straws for some time. She had told that story at a Super Bowl party, about her grandson Cody and a cup of tea, and it had evidently not occurred to her that anyone was taking it down." },
    { t: 'p', text: "“Well,” Mamaw Jean said, to nobody, to the lawn, to the dogwood. “Somebody raised him.”" },
    { t: 'p', text: "“*Mamaw,*” Kelsey said, delighted. “He’s *right* here.”" },
    { t: 'p', text: "“I know where he is.” She drank through both straws." },
    { t: 'p', text: "Pam had the carrier open on the table by then and a pie out of it, sugar cream, with the nutmeg on top in a pattern; she had sworn she was not bringing one. She had also brought a paper plate under foil with words across the foil in black marker, in capitals, in the hand that labeled the lost-and-found at an elementary school: *WES — SATURDAY — YOU’RE THIN.*" },
    { t: 'p', text: "She put it in front of him and stood there." },
    { t: 'p', text: "“Did you eat breakfast?”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“What.”" },
    { t: 'p', text: "“A muffin. Some of Kelsey’s.”" },
    { t: 'p', text: "“Some of Kelsey’s,” Pam said, “is not a food group.” She took the foil off for him. There was cold fried chicken under it, two pieces, and a deviled egg, and a square of cornbread, and green beans that had been cooked with something that had once been a pig. “Eat that. I’m going to stand here, so don’t think I’m not.”" },
    { t: 'p', text: "He ate it standing up, on the lawn, with the plate in his hand." },
    { t: 'p', text: "He ate all of it. He ate the chicken to the bone and the egg in two bites and the cornbread, and he ran the last of the beans round the plate with his fork, and then there was nothing on the plate but a grease mark shaped like Ohio. It tasted like food. He was hungry, and then he was full." },
    { t: 'p', text: "Pam watched him do it. She had watched him at Easter, too, with a plate of ham he had got halfway down; she had said *Mm* then, and nothing else. She did not say anything now. She took the empty plate out of his hand and folded it in half over the bones. She picked up the pie carrier by its strap; and as she went by behind him with it, her hand came down on the back of his neck, small and dry and warm, and rested there for exactly one second, and was gone." },
    { t: 'p', text: "Lindsay, across the table, in jeans, with her sunglasses pushed up in her hair, had seen that. She looked at her mother’s back. She looked at him. She took a deviled egg off the tray and ate it whole and said nothing." },
    { t: 'p', text: "“The *dress,*” Kelsey said. “Mamaw. Wait. Don’t anybody move.”" },
    { t: 'p', text: "She ran. She was back in under a minute with it on its hanger, the yellow coming across the lawn ahead of her like a flag. She held it up against herself, under her chin, with the skirt spread on the grass. “I wanted you to see it *on,* but Tori says no changing on the lawn. Imagine me in it. Imagine me *taller.*”" },
    { t: 'p', text: "Mamaw Jean put on her glasses. She took hold of the side seam between her finger and thumb and turned it to the light." },
    { t: 'p', text: "“You used the good thread,” she said to her daughter. She sounded faintly surprised." },
    { t: 'p', text: "“I used the good thread, Mother.” Pam’s chin was not steady. She had a hand flat on the bodice, on her own stitching, the two inches she had taken out of each side on a kitchen chair, and her eyes had filled all the way to the edge. “Oh, look at it. I forgot how it hangs.”" },
    { t: 'p', text: "“It’s *my* dress,” Lindsay said." },
    { t: 'p', text: "“It was *a* dress,” Pam said, not looking round. “Now it’s *the* dress.”" },
    { t: 'p', text: "“I wore it *first.* I’m in it in a *frame,* in your *hallway.*”" },
    { t: 'p', text: "“And you looked very nice, Lindsay.” She wiped under one eye with a knuckle. “Kelsey Mae, get it up off that grass.”" },
    { t: 'p', text: "The afternoon went on like that. He refilled the lemonade. He was introduced to Bree’s mother, who had Bree’s exact mouth and said, “You’re the one who initials,” as if a file had been closed. He cut the pie, because Pam handed him the knife and Mamaw Jean gave him the smallest piece so that he would have to ask for another, and he asked. In the dining room the bedsheet showed Kelsey in a white dress in March coming out of the front door fourth in line, and the Arnett table went in to see it and stood at the back, and Pam took hold of his sleeve when the picture came up and did not seem to know she had." },
    { t: 'p', text: "At three the tables began to come down. Lindsay got up and looked at the stack of folding chairs by the porch and then at him." },
    { t: 'p', text: "“Basement,” she said. “Two each. I’m not asking my sister, she’ll narrate.”" },
    { t: 'p', text: "They went round by the side door and down, two chairs apiece, into the cool and the smell of old paint and paddles. The stairs were narrow. She was ahead of him. Halfway down she stopped on a step, not turning round, with a chair hooked over each forearm." },
    { t: 'p', text: "“The PT letters,” Lindsay said, to the stairwell. “The three. They’ve been on my fridge under the Indiana magnet since March.” The chairs shifted on her arms. “I haven’t opened them.”" },
    { t: 'p', text: "“Lindsay—”" },
    { t: 'p', text: "“Don’t. I know what it is.” She went down two more steps and stopped again. “Everybody thinks I opened them. I told the dog I didn’t. The dog was very supportive.” Then, in a different voice, flatter and younger: “Don’t tell her. I mean it. Mom’ll stand over me with a butter knife and Kelsey’ll make a *sign.* I want one more month of being the one who’s still here.”" },
    { t: 'p', text: "He stood on the stair above her with two folding chairs and thought of Kelsey at one o’clock that morning, half asleep: *she’s being so weird. She cleaned the dog.*" },
    { t: 'p', text: "“I won’t tell her,” he said." },
    { t: 'p', text: "“I know you won’t. That’s why you’re the one on the stairs.” She went on down, and racked her chairs against the wall with a clang, and took his from him and racked those. She did not say anything else about it, then or on the way up; and at the top, in the sun, she put her sunglasses down over her eyes and was a senior again." },
    { t: 'p', text: "Kelsey was at the Arnett table, the only one still standing, with a stack of paper plates in her hands that she had stopped stacking. She had watched him come up out of the side door behind her sister. He had felt her watching, on and off, all afternoon, like sun on one side of his face." },
    { t: 'p', text: "She did not say anything. She did not announce it, or score it, or thank anything. She stood there with the plates and looked at him across the trampled grass, and for about four seconds, which for Kelsey Arnett was a geological age, she was entirely quiet." },
    { t: 'p', text: "He had seen her do that once before, in a living room in Franklin in February, with a game on." },
    { t: 'p', text: "It had been in him since he woke up. It had been in him since the edge of a dance floor, complete, the whole sentence, not the short one they said at red lights. It had been true since February, and he had said it on porches and on the phone. He had not said it with her family standing in it. He was going to say it today. The only question was where." },
    { t: 'choice', id: 's4e7c6_love', style: 'dialogue', prompt: "The whole sentence. Where does he say it?", options: [
      { tag: 'At her ear', text: "At the Sample Gates, at her ear, while her mother aims the camera: “I love you.”",
        fx: { flag: { s4e7Love: 'ear', saidLoveSat: true }, log: "Sat Apr 10, the Sample Gates. Told Kelsey I love her, at her ear, while her mother took the picture." },
        blocks: [
          { t: 'p', text: "Not across a lawn. He kept it, a little longer, and took the plates out of her hands." }
        ] },
      { tag: 'Out loud', text: "Here, at the table, in front of her mother: “I love her, Mrs. Arnett. I wanted to say it where you could hear it.” Then to Kelsey: “I love you.”",
        fx: { flag: { s4e7Love: 'aloud', saidLoveSat: true }, log: "Sat Apr 10, the Tau lawn. Told Kelsey I love her, out loud, in front of her mother." },
        blocks: [
          { t: 'p', text: "He crossed the grass to the table. Pam was there, snapping the lid onto the pie carrier. Mamaw Jean was in the wicker chair with her hands folded on her pocketbook. Lindsay was coming up behind him. He had not planned an audience, and now that he had one he found he did not mind it." },
          { t: 'p', text: "“Mrs. Arnett,” he said." },
          { t: 'p', text: "Pam looked up." },
          { t: 'p', text: "“I love her.” It came out level and ordinary, the way he told anybody anything. “I’ve told her. I wanted to say it where you could hear it.”" },
          { t: 'p', text: "The lid of the carrier, half on, stayed half on. Pam’s mouth opened a little and shut. And he turned from her to Kelsey, who was standing two feet away holding a stack of paper plates against her chest like a hymnal." },
          { t: 'p', text: "“I love you,” he said." },
          { t: 'p', text: "Her whole face went. Not into the grin; past it, somewhere he had only seen it go once or twice, wide open and pink to the ears, with her eyes shining. She looked at her mother. She looked back at him." },
          { t: 'p', text: "“I *know,*” Kelsey said. It came out cracked. “I was *there* Friday.” Then quieter, only for him, with the plates crushed between them: “I love you too. Okay. Don’t make me cry in front of my mother, she’ll think it’s a *proposal.*”" },
          { t: 'p', text: "“I do not think it’s a proposal, Kelsey Mae,” said Pam, who was crying. “I have eyes.” She got the lid on. It took her two tries." },
          { t: 'p', text: "Lindsay said, “Oh my *God,*” to the sky, and went to put her sunglasses back on, and found they were already on." },
          { t: 'p', text: "Mamaw Jean had heard every word. She did not say one. She sat in the wicker chair in the shade with her two straws and looked at him for a long moment through her glasses, steadily, as she might have looked at a hand of cards; and then she looked away across the lawn at the dogwood, and something at the corner of her mouth moved and was put back." }
        ] },
      { tag: 'Alone', text: "At the curb, when it is only the two of them: “I love you. I mean it more today than I ever have.”",
        fx: { flag: { s4e7Love: 'curb', saidLoveSat: true }, log: "Sat Apr 10, the curb on Third Street. Told Kelsey I love her, and that I meant it more than I ever had." },
        blocks: [
          { t: 'p', text: "Not across a lawn, and not with a house looking. He kept it, a little longer, and took the plates out of her hands." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "THE SAMPLE GATES · 3:50 PM" },
    { t: 'p', text: "Every mother who came to Bloomington had the same photograph somewhere in her house, her child between two limestone gateposts with the old campus going up behind into the trees; and Pam Arnett, who had one of Lindsay from four years ago on the refrigerator, had brought a camera with a wrist strap and intended to have the other." },
    { t: 'p', text: "They walked it. Mamaw Jean did not walk on brick, and said so, and there was a good deal of brick; so Lindsay drove her round in the tan Buick and parked on Indiana Avenue directly across from the gates, thirty feet off, and the old lady sat in the front seat with the window up and her pocketbook on her knees and watched through the windshield, as from a box at the opera." },
    { t: 'p', text: "“Closer,” Pam said. She had the camera up at her eye and was backing into the sidewalk traffic without looking. “Wes, get in there. You’re in this. Kelsey, quit making that face. Closer. You’re not at a bus stop.”" },
    { t: 'p', text: "He stood beside her between the posts. She had her arm through his. The sun was coming down Kirkwood behind Pam, straight into both their faces, and Kelsey was squinting and grinning and saying through her teeth, “She’s going to take *nine.* She took nine of Linds and Linds was *crying.*”" },
    { t: 'if', cond: "f.s4e7Love==='ear'", then: [
      { t: 'p', text: "The shutter went. “One more,” Pam said. “The sun was in it.”" },
      { t: 'p', text: "He turned his head. Her ear was right there, with the small gold stud in it, and the wet-dry hair tucked behind. He did not lead up to it. He said it into the space beside her temple, low, for her and for nobody on Kirkwood." },
      { t: 'p', text: "“I love you.”" },
      { t: 'p', text: "He felt it go through her arm. She did not turn. Her whole face went, where she stood, looking at the camera: not into the grin, past it, wide open and pink to the ears, with her eyes shining. And the shutter went again." },
      { t: 'p', text: "“*There,*” Pam said, lowering it, pleased, with no idea what she had. “That’s the one. Whatever that was, do that.”" },
      { t: 'p', text: "“I *know,*” Kelsey said. She said it to him, turning now, in a cracked voice, under her mother’s. “I was *there* Friday.” Then quieter, with her forehead almost against his jaw: “I love you too. Okay. Don’t make me cry in front of my mother, she’ll think it’s a *proposal.*”" },
      { t: 'p', text: "“What’s a proposal?” Pam said, frowning at the little screen on the back of the camera, which she could not see in the sun." },
      { t: 'p', text: "“*Nothing!* The *sun,* Mom!”" },
      { t: 'p', text: "Across Indiana Avenue, in the front seat of the Buick, behind glass, Mamaw Jean had not taken her eyes off his mouth. She could not have heard a word at thirty feet with the window up. She did not need to. She sat a moment longer, perfectly still; and then she looked down and opened her pocketbook and found a peppermint in it, and unwrapped it, with the air of a woman who has got what she came for." }
    ], else: [
      { t: 'p', text: "The shutter went. “One more,” Pam said. “The sun was in it.” It went again. It went, in the end, seven times, and in the sixth Kelsey had put two fingers up behind his head, and in the seventh he had caught her at it; and Pam said that was the one, and that she was mailing a print to his mother, and that Ellen could just put it wherever she kept the others." },
      { t: 'p', text: "Across Indiana Avenue, in the front seat of the Buick, Mamaw Jean watched the whole thing through the windshield and did not smile once, which in her was approval." }
    ] },
    { t: 'card', kind: 'time', text: "4:35 PM" },
    { t: 'p', text: "They said the plan at the curb on Third Street, with Pam’s car running and Mamaw Jean, moved over from the Buick, already belted into the front seat of it, behind her window, looking straight ahead." },
    { t: 'p', text: "Dinner was at seven, at the Malibu Grill, downtown, on the square. The house had the back room, but the Arnetts were five, and Pam had telephoned on Monday and got the table in the front window, because Jean liked to see who went by. Pam and her mother were going to the motel on North Walnut to lie down first. Lindsay was going home to feed the dog. Kelsey had a chapter thing till six and then a dress to get into, a different one, the blue." },
    { t: 'p', text: "“You’re by me, Wesley,” Pam said, through her open window. “I did the cards.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“I’ll bring the car,” he said to Kelsey. “I’ll take you back to Teter after. And your grandmother to hers. She shouldn’t walk the square.”" },
    { t: 'p', text: "“She *won’t* walk the square. She’ll stand at the door till somebody comes.” Kelsey had hold of the end of his tie again, lightly. “Seven. Don’t be early, they’re weird about the table. Don’t be late.” She gave the tie one small tug, and her eyes came up, lit, to see whether he knew what was coming. “Be *exactly.*”" },
    { t: 'p', text: "“Exactly,” he said." },
    { t: 'if', cond: "f.s4e7Love==='curb'", then: [
      { t: 'p', text: "Lindsay had gone to her own car. Pam had turned to say something to her mother about the seat belt. For the first time since one o’clock there was nobody within six feet of them, on a sidewalk in the sun, and Kelsey still had hold of his tie." },
      { t: 'p', text: "“I love you,” he said." },
      { t: 'p', text: "She went still." },
      { t: 'p', text: "“I mean it more today than I ever have,” he said. “And I always meant it.”" },
      { t: 'p', text: "Her whole face went. Not into the grin; past it, wide open and pink to the ears, with her eyes shining. She looked down at the tie in her fingers as if it had said it." },
      { t: 'p', text: "“I *know,*” Kelsey said. It came out cracked. “I was *there* Friday.” Then quieter, stepping in, so that the top of her head was almost under his chin: “I love you too. Okay. Don’t make me cry in front of my mother, she’ll think it’s a *proposal.*”" },
      { t: 'p', text: "Her mother had not heard. But behind the passenger window of Pam’s car, eight feet away, with the glass up, a small face in glasses was turned toward them; it had been turned toward them the whole time, and it had been looking at his mouth." }
    ] },
    { t: 'p', text: "Then the passenger window of Pam’s car came down. It came down slowly, by a crank. A hand in a thin gold ring came out of it and beckoned him, once, with two fingers." },
    { t: 'p', text: "He went and bent down to it." },
    { t: 'p', text: "Mamaw Jean did not say anything. She had not said anything about it all afternoon and she was not going to start at the curb. She reached up out of the car and patted his cheek, twice, hard, flat-handed, the way you would settle a horse that had done what was asked of it. Then she took her hand back in and looked straight ahead through the windshield, and cranked the window up." },
    { t: 'if', cond: "(s['kelsey.family'] || 0) <= 24", then: [ { t: 'set', fx: { stat: { 'kelsey.family': 1 } } } ] },
    { t: 'p', text: "“What was *that?*” Kelsey said. “She doesn’t *do* that. She did that to the *minister* once.”" },
    { t: 'p', text: "“I don’t know,” he said, and his face was hot where the hand had been." },
    { t: 'p', text: "Pam’s car pulled out, one try, no discussion. Lindsay’s Buick went the other way. Kelsey kissed him at the curb, on the mouth, in front of her own house, and said, “Seven,” and walked backward up the lawn pointing at him with both hands until she got to the porch steps, and thanked them, and went in." },
    { t: 'p', text: "He stood a moment on the sidewalk. Then he started back toward Briscoe. The afternoon had been warm and he had carried chairs in this shirt; he would change it, and get the Accord out of the lot, and drive downtown, because he was the ride home tonight and Mamaw Jean did not walk on brick. It was twenty to five. He had more than two hours, and he walked the whole way with his hands in his pockets and his cheek still stinging, and the taste of sugar cream pie in his mouth." }
  ],
  next: 'the_landing'
});
