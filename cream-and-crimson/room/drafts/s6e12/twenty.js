// S6E12 twenty — "Twenty" — TIER-1 (sc 6; Group B; target ~3,000). DECISIONS S6E12-6; WES AND PIPER BECOME REAL; THE GUILT GROWS.
// [X full]. PIPER NIGHT 20. Both adults (Piper 20, Wes 19). Fri Nov 5, 2010, 8:55 PM – Sat Nov 6, 1:05 AM. Sigma Theta Rho, second floor back.
// 9:04 on her stairs: Caroline's text EXACT; m5 the text to Ellen (s6EllenFriday = all); the phone goes in his jacket for the night.
// She talks about Nora, at length. c4 three TRUE answers; one sentence reads s6NoraLine (he leaves the line out; not a lie).
// The received exchange: the kid who narrated car rides, and stopped; nothing of why. Her FOURTH "Okay.", the only easy one.
// "Everlasting Light" (Brothers, May 2010). The best night: easy, funny, explicit. Nora's name is NOT used from the needle drop to 1:05.
// c5 after; m6 the Hamilton ("Frank" is the WATCH, per the ledger; it sits on the sill beside the red can). ONE guilt paragraph, after she sleeps.
// m5 s6e12m5_ellen (terms | more) -> s6e12Ellen. c4 s6e12c4_verdict (laugh | film | decided) -> s6NoraVerdict.
// c5 s6e12c5_best (best | stay | quiet) -> s6Twenty. m6 s6e12m6_frank (night | her) -> s6e12Frank. Fixed: s6Night20, s6FourthOkay; piper.nights SET 20.
// EVERY SENTENCE WES SAYS TO PIPER IS TRUE. NEVER: a mark of any kind; any wink that it is the last; Caroline's name in the room; "I love you."
PART('twenty', {
  title: "Twenty",
  location: "Sigma Theta Rho · second floor back",
  time: 'Fri Nov 5, 2010 · 8:55 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "He brought nothing, as instructed. The back stairs at Sigma Theta Rho smelled of floor wax and somebody’s popcorn. He was on the landing when the phone went in his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "In. Fed. She has photographed the back stairs and the cook.", time: 'Fri 9:04 PM' }
    ] },
    { t: 'p', text: "He stood under the exit sign and read it twice. Then he did what he had told his mother he would do, at the minute he had told her he would do it." },
    { t: 'choice', id: 's6e12m5_ellen', style: 'phone', app: 'sms', thread: 'mom', time: 'Fri 9:04 PM', prompt: "Nine o’clock, fed, and a text. You promised all three.", options: [
      { tag: 'Terms', text: "*in for the night. fed. 9:04.*", sms: "in for the night. fed. 9:04.",
        fx: { flag: { s6e12Ellen: 'terms' }, log: "Fri Nov 5, 9:04 PM. I texted Mom her three terms, kept, with the time on them." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "in for the night. fed. 9:04.", time: 'Fri 9:04 PM' },
            { from: 'mom', text: "Thank you. Tell that girl thank you.", time: 'Fri 9:05 PM' }
          ] }
        ] },
      { tag: 'More', text: "*she's in. fed. she liked it more than she'll say.*", sms: "she's in. fed. she liked it more than she'll say.",
        fx: { flag: { s6e12Ellen: 'more' }, log: "Fri Nov 5, 9:04 PM. I texted Mom that Nora was in and fed, and that she liked it more than she'd say." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "she's in. fed. she liked it more than she'll say.", time: 'Fri 9:04 PM' },
            { from: 'mom', text: "Thank you. Tell that girl thank you.", time: 'Fri 9:05 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He put the phone in the inside pocket of his jacket. He did not take it out again that night." },
    { t: 'p', text: "Her door was open a hand’s width. The room was the room: the checkered flag tacked over the bed, Ricky Voss’s fire suit on the hook, the red can on the sill, the house pencil standing in the mug on her desk. Jo’s bed was made. Jo was at her boyfriend’s." },
    { t: 'p', text: "Piper sat cross-legged in the middle of her own bed in a station T-shirt and running shorts, with two dinner plates in front of her under foil and a deck of cards on top of one. She was dealing herself nothing. She was just squaring the deck, over and over, and grinning at it." },
    { t: 'p', text: "“Friday dinner,” she said. “I stole two. The cook saw me and said *one’s for the boy* and I said *both are for me* and she let me go, so now she thinks I have a problem.” She pulled the foil back. It was chicken and rice, and green beans that had been cooked for a long time by someone who loved them. “The cards are a prop. We’re not playing cards.”" },
    { t: 'p', text: "“You’re in a mood.”" },
    { t: 'p', text: "“I’m in a *great* mood. It’s not about you. I want that understood.” She handed him a fork. “The shift went clean. Not one dead second. And then I’m in class at four, and the professor says he wants to play us a minute and a half of somebody working, and it’s Wednesday. It’s my tape. It’s Creek coming in. He didn’t say whose it was. He didn’t have to. A guy in the back row turned all the way around in his chair and looked at me like I owed him money.”" },
    { t: 'p', text: "“Which part?”" },
    { t: 'p', text: "“Where I shut up. Where I let the building have it.” She ate a green bean off her fingers. “He said, *notice what she doesn’t say.* She. So that narrowed it down to me.”" },
    { t: 'p', text: "He sat on the edge of the bed, on the side without the bad spring, and ate her house’s chicken. She told him the rest of the shift. He liked her like this. It was most of what he liked, when he made himself count it: she had a whole day that had gone on without him in it, and she brought it home and dumped it out on the blanket." },
    { t: 'p', text: "Then she put her fork down." },
    { t: 'p', text: "“*I keep the negatives,*” Piper said. “Lambda. She *got* it. In about four seconds. Nobody gets it. My own dad doesn’t get it. He thinks I keep the bad tapes so I can be sad on purpose.” She had her hands out, flat, as if the sentence were on a table between them. “She’s seventeen! I had to be twenty before I figured out the bad ones are the ones that teach you. She just *has* that. She’s walking around with it in a bag.”" },
    { t: 'p', text: "“She’s had it a while.”" },
    { t: 'p', text: "“And the thing with the hand.” Piper clapped her own hand over her mouth to show him. “When she laughed. Is that new, or has she always done that?”" },
    { t: 'p', text: "“Always. Since she had teeth.”" },
    { t: 'p', text: "“It’s like she’s catching it. Like it got out and she’s putting it back.” She shook her head. “I’m sending her Anderson. I decided on the air. I was back-announcing a song and I thought, I’m sending that kid Anderson.”" },
    { t: 'p', text: "“What’s Anderson?”" },
    { t: 'p', text: "“The worst call I ever made. A Saturday night at Anderson, two summers ago. I lost the leader. Not for a second. For a *lap.* I’m talking the whole time, and I do not know who is winning the race, and there are eleven cars. You can hear me not know. Nobody’s heard it but me and my dad.” She was delighted with it. “She said she’d send me a bad one. So she gets my worst one first. That’s fair. That’s how you trade.”" },
    { t: 'p', text: "She picked the fork back up and pointed it at him." },
    { t: 'p', text: "“Did she like me? Be honest. I can take a seventeen-year-old.”" },
    { t: 'choice', id: 's6e12c4_verdict', style: 'dialogue', prompt: "*“Did she like me? Be honest.”* Three true answers.", options: [
      { tag: 'Truth', text: "“She laughed at the booth voice. She doesn’t laugh for people.”",
        fx: { flag: { s6NoraVerdict: 'laugh' }, log: "Fri Nov 5, night 20. Piper asked if Nora liked her. I told her Nora laughed, and Nora doesn't laugh for people." },
        blocks: [
          { t: 'p', text: "“She laughed at the booth voice,” Wes said. “She doesn’t laugh for people.”" },
          { t: 'p', text: "“I saw the hand. I wasn’t going to say anything at the table.” Piper sat up straighter. “I’ve called a state fair. I’ve called a pit stop for forty thousand people who weren’t there. I have never been as proud of anything as that turn at the napkins.”" }
        ] },
      { tag: 'Truth', text: "“She took your picture. She doesn’t waste film.”",
        fx: { flag: { s6NoraVerdict: 'film' }, log: "Fri Nov 5, night 20. Piper asked if Nora liked her. I told her Nora took her picture, and Nora doesn't waste film." },
        blocks: [
          { t: 'p', text: "“She took your picture,” Wes said. “She doesn’t waste film.”" },
          { t: 'p', text: "“She *what?* When?”" },
          { t: 'p', text: "“When you left. Through the glass. The Pentax.”" },
          { t: 'p', text: "“The one for when it counts.” Piper put a hand on her own chest. “Of what? My back?”" },
          { t: 'p', text: "“Your back. The jacket.”" },
          { t: 'p', text: "“She got Doug.” She fell over sideways onto the pillow and lay there. “That’s my good side. Forty cents. Somebody spent forty cents on me walking away.”" }
        ] },
      { tag: 'Truth', text: "“She’s seventeen and she’s decided things about me. None of it’s about you.”",
        fx: { flag: { s6NoraVerdict: 'decided' }, log: "Fri Nov 5, night 20. Piper asked if Nora liked her. I told her Nora has decided things about me, and none of it is about her." },
        blocks: [
          { t: 'p', text: "“She’s seventeen and she’s decided things about me,” Wes said. “None of it’s about you.”" },
          { t: 'p', text: "“What’s she decided?”" },
          { t: 'p', text: "“That she knows how my life goes better than I do.”" },
          { t: 'p', text: "“Does she?”" },
          { t: 'p', text: "“She’s got a decent record.”" },
          { t: 'p', text: "“So I got scored by a judge who came in with the card filled out.” Piper shrugged, cheerfully. “That’s a sister. That’s the whole job. I got a laugh off her anyway. I’m counting the laugh.”" }
        ] }
    ] },
    { t: 'if', cond: "f.s6NoraLine === 'laugh'", then: [
      { t: 'p', text: "He had laughed too, that afternoon, about ten minutes after she left the table, at a thing his sister said, and he had been sorry one second later." }
    ], else: [
      { t: 'if', cond: "f.s6NoraLine === 'look'", then: [
        { t: 'p', text: "Ten minutes after she left that table his sister had said a thing, and he had not answered it. He had looked at somebody else." }
      ], else: [
        { t: 'p', text: "Ten minutes after she left that table his sister had said a thing, and he had made her say Piper’s name. She had said it. It had not changed what she meant." }
      ] }
    ] },
    { t: 'p', text: "He did not tell Piper what the thing was. It was not a lie. It was a piece he left out, and he had left out pieces before. This one sat heavier than the others had, because she was so happy about the hour it came out of." },
    { t: 'p', text: "She had gone quiet, with the plate in her lap. She was turning something over." },
    { t: 'p', text: "“What was she like before?” Piper said. “Before she had the camera in front of her face all the time. She’s got it up like a guy in a welding mask. I’m not knocking it. I just wondered who’s back there.”" },
    { t: 'p', text: "Nobody had asked him that. People asked what Nora was like. They did not ask what she had been." },
    { t: 'p', text: "“She narrated,” Wes said. “Car rides. All of them. She sat behind my dad and called everything out the window, the whole way. A horse. A guy on a mower. A church with the sign spelled wrong. She did voices for the cows.” He had not thought of it in a long time. “You’d have hired her.”" },
    { t: 'p', text: "Piper’s face had gone soft and startled. “She was a *booth* kid.”" },
    { t: 'p', text: "“She was a booth kid.”" },
    { t: 'p', text: "“And then?”" },
    { t: 'p', text: "“And then she stopped. And a while after that there was a camera.”" },
    { t: 'p', text: "That was all of it he had to give. It was true, and it was small, and it ended where a wall was. She heard the wall. He watched her hear it. She looked at him for about as long as a yellow light." },
    { t: 'p', text: "“Okay,” Piper said. “You’ll tell me or you won’t. I like her either way.”" },
    { t: 'p', text: "It was the fourth one. The other three had been about a name, and each of them had cost her something he had been able to see. This one cost her nothing. She said it and reached for his plate." },
    { t: 'set', fx: { flag: { s6FourthOkay: true } } },
    { t: 'p', text: "She stacked the plates on the desk, and put the cards on top, still unplayed. She opened the laptop and hunted for something with one finger. A guitar came out of the little speakers, slow, with a lot of room in it, and a man singing up high over it." },
    { t: 'p', text: "“Black Keys,” she said. “It’s called ‘Everlasting Light.’ Don’t read into the title. I’m on day two of it. By Monday I’ll hate it.”" },
    { t: 'p', text: "He did not read into the title. She turned off the big light and left the lamp." },
    { t: 'p', text: "She came and stood between his knees and looked him over like a box that had come in the mail." },
    { t: 'p', text: "“Let’s see if they sent the right one,” Piper said." },
    { t: 'p', text: "She unpacked him. There was no other word for it. She took the jacket off his shoulders and checked the lining, for no reason, and hung it on the chair. She did the shirt from the bottom button, because the top one stuck. She pulled his undershirt over his head and smoothed his hair back down with the flat of her hand, as if it might have been damaged in shipping. She turned his right hand over and looked at the knuckles. She knelt and did his shoes. When she had his belt open and his jeans down and everything off him but the watch, she sat back on her heels and looked at all of it, with her head on one side." },
    { t: 'p', text: "“That’s what I ordered,” she said. “It’s even the right color.”" },
    { t: 'p', text: "He reached for the strap. It was past ten. He had not wound it, and he had not noticed that he had not." },
    { t: 'p', text: "“Leave Frank on,” Piper said. “He can stay up. It’s Friday.”" },
    { t: 'p', text: "She was still on her knees. She put her hands on his thighs and looked up at him, and the voice dropped a third." },
    { t: 'p', text: "“And Stroud’s going to take the low line here, folks, and she is in no kind of hurry. She’s been thinking about this since Wednesday. And you’d have to say the conditions are—”" },
    { t: 'p', text: "That was as far as it got. Her mouth was against the inside of his thigh by then, and the rest of the sentence went into his skin as breath and was not finished. She laughed once, through her nose, at having lost it. Then she took his cock in her hand and put her mouth on him." },
    { t: 'p', text: "She went slowly. She was a person who did things all at once, and tonight she took her time. She used her tongue, flat, and then her whole mouth, warm and close, and her hand at the base of him moving a little behind it. He got his fingers into the short white hair at the back of her head and did not push. He only held on. When he said her name she looked up, with him in her mouth and her eyes bright, and it nearly ended him there." },
    { t: 'p', text: "“Come up here,” he said." },
    { t: 'p', text: "“I’m working.”" },
    { t: 'p', text: "“Piper. Come up here.”" },
    { t: 'p', text: "She came up, pleased with herself, and he took the T-shirt off over her head and the shorts down, and laid her back under the flag. He knew what she liked. She had told him once, in this bed, on a Sunday, because he had asked. He put his hand flat and low on her belly, under the navel, and felt her breathe out against it. Then he went down and put his mouth on her, slower than was reasonable." },
    { t: 'p', text: "She tasted of salt and of herself. He kept his tongue soft and went the long way around, again and again. Her thighs came up on either side of his head. She got one heel onto his back. “Faster,” she said, after a while, and he did not go faster, because she had told him that she would be lying. “I hate you,” she said, quite warmly. “Oh, I hate you. Don’t stop.” He slid two fingers into her and kept his mouth where it was. She was very wet and very hot, and she moved on his hand in short pulls. He felt it build in her stomach under his palm. She came with her knees shut hard on his ears and one long sound through her teeth, and then lay there laughing at the ceiling without any breath." },
    { t: 'p', text: "“That’s one,” she said. “Put it on the card. Nobody move.”" },
    { t: 'p', text: "He stayed where he was, with his cheek on her thigh, until she had her breath. Then she rolled over and reached for the sill without looking. She got the lid off the red can and came back with a condom. She pushed him over onto his back and put it on him herself, with her tongue in the corner of her mouth." },
    { t: 'p', text: "She got astride him and took him in, slowly, all the way, and stopped there. Then she leaned forward over him and put both hands flat on the wall, one on either side of the flag." },
    { t: 'p', text: "He looked up. There was a crack in the plaster over the bed, shaped like Florida. He had been looking at it since September." },
    { t: 'p', text: "“Hey,” Piper said. “Down here. Look at me. Not the ceiling. The ceiling’s not doing anything.”" },
    { t: 'p', text: "He looked at her. She was right over him, braced on the wall, with the lamp on one side of her face. She had freckles all down her thin arms, and the chip in her tooth showed, because she was smiling. She began to move. She rode him in long slow strokes, pushing off the wall. He held her hips and met her. He could feel all of her, tight and slick, around him. The bad spring spoke up underneath them on every third one, and she started to laugh, and kept on, and that changed how it felt." },
    { t: 'p', text: "“Don’t make me laugh,” he said. “I’m serious.”" },
    { t: 'p', text: "“It’s the *bed.* Talk to the bed.”" },
    { t: 'p', text: "It went on a good while. Nobody was managing anything. That was what was different, though he did not think so in words. She was not watching to see what his face did, and he was not anywhere else. He slid his thumb down to where they were joined and worked her with it, and her mouth came open. She took one hand off the wall and held his jaw, to keep his eyes where she wanted them. She went faster. He drove up into her and felt her start to clench, and she said, “Now, come on, with me, *now,*” and he let go. He came hard, deep in her, with his eyes on hers. She came a breath behind him, shaking, pulling at him." },
    { t: 'p', text: "Then her arms gave out. She fell forward and put her face in his neck, and laughed there, helplessly, a warm buzz against his throat. He had his arms around her back. He was laughing too. He could not have said at what." },
    { t: 'set', fx: { setStat: { 'piper.nights': 20 }, flag: { s6Night20: true } } },
    { t: 'p', text: "After he had been down the hall and back she lay across him the wrong way, with her feet on the pillow, and propped her chin on her fist on his chest. She held the other fist under his breastbone like a microphone." },
    { t: 'p', text: "“I’m here in victory lane with Wes Kincaid’s sternum. Sternum, you led every lap. Take us through it.”" },
    { t: 'p', text: "“Sternum says the car was good all night.”" },
    { t: 'p', text: "“Sternum’s being modest. Any trouble out there?”" },
    { t: 'p', text: "“Got a little loose in the middle. There was a spring.”" },
    { t: 'p', text: "“There’s always a spring. Anybody you want to thank?”" },
    { t: 'p', text: "“The guys back at the shop.”" },
    { t: 'p', text: "She put her forehead down on him and shook. When she lifted it her face was plain and happy, and she had dropped the microphone." },
    { t: 'p', text: "“That’s the best one,” Piper said. “I’m calling it. That’s the best one we’ve had.”" },
    { t: 'choice', id: 's6e12c5_best', style: 'dialogue', prompt: "*“That’s the best one we’ve had.”*", options: [
      { tag: 'Agree', text: "“It is. I’m not arguing with the booth.”",
        fx: { flag: { s6Twenty: 'best' }, log: "Fri Nov 5, night 20. She called it the best one we've had. I said it was, and that I don't argue with the booth." },
        blocks: [
          { t: 'p', text: "“It is,” Wes said. “I’m not arguing with the booth.”" },
          { t: 'p', text: "“You can’t. There’s no appeal. There’s just a guy with a flag.” She turned around and got in under his arm, the right way up." }
        ] },
      { tag: 'Stay', text: "“I’m staying till Frank runs down.”",
        fx: { flag: { s6Twenty: 'stay' }, log: "Fri Nov 5, night 20. She called it the best one we've had. I told her I was staying, and I stayed." },
        blocks: [
          { t: 'p', text: "“I’m staying till Frank runs down,” Wes said." },
          { t: 'p', text: "“That’s a day and a half. You’ve got a tailgate.”" },
          { t: 'p', text: "“Till breakfast, then.”" },
          { t: 'p', text: "“Breakfast is a banana. I’m telling you now.” She turned around and got in under his arm, the right way up. “But yeah. Stay.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Pull the blanket over her shoulder.",
        fx: { flag: { s6Twenty: 'quiet' }, log: "Fri Nov 5, night 20. She called it the best one we've had. I didn't say anything. I pulled the blanket over her shoulder." },
        blocks: [
          { t: 'p', text: "He did not say anything. She had turned around and gotten in under his arm, the right way up, and he reached across her and brought the blanket over from the flag side and put it on her shoulder." },
          { t: 'p', text: "“Yeah,” Piper said. “That’s what I said.”" }
        ] }
    ] },
    { t: 'p', text: "The song had gone around again, and somewhere in the last hour had stopped. He took the Hamilton off then, late. He wound it lying down, twenty turns, and felt it take up. She watched him. She always did." },
    { t: 'choice', id: 's6e12m6_frank', style: 'action', prompt: "The watch goes on the sill, beside the red can. Somebody says good night to it.", options: [
      { tag: 'Say it', text: "“Night, Frank.”",
        fx: { flag: { s6e12Frank: 'night' }, log: "Fri Nov 5, night 20. I put the Hamilton on her sill and said good night to it myself." },
        blocks: [
          { t: 'p', text: "He reached over her and set it on the sill beside the red can, face up. “Night, Frank,” Wes said." },
          { t: 'p', text: "She lifted her head. “You said it. He *said* it. I’ve been carrying that whole bit by myself.”" }
        ] },
      { tag: 'Hers', text: "Hand it to her. It’s her line.",
        fx: { flag: { s6e12Frank: 'her' }, log: "Fri Nov 5, night 20. I handed her the Hamilton and let her say good night to it." },
        blocks: [
          { t: 'p', text: "He held it out by the strap. She took it and stretched, with the blanket coming off her, and set it on the sill beside the red can, face up." },
          { t: 'p', text: "“Night, Frank,” Piper said. “You were up late.”" }
        ] }
    ] },
    { t: 'p', text: "She turned off the lamp. She talked a while longer, into his shoulder, about a hat she was being made to wear tomorrow and what she thought of it. Then the words got farther apart. Then her hand opened on his chest." },
    { t: 'p', text: "He lay under it. It had been the best one, and he knew why. Nothing in it had been about anybody else. He had not been anywhere but in this room. And he had noticed that, which meant there was a part of him that kept track. He liked this girl this much. He liked her day, and her worst tape, and the way she had asked about his sister and let the answer be short. And tomorrow night he was going to walk into his own house hoping somebody else was standing in it. He knew that as a plain fact, like the time. He did not have an excuse for it and he did not make one up. On the sill the streetlight had found the red can, and the watch beside it, going around." },
    { t: 'card', kind: 'time', text: "Sat Nov 6 · 1:05 AM" },
    { t: 'p', text: "He was still there. She stirred, and found him still there, and was pleased about it without waking all the way." },
    { t: 'p', text: "“Tailgate’s going to be a zoo,” Piper said, mostly into the pillow. “Be boring.”" },
    { t: 'p', text: "“I’m going to be so boring.”" },
    { t: 'p', text: "“Good dog.”" },
    { t: 'p', text: "There was a short silence. Then she heard it, and her eyes came open in the dark." },
    { t: 'p', text: "“Sorry. That’s theirs. I’m not using theirs.” She patted his chest twice. “Good *Lambda.*”" },
    { t: 'p', text: "She was asleep again before he could tell her it was all right." }
  ],
  next: 'the_list'
});
