// S5E07 corrections — "Corrections." — TIER-1 (Wes/Caroline). Thu Aug 12, 2010. sc 2 of 26.
// (1) EXTERIOR, camera only, ~150 words: an AT&T store in Lake Forest at noon (11 AM CDT is not stated; "noon" is hers). The Torch, $199 (V),
//     the keyboard is the reason Reid is given; the Bold goes into her bag, not the trade-in tray. No interior.
// (2) Carmel, the Kincaid driveway, 9:50 PM EDT. Her first text from the Torch: *Corrections.* then *It does the dash now.*
// c1 s5e07c1_corrections (print | thumbs | ring) -> s5e7Torch; sets s5CaroTorch. CALL #131 (number not printed). calls.count +1 -> 131.
// The real reason, by demonstration only: "I write a great deal of it to one number." NEVER "for you". Her June reasons (S5E04: the window
//   onto one person) were told ONCE and filed; she refers to the file, knowingly, and does not re-tell them. Garnish: "I'll not hold anything wrong."
// m2 s5e07m2_keys (tease | read | let) -> s5e7Keys. The Bold is kept ("It has things on it."); rule four: he does not ask.
// Hinge into sc 3, unexplained: "I have a call to return tomorrow, and I already know what I'll say." / "Okay."
// Out: *Goodnight, Wes.* by text after the line closes (her E7 "Wes" 1 of 6; typed). His "Caroline": 0.
// E6 reads: none in this scene.
// NEVER: Reid hearing the real reason; "for you"; the column named; Marisol named.
PART('corrections', {
  title: "Corrections.",
  location: "Lake Forest · an AT&T store · then Carmel, the Kincaids’ driveway",
  time: 'Thu Aug 12, 2010 · 9:50 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'card', kind: 'time', text: "THURSDAY, AUGUST 12 · NOON · LAKE FOREST" },
    { t: 'p', text: "A telephone shop on Western Avenue, with the door propped open to the heat. Caroline Whitlock stood at the counter in a gray skirt from the office. The old black BlackBerry lay face down at her left hand. At her right was a new one in an open box, and a card reader with a receipt curling out of it: *$199.99,* and the tax under that. Reid Halloran stood at her shoulder with his own phone, glass on both sides, held by its bottom corners. He was reading something on it and did not look up." },
    { t: 'p', text: "The clerk pushed the new one with his thumb, and the screen slid up off a keyboard. He held it out to her like a man offering a ring box. She looked at the keyboard. She nodded at the keyboard." },
    { t: 'p', text: "“It’s got a keyboard,” Reid said to his own screen. “Fine.” He said it kindly. It was her phone." },
    { t: 'p', text: "The clerk turned a plastic tray toward her, the kind old telephones went into, and waited. She picked up the old one and put it in her bag. She signed. The clerk took the tray away empty." },
    { t: 'card', kind: 'time', text: "9:50 PM · CARMEL · THE DRIVEWAY" },
    { t: 'p', text: "Wes had the hose on the Accord’s back bumper, where a week of slab dust had dried to a crust, when the phone went in his pocket. He shut the nozzle and dried a hand on his shirt." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Corrections.", time: 'Thu 9:50 PM' }
    ] },
    { t: 'p', text: "It was one word, with a capital and a full stop. It was the word she answered the telephone with. She had never once typed it. On Tuesday she had told him that there was to be a new telephone on Thursday, and that he was not to ask why, and he had not. He had spent two days on a slab not asking. He stood in the wet drive and looked at the word, and while he looked it got company." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "It does the dash now.", time: 'Thu 9:51 PM' }
    ] },
    { t: 'choice', id: 's5e07c1_corrections', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', prompt: "*Her first text from the new phone is one word:* Corrections.", time: 'Thu 9:52 PM', options: [
      { tag: 'Joke', text: "run it. page one", sms: "run it. page one", time: 'Thu 9:52 PM',
        fx: { flag: { s5e7Torch: 'print', s5CaroTorch: true }, log: "Thu Aug 12, the driveway. Her first text from the new phone was 'Corrections.' I told her to run it on page one." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "It has run. One word, above the fold — and nobody has rung to complain.", time: 'Thu 9:53 PM' }
          ] },
          { t: 'p', text: "There it was, in the middle of the line, as long as a fingernail. He had read ten months of her texts and every one had made do with a semicolon. He was still looking at it when the phone began to ring in his hand." },
          { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:54 PM' }
          ] },
          { t: 'p', text: "“Corrections,” said Caroline, out loud this time. “You will have seen the dash.”" },
          { t: 'p', text: "“I saw it. It’s a good dash.”" },
          { t: 'p', text: "“It is a *proper* dash. There is a distinction, and I have gone ten months without it.”" }
        ] },
      { tag: 'Tease', text: "who taught you to type", sms: "who taught you to type", time: 'Thu 9:52 PM',
        fx: { flag: { s5e7Torch: 'thumbs', s5CaroTorch: true }, log: "Thu Aug 12, the driveway. Her first text from the new phone was 'Corrections.' I asked who taught her to type." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "A Miss Garrity, in the seventh grade — on a machine with a bell. She would not have cared for your full stops. You have none.", time: 'Thu 9:53 PM' }
          ] },
          { t: 'p', text: "There it was, in the middle of the line, as long as a fingernail. He had read ten months of her texts and every one had made do with a semicolon. He was still looking at it when the phone began to ring in his hand." },
          { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:54 PM' }
          ] },
          { t: 'p', text: "“Corrections,” said Caroline, out loud this time. “You will have seen the dash.”" },
          { t: 'p', text: "“I saw it. Miss Garrity’d be proud.”" },
          { t: 'p', text: "“Miss Garrity was never proud. She was occasionally satisfied. I have gone ten months without that dash, and I am a good deal more than satisfied.”" }
        ] },
      { tag: 'Call', text: "Don’t type. Ring her.", noSend: true,
        fx: { flag: { s5e7Torch: 'ring', s5CaroTorch: true }, log: "Thu Aug 12, the driveway. Her first text from the new phone was 'Corrections.' I didn't type anything. I rang her." },
        blocks: [
          { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Thu 9:52 PM' }
          ] },
          { t: 'p', text: "It rang three times, which was two more than usual." },
          { t: 'p', text: "“Corrections,” said Caroline. “You will forgive the delay. The green one is not where the green one was, and I have just hung up on you twice in my own hand before you had connected.”" },
          { t: 'p', text: "“I saw the dash.”" },
          { t: 'p', text: "“You saw it *described.* You rang before I could use one. Wait.” A pause, and a faint clicking, and the phone shivered against his ear with a text he could not look at. “There. That is a proper dash, and it is sitting in your pocket. I have gone ten months without it.”" }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He sat down on the Accord’s wet bumper. Her voice was the same voice. The telephone round it was different: there was more room in it, and none of the small clack he had been hearing against her earring since October." },
    { t: 'p', text: "“It slides,” she said. “There is a screen, which one is evidently meant to stroke, and I shall not. Under it there is a keyboard, and the keyboard is the reason. I was asked for a reason in the shop, at my elbow, and I gave the keyboard, and the keyboard was accepted.” A page turned somewhere; she had the instructions out, and was reading them, which he would have bet the car on. “The young man behind the counter wished to know if I had looked at the other one. I said I understood that one could hold it wrong. I shall not hold anything wrong.”" },
    { t: 'p', text: "“You had other reasons. In June.”" },
    { t: 'p', text: "“I had. You were given them once, and they are filed, and nothing in the file has changed.” She let that stand a moment, and then she went past it, lightly, the way she went past a thing she meant. “This is a different matter. This is the screen. I can see a whole paragraph on it before I send it. I have been editing through a keyhole since October, Kincaid, four lines at a time, and sending you what survived.”" },
    { t: 'p', text: "“It survived okay.”" },
    { t: 'p', text: "“It was *adequate.* I should not cross a street for adequate.” The clicking again, quick and even. “I write a great deal of it to one number. I thought that the number might as well have the dashes.”" },
    { t: 'p', text: "He had all of them. He had never deleted one: ten months of capitals and full stops, set four lines at a time on a thing the size of a playing card, by a girl who could not send a sentence she had not seen whole. He had thought that was only how she wrote. It had not crossed his mind that she had been short of room, or that she would go out one noon and buy more of it, and tell the shop it was for the keys." },
    { t: 'p', text: "He did not say anything to that. The hose ticked on the concrete. Down the cul-de-sac somebody’s garage door went down, and the phone shivered against his ear, and then did it again." },
    { t: 'choice', id: 's5e07m2_keys', style: 'dialogue', prompt: "*She is typing to him while she talks to him.*", options: [
      { tag: 'Tease', text: "“I can hear you typing to me.”",
        fx: { flag: { s5e7Keys: 'tease' }, log: "Thu Aug 12, the first call from her new phone. She was texting me while we talked. I told her I could hear her doing it." },
        blocks: [
          { t: 'p', text: "“I can hear you typing to me,” he said." },
          { t: 'p', text: "“You can hear nothing of the kind. You can hear a keyboard. To whom it is addressed is an inference.” Click, click. “It is a sound inference. Do not look at them until we have rung off. I want them read in order, by a man who is sitting down.”" },
          { t: 'p', text: "“I’m sitting down.”" },
          { t: 'p', text: "“On what?”" },
          { t: 'p', text: "“The car.”" },
          { t: 'p', text: "“That is not a chair, and you know it.” The clicking stopped, and began again, a little faster. “You were not meant to hear it at all. On the old one I could not have done both. I should have had to choose between talking to you and writing to you, and I have never cared for the choice.”" },
          { t: 'p', text: "“So now you get both.”" },
          { t: 'p', text: "“So now the *number* gets both. Do keep up.”" }
        ] },
      { tag: 'Play', text: "Read her texts back to her, in her voice.",
        fx: { flag: { s5e7Keys: 'read' }, log: "Thu Aug 12, the first call from her new phone. She was texting me while we talked. I read them back to her in her own voice." },
        blocks: [
          { t: 'p', text: "He took the phone off his ear and looked. There were three of them, stacked. He put her on the speaker and read them back to her, level, with the consonants where she kept them." },
          { t: 'p', text: "“*This is a test of the dash — it holds.* Full stop. *The desk can now see the whole of a sentence before it is too late.* Full stop. *You are not to reply to these. They are only ranging shots.*”" },
          { t: 'p', text: "There was a silence on the line with a good deal in it." },
          { t: 'p', text: "“I told you in July not to do a voice,” said Caroline." },
          { t: 'p', text: "“That was for reading the paper.”" },
          { t: 'p', text: "“It was for all occasions.” He could hear that she had a hand over her mouth. “You said *ranging* exactly as I should. I find that I mind it very much less than I ought. Do not do it again before Sunday.”" }
        ] },
      { tag: 'Let her', text: "Say nothing. Let her type.",
        fx: { flag: { s5e7Keys: 'let' }, log: "Thu Aug 12, the first call from her new phone. She was texting me while we talked. I let her." },
        blocks: [
          { t: 'p', text: "He let her. He sat on the bumper with the phone going off against his ear every half minute like a bird landing on it, and she went on talking over her own thumbs. She told him about a clerk who had called the old telephone *a classic.* She told him about her father, who had asked at dinner whether the new one took dictation, and been disappointed." },
          { t: 'p', text: "After the fifth one she stopped. “You have not said a word about them.”" },
          { t: 'p', text: "“I’m saving them.”" },
          { t: 'p', text: "“For what?”" },
          { t: 'p', text: "“For after. When you’ve hung up and it’s just the driveway.”" },
          { t: 'p', text: "The clicking stopped altogether. A car went by on her end, slowly, on gravel." },
          { t: 'p', text: "“Yes,” said Caroline, rather quietly. “I thought that you might be. That is very nearly why they were sent.”" }
        ] }
    ] },
    { t: 'p', text: "“What’d you do with the old one?” he said." },
    { t: 'p', text: "“I kept it. They had a tray for it. I was given to understand that they would give me something for it, and then do something to it.” The clicking had stopped. “It has things on it.”" },
    { t: 'p', text: "He did not ask what things. He knew of a year of them himself, and he knew there would be others, and that it was not his list to read. “Where’s it live?”" },
    { t: 'p', text: "“In a drawer. The drawer was occupied already. They will have to get on.”" },
    { t: 'p', text: "The Hendersons’ sprinkler came on across the fence, right on its hour. He told her about the slab, which had gone down at five that morning because of the heat and had been hard enough to walk on by nine. He told her that Walt had stopped counting days and made Beto do it. She told him that the booklet in the box ran to a hundred pages, that it was mistaken on the fourth, and that she had marked the place for whoever wrote it." },
    { t: 'p', text: "“It has a camera,” she said. “I have photographed a lamp. I shall not be sending you the lamp. I only wish it known that I could.”" },
    { t: 'p', text: "“What kind of lamp?”" },
    { t: 'p', text: "“A brass one. It has been in this room longer than I have, and it has never looked so surprised.”" },
    { t: 'p', text: "He laughed, and she let him, and for a while after that they said nothing that needed a dash. The summer had two weeks and a little left in it. They both kept off that. It was a quarter to eleven when she drew a breath that was not for any of that." },
    { t: 'p', text: "“I have a call to return tomorrow,” she said, “and I already know what I shall say.”" },
    { t: 'p', text: "He waited. She did not tell him who, or what about. She had set it down in front of him with the lid on, the way she set things down when she wanted them seen and not opened." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Yes. Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The line went. He coiled the hose and hung it. He was at the back door with his hand on the screen when the phone went once more, and he stood under the yellow bug light and read it there." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Goodnight, Wes.", time: 'Thu 10:49 PM' }
    ] },
    { t: 'p', text: "She had said the other name aloud four minutes ago. This one she had typed, on a keyboard she had bought that morning, with a capital and a comma and a full stop, where she could see the whole of it before she sent it." }
  ],
  next: 'dont_begin'
});
