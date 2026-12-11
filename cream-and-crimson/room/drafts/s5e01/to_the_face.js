// S5E01 to_the_face — "Three O'Clock, Your Time" — TIER-1 (Wes/Caroline). CALL #99. The Kincaids' back step, Carmel.
// Fri May 14, 11:58 PM EDT. Heat 2. Short, strange, the quiet stretches easy. "I shall be at your river at three o'clock tomorrow. Your
// time. The desk has consulted a map." / "I do. I said to your face. I find I meant the whole face." His "I'll be there." given back
// about a river (s4e12Friday). Her true sentence, in case anyone asks. He tries once more: "Caroline—" (his S5 #1) / "Three o'clock,
// Wes." (her S5 #3). The line stays open two or three seconds. He is completely happy.
// NEVER: any hard sentence; Reid's whereabouts; a hint of what she will say; Ruth Ann named.
// Stats: calls.count +1 (-> 99); caroline.tension +1.
PART('to_the_face', {
  title: "Three O’Clock, Your Time",
  location: "Carmel · the Kincaids’ back step",
  time: 'Fri May 14, 2010 · 11:58 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The house had gone up to bed in order of rank. Teddy first, under protest. Then his mother, with a garment bag over the banister for the morning, and his father, who had checked the truck’s tires in the dark with a flashlight and said nothing about them. Nora’s light was still on. Connor was already in West Lafayette, with a gown on a hanger." },
    { t: 'p', text: "Wes had been on the back step since half past eleven. The yard was dark, and it smelled of the grass he had cut on Wednesday. He had the phone on his knee, face up." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Fri 11:58 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1, 'caroline.tension': 1 } } },
    { t: 'p', text: "He had it before the first ring was done." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“I shall be at your river at three o’clock tomorrow. Your time. The desk has consulted a map.”" },
    { t: 'p', text: "He had spent a day and a half not asking why she wanted the name of a town. He found that he had known since Thursday. He had kept it face down, like a card you are afraid to turn over in case it is the right one." },
    { t: 'p', text: "“You don’t have to drive two and a half hours,” he said." },
    { t: 'p', text: "“I do. I said to your face. I find I meant the whole face.” He could hear her smiling. It changed the vowels. “There is a park on the west bank, by a footbridge. It has a name I decline to attempt by telephone. I shall spell it for you instead.” She did, a letter at a time. “You will know it. It is the one with a river in it.”" },
    { t: 'p', text: "“I’ll find it.”" },
    { t: 'p', text: "“You will. You are local.”" },
    { t: 'p', text: "Then neither of them said anything. It went on a good while. A week ago he would have counted it. He let this one go by like a slow car on a road with nobody behind it. He could hear a room on her end: a clock, and far off a door. A moth was working on the light over the Kincaids’ back door." },
    { t: 'p', text: "“You said *I’ll be there* about a porch,” Caroline said. “On a Thursday, over a tray. You did not sound as though you believed it would be worth the sitting. You were there anyway. I am saying it about a river.”" },
    { t: 'p', text: "“To the face.”" },
    { t: 'p', text: "“To the face. Yes. You may use it the once. It is mine.”" },
    { t: 'p', text: "“I’ve got a brother to watch walk first. And then pictures. My sister’s shooting it on film, so the pictures are going to take a while.”" },
    { t: 'p', text: "“Then I shall be early, and you will be on time, and I shall have the river to myself for a little. I should like that. I have a thing or two to say to it first.” A pause. “I have a sentence ready, incidentally. In case anyone asks where I am going. *A friend’s brother is graduating.*”" },
    { t: 'p', text: "“That’s true.”" },
    { t: 'p', text: "“It is the truest thing I shall have said in that house all week.” She laughed at it, shortly, the real one, into a house with people asleep in it." },
    { t: 'p', text: "“Do I bring anything?”" },
    { t: 'p', text: "“Nothing. No.” She reconsidered. “Something to drink that is not tea. I have had a week of tea in this house, and all of it has been poured *at* me.”" },
    { t: 'p', text: "“I know a place.”" },
    { t: 'p', text: "“Naturally you do. The correspondent has a place in every county. It is the one thing the desk has never had to check.”" },
    { t: 'p', text: "The second quiet was longer than the first. The moth gave up on the light and tried the screen. He thought about three o’clock. It was fifteen hours and two minutes off, and he was not going to tell her that he had worked it out." },
    { t: 'p', text: "There was the one thing. He had started it on Sunday and been stopped, and it had sat in his mouth all week like a seed. He did not want to carry it down to a river and have it be the first thing out." },
    { t: 'p', text: "“Caroline—”" },
    { t: 'p', text: "“Three o’clock, Wes.”" },
    { t: 'p', text: "She said it gently, and she said it at once. He shut his mouth on the rest." },
    { t: 'p', text: "The line stayed open. One second. Two. He could hear her breathing, and she could certainly hear him. Neither of them put anything into it. Three." },
    { t: 'p', text: "Then it was not open." },
    { t: 'p', text: "Four minutes and eleven seconds. Most of it had been nobody talking. He turned the phone over on his knee and looked at the yard: the dark shape of the maple, the eleven birdhouses off his mother’s list, back on their posts, a strip of light from Nora’s window lying across the grass." },
    { t: 'p', text: "He was completely happy." },
    { t: 'p', text: "He sat with it for a while. It was not a thing he had much practice holding, and he was careful. Then he went in and wound the watch, and lay down on top of the covers in his clothes, and did not sleep much. He did not mind." }
  ],
  next: 'elliott_hall'
});
