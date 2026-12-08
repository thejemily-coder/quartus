// S4E02 friday — "Net" — TIER-1 (Group C hosting A's call #59). Fri Mar 19, 9:10 AM - 11:35 PM CDT. The condo -> a sand court behind a
// hotel -> the condo -> the third-floor landing of the outside stairs. Breakfast: the freckles he counted while she slept, the number
// told, a couch pillow (last_night continuity). THE NET: there was no net, so she found one (a sand court behind a hotel, claimed with
// the confidence of someone who has paid for it; she has not). Day three on Saturday's list, four days late. s4e2m12_team: kelsey
// [canon] / callie (Callie and Sully's side; she spikes on him) / ref (she cites him for "*bias*"). Shayna keeps score on the back of
// the schedule; Kelsey's side wins on every road; Callie cries when they win (on every road). Rhett from the sand: "The *Girlfriend*
// has *spiked* on a *civilian.*" (DEVIATION: the sheet has "*Ma'am*"; ma'am is the house's word for Caroline (s4e1c11) and Kelsey is
// standing right there; Rule 6 / "the brothers call Caroline nothing" wins.)
// THE ALBUM'S COMMENTS (61 photos): Lincoln, Isaiah, Pam Arnett, Tori. The absences (Caroline, Dani) are NOT named; the page lists who
// commented and lets it sit. Carry-forward texture: s4e2Tuesday (La Vela's three best / Bree's wounded "tuesday: classified"),
// s4e2Cart 'ride' (the photo of the week).
// CALL #59, 11:20 PM, Kelsey asleep. Careful, sober, funny-normal; both deliberately ordinary and both know it. s4e2m11_opener: sunburn
// [canon] / hey / upright. Her answer on every road: "The desk is upright and has been drinking water at intervals." Indoors at Beaver
// Creek (a mudroom of boots; no explanation). Butler: Mr. Halloran had money on UTEP; the desk is pleased. NEITHER MENTIONS WEDNESDAY
// (or Thursday's unanswered text). "Did Kelsey find a net?" "She found a net." "Of course she did." (warm; no jealousy).
// "Good night, Kincaid." No "Wes". calls.count +1 (#59). No other stat.
PART('friday', {
  title: "Net",
  location: "Panama City Beach · a sand court behind a hotel; the condo; the outside stairs",
  time: 'Fri Mar 19, 2010 · 9:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had woken up first, at seven, with the light coming in white round the edges of the blinds, and she had been asleep on her back with one arm flung up over her head and her mouth a little open, and he had lain on his side and counted the freckles across her nose. They had come out all week. On Saturday there had been a few. Now there was a whole weather system, from one cheekbone across the bridge to the other, and he had counted them twice to be sure, because she would ask how he knew." },
    { t: 'p', text: "He told her at breakfast. The house was at the long glass table in various states of peeling, eating Shayna’s Friday, which was pancakes, according to the sheet." },
    { t: 'p', text: "“Forty-one,” he said." },
    { t: 'p', text: "Kelsey looked up from her pancakes. “Forty-one *what.*”" },
    { t: 'p', text: "“Freckles. Across your nose. I counted.”" },
    { t: 'p', text: "Callie put both hands over her heart. Bree, without a word, raised her camera. Kelsey looked at him for one long second with her fork in the air, and then reached behind her to the couch without looking and came back with a throw pillow and hit him in the face with it, hard, the full swing, the way she served." },
    { t: 'p', text: "“You don’t *count* a girl’s *freckles,* bud,” she said, “*while she’s asleep.*” She hit him again. “That’s *surveillance.*” And then, putting the pillow down, quieter, pleased, to her pancakes: “Forty-one. That’s *so* many.”" },
    { t: 'p', text: "“It’s a pledge class,” said Shayna." },
    { t: 'p', text: "“It’s exactly my pledge class,” said Kelsey, delighted, and ate a pancake about it." },
    { t: 'card', kind: 'location', text: "Behind a hotel on Front Beach Road · 11:00 AM" },
    { t: 'p', text: "There had been no net. Bree had looked on the internet on Saturday, and the condo did not have one, and the public beach did not have one, and day three of Kelsey’s week had come and gone on Monday with a pool deck and a belly flop instead, and nobody had mentioned it, and Kelsey had not forgotten. Kelsey did not forget a plan. She moved it." },
    { t: 'p', text: "On Thursday, coming back from the pier, she had seen it from the beach road: behind a tall white hotel, between its pool and the dune, a sand court with a net up, a real one, white tape lines held down with stakes, nobody on it. She had not said anything. She had filed it." },
    { t: 'p', text: "At eleven on Friday she walked the whole house there down the beach in a line, with Teo at the back counting, and up a set of wooden steps that said HOTEL GUESTS ONLY, and across the pool deck past a lifeguard who opened his mouth and then looked at her face and shut it, and onto the court, and stood in the middle of it in the yellow suit and the hat, and turned round to them all with her arms out." },
    { t: 'p', text: "“I *said,*” said Kelsey, “I’d find a net.”" },
    { t: 'p', text: "“Is this *ours?*” said Callie, in a whisper." },
    { t: 'p', text: "“It’s ours *now.*” Kelsey took the hat off and hung it on the net post as if it had always hung there. She had the confidence of someone who had paid for the court and kept the receipt, and nobody on that pool deck, it turned out, wanted to be the person who asked to see it. “Okay. *Teams.*”" },
    { t: 'p', text: "Shayna sat down cross-legged in the sand at the side of the court and took the schedule out of her back pocket, folded in four, and turned it over to the blank back, and clicked a pen. “I’ll keep score,” she said. “Somebody has to be impartial.”" },
    { t: 'p', text: "“You’re not *impartial,*” said Rhett. “You’re *her* pledge sister.”" },
    { t: 'p', text: "“I’m impartial about *volleyball,*” said Shayna. “I don’t care about it at all.”" },
    { t: 'choice', id: 's4e2m12_team', style: 'action', prompt: "*Kelsey is standing at the net. Teams.*", options: [
      { tag: 'Captain', text: "Kelsey’s team.",
        fx: { flag: { s4e2M12: 'kelsey' }, log: "Fri Mar 19. Kelsey found a net. I played on her team." },
        blocks: [
          { t: 'p', text: "He went and stood beside her. She did not even look at him; she put her hand out flat behind her and he slapped it, the way they did on Wednesday nights at Wildermuth, and she said “*Bree,*” and Bree came too, and that was them: the captain, the setter, and a catcher." },
          { t: 'p', text: "Across the net were Callie, who had never played, and Sully, who had played in eighth grade and been told to stop, and Rhett, who claimed a summer of beach volleyball at Lake Michigan that nobody had witnessed. Teo was line judge, by temperament." },
          { t: 'p', text: "It was not close. Kelsey played the way she had played in the championship in February, only barefoot, only laughing, with her hair in a knot and sand to the knee, calling every ball before it came over, *mine, mine, YOURS bud,* and Bree set her the way Bree had set her since September, without looking, the ball just there in the air above the tape where Kelsey’s hand would be, and Kelsey went up and hit it." },
          { t: 'p', text: "She hit it straight down at Rhett’s feet. Rhett lay in the sand where he had dived for it, too late, and lifted his fist to his mouth." },
          { t: 'p', text: "“This is Rhett Strand,” he said into it, from the ground, “reporting live from a court we do not own. The *Girlfriend* has *spiked* on a *civilian.*”" }
        ] },
      { tag: 'Callie & Sully', text: "Callie and Sully’s team.",
        fx: { flag: { s4e2M12: 'callie' }, log: "Fri Mar 19. Kelsey found a net. I played against her, with Callie and Sully." },
        blocks: [
          { t: 'p', text: "He went and stood with Callie and Sully, because they had been picked last and Callie’s face had started to go." },
          { t: 'p', text: "Kelsey looked at him across the net for a long moment with an expression he had seen on her before only on Wednesday nights, in the gym, at people from the Kelley school. “Oh,” she said. “Oh, *okay.* Okay, bud.” She put her hand out flat behind her without looking, and Bree slapped it, and Teo, who had been going to be line judge, was conscripted." },
          { t: 'p', text: "It was close for exactly as long as she let it be. Then Bree set her a ball above the tape without looking, the way Bree had set her since September, and Kelsey went up and hit it straight down at him. It hit him in the chest. It made a noise like a door." },
          { t: 'p', text: "Rhett, on his side, lifted his fist to his mouth. “This is Rhett Strand, reporting live from a court we do not own. The *Girlfriend* has *spiked* on a *civilian.*”" },
          { t: 'p', text: "“He’s not a civilian,” said Kelsey, landing. “He’s a *defector.*”" }
        ] },
      { tag: 'Ref', text: "Ref.",
        fx: { flag: { s4e2M12: 'ref' }, log: "Fri Mar 19. Kelsey found a net. I refereed. She cited me for bias." },
        blocks: [
          { t: 'p', text: "He said he would ref, because somebody should, and because it meant standing at the net post next to her hat, and Kelsey looked at him as if he had betrayed the sport and then took Bree and Teo and went to her side." },
          { t: 'p', text: "He was a bad ref. He called a ball out that was in, against Callie, and Callie cried; and he called a ball in that was out, for Kelsey, and Kelsey, who had hit it, came up to the net and pointed at him." },
          { t: 'p', text: "“That was *out.*”" },
          { t: 'p', text: "“It was in.”" },
          { t: 'p', text: "“It was out, and you *know* it was out, and you called it in because you *like* me.” She turned to Shayna on the sideline. “I want it entered. The ref is cited for *bias.*”" },
          { t: 'p', text: "Shayna wrote something on the back of the schedule. It was the word BIAS, with an arrow. Two points later Bree set Kelsey a ball above the tape without looking and Kelsey hit it straight down at Rhett, and Rhett lay in the sand and lifted his fist to his mouth: “The *Girlfriend* has *spiked* on a *civilian.*”" }
        ] }
    ] },
    { t: 'p', text: "Kelsey’s side won. It won twenty-one to nine, then twenty-one to fourteen, because she got bored and started serving underhand, and on the last point she ran the length of the court in the sand with her arms up and jumped on him and nearly took them both into the net." },
    { t: 'p', text: "Callie cried. She cried sitting in the sand with the disposable camera in both hands, winding it with her thumb and crying, *zzzt, zzzt.* “I’m just so *happy,*” she said, to Sully, who had sat down beside her and was patting her back in small careful circles like a man burping a baby. “She found a *net.* She *said* she would and she *did.*”" },
    { t: 'p', text: "Shayna folded the schedule in four and put it back in her pocket with the score on the back of it, and said “Day three,” to nobody, and made a little check in the air with her pen." },
    { t: 'card', kind: 'location', text: "The condo · 5:15 PM" },
    { t: 'p', text: "By Friday the album had sixty-one photographs in it. Bree added to it every night from the laptop on the glass table, with the care of a museum, and every night the house gathered behind her chair to watch the new ones go up and argue with the captions." },
    { t: 'if', cond: "f.s4e2Tuesday === 'lavela'", then: [
      { t: 'p', text: "Tuesday’s were the best of it, and everybody said so. Thomas Drive, the lights, a room so loud you could see it in their faces. Kelsey on his back on a dance floor at one in the morning, both of them in sunglasses indoors, both of them laughing at something off the edge of the frame that nobody could now remember. Bree had captioned it *rules are rules.*" }
    ], else: [
      { t: 'p', text: "There was nothing in it from Tuesday night. In its place, between Tuesday afternoon and Wednesday morning, Bree had put a photograph of a black square, which she had taken of the inside of her lens cap, and captioned *tuesday: classified,* and every time anyone scrolled past it she said, “I’m *wounded,*” to the room in general." }
    ] },
    { t: 'if', cond: "f.s4e2Cart === 'ride'", then: [
      { t: 'p', text: "And there was Wednesday’s, the one Bree had already declared the photograph of the week: Kelsey at the wheel of a golf cart nobody owned, green to the eyebrows, laughing with her head thrown back, and him on the back bench facing the wrong way with his arms straight up like a man on a roller coaster." }
    ] },
    { t: 'p', text: "He was on the couch with the phone. Kelsey was lying across the couch with her head in his lap and her feet on Callie, reading the comments upside down off his screen, and reading them aloud, in voices." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'photo', from: 'Bree Novak', album: 'PCB 2K10', text: "PCB 2K10 (61 photos)", time: 'Today at 4:58pm', likes: ['Kelsey Arnett', 'Callie Duvall', 'Shayna Briggs', 'Rhett Strand', 'Teo Villarreal'],
        comments: [
          { from: 'Lincoln Zhou', text: "who let rhett near a microphone", time: 'Wednesday at 11:02pm' },
          { from: 'Isaiah Booker', text: "floor guy on a beach. i see you", time: 'Thursday at 7:40am' },
          { from: 'Pam Arnett', text: "BEAUTIFUL!!! wear sunscreen", time: 'Thursday at 6:15pm' },
          { from: 'Tori Halvorsen', text: "ur so cute it’s illegal", time: 'Today at 1:33pm' }
        ] }
    ] },
    { t: 'p', text: "“*Who let Rhett near a microphone,*” Kelsey read, in a flat Lincoln voice, precise, and Rhett, from the kitchen, said “*Nobody* lets me, I just *am*.” “*Floor guy on a beach,*” she read, low and dry, and then, “That’s *mine,* *why* does everybody keep—” and then, in a voice she had plainly been doing since she was six, high and bright and from the school office: “*Beautiful!!! Wear sunscreen.*” She let the phone fall onto her chest. “Three exclamation points. Linds set her up an account. She’s been on Facebook for *seven weeks.* She doesn’t *text,* but she *comments.*”" },
    { t: 'p', text: "“*Ur so cute it’s illegal,*” said Callie, from the other end of the couch, from memory, with her hand on her heart. “Tori’s *right.* It *is.*”" },
    { t: 'p', text: "Sixty-one photographs, and four comments, and Kelsey’s mother had used three exclamation points. That was everybody." },
    { t: 'card', kind: 'location', text: "The outside stairs, third-floor landing · 11:20 PM" },
    { t: 'p', text: "Kelsey was asleep by eleven. The court had taken it out of her, all of it, the way a match did; she had come in from the balcony at half past ten and lain down crossways on the worst bed in Florida in the A-D-Tau T-shirt and said “Five minutes,” and gone, with the lamp on and one arm hanging off the side." },
    { t: 'p', text: "He was on the landing at the top of the outside stairs when it rang. The landing was concrete and still warm from the day, with a yellow bulb over the condo door that every moth on Front Beach Road had heard about, and from it you could see down the stairs to the shell lot and the Sienna and the Civic side by side under the one streetlight, and over the roofs to a slice of black Gulf." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Fri 11:20 PM' }
    ] },
    { t: 'p', text: "It rang twice. He let it ring twice. He did not know why, and then he did know, a little: it was the first time since Wednesday, and some part of him wanted it to be an ordinary phone, ringing an ordinary number of times." },
    { t: 'choice', id: 's4e2m11_opener', style: 'dialogue', prompt: "*Corrections Desk. The first time since Wednesday.*", options: [
      { tag: 'Report', text: "“The correspondent reports a sunburn and nothing further.”",
        fx: { flag: { s4e2M11: 'sunburn' }, log: "Fri Mar 19. The desk called. I reported a sunburn and nothing further." },
        blocks: [
          { t: 'p', text: "“The correspondent reports a sunburn,” he said, “and nothing further.”" },
          { t: 'p', text: "There was a pause on the line, the length of a person deciding to be glad of something." }
        ] },
      { tag: 'Hey', text: "“Hey.”",
        fx: { flag: { s4e2M11: 'hey' }, log: "Fri Mar 19. The desk called. I said hey." },
        blocks: [
          { t: 'p', text: "“Hey.”" },
          { t: 'p', text: "It came out exactly as plain as he had meant it to, which was very plain, and he heard her hear how plain it was." }
        ] },
      { tag: 'Upright', text: "“Is the desk upright?”",
        fx: { flag: { s4e2M11: 'upright' }, log: "Fri Mar 19. The desk called. I asked if the desk was upright." },
        blocks: [
          { t: 'p', text: "“Is the desk upright?”" },
          { t: 'p', text: "A pause, short, in which he could hear her decide that it was a fair question and that she would answer only the question." }
        ] }
    ] },
    { t: 'p', text: "“**The desk is upright,**” she said, “**and has been drinking water at intervals.**”" },
    { t: 'p', text: "Her voice was her voice. It was the desk at its most ordinary, at its Tuesday-lunch pitch, every word set down square, and it was so carefully ordinary that he could hear the care, the way you can hear somebody walking very evenly across a floor that creaks." },
    { t: 'p', text: "“Where are you?”" },
    { t: 'p', text: "“**Indoors. In what the family calls the boot room. There are a great many boots in it, Kincaid. The desk has counted them. There are thirty-one pairs.**”" },
    { t: 'p', text: "“Sully’s on thirty-five.”" },
    { t: 'p', text: "“**Then the desk is behind Sully,**” she said. “**That is as it should be. Give Sully the desk’s regards. Give him thirty-five of them.**”" },
    { t: 'p', text: "“He’ll say the number back.”" },
    { t: 'p', text: "“**The desk would expect nothing less.**”" },
    { t: 'p', text: "He told her about the day. He told it the way you tell a sports score, in order: the morning, the sand, the hat, Shayna keeping the book on the back of the schedule. He saved the best part and never got to it. She listened the way she listened to anything he filed, without interrupting, and at the end she made the small sound she made at clean copy." },
    { t: 'p', text: "“**Butler won,**” she said." },
    { t: 'p', text: "“You heard.”" },
    { t: 'p', text: "“**The desk was at dinner with a man who had money on UTEP.**” A pause, very slight. “**Mr. Halloran. He had a great deal to say about Butler at dinner, and none of it was about the basketball. The desk was extremely supportive.**”" },
    { t: 'p', text: "“How supportive.”" },
    { t: 'p', text: "“**The desk passed him the potatoes,**” she said, “**with tremendous sympathy.**” And then, pleased, a little lower, as if it were for the record only: “**Privately, the desk was very pleased about Butler.**”" },
    { t: 'p', text: "He laughed. It was a good laugh, the ordinary kind, on a landing in Florida with the moths going round the bulb, and he heard her hear it, and something on her end eased a notch." },
    { t: 'p', text: "Then there was a pause." },
    { t: 'p', text: "It was not a long pause. It was about the length of a breath taken to say something, and then not used. He heard her take it. He had taken one himself a second before, he realized, and not used it either. They sat in it together, eight states apart, each with a sentence ready, neither saying it." },
    { t: 'p', text: "“**The desk has been drinking water,**” she said, at last, “**at intervals.**”" },
    { t: 'p', text: "“You said.”" },
    { t: 'p', text: "“**The desk is being thorough.**”" },
    { t: 'p', text: "And they went on. It was an ordinary call. They made it one. He asked about the snow, and she told him it was still there; she asked about the sunburn, and he told her it was on the backs of his knees, where nobody had thought to put sunscreen, and she said the backs of the knees were the most neglected territory in the human body and that she had always thought so. It was easy. It was very nearly easy." },
    { t: 'p', text: "“**Did Kelsey find a net?**”" },
    { t: 'p', text: "She asked it the way she asked about anything she wanted to know, straight, and warm, with her whole attention on it. He could hear that she wanted to know." },
    { t: 'p', text: "“She found a net.”" },
    { t: 'p', text: "“**Of course she did.**” And she was smiling; he could hear that too, the shape it put on the words. “**Of course she did. Tell her—**” She stopped, and he waited, and she thought better of whatever the desk had been about to send, and sent something plainer. “**Good for her.**”" },
    { t: 'p', text: "“I’ll tell her.”" },
    { t: 'p', text: "“**Good night, Kincaid.**”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The screen said *9:12.* He sat on the top step under the bulb with the phone on his knee and the moths going round. It had been a normal call. It had been a good one. That was what it was supposed to be, and that was what it had been, and he put the phone in his pocket and went in." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'card', kind: 'time', text: "11:35 PM" },
    { t: 'p', text: "Kelsey was still crossways on the bed with the lamp on and her arm hanging off the side, exactly as he had left her, and her hat hanging on the bedpost. He lifted her arm and put it back on the mattress, and she frowned in her sleep and said, very clearly, to nobody, “*Twenty-one to nine,*” and was asleep again before he had laughed." },
    { t: 'p', text: "He turned her the right way round, which took some doing, and turned the lamp off, and lay down beside her, and she found him in the dark without waking and put her face in his neck." }
  ],
  next: 'last_day'
});
