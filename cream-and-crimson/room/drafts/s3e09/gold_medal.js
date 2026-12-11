// S3E09 gold_medal — "Twenty-Four Seconds" (Group D). Sun Feb 28, 3:15 - 6:10 PM, the Kincaid den (the Spit game comes up from the
// basement and goes on in the intermissions). Heat 0; nothing sexual in the house.
// VERIFIED ONLY: puck drop 3:15 PM Eastern; Canada and the United States, for gold, in Vancouver; the U.S. pulls its goalie and ties
// it with twenty-four seconds left; Canada wins in overtime; the room says "Crosby". NO OT clock, no scorer of the tying goal, no
// network, no period scores; the Games close "that night", no time.
// e9m10_bet (teddyBet usa|canada|bank; goldGame). Second intermission: PAM CALLS (she never texts) and yells at him about the power
// play like he is one of hers; "Put Kelsey on. —No, put your *mom* on."; Ellen takes the phone to the kitchen for eleven minutes.
// pamEllen (they already have each other's numbers; nobody can say when). kelsey.family +1 (clamp 12; the E9 stop).
// Lincoln, text: "Report: did the quorum's manager make a good impression. I have a rubric." e9m7_rubric (rubricReply exceeds|teddy|
// ellen), replies verbatim. Thread 'Lincoln' (S1E10's; FOOTNOTES is Immy's). Kelsey's lines short, in B's register. Jim: "Hm!" and
// "Good game," meaning both teams. Teddy lies flat on the carpet (sunday_dinner picks it up). Ellen moves dinner to 6:30 like a ruling.
PART('gold_medal', {
  title: "Twenty-Four Seconds",
  location: "The Kincaid house, Carmel · the den",
  time: 'Sun Feb 28, 2010 · 3:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "3:15 PM" },
    { t: 'p', text: "Canada and the United States, for gold, in Vancouver, at a quarter past three on a Sunday in Carmel, with the sound up." },
    { t: 'p', text: "His father had the chair; nobody had ever had to be told whose chair it was. Teddy was on the carpet in front of it with his back against his father’s shins and the clipboard on his knees, ruled fresh for the occasion: SHOTS, HITS, PENALTIES, and a column at the end headed FEELINGS. His mother was on the couch with her reading glasses on and a stack of papers she was not going to grade. Nora had the other end of the couch, sideways, with her knees up. The cards had come up from the basement in Kelsey’s coat pocket, and Kelsey was on the floor by the coffee table with her taped hand held up by her shoulder out of harm’s way, dealing Spit to Teddy across the carpet for the intermissions, in advance." },
    { t: 'p', text: "Teddy took a dollar out of his jeans and held it up without looking away from the screen, where men were skating in circles in front of a lot of red." },
    { t: 'p', text: "“Bets,” he said. “Wes. You first. You’re oldest present.”" },
    { t: 'choice', id: 'e9m10_bet', style: 'dialogue', prompt: "*Teddy, holding up a dollar like a warrant.*", options: [
      { tag: 'USA', text: "“USA. A dollar.”",
        fx: { flag: { teddyBet: 'usa', goldGame: true } },
        blocks: [
          { t: 'p', text: "“USA,” Wes said. “A dollar.”" },
          { t: 'p', text: "Teddy wrote it down. Then he wrote his own name under it and, after a visible struggle, CANADA." },
          { t: 'p', text: "“Ted,” said his mother, over the papers." },
          { t: 'p', text: "“Somebody has to be smart,” said Teddy. “It can’t just be feelings.”" }
        ] },
      { tag: 'Canada', text: "“Canada. A dollar.”",
        fx: { flag: { teddyBet: 'canada', goldGame: true } },
        blocks: [
          { t: 'p', text: "“Canada,” Wes said. “A dollar.”" },
          { t: 'p', text: "Teddy turned all the way round on the carpet to look at him. He looked at him for some time." },
          { t: 'p', text: "“In *this* house?”" },
          { t: 'p', text: "He wrote it down anyway, in very small letters, as if it might be read in a court later. Then he wrote USA under his own name in capitals so large they took two lines." }
        ] },
      { tag: 'Bank', text: "“I’m the bank.”",
        fx: { flag: { teddyBet: 'bank', goldGame: true } },
        blocks: [
          { t: 'p', text: "“I’m the bank.”" },
          { t: 'p', text: "Teddy considered this. Then he tore a sheet off the back of the clipboard and tore it into strips with great care and passed them up, with a pen, one at a time." },
          { t: 'p', text: "“IOUs,” he said. “The bank writes IOUs. Everybody gets one.” Teddy, USA. Kelsey, USA (“*Obviously,* bud”). Nora, Canada, “because somebody in this family has to be contrary and it’s been decided.” Wes wrote all three, and signed them *The Bank,* and Teddy checked the signatures." }
        ] }
    ] },
    { t: 'p', text: "Kelsey watched hockey the way she watched everything with a ball or a puck in it, which was with her whole body and no volume control. She had never cared about hockey in her life, and by the eighth minute she had opinions about a defenseman. “He’s *late,*” she told the television. “He’s late every *time.* Get there *first,* sir.” His father looked down at her from the chair, over his glasses, once, with an expression Wes could not read at first and then could: it was the face he made at a resident who had got a diagnosis right before he had." },
    { t: 'card', kind: 'time', text: "Second intermission" },
    { t: 'p', text: "The second period ended with the United States down one and Teddy entering FEELINGS in pencil, hard. Kelsey and Teddy went straight to the Spit. His father got up to stretch, which he did like a man inspecting a ceiling." },
    { t: 'p', text: "Wes’s phone went off on the coffee table." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Pam Arnett', items: [
      { from: 'Pam Arnett', text: "Pam Arnett · incoming call", time: '4:58 PM' }
    ] },
    { t: 'p', text: "He picked it up and said, “Hi, Mrs.—” and got no further." },
    { t: 'p', text: "“Are you *watching* this?” Pam said. Behind her was a whole living room in Franklin: a television at the same game a half-second off, Travis yelling about something, a baby, the beagle. “Wes. *Are you watching this.*”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“The power play. Every time they get a man up they pass it around like it’s a *casserole.* Somebody has to *shoot* it. Rick says they’re being patient. I said Rick, patient is for the *doctor’s office.*” A muffled sound that was Rick saying something short. “He agrees with me. Tell your *father*—”" },
    { t: 'p', text: "Wes looked at his father, who had stopped stretching and was looking at the phone the way he looked at an unfamiliar instrument." },
    { t: 'p', text: "“—tell him I said so. Is he a hockey man?”" },
    { t: 'p', text: "“He’s a ‘Hm’ man.”" },
    { t: 'p', text: "“Well, tell him *Hm* from me. Put Kelsey on. Is my daughter keeping that finger up? Put her on.” A pause no longer than a breath. “No. Put your *mom* on.”" },
    { t: 'p', text: "Wes held the phone out to the couch without a word. His mother took off her reading glasses, set the papers aside, took the phone, said, “Pam,” into it, warmly, the way you say the name of somebody you have been talking to all week, and went with it into the kitchen." },
    { t: 'p', text: "The den looked at the kitchen door." },
    { t: 'p', text: "“They have each other’s *numbers?*” Kelsey said, from the floor, with a card in the air. “Since *when?*”" },
    { t: 'p', text: "“I don’t know.”" },
    { t: 'p', text: "“Did *you* give her—”" },
    { t: 'p', text: "“No. Did you?”" },
    { t: 'p', text: "“*No.*”" },
    { t: 'p', text: "From the kitchen came his mother’s laugh, the real one, which the den did not hear often, and then the scrape of a chair being pulled out, which meant she was settling in." },
    { t: 'p', text: "“They found each other,” Nora said, to her knees. “It was always going to happen. They’re the same animal.”" },
    { t: 'p', text: "His mother was gone eleven minutes. She came back after the third period had started, and handed Wes his phone, and sat down, and put her glasses back on, and offered no account of any of it whatsoever. Wes stood in the middle of the den holding nothing in particular, having been yelled at about a power play by somebody else’s mother as if he were one of her own, and on the floor Kelsey looked up at him with the taped hand by her shoulder and grinned like she had won something." },
    { t: 'set', fx: { flag: { pamEllen: true } } },
    { t: 'if', cond: "(s['kelsey.family'] || 0) < 12", then: [ { t: 'set', fx: { stat: { 'kelsey.family': 1 } } } ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Report: did the quorum’s captain make a good impression. I have a rubric.", time: 'Sun 5:10 PM' }
    ] },
    { t: 'choice', id: 'e9m7_rubric', style: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', time: 'Sun 5:12 PM', prompt: "*Lincoln has a rubric.*", options: [
      { tag: 'Exceeds', text: "“Exceeds.”", sms: "Exceeds.",
        fx: { flag: { rubricReply: 'exceeds' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'Lincoln', text: "Noted. I knew it. I had her at Exceeds before the drive.", time: 'Sun 5:12 PM' }
          ] }
        ] },
      { tag: 'Teddy', text: "“She beat Teddy 5-3.”", sms: "She beat Teddy 5-3.",
        fx: { flag: { rubricReply: 'teddy' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'Lincoln', text: "That is not on the rubric. I am adding it.", time: 'Sun 5:13 PM' }
          ] }
        ] },
      { tag: 'Ellen', text: "“Ask my mother.”", sms: "Ask my mother.",
        fx: { flag: { rubricReply: 'ellen' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'Lincoln', text: "I have. She replied “Lovely.” with a period. That is Exceeds.", time: 'Sun 5:13 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "The third period" },
    { t: 'p', text: "It was a long period and a bad one for Carmel. The United States stayed down one, and the clock in the corner went the wrong way, and the den got quieter until there were only the announcers and Teddy breathing through his mouth. Kelsey had stopped dealing. Nora had put her feet on the floor." },
    { t: 'p', text: "Late, the United States pulled its goalie. Teddy said “*Yes,*” and then “*No,*” and then “*Yes,*” to the empty net, and wrote nothing down at all." },
    { t: 'p', text: "And then, with twenty-four seconds left, there was a scramble in front of the Canadian net that nobody in the den could follow, and the puck was in." },
    { t: 'p', text: "The den came off the furniture. All of it, all at once: Teddy straight up off the carpet with the clipboard flying, Kelsey up onto her knees with both arms over her head and the taped hand forgotten, Nora on her feet on the couch, which was not allowed, and his mother half out of her seat with the papers sliding off her lap onto the floor. Wes found that he was standing and did not remember standing." },
    { t: 'p', text: "And from the chair, his father, who had not raised his voice since 1979, said:" },
    { t: 'p', text: "“*Hm!*”" },
    { t: 'p', text: "With an exclamation point. Everybody heard it. Teddy turned round in the air to look at him." },
    { t: 'p', text: "“Overtime,” said Kelsey, kneeling on the carpet with her hands in her hair. “Oh my *God.* Overtime. I can’t do overtime, bud, I have a *finger.*”" },
    { t: 'card', kind: 'time', text: "Overtime" },
    { t: 'p', text: "Nobody sat back down properly. They sat on the edges of things." },
    { t: 'p', text: "It ended the way it ended. There was a Canadian alone for one second where nobody should have been alone, and then the puck was behind the American goalie, and the building in Vancouver made a sound like the end of the world going the other way, and the den said “*Crosby*” in four tones: Teddy’s anguished, Kelsey’s outraged, Nora’s flat, and his mother’s, which was the voice she used for a student who had turned in a good essay late." },
    { t: 'p', text: "Teddy lay down. He lay down flat on the carpet on his back with his arms out, like a man in a field, and looked at the ceiling, and did not move." },
    { t: 'if', cond: "f.teddyBet === 'usa'", then: [
      { t: 'p', text: "After a while, without lifting his head, he held up one hand. Wes put a dollar in it. The hand closed and went back down to the carpet." },
      { t: 'p', text: "“I didn’t want to be smart,” Teddy told the ceiling." }
    ] },
    { t: 'if', cond: "f.teddyBet === 'canada'", then: [
      { t: 'p', text: "After a while, without lifting his head or moving any other part of himself, he got a dollar out of his jeans and held it up. Wes took it." },
      { t: 'p', text: "“In this house,” Teddy told the ceiling." }
    ] },
    { t: 'if', cond: "f.teddyBet === 'bank'", then: [
      { t: 'p', text: "Nora held out her IOU across the couch to Wes without a word. Wes paid it. Teddy, flat on the carpet, held his up from the floor to be torn in half, and Wes tore it, and the halves went back down onto his chest." }
    ] },
    { t: 'p', text: "His father stood up out of the chair. He looked at the television a moment longer, where one team was throwing its gloves in the air and the other was bent over its sticks. He nodded at it." },
    { t: 'p', text: "“Good game,” he said. He meant both teams. You could hear that he meant both teams. Then he stepped over Teddy, carefully, and went out." },
    { t: 'p', text: "Kelsey was sitting back on her heels with the cards in her lap. She looked at Wes across the carpet, at Teddy lying on it between them, and pressed her lips together very hard, and did not laugh, and it was the bravest thing he had ever seen her do." },
    { t: 'card', kind: 'time', text: "6:10 PM" },
    { t: 'p', text: "His mother picked her papers up off the floor and squared them on her knee." },
    { t: 'p', text: "“The Olympics will close tonight,” she said, “without us. Dinner is at six-thirty.” She said it the way a judge says a sentence, and stood, and went to see about the roast, and nobody appealed it." }
  ],
  next: 'sunday_dinner'
});
