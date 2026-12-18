// S6E08 hysteria — "Hysteria" (sc 3; Group C; target ~1,700). Fri Oct 15, 2010, night. Assembly Hall, the upper deck.
// Verified (s6_period_notes; sheet §13): women's team introduced first; Matt Roth won the three-point contest (Christian Watford in the final);
//   Victor Oladipo, a freshman, won the dunk contest over Capobianco, Pritchard and Sheehey. NEVER on the page: a start time, attendance, a score.
// Isaiah Booker #00, walk-on, scout team ("a very good Michigan State", his own, E7, not repeated). Simone's sign, kept face down (E7: "She said
//   I'd see it Friday"; he guessed "cardiologist" and she "said it fast" that it wasn't): coined words ***00*** / ***SAME AS BEFORE.***
//   = the doctor's result of his recheck (S6E06, "Same as before", s6IsaiahCleared), which Wes knows. Private, funny on a second look; nothing about Wes.
// "I'm good at holdin'." is Isaiah's (S5E01), quoted by Wes AS Isaiah's. Sully 245 (Tue 242, Thu 244; Sat 246, Sun 247), "Carmel".
// Dani: one text and nothing else (S6E08-7). Close matches after_party: at ten he is in the tunnel, Sully's hand on his shoulder for the stairs.
// m4 s6e08m4_isaiah (stand | sign) -> s6e8Isaiah. m5 s6e08m5_dani (do | prove) -> s6e8Dani. Fixed: s6Hysteria; isaiah.bond +1 (< 30).
PART('hysteria', {
  title: "Hysteria",
  location: "Assembly Hall · the upper deck",
  time: 'Fri Oct 15, 2010 · Evening',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Assembly Hall was lit up for a team that had not played a game yet." },
    { t: 'p', text: "The house had a row near the top of the upper deck, so high that the court was a postcard of a court and the banners hung at eye level, close enough to read the dates on. The seats were steep enough that every man in the row sat with his knees in the back of the man in front. Sully had the aisle for the knee. Tack had the seat beside Wes and sat in it the way he sat in a truck, upright, cap on, as if the building might need to be driven somewhere later." },
    { t: 'p', text: "Below them the whole building was making the noise people make when they have been waiting since March. Nobody had told them there was nothing yet to cheer for. They cheered anyway. It was the night the season started, and the season had not had a chance to disappoint anybody." },
    { t: 'p', text: "Two rows down, on the aisle, Simone sat with a sheet of white poster board face down across her knees. She had been sitting with it like that for an hour. She held it with both hands at the edges, the way a person holds a tray in a crowd, and when the man beside her leaned over to look she turned a shoulder to him without taking her eyes off the floor." },
    { t: 'p', text: "The lights went down. The women came out first, one at a time, each one into a spotlight, each name said long by the man on the microphone and given back by the building. Then the dark again, and a different noise, a deeper one, and the men." },
    { t: 'p', text: "They came out one by one through the tunnel at the end of the floor into a white circle of light that waited for them at half-court. The names got bigger as they went: the man on the microphone saved his breath for the ones the building knew. Jones. Hulls, and Bloomington took that one personally. Watford. Wes could feel it in the seat, every name, through the concrete." },
    { t: 'p', text: "Then the voice came down a little, the way a voice does for a walk-on, and said: “A sophomore, from Warren Township. Number zero zero. Isaiah Booker.”" },
    { t: 'choice', id: 's6e08m4_isaiah', style: 'action', prompt: "Number 00 is introduced.", options: [
      { tag: 'Stand', text: "You are on your feet before the name is finished.",
        fx: { flag: { s6e8Isaiah: 'stand' }, log: "Fri Oct 15, Hoosier Hysteria. They said Isaiah's name. I was on my feet before they finished it." },
        blocks: [
          { t: 'p', text: "Wes was on his feet at *zero zero*, before the man got to the name. The row came up behind him because he had come up, Teo and Dell and then the pledges, who stood at anything, and a row of Lambda Nu men in the top of the upper deck made a noise for a scout-team point guard that a scout-team point guard does not get." },
          { t: 'p', text: "Two rows down, Simone had stood up too. She stood up with the poster board, and turned it over, and held it up over her head." }
        ] },
      { tag: 'The sign', text: "You let Simone’s sign do it, and watch his face find it.",
        fx: { flag: { s6e8Isaiah: 'sign' }, log: "Fri Oct 15, Hoosier Hysteria. They said Isaiah's name. I stayed in my seat and let Simone's sign do it." },
        blocks: [
          { t: 'p', text: "Wes stayed in his seat. Two rows down, Simone stood up alone. She stood up with the poster board, and turned it over, and held it up over her head, and Wes kept his eyes on the floor and on the white circle of light, where Isaiah had just arrived in it." }
        ] }
    ] },
    { t: 'p', text: "The sign said, in crimson capitals a foot high:" },
    { t: 'p', text: "***00***" },
    { t: 'p', text: "And under that, smaller, in black, ruled straight with a yardstick:" },
    { t: 'p', text: "***SAME AS BEFORE.***" },
    { t: 'p', text: "The people around her read it and laughed, the way you laugh at a sign that has gone over your head and seems pleased about it. A man behind her said *Same as before what?* to his wife. Simone did not explain. She held it up." },
    { t: 'p', text: "Wes knew what it was. It was what a doctor had said, on a Monday morning eleven days ago, in a clinic at nine, after the five-fifteen session, to a walk-on with his pulse on masking tape on his water bottle: *Same as before.* It was the best sentence anybody had said to Isaiah all fall. She had put it on a poster board and carried it face down for an hour, and told him that *cardiologist* was not on it, fast, because it was not." },
    { t: 'p', text: "Down on the floor Isaiah stood in the light with his hands at his sides and looked up into the building, the way they all did, at nothing in particular, at the whole roaring bowl of it. Then his face moved. It went up and across and stopped, two rows under the Lambda Nu row in the top of the upper deck, and found the sign, and read it." },
    { t: 'p', text: "Even from up there, Wes saw it land. Isaiah put his head down, quick, and laughed at his own shoes, and then he lifted one hand to the height of his shoulder, two fingers up, toward a girl with a poster board, and jogged out of the light to the end of the line." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s6Hysteria: true } } },
    { t: 'p', text: "Simone sat down. She turned the sign face down on her knees again, as if it had done what it was for and was not for anybody else." },
    { t: 'p', text: "Later they ran layup lines, the whole team in two lines on the near basket with the band playing, and Isaiah took his turn in them like everybody, and laid it in off the glass, soft, and went to the back of the line. It was the only time he touched the ball all night. It was enough. It was a scrimmage night, and he was on the roster in the program, and his name had been said into a microphone in Assembly Hall, and he had seen what the girl had written." },
    { t: 'p', text: "Between the introductions and the contests there was a stretch of music and cheerleaders, and the house used it to stand up and stretch and say things to each other over the noise. Sully reached across Tack and held his phone out in front of Wes’s face." },
    { t: 'p', text: "It was open to their thread. At the bottom of it was his text from that morning, sent at five-fifteen, digits and a period: ***245.*** Under it there was nothing." },
    { t: 'p', text: "“You owe me one,” Sully said. “I let it slide all day. I figured there was a truck coming. I don’t let it slide past midnight.”" },
    { t: 'p', text: "“Two forty-five,” Wes said." },
    { t: 'p', text: "“Two forty-five, Carmel.” Sully took the phone back and looked at it with satisfaction, as if the number had been checked against a receipt. Tack, between them, had not turned his head. He had heard every word, and he nodded once at the court, as at a man who had done his job." },
    { t: 'p', text: "The three-point contest went to Roth, who shot it as though nobody were watching. Watford was in the final with him and made the building think about it for a rack and a half. From the top of the upper deck the ball was a small orange idea that went up and fell through, and every time it fell through the whole place said so." },
    { t: 'p', text: "Then the dunk contest, and the building got up on its feet and stayed there. Capobianco went, and Pritchard, and Sheehey. Then another freshman, a kid from Maryland whom nobody in the row had heard of until that night, ran in from the side and went up so high and so late that Dell said a word in front of a family and apologized to the family. Oladipo. He won it going away. The building took his name home with it." },
    { t: 'p', text: "Sully watched him the whole way down from the last one and pronounced on him with the authority of a man from the South Side who had watched a great deal of basketball on television with four sisters talking through it." },
    { t: 'p', text: "“Nice kid,” he said. “Bounces. Can’t shoot. Dunk-contest guys never learn to shoot. He’ll give you ten good minutes off the bench his junior year and the girls will love him.” He folded his arms. “Mark it. Ten minutes.”" },
    { t: 'p', text: "Dell wrote it down. Dell wrote everything down." },
    { t: 'p', text: "Tack was not watching the dunks. Wes had noticed it a while back: Tack’s eyes stayed on the bench end of the floor, on the far end of the row of folding chairs where the walk-ons sat, where Isaiah was sitting with his elbows on his knees and his hands loose between them, watching his teammates fly." },
    { t: 'p', text: "“He don’t sit like a walk-on,” Tack said." },
    { t: 'p', text: "Wes looked. Isaiah was not slumped and he was not straining. He sat like a man who had been given a seat and meant to keep it, still all the way through, the only still thing on the floor." },
    { t: 'p', text: "“He says he’s good at holding,” Wes said. “He told me so once. That’s his line, not mine. He is.”" },
    { t: 'p', text: "Tack watched Isaiah a while longer. “Huh,” he said, which from Tack was a citation." },
    { t: 'p', text: "Wes’s phone went in his jacket. He knew the ring of that phone the way you know a voice on the stairs: a prepaid Razr in the Region, ten cents a text, and every one of them paid for." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "homecoming. who wins. me. i win.", time: 'Fri 9:41 PM' }
    ] },
    { t: 'p', text: "There was nothing else under it, and there would not be. It was a whole message. She had sent it from the desk at Briscoe, most likely, or from a room with mock-trial binders on the floor, eight days out from the invitational, and it was the kind of text that is answered or is not, and does not get a second one." },
    { t: 'choice', id: 's6e08m5_dani', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Fri 9:43 PM', prompt: "Dani: *homecoming. who wins. me. i win.*", options: [
      { tag: 'Concede', text: "*you do.*", sms: "you do.",
        fx: { flag: { s6e8Dani: 'do' }, log: "Fri Oct 15. Dani texted that she wins Homecoming. I told her she did." },
        blocks: [
          { t: 'p', text: "He sent it and put the phone away. Nothing came back. Nothing needed to. In the Region, a concession was a receipt." }
        ] },
      { tag: 'Prove it', text: "*prove it the 23rd. 9 am. i'll be there.*", sms: "prove it the 23rd. 9 am. i'll be there.",
        fx: { flag: { s6e8Dani: 'prove' }, log: "Fri Oct 15. Dani texted that she wins Homecoming. I told her to prove it on the 23rd, 9 AM, and that I'd be there." },
        blocks: [
          { t: 'p', text: "He sent it and put the phone away. Nothing came back. She had the date already. She had given it to him. He had only handed it back to her with his name on it." }
        ] }
    ] },
    { t: 'p', text: "It ended the way those nights end, with the band and the lights all the way up and the building standing a little longer than it had to, not wanting to give the season back yet. The house went down the steep steps in a line, a man at a time, and then into the tunnel, and the tunnel was full of everybody, shoulder to shoulder, warm and loud and smelling of popcorn and October." },
    { t: 'p', text: "On the stairs down Sully put a hand on Wes’s shoulder for the knee, as he did on stairs, and kept it there." },
    { t: 'p', text: "Up ahead, over the heads, Tack was walking at the front of the house, a head above the crowd, like a man who has always known the way out of buildings. Behind them the building was letting go of its noise. Ahead of them, on Jordan Avenue, there was a house with a list on a clipboard and two pledges on every door, about to be full." }
  ],
  next: 'after_party'
});
