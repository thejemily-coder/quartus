// S4E01 cookout — "The Girlfriend" — TIER-1 (Group B, Kelsey; Wes/Caroline) — SET PIECE (★ s4e1c12_cornhole). Fri Mar 12,
// 5:30 - 8:30 PM. Heat 0. The Lambda Nu front lawn, porch and steps. Gray and mild; no rain on the page; jackets come off.
// FUN FOR ALL (DECISIONS). Cornhole; Tack at the grill (ARMY apron; brats, burgers); "Tik Tok" from the porch rail (title only); Brick
// talks charcoal and DOES NOT tell the house-phone story (E3's). Kelsey arrives 5:30 with Bree and Shayna, the yellow scarf back on;
// claims Wes on the steps. Caroline arrives 6:05 WITH REID (he dropped by her house on his way and drove her; the Range Rover).
// THE DESK SEAM: Rhett, across the lawn, A's phrasing: "Kincaid! The Desk has arrived!" Kelsey, bright and loud, VERBATIM: "Wait, why
// is she the Desk? Am I something?" Teo, panicking: "You're—the Girlfriend." Rhett: "Capital G." She laughs hardest; bows; it sticks.
// KL +1 (fixed; clamp 25). Nothing on the page says why it is worse. s4e1m9_girlfriend (s4e1GfNick laugh|name|hand; kGirlfriendNick).
// The ma'am order: "On your feet. Lady on the porch." "Ma'am." s4e1c11_maam (s4e1Maam laugh|stop|silent; sticks on all). "Thank you.
// Please sit." They don't. Later a pledge: "Ma'am. Girlfriend." High five.
// The house treats her as his too: Drew asks CAROLINE where Wes is, two feet from Kelsey; Kelsey answers brightly; nobody notices. Teo
// introduces Caroline to the Purdue brothers as "Wes's... friend" (introHow 'friend'); Kyle Westerhaus: "Your girlfriend's a shark at
// cornhole, man." "That's Caroline. My girlfriend's Kelsey." (Kelsey out of earshot.) The Purdue brothers love Kelsey ten minutes later.
// ★ s4e1c12_cornhole (s4e1Cornhole caroline|kelsey), inline if-branches; the drift happens on both. Caroline warms to Kelsey on purpose
// on both roads: the condo, the scarf, the girls' night ("Wednesday. Teter. The desk will bring something." "Yes! Bring Ruth Ann!")
// (s4e1GirlsNight). Kelsey is lovely back and happy. Wes's rationalization, once, sincere: good friends found each other at parties.
// Stingers: MEADOW, Caroline steps off the bottom step without a hand; KIRKWOOD, Sully's "married couple, *slow*" (Kelsey at the cooler).
// s4e1Wisc: kelsey (shriek, hug, a thing; that look) / caroline (at the drift; the Treaty of Ghent) / nobody (the cup an inch).
// Sully "Twenty-eight." Caroline says "Kincaid" only. No Caroline meter; reid.radar +0. Ends ~8:30: "Care, I gotta get packed."
PART('cookout', {
  title: "The Girlfriend",
  location: "Phi Lambda Nu · the front lawn, the porch, the steps",
  time: 'Fri Mar 12, 2010 · 5:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By half past five the Lambda Nu front lawn had been turned into the kind of place where nobody has to be anywhere." },
    { t: 'p', text: "The sky was a low flat gray that had been threatening something since lunch and had not got round to it, and the air under it was mild and soft and smelled of charcoal, and one by one the jackets had come off and gone onto the porch rail, where they hung in a row like laundry. Two cornhole boards were set up on the grass at regulation distance, which Teo had measured with a tape and announced. Somebody had run an extension cord out through the front window to a speaker on the rail, and the speaker was playing “Tik Tok” for what the porch agreed was the fourth time, and nobody had yet been willing to be the one who changed it." },
    { t: 'p', text: "Tack had the grill. It was the big black kettle that lived behind the house, rolled round to the side yard for occasions, and Tack stood at it in the UK cap and an apron that said ARMY across the chest in block capitals, which he had been given as a joke and wore without irony, turning brats with a pair of tongs as if each brat had been assigned to him personally and he meant to bring them all home. Brick stood at his elbow with a bag of charcoal held against his chest like a baby and talked to him about charcoal." },
    { t: 'p', text: "“The thing about lump,” Brick was saying, “is it burns *hotter,* but you can’t *trust* it. Briquettes, you can trust. A briquette is a *promise.*”" },
    { t: 'p', text: "Tack turned a brat. “Uh-huh.”" },
    { t: 'p', text: "Rhett Strand had the top step, as Rhett had every top step, with a red cup and a legal pad on his knee on which he was rating the cookout in real time out of ten. He had it at a seven. He said the weather was costing it a point and the song was costing it half, and that he was prepared to be moved." },
    { t: 'p', text: "Kelsey came up Jordan Avenue at five-thirty on the dot between Bree and Shayna, the three of them in a row on the sidewalk with their arms linked like the start of a movie, and she let go of both of them at the bottom of the walk and came up it at a run. She had the yellow scarf on again, wound twice. She thanked Teo for the cornhole boards, which he had not made, and the gate, which was open, and sat down on the second step of the porch, between Wes’s knees, with her back against his shins and her elbows on his knees, as if she had been issued the spot." },
    { t: 'p', text: "“Claimed,” she said, and tipped her head back against his stomach to look up at him upside down. “Hi, bud.”" },
    { t: 'p', text: "“Hi, captain.”" },
    { t: 'p', text: "Bree stood on the walk below them with her hands on her hips and reviewed the arrangement. “Six-thirty,” she said. “Tomorrow. In the *morning.* I want everybody at the Civic with their bags at six twenty-five. That’s *you,* Arnett.”" },
    { t: 'p', text: "“I *know.*”" },
    { t: 'p', text: "“You said you knew last night and you packed a *lamp.*”" },
    { t: 'p', text: "“It’s a *beach* lamp.”" },
    { t: 'p', text: "Shayna, behind Bree, held up the blender in its box, which she had for some reason brought to the cookout, as if it were a credential, and went to find a cup." },
    { t: 'if', cond: "f.s4e1Wisc === 'kelsey'", then: [
      { t: 'p', text: "He told her there, on the step, before he had decided to. “Colin got into Wisconsin.”" },
      { t: 'p', text: "Kelsey shrieked. It was a real shriek, the kind that turns heads two houses down, and she was off the step and across the lawn before it had finished, and she hugged Colin Ambrose from behind at the cooler with both arms round his chest and her cheek against his back, and rocked him. “*Wisconsin!* Colin! *Wisconsin!* That’s the *PhD* one! You’re going to be *Doctor Colin!*”" },
      { t: 'p', text: "The lawn turned. Three brothers who had not known started clapping. Rhett wrote something down." },
      { t: 'p', text: "Colin stood very still inside the hug with his cup held out to one side so it would not spill, and looked at Wes over the top of Kelsey’s head across forty feet of grass, and it was that look, the one with nothing in it and everything, and then he said, to Kelsey, gently, “Thank you, Kelsey,” and to Wes, without a word, everything else." }
    ] },
    { t: 'if', cond: "f.s4e1Wisc === 'nobody'", then: [
      { t: 'p', text: "Across the lawn, at the cooler, Colin Ambrose looked up from the ice and found him on the steps, and raised his cup an inch, once, and drank, and went back to the ice. Nobody else on the lawn saw it. That was the point of it." }
    ] },
    { t: 'card', kind: 'time', text: "6:05 PM" },
    { t: 'p', text: "The Range Rover came down Jordan Avenue slowly, black and enormous, the way it always came down any street, as if the street were lucky to have it, and pulled in at the curb in front of the house behind Brick’s truck." },
    { t: 'p', text: "Reid got out of the driver’s side already waving. He had on a quarter-zip and the easy, glad, enormous face of a man who has never once in his life walked up to a party unsure whether he would be welcome at it. He came round the front of the car to the passenger door, but she had already opened it herself. Caroline got down from the high seat onto the curb in a navy sweater with the sleeves pushed up and no coat at all, because it was mild, and shut the door, and stood on the sidewalk for one moment and looked up at the house." },
    { t: 'p', text: "Rhett Strand saw her from the top step. He stood up. He put his hands round his mouth and called it across the whole lawn, over the grill and the boards and “Tik Tok,” in the voice he used for announcing the results of things." },
    { t: 'p', text: "“*Kincaid!* The *Desk* has *arrived!*”" },
    { t: 'p', text: "Half the lawn cheered. The other half, who had not been there Thursday, cheered too, because the first half was cheering." },
    { t: 'p', text: "And Kelsey, from the second step, between his knees, bright and loud, with her whole face turned up toward Rhett and lit with interest, said it to the lawn at large, the way she said everything, at a volume that would carry to the back row of a gym." },
    { t: 'p', text: "“Wait, why is she the *Desk?* Am *I* something?”" },
    { t: 'p', text: "The lawn turned to look at her." },
    { t: 'p', text: "There was a half second in which nobody had anything. It was not a long half second. It was only long enough for everybody on the lawn to realize at the same moment that nobody had anything. Then Teo, who was nearest, who was standing on the walk with a cornhole bag in each hand, and who panicked in public the way some people sneeze, opened his mouth and said the first thing that came out of it." },
    { t: 'p', text: "“You’re—the *Girlfriend.*”" },
    { t: 'p', text: "“Capital G,” said Rhett, from the top step, and wrote it down." },
    { t: 'p', text: "The lawn laughed. It went all the way across, from the grill to the curb, and Kelsey laughed hardest of all of them. She laughed with her head back against his knees and her hands over her face, and then she stood straight up on the step and spread her arms to the lawn." },
    { t: 'p', text: "“I’m the *Girlfriend!*”" },
    { t: 'p', text: "She bowed. She did a whole bow, deep, from the waist, one hand on her stomach and the other out to the side, like a girl at the end of a recital, and the lawn cheered her for it, and Rhett stood up and cheered with his legal pad over his head, and it was done. It had stuck before she straightened up. When she did she was still laughing, a half second after the lawn had stopped." },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
    { t: 'set', fx: { flag: { kGirlfriendNick: true } } },
    { t: 'choice', id: 's4e1m9_girlfriend', style: 'action', prompt: "*The Girlfriend. Capital G. She is bowing to the lawn.*", options: [
      { tag: 'Laugh', text: "Laugh with her.",
        fx: { flag: { s4e1GfNick: 'laugh' }, log: "Fri Mar 12. The cookout. Teo named Kelsey the Girlfriend. I laughed with her." },
        blocks: [
          { t: 'p', text: "He laughed with her. He could not have done anything else. She came down off the step and back into her spot against his shins, still laughing, and reached up behind her without looking and patted his face twice." },
          { t: 'p', text: "“The *Girlfriend,*” she said, delighted, to the sky. “I have a *title.*”" }
        ] },
      { tag: 'Defend', text: "“She has a name, Teo.”",
        fx: { flag: { s4e1GfNick: 'name' }, log: "Fri Mar 12. The cookout. Teo named Kelsey the Girlfriend. I told him she has a name." },
        blocks: [
          { t: 'p', text: "“She has a name, Teo.”" },
          { t: 'p', text: "“I *know.*” Teo had gone the color of a brat. “I *know* she does. I panicked. I’m *sorry,* Kelsey. I panicked.”" },
          { t: 'p', text: "“*No!* No, I *love* it.” She was still laughing. She pointed at Teo with both hands, at the whole lawn. “I’m the *Girlfriend.* Nobody take it back. It’s *mine* now.”" },
          { t: 'p', text: "It stuck." }
        ] },
      { tag: 'Hand', text: "Find her hand.",
        fx: { flag: { s4e1GfNick: 'hand' }, log: "Fri Mar 12. The cookout. Teo named Kelsey the Girlfriend. I found her hand." },
        blocks: [
          { t: 'p', text: "He found her hand when she sat back down, on his knee, where she had put it, and she squeezed it back hard, three times, still laughing, without looking round." },
          { t: 'p', text: "It stuck." }
        ] }
    ] },
    { t: 'p', text: "Caroline had heard all of it from the sidewalk. She came up the walk with Reid a step behind her, and she was smiling, the small correct smile, and she looked at Kelsey on the step and the smile got a little warmer and less correct, and that was all." },
    { t: 'p', text: "On the porch, the three spring pledges were sitting on the swing in a row with paper plates. Rhett looked down at them from the top step over his legal pad." },
    { t: 'p', text: "“On your *feet,*” said Rhett. “Lady on the porch.”" },
    { t: 'p', text: "The three pledges stood up at once, all together, with their plates, the swing swinging back empty behind them." },
    { t: 'p', text: "“*Ma’am,*” they said." },
    { t: 'choice', id: 's4e1c11_maam', style: 'dialogue', prompt: "*Three pledges on their feet. Ma’am.*", options: [
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { s4e1Maam: 'laugh' }, log: "Fri Mar 12. Rhett had the pledges stand for Caroline. Ma'am. I laughed." },
        blocks: [
          { t: 'p', text: "He laughed. The pledges heard him laugh and looked at each other, and understood that it was a bit, and that a bit, once begun in this house, was a duty. They stayed standing." }
        ] },
      { tag: 'Push back', text: "“Knock it off, Rhett.”",
        fx: { flag: { s4e1Maam: 'stop' }, log: "Fri Mar 12. Rhett had the pledges stand for Caroline. I told him to knock it off." },
        blocks: [
          { t: 'p', text: "“Knock it off, Rhett.”" },
          { t: 'p', text: "“It’s *respect,* Kincaid.” Rhett did not look up from the pad. “It’s *manners.* I’m raising them right.”" },
          { t: 'p', text: "The pledges, who now understood that two brothers disagreed about them, stayed standing, more nervously." }
        ] },
      { tag: 'Say nothing', text: "Say nothing.",
        fx: { flag: { s4e1Maam: 'silent' }, log: "Fri Mar 12. Rhett had the pledges stand for Caroline. I let it go." },
        blocks: [
          { t: 'p', text: "He said nothing. Nobody said anything. The pledges stayed standing because nobody had told them they could sit." }
        ] }
    ] },
    { t: 'p', text: "Caroline stopped at the foot of the steps and looked up at the three of them, standing at attention with their brats." },
    { t: 'p', text: "“Thank you,” she said. “Please sit.”" },
    { t: 'p', text: "They didn’t." },
    { t: 'p', text: "Reid laughed, a big one, delighted with the house and the pledges and the gray evening and himself, and came up the walk shaking hands. He shook Teo’s, and Rhett’s, leaning up the steps for it, and he went round to the grill and shook Tack’s, which Tack gave him with the tongs moved to his other hand, and then he came back and leaned down to the second step and shook Wes’s, and clapped him on the shoulder with the other hand." },
    { t: 'p', text: "“Brother K! Big man. I swung by to grab her on my way and she said you had *brats.*” He turned to Kelsey on the step with exactly the same face. “And *you’re* the Girlfriend now, I heard. That’s great. That’s a *promotion.*”" },
    { t: 'p', text: "“I *know,*” said Kelsey, glowing." },
    { t: 'p', text: "“Kincaid,” Caroline said, to him, from the foot of the steps. One word, in the plain voice, a greeting." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "And then she said, “Kelsey. Hello,” and Kelsey said “*Hi!*” the way she said it to everybody, with both hands, and the evening went on." },
    { t: 'card', kind: 'time', text: "6:20 PM" },
    { t: 'p', text: "It went on in the way a good cookout goes on, without anybody steering it. Wes got up to get Kelsey a Coke and a brat and came back with a Coke and two brats and a burger because Tack had handed them to him, and Kelsey ate the burger. Bree argued with Rhett about the song. Shayna found that nobody had brought ice for the blender and took this harder than anything that had happened to her all year." },
    { t: 'p', text: "Drew came off the porch with a paper plate in one hand and a brat in the other, and stopped on the steps above Caroline, who was standing two feet from Kelsey with a cup of something Reid had brought her, and said to her, not to Kelsey, the most natural thing in the world." },
    { t: 'p', text: "“Desk. Where’s Kincaid? He owes me a cornhole.”" },
    { t: 'p', text: "“At the cooler,” Caroline said." },
    { t: 'p', text: "“He’s at the *cooler!*” said Kelsey, brightly, at the same time, pointing with her brat." },
    { t: 'p', text: "“Thanks,” said Drew, to both of them, and went. Nobody noticed that he had asked Caroline first. Wes, at the cooler, saw Drew coming and did not notice either." },
    { t: 'if', cond: "f.s4e1LongWay === 'kirkwood'", then: [
      { t: 'p', text: "Sully was at the cooler too, with a Coke. He fished a second one out of the ice and handed it to Wes and said, mildly, as a piece of information, “Saw you two on Kirkwood last night. Walking like a married couple. *Slow.*”" },
      { t: 'p', text: "Then he said “Twenty-eight,” to the cooler, and drank his Coke, and went to watch the boards." },
      { t: 'p', text: "Kelsey was at the far end of the cooler with Bree, arguing about ice. She did not hear it. Nobody did. It was only Sully." }
    ], else: [
      { t: 'p', text: "Sully was at the cooler too, with a Coke. He fished a second one out of the ice and handed it to Wes and said “Twenty-eight,” to the cooler, and drank, and went to watch the boards." }
    ] },
    { t: 'p', text: "Two brothers from the Purdue chapter had driven down for the weekend, as brothers from other chapters sometimes did, for reasons nobody asked about, and they were standing by the boards looking like men who had been told the party would be bigger. Teo, who was the closest thing the house had to a host, brought Caroline over to meet them, because she was nearest, and because Teo introduced everybody to everybody; it was in him, like the clipboard." },
    { t: 'p', text: "“This is Kyle,” said Teo, “and this is Matt, from Purdue. And this is Wes’s—”" },
    { t: 'p', text: "He heard himself. He heard where the sentence had been going, and there was a pause in which Teo seemed to look down the rest of it as you look down a hall in the dark." },
    { t: 'p', text: "“—friend,” said Teo. He said it firmly, as if it were the word he had picked out that morning. “Caroline. Wes’s friend.”" },
    { t: 'p', text: "“The Desk,” said Rhett, passing behind them, without stopping." },
    { t: 'if', cond: "f.s4e1DeskName === 'wince'", then: [ { t: 'p', text: "“Kincaid hates it,” he added, over his shoulder. “Still hates it.”" } ] },
    { t: 'p', text: "“Hello,” Caroline said to the Purdue brothers, and shook both their hands, and asked them about West Lafayette, a question they had never been asked with interest, and they told her about it at length." },
    { t: 'p', text: "Ten minutes later Kelsey came across the lawn at them with a brat in one hand and the other already out, and said “*Hi,* I’m Kelsey, I’m the *Girlfriend,* welcome to Bloomington, did you know Purdue’s *volleyball* team is actually *good,*” and the Purdue brothers fell in love with her in the time it took to shake her hand, both of them, the way people did, and for the rest of the night they treated her like a celebrity and like his girlfriend, which she was." },
    { t: 'p', text: "Around twenty to seven one of the spring pledges came down the steps past her with a stack of plates and stopped, and stood up straight, and said, uncertainly, “Ma’am. Girlfriend.” Kelsey put up her hand and he high-fived it, and the plates nearly went, and he looked happier than anybody had looked in that house all week." },
    { t: 'card', kind: 'time', text: "6:45 PM" },
    { t: 'p', text: "The boards were open. Drew and Teo had just been beaten by the Purdue brothers, which the house took personally, and Rhett stood on the grass between the two boards with the legal pad and called for the next four." },
    { t: 'choice', id: 's4e1c12_cornhole', style: 'action', prompt: "*The boards are open. Rhett wants four.*", options: [
      { tag: 'Caroline', text: "“Whitlock. You’re with me.”",
        fx: { flag: { s4e1Cornhole: 'caroline' }, log: "Fri Mar 12. The cookout. Caroline and I took the boards against Kelsey and Teo." },
        blocks: [
          { t: 'p', text: "“Whitlock. You’re with me.”" },
          { t: 'p', text: "“The desk accepts,” she said, and came down off the bottom step to the grass." }
        ] },
      { tag: 'Kelsey', text: "“Kels. You and me.”",
        fx: { flag: { s4e1Cornhole: 'kelsey' }, log: "Fri Mar 12. The cookout. Kelsey and I took the boards against Caroline and Reid." },
        blocks: [
          { t: 'p', text: "“Kels. You and me.”" },
          { t: 'p', text: "“*Obviously,*” said Kelsey, already on her feet, already rolling her shoulders." }
        ] }
    ] },
    { t: 'if', cond: "f.s4e1LongWay === 'meadow'", then: [
      { t: 'p', text: "Caroline stepped down off the bottom step of the porch onto the grass. It was a long step, longer than it looked, and she took it without a hand, and did not look down." }
    ] },
    { t: 'if', cond: "f.s4e1Cornhole === 'caroline'", then: [
      { t: 'p', text: "So it was Wes and Caroline at one board, and Kelsey and Teo at the other, because Teo had been standing next to Kelsey and she had grabbed him by the sleeve and said “*You.* You *owe* me,” and Teo agreed that he did." },
      { t: 'p', text: "Caroline was a shark. Nobody had known. She threw the first bag underhand, flat, with a small precise flick of the wrist and no follow-through at all, and it went up the board and into the hole without touching the sides, and she watched it go in with no expression, and turned to the lawn." },
      { t: 'p', text: "“The desk,” she said, “has played before.”" },
      { t: 'p', text: "“*Where?*” said Kelsey, outraged and delighted, from the other board." },
      { t: 'p', text: "“A lake.”" },
      { t: 'p', text: "“A *lake?*” Kelsey pointed a bag at her across the boards. “That’s a *hustle.* That’s *illegal.* I respect it. I *hate* it.”" },
      { t: 'p', text: "Then she cheered for that one. She cheered for the next one, too, which also went in, and then she threw her own and it went in, and she cheered for herself, loudly, with both arms, and then Teo threw his and it went off the back of the board into a hedge, and she cheered for that, for the effort. She cheered for every bag that was thrown by anybody on either team for the next twenty minutes. Kelsey did not know how to watch a game without cheering for everyone in it." },
      { t: 'p', text: "Wes and Caroline won twenty-one to twelve. Caroline did not celebrate. She said “Good game,” and shook Teo’s hand, and then Kelsey’s, and Kelsey would not let go of the hand." },
      { t: 'p', text: "“Rematch. After break. When I’m *tan.* I play better tan. It’s *documented.*”" },
      { t: 'p', text: "“The desk will hold itself available.”" },
      { t: 'p', text: "Teo wrote the score in chalk on the porch rail, *W+C 21 / K+T 12,* and the date, because Teo dated everything, and Kelsey went and drew a frowny face next to her own initial and then, after consideration, a sun." }
    ], else: [
      { t: 'p', text: "So it was Wes and Kelsey at one board, and Caroline and Reid at the other, because Reid had said “Care, come on, we’re *in,*” and she had gone." },
      { t: 'p', text: "Kelsey was wild and accurate. She threw overhand, which nobody did, hard, like a serve, and the bags came down on the board like something dropped from a plane and stayed there. She hit the hole three times in the first round and celebrated each one as if it were the last point of a match." },
      { t: 'p', text: "Caroline was a shark. Nobody had known. She threw underhand, flat, with a small precise flick of the wrist and no follow-through, and her bags slid up the board as if they had been asked politely and went in." },
      { t: 'p', text: "“Care’s a *menace,*” Reid told the lawn, proudly, after her fourth in a row, and put his arm round her shoulders and gave her a shake. “Look at this. She never *told* me.”" },
      { t: 'p', text: "They lost, Reid and Caroline, twenty-one to eighteen, because Reid could not hit the board, and he did not mind at all; he never minded losing at anything he had not decided to care about. “Rematch after break,” he said, shaking Wes’s hand and then Kelsey’s. “Care’s a menace. I’m dead weight. I own it.”" },
      { t: 'p', text: "Twenty minutes later Wes was at the cooler and Caroline was at the cooler. Neither of them had come over to find the other. It had just turned out that way, the way water finds the low place in a yard. They stood at the cooler and talked about nothing, the bad song and the good brats and whether Rhett’s legal pad was a real document, and it was easy, and they were laughing at something when Caroline turned round with her cup and found Kelsey coming across the grass for a Coke." },
      { t: 'p', text: "“Kelsey,” Caroline said. “Would you be my opponent? The desk would like to lose to someone worth losing to.”" },
      { t: 'p', text: "Kelsey lit up like the lights on her shelf. “Oh, you’re *on.*”" },
      { t: 'p', text: "They played one-on-one, which was not how cornhole worked, under rules Kelsey made up as she went. Caroline lost by one, and it was impossible to tell whether she had lost on purpose, and Kelsey decided that she had not, and was thrilled." }
    ] },
    { t: 'card', kind: 'time', text: "7:30 PM" },
    { t: 'p', text: "The light went early under the gray. Somebody turned the porch light on, and then the string of white lights along the gutter that had been up since Christmas and that nobody had ever taken down, and the lawn went soft and gold at the edges, and the speaker went from “Tik Tok” to something else and the porch booed, from habit, and then forgave it." },
    { t: 'p', text: "Caroline and Kelsey sat on the steps. Wes did not see how it had happened; he came back from the grill and they were sitting there together on the third step, Caroline with her knees together and her cup in both hands, Kelsey sideways with her back against the post and her feet up, and Caroline was asking her about the beach." },
    { t: 'p', text: "She asked about the condo. She wanted to know which end of the beach, and how many bedrooms, and whether it had a balcony, and Kelsey told her all of it, the blue, the sign, the blender, Bree’s playlist with the *structure,* and Caroline listened to all of it as if she were going to be tested, and asked the next question, and the next." },
    { t: 'p', text: "“That is a beautiful scarf,” Caroline said, in a pause. “The desk has been admiring it all evening.”" },
    { t: 'p', text: "Kelsey looked down at it, surprised, and touched it. “This? It’s from Target. My mom got it.” She looked up. “It *is* pretty, though, right? It goes with everything. It goes with *nothing* and it goes with *everything.*”" },
    { t: 'p', text: "“It does.” Caroline turned her cup a quarter turn in her hands. “When everyone is back. The Wednesday after break. Teter. A girls’ night. The desk will bring something.”" },
    { t: 'p', text: "“*Yes!*” Kelsey sat up so fast her feet came off the post. “Yes, yes, oh my gosh. Bring Ruth Ann! Bring *Ruth Ann.* I love Ruth Ann. I’ll get Bree. Bree will make a *playlist.*”" },
    { t: 'p', text: "“The desk will bring Ruth Ann.”" },
    { t: 'set', fx: { flag: { s4e1GirlsNight: true } } },
    { t: 'p', text: "Kelsey looked up over Caroline’s shoulder and found him standing on the grass with three brats on a plate, and grinned at him, the whole grin, with nothing held back in it, and mouthed, *I love her,* and went back to telling Caroline about the blender." },
    { t: 'p', text: "Kelsey was happy. Anybody could see it. She was the Girlfriend and it was nearly spring break and a girl she liked had asked her to a girls’ night, and she sat on the step in her yellow scarf and talked with her hands." },
    { t: 'if', cond: "f.s4e1Cornhole === 'caroline'", then: [
      { t: 'p', text: "Twenty minutes later he was at the cooler and so was Caroline. Neither of them had come over to find the other. It had just turned out that way, the way water finds the low place in a yard. They stood there and talked about nothing, the song and the brats and whether Rhett’s legal pad was a legal document, and it was easy." }
    ] },
    { t: 'if', cond: "f.s4e1Wisc === 'caroline'", then: [
      { t: 'p', text: "He told her there, at the cooler, low. “Colin’s going to Wisconsin. History. Don’t tell him I told you.”" },
      { t: 'p', text: "Caroline looked across the lawn at Colin, who was explaining something to a pledge with his hands, and something in her face was very pleased and kept it to itself." },
      { t: 'p', text: "“The desk is pleased for Colin,” she said, “whom it beat on the Treaty of Ghent.” She drank. “The desk has not been told anything.”" }
    ] },
    { t: 'p', text: "At a quarter to eight Rhett declared a brat-eating contest for the spring pledges, on the grounds that there were eleven brats left and three pledges and that this was, in his phrase, a natural resource. He needed judges. He looked round the lawn and pointed his legal pad at the cooler." },
    { t: 'p', text: "“The Desk,” he said, “and Kincaid. You’re the panel.”" },
    { t: 'p', text: "So they were the panel. They sat side by side on the cooler lid with a paper plate each for a scorecard, and the three pledges stood in a row in front of them with their brats, still standing because nobody had told them to sit, and Rhett said *go.* Caroline watched the first pledge with the attention she gave a page she was going to have to sign." },
    { t: 'p', text: "“The desk would like it noted,” she said, “that the gentleman on the left is not chewing.”" },
    { t: 'p', text: "“The panel has noted it.”" },
    { t: 'p', text: "“The desk would like it further noted that this is a safety concern.”" },
    { t: 'p', text: "“The panel is deducting a point for safety.”" },
    { t: 'p', text: "“The desk concurs.” She wrote a number on her plate with Rhett’s pen. “The desk awards the gentleman in the middle a six, for form.”" },
    { t: 'p', text: "The lawn had gathered. It was laughing at every ruling. Kelsey was in the front row on the grass with her knees up, cheering for all three pledges at once and for the panel and for the pledge on the left in particular, who was in trouble, “*Chew,* Jake, *chew,* you can *do* it,” and when the middle one won by half a brat she stood up and put his arm in the air like a referee. Reid, by the grill, was laughing so hard he had to hold on to Tack’s shoulder, and Tack let him." },
    { t: 'p', text: "Wes looked sideways at Caroline on the cooler lid. She was writing the final scores on her paper plate in her small, exact hand, and she was trying not to smile, and failing, and she was not trying very hard." },
    { t: 'p', text: "One of the Purdue brothers, Kyle, came up to the cooler for a beer, and nodded at Caroline as she went back across the grass toward Reid, and said to Wes, man to man, appreciatively, without a flicker." },
    { t: 'p', text: "“Your girlfriend’s a shark at cornhole, man.”" },
    { t: 'p', text: "“That’s Caroline,” Wes said. “My girlfriend’s Kelsey.”" },
    { t: 'p', text: "He said it straight, because it was straight. Kyle looked across the lawn at Kelsey on the steps, who was showing Bree something on her phone and shrieking, and looked back, and said “Oh, *man,* sorry,” and laughed, and Wes laughed too, because it was funny, and Kelsey was on the far side of the lawn and had not heard any of it." },
    { t: 'p', text: "He thought about it a little, standing there, with the beer cold in his hand. It was a thing that happened at parties. Good friends found each other at parties; you ended up at the cooler with the person you could talk to. That was all it was. Everybody did it." },
    { t: 'if', cond: "f.s4e1Wisc === 'kelsey'", then: [
      { t: 'p', text: "Over by the grill Colin was being congratulated by a pledge for the fourth time, and was being gracious about it, and was not, and caught Wes’s eye across the lawn for one second, which was enough." }
    ] },
    { t: 'card', kind: 'time', text: "8:25 PM" },
    { t: 'p', text: "Brick had moved on from charcoal to the theory of the brat. Tack turned the last four on the grill and said “Uh-huh.” Rhett stood on the top step, consulted the legal pad, crossed something out and wrote something in, and announced to the porch that the cookout was an eight and a half, the highest score he had given since October, and that the half was for the Girlfriend." },
    { t: 'p', text: "The lawn cheered. Kelsey stood up on the step and bowed again." },
    { t: 'p', text: "Down by the curb, Reid had his keys out. He jingled them, not impatiently, just to let them be heard, the way a man taps his watch at a dinner he has enjoyed." },
    { t: 'p', text: "“Care,” he called up the lawn. “I gotta get packed.”" }
  ],
  next: 'goodbye_hug'
});
