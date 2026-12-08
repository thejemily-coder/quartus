// S4E02 green — "St. Patrick's" — TIER-1 (Group D, Kelsey). Wed Mar 17, 2010 (St. Patrick's Day, V), 11:00 AM - 9:30 PM CDT.
// The condo -> the resort road and a beach access (the cart) -> the sand -> the condo. Wes, Kelsey, the house.
// Callie's face paint (a tackle box of tins from Jasper; snow: "in a tackle box"); she paints everyone at noon: Sully first and most,
// green to the elbows (st_patricks); Kelsey a shamrock on her LEFT cheek, three dabs and a stem, Callie's tongue between her teeth;
// Wes a shamrock on his cheek (snow); Rhett one on his forehead: "I'm Irish today." "Since *when.*" "Since *noon.*" Rhett's green
// plastic bowler from the drugstore that afternoon (st_patricks). Shayna's blender makes something green. Sully: "Thirty-three."
// c6 carry: LA VELA, Bree uploads Tuesday (the piggyback one); PIER, Bree is wounded ("an album with a *hole* in it"), Callie's camera.
// ★ s4e2c7_cart (key in it, "which is how all golf carts are stolen"): RIDE [canon] ("Captain drives."; Kelsey drives, Wes is cargo on
// the back bench, arms up, eleven miles an hour (snow); the album's photo of the week) / RETURN (a security guard thanks them; Kelsey
// gets a lanyard and wears it all week) / DRIVE (Wes drives; "The passenger would like to file a *complaint.*"). NOBODY IS CAUGHT.
// The green stripe down Kelsey's nose "from the cart" (st_patricks), on every road. Late afternoon, the sand: "*every* one, I've been
// *counting.*" Sunset, her asleep on his chest: pastIt +1 (open counter, hidden; 5 -> 6), ONE sincere paragraph; NO WINK.
// Dinner, green everywhere; the house goes out to the Sandpiper Beacon; Kelsey takes his hand at the door: "No. We're staying in."
// Callie (at the table): "*Oh my God.*" -> st_patricks. No Caroline, no phone, no call.
PART('green', {
  title: "St. Patrick’s",
  location: "The condo, Front Beach Road · and the resort road",
  time: 'Wed Mar 17, 2010 · 11:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The schedule on the door of the second bedroom said, under WEDNESDAY, in Shayna’s square capitals: *ST. PATRICK’S. 11:00 GREEN. 12:00 PAINT. 2:00 BEACH. 7:00 DINNER (GREEN). 9:30 SANDPIPER.* In the bathroom column, for the whole day, it said only *Be reasonable.*" },
    { t: 'p', text: "At eleven o’clock exactly the blender went on." },
    { t: 'p', text: "It was the loudest sound the condo had made all week, louder than Rhett, louder than the bed, a sound like a small plane landing in the kitchen. Shayna stood over it in a green T-shirt that said KISS ME I’M SCHEDULED, which she had made herself, with an iron-on, before break, and fed it limes and ice and a carton of something and a cup of something else, and held the lid down with the flat of her hand, and did not explain any of it. What came out was green. It was a very specific green, the green of a highlighter, and it was cold and sweet and sour all at once, and when Teo asked what was in it Shayna said, “Limeade,” and then, after a pause long enough to be a sentence, “and also other things.”" },
    { t: 'p', text: "Sully had a Coke. He held it up for her to see, the way he held it up for everyone. “Thirty-three.”" },
    { t: 'p', text: "“Noted,” said Shayna, and wrote it on the schedule." },
    { t: 'if', cond: "f.s4e2Tuesday === 'pier'", then: [
      { t: 'p', text: "Bree was at the glass table with her laptop open and her camera beside it and the face of someone at a wake. She had uploaded nothing. There was nothing to upload. She scrolled up and down the album, PCB 2K10, as if something new might have appeared in it overnight on its own." },
      { t: 'p', text: "“Nothing,” Bree said, to the room. “*Nothing* from last night. Not one. I have an album with a *hole* in it.”" },
      { t: 'p', text: "“You have the *beach,*” said Kelsey, from the counter, kindly." },
      { t: 'p', text: "“I have a *hole,* Kelsey.”" },
      { t: 'p', text: "Callie came out of the second bedroom with her disposable camera held up in both hands like an offering. “I got *one!* From the beach! From the steps! It’s going to be *beautiful.*”" },
      { t: 'p', text: "Bree looked at the disposable camera, and at Callie, and at the window, where the sun was. “It’s going to be *black,*” she said, and went back to her hole." }
    ], else: [
      { t: 'p', text: "Bree was at the glass table with her laptop open and her camera plugged into it by a gray cord, sunglasses on, uploading. She had been uploading since ten. Every so often she said “*Yes,*” to the screen, quietly, the way a person says it to a slot machine." },
      { t: 'phone', app: 'fb', owner: 'wes', items: [
        { kind: 'news', from: 'Bree Novak', text: "added 31 photos to the album PCB 2K10.", time: 'Today at 11:04am' },
        { kind: 'news', from: 'Bree Novak', text: "tagged you in 9 photos.", time: 'Today at 11:04am' }
      ] },
      { t: 'p', text: "Kelsey came round the table to look over Bree’s shoulder, and saw the one, and screamed. It was the piggyback: her on his back at La Vela with her sunglasses halfway down her nose and her chin on his head, him bent under her with his eyes shut behind his own, both of them gone, wrecked, laughing at something outside the frame." },
      { t: 'p', text: "“What were we *laughing* at?” said Callie, who had been in the bathroom at the time, crying." },
      { t: 'p', text: "Kelsey and Wes looked at each other across the table, and then at Rhett." },
      { t: 'p', text: "“I was *dancing,*” said Rhett, with dignity. “It was a *dance-off.* It was *serious.*” And Kelsey had to sit down on the floor." }
    ] },
    { t: 'card', kind: 'time', text: "12:00 PM" },
    { t: 'p', text: "Callie’s face paint lived in a tackle box." },
    { t: 'p', text: "It was her grandfather’s, from Jasper, green plastic with a handle and three trays that opened out on hinges like a staircase, and where the lures had been there were tins of paint: twelve colors, and four of the twelve were green. There were brushes in the long compartment at the bottom and a sponge and a jar for water that had once held pimentos. She set it all up on the glass table at noon, on the dot, because the schedule said so, and pulled out a chair, and patted it." },
    { t: 'p', text: "Sully sat down first. Nobody had decided that; he just did it, and held still, with his Coke in his lap, and let her. She started with a shamrock on each cheek and got carried away. By the time she was done he was green from the hairline to the collar and down both arms to the elbows, striped like a lizard, and had not said one word through any of it except, at the end, when she held up Bree’s compact mirror for him to see: “Thirty-three.”" },
    { t: 'p', text: "Rhett sat down next and asked for a shamrock on his forehead, centered. “I’m Irish today,” he announced, with his eyes shut, while she painted it." },
    { t: 'p', text: "“Since *when,*” said Teo, from the couch." },
    { t: 'p', text: "“Since *noon.*”" },
    { t: 'p', text: "Wes got one on his left cheek, small, a neat one, because Callie said he had a face that should be *respected.* She cried a little doing it. Teo got a stripe on each cheekbone like a halfback. Bree got a tiny shamrock on the back of her hand, where it would not show in her own pictures. Shayna held out one wrist across the table and said, “One dot. Under protest,” and got one dot, and looked at it, and seemed pleased." },
    { t: 'p', text: "Kelsey went last, because she wanted to watch everybody else get done first, and sat down sideways in the chair with her chin up and her eyes shut, with the peeling edge of her sunburn showing at the neck of her T-shirt. Callie put the tip of her tongue between her teeth and painted a shamrock on Kelsey’s left cheek, three green dabs and a stem, slowly, as if it were a signature on something legal. Then she sat back and looked at it and put a hand over her mouth." },
    { t: 'p', text: "“Oh,” Callie said. “Oh, it’s *perfect.* Wes. *Look* at her.”" },
    { t: 'p', text: "He was already looking at her." },
    { t: 'p', text: "At one o’clock Rhett went to the drugstore on Front Beach Road for sunscreen and came back with a green plastic bowler hat with a gold buckle on the band, which he put on in the parking lot and did not take off again for the rest of the day." },
    { t: 'card', kind: 'time', text: "2:15 PM" },
    { t: 'p', text: "The resort road ran along behind the dunes a little way west of the condo: a private strip of asphalt between a row of somebody else’s tall pink buildings and the sea oats, with speed bumps every fifty feet and signs that said things like RESORT GUESTS ONLY and SLOW. The house walked down the middle of it in a green line toward the beach access, eight of them, with towels and a cooler and the blender’s second batch in a thermos, and halfway there, beside the wooden steps over the dune, they came on the golf cart." },
    { t: 'p', text: "It was white, with a striped canopy and a rear-facing bench on the back, parked half on the sand. There was nobody near it. There was nobody anywhere. The key was in it." },
    { t: 'p', text: "Everybody stopped." },
    { t: 'p', text: "“The key is in it,” said Teo, as if reading a charge sheet." },
    { t: 'p', text: "“That’s how all golf carts are stolen,” said Wes." },
    { t: 'p', text: "“*No,*” said Shayna." },
    { t: 'p', text: "“*Yes,*” said Rhett, in the hat." },
    { t: 'p', text: "Callie said “Oh *no,*” in a voice that meant oh yes. Sully said nothing; he was looking at the cart with professional interest. Bree already had the camera up." },
    { t: 'p', text: "Kelsey did not say anything at all. She stood in the road with her flip-flops in one hand and her shamrock on her cheek and looked at the golf cart, and then she turned her head and looked at him, with her eyebrows up, waiting. It was the look she gave a ref before the whistle: she knew what the call should be, and she wanted to see if he did." },
    { t: 'choice', id: 's4e2c7_cart', style: 'action', prompt: "*A golf cart with the key in it.*", options: [
      { tag: 'Ride', text: "“Captain drives.”",
        fx: { flag: { s4e2Cart: 'ride' }, log: "Wed Mar 17. Found a golf cart with the key in it. Kelsey drove. I was cargo." },
        blocks: [
          { t: 'p', text: "“Captain drives,” he said." },
          { t: 'p', text: "Kelsey made a sound like a whistle blown and was in the driver’s seat before he finished the sentence. “*Cargo,*” she ordered, pointing over her shoulder with her flip-flops, and he climbed onto the rear-facing bench, facing backward, with his feet on the little platform and the canopy pole in one hand, and she turned the key, and the cart woke up with a hum like a refrigerator." },
          { t: 'p', text: "“*Arnett,*” she announced to the resort road, “*has the wheel.*”" },
          { t: 'p', text: "She floored it. Flooring it was eleven miles an hour. They went down the resort road at eleven miles an hour with Kelsey hunched over the wheel like a getaway driver and Wes on the back bench going backward with his arms up over his head, painted green, past the RESORT GUESTS ONLY sign and over the speed bumps, each of which threw him a foot in the air, while the house ran behind them in the road screaming, and Callie ran fastest, crying." },
          { t: 'p', text: "Bree did not run. Bree walked ahead to the next beach access and set up there like a sports photographer at the finish, one knee on the asphalt, and when Kelsey brought the cart back round in a long wobbling loop through an empty parking lot and came past her the second time, Bree took it." },
          { t: 'p', text: "He did not see the photograph that afternoon. He did not need to. He had been in it: Kelsey at the wheel with her green shamrock and her head thrown back, laughing at the sky, and him behind her on the back bench, going the other way, with both arms up like a man on a roller coaster. It was the photograph of the week. Everybody would say so. Bree knew it at the time; she lowered the camera and pointed at it and then at them, without a word, like a coach signaling a play." },
          { t: 'p', text: "Kelsey parked the cart exactly where they had found it, half on the sand, beside the steps, neater than it had been, and turned the key off and left it in, and patted the steering wheel. “*Thank* you,” she told it. Nobody came. Nobody ever came." }
        ] },
      { tag: 'Return', text: "“Somebody’s missing that. Let’s take it back.”",
        fx: { flag: { s4e2Cart: 'return' }, log: "Wed Mar 17. Found a golf cart with the key in it. We took it back to the resort." },
        blocks: [
          { t: 'p', text: "“Somebody’s missing that,” he said. “Let’s take it back.”" },
          { t: 'p', text: "Rhett groaned like a man shot in a western. Kelsey looked at him for one more second and then grinned, slowly, as if he had passed something, and got into the driver’s seat anyway. “Fine. But I’m driving it back.”" },
          { t: 'p', text: "She drove it back up the resort road at eleven miles an hour, the top speed, with Wes beside her and the house walking behind in a procession, Rhett in the bowler hat as chief mourner, to the front of the tall pink buildings, where a security guard in a white polo and a ballcap was standing by a little booth with a clipboard and a face like a man who had been looking for a golf cart since breakfast." },
          { t: 'p', text: "“Well, *there* it is,” said the guard. A guest had left the key in it, he said. Guests always left the key in it. He did not ask them anything. He looked at the eight of them in the road, painted green, and at Kelsey at the wheel with her shamrock, and laughed out loud, and thanked them twice, and then reached into the booth and came out with a lanyard, a navy-blue resort lanyard with the name of the place printed down it in yellow, and put it over Kelsey’s head like a medal." },
          { t: 'p', text: "“Honorary,” said the guard." },
          { t: 'p', text: "“I’ve been *deputized,*” Kelsey said to the house, holding it up, transfigured. She wore it the rest of the afternoon. She wore it to dinner. He already knew she would wear it every day for the rest of the week, on the beach, over her swimsuit, in every one of Bree’s photographs, and she did." }
        ] },
      { tag: 'Drive', text: "“I’ll drive.”",
        fx: { flag: { s4e2Cart: 'drive' }, log: "Wed Mar 17. Found a golf cart with the key in it. I drove. Kelsey filed a complaint." },
        blocks: [
          { t: 'p', text: "“I’ll drive,” he said, and got in behind the wheel." },
          { t: 'p', text: "Kelsey got in beside him with the look of a woman taking a seat at a trial. He turned the key. The cart woke up with a hum like a refrigerator. He checked behind him, which there was no reason to do, and put on a turn signal that the cart did not have by holding out his left arm, and pulled out onto the resort road at four miles an hour." },
          { t: 'p', text: "“The passenger,” said Kelsey, “would like to file a *complaint.*”" },
          { t: 'p', text: "“Noted.”" },
          { t: 'p', text: "“The passenger notes that the driver has *both* hands on the wheel. At *ten* and *two.* On a *golf cart.* The passenger notes that the driver is *slowing* for *speed bumps.* The passenger has seen *tractors* pass this vehicle.” He floored it. Flooring it was eleven miles an hour. “The passenger withdraws the complaint,” Kelsey shrieked, holding onto the canopy pole, “the passenger *withdraws* the *complaint,* the passenger would like to file a *new* one—”" },
          { t: 'p', text: "He took them down the resort road and back with the house running alongside in the road shouting advice, and parked it exactly where they had found it, half on the sand, neater than it had been, and left the key in. Kelsey got out and looked at the parking job and gave it, after deliberation, a seven. Nobody came. Nobody ever came." }
        ] }
    ] },
    { t: 'p', text: "Somewhere in all of it Kelsey had wiped her face with a green hand. When she turned round at the top of the dune steps, a green stripe ran straight down the bridge of her nose, from between her eyebrows to the tip, like war paint, and she did not know it was there, and nobody told her, and Bree took a picture of that too." },
    { t: 'card', kind: 'time', text: "5:10 PM" },
    { t: 'p', text: "Late in the afternoon the house came apart into its pieces on the sand. Rhett and Teo threw a football badly at the edge of the water. Sully slept under an umbrella in a long-sleeved shirt with a towel over his face, painted green, like a cautionary statue. Callie and Bree went looking for shells, and Shayna sat in a beach chair with the schedule on her knee and a pen, revising Thursday." },
    { t: 'p', text: "Wes was on his back on a towel with his eyes half shut and the sun on his face, and Kelsey was lying across him with her cheek on his chest and her painted shamrock smudging into his T-shirt, and for a long time neither of them said anything. He could feel her breathing. He could feel the sun on the backs of his hands and the sand cooling under the towel and the whole slow Gulf going in and out down the beach." },
    { t: 'p', text: "Then she said, without any build-up at all, into his shirt:" },
    { t: 'p', text: "“I’ve been happy every single day of this week.”" },
    { t: 'p', text: "He opened his eyes. She did not lift her head. She said it the way she said a score, flat and certain, a fact for the record." },
    { t: 'p', text: "“*Every* one,” Kelsey said. “I’ve been *counting.* Like Sully. Saturday, Sunday, Monday, Tuesday, today.” She tapped his chest five times with one finger, a day per tap. “Five for five.” A pause. “*Scoreboard.*”" },
    { t: 'p', text: "“Five for five,” he said." },
    { t: 'p', text: "“I didn’t know if I would be. I wanted to be. I’ve been planning this since *eighth grade,* bud, I had a *binder,* and you always think, what if you get there and it’s just a place. What if it’s just a beach.” She turned her face a little on his chest so that her nose was against his shirt. “It’s not just a beach.”" },
    { t: 'p', text: "He believed her. There was nothing in her voice to disbelieve. And the thing was, he could have said the same, and meant it, and he did." },
    { t: 'p', text: "“Me too,” he said. “Every one.”" },
    { t: 'p', text: "She did not say anything back. She did not need to. She put her hand flat on his chest where she had tapped the days, and left it there, and after a while he felt her hand go heavy, and her breathing slow and lengthen, and he understood that she had gone to sleep on him, in the sun, on the fifth day, in front of the Gulf of Mexico, with a green stripe down her nose." },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "He did not move. The sun went down in front of them by degrees, huge and orange and then red, and laid a road across the water straight to the towel, and the sky over it went through all the colors of Callie’s tackle box and some that were not in it. Down the beach somebody whistled at it. Somebody always whistled at it. Kelsey slept through all of it with her cheek on his chest, and her hand where she had left it." },
    { t: 'p', text: "He lay there and thought, with the whole of himself, that he was past it. Whatever it had been, the thing he had carried around all year without a name for it, the Desk and the calls and the long way home, it had turned into what it was supposed to be: a friendship with a funny name, two people who made each other laugh on the phone at night, and that was all, and that was good. The week proved it. He was here. He had been here every minute of every one of five days, all the way, with her, not somewhere else, and he did not want to be anywhere else, and he knew it the way you know your own hand. It was settled. He was past it, and he was happy, and the girl asleep on him was the reason, and he believed it completely." },
    { t: 'set', fx: { stat: { 'pastIt': 1 } } },
    { t: 'p', text: "The sun went into the water. Kelsey woke up when it was gone, all at once, the way she did, and lifted her head off his chest and looked at the sky, outraged." },
    { t: 'p', text: "“Did I *miss* it?”" },
    { t: 'p', text: "“You missed it.”" },
    { t: 'p', text: "“Why didn’t you *wake* me?”" },
    { t: 'p', text: "“You were happy.”" },
    { t: 'p', text: "She opened her mouth to argue and found she could not, and shut it, and put her face back down on his chest, and laughed into it." },
    { t: 'card', kind: 'time', text: "7:00 PM" },
    { t: 'p', text: "Dinner was green. The schedule said so, and the schedule was obeyed. Teo had made mashed potatoes and put food coloring in them with the solemnity of a chemist, so that they came out the color of a tennis ball. There was green Jell-O, which Callie had made that morning in a mixing bowl and which had not entirely set. There was a salad, which was green anyway and got no credit for it. There were Shayna’s green drinks in the eight green cups, and Sully’s Coke in a ninth, and Kelsey drank two of Shayna’s, slowly, with her shamrock on her cheek and her stripe still on her nose." },
    { t: 'p', text: "Rhett stood at the head of the glass table in the bowler hat and gave a toast. “To the Irish,” he said, lifting his cup, “of whom I am one.”" },
    { t: 'p', text: "“Since noon,” said Teo." },
    { t: 'p', text: "“Since *noon,* Teo, which is *more* than *some* people at this table can say.” He drank. Everybody drank. Callie cried at the toast, because it had been beautiful, and Sully, green to the elbows, passed her a napkin without looking and said “Thirty-three,” to nobody, and finished his Coke." },
    { t: 'card', kind: 'time', text: "9:25 PM" },
    { t: 'p', text: "At nine-thirty, by the schedule, the house was going to the Sandpiper Beacon, where there was a St. Patrick’s night on the pool deck with a DJ and, Rhett had heard, a bagpiper, which he did not believe and wanted badly to see. They got up from the table in a scrape of chairs and went in all directions for shoes and wallets and sunglasses. Teo found the lanyard of house keys. Shayna got her Ziploc for the IDs. Bree checked the battery on the camera and blew on the lens." },
    { t: 'p', text: "Wes went with them as far as the front door. He had his flip-flops in one hand and was standing on one foot to put the first one on, with the door already open and the warm night coming in off the stairs and the sound of somebody else’s party far below, when Kelsey came across the living room and took his other hand." },
    { t: 'p', text: "He looked at her. She was looking at him the way she had looked at him in the road by the golf cart, eyebrows up, except that this time she was not waiting to see what he would call. She had already called it." },
    { t: 'p', text: "“No,” Kelsey said. “We’re staying in.”" },
    { t: 'p', text: "Behind them, at the glass table, where she was still finishing the Jell-O, Callie put down her spoon." },
    { t: 'p', text: "“*Oh* my *God,*” said Callie." }
  ],
  next: 'st_patricks'
});
