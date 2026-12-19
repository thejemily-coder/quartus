// S6E13 on — "On" — (sc 15; Group D; target ~1,300). Thu Nov 11, 2010 (Veterans Day), 10:40 – 11:20 AM. Three telephones on one walk.
// Wes left Forest a little before six (Hannah's pager, the_real_version); this walk is from the house down Jordan and across campus to Ballantine.
// REV-5 (B5): Tack CALLS from the school parking lot in Clarksville after Kaylee's kindergarten Veterans Day program (Ringgold, per the bible);
//   Kaylee on his shoulders. NO PARADE. "Watch check." / "On." Tack asks nothing about Piper (he has *shallow one.* and nothing else; no name).
//   "I know." is FIXED (Wes's own two words from Homecoming, handed back; neither remarks on it). "Teach" unsaid.
// Nora's tape text (enV2), reads s6NoraLine. nora.trust +1 (< 35). One guilt echo line (Piper kept a promise to a seventeen-year-old).
// MICK: ELEVEN WORDS, reading s6Mick (stand/getting/asks; each variant counted at eleven). The shop line, Speedway (a 317 number: the sheet's
//   "765" is the wrong area code for Speedway, so the page says 317). He says nothing else; Wes does not call back. One interior line: fair.
// c11 s6e13c11_tack (later | mine | kaylee) -> s6TackVets; m12 s6e13m12_mick (sir | nothing) -> s6e13Mick. Fixed: s6VetsCall, s6NoraTape, s6MickEleven.
// Minors (Kaylee 5, Nora 17): telephone and text only; family context; no adult content anywhere in this scene.
PART('on', {
  title: "On",
  location: "North Jordan Avenue to Ballantine · three telephones",
  time: 'Thu Nov 11, 2010 · 10:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was cold and clear, and there was a flag at half the houses on Jordan, which there was not on most Thursdays. Somebody at Beta had hung a big one off the second-floor porch and it was too heavy for the wind. Wes was halfway down the block with his hands in his jacket and five hours of sleep in him, all of it good, when the phone went in his pocket." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'tack', text: "Tack · incoming call", time: 'Thu 10:40 AM' }
    ] },
    { t: 'p', text: "Tack did not call. Tack texted, in capitals, the way other men sent telegrams. When Tack called it was because a thing was too big for the keys, or because he wanted you to hear where he was." },
    { t: 'p', text: "Wes heard where he was. Car doors. A lot of small voices going all at once, high, the way they go when they have just been let out of a room where they had to be quiet. Somebody’s mother calling a name across a parking lot. Wind across the phone." },
    { t: 'p', text: "“Catcher.”" },
    { t: 'p', text: "“Tack.”" },
    { t: 'p', text: "“Kaylee’s class did a program. For today. In the gym.” He had driven down to Clarksville last night after his last class. Wes had seen the truck gone from behind the house at nine. “Brandi saved me a chair. Folding chair, front row, with my name on it on a piece of tape. They made a flag out of their hands. Paint. Every one of ’em put a hand on it. Hers is the one in the corner that’s mostly a thumb.”" },
    { t: 'p', text: "“That’s the best part of a flag.”" },
    { t: 'p', text: "“Then they sung one song.” Something shifted on Tack’s end; the voice went up a foot, as if he had stood all the way straight. “She sang the wrong verse twice, Catcher. Loud. Everybody else on the one verse and her on the other. Best one up there. Wasn’t close.”" },
    { t: 'p', text: "There was a noise right against the phone. It was mostly breath, and very close, and in the middle of it was the word *hi.*" },
    { t: 'p', text: "“Hi, Kaylee,” Wes said." },
    { t: 'p', text: "“She’s up top,” Tack said. “She wanted to be tall for the call.” Then, not to Wes: “Hands on my head, baby. Not my eyes. I’m drivin’ you.” Then back. “She says hi.”" },
    { t: 'p', text: "Wes had crossed the street without noticing. He stopped on the far curb. There was a thing he had wanted to say to this man every eleventh of November since he had known him, and every year he had not known how to say it, and this year he did not know either. He said it anyway." },
    { t: 'p', text: "“Thank you,” he said. “For today. For all of it.”" },
    { t: 'p', text: "There was a pause with the parking lot in it." },
    { t: 'p', text: "“You just did,” Tack said. “Don’t make it a thing.” And then, the same voice, flat and quiet, as he had said it on a porch, at a bunker door, at an initiation, for two years: “Watch check.”" },
    { t: 'p', text: "Wes looked at his wrist. The Hamilton had been wound at ten last night, in his own room, with a radio on. It was right." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack did not say *good.* He never replied to a reply. He let it be on. The children went on shrieking behind him. Somebody nearby said *Thank you for your service* to him, a woman, and he said *Yes ma’am* off the phone, and came back." },
    { t: 'p', text: "He did not ask. He had *shallow one.* from Sunday night, two words in lowercase, and he had not asked for a third. He did not ask now. What he said was: “You’ll tell me at Thanksgiving or you won’t.”" },
    { t: 'choice', id: 's6e13c11_tack', style: 'dialogue', prompt: "Tack has not asked about Piper. He has not even said her name, because he does not have it. He has said you will tell him or you won’t.", options: [
      { tag: 'Later', text: "“I’ll tell you at Thanksgiving. On the phone. All of it.”",
        fx: { flag: { s6TackVets: 'later' }, log: "Thu Nov 11. Tack called from Kaylee's school on Veterans Day. I told him I'd tell him all of it at Thanksgiving." },
        blocks: [
          { t: 'p', text: "“I’ll tell you at Thanksgiving,” Wes said. “On the phone. All of it.”" },
          { t: 'p', text: "“All of it’s a lot of phone.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“Huh,” Tack said, which was a note in a margin." }
        ] },
      { tag: 'Mine', text: "“It was my doing. That’s the short one.”",
        fx: { flag: { s6TackVets: 'mine' }, log: "Thu Nov 11. Tack called from Kaylee's school on Veterans Day. I told him the breakup was my doing." },
        blocks: [
          { t: 'p', text: "“It was my doing,” Wes said. “That’s the short one.”" },
          { t: 'p', text: "Tack took that the way he took a casualty report, without arguing with it. “Then you know where it is,” he said. “That’s half. Most fellas spend a year findin’ out where it is.”" }
        ] },
      { tag: 'Kaylee', text: "Ask what Kaylee sang instead.",
        fx: { flag: { s6TackVets: 'kaylee' }, log: "Thu Nov 11. Tack called from Kaylee's school on Veterans Day. I asked him what Kaylee sang instead of the right verse." },
        blocks: [
          { t: 'p', text: "“What was the other verse?” Wes said. “The one she sang.”" },
          { t: 'p', text: "Tack asked her. Wes heard him ask her, up over his head, and heard her answer, a long confident run of something with *flag* in it twice and a word that was not a word. Tack came back. “She says it’s the good one. She says the other one’s for babies.”" },
          { t: 'p', text: "“She’s right.”" },
          { t: 'p', text: "“She usually is. That’s Brandi’s side.”" }
        ] }
    ] },
    { t: 'p', text: "Then Wes said the thing he had found on the walk, or that had found him, between the house and the curb. It was not the whole of it. It was all of it that he could carry to a parking lot in Tennessee." },
    { t: 'p', text: "“I’m okay, Tack,” he said. “I’m better than okay. And I can’t tell you why yet.”" },
    { t: 'p', text: "The line was quiet. Under the quiet, small and very near, a five-year-old was singing the wrong verse again, to herself, on top of a man." },
    { t: 'p', text: "“I know,” Tack said." },
    { t: 'p', text: "They were Wes’s own two words. He had said them to this man on a roof on Homecoming night, when the man had told him a thing about himself that he had not known anybody could see. Now they had come back down a phone from Tennessee, in the same tone, with nothing added. Neither of them remarked on it." },
    { t: 'p', text: "“Thanksgiving,” Tack said. “Call.”" },
    { t: 'p', text: "He hung up. He did not say goodbye. He never had." },
    { t: 'set', fx: { flag: { s6VetsCall: true } } },
    { t: 'card', kind: 'time', text: "10:58 AM" },
    { t: 'p', text: "He was at the corner of Seventh when the phone went again. It was Nora, from the enV2, in lowercase, which meant she was in a hallway between classes and typing fast with one thumb." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "the tape came. anderson. she wrote NORA on it in sharpie and drew a horse. mom says you two broke up. she still sent it. who does that.", time: 'Thu 10:58 AM' }
    ] },
    { t: 'p', text: "He stood still on the sidewalk and read it twice." },
    { t: 'p', text: "Piper had promised a seventeen-year-old a tape on a Friday night, in her own room, with her shoes off. Then Sunday had happened, and she had kept the promise anyway, on the far side of it, and put a horse on it. He had not done one thing to earn that, and his sister was holding it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'wes', text: "somebody better at this than me. keep the tape. play it loud.", time: 'Thu 11:00 AM' }
    ] },
    { t: 'if', cond: "f.s6NoraLine === 'laugh'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "i laughed first this time. dont tell her. actually tell her. no dont.", time: 'Thu 11:01 AM' }
      ] },
      { t: 'p', text: "Last Friday he had been the one who laughed first, at the wrong thing, ten minutes after Piper left a table. Nora had kept score. He did not tell Piper. He had no way to, and no right to want one." }
    ] },
    { t: 'if', cond: "f.s6NoraLine === 'name'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "i said her name when i put it in. out loud. to nobody. dont tell her. actually tell her. no dont.", time: 'Thu 11:01 AM' }
      ] },
      { t: 'p', text: "He did not tell Piper. He had no way to, and no right to want one." }
    ] },
    { t: 'if', cond: "f.s6NoraLine === 'look'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "im keeping it in the negatives box. with mine. dont tell her. actually tell her. no dont.", time: 'Thu 11:01 AM' }
      ] },
      { t: 'p', text: "He did not tell Piper. He had no way to, and no right to want one." }
    ] },
    { t: 'set', fx: { flag: { s6NoraTape: true } } },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'card', kind: 'time', text: "11:12 AM" },
    { t: 'p', text: "The third one was a number he did not have. A 317 number, a landline, on a Thursday morning. He nearly let it go." },
    { t: 'phone', app: 'call', owner: 'wes', thread: '(317)', items: [
      { from: 'mick', text: "(317) · incoming call", time: 'Thu 11:12 AM' }
    ] },
    { t: 'p', text: "He picked up. He did not get as far as hello. Behind the silence on the line there was a compressor running, and the long hollow ring of a shop with the bay door up, and he knew where it was in one breath and who it was before anybody spoke." },
    { t: 'if', cond: "f.s6Mick === 'stand' || !f.s6Mick", then: [
      { t: 'p', text: "“She says friendly,” Mick Stroud said. “You said where you stand. In my shop.”" }
    ] },
    { t: 'if', cond: "f.s6Mick === 'getting'", then: [
      { t: 'p', text: "“She says friendly,” Mick Stroud said. “You said what she was getting. In my shop.”" }
    ] },
    { t: 'if', cond: "f.s6Mick === 'asks'", then: [
      { t: 'p', text: "“She says friendly,” Mick Stroud said. “You said anything she asks. In my shop.”" }
    ] },
    { t: 'p', text: "A breath. The compressor cut out. The line went dead." },
    { t: 'set', fx: { flag: { s6MickEleven: true } } },
    { t: 'choice', id: 's6e13m12_mick', style: 'action', prompt: "Eleven words and a dial tone. Mick Stroud has said what he called to say.", options: [
      { tag: 'Sir', text: "“Yes, sir.”",
        fx: { flag: { s6e13Mick: 'sir' }, log: "Thu Nov 11. Mick Stroud called from his shop, said eleven words and hung up. I said yes, sir, to the dial tone." },
        blocks: [
          { t: 'p', text: "“Yes, sir,” Wes said, to the dial tone. Nobody heard it. He had not said it for anybody to hear." }
        ] },
      { tag: 'Nothing', text: "Say nothing. Hold the phone.",
        fx: { flag: { s6e13Mick: 'nothing' }, log: "Thu Nov 11. Mick Stroud called from his shop, said eleven words and hung up. I didn't say anything. I held the phone." },
        blocks: [
          { t: 'p', text: "He did not say anything. He held the phone against his ear with the tone going in it, the way you hold still after a man has finished looking at your hands." }
        ] }
    ] },
    { t: 'p', text: "In October a man in a pit shirt had asked him, in his own shop, what he was honest with the man’s daughter about, and he had answered. Today the man had called to say that he remembered the answer. That was all. There was no threat in it and no question. It was the whole verdict, and it was fair." },
    { t: 'p', text: "He did not call the number back. It was not a number you called back." },
    { t: 'p', text: "He stood on the curb with the phone in his hand while the light changed, and changed back, and a bus went by with a flag in the corner of its sign. Then the light changed again and he went across, and on to Ballantine, to class." }
  ],
  next: 'near_the_exit'
});
