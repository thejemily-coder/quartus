// S6E10 pit_crew — "Pit Crew" — TIER-1 (sc 10; Group B; target ~2,000 + the REV-2 opening, ~400). DECISIONS S6E10-B3, -B8; THE WRONG RUMOR: #ADTRASH.
// Thu Oct 28, 2010, 3:50 – 4:25 PM (Speedway: the plate goes back, full; Nana Lou exterior, no number, Mick off the page; he did not tell
// Piper first). Fri Oct 29, 8:30 PM – Sat 12:40 AM, Sigma Theta Rho, the Halloween party: Piper a checkered flag, Wes her pit crew in
// Ricky Voss's old fire suit (she chose both). Post 2 (morning; one line) and post 3 (10:15 PM, Jo's phone) VERBATIM. 11:10 PM: the Theta Mu Xi
// referee and the LIST (no contractions, no touch, no step in) on every c6 option. One rep line (a Beta Omicron vampire), no number. Back stairs.
// m5 s6e10m5_suit (zipped | tied) -> s6e10Suit. Reads s6PushBack (comment | status | voice) for one sentence.
// Fixed: s6PlateBack; s6SigThetaFacts; s6PiperSawPost; piper.closer +1 (guarded < 20: the S6 cap is 20, so the sheet's "< 30" is tightened);
//   piper.spark +1 (< 30).
// KNOWLEDGE: Nana Lou's two dry lines are new (no E9 score reused, no new number); Piper learned of the drive from Nana Lou by phone;
//   "fight for the facts" is Piper's (Tue); "forty girls and a gasp" is paid in action, not re-spoken; "What's My Name?" is named, no lyric.
// NEVER: a shove, a grab, a fist; "ho"; a true number; a new woman flirting; Piper called dumb; Caroline or Reid present.
PART('pit_crew', {
  title: "Pit Crew",
  location: "Speedway · Sixteenth Street",
  time: 'Thu Oct 28, 2010 · 3:50 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'card', kind: 'time', text: "Earlier that Thursday · 3:50 PM" },
    { t: 'p', text: "His last class on Thursday let out at ten past two. By half past he was on 37 going north, with the plate on the passenger seat and the seat belt across it. Teo had done the belt himself, through the car window, and had checked it." },
    { t: 'p', text: "He had not told Piper. He had thought about telling her and had seen what it would turn into. It would be a thing he was doing where she could watch. So he had put gas in the car and gone." },
    { t: 'p', text: "It was the white house with the green awnings and the checkered mailbox. Nana Lou was on the porch in the glider, in the green cardigan, with a dish towel over one shoulder. She watched him park. She watched him come up the walk with the plate in both hands, and she did not get up." },
    { t: 'p', text: "“Ma’am,” Wes said." },
    { t: 'p', text: "She lifted one corner of the foil. She looked under it for some time. Then she bent her head and smelled it." },
    { t: 'p', text: "“Persimmon,” Nana Lou said, before he had opened his mouth." },
    { t: 'p', text: "“Yes ma’am. A brother in my house made it. It’s his aunt’s recipe.”" },
    { t: 'p', text: "“Then his aunt’s from below Bedford, or she married it. That’s a Lawrence County pudding. It’s a long way from home on Sixteenth Street.” She pressed the foil back down along the rim with her thumb, all the way around. “It can stay.”" },
    { t: 'p', text: "She took the plate out of his hands and set it on her knees. It was her mother’s heavy glass one, and it had gone out of this house on Saturday with a sugar cream pie on it." },
    { t: 'p', text: "“I’ve been sending that plate out since before your mother was born,” she said. “It’s come back washed and it’s come back with a card. I never had a boy bring it back full on a weekday.” She looked at him over it. He had seen her look at a roast the same way before she said what it was. This time she did not say. “Well. I’ll have to think about that.”" },
    { t: 'p', text: "She did not ask him in, and she did not need to. She asked whether he had eaten. He said he had. She said he had a drive, then, and the light was going earlier, and her son was at the shop if he had wanted him, which she doubted. He said no ma’am, he had only come about the plate." },
    { t: 'p', text: "“I can see that,” Nana Lou said." },
    { t: 'p', text: "From the walk he looked back once. She had the glider going with one foot and the plate level on her knees, and she was not looking at him. She was looking under the foil again. The chain did not make a sound." },
    { t: 'p', text: "He drove home with the radio on and the sun low on his right. It was the first errand he had ever run for her family. Nobody had asked him to run it. Somewhere south of Martinsville he noticed that he had wanted to be the one who did." },
    { t: 'set', fx: { flag: { s6PlateBack: true } } },
    { t: 'card', kind: 'time', text: "Fri Oct 29 · 8:30 PM · Sigma Theta Rho" },
    { t: 'p', text: "She had picked both costumes, and she had not asked him about either." },
    { t: 'p', text: "Piper was a checkered flag. It was a black-and-white dress, in squares, that she had sewn herself on Jo’s machine in two nights, with a hem that was not quite level and that she said was the wind. There was a dowel up the left sleeve to the wrist. When she lifted that arm she was a flag on a stick, and she lifted it at everyone who came through the door." },
    { t: 'p', text: "Wes was her pit crew. The fire suit was Ricky Voss’s old one. It had come down from the shop on Sunday in the back of her car, under a blanket, and she had not said what it was until Wednesday. It was red, gone pink at the knees. *R. VOSS* was stitched over the pocket in red thread. Ricky was about five foot eight, and the cuffs stopped a hand above Wes’s ankles. The whole suit smelled of brake cleaner." },
    { t: 'choice', id: 's6e10m5_suit', style: 'action', prompt: "The fire suit is five layers thick and it is a warm house. How do you wear it?", options: [
      { tag: 'By the book', text: "Zipped to the neck, with the gloves in the pocket.",
        fx: { flag: { s6e10Suit: 'zipped' }, log: "Fri Oct 29, Sig Theta's Halloween. I wore Ricky Voss's fire suit zipped to the neck." },
        blocks: [
          { t: 'p', text: "He wore it zipped to the neck, with the collar tab closed and Ricky’s gloves in the hip pocket. It was like wearing a mattress. Piper walked around him once with her hands behind her back." },
          { t: 'p', text: "“You look like you could go over the wall,” she said. “You look like you’ve got a *job.* Don’t undo that. You’ll want to. Don’t.”" }
        ] },
      { tag: 'Off duty', text: "Sleeves tied at the waist, the way the crew wears it after.",
        fx: { flag: { s6e10Suit: 'tied' }, log: "Fri Oct 29, Sig Theta's Halloween. I wore Ricky Voss's fire suit with the sleeves tied at the waist." },
        blocks: [
          { t: 'p', text: "He wore it peeled to the waist over a gray T-shirt, with the sleeves knotted in front. She had told him once that a crew wore them that way after the work was done. Piper walked around him once with her hands behind her back." },
          { t: 'p', text: "“That’s how they wear it at lunch,” she said. “That’s a guy who already did the stop. Okay. I’ll allow it. You look like you’re on your break.”" }
        ] }
    ] },
    { t: 'p', text: "She straightened the name on his chest, which did not need it." },
    { t: 'p', text: "“Nana Lou called me,” Piper said. “Last night. You drove to Speedway on a Thursday with a pudding.”" },
    { t: 'p', text: "“She said it comes back. I wanted to be the one who brought it.”" },
    { t: 'p', text: "“She said, ‘Your boy was here. I’ve got a pudding.’ And then she talked about her gutters for ten minutes.” Piper’s hand was still flat on the red thread. “Lambda. From her that’s a parade. That’s a parade with a band. I asked her what she gave it and she said she doesn’t score a thing she’s still eating.” She took the hand away and looked at it, and then at him. She was pleased, and for once she did not have a place ready for it. “You didn’t tell me you were going.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“I don’t know where to put that. I’m going to set it down over here and look at it later.” She set nothing down on the newel post, with care." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "Then she was light again, and quick, and she had him by the sleeve. “So. The concept. Pit crew doesn’t drive. Pit crew makes it so somebody else finishes. I thought you’d be good at it.”" },
    { t: 'p', text: "She was already waving the dowel at the door." },
    { t: 'p', text: "The house had gotten used to him. For two months it had seen him on the fire escape with its own eyes and had been polite enough to pretend otherwise, and then for a week it had made a production of being told. That was done. A senior in a bedsheet toga, who was somebody’s big, saw the suit from across the front room and shouted, “*Pit crew!*” and came over and shook his hand like a man’s. She meant it. Jo was a cat, which she said was the legal minimum. She took one look at the cuffs and said that Ricky Voss had been lied to about his height by someone who loved him." },
    { t: 'p', text: "In the front room somebody’s radio was playing “What’s My Name?” for the third time in an hour. It had been on the radio four days and every girl in the house already knew every word." },
    { t: 'p', text: "There had been a second post that morning, from a Kappa Rho junior. ***For God’s sake, neither one of them has hurt anybody. Leave them alone. #ADTRASH*** He had read it at breakfast, twice, and Teo had reached over his shoulder and taken the laptop away and set a plate where it had been." },
    { t: 'card', kind: 'time', text: "10:15 PM" },
    { t: 'p', text: "Jo found them at the foot of the stairs. She had her phone held out at arm’s length, screen first." },
    { t: 'p', text: "“Stroud. You’re in the paper. Sort of.”" },
    { t: 'p', text: "Piper took it. He read it over the top of her head. It was a third one, an hour old, from a Kappa Rho named Meghan Doyle." },
    { t: 'p', text: "***Whitlock and Kincaid are two of the sweetest people on the Row. And they’re BOTH with OTHER PEOPLE who don’t deserve this garbage either. #ADTrash.***" },
    { t: 'p', text: "Piper read it twice. He could tell by her thumb." },
    { t: 'p', text: "“I’m ‘other people,’” she said. Her voice was dry, and it was her real one. “There’s a hashtag out there defending me and it doesn’t know my name.”" },
    { t: 'p', text: "“It doesn’t know Reid’s either.”" },
    { t: 'p', text: "“Great. We’re a category.” She handed the phone back to Jo. “Capital letters, too. BOTH. OTHER. She’s really out there for us, whoever we are.” She did not look hurt and she did not look amused. She looked like a person checking a scoreboard that had her in the wrong lane. Then she lifted the dowel at a girl dressed as a box of crayons, and it was gone off her face." },
    { t: 'if', cond: "f.s6PushBack === 'comment' || f.s6PushBack === 'status'", then: [
      { t: 'if', cond: "f.s6PushBack === 'comment'", then: [
        { t: 'p', text: "“Yours knew it, though.” She did not look at him. “Wednesday. I got off the air at one and read it in the booth, under that thing, twice. My whole name, in a sentence with a period on it.” She lifted the dowel at the door. “That one I’m keeping.”" }
      ], else: [
        { t: 'p', text: "“Yours knew it, though.” She did not look at him. “Wednesday. I got off the air at one and read it in the booth, on your own page, twice. My whole name, in a sentence with a period on it.” She lifted the dowel at the door. “That one I’m keeping.”" }
      ] }
    ] },
    { t: 'set', fx: { flag: { s6PiperSawPost: true } } },
    { t: 'card', kind: 'time', text: "11:10 PM" },
    { t: 'p', text: "The keg was in the kitchen in a trash can of ice. A Theta Mu Xi was holding the tap for himself. He was big, and loud, and dressed as a referee, in the striped shirt with a whistle on a cord. He had come with three others and he was the one who talked." },
    { t: 'p', text: "“*Kincaid!*” he said, across the whole kitchen. “Heard Whitlock finally caught you.”" },
    { t: 'p', text: "The room went the way rooms go. The talk stopped at the sink and then at the door. In the front room the song kept on by itself." },
    { t: 'p', text: "Wes put his cup down on the counter. He knew what was happening to him, because it had happened before. The kitchen got very clear. He could see the ice, and the cord of the whistle, and the three friends working out where to stand. All of it sorted itself into an order. He did not move his feet." },
    { t: 'if', cond: "f.s6PushBack === 'voice'", then: [
      { t: 'p', text: "On Wednesday he had shut the laptop and said he would say it to faces. This was the first face." }
    ], else: [
      { t: 'p', text: "On Wednesday he had typed these sentences where the row could read them. It was different with a face on the other end." }
    ] },
    { t: 'p', text: "“I will go through it once,” Wes said. It was not loud. “One. On the fifteenth I was single, and I was not good to somebody, and that part is mine and is none of yours. Two. The Union was a coffee with a friend. Three.” He did not point. He turned his head toward the doorway. “That is my girlfriend, in the flag. Her name is Piper Stroud. You have been talking for four days about a girl who is not her. Say it to her, or stop.”" },
    { t: 'p', text: "He did not step in. His hands were at his sides, and the left one had opened and closed once, slowly. He left them there." },
    { t: 'p', text: "The referee looked at the flag." },
    { t: 'p', text: "Piper waved, with the dowel. It was a small, civil wave, the kind that brings the field around to the line." },
    { t: 'p', text: "“Hi,” she said. “Piper. I’m the girlfriend. The real one. I’ve got paperwork.”" },
    { t: 'p', text: "Somebody laughed at the sink. The referee said it was a joke, man, Jesus, and that he had only heard it. One of his friends said, “Dude,” and took the tap out of his hand. The talk came back in from the edges. Jo, at Piper’s shoulder, said that it was a shame, with a whistle right there and nobody to blow it." },
    { t: 'set', fx: { flag: { s6SigThetaFacts: true } } },
    { t: 'p', text: "At the sink a Beta Omicron in a cape and plastic teeth had watched the whole thing. He took the teeth out to speak. He was admiring and appalled in about equal parts." },
    { t: 'p', text: "“Two girlfriends and one of them’s imaginary,” the vampire said. “That’s range, Kincaid.”" },
    { t: 'p', text: "Wes picked his cup back up. He did not say anything. The vampire waited for a while and then put his teeth back in." },
    { t: 'card', kind: 'time', text: "11:40 PM · the back stairs" },
    { t: 'p', text: "She found him on the back stairs, four steps up, where the noise came through the wall as a thud. She had two cups. She gave him one and sat down on the step below his, sideways, with the dowel arm laid across her knees." },
    { t: 'p', text: "“I said fight for the facts,” Piper said. “That was facts. You did the list thing. You got *taller.* I didn’t know you had a list thing. Your whole mouth changed. You sounded like a man reading somebody the back of a ticket.”" },
    { t: 'p', text: "“It does that.”" },
    { t: 'p', text: "“It’s a good one. Don’t use it on me.” She drank. Then she was not joking, and she did not change her voice for it. “I didn’t need that. I want to be clear. I’d have been fine. I’ve been talked about by better people than a guy in a whistle.” She turned the cup on her knee. “And I liked it. I liked hearing my whole name come out of you in a kitchen. Those are two different things, and I’m keeping both. I’m not going to let the one cancel the other.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You said the part about not being good to her. To a *referee.* You didn’t have to give him that.”" },
    { t: 'p', text: "“It’s a fact.”" },
    { t: 'p', text: "“I know it’s a fact. I’m saying you left it in.” She looked at him a moment longer, and bumped her shoulder against his knee. “Okay. That’s all. I’m done being sincere. I get about ninety seconds a night.”" },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'p', text: "They went back in. She called a costume contest from the third stair in the booth voice and gave the win to the box of crayons, on appeal. He held her cup for most of it." },
    { t: 'p', text: "At twenty to one the front room had thinned to the girls who lived there. Jo had gone to her boyfriend’s at midnight with her ears in her purse. Piper came and stood in front of him." },
    { t: 'if', cond: "f.s6e10Suit === 'tied'", then: [
      { t: 'p', text: "She took hold of the knotted sleeves at his waist, with one hand, and gave them a pull to see what they would do. They did nothing." }
    ], else: [
      { t: 'p', text: "She took hold of the tab of the zipper, at his collarbone, between two fingers." }
    ] },
    { t: 'p', text: "“Come upstairs and I’ll get you out of that suit,” she said. “It’s rated for forty seconds of fire and I’ve never beaten the zipper.”" }
  ],
  next: 'eighteen'
});
