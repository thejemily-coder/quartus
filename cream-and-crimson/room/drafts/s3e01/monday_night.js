// S3E01 monday_night — "Watching or looking". S3 caps: romance 30, others 20, wes.want -12..+12.
// No backWay increment (not dramatized as the back way). isaiah.bond +1 on 'looking' only (10 -> 11, clamp 20). fatherSon 0.
// Isaiah never names her. The photograph is one sentence. No comment thread read aloud.
// Deviation: Isaiah is on the BOTTOM bunk (canon: Wes has the top; s2e08 and earlier).
PART('monday_night', {
  title: "Watching or Looking",
  location: "Briscoe Quad · 4 North, room 4N-12",
  time: 'Mon Jan 11, 2010 · 9:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came in by the back, past the dining hall’s dumpsters, because it was nearer the lot and he did not have a lobby left in him." },
    { t: 'p', text: "Four North smelled of microwave popcorn. Lincoln’s door had the LINC stocking on it still, red felt and white cuff, hung from the whiteboard by a binder clip. Nobody had told him Christmas was over. Under the door came the sound of two rice cookers, both on, for redundancy." },
    { t: 'p', text: "The hall’s one loud laptop was on the carpet against Naveen’s door. Its volume key had come off in October and was believed to be in the vent. Naveen was in the shower, singing." },
    { t: 'p', text: "On the screen was Facebook, and Facebook was Bid Day." },
    { t: 'p', text: "There were, as near as Wes could tell, four hundred albums, posted since noon by every girl on Jordan Avenue with a camera, all called some version of BID DAY 2010!!! and all the same picture from a different lawn. Naveen had left one open. Down the side one name went by eleven times, tagged and tagging, typing the same thing in capitals every time, as if the first ten had not taken." },
    { t: 'beat', text: "**Maeve Halloran:** CARE’S A LAMB!!!" },
    { t: 'p', text: "The photograph above it had been taken from the other side of the street: a cream lawn, a lift, a turn, and the sky." },
    { t: 'p', text: "He closed the laptop. He did it for its owner, who had a blog to protect and a battery to think of." },
    { t: 'p', text: "4N-12 had the overhead off and the desk lamp on. Isaiah was on the bottom bunk with his right ankle up on two pillows under a bag of training-room ice. He had his own laptop on his stomach, and on it a game from December, paused, rewound, played. He was watching himself not get the ball." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Booker.”" },
    { t: 'p', text: "That was the whole greeting. It was enough. Wes sat at his desk and got out Kelley, a textbook with a man on the cover in a tie looking at a window." },
    { t: 'p', text: "At 9:20 the phone lit on the desk. It said **HOME.** It was Monday." },
    { t: 'p', text: "The Sunday call was Teddy’s by right and by treaty. This week’s had been lost to a dispute about the Colts, who had the week off, and whether a person could stay up to watch other teams anyway, which Teddy had argued was *scouting* and their mother had ruled was bedtime." },
    { t: 'choice', id: 'e1m6_teddy', style: 'phone', app: 'sms', owner: 'wes', thread: 'mom', time: 'Mon 9:20 PM', prompt: "*Teddy’s Sunday call, on a Monday.*", options: [
      { tag: 'Pick up', text: "Pick up.", noSend: true,
        fx: { flag: { teddyMon: 'took' } },
        blocks: [
          { t: 'p', text: "“Is it true,” Teddy said, with no hello, “that they *run*?”" },
          { t: 'p', text: "“Who?”" },
          { t: 'p', text: "“The girls. Nora says they run down the street. She says it was on Facebook *four hundred times.*”" },
          { t: 'p', text: "“They run.”" },
          { t: 'p', text: "“How fast.”" },
          { t: 'p', text: "Wes considered it honestly, because that was the only way you could answer Teddy and keep your standing. “Faster than you’d think. In jeans. In the snow.”" },
          { t: 'p', text: "“Faster than me?”" },
          { t: 'p', text: "“Some of them.”" },
          { t: 'p', text: "There was a silence on the line while a sixth-grader took that on board. From the kitchen, their mother, at the pitch for questions she knew the answer to: “Is he eating.”" },
          { t: 'p', text: "“Mom says are you eating.”" },
          { t: 'p', text: "“Tell her I’m eating.”" },
          { t: 'p', text: "“He says he’s eating.” Back to the phone, lower: “Did you tell Isaiah?”" },
          { t: 'p', text: "“This morning.”" },
          { t: 'p', text: "“What’d he say?”" },
          { t: 'p', text: "Wes looked at the bottom bunk. Isaiah did not look up from his laptop, and raised one hand, palm out, the way you would in church to say you were present." },
          { t: 'p', text: "“He said you’re the only man in the state of Indiana he trusts on the subject.”" },
          { t: 'p', text: "A longer silence. In Carmel a boy stood very still in a kitchen, being trusted." },
          { t: 'p', text: "“Well,” Teddy said finally. “Two minutes *is* a lot.”" },
          { t: 'p', text: "They did six minutes: the Colts, and why a bye was not the same as resting. Then their mother said the word for bed, and Teddy said “Bye” in the same breath as a door." }
        ] },
      { tag: 'Later', text: "Text Mom: “Ten minutes, bud.”", sms: "tell teddy: ten minutes, bud.",
        fx: { flag: { teddyMon: 'back' } },
        blocks: [
          { t: 'p', text: "He let it ring out and texted his mother’s cell, which lived in a basket with the keys." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'mom', text: "He's timing you.", time: 'Mon 9:21 PM' }
          ] },
          { t: 'p', text: "He read a paragraph about accrual, and at 9:31 exactly he called." },
          { t: 'p', text: "Teddy picked up before it rang on his end." },
          { t: 'p', text: "“That was eleven,” Teddy said." },
          { t: 'p', text: "“It was ten.”" },
          { t: 'p', text: "“It was ten *and the dialing.*” He let it stand, a man who had made his point, and then it was all right. “Is it true they run?”" },
          { t: 'p', text: "They ran. Faster than you would think, in jeans, in the snow. Their mother asked from the kitchen whether he was eating, and at the end Teddy said that two minutes was a lot, and that it was still his position." }
        ] }
    ] },
    { t: 'p', text: "After that it was a dorm room on a Monday. Isaiah watched December. Wes read about accruals." },
    { t: 'p', text: "At some point he looked at the phone. It lay face up on the desk, beside the lamp. It said 11:26 and nothing else." },
    { t: 'p', text: "He read a paragraph. He looked at the phone." },
    { t: 'p', text: "The laptop on Isaiah’s stomach stopped. Isaiah had paused December. He did not take his eyes off the screen, where a younger version of himself stood at the end of a bench in a warm-up shirt with his hands on his knees." },
    { t: 'p', text: "“You watching,” Isaiah said, “or you looking?”" },
    { t: 'choice', id: 'e1m7_looking', style: 'dialogue', prompt: "*You watching or you looking?*", options: [
      { tag: 'Watching', text: "“Watching.”",
        fx: { flag: { isaiahLook: 'watching' } },
        blocks: [
          { t: 'p', text: "“Watching.”" },
          { t: 'p', text: "“Watching’s free,” Isaiah said. “Carry on.” And December began again on his stomach, a ball going somewhere he was not." }
        ] },
      { tag: 'Looking', text: "“Looking.”",
        fx: { stat: { 'isaiah.bond': 1 }, flag: { isaiahLook: 'looking' } },
        blocks: [
          { t: 'p', text: "“Looking.”" },
          { t: 'p', text: "Isaiah nodded at his screen, slowly, as at a fact he had been given." },
          { t: 'p', text: "“Okay. Looking costs.” He pressed play. “Just know what you’re paying.”" },
          { t: 'p', text: "He went back to his film. That was all he was going to say about it. He had picked the words the way he picked a shot, from where he already was." }
        ] },
      { tag: 'Rebounding', text: "“Rebounding.”",
        fx: { flag: { isaiahLook: 'rebounding' } },
        blocks: [
          { t: 'p', text: "“Rebounding.”" },
          { t: 'p', text: "It came out of the bottom bunk before Isaiah could do anything about it: a real laugh, a big one, the kind he rationed, and the ice bag slid off his ankle onto the floor." },
          { t: 'p', text: "“Man.” He reached down for it without looking. “That’s the first thing you’ve said all year I’d put on a shirt.”" }
        ] }
    ] },
    { t: 'p', text: "The clock radio on Isaiah’s desk said 11:38. It had run two minutes behind the truth since August. Isaiah said it gave him two minutes nobody else had." },
    { t: 'p', text: "The phone lit on the desk." },
    { t: 'p', text: "Not a text. A text came on and went off. This stayed on, and buzzed against the wood, and the name on it was not a name." },
    { t: 'p', text: "He was out of the chair with it before the second ring, and through the door, and the stairs were at the end of the hall." },
    { t: 'p', text: "In the room, on the bottom bunk, Isaiah did not look up from December." },
    { t: 'p', text: "“Mm,” he said, to the ceiling." }
  ],
  next: 'first_call'
});
