// S5E01 contact_sheet — "I'm Just Noting It" — TIER-1 (Wes/Caroline by text; Nora) — pov wes.
// Sun May 16, 2010, 12:52–1:25 AM. The Kincaid kitchen, then his old room. USER BEAT (5), S5E01 Q5; the bible's road stinger.
// Seam in: taxi_cab ends at the cul-de-sac, one light on at the kitchen end; napkin and Sheaffer in his shirt pocket.
// Nora (16; family context only): army jacket over pajamas, contact sheet, loupe, red grease pencil; Connor's day, thirty-six frames,
// four circled. Her ONE line, fixed: "You left a graduation at three and came home at one with that face. I'm just noting it."
// c10 s5e01c10_nora ("Go to bed, Nor." / "Print that one darker." / say nothing; take the plate). She sees he will not lie, and
// lets it go: no name, no question, no second line about it. The plate, *W.* on masking tape: "Mom. Not me. I'd have charged you."
// Frame 31: the restaurant table, one chair empty; not circled, not crossed out. "Night, Nor." / "Mm." nora.trust +1.
// 1:17 AM: CORRECTIONS DESK: "Home. Thank you for the river." m13 s5e01m13_home: which draft first (three; all noSend: too long /
// the word in it (never printed) / a joke); then "Home." on every road. No reply. He winds the watch. Lights out.
// NEVER: a second line from Nora; a name guessed; Wes explaining; a reply after "Home."; "Not yet."; the words.
// Flags: s5e1Nora, s5NoraSawFace, s5e1Home.
PART('contact_sheet', {
  title: "I’m Just Noting It",
  location: "Carmel · the Kincaid kitchen",
  time: 'Sun May 16, 2010 · 12:52 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The garage keypad took the same four numbers it had always taken, and the door went up as loudly as it did everything. He stood in the dark beside the Odyssey until it had finished. Then he went in through the mudroom, past the key basket, in his socks, with his shoes in one hand." },
    { t: 'p', text: "There was one lamp on in the kitchen, the one that hung low over the table. Nora was under it." },
    { t: 'p', text: "She had the army jacket on over her pajamas, with the sleeves shoved up, and one bare foot on the rung of the next chair. In front of her lay a contact sheet, eight by ten, still curling at two corners from the line in the basement. She had a loupe on it and her eye to the loupe. There was a red grease pencil behind her ear and a can of Diet Coke gone warm at her elbow. Thirty-six frames of Connor’s day, in six strips. She had circled four." },
    { t: 'p', text: "She did not look up when he came in. She had never looked up when he came into a room. She moved the loupe along one frame and looked at that." },
    { t: 'p', text: "Then she did look up. It was once, for about the length of an exposure. He saw her take it: the shirt he had left in at three o’clock, the hair, whatever his mouth was doing. He did not know what his mouth was doing. He had driven sixty-five miles without checking." },
    { t: 'p', text: "“You left a graduation at three and came home at one with that face,” Nora said. “I’m just noting it.”" },
    { t: 'p', text: "She did not ask him anything. It was not a question, and she had not built it to become one. She had put it down on the table between them like a print, face up, for him to look at or not." },
    { t: 'choice', id: 's5e01c10_nora', style: 'dialogue', prompt: "*“I’m just noting it.”*", options: [
      { tag: 'Deflect', text: "“Go to bed, Nor.”",
        fx: { flag: { s5e1Nora: 'bed', s5NoraSawFace: true }, log: "Sun May 16, about 1 AM, the kitchen. Nora noted my face. I told her to go to bed. I didn't tell her it was nothing." },
        blocks: [
          { t: 'p', text: "“Go to bed, Nor.”" },
          { t: 'p', text: "It came out gentler than he had meant it to. He had not said that it was nothing. He had not said that he was tired, or that the traffic was bad on 65, or any of the six things a person says. She waited for one of them. She gave it exactly as long as it would have taken him to start." },
          { t: 'p', text: "He did not start." },
          { t: 'p', text: "Nora put her eye back to the loupe." }
        ] },
      { tag: 'Truth', text: "“Print that one darker.”",
        fx: { flag: { s5e1Nora: 'darker', s5NoraSawFace: true }, log: "Sun May 16, about 1 AM, the kitchen. Nora noted my face. I told her to print that one darker." },
        blocks: [
          { t: 'p', text: "“Print that one darker,” he said." },
          { t: 'p', text: "She had told him in the winter, in the basement, under the red bulb, that people remembered things lighter than they were, and that she was not going to help. He watched her hear her own rule come back across a kitchen. She waited a moment longer, to see whether he would go on and turn it into a joke, or into nothing." },
          { t: 'p', text: "He did not go on." },
          { t: 'p', text: "One corner of her mouth moved. It was not a smile. She kept a whole file of things that were not smiles. She put her eye back to the loupe." }
        ] },
      { tag: 'Silence', text: "Say nothing. Take the plate.",
        fx: { flag: { s5e1Nora: 'plate', s5NoraSawFace: true }, log: "Sun May 16, about 1 AM, the kitchen. Nora noted my face. I didn't say anything. I didn't lie to her either." },
        blocks: [
          { t: 'p', text: "He did not say anything. He stood in the doorway in his socks and let her look. It was all he had to give her, and it was not nothing. For two years he had been able to hand his family a face that said *fine,* and she had told him at Thanksgiving that she knew it on sight. He did not hand it to her." },
          { t: 'p', text: "She waited exactly long enough to see that he was not going to." },
          { t: 'p', text: "Nora nodded once, to the contact sheet, and put her eye back to the loupe." }
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "That was all of it. She had noted it, and she let it go. She did not ask who, or where a person went from West Lafayette for ten hours. She did not guess. He knew she could have guessed. She moved the loupe one frame to the left and circled nothing." },
    { t: 'p', text: "There was a plate on the counter by the stove, under foil, with a strip of masking tape across the top. ***W.***, in green felt-tip." },
    { t: 'p', text: "Green felt-tip on the masking tape: his mother’s." },
    { t: 'p', text: "It was his dinner from the restaurant, boxed up and brought home and plated again as though it had been cooked here. He ate it standing up, cold, with a fork from the rack. He had not eaten since a paper cup of root beer on a picnic table, and he had not noticed until now." },
    { t: 'p', text: "He came and looked at the sheet over her shoulder. She let him. That was not nothing either." },
    { t: 'p', text: "It was the whole day in rows, the size of postage stamps, with the sprocket holes down both sides. The fountain on the engineering mall, with Teddy’s arm in it to the elbow. Connor in a gown that stopped well short of his shoes, hitting his cap on a doorframe. Their mother with a folding chair under each arm. Their father’s hand on Connor’s shoulder, from behind; you could not see either face, only the hand, and how flat it lay. She had circled that one twice." },
    { t: 'p', text: "And frame thirty-one. The restaurant. The long table with the candles lit, and everybody turned toward Connor, who was saying something with both hands. There was one chair at the table with nobody in it, and a napkin still folded on the plate." },
    { t: 'p', text: "She had not circled it. She had not put the red line through it either, as she did with the ones she was finished with. It sat in its row with nothing on it." },
    { t: 'p', text: "He looked at it for a while. Nora looked at the frame beside it." },
    { t: 'p', text: "He rinsed the plate and stood it in the rack." },
    { t: 'p', text: "“Night, Nor.”" },
    { t: 'p', text: "Nora moved the loupe one frame along. That was good night." },
    { t: 'card', kind: 'time', text: "1:17 AM" },
    { t: 'p', text: "His old room had Connor’s weight bench in it now, and a box of his mother’s graded Gatsby essays on the desk. The bed was made up fresh, and the top sheet had been turned down. He had hung his shirt on the back of the desk chair with the pocket still holding what was in it. He was lying on top of the covers in the dark when the phone went, once, against the wood of the nightstand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Home. Thank you for the river.", time: 'Sun 1:17 AM' }
    ] },
    { t: 'p', text: "It was seventeen past midnight where she was. She had been given an hour on the road north and had spent it getting home. He lay with the screen lit over his face. He read six words until they stopped being words and became a garage in Lake Forest, and a car with its engine ticking, and a girl in the dark who had thought of something to thank him for. She had not signed it. She had not made it an item." },
    { t: 'p', text: "He was nineteen, and it was the middle of the night, and he had a keyboard. He wrote three answers." },
    { t: 'choice', id: 's5e01m13_home', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', time: '1:19 AM', prompt: "*Which did he type first?*", options: [
      { tag: 'Too long', text: "The long one.", noSend: true,
        fx: { flag: { s5e1Home: 'long' }, log: "Sun May 16, 1:17 AM. She texted that she was home. I wrote three answers and sent none of them. The long one first." },
        blocks: [
          { t: 'p', text: "The first one was long. *Home. I keep going back to the bridge. I said that part badly and I’ve been fixing it since Lebanon. What I meant was that* and it went on from there, down the gray box and off the bottom of it, and he was nowhere near the end. It was everything he had worked out on sixty-five. She had driven two and a half hours to hear him say it once, to her face, and she had. He held the key down until the box was empty." },
          { t: 'p', text: "The second one had the word in it. It was four words long, and the word was the third. He looked at it sitting in the box in the telephone’s plain type. They had each said it once, on a step, and neither of them had said it on the river, and that was not an accident. He took it out a letter at a time." },
          { t: 'p', text: "The third was a joke. *Home. You win by an hour. I want a recount.* It was good. It was the kind the desk would have filed and answered in four minutes. She had put the desk down on a picnic table at twenty past three and had not picked it up again until she handed him back a pen. He was not going to pick it up for her at one in the morning. He deleted that too." }
        ] },
      { tag: 'The word', text: "The one with the word in it.", noSend: true,
        fx: { flag: { s5e1Home: 'word' }, log: "Sun May 16, 1:17 AM. She texted that she was home. I wrote three answers and sent none of them. The one with the word in it first." },
        blocks: [
          { t: 'p', text: "The first one had the word in it. It was four words long, and the word was the third. He looked at it sitting in the box in the telephone’s plain type. They had each said it once, on a step, and neither of them had said it on the river, and that was not an accident. He took it out a letter at a time." },
          { t: 'p', text: "The second was long. *Home. I keep going back to the bridge. I said that part badly and I’ve been fixing it since Lebanon. What I meant was that* and it went on from there, down the gray box and off the bottom of it, and he was nowhere near the end. It was everything he had worked out on sixty-five. She had driven two and a half hours to hear him say it once, to her face, and she had. He held the key down until the box was empty." },
          { t: 'p', text: "The third was a joke. *Home. You win by an hour. I want a recount.* It was good. It was the kind the desk would have filed and answered in four minutes. She had put the desk down on a picnic table at twenty past three and had not picked it up again until she handed him back a pen. He was not going to pick it up for her at one in the morning. He deleted that too." }
        ] },
      { tag: 'A joke', text: "The joke.", noSend: true,
        fx: { flag: { s5e1Home: 'joke' }, log: "Sun May 16, 1:17 AM. She texted that she was home. I wrote three answers and sent none of them. The joke first." },
        blocks: [
          { t: 'p', text: "The first one was a joke. *Home. You win by an hour. I want a recount.* It was good. It was the kind the desk would have filed and answered in four minutes. She had put the desk down on a picnic table at twenty past three and had not picked it up again until she handed him back a pen. He was not going to pick it up for her at one in the morning. He deleted it." },
          { t: 'p', text: "The second was long. *Home. I keep going back to the bridge. I said that part badly and I’ve been fixing it since Lebanon. What I meant was that* and it went on from there, down the gray box and off the bottom of it, and he was nowhere near the end. It was everything he had worked out on sixty-five. She had driven two and a half hours to hear him say it once, to her face, and she had. He held the key down until the box was empty." },
          { t: 'p', text: "The third had the word in it. It was four words long, and the word was the third. He looked at it sitting in the box in the telephone’s plain type. They had each said it once, on a step, and neither of them had said it on the river, and that was not an accident. He took it out a letter at a time." }
        ] }
    ] },
    { t: 'p', text: "Then there was the empty box, and the cursor, and her six words above it." },
    { t: 'p', text: "She had told him where she was. He could do that." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Home.", time: 'Sun 1:24 AM' }
    ] },
    { t: 'p', text: "It went. Nothing came back, and he had not sent it to bring anything back. He put the phone face down on the nightstand." },
    { t: 'p', text: "He took the Hamilton off and wound it in the dark, by feel. Twenty turns. He set it on top of the phone, where he would have to lift the one to reach the other." },
    { t: 'beat', text: "Lights out." }
  ],
  next: 'the_camry'
});
