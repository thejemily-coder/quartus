// S6E09 briscoe_desk — "Different Is News" — TIER-1 (sc 7; Group B; target ~1,900). DECISIONS S6E08-7, S6E09-1, S6E09-6.
// Wed Oct 20, 2010, 2:05 – 2:55 PM. Briscoe Quad, the front desk. Hot coffee; nothing poured; nobody mentions pouring.
// Dani starts in (the pattern, not Piper); Wes's speech near-verbatim; "Huh."; her own voice; the 23rd up front (c7); "You're not. You're trying
// not to hurt her, which isn't the same thing, but I'll give you that it's better."; the peppermint; "I'm so good at lying on that stand it's a problem."
// m7 s6e09m7_dani (know | dime) -> s6e9Dani. c7 s6e09c7_twentythird (sorry | reason | after) -> s6DaniTwentyThird. Fixed: s6DaniKnowsWarning;
// dani.anger -1 (> 0); dani.trust +1 (< 30). The S6E02 warned-flag is never touched.
// KNOWLEDGE FIXES vs the sheet: (1) Dani's *too nice for u* text is Sat Oct 2, 12:44 AM (S6E06), not July: it is the same night as the warning at
//   Piper's car, and she works that out here; (2) "a watch and a feeling" was sent Tue Oct 12 (S6E07), not Thursday; (3) her invitational part is
//   the nurse who saw nothing (her own text, S6E07), now the defense's witness.
// NEVER: "Don't make her a story" (Caroline's); Caroline's name; a poured coffee; Dani jealous of Piper; Dani saying she loved him; the Saab.
PART('briscoe_desk', {
  title: "Different Is News",
  location: "Bloomington · Briscoe Quad, the front desk",
  time: 'Wed Oct 20, 2010 · 2:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came in through the Briscoe front doors at five past two with a hot coffee in each hand. He had lived five floors above that desk for a year, and the lobby still smelled of carpet glue and somebody’s microwave popcorn." },
    { t: 'p', text: "Dani was behind the counter in the desk-staff polo, buttoned to the neck, with DESK LEAD on a red lanyard. She had the package log open and the red audit pen going down a column. The jar of peppermints stood at her elbow beside a pad of pink slips. Behind her, Ms. Okafor’s door was half shut, and a radio was playing low on the other side of it." },
    { t: 'p', text: "She did not look up." },
    { t: 'p', text: "“Put it down,” Dani said. “Not on the log.”" },
    { t: 'p', text: "He put hers down beside the peppermints. He kept his own. She initialed a line, capped the pen, and looked at him for the first time since Monday." },
    { t: 'p', text: "“Monday,” she said. Her voice was low, because she was at work, and flat, because she was from Merrillville. “Eight-oh-two in the morning. I’m on this desk. Trevor’s got the Facebook up on the desk computer, which he ain’t allowed, and he goes, hey, ain’t that your guy? And I said he ain’t my guy. And I looked anyway.”" },
    { t: 'p', text: "“You put *lol.*”" },
    { t: 'p', text: "“I put lol. I want it noted the lol wasn’t a ruling. The lol was me keepin’ my seat.” She laid the pen down square with the edge of the log. “I’ve had two days, Carmel. I wrote it out. Count one. Kelsey. You had a girl, and you had the other thing, and the girl didn’t know about the other thing, till she did.”" },
    { t: 'p', text: "“Dani.”" },
    { t: 'p', text: "“Count two. Kelsey again. September. ’Cause one time wasn’t enough for her, she had to go around twice, and the second time she put a nice story on it so nobody’d have to look at you funny. I was on that phone. Right there. That phone.” She did not point at it. “Count three. Before either one of ’em. There was a girl sat at this desk, and I ain’t readin’ her name into the list, ’cause she’s the one readin’ the list.”" },
    { t: 'p', text: "A boy went by with a laundry basket and nodded at her. She nodded back and waited until the elevator had him." },
    { t: 'p', text: "“You’re doing it again, Carmel. You got a girl and you got the other thing, and the girl don’t know about the other thing, and in six months I’m buying a coffee. And I *like* this one. I told her she was a night voice. I don’t hand that out. So count four—”" },
    { t: 'p', text: "“Before you keep yelling at me,” Wes said." },
    { t: 'p', text: "She stopped. It was not his saying it. It was that he had not raised his voice to say it, and had not smiled." },
    { t: 'p', text: "“I told her. Almost three weeks ago now. I told her I was in love with somebody I can’t be with. She took her time and she thought about it. So it’s not us, where I didn’t know. And it’s not Kelsey, where I lied to her and to myself. Piper knows going in.” He turned the cup a quarter turn on the counter. “It’s not going to be love. But I do like her. And she knows what she’s getting from me.”" },
    { t: 'p', text: "The radio went on behind Ms. Okafor’s door. Somewhere above them a fire door shut." },
    { t: 'beat', text: "“Huh,” Dani said." },
    { t: 'set', fx: { flag: { s6DaniKnowsWarning: true } } },
    { t: 'p', text: "She reached into the jar and took out a peppermint. She did not unwrap it. She held it by the two twisted ends of the cellophane and looked at it." },
    { t: 'p', text: "“Three weeks,” she said. “Before or after she said yes?”" },
    { t: 'p', text: "“Before. She said yes Sunday.”" },
    { t: 'p', text: "“Sixteen days before.”" },
    { t: 'p', text: "“Sixteen.”" },
    { t: 'p', text: "“And it was you told her. She didn’t dig it up. Nobody’s sister told her.”" },
    { t: 'p', text: "“It was me. At her car. The night of the movie on the lawn.”" },
    { t: 'p', text: "Dani’s eyes came up off the peppermint. “That’s the night I seen her clock something on your porch. I told you I seen it.”" },
    { t: 'p', text: "“You told me.”" },
    { t: 'p', text: "“So she clocked it, and you went out to her car the same night and told her what it was she clocked.” She said it slowly, checking a statement against a timeline. “Before she had to ask.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "She sat back on the stool. She did not ask him who the somebody was. She had known who for longer than he liked to count, and he knew that she knew, and a front desk with a half-shut door behind it was not where either of them was going to say it." },
    { t: 'p', text: "“I had a fourth count,” Dani said. “I had a fourth count and a closing. I been buildin’ it since Monday in the margins of a package log, and you come in here with a coffee and take the legs off it.” She shook her head once. She was not hiding that it had surprised her. “Okay. That’s different. I ain’t saying it’s good. I’m saying it’s different, and with you different is news.”" },
    { t: 'p', text: "“I’ll take news.”" },
    { t: 'p', text: "“Don’t take nothin’ yet.” She turned the peppermint over. “You know what I sent you that night? Same night. I didn’t know it was the same night till about a minute ago. I told you she was too nice for you. I put it in writing. It cost me a dime.”" },
    { t: 'p', text: "“I’ve still got it.”" },
    { t: 'p', text: "“Good. Keep it.” She looked at him levelly. “So don’t make me right, Carmel.”" },
    { t: 'choice', id: 's6e09m7_dani', style: 'dialogue', prompt: "*“So don’t make me right, Carmel.”*", options: [
      { tag: 'Truth', text: "“I know she is.”",
        fx: { flag: { s6e9Dani: 'know' }, log: "Wed Oct 20, the Briscoe desk. Dani told me not to make her right about Piper being too nice for me. I said I know she is." },
        blocks: [
          { t: 'p', text: "“I know she is,” Wes said." },
          { t: 'p', text: "“Yeah. Well.” Dani looked back down at the log, and then did not read it. “Knowin’ it’s the cheap part. I knew a lot of things about you for free.”" }
        ] },
      { tag: 'Promise', text: "“I’m trying to be worth the dime.”",
        fx: { flag: { s6e9Dani: 'dime' }, log: "Wed Oct 20, the Briscoe desk. Dani told me not to make her right about Piper being too nice for me. I said I'm trying to be worth the dime." },
        blocks: [
          { t: 'p', text: "“I’m trying to be worth the dime,” Wes said." },
          { t: 'p', text: "The corner of her mouth went, against her will, and she got it back. “It’s a prepaid, Carmel. A dime’s a dime. I’m gonna want a receipt.”" }
        ] }
    ] },
    { t: 'p', text: "She drew breath, and he knew where she was going next. It was three days off, and it had been on a calendar he did not own. He got there first." },
    { t: 'choice', id: 's6e09c7_twentythird', style: 'dialogue', prompt: "Saturday. Nine o’clock. Her invitational. Say it before she does.", options: [
      { tag: 'Apologize', text: "“I’m sorry about Saturday. I can’t come.” The apology first.",
        fx: { flag: { s6DaniTwentyThird: 'sorry' }, log: "Wed Oct 20, the Briscoe desk. I told Dani up front I can't come to her invitational Saturday: sorry first, then the reason." },
        blocks: [
          { t: 'p', text: "“I’m sorry about Saturday,” Wes said. “Nine o’clock. Your invitational. I said I’d be there and I can’t come.”" },
          { t: 'p', text: "Her face did not change at all, which with Dani was a change." },
          { t: 'p', text: "“Piper asked me up to her dad’s shop. In Speedway. Saturday morning. It’s the first thing she’s asked me for, and she said she needed me there. I’m really trying to do right by her.”" }
        ] },
      { tag: 'Truth', text: "“Piper asked me to Speedway on Saturday. She said she needed me there.” The reason first.",
        fx: { flag: { s6DaniTwentyThird: 'reason' }, log: "Wed Oct 20, the Briscoe desk. I told Dani up front I can't come to her invitational Saturday: the reason first, then sorry." },
        blocks: [
          { t: 'p', text: "“Piper asked me up to her dad’s shop,” Wes said. “In Speedway. Saturday morning. It’s the first thing she’s asked me for, and she said she needed me there. I’m really trying to do right by her.”" },
          { t: 'p', text: "Her face did not change at all, which with Dani was a change." },
          { t: 'p', text: "“So I can’t come Saturday. Nine o’clock. Your invitational. And I’m sorry. And I know which one I said first.”" }
        ] },
      { tag: 'Ask', text: "“I’m sorry about Saturday. I can’t come. Tell me all of it after.”",
        fx: { flag: { s6DaniTwentyThird: 'after' }, log: "Wed Oct 20, the Briscoe desk. I told Dani up front I can't come to her invitational Saturday, and asked to hear all of it afterward." },
        blocks: [
          { t: 'p', text: "“I’m sorry about Saturday,” Wes said. “Nine o’clock. Your invitational. I said I’d be there and I can’t come.”" },
          { t: 'p', text: "Her face did not change at all, which with Dani was a change." },
          { t: 'p', text: "“Piper asked me up to her dad’s shop. In Speedway. Saturday morning. It’s the first thing she’s asked me for, and she said she needed me there. I’m really trying to do right by her.” He kept his eyes on hers. “Tell me all of it after. Every objection. I want the whole thing.”" }
        ] }
    ] },
    { t: 'if', cond: "f.s6Invitational === 'calendar'", then: [
      { t: 'p', text: "“*It’s on the calendar,*” Dani said, in his voice, which she did badly on purpose. “And I said, you don’t have a calendar, Carmel. You have a watch and a feeling. I said that. A week ago Tuesday. I put that in writing too. I’m out twenty cents on you this month and I was right both times.”" }
    ], else: [
      { t: 'p', text: "“*I’ll try,*” Dani said, in his voice, which she did badly on purpose. “And I said, try is what witnesses say when they mean no. I said that. A week ago Tuesday. I put it in writing. I’m out twenty cents on you this month and I was right both times.”" }
    ] },
    { t: 'if', cond: "f.s6e8Dani === 'prove'", then: [
      { t: 'p', text: "“And Friday,” she said. “*Prove it the twenty-third. Nine a.m. I’ll be there.* I didn’t even answer that one. I let it stand. I thought, look at him, puttin’ a time on it.”" }
    ] },
    { t: 'p', text: "“You were right both times.”" },
    { t: 'p', text: "“Don’t agree with me. I hate it when you agree with me, I got nowhere to go.” She looked at the peppermint in her fingers. Then she looked at him, and all the Region went out of her voice, as it did about twice a year. “And you’re not.”" },
    { t: 'p', text: "“Not what?”" },
    { t: 'p', text: "“Trying to do right by her. You’re not. You’re trying not to hurt her, which isn’t the same thing.” She let that stand on the counter between the two coffees. “But I’ll give you that it’s better.”" },
    { t: 'p', text: "He did not argue it. He stood in the lobby where he had once signed a guest binder, and turned it over. He could not find the place where it was wrong." },
    { t: 'p', text: "Dani unwrapped the peppermint and put it in her mouth." },
    { t: 'if', cond: "(s['dani.anger'] || 0) > 0", then: [ { t: 'set', fx: { stat: { 'dani.anger': -1 } } } ] },
    { t: 'if', cond: "(s['dani.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.trust': 1 } } } ] },
    { t: 'p', text: "“You came and said it to my face, three days out,” she said, around it. “You didn’t text me Saturday at eight fifty-five with a sorry. That’s also news. I’m gettin’ a lot of news today.” She took the lid off her coffee and blew across it. It was hot, and she drank some. “Go to Speedway. Shake the man’s hand. Don’t talk.”" },
    { t: 'p', text: "“That’s the plan.”" },
    { t: 'p', text: "“It’s a good plan for you.”" },
    { t: 'p', text: "“What are you Saturday?” Wes said. “Still the nurse?”" },
    { t: 'p', text: "“Still the nurse. They moved me, though. I’m the defense’s now.” She sat up on the stool, pleased in spite of the afternoon. “She saw nothin’. Twelve-hour shift, she’s at the station chartin’, she saw nothin’ and heard nothin’, and she’s real sorry about it. I built her a whole person. She’s got a sister in Hobart. She’s got a hip. She does this thing before she answers where she looks at the lawyer like she wishes she could help him.” Dani did the look. It was terrible to see. “Coach says nobody can move me. Carmel, I’m so good at lying on that stand it’s a problem.”" },
    { t: 'p', text: "She heard it. He saw her hear it. It sat on the counter between them for a second, with the two coffees and the pink slips. She did not make it a point, and he did not pretend that it was not one." },
    { t: 'p', text: "A girl in a towel turban had come up behind him with a package slip in her hand." },
    { t: 'p', text: "“Next,” Dani said, and took the slip, and was already reading it." },
    { t: 'p', text: "He left his own coffee on the counter beside hers. He had not drunk any of it. At the doors he looked back. She had gone into the package room. When she came out she set a box on the counter, and without looking at it she moved his cup an inch to her side of the jar." }
  ],
  next: 'two_fifty'
});
