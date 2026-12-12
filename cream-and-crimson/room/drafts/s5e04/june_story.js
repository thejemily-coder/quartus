// S5E04 june_story — TIER-1 (Piper) — heat 5 [X] — cap 3,000 (Sunday coda max 350). PIPER NIGHT 3 (S5E03 Q9 renumbering).
// Sat Jun 19, 2010, 1:50 PM – 12:30 AM. Nana Lou's house on 16th Street, Speedway. Then Sun Jun 20, 6:10 PM, by phone (he is on the mower).
// HOUSE: Nana Lou at her sister's till Sunday supper (ballpoint instructions on the icebox); Mick in Iowa with the team (no number/driver/sponsor).
// Nobody under eighteen is in or near the house. Piper 18, Wes 19. Flip phone. Condom, hers, no ceremony.
// The Renee story pays "It's a June story" (the name Renee is said here for the first time). He does NOT console; no "I'm sorry".
// Night three: NO BROADCAST ("No broadcast tonight. Dead air's the show."), it holds; she looks at him the whole time.
// PROVISIONAL E3 READS (each ONE if-block, marked): §1.5 #12 f.s5e3Color (straight | terrible | quiet), provisional straight;
//   §1.5 #11 f.s5e3Laugh (next | calling | laugh), provisional next (coda opener).
// m2 s5e04m2_after (ask | glider | watch); m3 s5e04m3_tower (scored | lap | laugh).
// Flags: s5ReneeStory; s5PiperNight3 and s5PiperCall2 (booleans: s5PiperNights / s5PiperCalls already exist on the canon save and
//   validate_ep.js flags a re-set as a FLAG COLLISION; same convention as E3's s5PiperNight2). fx: piper.spark +1 (12->13), piper.closer +2 (2->4).
// SPENT, not reused: every race figure in checkered/color_man; I'm a caller; pit crew; "You're fun. Don't make it weird." as a full sentence;
//   roof rules 1-4 as text; Four's still on the books; "It's a June story." ("That's June." once); lap thirty-one; Track's open.
// NEVER: Mick or Nana Lou arriving; Renee as a villain; pity; love-words; Hannah, Carmel, Chicago, Caroline; the girl in pearls; an iPhone.
PART('june_story', {
  title: "June Story",
  location: "Speedway · Nana Lou’s house, 16th Street",
  time: 'Sat Jun 19, 2010 · 1:50 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "It was a white house with green awnings and a porch the width of it, and a mailbox on a post that somebody had painted checkered a long time ago and touched up since. The glider hung on its dry chain. A fan on a chair turned its face slowly from one end of the porch to the other, and Piper sat in the path of it in cutoffs and a team shirt with the sleeves cut off, her bare feet up on the rail, holding a sweating glass against her collarbone." },
    { t: 'p', text: "“Real chairs,” she said. “As advertised. Lemonade’s in the pitcher. I made it, so manage your expectations.”" },
    { t: 'p', text: "He poured one. It was mostly lemon. He sat down on the glider beside her and it complained and took them both, and she set it going with one foot against the rail." },
    { t: 'p', text: "Through the screen door he could see a kitchen the color of butter, and a sheet of lined paper under a magnet on the icebox, covered in ballpoint. He could read the top of it from where he sat. *P. Ham in the drawer. Do not run the dryer and the window unit at one time. Tomatoes get it at the root. I counted the Cokes.*" },
    { t: 'p', text: "“She’s at her sister’s till supper tomorrow,” Piper said. “That’s the briefing. Violations are scored on return. My dad’s in Iowa with the car. They run tomorrow.”" },
    { t: 'p', text: "After that she did not say anything. The fan went by. A truck went by on Sixteenth with a mower on a trailer. She drank her lemonade and watched the street, and the glider kept its slow time, and it was some minutes before he understood what was strange about the afternoon. Nobody was calling it. He had never been ten minutes in her company without a broadcast. She had not noticed that she had stopped." },
    { t: 'p', text: "“Your chain wants oil,” he said finally. “Top link. That’s where the noise is.”" },
    // PROVISIONAL E3 READ §1.5 #12 — her color man (s5e3Color). Provisional path: 'straight'.
    { t: 'if', cond: "f.s5e3Color === 'terrible'", then: [
      { t: 'p', text: "She turned her head and looked at him with real affection. “The worst color man in the Midwest,” she said, “and he opens with a *fact.* Who got to you?”" }
    ], else: [
      { t: 'if', cond: "f.s5e3Color === 'quiet'", then: [
        { t: 'p', text: "She turned her head and looked at him with real affection. “Ten minutes of dead air,” she said, “and then he gives me a *chain.* You’re coming along, Lambda.”" }
      ], else: [
        { t: 'p', text: "She turned her head and looked at him with real affection. “And there he is,” she said. “My color man. With *information.*”" }
      ] }
    ] },
    { t: 'p', text: "“It’s quiet out here.”" },
    { t: 'p', text: "“I’m off the clock.” She seemed to hear it as she said it. “Huh. I am, too. Don’t tell anybody, I’ve got a brand.”" },
    { t: 'p', text: "She got up and went in, and the screen door clapped, and she came back with an envelope and sat down with it on her knee. It was a square one, the kind a card comes in, addressed in a slanting hand, with a cactus on the stamp. It had not been opened." },
    { t: 'p', text: "“That’s June,” Piper said. “It came Wednesday. Nana Lou took the lead at the mailbox, like every year, and stood it up against the sugar bowl, like every year, and it’s been leaning on the sugar bowl for three days looking at me.” She turned it over and back. “I told you I owed you a story. This is the story. Every year, after May’s over, a card comes.”" },
    { t: 'p', text: "He kept the glider going." },
    { t: 'p', text: "“Okay. My mom worked the pit wall for my dad’s team. Timing and scoring. That was a person, then, with a clipboard, before it was a box. She had a stopwatch in each hand and a third one round her neck, like a referee nobody trusted, and she did the laps out loud while she wrote them. She couldn’t do it quiet. Forty-one two. Forty-one flat. He’s lifting in three, somebody tell him I can hear it.” It was the booth voice, but lower and unhurried, and she was not doing a bit. “Everybody on that wall knew what the car was doing before the car did, because of her. My dad says she was the best he ever had on a watch. He says it about once a year, to a carburetor.”" },
    { t: 'p', text: "“And then it was qualifying. A Saturday in May, and I was seven, and I had a sandwich packed. She came and sat on my bed with her purse already on her shoulder. She said she was going to Arizona, and I’d see her in the summer, and none of it was my fault or my dad’s. Then she went. She didn’t slam anything. I didn’t get to qualifying, which I’ve mentioned. I was *furious.* I thought they’d run it without me and get it wrong.”" },
    { t: 'p', text: "She drank some lemonade. Her voice had not changed at all. That was how he knew what it was costing." },
    { t: 'p', text: "“Nobody was cruel. That’s the part people can’t stand, they want somebody to have been cruel. My dad wasn’t. Renee wasn’t. Renee wasn’t mad at anybody. She was done, and those are different. She’d done a dozen Mays in a firesuit that didn’t fit, and she got to the end of what she had for it, like a tire. You can be mad at a tire. It doesn’t get you anything.” She held up the envelope. “Scottsdale. She’s got a husband with a boat, in a desert. I’ve been out four times. It’s fine. It’s extremely clean. And every June there’s a card, with a check in it, and one sentence. She’s never missed. She waits till the month’s over because she knows what May is in this house. She used to be it.”" },
    { t: 'p', text: "The fan came round. Piper looked at the street." },
    { t: 'p', text: "“I kept the voice,” she said flatly. “That’s the rest of it. Renee went, and the stopwatches went, and there was this sound that used to be in the house and wasn’t. So I did it. In the garage. I did the laps out loud off the television, the way she did, because it was what was left. I was doing it for about a year before my dad came out and told me I was half a second early.” She put the envelope down on her knee. “So that’s where the voice comes from. Don’t make it weird.”" },
    { t: 'choice', id: 's5e04m2_after', style: 'dialogue', prompt: "*She had told it in order and asked for nothing. There were several wrong things to say, and all of them were kind.*", options: [
      { tag: 'Ask', text: "Ask one question. “Was she right? About half a second?”",
        fx: { flag: { s5e4After: 'ask' }, log: "Sat Jun 19, Nana Lou's porch. Piper told me the June story. I asked her one question about the stopwatch and nothing about the rest." },
        blocks: [
          { t: 'p', text: "“Was your dad right?” Wes said. “About the half second.”" },
          { t: 'p', text: "Her head came round. It was not the question she had braced for. “He was dead right. I’m still early. You heard me be early, in my own room, on tape.” She thought about it. “Renee was never early. Renee was on it. That’s the one thing I’d ask her, if I asked her things.”" }
        ] },
      { tag: 'Nothing', text: "Say nothing. Keep the glider going.",
        fx: { flag: { s5e4After: 'glider' }, log: "Sat Jun 19, Nana Lou's porch. Piper told me the June story. I said nothing and kept the glider going." },
        blocks: [
          { t: 'p', text: "He did not say anything. He put his foot against the rail beside hers and took over the glider, and kept it at exactly the time she had set, and looked at the same street she was looking at. A minute went by like that, and then most of another." }
        ] },
      { tag: 'One of his', text: "Give her one true thing of his own, the same size.",
        fx: { flag: { s5e4After: 'watch' }, log: "Sat Jun 19, Nana Lou's porch. Piper told me the June story. I told her whose watch I wear, and nothing bigger than that." },
        blocks: [
          { t: 'p', text: "He turned his left wrist over on his knee. “This was my grandfather’s. He died in two thousand four. I wind it every night, twenty turns. It doesn’t run unless somebody does that.”" },
          { t: 'p', text: "She looked at the watch, and at him. He did not add to it. It was not offered as a trade, and she did not take it as one. “Twenty,” she said. “You count.” “Every night.” “Yeah,” Piper said. “You would.”" }
        ] }
    ] },
    { t: 'p', text: "She watched him a moment longer, openly, as she would have watched a car come through inspection. He had not told her he was sorry. He had not touched her arm, or lowered his voice." },
    { t: 'p', text: "“Look at that,” she said. “You passed tech. Nobody passes tech on that one. People hear it and they start *handing* me things.” She bumped his knee with hers, once, hard. “Okay. Now watch this.”" },
    { t: 'p', text: "She ran her thumb under the flap and opened the card, there on the glider with him beside her. A check fell out into her lap, folded once, and she did not look at the figure. The card had a saguaro on it in a Santa hat, which seemed to be a private joke of long standing. There were two lines inside in the slanting hand." },
    { t: 'p', text: "Piper cleared her throat and gave it the full booth. “*Pipes. May’s over. Buy something that isn’t for the car.* And we go to line two, folks. *Something’s coming in July. Don’t you dare say no to it.* Signed, *R.* And that’s the card.” She had read it that way so that it would not sound like anything, and it very nearly had not. She shut it. “She signs it *R.* I started calling her Renee when I was about ten, to see what she’d do. She signed the next one *R.* We’ve been like that ever since. It works great.”" },
    { t: 'p', text: "“What’s coming in July?”" },
    { t: 'p', text: "“No idea. Last time she said that, it was a hair dryer.” She took the check inside and he heard the lid of the sugar bowl. When she came back she was wiping her hands on her cutoffs. “That goes under the bowl. Nana Lou finds it Sunday and says *well, I never,* and puts it on the gas bill. That’s been a clean exchange for eleven years.” She pulled him up off the glider by his wrist. “I’m starving. I drive. You don’t touch the radio.”" },
    { t: 'set', fx: { stat: { 'piper.closer': 2 }, flag: { s5ReneeStory: true } } },
    { t: 'card', kind: 'time', text: "7:10 PM · a drive-in on 16th Street" },
    { t: 'p', text: "The silver hatchback had a new parking pass on the cracked dash and a burned disc from the station with *JUNE* on it in marker. They ate tenderloins the size of hubcaps off a tray hooked on her window, with the evening coming down orange over the roof of the drive-in. She played him one song three times, a Swedish girl called Robyn, “Dancing on My Own,” and conducted the drums on the steering wheel with a pickle. He reached for the volume once. She slapped his hand without looking." },
    { t: 'p', text: "“It’s the best song of the summer and it’s about losing,” Piper said, with her mouth full. “That’s how you know. Winners don’t get a beat like that.”" },
    { t: 'card', kind: 'time', text: "9:40 PM · the back bedroom" },
    { t: 'p', text: "The back bedroom was the one she slept in when she stayed. It had a twin bed with a white chenille spread on it, and a shelf of die-cast cars parked nose to tail, and a lamp with a shade like a hat. She stood in the door of it with her hand on the switch." },
    { t: 'p', text: "“Programming note,” Piper said. “No broadcast tonight. Dead air’s the show.” She held up one finger. “And she scores this room. If that spread goes back on wrong, I’m in for it till August. So we take it *off.*”" },
    { t: 'p', text: "She folded the chenille in three and laid it over the chair. Then she turned the lamp down and came and stood in front of him, and that was the last thing she said." },
    { t: 'p', text: "He had not known how much of her was the voice. Without it she was smaller and a good deal more serious. She undid his shirt buttons from the bottom up, looking at his face and not at the buttons, and pushed the shirt back off his shoulders. She pulled her own over her head. She was freckled across the breastbone, small-breasted, brown from the infield to a hard line at each shoulder. She took his hands by the wrists and put them on her, where she wanted them, and held them there until he had the pressure right, and then let go." },
    { t: 'p', text: "The cutoffs went. His jeans went; she got them down herself, kneeling, and stayed there. She took him in her hand and then in her mouth, with her eyes turned up to his the whole time, slow and deliberate, and she did not once look away to see how she was doing. He put his hand in the white-blond hair. In May she had kept her eyes on the ceiling and the wall and the checkered curtain. She had called the entire night and hardly glanced at him. He understood that now. It was easier to call a thing than to look at it." },
    { t: 'p', text: "She stood up and pushed him flat on the twin bed. His heels went off the end of it and the springs let out a long chord like an accordion being sat on. She laughed, once, out loud, with her hand over her mouth, and pointed at the bed, and at him, and shook her head. Then she took the laugh off her face and climbed over him." },
    { t: 'p', text: "The condom came out of the pocket of the cutoffs on the floor. She tore it with her teeth and rolled it down him without ceremony, one stroke, like a job she had done before breakfast. She knelt astride him and took hold of him and sank down, all the way, with her mouth open and no sound in it. Her eyes stayed on his." },
    { t: 'p', text: "She rode him slowly. She set the time with her hand flat on his chest and corrected him with it: a push when he came up too soon, her nails when he held back. When he tried to turn her she said nothing and simply did not go. She took his right hand and put his thumb where she was wet and swollen, and moved it herself, twice, the small exact circle she wanted, and left it to him. He kept the circle. She was very tight and very hot round him, and he could feel every change in her before it reached her face, and then it reached her face and he could watch that too. She did not hide any of it. Her breath came short through her nose. The die-cast cars had begun to creep along their shelf." },
    { t: 'p', text: "The quiet was the heat of it. Every sound in the room was one of theirs: the springs, the wet slide of her on him, the breath she could not keep even. There was no joke to stand behind. He said her name once, low, and she put two fingers on his mouth and kept them there and moved faster. He felt her begin to tighten. Her eyes went wide and fixed on him, almost affronted, and she came like that, looking straight at him, her whole body locked and shaking and her mouth shut on it, with not a word. It was the look that finished him. He took her by the hips and drove up into her and came hard, with her fingers still across his lips." },
    { t: 'p', text: "She lay down on him. The bed was too narrow for anything else. Her heart was going against his ribs, fast and light. After a long while she lifted her head and looked at him from four inches away, and raised her eyebrows, and he nodded, and she nodded too. Neither of them said a word. He had not known that she could let a thing go uncalled, and he did not think she had known it either." },
    { t: 'set', fx: { stat: { 'piper.spark': 1 }, flag: { s5PiperNight3: true } } },
    { t: 'p', text: "“And we’re back,” Piper said, at ten past eleven, and got up and stripped the bed." },
    { t: 'p', text: "She remade it with hospital corners, quickly, in his shirt, while he stood holding the pillow as instructed. She squared three corners so that a quarter would have bounced. The fourth she tucked, and looked at, and pulled an inch loose again with one finger." },
    { t: 'p', text: "“So she has something to find,” she said. “You’ve got to leave her one. It’s a kindness. If she can’t find anything she goes looking in the Cokes.”" },
    { t: 'card', kind: 'time', text: "12:05 AM · the porch" },
    { t: 'p', text: "The fan was off. South across Sixteenth the Speedway lay dark behind its fences, a mile of nothing with one red light on a pole. They sat on the glider with a quilt over their knees and she had her feet in his lap." },
    { t: 'p', text: "“Roof rules don’t apply on a porch,” Piper said. “A porch has got a street on it. Different jurisdiction. So. Porch rule one, and I’m making it up now: whoever’s on the glider keeps it going. It stops, somebody goes home.”" },
    { t: 'p', text: "“Who made it stop?”" },
    { t: 'p', text: "“Doesn’t matter. No fault. It’s a porch.”" },
    { t: 'p', text: "He kept it going for twenty-five minutes. They talked about nothing whatever: the drive-in’s onion rings, a man on her street who washed his truck in the dark. At half past twelve she yawned until her jaw cracked, and put her bare foot down on the boards, and the glider stopped." },
    { t: 'p', text: "“Rule’s the rule,” she said. “Go home, Lambda. Front walk. You’re not a secret on this street, you’re just not a statement.”" },
    { t: 'p', text: "He went down the front walk. At the checkered mailbox he looked back, and she had set the glider going again by herself, with one foot." },
    { t: 'card', kind: 'time', text: "SUNDAY · 6:10 PM · Carmel, the mower" },
    { t: 'p', text: "He was on the mower deck in the side yard when the phone went in his pocket. He cut the engine. The screen said *Doug.*" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Doug · incoming call", time: 'Sun 6:10 PM' }
    ] },
    { t: 'p', text: "“Tower’s calling Lambda.”" },
    { t: 'p', text: "“Lambda’s here.”" },
    // PROVISIONAL E3 READ §1.5 #11 — her opener (s5e3Laugh, his Jun 6 reply). Provisional path: 'next'.
    { t: 'if', cond: "f.s5e3Laugh === 'calling'", then: [
      { t: 'p', text: "“Still missing my calling,” Piper said. “Still working on it. Iowa. Ninety seconds.”" }
    ], else: [
      { t: 'if', cond: "f.s5e3Laugh === 'laugh'", then: [
        { t: 'p', text: "“Lambda. Laugh on the count,” Piper said. “Not before. Iowa. Ninety seconds.”" }
      ], else: [
        { t: 'p', text: "“You picked up. That’s a contract,” Piper said. “Iowa. Ninety seconds.”" }
      ] }
    ] },
    { t: 'p', text: "She gave it to him in the voice, at speed. “Seven-eighths of a mile in a cornfield, two hundred and fifty times round, and late in the day it’s Castroneves out front with the laps running down. And with ten to go he isn’t. Kanaan goes by him, up high, where there isn’t any room, and makes some. Tony Kanaan, who has not won a race in two years, and drove today like a man who’d read that in the paper. Checkers. I’d have cried in the car.” She took a breath. “My dad called from the hauler. Ours came home in one piece. That’s a parade, at our house.”" },
    { t: 'p', text: "“And the week?”" },
    { t: 'p', text: "“Short field. Monday led early and faded. Thursday spun in the grocery, in dairy, no contact. Saturday ran a line all night that your caller has no notes on, and Saturday’s been sealed by the stewards.” The glider creaked behind her. “And Nana Lou’s back. She walked in that room with her purse still on. *One corner.* She took a point off and she’s been happy for an hour.”" },
    { t: 'choice', id: 's5e04m3_tower', style: 'dialogue', options: [
      { tag: 'Ask', text: "“What’d she score the rest of it?”",
        fx: { flag: { s5e4Tower: 'scored', s5PiperCall2: true }, log: "Sun Jun 20. Piper called the Iowa race and her week from Nana Lou's porch. I asked what the bed scored." },
        blocks: [
          { t: 'p', text: "“What’d she score the rest of it?”" },
          { t: 'p', text: "“Nine. She doesn’t give tens, tens are for the Lord and one year A.J. Foyt.” She was pleased he had asked. “Nine with one corner. I’ll take it to my grave.”" }
        ] },
      { tag: 'Call one back', text: "Call a lap of his own week back to her.",
        fx: { flag: { s5e4Tower: 'lap', s5PiperCall2: true }, log: "Sun Jun 20. Piper called the Iowa race and her week from Nana Lou's porch. I called one lap of mine back." },
        blocks: [
          { t: 'p', text: "He dropped his voice a floor. “And north of the city, the green mower leads the side yard by one stripe, and has just been black-flagged by a telephone.”" },
          { t: 'p', text: "There was a short, delighted silence. “You *stopped* for me? Under green? Lambda, that’s a drive-through penalty. Serve it.”" }
        ] },
      { tag: 'Laugh', text: "Just laugh.",
        fx: { flag: { s5e4Tower: 'laugh', s5PiperCall2: true }, log: "Sun Jun 20. Piper called the Iowa race and her week from Nana Lou's porch. I laughed, in daylight, on a mower." },
        blocks: [
          { t: 'p', text: "He laughed. It came up from the stomach and he let it, sitting on a dead mower in the sun." },
          { t: 'p', text: "“That’s the one,” Piper said. “I can hear that one from here. I’d know it in a crowd.”" }
        ] }
    ] },
    { t: 'p', text: "“Okay. She’s got ham out. Tower’s clear.” She hung up first. She always did. He sat a moment with the phone in his hand, and then pulled the cord and finished the stripe." }
  ],
  next: 'fathers_day'
});
