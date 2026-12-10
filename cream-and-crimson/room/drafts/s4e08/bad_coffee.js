// S4E08 bad_coffee — "Eight Splenda" — Dani (Group C). Mon Apr 12, 6:40–8:25 AM. Briscoe 4N-12 door (the Post-it); the loading dock;
// the creek path past the back wall of the Musical Arts Center; the bench. Seam in: east_stair ends ~6:31, Wes walking north with
// Friday's IDS in his back pocket, no sleep. Post-it in her capitals: *DOCK. 7:10. BRING NOTHING.* m4 s4e8m4_post (texted | went).
// The cup: eight Splenda, half almond milk (Jess's), cinnamon dumped on the lid. c4 s4e8c4_coffee (spit | swallow; "Well, hell.").
// Her line VERBATIM. Knows the HEADLINE only (the lot from her window; the desk by dinner: Kelsey ended it, about the Kappa Rho); NOT
// the Greek Row campaign; no verdict; "I'm still not sayin' the thing. It's Monday now and I'm still not." She asks how he is (quieter
// relies on it). "Did you lie to her?" "No." + Kelsey thinks so -> "Then that's still the one thing." He tells her the stairwell
// truthfully; "Nothin' ever happens with you two..." The walk: "the creek" (never the other word). Spine: he misses Kelsey (yellow
// dress at Fourwinds, loud when happy, the sweatshirt in thirds). Dani: Kelsey was good to the desk. The almost: "Look at me when I'm
// yellin' at you." c5 s4e8c5_almost (lean: anger +1 | wait: trust +1); "No. I'm not doin' this to me." on both. Takes his cup. "Shift's
// at four. Sign in like a person." NEVER: "I told you so"; the campaign; Kelsey having come to her; a kiss; finger-counting.
// Flags: badCoffee, daniAlmost, s4e8Coffee, s4e8Post. Stats: dani.anger +3 (clamped); c5 per option.
PART('bad_coffee', {
  title: "Eight Splenda",
  location: "Briscoe Quad · the loading dock; the creek behind the Musical Arts Center",
  time: 'Mon Apr 12, 2010 · 6:40 AM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "There was a Post-it on the door of 4N-12, at eye level, stuck square to the nameplate. Yellow. He saw it from the end of the hall and knew the handwriting before he could read it, the way you know a walk before you can see a face." },
    { t: 'p', text: "*DOCK. 7:10. BRING NOTHING.*" },
    { t: 'p', text: "Block capitals, square, pressed hard enough to dent the paper. No name. She had never once signed one. He stood in the hall in yesterday’s clothes with Friday’s *Daily Student* in his back pocket and his knees still holding the shape of a concrete step, and through the door he could hear Isaiah asleep, the long even breathing of a man who had gone to bed at a reasonable hour on purpose." },
    { t: 'p', text: "Six-forty. He had slept no minutes at all. He peeled the Post-it off the door, carefully, by the corner, and looked at it in his hand." },
    { t: 'choice', id: 's4e8m4_post', style: 'action', prompt: "*DOCK. 7:10. BRING NOTHING.*", options: [
      { tag: 'Text', text: "Text her back: *coming.*",
        fx: { flag: { s4e8Post: 'texted' }, log: "Mon Apr 12, 6:41 AM. Dani left a Post-it on my door. I texted her I was coming." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'wes', text: "coming.", time: 'Mon 6:41 AM' }
          ] },
          { t: 'p', text: "Nothing came back. Nothing was going to. Her phone was prepaid, and she spent it like gasoline, and a word from him that did not need answering was a word she would read and put away." }
        ] },
      { tag: 'Just go', text: "Put it in his pocket and go down.",
        fx: { flag: { s4e8Post: 'went' }, log: "Mon Apr 12, 6:41 AM. Dani left a Post-it on my door. I didn't answer it. I went down." },
        blocks: [
          { t: 'p', text: "He folded it once, sticky side in, and put it in his pocket with the newspaper. She had not asked a question. There was nothing on it to answer. There was a time and a place, and in his experience of her that was the whole of the conversation until you got there." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Briscoe · the loading dock · 7:10 AM" },
    { t: 'p', text: "The sun came up over the recycling cage as he came round the dumpsters. It was the first sun of the day and it came in flat and orange along the asphalt and lit up the yellow stripe on the edge of the dock, and the steel door with *BACK DOOR IS A FIRE DOR* on it in Trevor’s marker, and Dani." },
    { t: 'p', text: "She was sitting on the lip with her legs over the edge, in the desk polo and khakis, which at ten past seven in the morning meant nothing except that they had been clean. Hair up tight. One gold hoop. Two cups beside her on the concrete, tall paper ones from the gas station on Tenth, with the gas station’s name on them in a green that had never been near a leaf. She watched him come up the ramp the whole way and did not wave." },
    { t: 'if', cond: "f.s4e8Post === 'texted'", then: [
      { t: 'p', text: "“You texted me,” she said. “That’s ten cents of mine, Carmel. I want it noted I read it anyway.”" }
    ] },
    { t: 'p', text: "She picked up one of the cups and held it out to him without getting up. There was something brown piled on top of the plastic lid, around the little drinking hole, in a heap, like somebody had tipped a spice jar over it and walked away." },
    { t: 'p', text: "He took it. He sat down beside her on the lip, a foot away, his legs over the yellow stripe next to hers. The cup was warm. He was so tired that the warmth went straight up his arm and he nearly shut his eyes." },
    { t: 'p', text: "“Drink,” Dani said." },
    { t: 'p', text: "He drank. The brown heap on the lid went in first, all at once, a dry slide of cinnamon straight to the back of his throat, and then behind it came the coffee, and the coffee was sweet the way a chemical is sweet, a high thin scream of sweet with something pale and nutty under it that was not milk, and under that, somewhere very far down, like a man shouting from the bottom of a well, coffee." },
    { t: 'choice', id: 's4e8c4_coffee', style: 'action', prompt: "*The cinnamon is in his throat. The rest is in his mouth.*", options: [
      { tag: 'Spit', text: "Spit it off the dock.",
        fx: { flag: { s4e8Coffee: 'spit' }, log: "Mon Apr 12, 7:11 AM. Dani brought me a coffee. I spat it off the dock." },
        blocks: [
          { t: 'p', text: "He leaned out and spat it over the edge of the dock in a long brown arc onto the asphalt, and coughed, and a puff of cinnamon came out of him like smoke from a cartoon, and he coughed again." },
          { t: 'p', text: "Dani laughed. Once, out loud, short, with her whole chest, and it was half mean and half not, and she did not try to choose between them. She looked down at the stain on the asphalt like a woman looking at a lawn she has just mown." },
          { t: 'p', text: "“There it is,” she said. “I been waitin’ on that since six.”" }
        ] },
      { tag: 'Swallow', text: "Swallow it.",
        fx: { flag: { s4e8Coffee: 'swallow' }, log: "Mon Apr 12, 7:11 AM. Dani brought me a coffee. I swallowed it." },
        blocks: [
          { t: 'p', text: "He swallowed it. It took two tries. His eyes watered and he held them open and did it anyway, and the cinnamon went down like gravel, and he set the cup on the concrete beside him and breathed through his nose." },
          { t: 'p', text: "She watched his throat do it. All of it. Her face went from waiting to pleased to something else, in about a second each." },
          { t: 'p', text: "“Well, hell,” Dani said. She looked at him a little sideways, the way you look at a dog that has eaten a sock and seems fine. “I didn’t plan for that. Who *are* you.”" }
        ] }
    ] },
    { t: 'p', text: "“Eight Splenda,” she said. “Half Jess’s almond milk, which she buys for her skin, and her skin can come up here and take it up with me. Cinnamon on the lid so it gets you on the way in.” She picked up her own cup. It had nothing on the lid. She drank from it and it was black; he could smell it from where he sat, plain and burnt and gas-station honest, and she held it on the far side of her body, away from him." },
    { t: 'p', text: "“You still deserve it,” Dani said, “even more for doin’ it again, but I’m here anyway. If there’s a third go-round, I’m dumpin’ the coffee onto you.”" },
    { t: 'p', text: "The sun had cleared the cage now and was on both of them. He sat there and took it, all three parts. It was the same shape as March. She had built it on purpose to be the same shape, and then put one thing in it that had not been there in March, and the thing was *again,* and he felt it go in." },
    { t: 'set', fx: { flag: { badCoffee: true } } },
    { t: 'if', cond: "(s['dani.anger'] || 0) <= 22", then: [ { t: 'set', fx: { stat: { 'dani.anger': 3 } } } ] },
    { t: 'p', text: "“How’d you hear,” he said. His voice came out of him like something dragged over a road. He had not used it since the stair." },
    { t: 'p', text: "“I was up Sunday.” She did not look at him. “I’m on the fifth floor, Carmel. I got a window. I seen a tan car, and a girl walkin’ fast, and a boy in his socks.” She drank. “And then by dinner the whole desk had it. Some Tau come through for a guest and told Kristen, and Kristen told me with her hand on my arm like somebody died. That she ended it. That it was about the Kappa Rho.” She shrugged one shoulder. “That’s what I got. That’s all I got. I ain’t been out on the street. I been on a desk and in a library.”" },
    { t: 'p', text: "He waited for the rest of it. He knew the rest of it. He had known it since February, since a racquetball court at five in the morning, and he had heard her not say it on a Sunday in March at the mouth of a culvert, and he sat on the dock with his shoulders up, ready." },
    { t: 'p', text: "She saw him get ready. She almost smiled." },
    { t: 'p', text: "“I’m still not sayin’ the thing,” Dani said. “I said not on a Sunday. It’s Monday now and I’m still not.”" },
    { t: 'p', text: "“Why not.”" },
    { t: 'p', text: "“’Cause it’d be true and it wouldn’t do nothin’.” She turned the black coffee round in her hand. “I don’t say things just ’cause they’re true. I ain’t a newspaper.” Then, before he could look at that: “How are you.”" },
    { t: 'p', text: "Nobody had asked him that. People had looked at him for two days in the shape of the question. Isaiah had handed him things. A porch had told him what he was. Nobody had put it in words with a question mark and then shut up and waited, and she was waiting, with her cup held up under her chin." },
    { t: 'p', text: "“I don’t know yet,” he said. “I think bad. I think I haven’t got there yet.”" },
    { t: 'p', text: "“Okay.” She nodded slowly, as if he had told her the time. “That’s a real answer. I’ll take a real one.” Then she looked at him straight on." },
    { t: 'p', text: "“Did you lie to her?”" },
    { t: 'p', text: "“No.” He said it and then made himself say the rest. “She thinks I did. She thinks something I told her was a lie. I don’t think it was. I don’t know how to make it not be one now.”" },
    { t: 'p', text: "Dani considered that for a while, looking at the dumpsters. She did not ask what the something was. She never asked for the part he hadn’t offered; it was one of the first things he had learned about her, on this dock, in August." },
    { t: 'p', text: "“Then that’s still the one thing,” she said. She heard herself say it. He watched her hear it, and decide to let it stand, and put the *still* on it like a date on a slip. “I said that before. I know I did. I’m sayin’ it again on purpose.”" },
    { t: 'p', text: "“Your Post-it went up at five-thirty,” she said. “You weren’t in. I could hear Booker breathin’ through the door. I could not hear you.” A pause. “Where were you all night, Carmel.”" },
    { t: 'p', text: "He could have said out. He could have said walking. He was too tired to build anything, and it was her, and she had asked it straight." },
    { t: 'p', text: "“Read,” he said. “A stairwell. With Caroline. Till six-thirty.” And because her face did not move, because she was waiting to see if he would add it: “Nothing happened. We sat on a step. That’s all it was.”" },
    { t: 'p', text: "Dani looked at him for a long time. It was not the package-check look. It was a look he did not have a name for, and it went over his face like a hand going over a table in the dark for a light switch, and found it, and did not turn it on." },
    { t: 'p', text: "“Nothin’ ever happens with you two,” she said. “Y’all didn’t do a thing and it still knocked a girl clean over.”" },
    { t: 'p', text: "There was no heat in it. It was not an accusation. She said it the way she read a line out of the binder. A finding. She drank her coffee and let it lie there between them on the concrete next to the cup he had not finished." },
    { t: 'p', text: "Then she put her free hand flat on the dock and pushed off and dropped the four feet to the asphalt, both feet, and started walking." },
    { t: 'card', kind: 'location', text: "The creek · behind the Musical Arts Center · 7:40 AM" },
    { t: 'p', text: "She took them the long way. South through the quiet campus, past buildings opening their doors one at a time, a girl in pajama pants carrying a laundry basket across a lawn with her face set like a person crossing a border. Down the slope to the creek, and along it, where the water went in its cut-stone channel, low and clear today after a dry week, quiet over the rocks." },
    { t: 'p', text: "He carried his cup because she had handed it to him. She saw him carry it and said nothing." },
    { t: 'p', text: "The path went along behind the Musical Arts Center, along its back, a long blank wall of pale stone the size of a dam. Somebody inside was practicing the same eight bars of something on a cello, over and over, getting them wrong in the same place and going back. There was a bench there, set back from the water, and she sat on one end of it and he sat on the other, and the cello stopped and started again." },
    { t: 'p', text: "He did not decide to say it. It came out of him while he was looking at the water." },
    { t: 'p', text: "“I miss her.”" },
    { t: 'p', text: "Dani did not say anything. She did not even turn her head. She let him have the bench and the creek and the cello and the space after it, and when he did not go on, she waited, and so he went on." },
    { t: 'p', text: "“She wore yellow on Friday. At Fourwinds. It was this yellow dress, it had—” He moved his hand at his own shoulder and gave up on it. “She’s so *loud* when she’s happy. You know? You’d hear her from the parking lot. You’d be in the parking lot and know she was in there having a good time. I liked that I could always tell.” He looked at the cup in his hands. “She left my sweatshirt on Isaiah’s bed. She folded it. In thirds. Like a store. She was so mad at me she could hardly see and she still folded it like that, and I keep—” He stopped. “I keep thinking about her doing that. Standing there doing that.”" },
    { t: 'p', text: "The cello got past the hard place, for once, and went on four more bars, and stopped as if surprised at itself." },
    { t: 'p', text: "“She was good to the desk,” Dani said, after a while. “I’ll tell you that. Every time. Signed in every time, her whole name, nice handwriting, little circle over the i like a sixth grader. Never once tried to walk past me. Always said my name. *Hi, Dani.*” She did Kelsey’s voice for two words, not as a joke; she did it exactly, bright and up at the end, and then put it down again. “People don’t say my name at that desk. They say *hey* and they look at the elevator. She said it every time like it was a nice thing to say.”" },
    { t: 'p', text: "She did not say he had blown it. She did not say anything about what he had done or not done with the nice girl who said her name. She drank the last of her coffee and held the empty cup on her knee." },
    { t: 'p', text: "He ran out. That was what it was. He ran out of things to say about Kelsey, and the last of it went out of him, and he sat with his elbows on his knees and looked at the creek going over the stones and could not, for a second, make himself look at anything else. His eyes were hot. He did not know what his face was doing. He knew it was doing something." },
    { t: 'p', text: "Dani put her cup down on the bench." },
    { t: 'p', text: "Then she reached over and took his jaw in her hand. Her whole hand, fingers along the bone under his ear, her thumb up under his cheekbone, and she turned his face away from the water toward her, not gently, the way you would turn a lamp." },
    { t: 'p', text: "“Look at me when I’m yellin’ at you,” she said." },
    { t: 'p', text: "She was not yelling. Her voice was low and rough, and her face was a foot from his, and her eyes were going over him, his eyes and then his mouth and then his eyes, fast, like she was reading something she had read before and checking whether it had changed. Her thumb was warm under his cheekbone. It did not move. Her hand did not let go." },
    { t: 'p', text: "It was a second too long. Both of them knew it was. He could feel it go past the place where it was her turning his head and into the place where it was something else, and he could see her feel it, and neither of them did anything about it for another second, and that one was worse." },
    { t: 'choice', id: 's4e8c5_almost', style: 'action', prompt: "*Her hand on his jaw. A second too long.*", options: [
      { tag: 'Lean', text: "Lean in.",
        fx: { flag: { daniAlmost: 'leaned' }, log: "Mon Apr 12, behind the MAC. I leaned toward Dani. She stopped it." },
        blocks: [
          { t: 'p', text: "He moved. An inch. Not even. His weight went toward her the width of a finger before he had decided anything, the way a body goes toward a fire in a cold room." },
          { t: 'p', text: "Her other hand came up flat against his chest and held him there. Not a shove. She just put it there, palm open over his breastbone, like a hand on a door that somebody on the other side is pushing, and she held it, and he felt her arm hold." },
          { t: 'p', text: "“No,” Dani said. “I’m not doin’ this to me.”" },
          { t: 'p', text: "She took both hands back. She put them in her lap, one on top of the other, and looked at them, and he saw that the top one was not quite steady and that she had put it on top so the bottom one would hold it down." },
          { t: 'if', cond: "(s['dani.anger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'dani.anger': 1 } } } ] }
        ] },
      { tag: 'Wait', text: "Hold still.",
        fx: { flag: { daniAlmost: 'waited' }, log: "Mon Apr 12, behind the MAC. Dani had her hand on my face. I held still. She let go." },
        blocks: [
          { t: 'p', text: "He held still. He did not lean and he did not pull away. He let her hand be where it was and he let his face be where she had put it, and he waited, and it cost him something, and he did not know what she would do." },
          { t: 'p', text: "She looked at his mouth. She looked at it for a long time, for a girl who did not look at things for long. Then she let go of his face herself, slowly, her thumb last, and took her hand back and held it in her other hand in her lap." },
          { t: 'p', text: "“No,” Dani said. “I’m not doin’ this to me.”" },
          { t: 'p', text: "She breathed out through her nose. Then, to the creek, not to him: “And thank you for makin’ me be the one.”" },
          { t: 'p', text: "He did not know if it was thanks or the other thing. He thought, from her voice, that it was both, and that she had wanted it to be one and had not been able to get it there." },
          { t: 'if', cond: "(s['dani.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "The cello had stopped. The creek went on. Somewhere up behind the wall a door banged and a voice called something about a key." },
    { t: 'p', text: "Dani stood up. She dusted her hands on the front of her khakis, twice, though there was nothing on them, and picked up her empty cup, and then she reached down and took his cup out of his hands too. It was still half full. He had been holding it the whole way from the dock and had drunk none of it since the first swallow." },
    { t: 'p', text: "“You were gonna finish that,” she said. “Outta manners. I know you. You’d have drunk the whole thing on the walk back so I wouldn’t feel bad.” She held both cups against her chest. “I don’t feel bad. It was a punishment coffee. Go to bed, Carmel. Go sleep. You look like a dog somebody left out.”" },
    { t: 'p', text: "She went up the path. He sat on the bench and watched her go, small and straight in her desk polo, with a cup in each hand, not looking back. At ten yards she stopped and turned round." },
    { t: 'p', text: "“Shift’s at four,” Dani said. “Sign in like a person.”" },
    { t: 'p', text: "Then she was round the end of the long stone wall and gone. Behind it, the cello started the eight bars again, from the top, and got them wrong in the same place." }
  ],
  next: 'forest_steps'
});
