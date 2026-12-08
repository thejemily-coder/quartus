// S4E03 cold_open — "Incorrigible" — TIER-1 (Group A, the desk). Mon Mar 22, 7:02 AM text; Jordan Avenue, the Lambda Nu porch steps
// to the corner, 7:38-7:52 AM EDT; coda on the steps. Wes, Caroline; Bernie at the corner. USER Q1: their first time face to face since
// the drunk call (#58) and the desk exchange; before anyone else is around, ONE short private exchange that acknowledges the call without
// naming it ("The desk has been told it was incorrigible." / "The desk said that about itself." / "The desk stands by it." / "We're all
// right, Kincaid." / "We're all right." / "We were always going to be all right..."); thirty seconds of nothing; then public, instantly
// (Bernie: "Huh." "That's yes."; "Tuesday. Under the clock..."). No "Wes", no "sorry", no "drunk", no "snow", no "stop", no touch.
// Wes never says "Caroline" to her. s4e3c1_first desk [canon] / walk / silent (texture). s4e3m1_hannah "4." [canon] / "4. And 4." / skip.
// No glider yet (one clause). Coffee from the house kitchen; the ring from somebody else's cup (rhyme, unmarked). No stats.
PART('cold_open', {
  title: "Incorrigible",
  location: "Jordan Avenue · the Phi Lambda Nu porch to the corner",
  time: 'Mon Mar 22, 2010 · 7:38 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was up anyway." },
    { t: 'p', text: "Isaiah’s alarm went at seven, one bar of a clock radio killed with the flat of a hand, and under the window the radiator was knocking in the wall like a man locked out of his own house. Wes lay on the top bunk, twenty-eight inches under the ceiling tile, awake, and at two minutes past seven the phone by his head lit the tile blue." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is walking to an 8:00. It will pass the Lambda Nu porch at 7:41. This is not an invitation. It is a schedule.", time: 'Mon 7:02 AM' }
    ] },
    { t: 'p', text: "It was the first thing on that thread since Sunday on the interstate. He read it twice. He did not answer it; nothing in it asked to be answered. It was a schedule." },
    { t: 'p', text: "The house had coffee; Briscoe had a vending machine that gave change in dimes. That was the reason, if anybody had asked." },
    { t: 'card', kind: 'location', text: "The Phi Lambda Nu porch · 7:38 AM" },
    { t: 'p', text: "Teo’s urn was going in the kitchen already, beside a stack of mugs that did not match. He took the one on top and filled it and sat on the porch steps with it in both hands." },
    { t: 'p', text: "Jordan was empty: one jogger in a Purdue sweatshirt, which on this street was a kind of bravery, and a bread truck idling two doors down. The morning had a bite in it on purpose, to let you know whose state you were back in. The glider at the end of the porch, which nobody had sat in since October, had a skin of pollen on the seat." },
    { t: 'p', text: "He drank the coffee, which was strong enough to have opinions, and looked south down Jordan toward Read, and saw nobody, and did not look at the time." },
    { t: 'p', text: "At forty-one minutes past seven she came up Jordan." },
    { t: 'p', text: "She came up the middle of the sidewalk as if a line had been painted down it for her personally. The camel coat, buttoned to the throat. The bag on her shoulder. The BlackBerry in her right hand, held out a little like a stopwatch somebody had just clicked. There was color across her cheekbones that she had not had on the twelfth, a band of windburn the shape of a pair of goggles. She did not look at the porch until she was in front of it, and then she looked exactly once, at him on the steps, and did not slow down." },
    { t: 'p', text: "He stood up with the coffee." },
    { t: 'choice', id: 's4e3c1_first', style: 'dialogue', prompt: "*7:41. Exactly.*", options: [
      { tag: 'Desk', text: "“Morning, Desk.”",
        fx: { flag: { s4e3First: 'desk' }, log: "Mon Mar 22. 7:41 AM. Said good morning to the desk on Jordan." },
        blocks: [
          { t: 'p', text: "“Morning, Desk.”" },
          { t: 'p', text: "“Good morning, correspondent.” She had not broken stride. She said it to the street ahead of her, pleasantly, the way you say it to a doorman you like. He came down the steps and fell in beside her, and she let him, and adjusted nothing." }
        ] },
      { tag: 'Ask', text: "“You walk this way now?”",
        fx: { flag: { s4e3First: 'walk' }, log: "Mon Mar 22. 7:41 AM. Asked the desk if it walked this way now." },
        blocks: [
          { t: 'p', text: "“You walk this way now?”" },
          { t: 'p', text: "“The desk walks this way on Mondays.” She had not broken stride. “It has an eight o’clock in the Kelley building and a route that it finds efficient. You were sent the schedule.” He came down the steps and fell in beside her, and she let him, and adjusted nothing." }
        ] },
      { tag: 'Walk', text: "Fall into step. Say nothing.",
        fx: { flag: { s4e3First: 'silent' }, log: "Mon Mar 22. 7:41 AM. Fell into step with the desk on Jordan without a word." },
        blocks: [
          { t: 'p', text: "He came down the steps and fell in beside her without a word, coffee and all, and she let him, and adjusted nothing. She looked once, sideways, at the mug." },
          { t: 'p', text: "“The correspondent is up,” she said, to the street." }
        ] }
    ] },
    { t: 'p', text: "They walked, a foot of sidewalk between them, which was the regulation distance, he supposed, for a Monday." },
    { t: 'p', text: "She looked straight up Jordan with her chin level, as if somebody at the corner were holding a card with her next line on it." },
    { t: 'p', text: "“The desk has been told,” she said, “that it was incorrigible.”" },
    { t: 'p', text: "He knew it before she had finished. It was Thursday morning’s message, the one that had come while a shower ran on the other side of a door, *and so was the desk’s*, folded into a square small enough to carry in a pocket and set down between them in daylight. He looked at the coffee." },
    { t: 'p', text: "“The desk said that about itself,” he said." },
    { t: 'p', text: "“The desk stands by it.”" },
    { t: 'p', text: "They went half a block on that. A downspout ticked into a bed of dead hostas, and ticked, and ticked. He could hear her breathe. He had heard it on the phone so many nights that it was strange to hear it with the air of a street around it and nothing in between." },
    { t: 'p', text: "Then she said it plainer: not the desk, not quite her own voice either, as if she had come halfway down a flight of stairs to say it and meant to go back up." },
    { t: 'p', text: "“We’re all right, Kincaid.”" },
    { t: 'p', text: "It was not a question. He answered it anyway, because it was owed an answer, and because it was true." },
    { t: 'p', text: "“We’re all right.”" },
    { t: 'p', text: "“We were always going to be all right.” She shifted the bag on her shoulder. “That is the whole of what the desk came to say.”" },
    { t: 'p', text: "And then neither of them said anything at all." },
    { t: 'p', text: "It went on for thirty seconds. Nothing else happened in it to take up the room: two people a foot apart at a quarter to eight, walking north. Her heels. His shoes. The coffee going cold in the mug. A bird he did not know the name of saying the same two notes in a tree that had not decided to have leaves. She did not look at him and he did not look at her, and it was the loudest thing that had happened to him in a week that had had the Gulf of Mexico in it." },
    { t: 'p', text: "He thought about nothing that had a name. At the end of it, without either of them doing anything he could have pointed to, it was over, the way a held breath is over, and they were two people from the same study group walking up Jordan on the Monday after break." },
    { t: 'p', text: "There was somebody at the corner." },
    { t: 'p', text: "Bernie Travers was under the street sign at Seventh in the gray *FOREST PARK* hoodie, a backpack on both shoulders the way people raised by somebody sensible wear a backpack, and she watched the two of them come up the last of the block with an expression that did not change at all." },
    { t: 'p', text: "Caroline was public again before they reached her. It did not take a step; it took the space between two steps. Her chin came up a degree, and her voice, when it came, had the width it had for a room." },
    { t: 'p', text: "“Bernadette. You’ve met the correspondent.”" },
    { t: 'p', text: "Bernie looked at Wes, and at the mug, which said *LAMBDA NU MOMS WEEKEND 1998* in letters the dishwasher had mostly taken, and back at Caroline." },
    { t: 'p', text: "“Huh,” said Bernie." },
    { t: 'p', text: "“That’s yes,” Caroline said to him, translating." },
    { t: 'p', text: "Then she turned on the corner and looked at him straight on for the first time since the twelfth of March, and it was the public look, the good-natured, unremarkable one she would have given anybody from the study group, and he was grateful for it in a way he could not have explained." },
    { t: 'p', text: "“Tuesday,” she said. “Under the clock. The desk has a great deal to report about the mountains, none of it interesting.”" },
    { t: 'p', text: "“I’ll be there.”" },
    { t: 'p', text: "“The desk is aware.”" },
    { t: 'p', text: "She crossed Seventh against a light with no traffic to enforce it, Bernie beside her, Caroline talking and Bernie listening. Halfway up the next block Bernie looked back once, at him on the corner with the mug, for about as long as it takes to read a sign." },
    { t: 'card', kind: 'time', text: "7:52 AM" },
    { t: 'p', text: "He was halfway back down Jordan when the phone went in his pocket again, and it was Monday, so it was Hannah." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "you owe me a number from last week. monday.", time: 'Mon 7:52 AM' }
    ] },
    { t: 'p', text: "Last Monday he had sent her a symptom and she had told him it wasn’t a number. She had carried it a week. He thought about it honestly, the way she would have wanted, and did not know how to add up a week like that, and found a number anyway." },
    { t: 'choice', id: 's4e3m1_hannah', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:53 AM', prompt: "*A number for Hannah. Last week’s.*", options: [
      { tag: '4', text: "“4.”", sms: "4.",
        fx: { flag: { s4e3M1: '4' }, log: "Mon Mar 22. Paid Hannah last week's number. 4." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "4 is a number. i'll take it. monday.", time: 'Mon 7:54 AM' }
          ] },
          { t: 'p', text: "She did not ask four of what. She never did." }
        ] },
      { tag: '4 and 4', text: "“4. And 4.”", sms: "4. And 4.",
        fx: { flag: { s4e3M1: 'both' }, log: "Mon Mar 22. Paid Hannah last week's number and this week's. 4 and 4." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "one for the debt and one for today. paid in full. monday.", time: 'Mon 7:54 AM' }
          ] },
          { t: 'p', text: "She did not ask four of what, either time. She never did." }
        ] },
      { tag: 'Skip', text: "Put the phone away.", noSend: true,
        fx: { flag: { s4e3M1: 'skip' }, log: "Mon Mar 22. Didn't send Hannah a number." },
        blocks: [
          { t: 'p', text: "He put the phone back in his pocket. At 7:58, at the foot of the porch steps, it buzzed once more." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "noted. monday.", time: 'Mon 7:58 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He sat back down on the steps where he had been at 7:38 and finished the coffee, which was better cold." },
    { t: 'p', text: "When the mug was empty he turned it in his hands and saw that there was a brown ring dried on the bottom of it, a perfect circle, from wherever it had last been set down in somebody else’s coffee, some other morning, and nobody had washed it off." },
    { t: 'p', text: "He looked at it for a while. Then he went in and washed it, and put it back on the stack, and went to class." }
  ],
  next: 'kitchen'
});
