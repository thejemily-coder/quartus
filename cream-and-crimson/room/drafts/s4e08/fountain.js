// S4E08 fountain — "Can't Swim" — Group D (Piper) — SET PIECE. Wed Apr 14, 2010, ~2:00-2:30 AM. Showalter Fountain, the Fine Arts plaza.
// The plaza empty, the Auditorium dark, the bronze Venus and her five fish; cold standing water, knee-deep at most; warm dry night.
// NEVER stated: jets, lights, a dry basin. No campus police; nobody they know; no thought of Caroline or Kelsey (the absence is not
// pointed at). The pre-race show: the 1987 lore (after the title somebody walked off with a fish; gone for years); "a full field";
// she counts five. Chucks and DOUG set on the rim with ceremony. "And she's *up* on the rim, folks." c8 s4e8c8_fountain:
// IN (phone and wallet onto the rim first; the yell that is half a laugh, the first full-volume sound since French Lick; she climbs a
// fish; he tries; flat on his back in eighteen inches; "Lambda is *down.* Lambda has left the racing surface."; two strangers on the
// Auditorium steps with a phone: fountainIn true, spark +2, exposure +1) | HOLD HER SHOES (a Chuck in each hand; "The favorite has
// elected not to start. The favorite is holding footwear."; she kicks an arc of water and soaks him to the collar: fountainIn false).
// Converge: both wet; she stops narrating for one second: "Hi."; slides off on purpose; the kiss at the rim, cold mouth, laughing,
// the tooth: it is easy (that is the whole of it). "Wright. My roommate lives at her boyfriend's. Race you." No flag.
PART('fountain', {
  title: "Can't Swim",
  location: "Showalter Fountain · the Fine Arts plaza",
  time: 'Wed Apr 14, 2010 · 2:00 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'card', kind: 'location', text: "SHOWALTER FOUNTAIN · 2:00 AM" },
    { t: 'p', text: "She walked in front of him the whole way, backward half the time, so she could talk at him. She talked about a goat her grandmother had owned and about which of the lamps along Seventh Street were going to burn out first and about a boy in her Telecom section who said *irregardless* on purpose to see who would flinch. She did not ask him a single thing about himself. It was like walking behind a radio somebody had left on in another room, a good station, loud." },
    { t: 'p', text: "The plaza opened out in front of them and she stopped talking, which he would learn was rare." },
    { t: 'p', text: "There was nobody. The Auditorium sat at the top of its steps, enormous and dark, with its row of tall doors shut, and the art museum was a dark angle off to one side, and the Lilly Library was a dark box with its secrets in it. The night was warm, the warmest yet, with no wind at all; it had not rained in a week and the air smelled of cut grass and hot brick cooling. In the middle of all that flat pale stone was the basin, wide and round and low-walled, and in the middle of the basin, on her shell, was the Venus: a bronze woman, rising, arms up, gone green and dark in the creases, as if she had been interrupted coming out of a bath and had decided to stay. Around her, at a respectful distance, five bronze fish were leaping out of the water and holding the pose." },
    { t: 'p', text: "Piper put her hands on the rim and leaned out over the water like a girl at a rail." },
    { t: 'p', text: "“Good *evening,*” she said, in the booth voice, low and warm now, the pre-race voice, “and welcome to Showalter. A beautiful night here on the plaza. Track temperature is—” she put two fingers in the water and took them out fast “—*not good,* folks. That is *cold.* That is cold water.”" },
    { t: 'p', text: "“It’s April.”" },
    { t: 'p', text: "“Lambda doesn’t know about the fish,” she told the Auditorium. “Lambda, in nineteen eighty-seven, IU wins the title, right, the whole town loses its mind, and somebody comes down here that night and walks off with a fish. Just picks up a bronze fish and *leaves* with it. And it’s gone for *years.* Nobody knows where. Somebody’s basement. Somebody’s *mom’s* basement.” She was delighted by this; it was clearly one of the best things she had ever heard. “My dad told me that when I was like eight. He said that’s how you know a school’s real.”" },
    { t: 'p', text: "“Why Telecom?” he said. It was the first question he had asked her about what she meant to do with her life." },
    { t: 'p', text: "“I’m going to direct live television.” She said it the way other people said they were going to be a nurse, as a plain fact with a date on it. “The truck. The one in the parking lot outside the race with all the screens in it. Somebody sits in that chair and says *camera four* and the whole world sees camera four. It’s the only job where everything goes wrong at once, on purpose, every week, and you’re supposed to.” She looked at him sidelong. “You’d be good on camera, though. You stand like somebody’s about to hit you. Directors love that. You can cut to it any time.”" },
    { t: 'p', text: "“Nobody’s going to hit me.”" },
    { t: 'p', text: "“See, that’s what I mean. Camera four.”" },
    { t: 'p', text: "She went along the rim counting, a finger at each one. “One. Two. Three. Four.” She came round to the last one and patted the air over it. “Five. They’re all here tonight, folks. A full field.”" },
    { t: 'p', text: "She sat down on the rim and took off her Chucks. She did it with ceremony, one and then the other, and set them side by side on the stone with the laces tucked in, and then she shrugged off DOUG and folded him in half and laid him beside the shoes, and smoothed him, and gave him a pat. Under the jacket she had on a black tank top and a pair of jeans with both knees gone, and her arms were thin and freckled and covered all over in goosebumps already, just from the idea." },
    { t: 'p', text: "Then she stood up on the rim in her bare feet and put her arms out for balance." },
    { t: 'p', text: "“And she’s *up* on the rim, folks.”" },
    { t: 'p', text: "She looked down at him from up there, taller than him for once, with her toes curled over the edge, and waited to see what he would do." },
    { t: 'choice', id: 's4e8c8_fountain', style: 'action', prompt: "*She’s on the rim.*", options: [
      { tag: 'In', text: "Go in after her.",
        fx: { flag: { fountainIn: true }, stat: { 'piper.spark': 2 }, log: "Wed Apr 14, 2 AM. Showalter Fountain. I went in." },
        blocks: [
          { t: 'p', text: "He took his phone and his wallet out of his pockets and set them on the rim next to her shoes, square, as if he were checking them at a coat room." },
          { t: 'p', text: "“Ohhh,” she said, low, to the Auditorium. “He’s *pitting.* He’s emptying his *pockets,* folks, this is a *serious* man—”" },
          { t: 'p', text: "He went over the rim in his jeans and his shoes." },
          { t: 'p', text: "The cold hit him at the shins and then at the knees and went up through him all at once like a shout, and it took every bit of breath he had, and what came back out of him was a yell. He had not known it was in there. It was a big ragged half-laughing yell that went straight up the steps and hit the doors of the Auditorium and came back off them, and it was the loudest sound he had made since the Briscoe lot on Sunday morning. He stood in the middle of it with the water at his knees and his mouth open and his arms out, and it kept coming. He could not stop it. He did not try very hard." },
          { t: 'p', text: "Piper screamed with joy and jumped in after him, and the cold got her too, and she shrieked a word that a crew of mechanics had taught her, and then she was wading off away from him toward the fish, high-stepping, splashing, her jeans going black to the thigh." },
          { t: 'p', text: "She went up a fish like a cat going up a fence, two moves, a foot on its open mouth and a knee on its back, and then she was standing on it with her arms out wide and her face up." },
          { t: 'p', text: "He tried a fish." },
          { t: 'p', text: "It was a different fish. It was bronze and nearly fifty years old and slick with whatever grows on bronze that has stood in water that long, and he got a hand on its fin and a foot on its jaw and went up about eight inches with great confidence, and then both feet went at once and he went over backward, all the way, flat, into eighteen inches of water, with a sound like somebody dropping a mattress off a porch." },
          { t: 'p', text: "He came up streaming. He could not see. The cold was in his ears and his nose and down the back of his shirt and he was laughing so hard there was no air left for it." },
          { t: 'p', text: "He lay back in it on purpose, for a second, and looked straight up past the Venus’s raised arms at a sky with about four stars in it, and the water held him up a little and let him down a little, and it was so cold it was nearly something else." },
          { t: 'p', text: "From the top of her fish, Piper called it." },
          { t: 'p', text: "“Lambda is *down.* Lambda is *down,* folks, Lambda has left the racing surface. He has left it on his *back.* We’re waiting for word on the driver—we have movement, we have *movement* from the driver, he is—oh, he’s laughing. He’s fine. He’s laughing at us. He’s an idiot.”" },
          { t: 'p', text: "Up on the Auditorium steps, two people he had not seen come had stopped, a boy and a girl with a backpack between them, and the boy had a phone up and pointed. Its little screen glowed. Wes was sitting in a fountain at two in the morning with water in his ears. He found that he did not care, and noted it, and went on not caring." },
          { t: 'if', cond: "(s['wes.exposure'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] }
        ] },
      { tag: 'Shoes', text: "Hold her shoes.",
        fx: { flag: { fountainIn: false }, log: "Wed Apr 14, 2 AM. Showalter Fountain. I held her shoes." },
        blocks: [
          { t: 'p', text: "He set his phone and wallet on the rim, square, and picked up her shoes. One Chuck in each hand, by the heel, the way you hold things for somebody at a pool. They were warm from her feet and smaller than he had expected, and somebody had written *P.J.S.* on the rubber toe of the left one in ballpoint, a long time ago." },
          { t: 'p', text: "She looked at the shoes. She looked at him. Her face went through several things and settled on enormous satisfaction." },
          { t: 'p', text: "Then she jumped." },
          { t: 'p', text: "The cold got her at once. She shrieked a word that a crew of mechanics had taught her and went wading off toward the middle, high-stepping, splashing, her jeans going black to the thigh, and when she got to the nearest fish she went up it like a cat going up a fence, two moves, a foot on its open mouth and a knee on its back, and then she was standing on it with her arms out wide and her face turned to the Auditorium as though it were full." },
          { t: 'p', text: "“And the favorite,” she announced to the dark doors, “has elected not to *start.* Folks. I don’t know what to tell you. The favorite is standing on the apron. The favorite is holding *footwear.*”" },
          { t: 'p', text: "“Somebody has to.”" },
          { t: 'p', text: "“The favorite says somebody has to. The favorite is a *coward,* folks, the favorite is a valet—”" },
          { t: 'p', text: "“They’re nice shoes.”" },
          { t: 'p', text: "“*Thank* you.” She bounced once on the fish, testing it, and it did not care. “Nana Lou bought me those. I said black, she said white, I said black. They’ve been to two formals and a funeral.”" },
          { t: 'p', text: "“Whose funeral?”" },
          { t: 'p', text: "“A guy from the shop. He’d have *loved* the shoes.”" },
          { t: 'p', text: "She slid down off the fish into the water. She waded back toward him, slowly now, with an expression of great innocence, until she was about four feet from the rim and he was standing above her with a shoe in each hand. Then she planted one foot and kicked with the other, hard and low, the way you would kick a ball across a parking lot." },
          { t: 'p', text: "A sheet of black water came up out of the basin in a long arc and hit him square. It hit him in the chest and the face and went down inside his collar, and it was the coldest thing that had ever touched him. He made a noise he had not made since he was about nine. Somewhere far off across the plaza, on the walk by the library, two people with a backpack between them had stopped to watch, and one of them laughed out loud." },
          { t: 'p', text: "He stood there dripping, soaked to the collar, with two dry shoes held out from his sides." },
          { t: 'p', text: "He started to laugh. He could not stop. He laughed until he had to put the shoes down on the rim so as not to drop them, square, side by side, the laces tucked in the way she’d had them." },
          { t: 'p', text: "“The favorite,” she said, delighted, “is wet *anyway.* Track’s open. Track’s been open this whole time, Lambda.”" },
          { t: 'p', text: "She went back to her fish and climbed it again, because she had not finished with it." }
        ] }
    ] },
    { t: 'p', text: "So they were both wet. She was standing on a bronze fish in the middle of Showalter Fountain at a quarter past two with her arms wrapped round herself now, shaking all over with cold, her teeth going, a drop running off the end of her nose, and she was so happy that it came off her like heat." },
    { t: 'p', text: "She looked down at him from the fish." },
    { t: 'p', text: "For one second she stopped narrating. He saw it happen. The booth went quiet; there was nobody in it. It was only a girl on a fish with her hair plastered flat to her head, looking down at him." },
    { t: 'p', text: "“Hi,” she said." },
    { t: 'p', text: "Then she slid off the fish on purpose, sideways, into the water, the whole way under, and came up gasping and swearing and laughing, and waded to him at the rim." },
    { t: 'p', text: "She kissed him there, at the rim, with her hands on his wet shirt. Her mouth was cold and she was laughing into it, and he felt the chip in her tooth against his lip, the small square corner of it, and he laughed too. It was easy." },
    { t: 'p', text: "She pulled back and pushed her hair off her forehead with the flat of her hand." },
    { t: 'p', text: "“Wright,” she said. “My roommate lives at her boyfriend’s.” She scooped up her shoes and her jacket in one armful. “Race you.”" },
    { t: 'p', text: "She was gone across the plaza, barefoot, before he had his phone and wallet off the rim. She did not wait for a flag. She had never in her life waited for a flag." }
  ],
  next: 'wright'
});
