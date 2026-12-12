// S5E02 the_end — "The End" — Sun May 23, 5:15 AM–11:50 PM, Carmel. pov wes. Heat 0.
// 5:15 AM SULLY *100.* (a before-text) c4 s5e02c4_sully (*100.* / *100. Told you they were round.* / call, fifty seconds, the gate chain).
// Bump Day in the garage; DOUG 6:04 PM "the only sport where u can qualify lying down" (crashed kid in, veteran out: both unnamed).
// 8:10 PM Tack Sunday call #3 (Clarksville; a dozer; "Somebody in my family was checking." / "Huh."; Kaylee named the dozer; not said what).
// 9:00 PM the den, Ellen's decree; Connor on the floor; Jim's "Hm"; Teddy's count on his arm. Sully every commercial (couch in Beverly).
// A commercial, the kitchen: Connor collects Sunday; m6 s5e02m6_connor; the freezer door ("Sorry"). Columbus on the thirty-first.
// 11:31 Sully's last; 11:36 JUICE m7 s5e02m7_juice ("lincoln would have minuted this better"). Ellen drying one glass: page two; Q11.
// Teddy's slide two: DELIVERED Thu May 20 (three_times reports it that way); the board still carries the orange notice, unerased.
// NEVER: LOST spoilers beyond a church, a window, people moved; named drivers; Wes telling Ellen what "teach" would be; Caroline's name.
// Flags s5e2Sully, s5SullyHundred, s5ConnorSunday, s5e2Connor, s5e2Juice, s5TackClarksville, s5TeddySlide2 (renamed from s5TeddySlide=2: flag collision with S5E01's s5TeddySlide=1). fx sully.bond +1 (cap 30).
PART('the_end', {
  title: "The End",
  location: "Carmel · the Kincaid house",
  time: 'Sun May 23, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone went once on the nightstand, in the gray, and he knew what it was before he had his eyes open. Nothing else in his life arrived at five-fifteen." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "100.", time: 'Sun 5:15 AM' }
    ] },
    { t: 'p', text: "That was all of it. No joke folded in under it, no lumberyard, no church. Just the number with a period after it, sent from a bedroom in Beverly before anything could happen to the day. *Call me before. Not after.* Wes had said that to him in the first week of May, and Sully had taken it literally, the way he took everything that might keep him alive, and every morning since he had been calling before." },
    { t: 'p', text: "A hundred. Wes lay on his back in his old room with the phone on his chest and the birds starting up in the Hendersons’ maple, and did the arithmetic he did not need to do. A hundred mornings since the count had started over in February. He had sent the number back on most of them: from a stair at five in the morning, from a van in Alabama, from his own bed with his eyes shut. He found that he was smiling at the ceiling, at five-sixteen, alone." },
    { t: 'choice', id: 's5e02c4_sully', style: 'phone', app: 'sms', thread: 'SULLY', prompt: "*100.*", options: [
      { tag: 'The number', text: "100.", sms: "100.", time: 'Sun 5:17 AM',
        fx: { flag: { s5e2Sully: 'number', s5SullyHundred: true }, log: "Sun May 23, 5:15 AM. Sully's hundred. I sent the number back." },
        blocks: [
          { t: 'p', text: "The number back, plain. He had thought about putting something on it and had decided that a hundred did not need anything on it, the same way a man does not gift-wrap a house. Sully would know what it meant that nothing was on it. Sully always knew." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "ok", time: 'Sun 5:18 AM' }
          ] },
          { t: 'p', text: "Lowercase, no period. From Sully that was practically a hug." }
        ] },
      { tag: 'Round', text: "100. Told you they were round.", sms: "100. Told you they were round.", time: 'Sun 5:17 AM',
        fx: { flag: { s5e2Sully: 'round', s5SullyHundred: true }, log: "Sun May 23, 5:15 AM. Sully's hundred. I told him I'd told him they were round." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "you said ninety was round. i said they all are. im the one who was right carmel. put it in the minutes", time: 'Sun 5:18 AM' },
            { from: 'sully', text: "this one is pretty round tho", time: 'Sun 5:19 AM' }
          ] }
        ] },
      { tag: 'Call', text: "Call him.", noSend: true,
        fx: { flag: { s5e2Sully: 'call', s5SullyHundred: true }, log: "Sun May 23, 5:15 AM. Sully's hundred. I called him. Fifty seconds, the lumberyard gate in the background." },
        blocks: [
          { t: 'phone', app: 'call', owner: 'wes', thread: 'SULLY', items: [
            { from: 'wes', text: "Calling Sully… 0:50", time: 'Sun 5:17 AM' }
          ] },
          { t: 'p', text: "He picked up on the first ring, outside. Behind him there was a chain running through a gate, link by link, and a padlock knocking on steel. His uncle opened the yard at six on Sundays for contractors and Sully had volunteered for the six, which was a thing a man did when he wanted to be somewhere with a job in his hands at the hour that used to be the worst one." },
          { t: 'p', text: "“It’s just a number, Carmel.”" },
          { t: 'p', text: "“It’s a hundred of them.”" },
          { t: 'p', text: "The chain stopped. There was a long pause in Chicago." },
          { t: 'p', text: "“Yeah,” Sully said. He cleared his throat in a way that was not about his throat. “Forklift test is the first week of June. I’m gonna pass it. They give you a card. It’s got your picture on it.” The chain started again. “Go back to sleep, man. You got a Sunday.”" },
          { t: 'p', text: "Fifty seconds. He did not go back to sleep. He lay there and listened to the birds." }
        ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "Sun 4:30 PM, the garage" },
    { t: 'p', text: "His father had the radio on in the garage because his father had the radio on in the garage every Sunday in May, and had since before Wes could remember, and it was Bump Day. The field was thirty-three cars and there were more than thirty-three who wanted in, and all afternoon the slow ones went out and tried to be faster than the slowest one in, and when they were, somebody got bumped out of the Indianapolis 500 by a few hundredths of a mile an hour, on the radio, with his family in the stands." },
    { t: 'p', text: "Wes was oiling the boots on the step into the mudroom with the dish towel he had already ruined. His father was at the bench with a birdhouse roof clamped in the vise, fitting a strip of copper to the ridge with a tack hammer and small, exact taps. They did not talk. The radio talked for them." },
    { t: 'p', text: "Late in the day the man on the radio got quieter, the way men on the radio get quieter when they are about to be decent about something. A veteran was not going to make the race. He had been in it many times, and he had gambled at the end, and the gamble had not come in, and he was out. Everybody in the booth was being kind about it in the same careful voice. His father’s tack hammer stopped for a second and then started again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "bump day final. a kid put it in the wall this afternoon. car is in pieces. kid is in a hospital bed. kid is IN THE FIELD, because his time stood and nobody went faster than a car that no longer exists", time: 'Sun 6:04 PM' },
      { from: 'Doug', text: "this is the only sport where u can qualify lying down", time: 'Sun 6:04 PM' }
    ] },
    { t: 'p', text: "He laughed, alone, out loud, on the mudroom step, with a boot in his lap." },
    { t: 'p', text: "His father looked up from the birdhouse roof. He looked at Wes and at the phone and at the boot, for about the length of a tack, and then he looked down again and set the next tack, and did not ask. The radio went to a commercial for a truck." },
    { t: 'card', kind: 'time', text: "Sun 8:10 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 8:10 PM' }
    ] },
    { t: 'p', text: "He took it on the back step. It was the third Sunday. The first had been from a kitchen in Pikeville with a skillet going, and the second, last week, from a parking lot, and this one had wind in it, and a screen door, and somewhere behind Tack a small voice telling someone very firmly about a cup." },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "“I’m on steel as of tomorrow. Rebar. The first week was a pile.”" },
    { t: 'p', text: "“What kind of pile.”" },
    { t: 'p', text: "“Form boards. Every one they’d pulled since March. Pull the nails, scrape the concrete, stack ’em by length. Five days.”" },
    { t: 'p', text: "Tack considered that, in Clarksville, Tennessee, an hour behind. “They had you pullin’ nails a week? Somebody in your family don’t like you.”" },
    { t: 'p', text: "“Somebody in my family was checking.”" },
    { t: 'p', text: "A pause. It was a longer one than Tack usually spent. Wes could hear him hear it: the father, the pile, a man watching from a rail, the whole of it in four words, the way Tack had always heard things, from a bunker, through a furnace." },
    { t: 'p', text: "“Huh,” Tack said." },
    { t: 'p', text: "That was the review. Wes found it was enough. It was, in fact, about the best one he had had." },
    { t: 'p', text: "“You?”" },
    { t: 'p', text: "“Dozer. Fella’s got a site-prep outfit out past the post. He seen the Army on my application and figured I could drive anything with a track on it.” A screen door banged. “He was right. We’re clearin’ for a Walgreens. Both of us in the dirt, Catcher. Different states.”" },
    { t: 'p', text: "“How’s Kaylee?”" },
    { t: 'p', text: "“Kaylee has named the dozer.”" },
    { t: 'p', text: "“What’d she name it?”" },
    { t: 'p', text: "“That’s between her and the dozer.” The small voice behind him said something that rose at the end. “She says I ain’t allowed to tell. She says it’ll hurt its feelings.” Ninety seconds, about. “Sunday, Catcher.”" },
    { t: 'p', text: "“Sunday.”" },
    { t: 'card', kind: 'time', text: "Sun 9:00 PM, the den" },
    { t: 'p', text: "His mother had issued the decree on Mother’s Day and nobody had violated it. Nobody makes plans for the twenty-third. So at nine o’clock they were all in the den, all of them who were home: Jim in his chair; Ellen on the end of the couch with a legal pad and her green pen, a cork from a wine bottle on the arm beside her, which was evidence for a theory she had been developing since February and would not explain; Nora sideways in the other chair with her knees up; Teddy on the floor with a pen; and Connor on the carpet with his back against the couch and his knees nearly at his chin, because there was no other part of the room that fit him." },
    { t: 'p', text: "It was two and a half hours. It was the end of the show his mother had watched for six years with a legal pad, and the house treated it like a funeral for a cousin you had liked. Wes had not watched since the first season. He watched now. There were a great many people crying in it, and a church, and toward the end a long window of colored glass, and his mother said “Oh,” once, very quietly, and wrote nothing down." },
    { t: 'p', text: "Every time the show went to a commercial his father said “Hm” at the screen, not about the commercial, about whatever had come before it, and Teddy made a hash mark on his own forearm with the pen without looking up. By ten o’clock there were six." },
    { t: 'p', text: "And every time the show went to a commercial, Wes’s phone lit in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "im on a couch between 2 sisters. they ruled i cant talk. this is texting. i checked the ruling", time: 'Sun 9:14 PM' },
      { from: 'sully', text: "i stopped watching this show at the hatch. i am now very committed. who is the guy with the eyebrows", time: 'Sun 9:31 PM' },
      { from: 'sully', text: "my sister is crying at a commercial for a minivan. i didnt say anything. i cant. its the ruling", time: 'Sun 9:58 PM' },
      { from: 'sully', text: "why is everybody at a church. is it a wedding. it is not a wedding", time: 'Sun 10:40 PM' }
    ] },
    { t: 'p', text: "At the commercial after that one Connor unfolded himself off the carpet and said he was getting a pop, did anybody want a pop, and nobody did, and he looked at Wes on the way past the couch and went into the kitchen. Wes waited a decent interval and went after him." },
    { t: 'p', text: "Connor was standing at the refrigerator with the door open, not getting a pop. He shut it. He had the face he had worn on the doorframe at Elliott Hall, the patient one, a man waiting for a test to finish loading." },
    { t: 'p', text: "“It’s Sunday,” Connor said. “I gave you a week. You looked like you needed the first one.”" },
    { t: 'p', text: "He had. He had stood in a hallway in West Lafayette in a sport coat and asked his brother to cover him at dinner and ask him Sunday, and Connor had said he had said that in December, and Wes had said this one he meant. This was the Sunday. Connor had let one go by on purpose, and was collecting on the second, in a kitchen, during a commercial, with the den ten feet away." },
    { t: 'choice', id: 's5e02m6_connor', style: 'dialogue', prompt: "*“It’s Sunday.”*", options: [
      { tag: 'Where it is', text: "“She’s with somebody. She said she wants it anyway. That’s where it is.”",
        fx: { flag: { s5e2Connor: 'where', s5ConnorSunday: true }, log: "Sun May 23, the kitchen, a commercial. Connor collected his Sunday. I told him she's with somebody, she wants it anyway, that's where it is." },
        blocks: [
          { t: 'p', text: "“She’s with somebody,” Wes said. “You knew that part. She said she wants it anyway. That’s where it is.”" },
          { t: 'p', text: "Connor took that in the way he took in a load table, all of it at once, without moving his face." },
          { t: 'p', text: "“The one on the staircase.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“Okay.”" }
        ] },
      { tag: 'August', text: "“Ask me in August.”",
        fx: { flag: { s5e2Connor: 'august', s5ConnorSunday: true }, log: "Sun May 23, the kitchen, a commercial. Connor collected his Sunday. I told him to ask me in August." },
        blocks: [
          { t: 'p', text: "“Ask me in August.”" },
          { t: 'p', text: "Connor looked at him. He did not get it, and he did not pretend to, which was the best thing about Connor and always had been." },
          { t: 'p', text: "“That’s what everybody keeps telling me,” he said. “The guy in Columbus told me the parking situation would be clearer in August. Purdue told me the diploma comes in August.” He considered his brother. “The one on the staircase.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“Okay.”" }
        ] },
      { tag: 'The staircase', text: "“It’s the one on the staircase. It’s not simple and I’m fine.”",
        fx: { flag: { s5e2Connor: 'staircase', s5ConnorSunday: true }, log: "Sun May 23, the kitchen, a commercial. Connor collected his Sunday. I told him it's the one on the staircase, it's not simple, and I'm fine." },
        blocks: [
          { t: 'p', text: "“It’s the one on the staircase,” Wes said. “It’s not simple. And I’m fine.”" },
          { t: 'p', text: "Connor looked at him for the length of time it took to check whether the last part was true. Apparently it passed." },
          { t: 'p', text: "“Okay,” he said." }
        ] }
    ] },
    { t: 'p', text: "He did not push. He did not ask a second question; Connor had never in his life asked a second question when the first one had been answered, which made him a good engineer and a restful brother. He opened the refrigerator again, for the pop this time, and straightened up into the freezer door, which he had left open above it, and hit his head on the corner of it hard enough to hear." },
    { t: 'p', text: "“Sorry,” he said, to the freezer door." },
    { t: 'p', text: "He was leaving for Columbus on the thirty-first, a week early, to find an apartment within walking distance of a building with a famous church across the street from it, and the house had been treating it the same way it was treating the show. He shut the freezer with the heel of his hand and they went back in." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "the window. ok. ok i get the window", time: 'Sun 11:02 PM' },
      { from: 'sully', text: "i dont get it. i liked it. 100. going to bed", time: 'Sun 11:31 PM' }
    ] },
    { t: 'p', text: "The credits went up with nothing on the screen but an empty beach and wreckage. His mother sat very still with the cork in her hand. His father said “Hm,” a long one, and Teddy marked it, and held up his arm. “That’s nine.”" },
    { t: 'p', text: "At 11:36 the phone went again, and it was not Sully. It was the first text Wes had had from Briscoe Fourth North since the floor had emptied out into a parking lot on the eighth." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'juice', items: [
      { from: 'juice', text: "a CHURCH. six years. six years of my life. i took notes. i had a spreadsheet of the numbers. the numbers are never explained. the window has every religion on it like a food court. my mother asked me what happened and i could not tell her and she does not even watch it. probability i rewatch it: zero. probability i rewatch it tonight: high. lincoln would have minuted this better", time: 'Sun 11:36 PM' }
    ] },
    { t: 'choice', id: 's5e02m7_juice', style: 'phone', app: 'sms', thread: 'juice', prompt: "*lincoln would have minuted this better*", options: [
      { tag: 'Agree', text: "lincoln would have voted it down", sms: "lincoln would have voted it down", time: 'Sun 11:38 PM',
        fx: { flag: { s5e2Juice: 'lincoln' }, log: "Sun May 23, 11:36 PM. Juice was furious about the end of LOST. I said Lincoln would have voted it down." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'juice', items: [
            { from: 'juice', text: "two votes. it would have been two votes. thats the lincoln number", time: 'Sun 11:39 PM' }
          ] }
        ] },
      { tag: 'Ellen', text: "my mom said oh. thats all she said. she had a legal pad", sms: "my mom said oh. thats all she said. she had a legal pad", time: 'Sun 11:38 PM',
        fx: { flag: { s5e2Juice: 'ellen' }, log: "Sun May 23, 11:36 PM. Juice was furious about the end of LOST. I told him my mom said oh, and that she had a legal pad." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'juice', items: [
            { from: 'juice', text: "your mom is a professional. i respect the legal pad. oh is the correct review", time: 'Sun 11:39 PM' }
          ] }
        ] },
      { tag: 'Tease', text: "you took notes?", sms: "you took notes?", time: 'Sun 11:38 PM',
        fx: { flag: { s5e2Juice: 'notes' }, log: "Sun May 23, 11:36 PM. Juice was furious about the end of LOST. I asked if he took notes." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'juice', items: [
            { from: 'juice', text: "SIX YEARS of notes. color coded. i am pre med. i am going to throw them in the white river", time: 'Sun 11:39 PM' },
            { from: 'juice', text: "i am not going to throw them in the white river", time: 'Sun 11:40 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "The others went up. Teddy went up with his arm held out in front of him like a cast so the count would not smudge. Nora went up without a sound. Connor went up and hit his head on the top of the stairwell, gently, and said something to it. His father went up last of the men, and the fourth stair complained under him." },
    { t: 'p', text: "His mother was at the sink, drying one glass." },
    { t: 'p', text: "Wes brought her the bowl from the den. She took it and did not put down the glass. She went on drying it. It was the dry side of dry; it had been dry a while." },
    { t: 'p', text: "“Page two is on your father’s desk,” she said. “Under the lamp. Squared to the edge. He’s had it there since Mother’s Day.”" },
    { t: 'p', text: "Wes did not say anything." },
    { t: 'p', text: "“He hasn’t asked you. You haven’t told him.” She held the glass up to the light over the sink and found nothing wrong with it and went on drying it anyway. “I’m not saying anything. I’m drying a glass.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I know you know.” She put the glass in the cupboard, finally, among the others, where you could not tell it from them. “Go to bed. You’ve got wire.”" },
    { t: 'p', text: "On the way past the front hall he stopped at the board. His father’s black capitals had come down sometime in the week and nothing had replaced them. His mother’s green, *Odyssey — Teddy — 6:15 Tues.* Nora’s purple, small, in a corner. And Teddy’s orange, from last Tuesday, still up, still underlined twice: ***THURS. PART TWO: COST. ATTENDANCE MANDATORY.*** It had been delivered on Thursday. Teddy had declined to erase it on the grounds that the committee had not yet voted, and had added a line beneath, smaller, in the same orange: ***RESULTS PENDING.***" },
    { t: 'set', fx: { flag: { s5TeddySlide2: true, s5TackClarksville: true } } },
    { t: 'p', text: "Wes went up. The fourth stair said what it always said. Under his own door there was no light, and he went in and wound the watch in the dark, twenty turns, and lay down with the phone on his chest, and the last thing on it was a hundred, with a period after it." }
  ],
  next: 'franklin'
});
