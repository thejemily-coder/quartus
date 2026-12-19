// S6E13 dry_jeans — "Dry Jeans" (Group C). sc 4, target ~1,900.
// MON Nov 8, 2010, 10:55 PM - TUE Nov 9, 12:25 AM. The GameStop at College Mall; the sidewalk line. Black Ops midnight launch.
// The floor crew's second reunion of the fall (the first: Halo: Reach, Tanner's room, Tue Sep 14). Tanner, Juice, Naveen. Sincere; no winks; NO FRIENDS joke.
// CONTINUITY: one_sixty_one ends at 9:24 PM with Juice shouting that Tanner is leaving for the mall "with or without him". Tanner drove Juice out
//   at half past nine; Naveen biked out at nine to hold the place. Wes wound the Hamilton at ten and WALKED out Third Street (an hour, as promised).
//   Tanner lived down the hall on Briscoe 4N (Isaiah was Wes's roommate, not Tanner; the sheet's "freshman roommate" corrected to "two doors down").
// Wave Eight W8-1..W8-3 VERBATIM, read off Juice's BlackBerry, flat. Isaiah/Simone 11:20 PM EXACT. Teddy 11:31 PM EXACT (Ellen's phone).
// "Maybe in the spring." EXACT. Naveen does NOT know who writes the Fifth Paper; to him it is a reader's guess. Nobody says Piper's name.
// m4 s6e13m4_line (hour | doors) -> s6BlackOps. m5 s6e13m5_teddy (filed | mom) -> s6e13Teddy.
// Effects: s6FifthSpring, s6FloorCrewTwo; tanner.bond +1 (< 30).
PART('dry_jeans', {
  title: "Dry Jeans",
  location: "College Mall · the sidewalk outside the GameStop",
  time: 'Mon Nov 8, 2010 · 10:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had told Tanner an hour, and he had meant his own hour, so he walked. He wound the Hamilton at ten, twenty turns, and went out the front door and east on Third Street in dry jeans and a hooded sweatshirt. It was three miles, give or take, cool and dark, past the closed banks and the gas stations with their lights on for nobody. At some point after the bypass he noticed that he was humming, and he did not stop." },
    { t: 'p', text: "The line started at the mall’s east doors, which somebody had propped open for the night, and ran along the front of the building past the dark glass of the shops that had closed at nine. There were a hundred people in it, maybe more, nearly all of them men, nearly all of them in hooded sweatshirts, standing the way men stand outside in November when they have chosen to. The store had been open for pre-orders since half past nine. Through the doors he could see a card table in the corridor with a trivia sign taped to the front of it and a kid of about ten in green and black face paint, asleep against his father’s leg." },
    { t: 'p', text: "The floor was halfway down. Naveen had biked out at nine with a folding chair bungeed to the rack, to hold the place. Tanner and Juice had come at half past in Tanner’s car. They had one chair among the three of them, and they were taking it in rotation, by a system that Juice had explained to the men on either side and that nobody had agreed to. Naveen was in it now, with his bike helmet in his lap like a cat." },
    { t: 'p', text: "It was the second time the floor had been back this fall. The first had been *Halo: Reach,* in September, in Tanner’s room on East Eighth, with a verse from Philippians over the bed. Wes had not been good company that night. He had been told so, with love." },
    { t: 'p', text: "Juice did not turn around. He had his glasses on to read his phone, and he spoke to the phone." },
    { t: 'p', text: "“I heard you were wet.”" },
    { t: 'p', text: "“Briefly.”" },
    { t: 'p', text: "“On Kirkwood. In a *window.*” Juice scrolled with his thumb. “Carmel, that’s a matinee. People bought tickets.”" },
    { t: 'p', text: "Naveen looked up from the chair. He looked at Wes’s jeans, which were dry, and then at his face, with the plain attention he gave to anything that might be on a quiz. “Was it because of the breakup?”" },
    { t: 'p', text: "“Naveen.” Juice put the phone against his chest. “It is always because of the breakup. That’s what a breakup is *for.*”" },
    { t: 'p', text: "Naveen thought about this, and nodded, and wrote nothing down, which for Naveen was a mark of respect." },
    { t: 'p', text: "A car was parked at the curb with its doors open and its engine running for the heat, and somebody inside had Eminem and Rihanna up loud, “Love the Way You Lie.” When it ended he played it again. A kid three places up in the line knew every word of the part that was not Rihanna’s, and he knew them with his eyes shut, and he was not embarrassed by any of them." },
    { t: 'p', text: "Tanner had been watching Wes since he walked up. He had the church-camp bracelet on, and a Colts stocking cap that came down to his eyebrows. Tanner had lived two doors down from him on Briscoe Four North, and he had been on that floor in December, when Wes was not eating and not sleeping and not saying why. He did not bring that up now. He said what he had." },
    { t: 'p', text: "“You look okay,” Tanner said. “Like, actually.” He frowned at it. “That’s weird, right? I’m not complaining.”" },
    { t: 'p', text: "“It’s weird,” Wes said." },
    { t: 'p', text: "“Okay.” Tanner nodded, slowly, like a man accepting an estimate. “I’m going to stop looking at it.”" },
    { t: 'p', text: "He stopped looking at it. He looked at the store instead, with his hands in his pockets. But he stood a half step closer than he had been standing, and he stayed there." },
    { t: 'if', cond: "(s['tanner.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tanner.bond': 1 } } } ] },
    { t: 'p', text: "Juice had been reading the row since dinner. He had his own rule about it, which was that Wes was off the site and the site was not off Wes, and somebody had better know what it said. He read the day’s posts aloud now in the voice he used for organic chemistry, flat, every word at the same weight, so that nobody could say he had leaned on one." },
    { t: 'p', text: "“Ashlyn Pace. Alpha Delta Tau. Nine fourteen this morning.” He read it. “***day two and still nobody has said the word faithful. not her. not him. not one zeta. i’m just counting. #LambdaLies***”" },
    { t: 'p', text: "Wes’s stomach did the one small thing that it did, the drop of an elevator that has started on time. He let it. He let it go by, and it went." },
    { t: 'p', text: "“Lexi Voorhees. Alpha Nu Psi. Eleven forty.” Juice did not change his voice. “***Lol okay. Kincaid said “good call” eleven times at the tailgate and got dumped the next morning. Somebody finally made one. #RiggedRow***”" },
    { t: 'p', text: "He lowered the phone an inch." },
    { t: 'p', text: "“She’s not wrong that you said it eleven times,” Juice said. “I counted nine. She’s rounding.”" },
    { t: 'p', text: "“You counted.”" },
    { t: 'p', text: "“I was in a hedge. There was nothing else to do in there.” He lifted the phone again. “Hunter Dawes. Zeta. Five after twelve. ***She said friendly. He said nothing. You said everything. Guess which two I believe. #ADTRASH***” He put the phone in his pocket. “That’s the day. It’s slowing down. Sunday they had nine. Today they had three. Something else will happen to them by Thursday.”" },
    { t: 'p', text: "“Something’s happening to them at midnight,” Tanner said, and nodded at the store." },
    { t: 'p', text: "The chair came around to Juice, who took it, and then, because of the system, gave it to Naveen again. Naveen sat with the helmet on his knees and looked down the line toward the parking lot, where the late ones were still arriving at a jog." },
    { t: 'p', text: "“I checked the other paper again,” Naveen said. “The suspended one. This morning. It still says suspended.” He said it to the parking lot, as a man mentions a relative in a home. “If it came back, it should come back for Thanksgiving. A Thanksgiving issue. Four pages. What the house is thankful for, but it’s all complaints. That’s a real genre. My family has been publishing it for forty years.”" },
    { t: 'p', text: "He did not say it to anyone in particular. He had been saying things like it since April, to anybody who would stand still, as a reader does. He did not know who wrote the thing. Nobody on that sidewalk did but one." },
    { t: 'p', text: "Wes had said *suspended* to it, every time, for months, or said nothing, or said that a paper that does not print is only a masthead. There were two pages of legal pad folded in thirds under a stapler in Ernie Pyle Hall that said otherwise, and he had left them there a week." },
    { t: 'p', text: "“Maybe in the spring,” Wes said." },
    { t: 'p', text: "Nobody said anything. Naveen turned his head and looked at him. Tanner looked at him too, and then remembered that he had stopped looking, and looked at the store." },
    { t: 'p', text: "Juice took a pen out of his jacket, uncapped it with his teeth, and wrote ***SPRING*** in capitals on the back of his own left hand. He blew on it." },
    { t: 'p', text: "“That’s a prediction,” Juice said. “Kincaid says spring. I want it on a document. When it doesn’t happen I’m going to hold this hand up.”" },
    { t: 'p', text: "It was the first time that he had said anything to it but no. He had heard himself say it. He found that he did not want it back." },
    { t: 'set', fx: { flag: { s6FifthSpring: true } } },
    { t: 'card', kind: 'time', text: "11:20 PM" },
    { t: 'p', text: "“You catch any of the Ferris State thing?” Juice said. “Overtime. We were down thirteen to a school named after a *wheel.*”" },
    { t: 'p', text: "“No,” Wes said." },
    { t: 'p', text: "He had not turned it on. It had been on the student station, and he knew whose voice had been on the student station for it, calling it, and he had not turned it on. Nobody on the sidewalk said the name. It stood in the line with them for a minute anyway, like somebody who had come late and been let in." },
    { t: 'p', text: "Then his phone went, twice." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'isaiah', text: "overtime. i played zero seconds and i am exhausted. their offense is the one scout team ran at us all week. i take that personally and as a compliment.", time: 'Mon 11:20 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Simone', items: [
      { from: 'simone', text: "he is fine. i have a psych midterm thursday and i am not fine. tell him to stop narrating.", time: 'Mon 11:21 PM' }
    ] },
    { t: 'p', text: "He showed the screen to Tanner, who read both and said, “That’s a good marriage,” and Wes did not correct him, because Isaiah would not have." },
    { t: 'p', text: "At 11:31 the phone went again. It was their mother’s number, at eleven thirty-one on a school night, which meant that somebody in Carmel had waited for the house to go to sleep and then gone and found the phone on the kitchen counter." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Black Ops is rated M. I'm aware. I'm not asking. I'm documenting. —T.", time: 'Mon 11:31 PM' },
      { from: 'mom', text: "228.", time: 'Mon 11:31 PM' }
    ] },
    { t: 'choice', id: 's6e13m5_teddy', style: 'phone', app: 'sms', thread: 'mom', time: 'Mon 11:32 PM', prompt: "Teddy, from Mom’s phone, at an hour he is not supposed to know exists, entering it in the record.", options: [
      { tag: 'Received', text: "*documented. —W.*", sms: "documented. —W.",
        fx: { flag: { s6e13Teddy: 'filed' }, log: "Mon Nov 8. Teddy texted from Mom's phone late to put the game's rating on the record. I told him it was documented." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "documented. —W.", time: 'Mon 11:32 PM' }
          ] },
          { t: 'p', text: "Nothing came back. He could see it anyway: a twelve-year-old in the dark kitchen, reading one word twice, and putting the phone back on the counter face down, exactly where it had been, and going upstairs satisfied." }
        ] },
      { tag: 'Warn', text: "*m is for mom. she will find out. —W.*", sms: "m is for mom. she will find out. —W.",
        fx: { flag: { s6e13Teddy: 'mom' }, log: "Mon Nov 8. Teddy texted from Mom's phone late to put the game's rating on the record. I told him M was for Mom." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "m is for mom. she will find out. —W.", time: 'Mon 11:32 PM' }
          ] },
          { t: 'p', text: "Nothing came back. He could see it anyway: a twelve-year-old in the dark kitchen, reading it twice, and then going back through the thread to delete the evidence, and finding that his brother’s warning was now the evidence, and standing there with that." }
        ] }
    ] },
    { t: 'p', text: "Tanner’s phone lit up in his hand at twenty to twelve. Juice was beside him and saw the name before Tanner could turn it over. It said ***Bernie.***" },
    { t: 'p', text: "Juice opened his mouth." },
    { t: 'p', text: "“It’s about a lab,” Tanner said." },
    { t: 'p', text: "“It’s eleven forty at night, Tan.”" },
    { t: 'p', text: "“It’s a late lab.” Tanner put the phone in his coat, and his face did something under the stocking cap, and he looked at the store with great concentration. Juice closed his mouth. He looked at Wes. Wes looked at the store too. It was a night for looking at the store." },
    { t: 'set', fx: { flag: { s6FloorCrewTwo: true } } },
    { t: 'p', text: "At ten to midnight the store manager came out in a black polo shirt with a clipboard and told the line that it would go in by pre-order number, and the line made the sound that a line makes when it is told about a system. The kid in face paint woke up." },
    { t: 'choice', id: 's6e13m4_line', style: 'action', prompt: "You said an hour. The hour is up at five to twelve. The doors open at twelve.", options: [
      { tag: 'An hour', text: "Go at five to twelve, as promised.",
        fx: { flag: { s6BlackOps: 'hour' }, log: "Mon Nov 8, the midnight line at College Mall. I stayed my hour with the floor and left before the doors." },
        blocks: [
          { t: 'p', text: "He had said an hour. At five to twelve he took his hands out of his pockets." },
          { t: 'p', text: "“That’s my hour,” he said. “Nobody in that house is going to do anything else for three weeks. You know that.”" },
          { t: 'p', text: "“That’s the plan,” Juice said. “That’s the whole plan.” He held up his left hand with ***SPRING*** on the back of it, as a man holds up a ticket stub, and put it away again." },
          { t: 'p', text: "Tanner bumped his shoulder once with his own, which was Evansville for goodbye. Naveen lifted the helmet an inch off his knees." },
          { t: 'p', text: "He was halfway across the parking lot when it started behind him: a hundred and fifty voices counting down from ten, out of time with each other and then into it, and on *one* a sound went up off that sidewalk like a stadium that has had good news. He did not turn around. He was grinning at a row of shopping carts. He walked home the way he had come, out Third Street, and the walk was nothing, and he hummed most of it." }
        ] },
      { tag: 'The doors', text: "Stay through the doors at midnight.",
        fx: { flag: { s6BlackOps: 'doors' }, log: "Mon Nov 8, the midnight line at College Mall. I stayed past my hour, went in with the floor at midnight and carried Naveen's copy." },
        blocks: [
          { t: 'p', text: "He had said an hour. The hour came, and he was still standing there, and nobody remarked on it, and he did not either." },
          { t: 'p', text: "At midnight the line counted down from ten, a hundred and fifty voices out of time with each other and then into it, and on *one* a sound went up off that sidewalk like a stadium that has had good news, and the doors opened. They went in by number. The store smelled of carpet and new plastic. The clerk who rang up Naveen did it with the sorrow of a man who had been on his feet since three." },
          { t: 'p', text: "Naveen came away from the register with the game in one hand and the helmet in the other and looked at both, and at the door, and at the bike outside it." },
          { t: 'p', text: "“Give it here,” Wes said, and carried Naveen’s copy across the parking lot to Tanner’s car with both hands, like something from a church, while Tanner wrestled the bike into the trunk and tied the lid down with a bungee." },
          { t: 'p', text: "“Nobody in that house is going to do anything else for three weeks,” Wes said, over the roof of the car. “You know that.”" },
          { t: 'p', text: "“That’s the plan,” Juice said. “That’s the whole plan.” He held up his left hand with ***SPRING*** on the back of it, as a man holds up a ticket stub, and got in." },
          { t: 'p', text: "Wes rode home in the back seat with the game on his knees and Naveen’s helmet beside him, and the heater going, and Tanner driving exactly the speed limit, and he was grinning out the window at Third Street the whole way, and nobody asked him why." }
        ] }
    ] }
  ],
  next: 'worth_it'
});
