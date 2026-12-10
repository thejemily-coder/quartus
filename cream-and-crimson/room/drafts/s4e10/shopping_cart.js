// S4E10 shopping_cart — "Mailbox" — TIER-1 (Wes/Caroline). Jordan Avenue, the Sig Theta lawn; Read. Thu Apr 22, 10:48–11:25 PM; call #82 by one line.
// Eve of the women's race; every lawn a party; the third night of the walk (Caroline in the middle). PIPER SIGHTING #1: a shopping cart at the
// top of Sig Theta's sloping lawn, the red DOUG jacket, her booth voice; "LAMBDA! There's room in the basket! It's *structural!*" (her own
// line, moved knowingly; DEVIATION: she calls him "Lambda", her name for him, not the beat's "KINCAID"). m9 s4e10m9_piper ("Not tonight." |
// "I'm walking people home." | point at the mailbox): he declines because of who is beside him; Piper looks Caroline head to foot with open
// delight and salutes her with two fingers; says nothing (her question is E11's: NOT spent). Caroline, warm and undisguised: "That is the
// fountain." / "That's Piper." / "It has a name. How thorough of it." Ruth Ann: "She is going to strike the mailbox." She does. "I would like it
// Entered..." (caroline.jealous +1: the cute register, the last time it is cute). Ruth Ann's surprised laugh; he likes it; thinks nothing
// further (ruthann.bond +1). Read: Caroline up; Ruth Ann a sentence behind. 12:41: #82, one line. Dani and Kelsey's coffee: one sentence.
// NEVER: Piper's question; Piper sorry/hurt; Wes explaining Piper; Caroline asking about the fountain; his interior on Ruth Ann; Dani on page;
// "Wes" from her. Flags: piperCart, s4e10Piper. Stats: caroline.jealous +1, ruthann.bond +1, calls.count +1 (82).
// SECOND PASS: two riders out of bed; his door shift ended at ten; the ladder (Teo's lights; Ruth Ann watched him hold it); Thu rung a block
// past the lawn ('The desk says that it noticed'; the third ask: 'Three. The desk is obliged. It will name the place.').
PART('shopping_cart', {
  title: "Mailbox",
  location: "Jordan Avenue · the Sig Theta lawn",
  time: 'Thu Apr 22, 2010 · 10:48 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The night before the women’s race, every lawn on Jordan was a party. Somebody had a grill going on a porch roof. Somebody else had a couch on the sidewalk and four people on it, watching the street as if it were television. A kiddie pool on one lawn had a boy in it in a suit and tie, holding a beer above the water with great care. The air smelled of charcoal and cut grass and the beginning of something." },
    { t: 'p', text: "They walked down the middle of it: Ruth Ann on the outside, Caroline in the middle, Wes on the lawns. It was the third night the three of them had walked it. He had started to think of it as a thing the week did, like the weather. Caroline and Ruth Ann had come to the porch at ten. His door shift had ended at ten, and they had found him round the back holding a ladder, with Teo at the top of it stringing lights out to the maple. Ruth Ann had stood and watched him hold it until Teo came down. She had said nothing about it. After that she had stood at the rail for half an hour watching two of Lambda Nu’s riders, who had been sent to bed at seven and had not stayed there, argue about tire pressure on the front walk. One of them was Dobrowski, and she had asked him one question about his knees that made him go quiet and then thank her." },
    { t: 'p', text: "Caroline was in the middle of the Liverpool and Manchester again, because Ruth Ann had asked what had happened to the man who was run over, and Caroline had been waiting since Tuesday to be asked." },
    { t: 'p', text: "“They put him on the engine and drove him fifteen miles to a vicar’s house at thirty-six miles an hour. It was the fastest any human being had ever traveled, and he was in no condition to enjoy it. He died that evening. They opened the railway anyway, the same afternoon, because the Duke had come all that—”" },
    { t: 'p', text: "“And they’re *off*!” somebody shouted, up ahead, in a voice that had swallowed a loudspeaker." },
    { t: 'p', text: "Sig Theta’s front lawn sloped. It ran down from the porch to the sidewalk at an angle that somebody had clearly measured, in spirit, and at the top of it, on the porch steps, was a shopping cart from a grocery store it was never going back to. In the cart, standing up, one hand on the handle and one arm thrown out in front of her like the figurehead of a ship, was a small girl in a red letter jacket with cream sleeves, three sizes too big, with DOUG across the back of it in felt script. Her hair was bleached nearly white and stood up in the porch light." },
    { t: 'p', text: "“—and it’s *Stroud* on the pole, folks, Stroud from Speedway in the number one cart, she has *no* business being in this race and *everybody* knows it—”" },
    { t: 'p', text: "Two boys in Sig Theta T-shirts had hold of the back of the cart. They were laughing too hard to let go." },
    { t: 'p', text: "Piper saw him at forty feet. He watched her see him. The booth voice stopped dead, and her whole face lit up, and she pointed straight at him over the front of the cart." },
    { t: 'p', text: "“*LAMBDA!* There’s room in the basket!” She banged the wire side of it with her palm. “It’s *structural!*”" },
    { t: 'p', text: "Half the lawn turned to look at him. Ruth Ann looked at him. Caroline did not look at him. Caroline looked at the cart." },
    { t: 'choice', id: 's4e10m9_piper', style: 'dialogue', prompt: "*There’s room in the basket.*", options: [
      { tag: 'Decline', text: "“Not tonight.”",
        fx: { flag: { s4e10Piper: 'not', piperCart: true }, log: "Thu Apr 22, Jordan Avenue. Piper was in a shopping cart on the Sig Theta lawn and offered me the basket. I said not tonight." },
        blocks: [
          { t: 'p', text: "“Not tonight,” he called." },
          { t: 'p', text: "“*Not tonight,* he says!” The booth voice was back, delighted. “Lambda is *scratched*, folks, Lambda has been *withdrawn* by his *team*—”" }
        ] },
      { tag: 'Plain', text: "“I’m walking people home.”",
        fx: { flag: { s4e10Piper: 'walking', piperCart: true }, log: "Thu Apr 22, Jordan Avenue. Piper was in a shopping cart on the Sig Theta lawn and offered me the basket. I told her I was walking people home." },
        blocks: [
          { t: 'p', text: "“I’m walking people home,” he called." },
          { t: 'p', text: "“He’s walking *people* home!” The booth voice was back, delighted. “Lambda is on *escort duty*, folks, Lambda is running a *shuttle service*—”" }
        ] },
      { tag: 'Point', text: "Point at the mailbox at the bottom of the lawn.",
        fx: { flag: { s4e10Piper: 'mailbox', piperCart: true }, log: "Thu Apr 22, Jordan Avenue. Piper was in a shopping cart on the Sig Theta lawn and offered me the basket. I pointed at the mailbox." },
        blocks: [
          { t: 'p', text: "He did not answer her. He pointed, instead, at the bottom of the lawn, where a black mailbox stood on a post exactly in the line of the slope, as if somebody had put it there as a test." },
          { t: 'p', text: "Piper looked at the mailbox. She looked back at him. “That’s not a *hazard*, Lambda, that’s a *feature*!” The booth voice was back, delighted. “The pit crew has *concerns*, folks, the pit crew is *pointing at things*—”" }
        ] }
    ] },
    { t: 'p', text: "Then she looked at who was standing next to him." },
    { t: 'p', text: "He saw her do it. She took Caroline in from the top down, the hair and the pearls and the cardigan and the good shoes, and the way Caroline was standing, which was exactly where she had been standing before, a foot from his shoulder, without having moved an inch away from him to be seen not to. Piper’s face did not do anything mean. It did the opposite. It went wide open with pleasure, the way it might have at a car coming up the inside that nobody had seen. She took her hand off the cart handle and saluted Caroline with two fingers off the eyebrow, the one with the scar through it." },
    { t: 'p', text: "She did not say anything. For Piper, that was a speech." },
    { t: 'p', text: "Caroline inclined her head about a quarter of an inch." },
    { t: 'p', text: "“That,” she said to him, quietly, without turning her head, “is the fountain.”" },
    { t: 'p', text: "She had had the fountain from the row for eight days. She had never once asked him about it. She was not asking now." },
    { t: 'p', text: "“That’s Piper.”" },
    { t: 'p', text: "“It has a name.” She watched the cart. “How thorough of it.”" },
    { t: 'p', text: "Ruth Ann, on her other side, was considering the slope with the same face she used on a chart. “She is going to strike the mailbox,” she said." },
    { t: 'if', cond: "f.s4e10Piper === 'mailbox'", then: [
      { t: 'p', text: "“I told her.”" },
      { t: 'p', text: "“You pointed,” Ruth Ann said. “It is not the same thing. I have pointed at a great many people.”" }
    ] },
    { t: 'p', text: "The boys let go." },
    { t: 'p', text: "The cart went down the lawn with a noise like every wheel on it was having its own opinion. Piper rode it standing, with her arm out, and called it all the way. “—*Stroud* through turn one, Stroud through turn *two*, she is *clear* of the field, she is *clear*—” It struck the mailbox square, at the bottom, with a sound like a church bell dropped down a stairwell. The post went over. The cart went over. Piper went over the front of it in the red jacket, in a perfect arc, and landed on her back in the grass with her arms already up." },
    { t: 'p', text: "The whole of Jordan Avenue cheered. People on porches three houses down cheered who had not seen it. The boy in the kiddie pool raised his beer." },
    { t: 'p', text: "Piper sat up out of the wreck with both arms in the air. “*Track’s* open!” she shouted at the sky. “Track’s been open this whole *time*!”" },
    { t: 'p', text: "Caroline had her hand over her mouth. She took it away." },
    { t: 'p', text: "“I would like it Entered,” she said, “that I did not enjoy that as much as I ought to have.”" },
    { t: 'p', text: "She was enjoying herself enormously. It was all over her face, and it was entirely at his expense, and she was not hiding either part. She looked up at him sidelong, under the streetlight, to see how he was taking it, and he was grinning like a fool. He could not help it. He would have let her do that to him all night." },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "And Ruth Ann laughed." },
    { t: 'p', text: "It was a short, surprised sound. It came out of her as if it had got past her on its way somewhere else, and she put her fingers to her lips afterward as though to find out where it had come from. He had heard her laugh before, late, on the fourth beat, with a whole table. He had not heard this one. It got out ahead of her. It was a good laugh. He liked it. He looked over at her and she was pink, and looking at the mailbox, and not at him." },
    { t: 'p', text: "“I am sorry,” she said. “It was a very straight line.”" },
    { t: 'p', text: "He did not think about it any further than that. Caroline had taken up the railway again, and was walking, and he went with her." },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'p', text: "A block on she set the railway down, in the middle of the Duke of Wellington." },
    { t: 'p', text: "“You were offered a seat in that vehicle,” she said, “and declined it.” She did not turn her head to say it. “The desk does not say that it was pleased. The desk says that it noticed, and that you may do your own arithmetic.”" },
    { t: 'p', text: "“I’m pretty good at arithmetic.”" },
    { t: 'p', text: "“So I was informed on Tuesday. Five Republicans were standing near it.”" },
    { t: 'p', text: "He had done the sum already. It came out the same each time, and he walked the next ten yards on it." },
    { t: 'p', text: "“Then here’s the third time,” he said. “Please. Would the desk sign something of mine.”" },
    { t: 'p', text: "“Three.” She counted it as Lincoln would have, and was pleased with it. “The desk is obliged. It will name the place.”" },
    { t: 'p', text: "Half a block on she said, “Off the record, the desk is not in the habit of walking this slowly.”" },
    { t: 'p', text: "He did not say anything. He slowed down a little more. So did she." },
    { t: 'p', text: "Then she took the Duke up again where she had left him. On the curb side Ruth Ann had not finished with the mailbox, and wished to know whether it had been a federal one." },
    { t: 'card', kind: 'location', text: "Read Center · 11:25 PM" },
    { t: 'p', text: "At the side door Caroline had her card out first, as she did every night. “Good night, Kincaid.” She went up." },
    { t: 'p', text: "Ruth Ann was one sentence behind, as she was every night. Tonight it was about the mailbox, and whether the Postal Service would be informed, and whether anyone would be fined, and if so, whom. She thought the cart." },
    { t: 'p', text: "“Good night, Wesley.”" },
    { t: 'card', kind: 'time', text: "12:41 AM" },
    { t: 'p', text: "The desk rang. It did not wish to discuss shopping carts. It wished that Entered, and then it discussed them for nineteen minutes." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Thursday had been the day Dani named. He had been told he was not a topic, and he did not go looking for more than that." }
  ],
  next: 'the_bleachers'
});
