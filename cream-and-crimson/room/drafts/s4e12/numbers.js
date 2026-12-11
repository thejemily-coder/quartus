// S4E12 numbers — "Boots" — phone scene. Mon May 3, afternoon. Three telephones, in order.
// (a) 3:10 PM, the Kelley Undergraduate Building, his locker (the clean-out notice from cold_open): *Doug* texts first, as promised
//     (*it's may.* / *this is doug btw.* / a third, absurd, about Speedway). m4 s4e12m4_doug (hi | fire | happy): light; no plan.
// (b) 4:30 PM, Hannah's Monday (he calls; she is on the Forest steps between a clinical write-up and a squad orientation). m2
//     s4e12m2_number ("One." | "One. Same one."). She asks nothing she was not told. NO rule, NO "recovery room", NO *me: 6.* New: done
//     Thursday, home by supper; ride-along shifts at home from the fifteenth; "Monday still exists in June. I checked." The piece:
//     "She kept my four sentences in order." + her own E11 "Don't tell her" turned knowingly ("Same as last time"). She does not take
//     his pulse: "fine" is a chart note she distrusts (her own E10 "You're fine" known). Text sign-off lowercase, ends *monday.*
//     She learns nothing of the ending (the bench is Wednesday). He does not tell her the declination (not on the WHO KNOWS list).
// (c) 6:05 PM, Jim, ninety seconds (ruling 10: the group's two clinics; Jim on the building committee; the contractor's labor crew).
//     Declination: s4e12Declined 'dad' -> Jim has read the forward; else Wes tells him in one sentence. "Good." / "That's the end of the
//     paperwork. It isn't the end of it." "Monday the seventeenth. Seven. Noblesville, not Carmel..." / "You'll work for the
//     superintendent. You'll answer to me." / boots, "Not those." / "Hm." m3 s4e12m3_jim (sir | boots | schedule). Then: "Your mother
//     says you've registered. I'd like to see the fall schedule when you're home. All of it." "Yes, sir." Ellen behind him: Saturday.
// NEVER: Hannah's rule; *me: 6.*; a parcel, Fairfax, Denny's road, "teach"; Wes saying he will teach.
// Flags: dougTexted, s4e12Doug, hannahMay3, s4e12Number, jimBoots, summerJob:'jim', kelleyWaits, s4e12Jim. Stats: hannah.bond +1,
// fatherSon +1.
PART('numbers', {
  title: "Boots",
  location: "Kelley · Briscoe Quad · the phone",
  time: 'Mon May 3, 2010 · 3:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The lockers in the basement of the Kelley building were the narrow gray kind, two high, with a vent at the top that let out the smell of whatever you had forgotten in October. His had a calculator manual in it, a dress shirt still on its hanger from a presentation in March, half a roll of antacids and a rain jacket he had been looking for since spring break. He was standing in front of it with the door open and the notice in his hand, *Contents remaining will be discarded*, deciding whether the antacids counted as contents, when the phone went in his pocket." },
    { t: 'p', text: "Not a call. Three texts, close together, like somebody knocking." },
    { t: 'set', fx: { flag: { dougTexted: true } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "it's may.", time: '3:10 PM' },
      { from: 'Doug', text: "this is doug btw.", time: '3:10 PM' },
      { from: 'Doug', text: "speedway update: my dad's car is very fast and also a little on fire. this is normal for may. nobody is worried except the car", time: '3:11 PM' }
    ] },
    { t: 'p', text: "He stood there with the locker open. She had said on a roof that she would, and that he would not, and that this was fine because she was a caller. It was the third of May. She had waited two days, which he suspected was a personal record." },
    { t: 'choice', id: 's4e12m4_doug', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*Doug, of Speedway.*", options: [
      { tag: 'Light', text: "tell doug i said hi", sms: "tell doug i said hi", time: '3:12 PM',
        fx: { flag: { s4e12Doug: 'hi' }, log: "Mon May 3. Piper texted first, as Doug. I told her to tell Doug I said hi." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "doug says hi back. doug is a jacket. doug is very loyal", time: '3:13 PM' }
          ] }
        ] },
      { tag: 'Joke', text: "is the fire part of the plan", sms: "is the fire part of the plan", time: '3:12 PM',
        fx: { flag: { s4e12Doug: 'fire' }, log: "Mon May 3. Piper texted first, as Doug. I asked whether the fire was part of the plan." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "fire is never part of the plan. fire is part of the MONTH. different thing lambda", time: '3:13 PM' }
          ] }
        ] },
      { tag: 'Warm', text: "happy may, doug", sms: "happy may, doug", time: '3:12 PM',
        fx: { flag: { s4e12Doug: 'happy' }, log: "Mon May 3. Piper texted first, as Doug. I wished Doug a happy May." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "HE TEXTED BACK. the month is going great already", time: '3:13 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Nothing came after that. She did not ask him anything, or suggest anything, or want anything that he could see. It was a car going by very fast with the window down. He took the antacids and left the dress shirt for the university to discard, and found, going up the stairs into the light with the rain jacket over his arm, that he had not been thinking about anything else for nearly two minutes." },
    { t: 'card', kind: 'time', text: "4:30 PM" },
    { t: 'p', text: "He called her from the bench outside Briscoe, because it was Monday, and the number was due, and you did not text a number to Hannah Reyes in a week when you could hear it in your own voice; she would hear it anyway and charge you for the difference." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "Calling Hannah…", time: 'Mon 4:30 PM' }
    ] },
    { t: 'p', text: "She picked up on the second ring with the wind in the phone. The Forest steps; he could hear the bus pulling away from the stop below them, and somebody’s frisbee, and a door with a bad closer. She was between a clinical write-up due at five and an orientation for the squad at seven, and she told him so first, so that he would know how many minutes he had." },
    { t: 'p', text: "“Monday,” Hannah said." },
    { t: 'choice', id: 's4e12m2_number', style: 'dialogue', prompt: "*The week’s number.*", options: [
      { tag: 'Plain', text: "“One.”",
        fx: { flag: { s4e12Number: 'one' }, log: "Mon May 3. Hannah's Monday. I gave her one." },
        blocks: [
          { t: 'p', text: "“One.”" },
          { t: 'p', text: "“One.” A pause in which he could hear her not asking which. She knew which. She had been told which a week ago, on these steps, and she did not make people say a thing twice. “Okay. One holds.”" }
        ] },
      { tag: 'Truth', text: "“One. Same one.”",
        fx: { flag: { s4e12Number: 'same' }, log: "Mon May 3. Hannah's Monday. I gave her one. The same one." },
        blocks: [
          { t: 'p', text: "“One. Same one.”" },
          { t: 'p', text: "“You didn’t have to say the second part. I’d have guessed it.” He could hear that she was glad he had said it anyway. “Okay. Same one. That’s a week. A week is a real number.”" }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'hannah.bond': 1 }, flag: { hannahMay3: true } } },
    { t: 'p', text: "That was all she did with it. She did not ask how it was going, or whether it was going anywhere, or anything else she had not been given. She had her own news, and she put it down in a row the way she put down vitals." },
    { t: 'p', text: "“I’m done Thursday. Pharm’s Wednesday at eight, then a practical Thursday morning, and then I’m in my car with a laundry basket of everything I own and I’m home by supper. My mom’s already said *supper.* She said it on the phone last night like a threat.” The door with the bad closer banged. “I’ve got ride-alongs at home from the fifteenth. Nights. Eleven to seven, three a week, in the back of a rig with two guys who’ve been doing it since I was in kindergarten and are going to call me *kid* the whole summer.”" },
    { t: 'p', text: "“You’ll make them stop.”" },
    { t: 'p', text: "“I’ll make them stop by July.” She said it as if she had already written it on a calendar. “And Wes. Monday still exists in June. I checked. It’s on every one of them.”" },
    { t: 'p', text: "“I’ll send a number.”" },
    { t: 'p', text: "“You’ll send a number,” she agreed, which was not the same as believing it. Then, in a different voice, the one with nothing in front of it: “I read it. This morning. It was on the table in the lobby, somebody’d left it open to her page.” She did not say whose page; she did not need to, and she did not say *your friend* either, which was what she had called her a week ago. “She kept my four sentences in order. Every word. I counted.” A short breath through her nose. “Same as last time. Don’t tell her.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“I know you won’t. That’s why I said it.” A pause, and he could feel her listening to the line, the way she listened to a chest. She did not ask him for fifteen seconds of his wrist. “You sound fine.”" },
    { t: 'p', text: "“I am fine.”" },
    { t: 'p', text: "“Yeah. I’ve got *fine* in a lot of chart notes. I don’t trust it in any of them.” But she let it lie there; it was Monday, and it had been a number with no story, and she had a write-up at five. “Okay. I have to go be smart about a kidney.”" },
    { t: 'p', text: "“Go.”" },
    { t: 'p', text: "“Okay,” said Hannah, and hung up first, the way she always did, like somebody closing a chart and putting the pen back in her pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "one. a week of it. home thursday. monday.", time: '4:41 PM' }
    ] },
    { t: 'p', text: "He read it on the bench with the rain jacket across his knees. *A week of it.* She had counted it the way she counted everything, without grading it, and filed it, and gone to be smart about a kidney. In three days she would be in a Camry on 37 with a laundry basket on the passenger seat, and in two weeks she would be in the back of an ambulance at three in the morning being called *kid,* and on every Monday in between there would be a text with a period at the end of it. That was the whole of what she had said about the summer. It was enough to make the summer seem like a place where things went on happening at their proper times." },
    { t: 'card', kind: 'time', text: "6:05 PM" },
    { t: 'p', text: "His father called at five past six, which meant he was between the hospital and the car, standing by the driver’s door in the doctors’ lot with the keys in his hand. Wes could tell the way you can tell a room by its echo. Jim Kincaid did not call from inside cars. He regarded a telephone in a moving vehicle as a fracture that had not happened yet." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Dad', items: [
      { from: 'jim', text: "Dad · incoming call", time: 'Mon 6:05 PM' }
    ] },
    { t: 'if', cond: "f.s4e12Declined === 'dad'", then: [
      { t: 'p', text: "“I read your forward.” No hello; there never was. “Twice, this morning. Your mother read it a third time out loud, which I didn’t need.”" },
      { t: 'p', text: "“Yeah.”" }
    ], else: [
      { t: 'p', text: "“Wes.”" },
      { t: 'p', text: "He said it before his father could say anything else, because it had to be said by him and in one sentence. “The prosecutor declined to file. It came Friday. I opened it last night.”" },
      { t: 'p', text: "A silence about as long as it took a man to take his keys from one hand to the other." }
    ] },
    { t: 'p', text: "“Good,” his father said. And then, in the same voice, as if it were the second line of a prescription: “That’s the end of the paperwork. It isn’t the end of it.”" },
    { t: 'p', text: "Wes did not ask what he meant. He knew what he meant. It was a knuckle that did not sit right and a man on a staircase going backward, and none of that had been filed anywhere, and none of it was going to be declined." },
    { t: 'p', text: "“The other thing,” Jim said. “The group’s building out two clinics. I sit on the committee. The contractor’s taking you on the labor crew.” A car door somewhere near him; not his. “Monday the seventeenth. Seven. Noblesville, not Carmel. There’s nothing to carry at Carmel yet; it’s a hole with a fence round it.”" },
    { t: 'p', text: "“Noblesville,” Wes said." },
    { t: 'p', text: "“You’ll work for the superintendent. You’ll answer to me.” He let that sit exactly as long as it needed to and not longer. “Bring boots. Real ones. Not those.”" },
    { t: 'p', text: "He did not need to say which those. There was a pair of tan boots in the closet at home with the laces never once done up, bought for a look and worn to a bonfire, and his father had looked at them across a kitchen for two Christmases running and said nothing, which was more than saying something." },
    { t: 'p', text: "“Hm,” said Jim Kincaid. It was the short one. A receipt." },
    { t: 'choice', id: 's4e12m3_jim', style: 'dialogue', prompt: "*Seven o’clock. Noblesville. Boots.*", options: [
      { tag: 'Plain', text: "“Yes, sir.”",
        fx: { flag: { s4e12Jim: 'sir' }, log: "Mon May 3. Dad called. A job on a crew from the 17th, the Noblesville site, seven, boots. I said yes, sir." },
        blocks: [
          { t: 'p', text: "“Yes, sir.”" },
          { t: 'p', text: "“Good.” His father seemed to file it." }
        ] },
      { tag: 'Ask', text: "“What kind of boots.”",
        fx: { flag: { s4e12Jim: 'boots' }, log: "Mon May 3. Dad called. A job on a crew from the 17th, the Noblesville site, seven. I asked what kind of boots." },
        blocks: [
          { t: 'p', text: "“What kind of boots.”" },
          { t: 'p', text: "“Steel toe. Leather. Laces you can tie. There’s a place on Range Line that’s fit half the county.” A pause that might, in another father, have been amusement. “You’ll hate them for a week. Then you won’t.”" }
        ] },
      { tag: 'Ahead', text: "“I’ll bring my schedule, too.”",
        fx: { flag: { s4e12Jim: 'schedule' }, log: "Mon May 3. Dad called. A job on a crew from the 17th, the Noblesville site, seven, boots. I said I'd bring my schedule too." },
        blocks: [
          { t: 'p', text: "“I’ll bring my schedule, too.”" },
          { t: 'p', text: "A beat on the line. “I was coming to that,” his father said, and sounded, for one second, very slightly put out at having been arrived at early." }
        ] }
    ] },
    { t: 'set', fx: { stat: { fatherSon: 1 }, flag: { jimBoots: true, summerJob: 'jim', kelleyWaits: true } } },
    { t: 'p', text: "“Your mother says you’ve registered,” Jim said. “I’d like to see the fall schedule when you’re home. All of it.”" },
    { t: 'p', text: "*All of it.* There was a second page to the fall schedule. His father had heard, somewhere, that there was a second page, and he was not asking about it, and he was not going to ask about it on a telephone in a parking lot. He was telling Wes to bring it to a kitchen table and put it down in the light." },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "Behind his father, faint, as if from inside a car with the window down, Wes heard his mother: *Ask him what he wants Saturday. Ask him, Jim. Don’t just—*" },
    { t: 'p', text: "“Your mother wants to know what you want to eat Saturday.”" },
    { t: 'p', text: "“Anything.”" },
    { t: 'p', text: "“He says anything,” Jim reported, away from the phone, and Wes heard Ellen say something about *anything* that he did not catch, and his father say *Hm* to that as well, and then the line closed. Ninety seconds, about. He had not been asked how he was. In his father’s family that was a form of respect, and today, sitting on a bench outside a dormitory with a rain jacket across his knees and a newspaper in his back pocket, he took it as one." }
  ],
  next: 'off_the_record'
});
