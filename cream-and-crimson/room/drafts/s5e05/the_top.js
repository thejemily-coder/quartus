// S5E05 the_top — TIER-1 (Piper, NIGHT 4) — heat 5 [X] — cap 3,000 (Saturday coda max 200).
// Fri Jul 16, 2010: 2:10 PM EDT (Reid's text, the site); the 9:40 PM show at the Georgetown 14 (Inception opened Jul 16; runs 2h28);
//   the lot ~12:30 AM; Speedway after. Mick is in Toronto (race Sun Jul 18). Piper 18, Wes 19. No one under eighteen is in or near the scene.
// E4 R12 (ONE if-block): Reid's bumper text keys to f.s5ReidLineText (calls | christmas | rebar). Canon = christmas (E4: "ask me at christmas." / Reid: "u will crack by labor day i guarantee it").
//   Thread "(847) 555-0142" (Reid's number is unsaved in Wes's phone, as in S5E04 twelve). Wes's reply is ONE word in every version.
//   That is all Reid is in this episode.
// c5 s5e05c5_top (falls | spins | kids) -> s5e5Top. She argues the other side of whatever he picks, in the booth voice, with laps.
// The Brickyard (Sun Jul 25): "I'm north that weekend." / "I know where north is, Lambda. Doug'll send you the laps." She does not ask.
// [X]: the house, not the roof, not the room over the garage. She narrates ONE thing (the levels) and then loses the booth voice entirely.
//   New on night 4: she stays where she is afterward (May: asleep; June 8: up for cereal; June 19: up and stripping the bed), and he notices
//   that he was not counting anything. VERBATIM, SPENT HERE: "Lambda. The top's still spinning." / "I know." / "Okay."
// Renee: nothing has come from Scottsdale. "She said July. She didn't say which."
// CODA Sat Jul 17, 10:05 AM: to Hannah, NEW wording (E2's and E3's are spent): "speedway, friday. fourth time. monday, to be countersigned."
//   Hannah 10:20 AM, fixed by group D: "site. 3. i'm bringing ice." (72-hour rule: text at ~10 h; in person Mon Jul 19, 3 PM.)
// Indiana weather by adjective only. Zimmer's score is heard only in the theater; no cue named.
// NEVER: the Bloomington question (E7's); "the K-Rho girl" corrected; Caroline's name; Hannah's name to Piper; any promise.
// Flags: s5PiperNights 4, s5e5Top. fx: piper.spark +2 (13 -> 15; cap 20), piper.closer +1 (4 -> 5; cap 10).
PART('the_top', {
  title: "The Top",
  location: "Noblesville · the Georgetown 14 · Speedway",
  time: 'Fri Jul 16, 2010 · 2:10 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The phone went against his hip at ten past two, on the deck of the west wing, with a bundle of number fours on his shoulder." },
    // E4 R12 — Reid's free-bumper text keys to s5ReidLineText (calls | christmas | rebar). Canon: 'christmas'.
    { t: 'if', cond: "f.s5ReidLineText === 'christmas'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
        { from: 'reid', text: "jobs caved lol", time: 'Fri 2:10 PM' },
        { from: 'reid', text: "christmas came early. free bumper. labor day guarantee still stands. u cracked yet", time: 'Fri 2:10 PM' },
        { from: 'wes', text: "no.", time: 'Fri 2:12 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5ReidLineText === 'rebar'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
          { from: 'reid', text: "jobs caved lol", time: 'Fri 2:10 PM' },
          { from: 'reid', text: "rebar boy", time: 'Fri 2:10 PM' },
          { from: 'wes', text: "present.", time: 'Fri 2:12 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
          { from: 'reid', text: "jobs caved lol", time: 'Fri 2:10 PM' },
          { from: 'reid', text: "free bumpers. yours still make calls grandpa", time: 'Fri 2:10 PM' },
          { from: 'wes', text: "daily.", time: 'Fri 2:12 PM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "A man in California had stood up that morning and offered every owner of the future a free rubber band to put round it. Wes sent his one word and set the steel down where Garland was pointing. That was the whole of Reid Halloran for the week: a bumper." },
    { t: 'card', kind: 'time', text: "9:40 PM · the Georgetown 14" },
    { t: 'p', text: "She was under the marquee when he came across the lot, in cutoffs and a white tank top and the plain black team cap, holding two tickets fanned like a hand of cards. Her nose was peeling. She looked him over." },
    { t: 'p', text: "“Lambda. You showered for me. There’s a whole crew in Noblesville that thinks you come that color.”" },
    { t: 'p', text: "“Garland’s still asking when you’re coming back.”" },
    { t: 'p', text: "“Garland proposed to a tenderloin. I was standing near it.” She gave him his ticket. “Tell him I’m considering both offers.”" },
    { t: 'p', text: "It was opening night and the house was full to the front row. She had bought the tickets on Wednesday and had the aisle seat, six rows from the back, and would not trade it." },
    { t: 'p', text: "“It’s for the exit,” she said. “It’s a booth thing. You sit where you can see the whole room and where nobody has to stand up to let you out. Also I talk through the trailers and never again. I don’t call another man’s broadcast.”" },
    { t: 'p', text: "She was as good as that. She talked through all five trailers, with scoring, and when the screen went dark she shut her mouth and put her feet up on the rail and did not open it again for two and a half hours. He had not known she could. The score came up through the floor and the seat frames, brass and something lower than brass, so that he had it in his back teeth. In the dark beside him she was a profile with a straw in it." },
    { t: 'p', text: "She did not talk, but she could not sit still for it either. When a hotel corridor rolled over and two men fought along its ceiling, her head went over with it, slowly, to the shoulder, and came back. When a city folded up into the sky she said nothing and put four pieces of popcorn in her mouth at once. He watched about a third of the picture off her face. It was a good print." },
    { t: 'p', text: "About two hours in, a white van went off a bridge, backward, very slowly, and went on going off it. She took hold of his forearm with one hand and kept the hold." },
    { t: 'p', text: "Then a man came home. He walked through a house to a kitchen table and spun a small brass top on it, and somebody called to him from the yard, and he turned and went. The camera stayed with the top. It ran true. It ran for a long time. It gave one small shiver, the kind a wheel gives before it—" },
    { t: 'p', text: "Black." },
    { t: 'p', text: "Four hundred people made one noise. It was a groan with a laugh on the end of it, and a man near the front said “*No,*” quite sincerely. The lights came up on Piper sitting bolt upright with both hands in the air, like an official who has seen it and cannot find the flag." },
    { t: 'card', kind: 'time', text: "12:31 AM · the lot" },
    { t: 'p', text: "The night had not cooled at all. The lot emptied round them in a long line of brake lights, everybody arguing behind glass. She sat on the hood of the hatchback with her heels on the bumper and the last of the popcorn in her lap, and pointed a kernel at him." },
    { t: 'p', text: "“I asked for a civilian. You’re the civilian. What happened in it? The end. Go.”" },
    { t: 'choice', id: 's5e05c5_top', style: 'dialogue', prompt: "*It ran true. It gave one small shiver. Then nothing.*", options: [
      { tag: 'It falls', text: "“It wobbles. It falls.”",
        fx: { flag: { s5e5Top: 'falls' }, log: "Fri Jul 16, the Georgetown 14 lot. I said the top wobbles and falls. Piper argued the other side." },
        blocks: [
          { t: 'p', text: "“It wobbles,” Wes said. “It falls. He’s home.”" },
          { t: 'p', text: "“You’re calling a finish off a *wobble?*” The booth voice came up out of her like a flag. “Folks, Lambda has the leader in the wall, and the leader has not lifted. I have watched a car wobble for forty laps at a track ten minutes from this hood and go on to drink the milk. They went to black with it running. If it’s running when the broadcast ends, it is *running.* That’s scoring. Two hundred laps, top’s up, no checkers, and we’re out of time. Good night from Paris.”" },
          { t: 'p', text: "“You think he’s dreaming.”" },
          { t: 'p', text: "“I think you can’t post a result you didn’t see. I’ve been half a second early my whole life. I know what it costs.”" }
        ] },
      { tag: 'He walked away', text: "“It doesn’t matter. He walked away from it.”",
        fx: { flag: { s5e5Top: 'spins' }, log: "Fri Jul 16, the Georgetown 14 lot. I said the top didn't matter, because he walked away from it. Piper argued the other side." },
        blocks: [
          { t: 'p', text: "“It doesn’t matter,” Wes said. “He walked away from it. He quit checking. That’s the ending.”" },
          { t: 'p', text: "“Doesn’t *matter?*” The booth voice came up out of her like a flag. “Folks, he has left the timing stand with a car on the track. You don’t walk off the wall under green! I don’t care how cute the kids are. Somebody stays and watches the thing go round. That’s the entire job. That’s *my* entire job. If there’s nobody on it with a watch, it isn’t spinning and it isn’t falling. It’s a top on a table in an empty kitchen, and that’s the saddest thing I ever heard.”" },
          { t: 'p', text: "“So you’d have stayed at the table.”" },
          { t: 'p', text: "“I’d have called it to the last lap and missed my own kids. I’m aware. It’s a known flaw. It’s in the program.”" }
        ] },
      { tag: 'The kids', text: "“I wasn’t looking at the top. I was looking at the kids.”",
        fx: { flag: { s5e5Top: 'kids' }, log: "Fri Jul 16, the Georgetown 14 lot. I said I wasn't looking at the top. I was looking at the kids. Piper argued the other side." },
        blocks: [
          { t: 'p', text: "“I wasn’t looking at the top,” Wes said. “I was looking at the kids. They turned round. He got to see their faces.”" },
          { t: 'p', text: "She stared at him. “Four hundred people in there had one job, and you were watching the infield.” Then the booth voice came up out of her like a flag. “No. I’m taking the other side. The kids are a *replay.* Same yard, same light, same two little shirts. They haven’t aged a lap. You never trust a picture that clean, Lambda. The top is live. The top is the only thing in that kitchen that’s still on the clock.”" },
          { t: 'p', text: "“They looked real to me.”" },
          { t: 'p', text: "“That’s what a good replay is *for.*” She ate the kernel. “It’s the right answer. I hate it. I’d have said it in the truck and got yelled at.”" }
        ] }
    ] },
    { t: 'p', text: "She would have taken the other side of the pace car. He knew that by now, and he knew that it was not the same as not meaning it. She argued the way some people whistle." },
    { t: 'p', text: "“It ends on the cut,” she said, in her own voice, to the lot. “That’s the nerve of it. A guy had the flag in his hand and went home for supper. I want to shake his hand, and I want his credential pulled.”" },
    { t: 'p', text: "She looked at the kernel and did not eat it." },
    { t: 'p', text: "“You want to know the worst part? I called it. In my head, at the shiver. I had it *down.* And then they cut, and now I don’t get to find out if I was right or if I was early.” She shook her head slowly. “That’s the meanest thing anybody’s ever done to me in a theater, and a boy once took me to a three-hour movie about a boat.”" },
    { t: 'p', text: "She slid down off the hood and brushed salt off her cutoffs." },
    { t: 'p', text: "“The twenty-fifth. The Brickyard. I know, it’s taxicabs, don’t tell my dad I went. But it’s our track, and Nana Lou’s got four seats. She scores the anthem. Last year the anthem got a four.”" },
    { t: 'p', text: "“I’m north that weekend.”" },
    { t: 'p', text: "“I know where north is, Lambda.” She said it easily, with the car key already in her hand. “Doug’ll send you the laps.”" },
    { t: 'p', text: "She did not ask what was north. She did not leave a space where the question might have gone. “Okay,” Piper said, and it was a whole okay, with nothing folded inside it. “Follow me. Not the driveway.”" },
    { t: 'card', kind: 'time', text: "12:55 AM · Speedway" },
    { t: 'p', text: "The room over the garage would have been an oven. She took him in at the kitchen door of the house instead, where he had never been. It was a small kitchen with a man’s order in it. One cup stood upside down on the drain board. A race schedule was on the refrigerator under a magnet shaped like a spark plug, with every weekend crossed off in pencil down to this one, and ***TORONTO*** circled twice. The house was dark. Somebody had left a box fan running in the front-room window for a daughter who would be in late." },
    { t: 'p', text: "She shut the door with her back and pulled him in by the shirt and kissed him against the refrigerator, hard, tasting of salt and butter. The schedule slid an inch under its magnet." },
    { t: 'p', text: "“Level one,” Piper said against his mouth, in the voice. “The kitchen. Time runs normal in the kitchen.” She walked him backward through a doorway with her thumbs in his belt loops. “Level two. The hall. It’s slower down here, you’ve got about an hour for every five minutes, so nobody panic.” His shoulder found a picture frame and she straightened it without looking. “And this is level three, the front room, where the snow fort is, and what happens on level three is that—”" },
    { t: 'p', text: "He had his hand up under the tank top, flat on her bare back. She was running with sweat. He drew his thumb down the length of her spine and she stopped talking, and stood there, and looked at him. The voice had gone out of her face altogether." },
    { t: 'p', text: "“I lost it,” she said. It was not a bit. “I had the whole thing. There was a van.”" },
    { t: 'p', text: "She pulled the tank top off and dropped it and dragged the quilt off the back of the couch onto the carpet, in front of the fan, and sat down on it and held up her arms. He got out of his shirt. The air off the fan went over his wet skin like a hand. She undid his belt lying back on her elbows and pushed the jeans down with her feet. The cutoffs she left to him, and he took them down her legs with everything under them. She was brown to a line and then white, freckled across the chest, her small breasts tight in the moving air, the hair between her legs a shade darker than the hair on her head and already damp." },
    { t: 'p', text: "He lay down against her and put his hand there. She was slick and very hot, and she opened her knees for him without any joke at all. He worked her slowly with two fingers and the heel of his hand, the way she had taught his thumb in June, and she watched his face while he did it. Her hips came up after his hand. She came the first time like that, quickly, almost by surprise, with a small hard sound in her nose and her fingers shut round his wrist to keep it where it was." },
    { t: 'p', text: "“Back pocket,” she said, when she could. He found the cutoffs and the foil. She put it on him herself. She took her time over it tonight, and kept her hand there afterward, and then drew him over her by it." },
    { t: 'p', text: "He went into her slowly and she took all of him, and her breath went out. It was too hot to hurry. They moved in the wash of the fan with the sweat running between them, long and slow, her heels crossed in the small of his back, her hands on his face. Each time the fan came round it lifted the damp hair off her forehead and laid it down again. She kept looking at him. She did not call it. She did not count. Every so often she started to say something, and he saw the booth come up behind her eyes and saw her let it go by. What she said in the end was plain. *There.* And *don’t go anywhere.* And *oh.* And once, *hey,* low, as you would get a friend’s attention across a room." },
    { t: 'p', text: "He had been with her three times and had never seen her this near. There had always been something held up between them, a can for a microphone or a lap count or a silence she was doing on purpose, and he had liked every one of them. There was nothing tonight. She was eighteen, and sweating, and serious, with a peeled nose and a chipped tooth, and she moved under him like someone who had forgotten that anybody was listening." },
    { t: 'p', text: "He felt her start to close on him. She got her arm round his neck and pulled his forehead down on hers and came again, harder, a long way down, shaking the whole length of herself with her mouth open on nothing. He held on through it as long as he could. Then she said “Now,” quite clearly, an order, the only one of the night, and he drove into her and came with her legs locked round him and the fan going over his back." },
    { t: 'set', fx: { stat: { 'piper.spark': 2, 'piper.closer': 1 }, flag: { s5PiperNight4: true } } },
    { t: 'p', text: "He lay beside her on the quilt and waited for her to get up." },
    { t: 'p', text: "She always got up. In May she had been asleep inside a minute, but in June she had been on her feet at once both times, eating cereal on the floor, stripping a bed. She was a person who went for water. He lay there and she did not go for it. She stayed on her back where she was with one leg left across both of his, and one arm over her eyes, and the fan turned its face from the couch to the wall and back." },
    { t: 'p', text: "It came to him that he had not been counting anything. No laps. Not the hour, or the days until any other day. He could not have said how long they had been on the floor. He looked for the number out of habit, and there was no number, and nothing in him went looking for one." },
    { t: 'p', text: "“Lambda,” Piper said, from under her arm. “The top’s still spinning.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "It was not the okay from the parking lot. That one had been a door held open. This one she said more quietly, and he did not think it was to him." },
    { t: 'p', text: "After a while she spoke again, in the plain voice, which he had now heard for longer at a stretch than he ever had." },
    { t: 'p', text: "“He leaves that fan on. He’s in Canada. He got on a plane Wednesday, and before he went he put a fan in a window for Friday.” She lifted the arm an inch and looked at it, turning in its cage. “He won’t say three words in a row to me till October. That’s him talking, right there. That’s a paragraph.”" },
    { t: 'p', text: "“It’s a good fan.”" },
    { t: 'p', text: "“It’s a great fan. Don’t tell him you met it.”" },
    { t: 'p', text: "The mail was on the arm of the couch above their heads, where she had thrown it coming in on some other day: a parts catalog, the light bill, a flyer. He could see the edges from where he lay. No square envelope. No cactus on a stamp." },
    { t: 'p', text: "“Anything from Scottsdale?”" },
    { t: 'p', text: "“July’s half gone.” She did not move the arm. “She said July. She didn’t say which.” Then she laughed, at the ceiling, at herself. He went and got the water." },
    { t: 'p', text: "He left a little after two, by the kitchen door. She came as far as the refrigerator with the quilt round her and pushed the schedule straight under its magnet with one finger. She did not make up a rule for the kitchen. She said, “Go home, Lambda,” and stood in the door with the fan behind her until he had found his keys." },
    { t: 'card', kind: 'time', text: "SATURDAY, JULY 17 · 10:05 AM" },
    { t: 'p', text: "He wrote it in the Accord, outside a gas station in Carmel, with the pump still running. The rule said three days. He had never yet let it get to one." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "speedway, friday. fourth time. monday, to be countersigned.", time: 'Sat 10:05 AM' },
      { from: 'hannah', text: "site. 3. i'm bringing ice.", time: 'Sat 10:20 AM' }
    ] },
    { t: 'p', text: "He read it and put the phone in the cup holder. She had not asked him anything either. It was a different kind of not asking from Speedway’s, and he knew both kinds by now. He had been told on a porch in Tennessee that there was a third kind, and that it was his." }
  ],
  next: 'this_one'
});
