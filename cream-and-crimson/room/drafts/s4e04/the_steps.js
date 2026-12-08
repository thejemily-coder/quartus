// S4E04 the_steps — "Her or Me" — TIER-1 SET PIECE (Group B, Kelsey). Sat Mar 27, 11:02 AM (prelude); 3:52 - 4:31 PM. POV Wes.
// Honest road (s4e3Often 'honest'): "YOU TOLD ME. I BELIEVED IT WAS FINE."; she quotes "Most nights. Since before Christmas." and her
// own thank-you; ledger re-reads 8 and 14 (8 corrected to the page: "she's the best" was her Formspring answer, s3e09, not said "to my
// sister in your house"; the public venue serves her frame). Thread quoted from memory (chair, set your watch, the Desk). Dance road:
// "I left so you could be twelve." "Reid's fine with it" thrown back (Wes never says it). Her or me. c1, c2 (all refusals), m1-m3.
// Kb -3, Kt -5 (clamped) at "Then go be her friend." ultimatumRefused. "Rude Boy" title only; CBS pregame, tip on the window TV.
PART('the_steps', {
  title: "Her or Me",
  location: "The Lambda Nu porch; then A-D-Tau, Third Street",
  time: 'Sat Mar 27, 2010 · 11:02 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Saturday came up pale and dry and cold, a thin sky like the inside of a shell, and at two minutes past eleven Wes was sitting on the top step of the Lambda Nu porch in his coat, with a cup of the kitchen’s coffee going cold on the boards beside him and his phone in his hand, where it had been, more or less, since he woke up." },
    { t: 'p', text: "Nothing had come. He had looked at six-forty when he woke, and at seven, and at a quarter past, and then he had made a rule about it, and then he had broken the rule at nine and at ten and twice since. The last thing in the thread was still the last thing in the thread." },
    { t: 'p', text: "*Can I have a night to myself tonight?* Friday, 3:26. And under it his own, at 4:11: *Of course. I’m here when you want me.*" },
    { t: 'p', text: "He had meant it, and he had done it. He had not gone to Teter. He had not called. He had slept, in the end, on the top bunk in 4N-12 with the phone on his chest, face up, and woken with the shape of it pressed into his sternum. A night was a night, and she had asked for one, and she had had it, all of it, the whole dark length of it. By any count he knew, the night was over." },
    { t: 'p', text: "The darty was at four. It had been on the house calendar since before break, in Rhett’s handwriting on the whiteboard in the front hall: *SAT 3/27. A-D-TAU SPRING DARTY. FOUR P.M. THIRD ST. LAMBDAS INVITED (US).* Kelsey had drawn a sunflower next to it with the green marker the night of the cookout, and nobody had erased it." },
    { t: 'choice', id: 's4e4m1_morning', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Sat 11:04 AM', prompt: "*Eleven in the morning. Nothing since yesterday.*", options: [
      { tag: 'Ask', text: "“Still okay if I come at 4?”", sms: "Still okay if I come at 4?",
        fx: { flag: { s4e4Morning: 'ask' }, log: "Sat Mar 27, 11 AM. Asked Kelsey if it was still okay to come at four." },
        blocks: [
          { t: 'p', text: "He sent it and put the phone face down on his knee, which was a lie, because he turned it over again almost at once." },
          { t: 'p', text: "Nothing. He watched the top of the screen go from 11:04 to 11:05, and then he made the rule again, and put the phone in his coat pocket, and kept his hand on it there." }
        ] },
      { tag: 'Here', text: "“Morning. I’m here.”", sms: "Morning. I'm here.",
        fx: { flag: { s4e4Morning: 'here' }, log: "Sat Mar 27, 11 AM. Texted Kelsey good morning, and that I was here." },
        blocks: [
          { t: 'p', text: "He sent it and put the phone face down on his knee, which was a lie, because he turned it over again almost at once." },
          { t: 'p', text: "Nothing. It was what he’d said yesterday, more or less, and he had known that while he typed it, and sent it anyway, because it was still true and it was the only thing he had that was." }
        ] },
      { tag: 'Nothing', text: "Send nothing. Put it away.", noSend: true,
        fx: { flag: { s4e4Morning: 'none' }, log: "Sat Mar 27, 11 AM. Didn't text Kelsey. Put the phone away." },
        blocks: [
          { t: 'p', text: "He typed *Morning* and deleted it. She had asked for a night, and she had not said where the night stopped. That was hers to say. He put the phone in his coat pocket, face in, against his leg, where he would feel it if it went." }
        ] }
    ] },
    { t: 'p', text: "The screen door opened behind him and Teo came out with his own coffee and stood at the rail, looking at Jordan Avenue, which was empty and bright and had nothing to say." },
    { t: 'p', text: "“We’re going at three-fifty,” Teo said. “Whoever’s coming comes with me.”" },
    { t: 'p', text: "Wes looked up at him." },
    { t: 'p', text: "“Because we said we would.” Teo drank his coffee. He said it the way he said the kitchen was closed: not unkind, just closed. “You don’t not show up to a thing you said you’d show up to. Not today. Today especially.” He set the cup on the rail. “I told ’em how to behave.”" },
    { t: 'p', text: "“What’d you tell them?”" },
    { t: 'p', text: "“I told ’em to behave.”" },
    { t: 'p', text: "Through the front window Wes could see Rhett on the good couch in the TV room, sitting very upright, with his hands folded on his knee and his lips pressed together, practicing. He was rehearsing nothing. He had been ordered to say nothing at four o’clock on Third Street, and Rhett did not know how to arrive anywhere unrehearsed, so he was rehearsing it: the face of a man saying nothing, held, released, held again, like a tenor warming up a silence." },
    { t: 'p', text: "“He’s been doing that since ten,” Teo said." },
    { t: 'p', text: "Wes laughed, once, because it was funny, and because it was the first thing since yesterday that had been. Teo didn’t laugh. He picked up his coffee and went back inside, and on his way past he put his hand on the top of Wes’s head, briefly, flat, the way you’d check a melon, and took it away." },
    { t: 'card', kind: 'time', text: "3:52 PM" },
    { t: 'p', text: "They went at three-fifty, five of them, down Jordan and over: Teo in front, because Teo was always in front of anything he had organized; Rhett, saying nothing, beautifully; Tack with his hands in his jacket and his UK cap pulled low for the late game; Sully carrying the house cooler by both handles against his stomach, the way Callie said he carried it, like a person; and Wes." },
    { t: 'p', text: "They were in the shirts. The shirts had been Rhett’s idea in February, when February had seemed like it would go on being February: sky blue, the Tau color, with both houses’ letters across the back, theirs and the A-D-Taus’, side by side, and over them in yellow, *SPRING DARTY 2010*. It was too cold for them. It was the middle forties and dry, a pale hard sky with no sun in it anywhere you could point to, and they all had jackets on over the shirts, so that what showed was a sky-blue collar and the very bottom hem, and the whole idea of the shirts was down there under the jackets, keeping to itself." },
    { t: 'p', text: "At the corner Sully set the cooler down on the curb and opened it, and looked up at Wes from a crouch." },
    { t: 'p', text: "“What are you drinking?”" },
    { t: 'choice', id: 's4e4m2_cup', style: 'dialogue', prompt: "*Sully, at the open cooler.*", options: [
      { tag: 'Water', text: "“Water.”",
        fx: { flag: { s4e4Cup: 'water' }, log: "Sat Mar 27, 3:58 PM. Sully asked what I was drinking. Water." },
        blocks: [
          { t: 'p', text: "“Water,” Wes said." },
          { t: 'p', text: "“Forty-three,” said Sully. “I’ve got water.” He came up with two bottles, cold, and handed one over, and knocked his against Wes’s, plastic on plastic, a dull small sound like a knuckle on a door. Forty-three days. He said the number every day to somebody, and today it was Wes, and Wes said, “Forty-three,” back, and they drank." }
        ] },
      { tag: 'Whatever', text: "“Whatever you’ve got.”",
        fx: { flag: { s4e4Cup: 'whatever' }, log: "Sat Mar 27, 3:58 PM. Told Sully whatever he had. He gave me water." },
        blocks: [
          { t: 'p', text: "“Whatever you’ve got.”" },
          { t: 'p', text: "Sully looked at him a second longer than the question needed. “Forty-three,” he said. “I’ve got water.” He came up with one bottle and put it in Wes’s hand and closed the cooler, and that was the end of the menu. Forty-three days. He said the number every day to somebody, and today it was Wes." }
        ] }
    ] },
    { t: 'p', text: "They turned onto Third Street, and could hear it before they saw it." },
    { t: 'p', text: "A-D-Tau sat back off the street on its rise behind a long lawn, white columns and green shutters and a wide porch, and the lawn was full. Sixty people, maybe; the pledge class and the sisters and their boyfriends and half the Greek row that had heard there was beer and a TV. Cornhole boards were set up in two lanes on the grass, sky blue and yellow, with the letters painted on, and someone was losing at them loudly. Along the porch rail hung a banner on a long sheet, *SPRING DARTY w/ ΛΝ*, in sky blue and yellow, with the yellow running a little on the N where it had gone up wet. A speaker stood in an open upstairs window with its face turned to the street, playing “Rude Boy,” which had been playing out of every window in Bloomington for a month. Behind the big front window on the porch, a television stood on a stand facing out, so the lawn could see it: CBS, the pregame, two men at a desk in front of a picture of a basketball court in Salt Lake City, and under them the crawl: BUTLER vs. KANSAS ST. · WEST REGIONAL FINAL." },
    { t: 'p', text: "Wes felt it before he saw anything." },
    { t: 'p', text: "It was not a silence. The music went on and the cornhole went on, and somebody near the boards shouted *Oh, come ON,* and a girl laughed. But forty people, the near forty, decided where to look, and he could feel each of them deciding, the way you feel weather change on your arms. Heads did not turn. Heads stayed exactly where they were, very carefully, and eyes went sideways." },
    { t: 'p', text: "Callie Duvall was standing by the near cornhole lane with her yellow disposable camera in both hands, the cardboard one, and she was not winding it. She had her thumb on the wheel and she was not winding it, and her eyes were enormous." },
    { t: 'p', text: "Jordyn was by the porch steps with her flip phone open at her hip, low, the screen tipped up toward her, the way you hold a phone you are pretending not to hold." },
    { t: 'p', text: "Tori stood at the open front door at the top of the porch, in a sky-blue fleece, with a clipboard against her chest, as if there might be something on it that would help." },
    { t: 'p', text: "Teo said, quietly, without turning his head, “Rhett.”" },
    { t: 'p', text: "“I’m not *saying* anything.”" },
    { t: 'p', text: "“You’re saying it with your face.”" },
    { t: 'p', text: "Rhett stopped saying it with his face." },
    { t: 'card', kind: 'time', text: "4:12 PM" },
    { t: 'p', text: "Bree came out the front door with two red cups, past Tori, and down the porch steps, and saw him on the lawn." },
    { t: 'p', text: "She stopped on the bottom step." },
    { t: 'choice', id: 's4e4m3_bree', style: 'dialogue', prompt: "*Bree, on the bottom step, with two cups.*", options: [
      { tag: 'Hi', text: "“Hi, Bree.”",
        fx: { flag: { s4e4Bree: 'hi' }, log: "Sat Mar 27, 4:12 PM. Said hi to Bree on the Tau steps. She didn't answer." },
        blocks: [
          { t: 'p', text: "“Hi, Bree.”" },
          { t: 'p', text: "Bree looked at him. She looked at him for a full second, steadily, with the two cups in her hands, and did not say anything." },
          { t: 'p', text: "In two and a half months Bree Novak had answered him every single time he had ever spoken to her. She had answered him through a door, through a divider at seven in the morning, through a Post-it, through the side of her mouth while she counted thirty. She had answered him with *Initial here* and *I counted slow* and *Thank you for flying Novak.* She did not answer him now. She turned around with the cups and went back up the steps and into the house, and the screen door clapped once behind her." }
        ] },
      { tag: 'Nod', text: "Nod to her.",
        fx: { flag: { s4e4Bree: 'nod' }, log: "Sat Mar 27, 4:12 PM. Nodded to Bree on the Tau steps. She didn't nod back." },
        blocks: [
          { t: 'p', text: "He nodded to her." },
          { t: 'p', text: "Bree looked at him. She looked at him for a full second, steadily, with the two cups in her hands, and her head did not move at all." },
          { t: 'p', text: "In two and a half months Bree Novak had answered every single thing he had ever offered her, a word, a nod, initials with the dots. She did not answer this. She turned around with the cups and went back up the steps and into the house, and the screen door clapped once behind her." }
        ] }
    ] },
    { t: 'p', text: "Sully opened his water and did not drink it. Tack had taken his hands out of his jacket. Somewhere behind them the cornhole had stopped, and nobody had noticed when." },
    { t: 'card', kind: 'time', text: "4:18 PM" },
    { t: 'p', text: "The screen door opened again and Kelsey came out." },
    { t: 'p', text: "She came out with Bree a half-step behind her and walked to the top of the porch steps and came down three of them and sat on the third step from the bottom, in the middle, and Bree sat down beside her. Bree put one of the red cups into Kelsey’s hand. Kelsey held it on her knee. She did not drink from it." },
    { t: 'p', text: "She had no scarf on. No yellow scarf wound twice, no sky-blue house scarf, no straw hat with a yellow ribbon. She was in a plain gray hoodie with nothing written on it and the hood down, and jeans, and her hair back, and the new bangs, and she had been crying, earlier, for a long time, and had finished. He could see that from the lawn. He knew her face well enough to see where the crying had been, the way you can tell where a puddle was on a sidewalk after it has dried." },
    { t: 'p', text: "Her face was set. He had seen it set like this before, on a court, in serve-receive, on her toes, with the other side’s best hitter at the line and the whole gym gone quiet: not angry, not anything, just ready, everything in her pointed at one place where something was going to come down hard and fast." },
    { t: 'p', text: "She looked at him." },
    { t: 'choice', id: 's4e4c1_steps', style: 'action', prompt: "*She is on the third step. You are on the lawn.*", options: [
      { tag: 'Go to her', text: "Go up the walk to the bottom step.",
        fx: { flag: { s4e4Steps: 'go' }, log: "Sat Mar 27, 4:20 PM. Kelsey was on the Tau steps. I went up the walk to her." },
        blocks: [
          { t: 'p', text: "He walked up the front walk, between the two cornhole lanes, through the people who were not looking at him, and stopped at the bottom step." },
          { t: 'p', text: "Kelsey stood up. She came down two steps, to meet him, and stopped on the one above the bottom, so that she was still above him, a step up and close, looking down at him; and that was worse. It was a step. He had been taller than her since the night they met, and now he wasn’t. She was looking down at him from her own front steps, in front of her whole house." },
          { t: 'p', text: "He started to come up one." },
          { t: 'p', text: "“Stay there,” Kelsey said." },
          { t: 'p', text: "He stayed there." }
        ] },
      { tag: 'Wait', text: "Wait on the lawn for her to come down.",
        fx: { flag: { s4e4Steps: 'wait' }, log: "Sat Mar 27, 4:20 PM. Kelsey was on the Tau steps. I waited on the lawn for her." },
        blocks: [
          { t: 'p', text: "He stayed where he was, on the grass, with the water bottle in his hand. It was her house and her steps. He would not go up them unless she asked." },
          { t: 'p', text: "Kelsey put her cup down on the step beside Bree. She stood up and came down, all the way down, past Bree, off the last step and onto the walk, and across the grass to him, and the whole lawn watched her cross it. It was not far. It was eight or nine steps. Sixty people watched every one of them, and she knew it, and she walked them anyway with her chin up and her arms at her sides, like a walk to the service line." },
          { t: 'p', text: "She stopped a yard off." },
          { t: 'p', text: "“You were going to just *stand* there,” she said." }
        ] }
    ] },
    { t: 'p', text: "“How often does she call you, Wes?”" },
    { t: 'p', text: "Her voice was ordinary. That was the first thing. It was the voice for asking a waiter if they had a booth." },
    { t: 'p', text: "“Kels—”" },
    { t: 'p', text: "“No, I *know.*” She held up one hand, flat, not at his face, just up, the way she stopped a drill. “I know. I already asked you. Monday, in your kitchen, at your table, with your brothers, I asked you, and you looked right at me, and you said, *Most nights. Since before Christmas.*” She did not do his voice for it. She said it in her own, carefully, the way you carry something full. “You *told* me.”" },
    { t: 'p', text: "And then she said it again, and this time she said it to the lawn." },
    { t: 'p', text: "“YOU TOLD ME. I BELIEVED IT WAS FINE.”" },
    { t: 'p', text: "It went out over the grass and hit the street and came back off the houses across Third. A car going by slowed down. Upstairs, “Rude Boy” ended, and in the gap before the next song came on there was nothing on that lawn at all, no cornhole, no ice in a cooler, no one, just sixty people standing very still in the cold under a pale sky with their cups held in front of them like candles." },
    { t: 'p', text: "Then the next song started and nobody heard it." },
    { t: 'p', text: "“I said *thank you,*” Kelsey said. Quieter. All the way down, so that only the near people heard, and the near people were enough. “I put my hand on your *arm*. On the table. Where everybody could see. And I said, thank you for saying it like that.” Her mouth did something. “Like you’d given me a *present.* Like you’d wrapped it.”" },
    { t: 'p', text: "He said, “Kels, I—”" },
    { t: 'p', text: "“I wrote she’s the *best.*” She went right over him. Not loud yet; quick. “Bree put up my Formspring, and somebody asked, *does ur bf always take calls at midnight,* and I wrote back, *lol yes he has a study buddy who’s a vampire. she’s the best.*” She said the lol. She said it out loud, as a word, *lol*, and it was the worst sound he had ever heard her make. “On the *internet.* I wrote that on the *internet*, Wes. For *anybody*. I wrote it like a *joke*. I thought I was being *cool* about it.”" },
    { t: 'p', text: "Beside her on the step Bree had gone completely still, with both hands around her cup." },
    { t: 'p', text: "“You took her call in my parents’ *driveway.*” Kelsey’s voice went up a step. “In *Franklin*. In your *car*. The night I said it. The night I said it *first*, Wes, on my parents’ *porch*, and you took her call in my dad’s driveway at midnight, and the next morning you *told* me, at breakfast, with my *mom* there, and I ate *coffee cake* and said *poor thing.*” She laughed, one breath, no sound in it. “I said, poor thing, she works too hard, *tell her hi.*”" },
    { t: 'p', text: "He did not say anything. There was nothing in it he could say was wrong. It had all happened the way she said. He had told her every piece of it himself, and here they all were, every piece, laid out on her front walk in her own handwriting." },
    { t: 'p', text: "“And then yesterday Jordyn sends me a link.”" },
    { t: 'p', text: "Over by the porch, Jordyn’s flip phone closed with a small snap." },
    { t: 'p', text: "Kelsey did not take her phone out. Her phone was in her hoodie pocket and her hands were at her sides, and she did not need it; she had read every word of it yesterday afternoon in her loft, he could hear that she had, all of them, more than once. She said it to him from memory, the way you say back a play." },
    { t: 'p', text: "“She has a *chair*, Wes.” Bright, almost. Almost the announcer. “On your *porch*. People I have never *met* know she has a chair on your porch. *Commons, Tuesday and Thursday, twelve-fifteen. Set your watch.*” She tapped her own bare wrist, twice. “Set your *watch.* They know the *time*. And they call her the *Desk*.” She looked past him, at Rhett, at Teo, at the sky-blue collars, and back. “Your *brothers*. I stood in your *yard* and asked, am I something, and somebody gave me a name so I wouldn’t feel left *out*, and I was so *happy*. I was the *Girlfriend*. Capital *G*.”" },
    { t: 'if', cond: "f.s4e4Morning === 'ask'", then: [
      { t: 'p', text: "“And this morning you texted to ask if you could *come.*” Her voice cracked straight across the middle of the word and she went right on over the crack. “You asked if you could *come.* To *this.* Like *I’m* the one you have to *ask.*”" }
    ] },
    { t: 'if', cond: "f.kilroysDance === true", then: [
      { t: 'p', text: "Then, lower, as if she had come to the part she had not meant to say out loud and had decided to say it anyway:" },
      { t: 'p', text: "“I *left*, Wes. Thursday. I left at twelve-thirty because I had an eight o’clock. I put my hands on your chest, right here—” she did not touch him; she put her own two hands flat on her own chest, on the gray hoodie, to show where— “and I pushed you back in. I *left* so you could be *twelve*. I said, go. Be twelve.” She took her hands down. “And you *danced* with her.”" },
      { t: 'p', text: "“It was one song—”" },
      { t: 'p', text: "“There’s a *picture*. You can’t even see your faces in it.” Her chin was shaking and she held it still by main force, the way she held a dig on a ball that had no business being dug. “I didn’t *need* your faces.”" }
    ] },
    { t: 'p', text: "He opened his mouth and she saw what was in it before he got there." },
    { t: 'p', text: "“And don’t say Reid’s fine with it.” Fast and flat, a hand up again. “Don’t. You said it Monday. You said it *Tuesday*. I know Reid’s fine with it. Reid’s *great* with it. *Everybody’s* fine with it.” She swallowed. “Everybody’s fine with it but me.”" },
    { t: 'p', text: "He shut his mouth. That had not been what he was going to say. He did not know any longer what he had been going to say." },
    { t: 'p', text: "Kelsey looked around her, then, for the first time. She turned her head and looked at the lawn: at Callie with the camera she was not winding, at Tori in the doorway with the clipboard, at the cornhole lanes and the cups and the faces carefully turned the other way, at the banner with the yellow run on the N. At her house. She looked at all of it, slowly, left to right, the way you look at a room after a party, and when she looked back at him she had gone quiet again, very quiet, and that was worse than the yelling." },
    { t: 'p', text: "“Everybody could see it,” she said." },
    { t: 'p', text: "She said it almost kindly, as if she were explaining it to him, as if he might be the one who didn’t know." },
    { t: 'p', text: "“Everybody on this whole street could see it. Everybody on that *board* could see it. Your brothers could see it, they made her a *chair*. Jordyn could see it at seven in the morning. People I don’t *know* could see it.” Her voice was going, thinning out, a radio station on a long drive. “Everybody could see it but me. And I *let* them. I let them watch me not see it.” She pressed her lips together. “I walked around for a whole *month* not seeing it, being so nice, *tell her hi*, *hi, Desk, in person*, and they all watched me do it. On my *steps*. In front of my *house*.”" },
    { t: 'p', text: "“Kels.” He said it as gently as he had ever said anything. “I never lied to you.”" },
    { t: 'p', text: "“I *know* you didn’t!”" },
    { t: 'p', text: "It came out of her at full volume, and it broke halfway, and she did not stop for the break. “I *know*! That’s the— you didn’t *lie*. I can’t even stand here and call you a *liar*, because you’re *not* one, you *told* me, you told me *everything*, and I said *thank you*. I said *okay*. I *believed* it was fine.” She hit her own chest once with the flat of her hand. “So it’s *mine*. You get that? There’s nobody to *blame*. It’s all *mine*. I did it to *myself*, in front of *everybody*, with my *eyes open*.”" },
    { t: 'p', text: "She stopped. She breathed. Behind her on the step Bree was looking at her knees." },
    { t: 'p', text: "In the front window the two men at the CBS desk were gone, and there was the arena in Salt Lake City, the whole bowl of it, and the teams coming out of the tunnels onto the floor in their warmups, and nobody on the lawn was watching it." },
    { t: 'p', text: "When Kelsey spoke again her voice was steady. She had found the line and she was standing on it." },
    { t: 'p', text: "“So it’s her or me, Wes.”" },
    { t: 'p', text: "Nobody on the lawn moved." },
    { t: 'p', text: "“The lunches. The chair. The calls.” One, two, three, like a rotation. “Stop. Or I’m done.”" },
    { t: 'p', text: "He knew what she was asking. He knew exactly; she had said it as plainly as anyone had ever said anything to him. She was asking him to stop being Caroline Whitlock’s friend. Not to see her less. To stop. And there was a word that would end this, one word, a short one, and he could feel exactly where it was in his mouth, behind his teeth, waiting." },
    { t: 'p', text: "He could not say it, because it was not true. He was not going to stop. You did not drop a friend because a message board had found out where she sat. You did not drop the one person who had sat on a stairwell with you, the worst night of your year, because a stranger with a flip phone had taken a picture of a sweatshirt. He loved Kelsey. He loved her standing here in front of her whole house telling him the truth about himself, loud. And Caroline was his friend. Both of those things were true at the same time, and he had never once in his life said yes to a thing that wasn’t, and he was not going to start on these steps." },
    { t: 'choice', id: 's4e4c2_refusal', style: 'dialogue', prompt: "*Her or me.*", options: [
      { tag: 'Both', text: "“I’m not going to stop being her friend. I love you. Both of those are true.”",
        fx: { flag: { s4e4Refusal: 'both' }, log: "Sat Mar 27, 4:29 PM. Kelsey said her or me. I said I wouldn't stop being Caroline's friend, and that I love her. Both true." },
        blocks: [
          { t: 'p', text: "“I’m not going to stop being her friend,” he said. Not loud. Just to her. “I love you. Both of those are true.”" },
          { t: 'p', text: "Kelsey looked at him as if he had said it in another language and she had understood every word." },
          { t: 'p', text: "“*Both,*” she said. She nodded, slowly, writing it down. “Okay. *Both.*” Her face went, then, all at once, the whole set of it, like a net coming down. “Then you can have *both* somewhere *else.*”" }
        ] },
      { tag: 'Plain', text: "“No, Kels. I won’t stop being her friend. And I love you.”",
        fx: { flag: { s4e4Refusal: 'plain' }, log: "Sat Mar 27, 4:29 PM. Kelsey said her or me. I said no, I won't stop being Caroline's friend. And I love her." },
        blocks: [
          { t: 'p', text: "“No, Kels.” He said it kindly, because there was no other way he knew how to say anything to her. “I won’t stop being her friend. And I love you.”" },
          { t: 'p', text: "Kelsey looked at him a long second." },
          { t: 'p', text: "“*And,*” she said. She turned her head to Bree, on the step, as if Bree might want to hear this, as if it were a call she wanted reviewed. “‘*And.*’ He says *and*.” She turned back, and her face went, then, all at once, the whole set of it, like a net coming down." }
        ] },
      { tag: 'Sorry', text: "“I’m sorry. I can’t do that. I love you.”",
        fx: { flag: { s4e4Refusal: 'sorry' }, log: "Sat Mar 27, 4:29 PM. Kelsey said her or me. I said I'm sorry, I can't do that, and that I love her." },
        blocks: [
          { t: 'p', text: "“I’m sorry,” he said. “I can’t do that. I love you.”" },
          { t: 'p', text: "Something went across her face at the first word, fast, like a hand." },
          { t: 'p', text: "“Don’t.” Very low. “Don’t you be *sorry* at me. On my *steps.*” Her face went, then, all at once, the whole set of it, like a net coming down. “Don’t you *dare* be sorry at me on my *steps.*”" }
        ] }
    ] },
    { t: 'p', text: "There was no voice left in her for the last of it. It came out with nothing under it at all, the way a word comes out at the end of a very long day of yelling at a game, just the shape of the word and some air." },
    { t: 'p', text: "“Then go be her *friend*.”" },
    { t: 'set', fx: { flag: { ultimatumRefused: true } } },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) >= 3", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': -3 } } } ], else: [ { t: 'set', fx: { setStat: { 'kelsey.bond': 0 } } } ] },
    { t: 'if', cond: "(s['kelsey.trust'] || 0) >= 5", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': -5 } } } ], else: [ { t: 'set', fx: { setStat: { 'kelsey.trust': 0 } } } ] },
    { t: 'p', text: "She turned around and handed Bree the red cup. She did it carefully, the way she did everything with her hands even now: she put it into Bree’s fingers and waited until Bree had it. Then she came down the steps past him, past his shoulder, close enough that her sleeve touched his jacket, and he heard it start in her as she passed, the sob, from somewhere low, the sound a kid makes when it has been holding it in through a whole church service and the doors have finally opened." },
    { t: 'p', text: "She went down the walk between the cornhole lanes with her arms wrapped round herself and her face in it, sobbing out loud, the whole length of the lawn, and out onto the sidewalk, and turned west, up Third Street, and kept going." },
    { t: 'p', text: "Nobody stopped her. People got out of her way." },
    { t: 'p', text: "Bree did not follow her. Bree sat on the third step with two red cups, one in each hand, and looked at Wes, and it was the worst look of the day. It was not angry. He would have known what to do with angry. It was the look of somebody who had initialed something with the dots, in good faith, and was only now reading what was on the other side of the page." },
    { t: 'p', text: "By the near lane Callie Duvall stood with her mouth open and the camera hanging from her hand by its strap. She was not crying. Callie cried at a sunset, at a song, at an X on the back of somebody’s hand. She only cried at the happy things. She was not crying now." },
    { t: 'p', text: "By the porch, Jordyn had her flip phone open again, low, at her hip, and her thumb was moving." },
    { t: 'p', text: "In the front window, behind the glass, two men in a circle at center court in Salt Lake City leaned in, and the ball went up." },
    { t: 'p', text: "Teo was at his shoulder. Wes had not seen him come. Teo did not touch him and did not look at him; he looked up the street, where she had gone." },
    { t: 'p', text: "“Go if you’re going,” Teo said." }
  ],
  next: 'third_street'
});
