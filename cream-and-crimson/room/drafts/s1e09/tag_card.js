PART('tag_card', {
  title: "Come Look",
  location: "McNutt · then Briscoe 4 North, Lincoln and Naveen’s room",
  time: 'Sun Nov 15, 2009 · 11:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Cole Mahler lay on his bed in McNutt in yesterday’s khakis, with his shoes on. The Greyhounds lanyard hung on the bedpost. His roommate had gone home for the weekend and left the blinds up, and the room was full of a flat white noon. The iPhone was on his chest. He picked it up and opened the thread that said GRANT." },
    { t: 'p', text: "He typed *u up.* It was noon. He deleted it." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "*he took the watch off and then he didnt.*" }
    ], else: [
      { t: 'p', text: "*i saw kincaid do it. to garrett. on the stairs. it was*" },
      { t: 'p', text: "The cursor waited. He added two words. *for me*" }
    ] },
    { t: 'p', text: "He looked at that for about as long as it takes to drive to Oxford, Ohio, checking the left mirror twice a mile. Then he deleted it letter by letter, all the way back to nothing." },
    { t: 'p', text: "*hows the eye today.*" },
    { t: 'p', text: "He did not send that either." },
    { t: 'card', kind: 'location', text: "Briscoe 4 North · 12:02 PM" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "Wes had slept four hours with his shoes on. The Hamilton lay on his desk on a folded T-shirt. He could have done the buckle. He had not." }
    ], else: [
      { t: 'p', text: "Wes had slept four hours with his shoes on. The Hamilton lay on his desk on a folded T-shirt. He still could not do the buckle." }
    ] },
    { t: 'p', text: "A knock that was two knocks. Lincoln stood in the hall without a necktie, holding the Nikon in both hands like a full bowl. Naveen was at the library, and had been since eight." },
    { t: 'p', text: "“Wes. Brother. Come look.”" },
    { t: 'p', text: "Lincoln’s room: the *Prison Break* poster, the rice cooker under a towel. He sat on the bed and turned the camera’s little screen toward Wes, the way you turn a plate toward a guest." },
    { t: 'p', text: "“In October I did not take a picture. I wanted this known. On Saturday I took thirty-one.”" },
    { t: 'p', text: "His thumb moved the wheel." },
    { t: 'p', text: "*0412.* An open double door, a foyer, a staircase. At the top, in a cased doorway, a big man’s back. His right hand is at his left wrist." },
    { t: 'p', text: "*0419.* Sharper. Four figures on the stairs. One in a quarter-zip has his hand closed on the back of a boy’s neck, and the boy is bent double over a stair. Every face can be read." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "*0424.* A big man one stair below a doorway, with his left hand out, palm down, like someone calming a horse." }
    ], else: [
      { t: 'p', text: "*0424.* Blur. Inside the blur, a face coming apart from its own nose." }
    ] },
    { t: 'p', text: "*0431.* The last one. A camel sleeve. A girl’s hand, flat, on the back of a boy’s neck. Around them, in perfect focus, nine people who have all turned to look at exactly that." },
    { t: 'p', text: "Wes looked at that one for a long time. He had felt it. He had not seen it. Of the nine faces in it, not one was turned toward the lawn." },
    { t: 'p', text: "Lincoln did not look at the screen. He had looked enough." },
    { t: 'p', text: "“The wire did not come again on Friday. I have put a card on the board in the Union. NIKON D90, LIKE NEW.” He turned the camera over in his hands. “The camera I must sell. The card I do not have to sell. But I do not know what the card is. In my country I would know. Here I am asking you.”" },
    { t: 'choice', id: 'e9c9_card', style: 'dialogue', prompt: "*Thirty-one frames. One of them is evidence against a man who had a boy by the neck. One of them is evidence against you. One of them is a hand.*", options: [
      { tag: 'Delete', text: "“Delete them. All of them. Now. While I watch.”",
        fx: { stat: { 'case.owen': -1, 'wes.want': -1 }, flag: { nikonCard: 'none' }, log: "Sunday noon. Thirty-one frames." },
        blocks: [
          { t: 'p', text: "Lincoln did it one at a time, because the camera makes you confirm each. *Delete? Yes.* Thirty-one times." },
          { t: 'p', text: "At *0419* his thumb waited. “This one is the man’s hand on the boy.”" },
          { t: 'p', text: "“All of them.”" },
          { t: 'p', text: "*Yes.* “In my country, when you burn the photograph, the day still happened.”" },
          { t: 'p', text: "*0431* went last. It took him two tries. The screen said NO IMAGE, in small capitals, and Lincoln sat looking at that as if it were also a picture." }
        ] },
      { tag: 'Keep it safe', text: "“Don’t delete them. Don’t show anyone. Get that card out of the camera and out of this room.”",
        fx: { stat: { 'lincoln.bond': 1, 'case.owen': 1 }, flag: { nikonCard: 'safe' }, log: "Sunday noon. Thirty-one frames." },
        blocks: [
          { t: 'if', cond: "s['case.owen'] > 10", then: [ { t: 'set', fx: { setStat: { 'case.owen': 10 } } } ] },
          { t: 'p', text: "Lincoln opened the little door and pressed, and the card came out into his palm: a blue square the size of a postage stamp, with a man’s whole Saturday on it." },
          { t: 'p', text: "He looked around the room. He got up and lifted the lid of his grandmother’s rice cooker and set the card inside, on the dry steel, and put the lid back." },
          { t: 'p', text: "“No American has ever looked in here.”" },
          { t: 'p', text: "He was already scoring it under his breath before he finished. *Laugh.*" }
        ] },
      { tag: 'Not now', text: "“…I can’t look at that right now.”",
        fx: { flag: { nikonCard: 'loose' }, log: "Sunday noon. Thirty-one frames." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Lincoln.”" },
          { t: 'p', text: "“It is okay. I will keep it for you.” He put the lens cap on, carefully, as if the camera could still see." },
          { t: 'p', text: "The card was still in the camera. The camera was still for sale. Through the wall, somebody’s television: a man was selling a truck." }
        ] }
    ] },
    { t: 'if', cond: "f['incident.tier'] === 'B'", then: [ { t: 'set', fx: { stat: { 'wes.temperFloor': 1 } } } ] },
    { t: 'if', cond: "f['incident.tier'] === 'C'", then: [ { t: 'set', fx: { stat: { 'wes.temperFloor': 2 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] <= 0", then: [ { t: 'set', fx: { setStat: { 'wes.temperFloor': 0, 'wes.temper': 1 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 1", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 2 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 2", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 3 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 3", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 4 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 4", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 5 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] >= 5", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 6 } } } ] },
    { t: 'beat', text: "Black." },
    { t: 'card', kind: 'act', text: "“You’re going to walk me to my car.”" },
    { t: 'end', summary: "Seven days. A box. A video game at midnight. Problem nine-A. What did it smell like. Saturday, one o’clock, alone. The wrong one showed up. A wooden letter. Sixteen stairs. The watch was off. A hand. Two forty-one to three-oh-six. Eleven minutes. She wanted the hands. One million, five hundred twenty thousand, four hundred eighteen dollars and twenty-one cents. You left this in a car." }
  ]
});
