PART('load_out', {
  title: "Checkout",
  location: "Briscoe Quad · 4N, the lobby; the Read curb",
  time: 'Sat Dec 19, 2009 · 8:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah carried the last box down himself. He took it off Wes’s hip at the door of 4N-12, the way you take a plate off a man who has done enough dishes, and went down the north stairs with it ahead of him and his chin on the tape. The catcher was on top. He did not let Wes take it back on any landing." },
    { t: 'p', text: "At the Accord he set the box in the trunk beside a laundry bag and two Tupperware, and squared it with the flat of his hand." },
    { t: 'p', text: "“Tell your mom the protein got ate.”" },
    { t: 'p', text: "“I’ll tell her.”" },
    { t: 'p', text: "“Tell Teddy I dress tonight. Don’t tell him nothing else. He’ll put it in a table.”" },
    { t: 'p', text: "“Two eggs.”" },
    { t: 'p', text: "“Every day. I got witnesses.”" },
    { t: 'p', text: "They touched fists. Isaiah went back across the lot in his sweats with his hands in the pouch, tall, and through the side door, and did not turn round. The team had him till January. A walk-on went where the bus went." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "DRIVE SAFE. NOT BEFORE 4, I HAVE THE HAIRDRESSER. MR YODER CALLED THE HOUSE, HE WILL BE HERE AT 4 TOO. HE IS VERY POLITE. MOM", time: 'Sat 8:52 AM' }
    ] },
    { t: 'p', text: "There was a woman on the stool behind Center Desk. She had her coat on, buttoned, and her reading glasses on their chain, and a clipboard of room numbers she was doing herself. Mrs. Okafor looked up over the glasses and found his name on the clipboard before he had said it." },
    { t: 'p', text: "“Mr. Kincaid. Key. Sign.”" },
    { t: 'p', text: "He put the card on the counter. She slid him a form and a pen on a chain. He had signed things at this desk before that were not packages. This was a key card, and it was a line, and he signed it once." },
    { t: 'p', text: "The peppermint jar was on her side of the counter, by the lamp, where it lived. He did not look at it longer than you look at a jar." },
    { t: 'p', text: "Mrs. Okafor initialed his line, and dropped the key card into a shoe box with a hundred others, and took the glasses off." },
    { t: 'p', text: "“Have a restful break,” she said. “I mean that as an instruction.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'card', kind: 'time', text: "9:20 AM" },
    { t: 'p', text: "Lincoln was already in the back seat. He had put himself there and buckled himself in, behind the driver, with a duffel at his feet and the Nikon round his neck and the rice cooker on his lap, in its foam, in its carton, with his arms round the carton." },
    { t: 'p', text: "“You can put that in the trunk.”" },
    { t: 'p', text: "“It does not go in the trunk. It is not luggage. It is a passenger.” He settled it. “I will sit behind the driver. This is the safest seat. I have read the studies.”" },
    { t: 'p', text: "“What studies?”" },
    { t: 'p', text: "“The studies say that a driver, at the moment of the accident, will turn to save himself. I am behind himself.”" },
    { t: 'if', cond: "f.lincolnCarmel === 'wes'", then: [
      { t: 'p', text: "“You could sit up front.”" },
      { t: 'p', text: "“The front is for the guest,” Lincoln said. “I am coming as a person. A person sits where he likes.”" }
    ], else: [
      { t: 'p', text: "“You could sit up front.”" },
      { t: 'p', text: "“The front is for Ms. Yoder. Your mother has assigned the seating. I received it from her by telephone. She was very clear.”" }
    ] },
    { t: 'p', text: "Wes looked at him in the mirror. Lincoln looked back, over a carton with Chinese printing on four sides, perfectly content, like a man in an exit row." },
    { t: 'card', kind: 'location', text: "The Read curb" },
    { t: 'p', text: "Ruth Ann Yoder was on the top step of Read with one small case and a paper sack, which she held by its rolled top, as a person holds a sack with something in it that can bruise. Her coat was buttoned to the throat. Her hair was pinned, all of it." },
    { t: 'p', text: "She watched the Accord come along the curb and stop. She came down one step at a time and opened the back door first, and looked in." },
    { t: 'p', text: "“Mr. Zhou.”" },
    { t: 'p', text: "“Ms. Yoder.”" },
    { t: 'p', text: "She looked at the rice cooker. She looked at Lincoln’s arms round it. She seemed to find them in order. She shut the door and came round and got in the front, and put the case at her feet and the sack on her knees, and drew the seat belt across herself and fastened it. Then she pulled on it, twice, hard, to see that it held." },
    { t: 'p', text: "It held." },
    { t: 'p', text: "“My box is in your trunk,” she said." },
    { t: 'p', text: "“It is.”" },
    { t: 'p', text: "“Then I am ready to be driven toward Carmel.”" },
    { t: 'p', text: "He put it in gear. Behind them Read was emptying itself onto the curb a box at a time, and in the far row of the lot there was nobody parked anymore. Lincoln lifted the Nikon off his chest and took a picture of the windshield, for the record, with nothing in it yet but the road." }
  ],
  next: 'sr46'
});
