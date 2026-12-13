// S5E05 madison — TIER-1 (Immy, NIGHT 2) — heat 5 [X] — cap 2,700.
// Sun Jul 18, 2010. Leaves Carmel 4:50 PM; Madison, INDIANA by 6:45 PM EDT; the river after dark; he drives back at 4:00 AM for the crew.
// HOUSE: her parents are at her aunt's in Louisville until Monday. Nobody under eighteen is in or near the house. Immy 20, Wes 19.
// The road: 5:00 PM Wes rings Lincoln (notice filed in advance: "An absence with notice is merely a rescheduling. Proceed.";
//   s5LincolnSundays); 6:10 PM Piper ("Tower's calling Lambda."; Honda Indy Toronto, V: Power by Wilson with fourteen to go; she hangs up
//   first; s5PiperCalls 4); Tack's Sunday is a text (s5TackSundays). No Corrections Desk call tonight (filed Thursday by group A: "Sunday's out.").
// E4 R5 (ONE if-block): Immy's opening shot keys to f.s5e4Fourth (argue | company | other). Canon = other (immy.spark enters 3; out max 5).
//   LEDGER FIX (reported): on the page Wes argued the Regatta IN PERSON on Jun 26 ("six boats taking turns being loud in a circle"; "The
//   roundabouts.") and did NOT answer her Jul 4 texts (main_street). So 'argue' does not say "by text", and 'other' quotes what he said on
//   that option ("Ask me for a weekend that isn't that one"; hers: "on my calendar and not yours"), not a roundabout.
// m10 s5e05m10_gulf (hold | concede) -> s5e5Gulf; immy.spark +1 on hold. The well was capped Thu Jul 15 (V); pressure test still running;
//   Exxon Valdez 1989 and Ixtoc 1979 as her footnotes; dispersant "nearly two million gallons" (M, kept round).
// VERBATIM, SPENT HERE: "How's your Chicago thing." / "That's not on the table." / "I didn't ask you to put it on the table. I said I can
//   see the table." She has INFERRED it (the byline in May, no name said; a Skyway receipt in his car; the Fourth turned down). He confirms
//   nothing. She does not ask a second time.
// [X]: upstairs, the window open on the river, hair still wet. Direct, unsentimental; she laughs at the wrong moment and makes it the right one.
// THE LAST TIME, AND NEITHER SAYS SO: no goodbye, no "see you", no plan, no promise of August. She is awake to see him go (in June she slept).
// The 1937 brass tack (fourth stair): he looks at it on the way up and on the way down. She does not re-tell it.
// NEVER: Caroline's name from either; a goodbye; a fight that ends it; "I'm not a stop." re-said; "The river's there all summer, Kincaid." re-said.
// Flags: s5ImmyNight2 (boolean; the s5ImmyNights counter is not advanced, as with E3/E4 night counters), s5e5Gulf, s5PiperCalls 4. fx: immy.spark +1 fixed; +1 on hold (cap 10).
PART('madison', {
  title: "The Table",
  location: "Madison, Indiana · the Ohio at night",
  time: 'Sun Jul 18, 2010 · 5:00 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "She had sent for him on Wednesday, in capitals. *SUNDAY. THE HOUSE IS EMPTY UNTIL MONDAY AND I AM RIGHT ABOUT SOMETHING. COME AND FIND OUT WHAT.* He was on 465 by five, going south, and he did his Sunday from the car." },
    { t: 'p', text: "He rang Lincoln first. It was answered on the second ring by a silence with a pencil in it." },
    { t: 'p', text: "“You are four hours early. I am not prepared, and I dislike it.”" },
    { t: 'p', text: "“I’m out tonight. I’m telling you ahead.”" },
    { t: 'p', text: "“Out.” Lincoln turned the word over and found nothing on the back. “An absence with notice is merely a rescheduling. Proceed.” He was gone inside ninety seconds, and it went into the notes." },
    { t: 'set', fx: { flag: { s5e5LincolnSundays: true } } },
    { t: 'p', text: "At ten past six, on the state road east of Scottsburg, a car went by in his pocket." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Doug · incoming call", time: 'Sun 6:10 PM' }
    ] },
    { t: 'p', text: "“Tower’s calling Lambda.”" },
    { t: 'p', text: "“Lambda’s here.”" },
    { t: 'p', text: "“Toronto. Streets. Eighty-five laps between concrete walls, and for seventy of them it’s Wilson, the tall Englishman, out front with his elbows in. Power’s behind him the whole afternoon like a man reading over his shoulder. Fourteen to go, they restart, and Power turns the page for him. Goes by. Checkers. Power.” A breath. “My dad says the streets up there eat cars. Ours came home with all four corners. Nana Lou scored it a seven. Okay. Tower’s clear.”" },
    { t: 'p', text: "She hung up first. She always did. He was smiling at a cornfield." },
    { t: 'set', fx: { flag: { s5e5PiperCalls: 4 } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Sunday. Report tomorrow.", time: 'Sun 6:31 PM' }
    ] },
    { t: 'set', fx: { flag: { s5e5TackSundays: true } } },
    { t: 'p', text: "Then the road came down off the tableland through its cut in the limestone, and there was the river at the foot of every street." },
    { t: 'card', kind: 'time', text: "6:45 PM · the frame house" },
    { t: 'p', text: "The bleachers were gone from the waterfront. The trumpet vine had got another foot up the porch. Immy was on the rail where he had left her three weeks ago, in a man’s oxford shirt with the sleeves rolled and a pair of shorts that had been trousers, with her glasses on and a towel round her neck. Her parents were at her aunt’s in Louisville until Monday. She did not get up." },
    // E4 R5 — her opening shot keys to s5e4Fourth (argue | company | other). Canon: 'other' (E4: "I may. I don't take requests. I'll ask when I've got another argument ready, and it'll be on my calendar and not yours.").
    { t: 'if', cond: "f.s5e4Fourth === 'company'", then: [
      { t: 'p', text: "“Kincaid. You said you had company,” she said. “I assumed she was on time. You’re eleven minutes late, so I’ve had to assume other things.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Fourth === 'other'", then: [
        { t: 'p', text: "“Kincaid. You told me to ask you for a weekend that wasn’t that one,” she said. “I told you I don’t take requests, so this isn’t one. I’m asking because I have an argument ready. It’s on my calendar and not yours, as advertised.”" }
      ], else: [
        { t: 'p', text: "“Kincaid. You called the Regatta six boats being loud in a circle,” she said. “Then the town boat won it, and you went silent. I’ve entered the silence as a concession and the drive as an RSVP.”" }
      ] }
    ] },
    { t: 'p', text: "“Hello, Immy.”" },
    { t: 'p', text: "“Don’t bring anything in. We’re going down. That house is an oven and I’ve been right about something since Thursday, and I’m not going to be right about it indoors.”" },
    { t: 'p', text: "They waited for dark on the porch, over tomatoes and a loaf and a pitcher that was mostly mint this time, since he was driving at four and she had asked. She had a job for the summer at the county historical society, indexing a box of deeds that nobody had opened since Coolidge. She described it for forty minutes as a penance. She had found a surveyor in 1846 who could not spell *thence,* and a widow who had sold the same lot twice, and she was in love with both of them." },
    { t: 'p', text: "He told her about column cages. She wanted the vocabulary. She made him say *stirrup* and *chair* and *dowel* and repeated them, and said that any trade with that many nouns for things nobody would ever see was a branch of history, and that he should stop apologizing for it. He had not been aware that he was." },
    { t: 'card', kind: 'time', text: "9:10 PM · the old ramp" },
    { t: 'p', text: "They went down at dark, three blocks, to a boat ramp the town had stopped using, a tongue of broken concrete going into the water between two willows. Kentucky was a black wall with four lights in it. Out in the channel a towboat was pushing barges upstream behind one white lamp. A long way south, over somebody else’s county, heat lightning went on and off without a sound." },
    { t: 'p', text: "She put her glasses in her sandal and walked in in her shirt. He put the phone and the wallet in one boot and the Hamilton in the other, by itself, and followed her in his jeans. The Ohio was as warm as a bath and smelled of mud and iron, and it leaned on him, steadily, toward Louisville." },
    { t: 'p', text: "“They capped it Thursday,” Immy said. She was treading water six feet off, a head and a pair of shoulders. “The well. And the entire country let its breath out. A man on television said the nightmare was over, with his whole face. It’s a *lid,* Kincaid. They’ve shut a valve, and there are engineers watching a gauge to see whether the sea floor splits. That isn’t an ending. That’s a held breath with a press release.”" },
    { t: 'p', text: "“It’s stopped. It ran since April and now it isn’t running. You’re allowed to be glad the bleeding stopped.”" },
    { t: 'p', text: "“Bleeding. Fine, I’ll take your metaphor, it’s better for me than for you. Where’s the blood?” She pointed at the water they were in. “It’s still out there. They’ve put nearly two million gallons of soap on it so it sinks to where a camera can’t follow. Footnote. Prince William Sound, nineteen eighty-nine. You can turn over a rock on that beach this summer and it’s under there, twenty-one years on. Second footnote. Ixtoc, nineteen seventy-nine. Nine months into the same Gulf, and nobody under forty has heard the name. That’s what *capped* does. It stops the leak and the attention on the same afternoon.”" },
    { t: 'p', text: "The current had moved them thirty yards while she talked. She had not noticed; she was keeping station on the argument and not the bank. He caught her by the wet sleeve and towed her back up to the ramp’s end, and she let herself be towed, still citing." },
    { t: 'choice', id: 's5e05m10_gulf', style: 'dialogue', prompt: "*She had footnotes. She had brought them into a river.*", options: [
      { tag: 'Hold', text: "Hold the point: capped comes first.",
        fx: { stat: { 'immy.spark': 1 }, flag: { s5e5Gulf: 'hold' }, log: "Sun Jul 18, the Ohio at Madison. Immy argued that capped isn't cleaned. I held that capped comes first." },
        blocks: [
          { t: 'p', text: "“You can’t clean anything that’s still coming out,” Wes said. “Capped isn’t last. It’s first. And it took them three months to get to first, so people get one weekend of being relieved before somebody hands them the bill for the next twenty years. One. They can read your footnotes Monday.”" },
          { t: 'p', text: "She sank to her chin and came up again. “That’s a distinction,” she said. “First and last. I hate a distinction I didn’t draw.” She spat river. “I’ll give you *first.* I won’t give you *relieved.* Relief is how the second footnote happens.”" },
          { t: 'p', text: "“I’ll take first.”" },
          { t: 'p', text: "“You’ll take it and like it. You’ve got better since April. It’s very annoying.”" }
        ] },
      { tag: 'Concede', text: "Concede it: capped isn’t cleaned.",
        fx: { flag: { s5e5Gulf: 'concede' }, log: "Sun Jul 18, the Ohio at Madison. Immy argued that capped isn't cleaned. I told her she was right." },
        blocks: [
          { t: 'p', text: "“Okay,” Wes said. “Capped isn’t cleaned. You’re right.”" },
          { t: 'p', text: "“Don’t *hand* it to me.” She hit the water with the flat of her hand and got him in the face. “I had four more. I had the Corps of Engineers again. I drove none of them, and you’ve gone and agreed with me in the first mile.”" },
          { t: 'p', text: "“You are right, though.”" },
          { t: 'p', text: "“I’m required to be right. It’s a condition of enrollment. I’d rather be opposed.” She floated on her back and addressed the lightning. “Next time put up a fight and lose properly.”" }
        ] }
    ] },
    { t: 'p', text: "They came out onto the ramp streaming. The concrete still held the day. She sat down on it with her knees up and wrung her hair out like a rag, and she was not finished; he could see that she was not, by the set of her wet shoulders." },
    { t: 'p', text: "“You’d know something about that, though,” Immy said. “Calling a thing finished because it’s stopped leaking where people can see.” She did not look round. “How’s your Chicago thing.”" },
    { t: 'p', text: "The towboat’s wake arrived at the ramp, late, three small waves one after another." },
    { t: 'p', text: "“That’s not on the table,” Wes said." },
    { t: 'if', cond: "f.s5e4Fourth === 'other'", then: [
      { t: 'p', text: "“I didn’t ask you to put it on the table. I said I can see the table.” She held up fingers, one at a time, the way she cited. “I can count. In June you were ‘not exclusive’ with ‘someone at home.’ Then I was turned down for a national holiday and told to ask for any weekend but that one, which is what a man says when the holiday is spoken for. And there’s a toll receipt from the Chicago Skyway in your cup holder with a date on it, which I read through the glass before we came down, because it was there and I read what’s there. I haven’t asked you who. I’m not asking you now. I’m a historian. I only want it on the record that the document exists.”" }
    ], else: [
      { t: 'p', text: "“I didn’t ask you to put it on the table. I said I can see the table.” She held up fingers, one at a time, the way she cited. “I can count. In June you were ‘not exclusive’ with ‘someone at home.’ Then you had ‘company coming’ for the Fourth, and I was turned down for a national holiday. And there’s a toll receipt from the Chicago Skyway in your cup holder with a date on it, which I read through the glass before we came down, because it was there and I read what’s there. I haven’t asked you who. I’m not asking you now. I’m a historian. I only want it on the record that the document exists.”" }
    ] },
    { t: 'p', text: "He did not say anything. It was not a silence she could have mistaken for a yes or a no. He had got good at those this summer, and he did not like how good." },
    { t: 'p', text: "She let it stand. She did not ask a second time, then or ever. For about a minute the air between them on the ramp was a degree sharper than the river had been, and they both sat in it, dripping." },
    { t: 'p', text: "“That’s the first time you’ve ever refused me a source,” she said." },
    { t: 'p', text: "“It’s under embargo.”" },
    { t: 'p', text: "“*Embargo.*” Her whole face changed. “Oh, that’s good. I respect an embargo. I’ve got a box across town that nobody opened from Coolidge to me, and I waited on that like a lady.” She began to laugh, and it took her shoulders. “You sat in a river and told me capped comes before clean, and then you capped it. In front of me. I’ve been outflanked by a man who ties wire.”" },
    { t: 'p', text: "“You brought footnotes into the Ohio.”" },
    { t: 'p', text: "“They’re waterproof. Get up, Kincaid. I’m done being right. I want something else now.”" },
    { t: 'card', kind: 'time', text: "10:40 PM · upstairs" },
    { t: 'p', text: "They left wet prints on every stair. At the fourth one he put two fingers on the brass tack in the plaster, in passing, the way a man touches a doorpost; it was at the level of his belt. She saw him do it and said nothing about it. She was already taking off the shirt." },
    { t: 'p', text: "Her room had the one tall window, wide open, and the river in it, and no lamp on. The books were still along the wall on their faces. She dropped the shirt where she stood and peeled the shorts down, and her skin was cold from the water and gooseflesh all over, her nipples drawn hard, her hair in wet ropes on her freckled shoulders. She got his jeans open with both hands. Wet denim does not come off anybody gracefully. She said so, and put a foot on the cuff and told him to pull." },
    { t: 'p', text: "“On your back,” Immy said. “I’ve been in a current for an hour. I’d like to be the one moving.”" },
    { t: 'p', text: "There was a condom on the nightstand already, squared to the edge beside a pencil. “Mine,” she said. “I don’t borrow sources twice.” She rolled it down him without looking away from his face, and knelt over him, and took him in her hand and sat down on him slowly, the whole way, with her eyes shut and her mouth set as it was when she had found the page she wanted. She was cold outside and hot inside. The contrast went up through him like a shout." },
    { t: 'p', text: "She rode him hard from the first stroke. There was no working up to it; she wanted what she wanted and she knew the address. Her hands were flat on his chest, with her weight on them. Her wet hair swung and dripped river on his face. He held her by the hips and she knocked his hands off and put them on her breasts instead, and said, “Those. Don’t be polite,” and he was not. The brass bed began to talk to the wall." },
    { t: 'p', text: "She was close, and frowning with it, when the towboat out in the channel let go its horn: one enormous flat note that came in the window and filled the room and went on, and on, like a bishop clearing his throat." },
    { t: 'p', text: "Immy burst out laughing. She folded up on top of him, helpless, with him still deep inside her, and laughed into his collarbone until he could feel it in his own ribs and everywhere else." },
    { t: 'p', text: "“That’s Kentucky,” she got out. “That’s the *deed holder.* He’s objecting. No, don’t stop. Don’t you dare stop, it’s funnier if you don’t stop.” She pushed herself up, still laughing, wet-eyed, and began to move again, and the laugh went down into her body and turned into the other thing without her ever quite letting go of it. She got a hand between them and worked herself, quick and frank. She came grinning, with her head back and a sound like the end of a sneeze, clenching on him in hard beats." },
    { t: 'p', text: "“Now you. Over.” She got off him and onto her hands and knees with her fists round two bars of the bedstead, facing the window and the river, and looked back at him over a freckled shoulder with her eyebrows up. He knelt behind her and went into her again, and she pushed back to meet it. It was not gentle and it was not unkind. It was two people who were good at one thing together being good at it, at speed, with the window open. He had her by the hips. She told him harder and he gave her harder. She told him he was a credit to the Kelley School, and he came on the next stroke, buried in her, with her laughing again and the bed ringing." },
    { t: 'set', fx: { stat: { 'immy.spark': 1 }, flag: { s5ImmyNight2: true } } },
    { t: 'p', text: "There was nothing in it he would have called tender, and he would not have changed a minute of it. She had never once asked him to be careful with her. She asked him to keep up." },
    { t: 'p', text: "Afterward she lay on her stomach and read him nothing. She said that the horn was going in her acknowledgments. She said that he could set an alarm, since he obviously meant to, and that he should set it and stop looking at his wrist. He set it. She put her cold feet on him and was asleep before the next tow went by." },
    { t: 'card', kind: 'time', text: "MONDAY · 3:50 AM" },
    { t: 'p', text: "The alarm did not wake her, because she was awake already. She was sitting against the brass with her glasses on and a book shut on her knee, looking at the window, where there was no river yet, only the place where it was." },
    { t: 'p', text: "In June she had slept through his going. He noticed the difference and did not know what to do with it. He dressed. The jeans were still damp at the seams." },
    { t: 'p', text: "She came down with him. He looked at the brass tack on the way past. Seventy-three years ago the water had stood in this stairwell to the height of a man’s belt and had gone down again, and somebody had thought it was worth a nail." },
    { t: 'p', text: "She walked him out to the Accord barefoot, in a gray T-shirt to her thighs that said ***MADISON CUBS***, with her arms folded over it. The street was dead quiet. There was fog coming up off the river, block by block." },
    { t: 'p', text: "“Drive careful, Kincaid,” Immy said. “They pour at dawn, or whatever it is you people do.”" },
    { t: 'p', text: "“Six-thirty.”" },
    { t: 'p', text: "“Barbaric.” She tapped the roof of the car once, not twice, and stepped back onto the curb." },
    { t: 'p', text: "That was all of it. In June she had told him where the river would be. She did not tell him tonight, and he did not ask, and neither of them named a day. He had the engine running before he noticed." },
    { t: 'p', text: "In the mirror she stood under the streetlight with her arms folded until the fog took the corner. He climbed out of the valley in the dark. The cup holder had a receipt in it, with a date. He left it where it was. He was on the site at twenty past six, with river in his hair, and tied steel until three." }
  ],
  next: 'vital_sign'
});
