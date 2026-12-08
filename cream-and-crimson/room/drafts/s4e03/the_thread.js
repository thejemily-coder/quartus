// S4E03 the_thread — "Can I Have a Night" — TIER-1 (Group B; Kelsey [ext], then Wes). Fri Mar 26, 2:14 - 5:55 PM. Ledger +2.
// The post (CollegeACB, text only; photos as Photobucket links) at 2:14 PM, verbatim, then the comments. Comment 3 differs by
// kilroysDance (DANCE true: "she was dancing on him..."; SIT false: "she was all over him... and then he walked her home..."); both by
// that flag, each written plainly on its own road. Comments 6-14 carry the bible's verbatim lines (the remaining slots are filler that
// invents nothing). This verbatim text is the master for dusk_porch (A) and tag_drawer (D). The 7:58 PM "porch" comment is A's.
// KELSEY HALF [ext]: Teter, her loft, after a 1:00; Bree at the bakery. 2:51 Jordyn (A-D-Tau pledge, surname unset) forwards the link
// on Kelsey's Razr. The camera stays outside her. Bree's PCB 2K10 album sits above the shared link in her Facebook feed (the contrast).
// She calls no one. Laptop shut, opened, shut. 3:26 she texts Wes exactly: *Can I have a night to myself tonight?* (capitalized, a
// question mark, nothing else; the page does not remark on it). She goes to the bathroom and does NOT thank the door; the camera holds
// on the door. s4e3KelseyRead true; kelsey.ledger +2 (fixed; each +1 guarded at 25).
// WES HALF (POV Wes): 4:05, back from a 3:00 that ran to 3:50, phone silent in his bag since one. Teo at 4N-12's door first: "Kincaid.
// You need to see something." s4e3m11_laptop (boardThreadSeen all|three|closed; s4e3M11 same). The only interior touch: *This week
// settled it.* (once). THEN her text (user order). s4e3c13_night (s4e3Night here|onething|teo): all give her the night; HERE no reply
// (that is the reply); ONE THING *tomorrow.*; TEO *Tomorrow, Wes.* He does not go to Teter, call or text again. Teo, closing the
// laptop: "The house'll shut up about it. I'll make 'em." teo.bond +1 (fixed; guarded 25). 5:50 the Briscoe desk: Dani has seen it;
// one nod from her on every road, nothing else. s4e3m8_dani (s4e3M8 nod|hey|away). -> dusk_porch.
PART('the_thread', {
  title: "Can I Have a Night",
  location: "Teter Quad · Kelsey’s room; then Briscoe",
  time: 'Fri Mar 26, 2010 · 2:14 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "collegeacb.com · Indiana University · Greek Life · 2:14 PM" },
    { t: 'p', text: "A plain page, gray and white, the kind that looks like nothing and is read by everyone. At the top of a new thread, under *anonymous* and a time, one line of text and a link." },
    { t: 'p', text: "*anyone else notice a K-Rho (sorry, SISTER) walking across campus at 7am in LAMBDA letters?? his gf is a Tau lol*" },
    { t: 'p', text: "*[s1105.photobucket.com/albums/…/IMG_0412.jpg]*" },
    { t: 'card', kind: 'location', text: "Teter Quad · Kelsey’s room · 2:51 PM" },
    { t: 'p', text: "Kelsey was up in her loft with her laptop on her knees and her shoes still on; she had come in from her one o’clock ten minutes before and climbed straight up. Bree was at the bakery till five. The room was gray, the sky low and wet over the quad." },
    { t: 'p', text: "Her Razr buzzed on the quilt." },
    { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'Jordyn', items: [
      { from: 'jordyn', text: "kels i'm so sorry but did u see this", time: 'Fri 2:51 PM' },
      { from: 'jordyn', text: "http://www.collegeacb.com/sp/1/…", time: 'Fri 2:51 PM' }
    ] },
    { t: 'p', text: "She looked at it. She flipped the phone shut and opened it and looked again. Then she typed the address into the laptop with one finger, letter by letter, checking it against the little screen." },
    { t: 'p', text: "The page came up gray and white." },
    { t: 'p', text: "She read the first line. She clicked the link under it and a photograph opened in a new window, in strips from the top down: Jordan Avenue in gray early light, a wet sidewalk, the streetlights still on, and a girl walking away from the camera with her hair up and a bag on her shoulder, in a gray sweatshirt too big for her with the sleeves pushed up, and across the back of the sweatshirt, in letters you could read from across a street, *LAMBDA NU.*" },
    { t: 'p', text: "Kelsey looked at it for a long time. She did not touch the trackpad. Then she closed the window, and the thread was under it, and it had comments." },
    { t: 'p', text: "**1** · anonymous · 2:16 PM — *lmaooo*" },
    { t: 'p', text: "**2** · anonymous · 2:19 PM — *wait which lambda*" },
    { t: 'if', cond: "f.kilroysDance === true", then: [
      { t: 'p', text: "**3** · anonymous · 2:24 PM — *she was dancing on him at kilroys at like 1, i was there*" },
      { t: 'p', text: "*[s1105.photobucket.com/albums/…/DSC00217.jpg]*" },
      { t: 'p', text: "She opened that one too. It came down in strips. It was dark and the flash had caught everything wrong, red eyes in the background, a blur of a booth, a bar light smeared into a comet; and in the middle of it two people, close, laughing, his hands at a waist and hers on his shoulders, a camel coat, both their mouths wide open on the same word. It was so blurred you could not have sworn to either face. She did not have to swear to either face." }
    ], else: [
      { t: 'p', text: "**3** · anonymous · 2:24 PM — *she was all over him at kilroys at like 1 and then he walked her home, i was there*" },
      { t: 'p', text: "*[s1105.photobucket.com/albums/…/DSC00217.jpg]*" },
      { t: 'p', text: "She opened that one too. It came down in strips. It was dark and the flash had caught everything wrong, red eyes in the background, a bar light smeared into a comet; and at the bar rail in the middle of it two people side by side, close, laughing, his hand flat on the rail and hers in the air, a camel coat, both their mouths wide open on the same word. It was so blurred you could not have sworn to either face. She did not have to swear to either face." }
    ] },
    { t: 'p', text: "**4** · anonymous · 2:27 PM — *^ ask the taus lol*" },
    { t: 'p', text: "**5** · anonymous · 2:30 PM — *the gf is SO nice though. this is so mean*" },
    { t: 'p', text: "**6** · anonymous · 2:33 PM — *they’re always together*" },
    { t: 'p', text: "**7** · anonymous · 2:35 PM — *literally every day. lunch, dinner at his house, wells at night, i’m not even trying to see them*" },
    { t: 'p', text: "**8** · anonymous · 2:36 PM — *^ this*" },
    { t: 'p', text: "**9** · anonymous · 2:38 PM — *she has a CHAIR on their porch*" },
    { t: 'p', text: "**10** · anonymous · 2:39 PM — *a CHAIR*" },
    { t: 'p', text: "**11** · anonymous · 2:41 PM — *the brothers call her the Desk lmao*" },
    { t: 'p', text: "**12** · anonymous · 2:43 PM — *the Desk??*" },
    { t: 'p', text: "**13** · anonymous · 2:46 PM — *commons, tue and thu, 12:15, set your watch*" },
    { t: 'p', text: "**14** · anonymous · 2:49 PM — *someone tell the tau*" },
    { t: 'p', text: "Nobody on the board had had to make anything up. Every line was a place, a day, an hour, and every one was true." },
    { t: 'p', text: "She went to Facebook, fast, as if to get away from the gray page. At the top of her News Feed was Bree’s album: *PCB 2K10,* eighty-three photos, the cover the whole house on the condo stairs in the sun, Kelsey in the middle laughing so hard her eyes were shut. Three posts down, a girl from her ed psych section had shared a link with one word over it: *yikes.* It was the same link." },
    { t: 'p', text: "She shut the laptop." },
    { t: 'p', text: "She sat with her hands flat on the lid. Outside on the quad somebody was shouting a name, cheerfully, over and over, and getting no answer." },
    { t: 'p', text: "She opened the laptop again. The gray page was still there. She looked at it without scrolling, shut it, and pushed it down the quilt with both hands to the foot of the bed." },
    { t: 'p', text: "She did not call Lindsay. She did not call Bree, or Jordyn back, or her mother, or him. She sat with the Razr open in her lap, the screen lighting and dimming and going dark, and she pressed a key to light it again, and did that for a long time." },
    { t: 'card', kind: 'time', text: "3:26 PM" },
    { t: 'p', text: "She typed something with her thumb. She looked at it. She deleted it, all of it, one letter at a time, holding the key down. She typed again, slower." },
    { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'Wes', items: [
      { from: 'kelsey', text: "Can I have a night to myself tonight?", time: 'Fri 3:26 PM' }
    ] },
    { t: 'p', text: "She sent it, and shut the phone, and put it face down on the quilt." },
    { t: 'p', text: "Then she climbed down the ladder and stood on the rug a moment in her shoes. She went out into the hall toward the bathroom, and the door swung to behind her on its closer, slowly, and shut with a small flat click." },
    { t: 'p', text: "She had not said anything to it." },
    { t: 'p', text: "The door stood shut in the gray room, with nobody on either side of it, for a long time." },
    { t: 'set', fx: { flag: { s4e3KelseyRead: true } } },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
    { t: 'card', kind: 'location', text: "Briscoe · 4N-12 · 4:05 PM" },
    { t: 'p', text: "His three o’clock had run to ten to four, and he came up the north stairs with the rain just starting on the landing windows and his phone in the bottom of his bag, where it had been since one, on silent, under a calculator." },
    { t: 'p', text: "Teo was at the door of 4N-12." },
    { t: 'p', text: "He was not knocking. He was standing in the hall with his laptop open on his forearm like a waiter’s tray, with the look of someone who had been there for some time. When he saw Wes come off the stairs he did not say hello." },
    { t: 'p', text: "“Kincaid,” Teo said. “You need to see something.”" },
    { t: 'p', text: "Wes had his key out. He did not use it. Teo turned the laptop round on his arm so the screen faced him. Gray and white. A line of text. A link." },
    { t: 'choice', id: 's4e3m11_laptop', style: 'action', prompt: "*Teo is holding it out.*", options: [
      { tag: 'All', text: "Read all of it.",
        fx: { flag: { boardThreadSeen: 'all', s4e3M11: 'all' }, log: "Fri Mar 26. Teo showed me the thread. I read all of it." },
        blocks: [
          { t: 'p', text: "He took the laptop off Teo’s arm and read all of it, standing in the hall with his coat on." },
          { t: 'p', text: "The post. The photograph, coming down in strips: Jordan Avenue at seven in the morning, gray, and his sweatshirt walking away from him on somebody else. The second link. The comments, one after another, down the gray page, and more under the fourteenth that had come in since. *The brothers call her the Desk lmao.* He read *the Desk* and stopped on it. That had not come from a sidewalk. That had come from inside the house." },
          { t: 'p', text: "He read to the bottom. Then he gave the laptop back to Teo, carefully, with both hands, the way you hand back something that belongs to somebody else and might break." },
          { t: 'p', text: "“Jordyn sent it to half the house,” Teo said, flat, the way he read out a total at the end of a meeting. “Shayna told me. So she’s seen it.”" }
        ] },
      { tag: 'Stop', text: "Stop at comment three.",
        fx: { flag: { boardThreadSeen: 'three', s4e3M11: 'three' }, log: "Fri Mar 26. Teo showed me the thread. I stopped at the third comment." },
        blocks: [
          { t: 'p', text: "He read the post. He opened the photograph and it came down in strips: Jordan Avenue at seven in the morning, gray, and his sweatshirt walking away from him on somebody else. He read the first comment and the second." },
          { t: 'p', text: "He read the third, and opened its link, and looked at the two people laughing in the blur, and he stopped there. He did not scroll. There was a great deal more under it; he could see the scroll bar, how small it had got. He took his hand off the trackpad and stood there with it at his side." },
          { t: 'p', text: "Teo watched him not scroll and did not tell him to." },
          { t: 'p', text: "“Jordyn sent it to half the house,” Teo said, flat, the way he read out a total at the end of a meeting. “Shayna told me. So she’s seen it.”" }
        ] },
      { tag: 'Close', text: "Close the laptop.",
        fx: { flag: { boardThreadSeen: 'closed', s4e3M11: 'closed' }, log: "Fri Mar 26. Teo showed me the thread. I closed the laptop." },
        blocks: [
          { t: 'p', text: "He read the first line. Then he reached out and shut the laptop on Teo’s arm, gently, with two fingers, the way you close a door on a room where somebody is sleeping." },
          { t: 'p', text: "Teo let him. He stood holding the shut laptop like a tray with nothing on it." },
          { t: 'p', text: "“It’s the porch,” Teo said. “And lunch. All of it.” He looked at the laptop, not at Wes. “You should read it.”" },
          { t: 'p', text: "“Before she does,” Wes said." },
          { t: 'p', text: "“She has, man.” Teo said it flat, the way he read out a total at the end of a meeting. “Jordyn sent it to half the house. Shayna told me.”" }
        ] }
    ] },
    { t: 'p', text: "*This week settled it.*" },
    { t: 'p', text: "Wes put his key in the door and opened it and went in, and Teo did not follow him in, and he put his bag down on the desk and got the phone out of the bottom of it, from under the calculator. The screen lit. There were four texts. He opened hers." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "Can I have a night to myself tonight?", time: 'Fri 3:26 PM' }
    ] },
    { t: 'p', text: "Received 3:26. It was 4:09. He stood at the desk in his wet coat with the phone in his hand and read it again, all eight words of it." },
    { t: 'p', text: "Through the window the rain had decided. It came down steady on the lot, gray on gray, and the lights were coming on early across the courtyard, one by one." },
    { t: 'choice', id: 's4e3c13_night', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Fri 4:11 PM', prompt: "*Can I have a night to myself tonight?*", options: [
      { tag: 'Here', text: "“Of course. I’m here when you want me.”", sms: "Of course. I'm here when you want me.",
        fx: { flag: { s4e3Night: 'here' }, log: "Fri Mar 26. Kelsey asked for a night to herself. I said of course, and that I'm here when she wants me." },
        blocks: [
          { t: 'p', text: "He sent it and stood holding the phone." },
          { t: 'p', text: "Nothing came back. The screen went dark in his hand and he lit it, and it went dark again. After a while he understood that that was the answer, and that she had given it to him on purpose: a night was a night, and you did not start it by texting." }
        ] },
      { tag: 'One thing', text: "“Of course. Can I say one thing first?”", sms: "Of course. Can I say one thing first?",
        fx: { flag: { s4e3Night: 'onething' }, log: "Fri Mar 26. Kelsey asked for a night to herself. I said of course, and asked to say one thing first." },
        blocks: [
          { t: 'p', text: "He sent it and stood holding the phone. It was four minutes. He knew it was four minutes because he looked at the top of the screen at the start of them and at the end." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "tomorrow.", time: 'Fri 4:15 PM' }
          ] },
          { t: 'p', text: "Lower case. A period. No exclamation point; there was never a text from her without one, not since January, not one. He looked at the period for a long time, the small hard dot of it. Then he put the phone down on the desk, face up, and did not pick it up again." }
        ] },
      { tag: 'Teo', text: "“Is this about what Teo showed me?”", sms: "Is this about what Teo showed me?",
        fx: { flag: { s4e3Night: 'teo' }, log: "Fri Mar 26. Kelsey asked for a night to herself. I asked if it was about what Teo showed me." },
        blocks: [
          { t: 'p', text: "He sent it and stood holding the phone. It was four minutes. He knew it was four minutes because he looked at the top of the screen at the start of them and at the end." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "Tomorrow, Wes.", time: 'Fri 4:15 PM' }
          ] },
          { t: 'p', text: "*Wes.* She said it in bed, and she said it when she meant a thing all the way down, and she had never once typed it. He looked at the four letters of it on the little screen for a long time. Then he put the phone down on the desk, face up, and did not pick it up again." }
        ] }
    ] },
    { t: 'p', text: "He gave her the night." },
    { t: 'p', text: "He did not go to Teter. He did not call. He did not type anything else, though twice he had the phone in his hand with the keyboard up and the cursor going in the empty box, and twice he put it down. He sat at his desk with his practice exam under his elbow, and did not read it." },
    { t: 'p', text: "Teo was still in the hall. Wes saw him when he looked up: in the doorway, which had not quite shut, with the closed laptop held flat against his chest in both arms, like a schoolbook." },
    { t: 'p', text: "“The house’ll shut up about it,” Teo said. “I’ll make ’em.”" },
    { t: 'p', text: "He did not wait to be thanked. He nodded once, to himself, the way he nodded at a column that added up, and went off down the hall." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'card', kind: 'location', text: "The Briscoe front desk · 5:50 PM" },
    { t: 'p', text: "At ten to six he went down to go to the house, because it was Friday and he had nowhere else to put himself." },
    { t: 'p', text: "Dani was on the desk." },
    { t: 'p', text: "She was on the tall stool with the guest binder open and the red pen in her hand, and she looked up when the stair door banged, the way she looked up at every bang, and saw who it was." },
    { t: 'p', text: "Her face did it for one second. That was all: one second, across the lobby, a flat level look with everything in it, there and gone, and then her face was the desk again. She had seen it." },
    { t: 'choice', id: 's4e3m8_dani', style: 'action', prompt: "*Dani, at the desk.*", options: [
      { tag: 'Nod', text: "Nod back.",
        fx: { flag: { s4e3M8: 'nod' }, log: "Fri Mar 26. Dani was on the desk. She'd seen it. We nodded." },
        blocks: [
          { t: 'p', text: "He nodded to her across the lobby." },
          { t: 'p', text: "Dani nodded back. Once. Then she looked down at the binder and wrote something in it in red, and did not look up again." }
        ] },
      { tag: 'Hey', text: "“Hey.”",
        fx: { flag: { s4e3M8: 'hey' }, log: "Fri Mar 26. Dani was on the desk. She'd seen it. I said hey." },
        blocks: [
          { t: 'p', text: "“Hey,” he said, going past." },
          { t: 'p', text: "Dani did not say *hey* back. Her mouth did something that was not quite a smile and was not a no. She nodded. Once. Then she looked down at the binder and wrote something in it in red, and did not look up again." }
        ] },
      { tag: 'Look away', text: "Look away.",
        fx: { flag: { s4e3M8: 'away' }, log: "Fri Mar 26. Dani was on the desk. She'd seen it. I looked away." },
        blocks: [
          { t: 'p', text: "He looked away, at the mailboxes, at the floor, at the rain on the glass doors, and crossed the lobby with his eyes on the doors." },
          { t: 'p', text: "When he had his hand on the bar he looked back anyway. Dani was looking at him. She nodded. Once. Then she looked down at the binder and wrote something in it in red, and did not look up again." }
        ] }
    ] },
    { t: 'p', text: "He pushed out through the glass doors into the rain and put his hood up and walked south toward Jordan Avenue and the house, with his phone in his pocket, face in, against his leg, where he would feel it if it went." },
    { t: 'p', text: "It didn’t." }
  ],
  next: 'dusk_porch'
});
